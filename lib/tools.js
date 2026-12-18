/**
 * Agent tools and the shared operations the panel also calls.
 *
 * Tools write the same resume.json / fork.tex files that the panel edits; the
 * panel polls the Host and picks up changes automatically. Each write tool
 * recompiles so the next PDF reflects the change immediately.
 */

import { listTemplates } from './templates.js';

/** Minimal ToolDefinition factory: no dependency on DSH packages. */
function plainTool({ name, description, parameters, execute }) {
  return {
    name,
    description,
    parameters: parameters ?? {
      type: 'object',
      properties: {},
      additionalProperties: false,
    },
    output: {
      schema: { type: 'string' },
      render(_args, value) {
        return [{ type: 'text', text: typeof value === 'string' ? value : JSON.stringify(value) }];
      },
    },
    async execute(args) {
      try {
        const value = await execute(args && typeof args === 'object' ? args : {});
        return typeof value === 'string' ? value : JSON.stringify(value, null, 2);
      } catch (error) {
        return JSON.stringify({ ok: false, error: error instanceof Error ? error.message : String(error) }, null, 2);
      }
    },
  };
}

function compileSummary(lastCompile) {
  if (!lastCompile) return null;
  return {
    ok: lastCompile.ok === true,
    atRev: lastCompile.atRev,
    pages: lastCompile.pages ?? null,
    elapsedMs: lastCompile.elapsedMs ?? 0,
    error: lastCompile.error,
    errorLines: lastCompile.errorLines,
    exportPath: lastCompile.exportPath,
  };
}

function agentOverview(overview) {
  const template = overview.templates.find((t) => t.id === overview.activeTemplateId);
  return {
    ok: true,
    rev: overview.rev,
    updatedAt: overview.updatedAt,
    activeTemplateId: overview.activeTemplateId,
    activeTemplateName: template?.name ?? overview.activeTemplateId,
    sourceMode: overview.sourceMode,
    profile: overview.profile ?? '',
    templates: overview.templates.map((t) => ({
      id: t.id,
      name: t.name,
      description: t.description,
      tags: t.tags,
    })),
    engine: overview.engine,
    lastCompile: compileSummary(overview.lastCompile),
  };
}

function compileFeedback(result) {
  const overview = result.overview;
  const lc = overview.lastCompile;
  const feedback = {
    compiled: lc?.ok === true,
    pages: lc?.pages ?? null,
    elapsedMs: lc?.elapsedMs ?? 0,
    exportPath: lc?.exportPath,
  };
  if (lc && lc.ok === false) {
    feedback.error = lc.error;
    feedback.errorLines = lc.errorLines;
    feedback.logTail = (lc.log ?? '').slice(-4000);
  }
  return feedback;
}

