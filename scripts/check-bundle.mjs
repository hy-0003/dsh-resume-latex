/**
 * Static preflight for the bundle layout. Run: node scripts/check-bundle.mjs
 * Does not compile LaTeX; checks the things that would stop the loader or make
 * the Plugin Manager show broken metadata.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fail = (msg) => { console.error(`FAIL: ${msg}`); process.exitCode = 1; };
const ok = (msg) => console.log(`ok  ${msg}`);
const exists = (p) => fs.existsSync(path.join(root, p));

const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
if (pkg.name !== 'dsh-resume-latex') fail('unexpected package name');
if (!pkg.dsh?.bundle?.patch) fail('dsh.bundle.patch missing');
if (pkg.exports?.['./client'] !== './client.js') fail('./client export missing');
if (pkg.exports?.['./icon'] !== './icon.svg') fail('./icon export missing');
if (!pkg.exports?.['./locale/*.json']) fail('locale export missing');

for (const f of ['index.js', 'client.js', 'cordis.patch.yml', 'icon.svg', 'README.md', 'README.zh-CN.md', 'LICENSE', 'locale/zh.json', 'locale/en.json']) {
  if (!exists(f)) fail(`missing ${f}`); else ok(f);
}
for (const f of ['index.js', 'lib/plugin.js', 'lib/store.js', 'lib/routes.js', 'lib/tools.js', 'lib/templates.js', 'lib/latex.js', 'lib/tex.js', 'shared/schema.js', 'samples/sample-resume.json', 'samples/sample-resume-en.json']) {
  if (!exists(f)) fail(`missing ${f}`);
}
for (const f of ['locale/zh.json', 'locale/en.json']) {
  try {
    const j = JSON.parse(fs.readFileSync(path.join(root, f), 'utf8'));
    if (!j.meta?.title || !j.meta?.description) fail(`${f} lacks meta.title/description`);
  } catch (e) { fail(`${f}: ${e.message}`); }
}
const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
if (!client.startsWith('window.__ModuleLoader__.load({')) fail('client.js is not a loader bundle');
if (!client.includes('id: "dsh-resume-latex"')) fail('client bundle id mismatch');
for (const bad of ['@deepseek-ai/dsh-client-ui-primitives', '@deepseek-ai/dsh-client-ui-slots']) {
  if (client.includes(bad)) fail(`client bundle must not embed/import ${bad} as a module`);
}
if (client.length < 20000) fail('client.js looks too small');
ok(`client.js ${(client.length / 1024).toFixed(1)} KiB`);
const icon = fs.readFileSync(path.join(root, 'icon.svg'), 'utf8');
if (!icon.includes('<svg') || icon.includes('<script') || icon.includes('foreignObject')) fail('icon.svg problem');
if (fs.statSync(path.join(root, 'icon.svg')).size > 256 * 1024) fail('icon too large');
ok('icon.svg');

const templatesDir = path.join(root, 'templates');
const dirs = fs.readdirSync(templatesDir, { withFileTypes: true }).filter((d) => d.isDirectory());
if (dirs.length < 3 || dirs.length > 8) fail(`template count ${dirs.length} outside 3–8`);
for (const d of dirs) {
  const dir = path.join(templatesDir, d.name);
  const meta = JSON.parse(fs.readFileSync(path.join(dir, 'template.json'), 'utf8'));
  if (!meta.id || !meta.name || !meta.description || !Array.isArray(meta.tags)) fail(`${d.name}: template.json incomplete`);
  for (const f of ['main.tex', 'preview.png']) if (!fs.existsSync(path.join(dir, f))) fail(`${d.name}: missing ${f}`);
  if (fs.statSync(path.join(dir, 'preview.png')).size > 600 * 1024) fail(`${d.name}: preview larger than ~600 KiB`);
}
ok(`${dirs.length} templates with metadata, main.tex and preview.png`);
console.log(process.exitCode ? '\nPreflight FAILED' : '\nPreflight passed');
