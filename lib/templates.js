/**
 * Bundled template discovery and rendering.
 *
 * Each folder under templates/ is one template:
 *   template.json  id, name, description, tags, accent, version, license, …
 *   main.tex       complete XeLaTeX source with <%= … %> / <% … %> placeholders
 *   preview.png    first-page preview used by the gallery
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderResumeTex } from './latex.js';

export const PACKAGE_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const TEMPLATES_DIR = path.join(PACKAGE_DIR, 'templates');
export const SAMPLE_RESUME_PATH = path.join(PACKAGE_DIR, 'samples', 'sample-resume.json');
export const SAMPLE_RESUME_EN_PATH = path.join(PACKAGE_DIR, 'samples', 'sample-resume-en.json');

const PUBLIC_FIELDS = ['id', 'name', 'description', 'tags', 'accent', 'version', 'author', 'license', 'order', 'paper', 'language'];

function publicMeta(raw) {
  const meta = {};
  for (const key of PUBLIC_FIELDS) {
    if (raw[key] !== undefined) meta[key] = raw[key];
  }
  return meta;
}

let cachedList;

/** List template metadata in gallery order. */
export function listTemplates() {
  if (cachedList) return cachedList;
  let dirs = [];
  try {
    dirs = fs.readdirSync(TEMPLATES_DIR, { withFileTypes: true }).filter((d) => d.isDirectory());
  } catch {
    return [];
  }
  const out = [];
  for (const d of dirs) {
    const file = path.join(TEMPLATES_DIR, d.name, 'template.json');
    try {
      const raw = JSON.parse(fs.readFileSync(file, 'utf8'));
      const meta = publicMeta(raw);
      if (!meta.id) meta.id = d.name;
      if (!meta.name) meta.name = d.name;
      if (!meta.description) meta.description = '';
      if (!Array.isArray(meta.tags)) meta.tags = [];
      if (typeof meta.order !== 'number') meta.order = 100;
      meta.dir = d.name;
      out.push(meta);
    } catch {
      /* ignore malformed template directories */
    }
  }
  out.sort((a, b) => a.order - b.order || String(a.name).localeCompare(String(b.name), 'zh'));
  // Public output: no local dir.
  cachedList = out.map(({ dir, ...meta }) => meta);
  return cachedList;
}

export function resetTemplateCache() {
  cachedList = undefined;
}

export function getTemplate(id) {
  return listTemplates().find((t) => t.id === id) ?? null;
}

/** Physical directory of a template (validated against the list). */
export function templateDirPath(id) {
  const meta = getTemplate(id);
  if (!meta) return null;
  for (const d of fs.readdirSync(TEMPLATES_DIR, { withFileTypes: true })) {
    if (!d.isDirectory()) continue;
    try {
      const raw = JSON.parse(fs.readFileSync(path.join(TEMPLATES_DIR, d.name, 'template.json'), 'utf8'));
      if ((raw.id || d.name) === id) return path.join(TEMPLATES_DIR, d.name);
    } catch {
      /* ignore */
    }
  }
  return null;
}

export function templatePreviewPath(id) {
  const dir = templateDirPath(id);
  if (!dir) return null;
  for (const name of ['preview.png', 'preview.jpg', 'preview.jpeg', 'preview.webp', 'preview.svg']) {
    const p = path.join(dir, name);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

/** Read the template's main source. */
export function templateSource(id) {
  const dir = templateDirPath(id);
  if (!dir) throw new Error(`模板不存在：${id}`);
  return fs.readFileSync(path.join(dir, 'main.tex'), 'utf8');
}

/** Render resume data through a template's main.tex into a complete LaTeX document. */
export function renderTemplate(id, resume) {
  const meta = getTemplate(id);
  if (!meta) throw new Error(`模板不存在：${id}`);
  const source = templateSource(id);
  return renderResumeTex(source, resume, { template: meta, templates: listTemplates() });
}
