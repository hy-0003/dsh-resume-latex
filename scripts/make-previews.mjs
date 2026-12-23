/**
 * Dev helper: compile the sample resume with every bundled template and
 * replace templates/<id>/preview.png with the rendered first page.
 *
 * Usage: node scripts/make-previews.mjs [templateId ...]
 * Needs xelatex and pdftoppm on PATH (both ship with a typical TeX Live).
 */
import { execFile } from 'node:child_process';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { fileURLToPath, pathToFileURL } from 'node:url';

const execFileAsync = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const { ResumeStore } = await import(pathToFileURL(path.join(root, 'lib', 'store.js')).href);
const { listTemplates, templateDirPath, SAMPLE_RESUME_EN_PATH } = await import(pathToFileURL(path.join(root, 'lib', 'templates.js')).href);

const only = process.argv.slice(2);
const templates = listTemplates().filter((t) => only.length === 0 || only.includes(t.id));
if (templates.length === 0) {
  console.error('No matching templates.');
  process.exit(1);
}

const tempRoot = await fsp.mkdtemp(path.join(os.tmpdir(), 'dsh-resume-latex-previews-'));
try {
  for (const meta of templates) {
    const dataDir = path.join(tempRoot, meta.id);
    const samplePath = String(meta.language || '').toLowerCase().startsWith('en') ? SAMPLE_RESUME_EN_PATH : undefined;
    const store = new ResumeStore({ dataDir, samplePath });
    store.setTemplate(meta.id);
    const result = await store.compileCurrent();
    if (!result.ok) {
      console.error(`FAILED ${meta.id}: ${result.overview.lastCompile?.error}`);
      console.error((result.overview.lastCompile?.errorLines ?? []).join('\n'));
      process.exitCode = 1;
      continue;
    }
    const pdf = store.pdfPath();
    const outBase = path.join(tempRoot, meta.id);
    await execFileAsync('pdftoppm', ['-png', '-r', '120', '-f', '1', '-singlefile', pdf, outBase], {
      windowsHide: true,
      maxBuffer: 16 * 1024 * 1024,
    });
    const png = `${outBase}.png`;
    const targetDir = templateDirPath(meta.id);
    await fsp.copyFile(png, path.join(targetDir, 'preview.png'));
    console.log(`OK ${meta.id}: ${result.overview.lastCompile.pages} page(s), preview.png updated`);
  }
} finally {
  await fsp.rm(tempRoot, { recursive: true, force: true });
}
