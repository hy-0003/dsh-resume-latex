import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { normalizeResume, createEmptyResume, createSection, sectionHasContent, renderableSections, resumeFileStem } from '../shared/schema.js';
import { latexEscape, latexInline, latexBlock, webLink, renderResumeTex } from '../lib/latex.js';
import { ResumeStore } from '../lib/store.js';
import { listTemplates, renderTemplate, templatePreviewPath, SAMPLE_RESUME_PATH, SAMPLE_RESUME_EN_PATH } from '../lib/templates.js';
import { apiPath } from '../client/src/api.js';
import { parseModelReply, tryParseModelReply, chatWithModel } from '../lib/chat.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const sample = JSON.parse(fs.readFileSync(SAMPLE_RESUME_PATH, 'utf8'));
const sampleEn = JSON.parse(fs.readFileSync(SAMPLE_RESUME_EN_PATH, 'utf8'));

test('resume schema normalizes and preserves order and highlights', () => {
  const normalized = normalizeResume(sample);
  assert.equal(normalized.basics.name, '林知远');
  assert.deepEqual(normalized.sections.map((s) => s.id), ['summary', 'education', 'experience', 'projects', 'skills', 'awards']);
  const exp = normalized.sections.find((s) => s.type === 'experience');
  assert.equal(exp.items.length, 2);
  assert.ok(exp.items[0].highlights[0].includes('**性能优化**'));
  // unknown fields are dropped and malformed values are coerced
  const odd = normalizeResume({ basics: { name: ' 张三 ', junk: 1 }, sections: [{ type: 'education', items: [{ school: '某大学', junk: 'x', highlights: ['a'] }] }] });
  assert.equal(odd.basics.name, '张三');
  assert.equal(odd.basics.junk, undefined);
  assert.equal(odd.sections[0].items[0].junk, undefined);
  assert.equal(odd.sections[0].title, '教育背景');
  assert.throws(() => normalizeResume(null), /简历数据/);
});

test('blank sections are hidden from templates until they have content', () => {
  const blank = createEmptyResume();
  const sec = createSection('projects');
  assert.equal(sectionHasContent(sec), false);
  sec.visible = true;
  sec.items[0].name = '一个项目';
  assert.equal(sectionHasContent(sec), true);
  assert.equal(renderableSections({ sections: [sec] }).length, 1);
  sec.visible = false;
  assert.equal(renderableSections({ sections: [sec] }).length, 0);
  assert.equal(resumeFileStem({ basics: { name: '张/三' } }), '张三-简历');
});

test('LaTeX escaping and inline markup produce safe commands', () => {
  assert.equal(latexEscape('A&B 100% $x_1$ #2 {y} ~ ^ \\'), 'A\\&B 100\\% \\$x\\_1\\$ \\#2 \\{y\\} \\textasciitilde{} \\textasciicircum{} \\textbackslash{}');
  assert.equal(latexInline('**性能** 与 [链接](https://example.com/a_b)'), '\\textbf{性能} 与 \\href{https://example.com/a\\_b}{链接}');
  assert.equal(latexInline('a\nb'), 'a b');
  assert.equal(latexBlock('第一段\n第二段'), '第一段\\par\n第二段');
  assert.equal(latexInline('未闭合 **bold'), '未闭合 **bold');
  assert.equal(webLink('example.com'), '\\href{https://example.com}{example.com}');
  assert.equal(webLink(''), '');
  // Template output uses raw helper values, while plain expressions are escaped.
  const tex = renderResumeTex('<%= name %> / <%- inline(bold) %>', { basics: {}, sections: [] }, { name: 'A&B', bold: '**好**' });
  assert.equal(tex.trim(), 'A\\&B / \\textbf{好}');
});

test('all bundled templates render the sample and have previews', () => {
  const templates = listTemplates();
  assert.equal(templates.length >= 3 && templates.length <= 8, true, `expected 3–8 templates, got ${templates.length}`);
  assert.equal(new Set(templates.map((t) => t.id)).size, templates.length);
  for (const t of templates) {
    for (const tag of ['单栏', '通用']) {
      if (t.id === 'ink-classic') assert.ok(t.tags.includes(tag));
    }
    const p = templatePreviewPath(t.id);
    assert.ok(p && fs.existsSync(p), `preview missing for ${t.id}`);
    assert.ok(fs.statSync(p).size > 1024, `preview too small for ${t.id}`);
    const tex = renderTemplate(t.id, normalizeResume(sample));
    assert.ok(tex.includes('\\documentclass'), t.id);
    assert.ok(tex.includes('\\begin{document}') && tex.includes('\\end{document}'), t.id);
    assert.ok(tex.includes('林知远'), t.id);
    assert.ok(!tex.includes('<%'), `unprocessed tag in ${t.id}`);
    assert.ok(!tex.includes('\\textbackslash{}textbf'), `double-escaped markup in ${t.id}`);
    assert.ok(tex.includes('\\textbf{性能优化}'), `markup missing in ${t.id}`);
  }
});