export function registerTools(ctx, store) {
  const tools = [
    plainTool({
      name: 'resume_latex_get',
      description:
        '读取当前「简墨」LaTeX 简历工作台里的结构化简历数据和状态。返回 resume（{schemaVersion:1, basics:{...}, sections:[...]}）、rev 版本号、activeTemplateId、sourceMode（template 表示源码由表单数据生成；forked 表示正在使用手改的独立 LaTeX 源码）、模板列表，以及 profile（用户授权长期保存的「我的素材」：真实经历、技能、成果、求职偏好等，写简历时可作为记忆参考）。修改简历前必须先调用本工具读取最新内容。sections 数组的顺序就是简历上模块的顺序；visible:false 的模块不参与渲染。要点行内文字支持 **加粗** 和 [文字](https://链接)。',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      async execute() {
        return agentOverview(store.overview());
      },
    }),

    plainTool({
      name: 'resume_latex_set_profile',
      description:
        '写入或追加本机「我的素材」——这是用户授权给 DSH 长期参考的求职素材（真实经历、技能、成果、求职偏好）。每次 resume_latex_get 都会把它作为 profile 返回，因此可以跨对话给写简历提供依据。用户说「记住……」「以后写简历时用这个」或提供可复用的真实经历时使用。mode=append 会追加到末尾（自动换行），mode=replace 替换全部内容（默认 replace，除非用户明确要求重写，否则优先 append）。不要写入密码、证件号、银行卡等敏感信息；不要编造用户的经历。',
      parameters: {
        type: 'object',
        properties: {
          text: { type: 'string', description: '要写入的素材文本（Markdown 即可）' },
          mode: {
            type: 'string',
            enum: ['append', 'replace'],
            description: 'append 追加（默认推荐）；replace 替换全部素材',
          },
        },
        required: ['text'],
        additionalProperties: false,
      },
      async execute(args) {
        if (typeof args.text !== 'string' || args.text.trim() === '') {
          return { ok: false, error: 'text 不能为空。' };
        }
        const current = store.readProfile();
        const mode = args.mode === 'replace' ? 'replace' : 'append';
        let next;
        if (mode === 'replace') next = args.text;
        else {
          const sep = current === '' || current.endsWith('\n') ? '' : '\n';
          next = `${current}${sep}${args.text}`;
        }
        const saved = store.writeProfile(next);
        return {
          ok: true,
          mode,
          profileLength: saved.overview.profile.length,
          message: mode === 'append' ? '已追加到「我的素材」，以后 resume_latex_get 会返回它。' : '已替换「我的素材」，以后 resume_latex_get 会返回它。',
        };
      },
    }),

    plainTool({
      name: 'resume_latex_list_templates',
      description: '列出当前可用的简历模板（id、名称、简介、标签）。用于挑选模板。',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      async execute() {
        const overview = store.overview();
        return {
          ok: true,
          activeTemplateId: overview.activeTemplateId,
          templates: overview.templates.map((t) => ({
            id: t.id,
            name: t.name,
            description: t.description,
            tags: t.tags,
            version: t.version,
          })),
        };
      },
    }),

    plainTool({
      name: 'resume_latex_set',
      description:
        '用一份完整的修订后简历替换当前 resume.json。先调用 resume_latex_get 读取，修改所需字段，再把整个 resume 对象和读取到的 rev 原样作为 expectedRev 传回（其他内容必须原样保留）。结构：basics {name,headline,email,phone,location,website,github,extras:[{label,value}]}；sections 是模块数组，每项 {id,type,title,visible, ...}，type 可为 summary(text)、education、experience、projects、skills、awards、custom。education 条目字段：school,major,degree,start,end,location,gpa,highlights[]；experience：company,role,location,start,end,highlights[]；projects：name,role,link,start,end,highlights[]；skills：label,value；awards：title,org,date；custom：title,subtitle,location,start,end,highlights[]。highlights 是要点字符串数组，支持 **加粗** 与 [文字](url)。expectedRev 必填；如果版本已变化会返回 conflict:true 和最新 overview（请重新读取后再改）。成功保存后会自动用 XeLaTeX 重新编译 PDF，并返回编译结果。',
      parameters: {
        type: 'object',
        properties: {
          resume: {
            type: 'object',
            additionalProperties: true,
            description: '完整的简历 JSON 对象：{schemaVersion:1, basics:{...}, sections:[...]}',
          },
          expectedRev: { type: 'integer', description: '必填：读取时的 rev；不一致时拒绝写入并返回最新概览' },
        },
        required: ['resume', 'expectedRev'],
        additionalProperties: false,
      },
      async execute(args) {
        if (typeof args.expectedRev !== 'number') {
          return { ok: false, error: 'expectedRev 必填：请先调用 resume_latex_get 读取当前 rev 和内容，再传回 expectedRev。' };
        }
        const saved = store.saveResume(args.resume, args.expectedRev);
        if (!saved.ok) return saved;
        const result = await store.compileCurrent();
        const overview = result.overview;
        return {
          ok: true,
          saved: true,
          rev: overview.rev,
          message: overview.lastCompile?.ok
            ? '已保存并编译成功，面板会自动刷新。'
            : '简历数据已保存，但 PDF 编译失败，请看编译反馈。',
          ...compileFeedback(result),
          activeTemplateId: overview.activeTemplateId,
          sourceMode: overview.sourceMode,
        };
      },
    }),

    plainTool({
      name: 'resume_latex_set_template',
      description:
        '切换当前简历模板。templateId 必须是 resume_latex_list_templates 返回的 id；expectedRev 必填（用 resume_latex_get 读取的 rev）。切换后源码会恢复为模板生成（如果之前是手改的独立源码，会先归档）。会自动重新编译，返回编译结果。',
      parameters: {
        type: 'object',
        properties: {
          templateId: { type: 'string', description: '模板 id' },
          expectedRev: { type: 'integer', description: '必填：当前 rev（resume_latex_get 返回）' },
        },
        required: ['templateId', 'expectedRev'],
        additionalProperties: false,
      },
      async execute(args) {
        if (typeof args.expectedRev !== 'number') {
          return { ok: false, error: 'expectedRev 必填：请先调用 resume_latex_get 读取当前 rev，再切换模板。' };
        }
        const switched = store.setTemplate(String(args.templateId), args.expectedRev);
        if (!switched.ok) return switched;
        const result = await store.compileCurrent();
        const overview = result.overview;
        return {
          ok: true,
          rev: overview.rev,
          activeTemplateId: overview.activeTemplateId,
          message: overview.lastCompile?.ok ? '已切换模板并编译成功。' : '已切换模板，但编译失败。',
          ...compileFeedback(result),
        };
      },
    }),

    plainTool({
      name: 'resume_latex_compile',
      description:
        '用本机 XeLaTeX 把当前简历编译为 PDF。返回 ok、页数 pages、耗时、导出文件路径 exportPath；失败时返回 error、errorLines（关键错误行）和 logTail。修改简历后要调用此工具；它只编译当前状态，不会改动简历内容。',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      async execute() {
        const result = await store.compileCurrent();
        return {
          ok: result.ok,
          rev: result.overview.rev,
          ...compileFeedback(result),
        };
      },
    }),

    plainTool({
      name: 'resume_latex_get_source',
      description:
        '读取当前用于编译的完整 LaTeX 源码（main.tex）。sourceMode=template 时它由模板和简历数据实时生成；sourceMode=forked 时它是手改后保存的独立版本。返回 tex 字符串与 rev。',
      parameters: { type: 'object', properties: {}, additionalProperties: false },
      async execute() {
        const info = store.getTex();
        return {
          ok: true,
          rev: info.rev,
          sourceMode: info.sourceMode,
          activeTemplateId: info.activeTemplateId,
          tex: info.tex,
        };
      },
    }),

    plainTool({
      name: 'resume_latex_set_source',
      description:
        '把手动修改后的完整 LaTeX 源码保存为独立版本（forked），之后编译都会使用这份源码；这时结构化表单的修改不再影响 PDF。仅在你确实需要手改 LaTeX 时使用。expectedRev 必填（用 resume_latex_get 读取的 rev）。保存后会自动编译验证，失败时返回错误行。要回到模板生成的源码，调用 resume_latex_reset_source 或 resume_latex_set_template。',
      parameters: {
        type: 'object',
        properties: {
          tex: { type: 'string', description: '完整的 LaTeX 源码（应包含 \\documentclass … \\begin{document} … \\end{document}）' },
          expectedRev: { type: 'integer', description: '必填：当前 rev（resume_latex_get 返回）' },
        },
        required: ['tex', 'expectedRev'],
        additionalProperties: false,
      },
      async execute(args) {
        if (typeof args.expectedRev !== 'number') {
          return { ok: false, error: 'expectedRev 必填：请先调用 resume_latex_get 读取当前 rev，再保存源码。' };
        }
        const saved = store.saveTex(args.tex, args.expectedRev);
        if (!saved.ok) return saved;
        const result = await store.compileCurrent();
        return {
          ok: true,
          saved: true,
          rev: result.overview.rev,
          sourceMode: result.overview.sourceMode,
          message: result.ok ? '已保存为独立 LaTeX 源码并编译成功。' : '源码已保存为独立版本，但编译失败。',
          ...compileFeedback(result),
        };
      },
    }),

    plainTool({
      name: 'resume_latex_reset_source',
      description: '放弃手改的独立 LaTeX 源码，恢复为模板根据表单数据生成的源码，并重新编译。expectedRev 必填（用 resume_latex_get 读取的 rev）。',
      parameters: {
        type: 'object',
        properties: {
          expectedRev: { type: 'integer', description: '必填：当前 rev（resume_latex_get 返回）' },
        },
        required: ['expectedRev'],
        additionalProperties: false,
      },
      async execute(args) {
        if (typeof args.expectedRev !== 'number') {
          return { ok: false, error: 'expectedRev 必填：请先调用 resume_latex_get 读取当前 rev，再恢复模板源码。' };
        }
        const reset = store.resetTex(args.expectedRev);
        if (!reset.ok) return reset;
        const result = await store.compileCurrent();
        return {
          ok: true,
          rev: result.overview.rev,
          sourceMode: result.overview.sourceMode,
          ...compileFeedback(result),
        };
      },
    }),
  ];

  const disposers = tools.map((tool) => ctx.tools.register(tool));
  return () => {
    for (const dispose of disposers) {
      try {
        dispose?.();
      } catch {
        /* ignore */
      }
    }
  };
}

export { listTemplates };
