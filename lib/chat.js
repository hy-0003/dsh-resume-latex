/**
 * In-panel resume assistant.
 *
 * The 「DSH 执笔」 tab talks to DSH's configured default model directly from
 * the Host (ctx.llm + ctx.agentDefaultModel). It never creates a normal DSH
 * Session, so nothing is added to a workspace's session list and no reminder
 * text appears in other conversations.
 *
 * The model receives the current resume JSON + 「我的素材」 and must answer
 * with one strict JSON object:
 *   { "reply": "…", "resume": <complete revised resume object or null> }
 * A non-null resume is validated, saved with the original rev and compiled.
 */

import { randomUUID } from 'node:crypto';
import { normalizeResume } from '../shared/schema.js';

const MAX_MESSAGE_CHARS = 6000;
const MAX_HISTORY_MESSAGES = 16;
const MAX_HISTORY_CHARS = 12000;
const CHAT_SESSION_ID = 'dsh-resume-latex-chat';

/** Extract the JSON object a chat model returned (tolerates a fenced block). */
export function parseModelReply(text) {
  const raw = String(text ?? '').trim();
  if (!raw) throw new Error('模型没有返回内容。');
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  let candidate = fenced ? fenced[1].trim() : raw;
  if (!candidate.startsWith('{')) {
    const start = candidate.indexOf('{');
    const end = candidate.lastIndexOf('}');
    if (start < 0 || end <= start) throw new Error('模型的回复不是可解析的 JSON。');
    candidate = candidate.slice(start, end + 1);
  }
  let value;
  try {
    value = JSON.parse(candidate);
  } catch {
    throw new Error('模型的回复不是有效的 JSON，请重试。');
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    throw new Error('模型的回复格式不对，请重试。');
  }
  return {
    reply: typeof value.reply === 'string' ? value.reply.trim() : '',
    resume: value.resume && typeof value.resume === 'object' ? value.resume : null,
  };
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
    '3. 只输出一个 JSON 对象，不要 Markdown 代码块、不要额外文字。格式严格为：{"reply":"给用户的简洁中文回复","resume":<完整新简历对象或 null>}。',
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

    const history = Array.isArray(body?.history) ? body.history : [];
    const stream = llm.stream({
      provider: selection.provider,
      model: selection.model,
      sessionId: CHAT_SESSION_ID,
      system: buildSystemPrompt(overviewBefore),
      messages: [Object.freeze({
        id: randomUUID(),
        role: 'user',
        content: [{ type: 'text', text: buildUserContent(history, message) }],
        source: { kind: 'plugin:dsh-resume-latex' },
      })],
      maxTokens: 8000,
      ...(signal ? { signal } : {}),
    });

    let text = '';
    for await (const chunk of stream) {
      if (!chunk || typeof chunk !== 'object') continue;
      if (chunk.type === 'text-delta' && typeof chunk.text === 'string') text += chunk.text;
      else if (chunk.type === 'finish') {
        if (chunk.reason?.kind === 'error') {
          return { ok: false, error: `模型调用失败：${failureMessage(chunk.reason)}` };
        }
      } else if (chunk.type === 'error') {
        return { ok: false, error: `模型调用失败：${failureMessage(chunk)}` };
      }
    }

    const parsed = parseModelReply(text);
    const reply = parsed.reply || '好了。';

    if (!parsed.resume) {
      return { ok: true, reply, changed: false, overview: store.overview() };
    }

    // Never let a hallucinated/partial object wipe the resume: require the two
    // top-level fields before normalization can silently drop everything.
    const proposed = parsed.resume;
    if (typeof proposed !== 'object' || !proposed.basics || typeof proposed.basics !== 'object' || !Array.isArray(proposed.sections)) {
      return { ok: false, error: '模型返回的简历格式不完整，已取消这次修改。' };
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