test('English-first templates render English content and preserve inline markup', () => {
  const templates = listTemplates();
  const englishIds = templates.filter((t) => t.language === 'en').map((t) => t.id).sort();
  assert.deepEqual(englishIds, ['atlas-serif', 'meridian-modern', 'scholar-cv']);
  for (const id of englishIds) {
    const tex = renderTemplate(id, normalizeResume(sampleEn));
    assert.ok(tex.includes('\\documentclass'), id);
    assert.ok(tex.includes('Avery Lin'), id);
    assert.ok(tex.includes('\\textbf{Performance:}'), id);
    assert.ok(tex.includes('\\href{https://example.com/ui}{component library}'), id);
    assert.ok(!tex.includes('<%'), `unprocessed tag in ${id}`);
    // A minimal resume should still produce a valid document.
    const minimal = renderTemplate(id, normalizeResume({ basics: { name: 'Solo Name' }, sections: [] }));
    assert.ok(minimal.includes('Solo Name'), id);
    assert.ok(minimal.includes('\\end{document}'), id);
  }
});

test('apiPath keeps query strings for pdf/pdfRev, preview ids and download flags', () => {
  const previous = globalThis.document;
  globalThis.document = { baseURI: 'http://127.0.0.1:62920/' };
  try {
    assert.equal(apiPath('/overview'), '/dsh-resume-latex/api/overview');
    assert.equal(apiPath('/pdf?v=12'), '/dsh-resume-latex/api/pdf?v=12');
    assert.equal(apiPath('/pdf?download=1&v=12'), '/dsh-resume-latex/api/pdf?download=1&v=12');
    assert.equal(apiPath('/template-preview?id=jade-minimal&v=1.0.0'), '/dsh-resume-latex/api/template-preview?id=jade-minimal&v=1.0.0');
  } finally {
    if (previous === undefined) delete globalThis.document;
    else globalThis.document = previous;
  }
});

