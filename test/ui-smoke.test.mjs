/**
 * Integration smoke test: loads the real client bundle in jsdom, serves the
 * real Host API on a loopback HTTP server, and drives the main flow with real
 * XeLaTeX compilation. Skipped automatically when xelatex is absent.
 */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { ResumeStore } from '../lib/store.js';
import { registerRoutes } from '../lib/routes.js';
import { findXelatex } from '../lib/tex.js';
import { listTemplates } from '../lib/templates.js';

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const engine = findXelatex();

test('client bundle + host API: load, edit, switch template, source fork/reset', { skip: !engine.available, timeout: 300000 }, async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-resume-latex-e2e-'));
  const store = new ResumeStore({ dataDir });
  let routeHandler;
  let fakeModelReply = () => ({ reply: '好的。', resume: null });
  const llmCalls = [];
  const fakeRouteCtx = {
    webServer: {
      register(route) {
        routeHandler = route.handler;
        return () => {};
      },
    },
    get(name) {
      if (name === 'llm') {
        return {
          stream(options) {
            llmCalls.push(options);
            const result = fakeModelReply(options);
            return (async function* generate() {
              yield { type: 'text-delta', text: JSON.stringify(result) };
              yield { type: 'finish', reason: { kind: 'completed' } };
            })();
          },
        };
      }
      if (name === 'agentDefaultModel') {
        return { currentSelection: () => ({ provider: 'fake-provider', model: 'fake-model' }) };
      }
      return undefined;
    },
  };
  registerRoutes(fakeRouteCtx, store, console);
  assert.equal(typeof routeHandler, 'function');

  const server = http.createServer((req, res) => { void routeHandler(req, res); });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const port = server.address().port;
  const origin = `http://127.0.0.1:${port}`;

  const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', {
    url: `${origin}/`,
    pretendToBeVisual: true,
  });

  const savedGlobals = {};
  const globalKeys = [
    'window', 'document', 'HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement',
    'Node', 'Element', 'Event', 'MouseEvent', 'KeyboardEvent', 'MutationObserver', 'getComputedStyle',
    'requestAnimationFrame', 'cancelAnimationFrame', 'fetch',
  ];
  for (const k of globalKeys) savedGlobals[k] = globalThis[k];

  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  for (const k of ['HTMLElement', 'HTMLInputElement', 'HTMLTextAreaElement', 'Node', 'Element', 'Event', 'MouseEvent', 'KeyboardEvent', 'MutationObserver']) {
    globalThis[k] = dom.window[k];
  }
  globalThis.getComputedStyle = dom.window.getComputedStyle.bind(dom.window);
  globalThis.requestAnimationFrame = dom.window.requestAnimationFrame.bind(dom.window);
  globalThis.cancelAnimationFrame = dom.window.cancelAnimationFrame.bind(dom.window);

  const nodeFetch = savedGlobals.fetch ?? fetch;
  globalThis.fetch = (input, init) => {
    const url = typeof input === 'string' ? new URL(input, `${origin}/`).toString() : input;
    return nodeFetch(url, init);
  };
  dom.window.fetch = globalThis.fetch;
  dom.window.confirm = () => true;
  globalThis.IS_REACT_ACT_ENVIRONMENT = true;

  let loaded;
  dom.window.__ModuleLoader__ = { load(def) { loaded = def; } };

  let cleanup = () => {};
  try {
    // Evaluate the built browser artifact exactly as the loader would.
    require(path.join(here, '..', 'client.js'));
    assert.equal(loaded.id, 'dsh-resume-latex');
    const client = loaded.factory(require);
    assert.equal(typeof client.apply, 'function');

    const registrations = {};
    const slots = {
      inject(name, register) { register(); },
      register(options, component) {
        const key = options.key ?? options.id ?? '';
        registrations[`${options.name}:${key}`] = { options, component };
        return () => {};
      },
    };
    client.apply({ slots });
    assert.ok(registrations['main:dsh-resume-latex']?.component);
    const sidebar = registrations['sidebar.panellist:dsh-resume-latex'];
    assert.ok(sidebar);
    assert.equal(sidebar.options.label(), '简墨');

    const React = require('react');
    const { render, screen, fireEvent, waitFor, within, cleanup: unmount } = await import('@testing-library/react');
    cleanup = unmount;

    const MainPanel = registrations['main:dsh-resume-latex'].component;
    console.log('TEST: render');
    render(React.createElement(MainPanel));

    // The overview loads and the sample resume appears in the form.
    await screen.findByText('基本信息', {}, { timeout: 15000 });
    console.log('TEST: overview loaded');
    assert.ok(screen.getByDisplayValue('林知远'));
    assert.ok(screen.getByText('Atlas Serif'));
    assert.equal(document.querySelectorAll('[placeholder]').length, 0, 'form fields must not show placeholder hints');

    // Initial compile finishes automatically; the PDF iframe appears.
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });
    console.log('TEST: initial compile ok');
    await waitFor(() => assert.ok(document.querySelector('iframe.rl-pdf')), { timeout: 10000 });
    const firstPdfSrc = document.querySelector('iframe.rl-pdf').getAttribute('src');
    assert.ok(firstPdfSrc.includes('?v='), `pdf preview URL lost its cache-busting query: ${firstPdfSrc}`);
    const downloadLink = screen.getByRole('link', { name: '导出 PDF' });
    const downloadHref = downloadLink.getAttribute('href');
    assert.ok(downloadHref.includes('download=1') && downloadHref.includes('&v='), `download URL lost query: ${downloadHref}`);
    // The stable published PDF (outside builds/current) is served by the route,
    // and download=1 delivers the Chinese filename header.
    assert.equal(store.pdfPath(), path.join(dataDir, 'resume.pdf'));
    assert.ok(fs.existsSync(store.pdfPath()));
    const pdfResponse = await globalThis.fetch(firstPdfSrc);
    assert.equal(pdfResponse.status, 200);
    const pdfBytes = Buffer.from(await pdfResponse.arrayBuffer());
    assert.equal(pdfBytes.subarray(0, 4).toString(), '%PDF');
    const downloadResponse = await globalThis.fetch(downloadHref);
    assert.equal(downloadResponse.status, 200);
    assert.match(downloadResponse.headers.get('content-disposition') || '', /attachment/);
    assert.match(downloadResponse.headers.get('content-disposition') || '', /filename\*=UTF-8''/);
    await downloadResponse.arrayBuffer();

    // Edit a basic field: debounce -> PUT /resume -> recompile.
    const nameInput = screen.getByLabelText('姓名');
    fireEvent.change(nameInput, { target: { value: '张小明' } });
    await waitFor(() => assert.equal(store.readResume().basics.name, '张小明'), { timeout: 15000 });
    // Saving happens quickly; the preview compile is lazy and must not have
    // started in the quiet window right after the save.
    assert.notEqual(store.readState().lastCompile.atRev, store.readState().rev, 'compile started immediately after save instead of waiting for quiet');
    console.log('TEST: name saved');
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
      assert.ok(state.lastCompile.atRev > 1);
    }, { timeout: 60000 });
    await waitFor(() => {
      const src = document.querySelector('iframe.rl-pdf')?.getAttribute('src');
      assert.ok(src && src !== firstPdfSrc, 'PDF iframe src did not change after a new successful compile');
    }, { timeout: 15000 });
    console.log('TEST: name compiled');

    // Highlight formatting: select text in a bullet, click the B button.
    const bullet = [...document.querySelectorAll('textarea.rl-hl-input')]
      .find((t) => t.value.includes('参与商家后台重构'));
    assert.ok(bullet, 'sample highlight textarea missing');
    bullet.focus();
    bullet.setSelectionRange(0, 8); // 参与商家后台重构
    const bulletRow = bullet.closest('.rl-hl-row');
    assert.ok(bulletRow);
    fireEvent.click(within(bulletRow).getByTitle('把选中的文字加粗（**文字**）'));
    await waitFor(() => {
      const exp = store.readResume().sections.find((s) => s.id === 'experience');
      assert.ok(exp.items[1].highlights[0].startsWith('**参与商家后台重构**'));
    }, { timeout: 15000 });
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 60000 });
    console.log('TEST: bold formatting saved and compiled');

    // Gallery: filter chips exist, switch template through the card button.
    fireEvent.click(screen.getByRole('tab', { name: '模板库' }));
    console.log('TEST: gallery opened');
    await screen.findByRole('heading', { name: '模板库' });
    assert.ok(screen.getByRole('button', { name: '双栏' }));
    const previewUrls = [...document.querySelectorAll('.rl-tcard-preview img')].map((img) => img.getAttribute('src'));
    assert.equal(previewUrls.length, listTemplates().length);
    assert.ok(previewUrls.every((u) => u.includes('?id=') && u.includes('&v=')), `template preview URLs lost their ids: ${previewUrls[0]}`);
    const previewResponse = await globalThis.fetch(previewUrls[0]);
    assert.equal(previewResponse.status, 200);
    assert.match(previewResponse.headers.get('content-type') || '', /image\/png/);
    await previewResponse.arrayBuffer();
    const jadeCard = screen.getByRole('heading', { name: '青瓷极简' }).closest('article');
    assert.ok(jadeCard);
    fireEvent.click(within(jadeCard).getByRole('button', { name: '使用' }));
    await waitFor(() => assert.equal(store.readState().activeTemplateId, 'jade-minimal'), { timeout: 20000 });
    console.log('TEST: template switched');
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });
    await screen.findByText('基本信息', {}, { timeout: 15000 });
    console.log('TEST: back in edit after switch');

    // Source view: generated source is loaded, editing and saving forks it.
    fireEvent.click(screen.getByRole('tab', { name: 'LaTeX 源码' }));
    console.log('TEST: source view clicked');
    const editor = await waitFor(() => {
      const el = document.querySelector('textarea[aria-label="LaTeX 源码编辑器"]');
      assert.ok(el && el.value.includes('\\documentclass'), 'source editor not loaded');
      return el;
    }, { timeout: 20000 });
    const original = editor.value;
    console.log('TEST: source editor loaded');

    // Dirty-source conflict: an external save (DSH tool, another panel) must
    // produce a conflict instead of silently overwriting the unsaved source.
    fireEvent.change(editor, { target: { value: `${original}\n% local unsaved\n` } });
    const remote = store.readResume();
    remote.sections.find((s) => s.id === 'summary').text += ' 【远程改稿】';
    assert.equal(store.saveResume(remote, store.readState().rev).ok, true);
    await screen.findByText(/内容已在别处更新/, {}, { timeout: 15000 });
    console.log('TEST: source conflict banner shown');
    fireEvent.click(screen.getByRole('button', { name: '载入最新' }));
    await waitFor(() => {
      const el = document.querySelector('textarea[aria-label="LaTeX 源码编辑器"]');
      assert.ok(el);
      assert.ok(!el.value.includes('% local unsaved'), 'stale local source was not replaced on load latest');
      assert.ok(el.value.includes('【远程改稿】'), 'reloaded source lacks the remote edit');
    }, { timeout: 20000 });
    const reloadedEditor = document.querySelector('textarea[aria-label="LaTeX 源码编辑器"]');
    console.log('TEST: source conflict resolved and reloaded');

    fireEvent.change(reloadedEditor, { target: { value: `${reloadedEditor.value}\n% dsh-ui-smoke\n` } });
    fireEvent.click(screen.getByRole('button', { name: '保存并编译' }));
    await waitFor(() => assert.equal(store.readState().sourceMode, 'forked'), { timeout: 20000 });
    console.log('TEST: source forked');
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.sourceMode, 'forked');
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });
    const built = fs.readFileSync(path.join(dataDir, 'builds', 'current', 'main.tex'), 'utf8');
    assert.ok(built.includes('% dsh-ui-smoke'));
    console.log('TEST: forked compile ok');

    // Reset back to the template-generated source.
    fireEvent.click(screen.getByRole('button', { name: '恢复模板' }));
    await waitFor(() => assert.equal(store.readState().sourceMode, 'template'), { timeout: 20000 });
    console.log('TEST: source reset');
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.sourceMode, 'template');
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });

    // Back to the form; add a section module.
    fireEvent.click(screen.getByRole('tab', { name: '编辑简历' }));
    await screen.findByText('基本信息', {}, { timeout: 15000 });
    console.log('TEST: back in edit after reset');
    const before = store.readResume().sections.length;
    const addCustom = [...screen.getAllByRole('button')].find((b) => b.textContent.trim() === '＋ 自定义模块');
    assert.ok(addCustom, 'add-module button missing');
    fireEvent.click(addCustom);
    console.log('TEST: add custom clicked');
    await waitFor(() => assert.equal(store.readResume().sections.length, before + 1), { timeout: 15000 });
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });
    console.log('TEST: all stages completed');

    // DSH 执笔 tab: an in-panel conversation backed by DSH's default model —
    // no workspace Session is created and the transcript stays inside the panel.
    fireEvent.click(screen.getByRole('tab', { name: 'DSH 执笔' }));
    await screen.findByRole('heading', { name: '让 DSH 执笔' });
    assert.ok(screen.getByText('发送后可在 DSH 对话里继续聊。'));
    assert.equal(screen.queryByText(/告诉它你想怎么改/), null);
    const chatInput = document.querySelector('textarea.rl-chatinput');
    assert.ok(chatInput, 'AI dialog box missing');
    assert.equal(document.querySelectorAll('textarea').length, 1, 'AI tab should contain only the dialog textarea');
    assert.equal(document.querySelector('.rl-profile'), null);
    assert.equal(document.querySelector('.rl-recipe'), null);
    assert.equal(screen.queryByText('我的素材'), null);
    assert.equal(screen.queryByText('它是怎么工作的'), null);
    assert.equal(chatInput.getAttribute('placeholder'), null);
    assert.equal(document.querySelectorAll('[placeholder]').length, 0);
    assert.equal(screen.getByRole('button', { name: '发给 DSH' }).disabled, true);

    fakeModelReply = () => ({ reply: '要先看你的目标岗位。', resume: null });
    fireEvent.change(chatInput, { target: { value: '我想申产品经理' } });
    fireEvent.click(screen.getByRole('button', { name: '发给 DSH' }));
    await screen.findByText('要先看你的目标岗位。', {}, { timeout: 15000 });
    assert.equal(llmCalls.length, 1);
    assert.equal(llmCalls[0].provider, 'fake-provider');
    assert.equal(llmCalls[0].model, 'fake-model');
    assert.ok(llmCalls[0].system.includes('最终回答都必须是且仅是一个 JSON 对象'));

    // A half-written prompt survives switching to another 简墨 view and back.
    fireEvent.change(chatInput, { target: { value: '写了一半的提示词' } });
    fireEvent.click(screen.getByRole('tab', { name: '模板库' }));
    await screen.findByRole('heading', { name: '模板库' });
    fireEvent.click(screen.getByRole('tab', { name: 'DSH 执笔' }));
    await screen.findByRole('heading', { name: '让 DSH 执笔' });
    const chatInput2 = document.querySelector('textarea.rl-chatinput');
    assert.equal(chatInput2.value, '写了一半的提示词');
    assert.ok(screen.getByText('要先看你的目标岗位。'));

    fakeModelReply = () => {
      const resume = JSON.parse(JSON.stringify(store.readResume()));
      resume.basics.headline = '高级产品经理';
      return { reply: '已按产品经理方向调整求职意向。', resume };
    };
    fireEvent.change(chatInput2, { target: { value: '把求职意向改成高级产品经理' } });
    fireEvent.click(screen.getByRole('button', { name: '发给 DSH' }));

    // Switch away from the whole 简墨 panel (as if opening another DSH
    // conversation) while the request is in flight. It must keep running, and
    // its user message + reply must still be there when the panel comes back.
    cleanup();
    render(React.createElement(MainPanel));
    await screen.findByRole('tab', { name: 'DSH 执笔' }, { timeout: 15000 });
    fireEvent.click(screen.getByRole('tab', { name: 'DSH 执笔' }));
    await screen.findByText('已按产品经理方向调整求职意向。', {}, { timeout: 90000 });
    assert.equal(store.readResume().basics.headline, '高级产品经理');
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });
    assert.equal(llmCalls.length, 2);
    assert.ok(llmCalls[1].messages[0].content[0].text.includes('我想申产品经理'));
    assert.ok(llmCalls[1].messages[0].content[0].text.includes('要先看你的目标岗位。'));
    assert.ok(screen.getByText('已更新简历'));
    console.log('TEST: DSH 执笔 in-panel chat edits & compiles the resume');
  } finally {
    cleanup();
    server.close();
    dom.window.close();
    for (const k of globalKeys) {
      if (savedGlobals[k] === undefined) delete globalThis[k];
      else globalThis[k] = savedGlobals[k];
    }
    fs.rmSync(dataDir, { recursive: true, force: true });
  }
});
