/**
 * In-panel resume assistant.
 *
 * The 「DSH 执笔」 tab talks to DSH's configured default model directly from
 * the Host (ctx.llm + ctx.agentDefaultModel). It never creates a normal DSH
 * Session, so nothing is added to a workspace's session list and no reminder
 * text appears in other conversations.
 *
 * The model receives the current resume JSON + 「我的素材」 and is asked for
 * one JSON object:
 *   { "reply": "…", "resume": <complete revised resume object or null> }
 * Model output is not always well-formed JSON, so a non-JSON answer is never
 * shown as an error: it is first sent through one silent format-repair call,
 * then (if still unparseable) shown as a normal plain-text reply without
 * changing the resume.
 */

import { randomUUID } from 'node:crypto';
import { normalizeResume } from '../shared/schema.js';

const MAX_MESSAGE_CHARS = 6000;
const MAX_HISTORY_MESSAGES = 16;
const MAX_HISTORY_CHARS = 12000;
const CHAT_SESSION_ID = 'dsh-resume-latex-chat';

/** Turn one parsed value into the only shape the chat accepts. */
function asModelReply(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  if (!('reply' in value) && !('resume' in value)) return null;
  const reply = typeof value.reply === 'string' ? value.reply.trim() : '';
  const resume = value.resume && typeof value.resume === 'object' && !Array.isArray(value.resume) ? value.resume : null;
  return { reply, resume };
}

function parseCandidate(text) {
  try {
    return asModelReply(JSON.parse(text));
  } catch {
    // Models occasionally add a trailing comma before a closing brace.
    try {
      return asModelReply(JSON.parse(text.replace(/,\s*([}\]])/g, '$1')));
    } catch {
      return null;
    }
  }
}

/**
 * Find a {reply,resume} object anywhere in a model reply. This accepts plain
 * JSON, fenced ```json blocks, JSON surrounded by prose, and multiple JSON
 * candidates (the first valid one wins). Returns null when none can be read.
 */
export function tryParseModelReply(text) {
  const raw = String(text ?? '').trim();
  if (!raw) return null;

  let parsed = parseCandidate(raw);
  if (parsed) return parsed;

  const fence = /```(?:json)?\s*([\s\S]*?)```/gi;
  let match;
  while ((match = fence.exec(raw))) {
    parsed = parseCandidate(match[1].trim());
    if (parsed) return parsed;
  }

  for (let start = raw.indexOf('{'); start >= 0; start = raw.indexOf('{', start + 1)) {
    let depth = 0;
    let inString = false;
    let escaped = false;
    for (let i = start; i < raw.length; i += 1) {
      const ch = raw[i];
      if (inString) {
        if (escaped) escaped = false;
        else if (ch === '\\') escaped = true;
        else if (ch === '"') inString = false;
        continue;
      }
      if (ch === '"') inString = true;
      else if (ch === '{') depth += 1;
      else if (ch === '}') {
        depth -= 1;
        if (depth === 0) {
          parsed = parseCandidate(raw.slice(start, i + 1));
          if (parsed) return parsed;
          break;
        }
      }
    }
  }
  return null;
}

/** Strict variant (kept for callers/tests that want to know whether parsing worked). */
export function parseModelReply(text) {
  const parsed = tryParseModelReply(text);
  if (!parsed) throw new Error('模型回复格式不可用。');
  return parsed;
}