test('store revision, conflict, template switching, fork reset and archives', () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-resume-latex-store-'));
  try {
    const store = new ResumeStore({ dataDir: dir });
    assert.equal(store.readState().rev, 1);
    assert.equal(store.readResume().basics.name, '林知远');
    const r1 = store.readResume();
    r1.basics.name = '李四';
    const saved = store.saveResume(r1, 1);
    assert.equal(saved.ok, true);
    assert.equal(saved.overview.rev, 2);
    assert.equal(store.readResume().basics.name, '李四');
    const stale = store.saveResume(r1, 1);
    assert.equal(stale.ok, false);
    assert.equal(stale.conflict, true);
    assert.equal(stale.overview.rev, 2);

    const templated = store.setTemplate('jade-minimal', 2);
    assert.equal(templated.ok, true);
    assert.equal(templated.overview.activeTemplateId, 'jade-minimal');
    const revAfterTemplate = templated.overview.rev;

    const baseTex = store.getTex().tex;
    assert.ok(baseTex.includes('\\documentclass'));
    assert.ok(baseTex.includes('李四'));
    const fork = store.saveTex(`${baseTex}\n% hand edit\n`, revAfterTemplate);
    assert.equal(fork.ok, true);
    assert.equal(fork.overview.sourceMode, 'forked');
    assert.ok(store.getTex().tex.includes('% hand edit'));
    const revAfterFork = fork.overview.rev;

    // Editing structured data while forked does not replace the source.
    const data = store.readResume();
    data.basics.name = '王五';
    const savedWhileFork = store.saveResume(data, revAfterFork);
    assert.equal(savedWhileFork.ok, true);
    assert.ok(store.getTex().tex.includes('% hand edit'));
    assert.ok(!store.getTex().tex.includes('王五'));

    const reset = store.resetTex();
    assert.equal(reset.ok, true);
    assert.equal(reset.overview.sourceMode, 'template');
    assert.ok(store.getTex().tex.includes('王五'));
    assert.ok(!store.getTex().tex.includes('% hand edit'));
    const archived = fs.readdirSync(path.join(dir, 'archives'));
    assert.equal(archived.length, 1);

    // Switching template archives a fork too.
    store.saveTex('\\documentclass{article}\\begin{document}手改\\end{document}', store.readState().rev);
    const switched = store.setTemplate('ink-classic', store.readState().rev);
    assert.equal(switched.ok, true);
    assert.equal(switched.overview.sourceMode, 'template');
    assert.equal(fs.readdirSync(path.join(dir, 'archives')).length, 2);

    const blanked = store.resetResume('blank');
    assert.equal(blanked.overview.resume.sections.length, 0);
    const sampled = store.resetResume('sample');
    assert.ok(sampled.overview.resume.sections.length >= 5);

    const prof = store.writeProfile('# 我的素材\n- 真实项目 A');
    assert.equal(prof.ok, true);
    assert.equal(prof.overview.profile, '# 我的素材\n- 真实项目 A');
    assert.equal(store.overview().profile, '# 我的素材\n- 真实项目 A');
    assert.equal(store.readProfile(), '# 我的素材\n- 真实项目 A');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('host plugin registers resume tools, profile memory and no global system prompt section', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-resume-latex-plugin-'));
  try {
    const { apply } = await import('../lib/plugin.js');
    const tools = [];
    const sections = [];
    let capturedRoute = null;
    const fakeCtx = {
      effect(fn) { return fn(); },
      logger: console,
      tools: { register(tool) { tools.push(tool); return () => {}; } },
      webServer: { register(route) { capturedRoute = route; return () => {}; } },
      inject(deps, callback) {
        if (deps.includes('systemPrompt')) {
          callback({
            effect(fn) { return fn(); },
            systemPrompt: { section(section) { sections.push(section); return () => {}; } },
          });
        }
      },
    };
    apply(fakeCtx, { dataDir: dir });
    const names = tools.map((t) => t.name);
    for (const name of ['resume_latex_get', 'resume_latex_set', 'resume_latex_set_profile', 'resume_latex_compile']) {
      assert.ok(names.includes(name), `missing tool ${name}`);
    }
    const setProfile = tools.find((t) => t.name === 'resume_latex_set_profile');
    const saved = JSON.parse(await setProfile.execute({ text: '- 真实经历：做过项目 A', mode: 'append' }));
    assert.equal(saved.ok, true);
    const get = tools.find((t) => t.name === 'resume_latex_get');
    const got = JSON.parse(await get.execute({}));
    assert.ok(got.profile.includes('真实经历：做过项目 A'));
    assert.equal(sections.length, 0, 'no global prompt should leak into ordinary DSH sessions');
    assert.equal(capturedRoute?.path, '/dsh-resume-latex/api');
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

test('in-panel chat parser tolerates fenced/embedded JSON and leaves prose unparsed', () => {
  const parsed = parseModelReply('```json\n{"reply":"改好了。","resume":null}\n```');
  assert.equal(parsed.reply, '改好了。');
  assert.equal(parsed.resume, null);
  const embedded = tryParseModelReply('好的，我改一下：\n{"reply":"已改。","resume":null}\n有问题再告诉我。');
  assert.equal(embedded.reply, '已改。');
  assert.equal(tryParseModelReply('{"reply":"改好了","resume":null,}').reply, '改好了');
  assert.equal(tryParseModelReply('这不是 JSON'), null);
  assert.equal(tryParseModelReply(''), null);
  assert.throws(() => parseModelReply('这不是 JSON'), /格式不可用/);
});

test('chat never exposes a JSON-format error: it repairs silently or falls back to prose', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-resume-latex-chat-fallback-'));
  try {
    const store = new ResumeStore({ dataDir: dir });
    const seen = [];
    const makeCtx = (responses) => {
      let index = 0;
      return {
        get(name) {
          if (name === 'agentDefaultModel') return { currentSelection: () => ({ provider: 'fake', model: 'fake' }) };
          if (name === 'llm') {
            return {
              stream(options) {
                seen.push(options.messages[0].content[0].text);
                const text = responses[Math.min(index, responses.length - 1)];
                index += 1;
                return (async function* generate() {
                  yield { type: 'text-delta', text };
                  yield { type: 'finish', reason: { kind: 'completed' } };
                })();
              },
            };
          }
          return undefined;
        },
      };
    };

    const repaired = await chatWithModel(
      makeCtx(['好的，直接说你想改什么。', '{"reply":"好的，直接说你想改什么。","resume":null}']),
      store,
      { message: '你好' },
    );
    assert.equal(repaired.ok, true);
    assert.equal(repaired.reply, '好的，直接说你想改什么。');
    assert.equal(repaired.changed, false);
    assert.equal(seen.length, 2);
    assert.ok(seen[1].includes('格式修复'));
    assert.equal(store.readResume().basics.name, '林知远');

    seen.length = 0;
    const prose = await chatWithModel(
      makeCtx(['这是一段普通的自然语言回复。', '还是普通的自然语言。']),
      store,
      { message: '你好' },
    );
    assert.equal(prose.ok, true);
    assert.equal(prose.reply, '这是一段普通的自然语言回复。');
    assert.equal(prose.changed, false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
