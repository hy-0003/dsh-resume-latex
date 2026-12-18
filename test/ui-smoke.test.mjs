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

const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const engine = findXelatex();

test('client bundle + host API: load, edit, switch template, source fork/reset', { skip: !engine.available, timeout: 300000 }, async () => {
  const dataDir = fs.mkdtempSync(path.join(os.tmpdir(), 'dsh-resume-latex-e2e-'));
  const store = new ResumeStore({ dataDir });
  let routeHandler;
  const fakeRouteCtx = {
    webServer: {
      register(route) {
        routeHandler = route.handler;
        return () => {};
      },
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
    assert.equal(sidebar.options.label(), '简历');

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
    assert.ok(screen.getByText('墨蓝经典'));

    // Initial compile finishes automatically; the PDF iframe appears.
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
    }, { timeout: 90000 });
    console.log('TEST: initial compile ok');
    await waitFor(() => assert.ok(document.querySelector('iframe.rl-pdf')), { timeout: 10000 });

    // Edit a basic field: debounce -> PUT /resume -> recompile.
    const nameInput = screen.getByLabelText('姓名');
    fireEvent.change(nameInput, { target: { value: '张小明' } });
    await waitFor(() => assert.equal(store.readResume().basics.name, '张小明'), { timeout: 15000 });
    console.log('TEST: name saved');
    await waitFor(() => {
      const state = store.readState();
      assert.equal(state.lastCompile?.ok, true, state.lastCompile?.error);
      assert.equal(state.lastCompile.atRev, state.rev);
      assert.ok(state.lastCompile.atRev > 1);
    }, { timeout: 60000 });
    console.log('TEST: name compiled');

    // Gallery: filter chips exist, switch template through the card button.
    fireEvent.click(screen.getByRole('tab', { name: '模板库' }));
    console.log('TEST: gallery opened');
    await screen.findByRole('heading', { name: '模板库' });
    assert.ok(screen.getByRole('button', { name: '双栏' }));
    const jadeCard = screen.getByRole('heading', { name: '青瓷极简' }).closest('article');
    assert.ok(jadeCard);
    fireEvent.click(within(jadeCard).getByRole('button', { name: '使用此模板' }));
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
    fireEvent.change(editor, { target: { value: `${original}\n% dsh-ui-smoke\n` } });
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
    fireEvent.click(screen.getByRole('button', { name: '恢复模板生成源码' }));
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