function buildSystemPrompt(overview) {
  const template = overview.templates.find((t) => t.id === overview.activeTemplateId);
  const templateName = template ? `${template.name} (${template.id})` : overview.activeTemplateId;
  const profile = (overview.profile || '').trim();
  const resumeJson = JSON.stringify(overview.resume);
  return [
    '你是「简墨」LaTeX 简历工作台里的简历助理，由 DeepSeek Harness 的当前默认模型驱动。',
    '你直接帮助用户写或改这份简历。遵守以下规则：',
    '1. 只能使用用户提供的真实经历、当前简历和「我的素材」。不要编造经历、数字、证书、时间、技术栈或成果；缺少关键信息时在 reply 里问用户，不要自己填。',
    '2. 需要修改简历时，在 resume 字段返回完整的新简历 JSON，保留未改内容和各 section 的 id/type/顺序。结构：{schemaVersion:1, basics:{name,headline,email,phone,location,website,github,extras:[{label,value}]}, sections:[{id,type,title,visible,...}]}。type 可为 summary(text)、education、experience、projects、skills、awards、custom；有 highlights 的条目用字符串数组，支持 **加粗** 与 [文字](链接)。只需要回答问题时 resume 填 null。',
    '3. 无论你是否需要修改简历，最终回答都必须是且仅是一个 JSON 对象。即使只是提问、解释或闲聊，也要用这个格式：{"reply":"给用户的简洁中文回复","resume":null}。需要修改时 resume 放完整的新简历。不要 Markdown 代码块、不要前后说明、不要额外文字。',
    '4. reply 要简洁自然：说明你改了什么、还需要用户补充什么。不要在 reply 里展示 JSON、不要自称 AI。默认使用用户的语言回复。',
    '5. 当前模板：' + templateName + '。当前简历 JSON：' + resumeJson,
    '6. 「我的素材」（用户授权长期保存的求职资料，可作为记忆参考）：' + (profile || '（空）'),
  ].join('\n');
}

function buildUserContent(history, message) {
  const lines = [];
  let budget = MAX_HISTORY_CHARS;
  for (let i = history.length - 1; i >= 0 && lines.length < MAX_HISTORY_MESSAGES; i -= 1) {
    const m = history[i];
    if (!m || (m.role !== 'user' && m.role !== 'assistant')) continue;
    const content = String(m.content ?? '').trim().slice(0, 4000);
    if (!content) continue;
    const line = `${m.role === 'user' ? '用户' : '助手'}：${content}`;
    if (line.length > budget) break;
    budget -= line.length;
    lines.unshift(line);
  }
  return [
    '【之前的对话】',
    lines.length ? lines.join('\n\n') : '（无）',
    '',
    '【用户的新消息】',
    message,
    '',
    '请按系统要求只返回一个 JSON 对象。',
  ].join('\n');
}

function failureMessage(chunk) {
  const failure = chunk?.failure ?? chunk?.error ?? chunk?.message;
  if (failure instanceof Error) return failure.message;
  if (typeof failure === 'string') return failure;
  if (failure && typeof failure === 'object') {
    if (typeof failure.message === 'string') return failure.message;
    try {
      return JSON.stringify(failure);
    } catch {
      /* ignore */
    }
  }
  return 'the model call failed';
}

/**
 * Run one chat turn against DSH's default model.
 * @returns {Promise<{ok:boolean, reply?:string, changed?:boolean, overview?:object, compileOk?:boolean, compileError?:string, error?:string}>}
 */
