/**
 * Same-origin HTTP API for the browser UI.
 *
 * The routes live under /dsh-resume-latex/api and are registered on the host's
 * own WebServer, so the client uses the host's normal session admission. The
 * compile route only accepts same-origin authenticated requests like every
 * other host route.
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { getTemplate, templatePreviewPath } from './templates.js';
import { chatWithModel } from './chat.js';

export const API_PREFIX = '/dsh-resume-latex/api';

class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

function sendJson(res, status, body) {
  const text = JSON.stringify(body);
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.end(text);
}

async function readJsonBody(req, limit = 2 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > limit) throw new HttpError(413, '请求内容太大。');
    chunks.push(chunk);
  }
  if (total === 0) return {};
  try {
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    throw new HttpError(400, '请求内容不是有效的 JSON。');
  }
}

function contentDisposition(stem) {
  const ascii = 'resume.pdf';
  const encoded = encodeURIComponent(`${stem}.pdf`);
  return `attachment; filename="${ascii}"; filename*=UTF-8''${encoded}`;
}

const MIME = {
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
};

/**
 * Register the API prefix route. Returns a disposer.
 */
export function registerRoutes(ctx, store, logger = console) {
  const handle = async (req, res) => {
    try {
      const url = new URL(req.url ?? '/', 'http://127.0.0.1');
      let sub = url.pathname.startsWith(API_PREFIX) ? url.pathname.slice(API_PREFIX.length) : '';
      if (sub === '') sub = '/';
      const method = req.method ?? 'GET';

      if (method === 'GET' && sub === '/overview') {
        sendJson(res, 200, { ok: true, overview: store.overview() });
        return;
      }

      if (method === 'GET' && sub === '/tex') {
        const result = store.getTex();
        sendJson(res, 200, { ok: true, ...result });
        return;
      }

      if (method === 'GET' && sub === '/pdf') {
        const file = store.pdfPath();
        let stat;
        try {
          stat = await fsp.stat(file);
        } catch {
          sendJson(res, 404, { ok: false, error: '还没有生成 PDF，请先编译。' });
          return;
        }
        if (!stat.isFile()) {
          sendJson(res, 404, { ok: false, error: '还没有生成 PDF。' });
          return;
        }
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/pdf');
        res.setHeader('Content-Length', String(stat.size));
        res.setHeader('Cache-Control', 'no-store');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        if (url.searchParams.get('download') === '1') {
          const resume = store.readResume();
          const stem = (resume?.basics?.name || '我的').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').slice(0, 40) || '我的';
          res.setHeader('Content-Disposition', contentDisposition(`${stem}-简历`));
        }
        if (method === 'HEAD') {
          res.end();
          return;
        }
        const stream = fs.createReadStream(file);
        stream.on('error', () => {
          if (!res.headersSent) sendJson(res, 404, { ok: false, error: '读取 PDF 失败，请重新编译。' });
          else res.destroy();
        });
        res.on('close', () => stream.destroy());
        stream.pipe(res);
        return;
      }

      if (method === 'GET' && sub === '/template-preview') {
        const id = url.searchParams.get('id') ?? '';
        if (!getTemplate(id)) {
          sendJson(res, 404, { ok: false, error: '模板不存在。' });
          return;
        }
        const file = templatePreviewPath(id);
        if (!file) {
          sendJson(res, 404, { ok: false, error: '该模板暂无预览图。' });
          return;
        }
        const ext = path.extname(file).toLowerCase();
        const stat = await fsp.stat(file);
        res.statusCode = 200;
        res.setHeader('Content-Type', MIME[ext] ?? 'application/octet-stream');
        res.setHeader('Content-Length', String(stat.size));
        res.setHeader('Cache-Control', 'public, max-age=3600');
        res.setHeader('X-Content-Type-Options', 'nosniff');
        if (method === 'HEAD') {
          res.end();
          return;
        }
        const stream = fs.createReadStream(file);
        stream.on('error', () => {
          if (!res.headersSent) sendJson(res, 404, { ok: false, error: '读取模板预览失败。' });
          else res.destroy();
        });
        res.on('close', () => stream.destroy());
        stream.pipe(res);
        return;
      }

      const bodyRequired = method === 'POST' || method === 'PUT';
      let body = null;
      if (bodyRequired) {
        const ct = String(req.headers['content-type'] ?? '');
        if (!ct.toLowerCase().includes('application/json')) {
          throw new HttpError(415, '请求必须使用 application/json。');
        }
        body = await readJsonBody(req);
      }

      if (method === 'PUT' && sub === '/resume') {
        const result = store.saveResume(body?.resume, body?.expectedRev);
        sendJson(res, result.ok ? 200 : 409, result);
        return;
      }

      if (method === 'PUT' && sub === '/profile') {
        const result = store.writeProfile(body?.text);
        sendJson(res, 200, result);
        return;
      }

      if (method === 'POST' && sub === '/chat') {
        const result = await chatWithModel(ctx, store, body, AbortSignal.timeout(120000));
        sendJson(res, 200, result);
        return;
      }

      if (method === 'POST' && sub === '/template') {
        const result = store.setTemplate(String(body?.templateId ?? ''), body?.expectedRev);
        sendJson(res, result.ok ? 200 : 409, result);
        return;
      }

      if (method === 'POST' && sub === '/compile') {
        const result = await store.compileCurrent();
        sendJson(res, 200, result);
        return;
      }

      if (method === 'POST' && sub === '/tex') {
        const result = store.saveTex(body?.tex, body?.expectedRev);
        sendJson(res, result.ok ? 200 : 409, result);
        return;
      }

      if (method === 'POST' && sub === '/tex/reset') {
        const result = store.resetTex();
        sendJson(res, 200, result);
        return;
      }

      if (method === 'POST' && sub === '/reset') {
        const result = store.resetResume(body?.kind === 'blank' ? 'blank' : 'sample');
        sendJson(res, 200, result);
        return;
      }

      sendJson(res, 404, { ok: false, error: '接口不存在。' });
    } catch (error) {
      const status = error instanceof HttpError ? error.status : 500;
      const message = error instanceof Error ? error.message : String(error);
      if (status >= 500) logger?.error?.(`[dsh-resume-latex] ${message}`);
      try {
        if (!res.headersSent) sendJson(res, status, { ok: false, error: message });
        else res.end();
      } catch {
        /* response already gone */
      }
    }
  };

  const dispose = ctx.webServer.register({
    kind: 'prefix',
    path: API_PREFIX,
    handler: (req, res) => handle(req, res),
  });
  return dispose;
}