export async function chatWithModel(ctx, store, body, signal) {
  try {
    const message = String(body?.message ?? '').trim();
    if (!message) return { ok: false, error: '消息不能为空。' };
    if (message.length > MAX_MESSAGE_CHARS) return { ok: false, error: '这条消息太长了，请精简一下。' };

    const before = store.readState();
    if (before.sourceMode === 'forked') {
      return { ok: false, error: '当前使用的是独立 LaTeX 源码，请先恢复模板生成后再用对话改简历。' };
    }
    const overviewBefore = store.overview();
    const startRev = overviewBefore.rev;

    const llm = typeof ctx.get === 'function' ? ctx.get('llm') : undefined;
    const modelConfig = typeof ctx.get === 'function' ? ctx.get('agentDefaultModel') : undefined;
    let selection;
    try {
      selection = modelConfig?.currentSelection?.();
    } catch {
      selection = undefined;
    }
    if (!llm || typeof llm.stream !== 'function') {
      return { ok: false, error: '没有可用的 DSH 模型服务。' };
    }
    if (!selection || !selection.provider || !selection.model) {
      return { ok: false, error: '还没有配置 DSH 默认模型，请先在 DSH 设置里选择模型。' };
    }

    const system = buildSystemPrompt(overviewBefore);
    const history = Array.isArray(body?.history) ? body.history : [];
    const userContent = buildUserContent(history, message);

    async function callModel(content) {
      const stream = llm.stream({
        provider: selection.provider,
        model: selection.model,
        sessionId: CHAT_SESSION_ID,
        system,
        messages: [Object.freeze({
          id: randomUUID(),
          role: 'user',
          content: [{ type: 'text', text: content }],
          source: { kind: 'plugin:dsh-resume-latex' },
        })],
        maxTokens: 8000,
        ...(signal ? { signal } : {}),
      });

      let text = '';
      let reasoning = '';
      for await (const chunk of stream) {
        if (!chunk || typeof chunk !== 'object') continue;
        if (chunk.type === 'text-delta' && typeof chunk.text === 'string') text += chunk.text;
        else if (chunk.type === 'reasoning-delta' && typeof chunk.text === 'string') reasoning += chunk.text;
        else if (chunk.type === 'finish') {
          if (chunk.reason?.kind === 'error') throw new Error(`模型调用失败：${failureMessage(chunk.reason)}`);
        } else if (chunk.type === 'error') {
          throw new Error(`模型调用失败：${failureMessage(chunk)}`);
        }
      }
      return { text, reasoning };
    }

    let result = await callModel(userContent);
    let parsed = tryParseModelReply(result.text);
    if (!parsed && !result.text.trim() && result.reasoning.trim()) {
      // Thinking models that ran out of answer budget may leave the answer in
      // the reasoning stream; use it rather than surfacing an error.
      parsed = tryParseModelReply(result.reasoning);
    }

    if (!parsed) {
      // One silent repair attempt: ask the model to turn its own prose answer
      // into the agreed object. Do not show a JSON/format error to the user.
      const previous = (result.text || result.reasoning || '').trim();
      const repairContent = [
        userContent,
        '',
        '【格式修复】你上一条回复没有被程序识别为约定的 JSON 对象。',
        '请把你上一条回复的完整回答改写为系统要求的 JSON：reply 放给用户的回答；如果你要改简历，resume 放完整的新简历对象；否则 resume 为 null。',
        '只输出这一个 JSON 对象，不要代码块、不要解释。',
        '你上一条回复：',
        previous.slice(0, 12000) || '（空）',
      ].join('\n');
      try {
        const repaired = await callModel(repairContent);
        parsed = tryParseModelReply(repaired.text) || tryParseModelReply(repaired.reasoning);
        if (parsed) result = repaired;
      } catch {
        // Keep the original reply; a repair-request failure is not a user error.
      }
    }

    let reply;
    let proposed = null;
    if (parsed) {
      reply = parsed.reply || (result.text || '').trim() || '好了。';
      proposed = parsed.resume;
    } else {
      // Last resort: show the model's prose as a normal assistant reply and
      // leave the resume untouched. The user never sees a parser error.
      reply = (result.text || '').trim() || '这次没有生成完整回复，请再发一次。';
    }

    if (!proposed) {
      return { ok: true, reply, changed: false, overview: store.overview() };
    }

    // Never let a hallucinated/partial object wipe the resume: require the two
    // top-level fields before normalization can silently drop everything.
    if (typeof proposed !== 'object' || !proposed.basics || typeof proposed.basics !== 'object' || !Array.isArray(proposed.sections)) {
      return { ok: true, reply, changed: false, overview: store.overview() };
    }
    const normalized = normalizeResume(proposed);
    if (JSON.stringify(normalized) === JSON.stringify(store.readResume())) {
      return { ok: true, reply, changed: false, overview: store.overview() };
    }

    if (store.readState().rev !== startRev) {
      return { ok: false, error: '回答期间简历被修改了，请重新发送这条请求。', overview: store.overview() };
    }
    const saved = store.saveResume(normalized, startRev);
    if (!saved.ok) return { ok: false, error: '简历刚刚被别处修改了，请重新发送这条请求。', overview: saved.overview };
    const compiled = await store.compileCurrent();
    const last = compiled.overview.lastCompile;
    return {
      ok: true,
      reply,
      changed: true,
      overview: compiled.overview,
      compileOk: compiled.ok === true,
      ...(compiled.ok === true ? {} : { compileError: last?.error || 'PDF 编译失败' }),
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}
