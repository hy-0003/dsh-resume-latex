/**
 * XeLaTeX discovery and compilation.
 *
 * We only ever run the user's local xelatex with shell escape disabled.
 * Templates are trusted, reviewed files bundled in this package; the resume
 * data is escaped before it reaches LaTeX.
 */

import { execFile } from 'node:child_process';
import fsp from 'node:fs/promises';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';

const execFileAsync = promisify(execFile);
const IS_WIN = process.platform === 'win32';

const XELATEX_ARGS = [
  '-interaction=nonstopmode',
  '-halt-on-error',
  '-file-line-error',
  '-no-shell-escape',
  'main.tex',
];

function existsFile(p) {
  try {
    return fs.statSync(p).isFile();
  } catch {
    return false;
  }
}

function candidates() {
  const list = [];
  if (process.env.DSH_RESUME_XELATEX) list.push(process.env.DSH_RESUME_XELATEX);

  // Directories on PATH first.
  for (const dir of String(process.env.PATH ?? '').split(path.delimiter)) {
    if (!dir) continue;
    list.push(path.join(dir, IS_WIN ? 'xelatex.exe' : 'xelatex'));
  }

  const home = os.homedir();
  if (IS_WIN) {
    const driveRoots = ['C:', 'D:'].map((d) => `${d}\\`);
    for (const root of driveRoots) {
      try {
        for (const year of fs.readdirSync(path.join(root, 'texlive')).sort().reverse()) {
          list.push(path.join(root, 'texlive', year, 'bin', 'windows', 'xelatex.exe'));
        }
      } catch {
        /* no TeX Live at this drive */
      }
    }
    const local = process.env.LOCALAPPDATA || path.join(home, 'AppData', 'Local');
    const appdata = process.env.APPDATA || path.join(home, 'AppData', 'Roaming');
    const pf = process.env.ProgramFiles || 'C:\\Program Files';
    list.push(
      path.join(local, 'Programs', 'MiKTeX', 'miktex', 'bin', 'x64', 'xelatex.exe'),
      path.join(local, 'Programs', 'MiKTeX', 'miktex', 'bin', 'xelatex.exe'),
      path.join(pf, 'MiKTeX', 'miktex', 'bin', 'x64', 'xelatex.exe'),
      path.join(pf, 'MiKTeX', 'miktex', 'bin', 'xelatex.exe'),
      path.join(local, 'Programs', 'TinyTeX', 'bin', 'windows', 'xelatex.exe'),
      path.join(appdata, 'TinyTeX', 'bin', 'windows', 'xelatex.exe'),
      path.join(home, '.TinyTeX', 'bin', 'windows', 'xelatex.exe'),
    );
  } else {
    list.push('/Library/TeX/texbin/xelatex', '/usr/local/bin/xelatex', '/usr/bin/xelatex');
    for (const base of ['/usr/local/texlive', '/opt/texlive']) {
      try {
        for (const year of fs.readdirSync(base).sort().reverse()) {
          for (const arch of ['universal-darwin', 'x86_64-linux', 'aarch64-linux']) {
            list.push(path.join(base, year, 'bin', arch, 'xelatex'));
          }
        }
      } catch {
        /* not installed here */
      }
    }
    const tiny = path.join(home, '.TinyTeX', 'bin');
    try {
      for (const arch of fs.readdirSync(tiny)) list.push(path.join(tiny, arch, 'xelatex'));
    } catch {
      /* no TinyTeX */
    }
  }

  return [...new Set(list)];
}

let findCache;

/** Locate a local xelatex. Returns { available, enginePath, source }. */
export function findXelatex({ refresh = false } = {}) {
  if (!refresh && findCache) return findCache;
  const found = candidates().find(existsFile);
  findCache = found
    ? { available: true, enginePath: found, source: found === process.env.DSH_RESUME_XELATEX ? 'env' : 'auto' }
    : { available: false, enginePath: null, source: 'missing' };
  return findCache;
}

function resetFindCache() {
  findCache = undefined;
}

function tail(text, max = 8000) {
  const s = String(text ?? '');
  return s.length <= max ? s : s.slice(s.length - max);
}

/** Pick the most useful lines out of a LaTeX log for a compact error message. */
export function extractLatexErrors(log) {
  const lines = String(log ?? '').replace(/\r/g, '').split('\n');
  const picked = [];
  for (let i = 0; i < lines.length && picked.length < 14; i += 1) {
    const line = lines[i].trim();
    if (
      /^! /.test(line) ||
      /^[A-Za-z0-9_.-]+\.(tex|sty|cls):\d+:/.test(line) ||
      /^LaTeX Error:|^Package .* Error|^Fatal error occurred/.test(line) ||
      /^l\.\d+/.test(line)
    ) {
      picked.push(line.length > 300 ? `${line.slice(0, 300)}…` : line);
      // Include the "l.123 ..." source context line if it follows.
      if (/^! /.test(line) && lines[i + 1] && lines[i + 1].trim() !== '') picked.push(lines[i + 1].trim().slice(0, 240));
    }
  }
  if (picked.length === 0) {
    for (const line of lines) {
      if (line.trim() !== '') {
        picked.push(line.trim().slice(0, 300));
        if (picked.length >= 8) break;
      }
    }
  }
  return [...new Set(picked)];
}

async function runPass(enginePath, cwd, timeoutMs) {
  try {
    const { stdout, stderr } = await execFileAsync(enginePath, XELATEX_ARGS, {
      cwd,
      windowsHide: true,
      timeout: timeoutMs,
      maxBuffer: 24 * 1024 * 1024,
      env: {
        ...process.env,
        max_print_line: '1000',
        error_line: '254',
        half_error_line: '238',
      },
    });
    return { ok: true, stdout, stderr, code: 0, killed: false };
  } catch (error) {
    return {
      ok: false,
      stdout: String(error.stdout ?? ''),
      stderr: String(error.stderr ?? ''),
      code: error.code ?? null,
      killed: error.killed === true,
      signal: error.signal ?? null,
    };
  }
}

async function copyTemplateAssets(templateDir, workDir) {
  if (!templateDir) return;
  const skip = new Set(['template.json', 'main.tex', 'preview.png', 'preview.pdf', 'README.md']);
  let entries = [];
  try {
    entries = await fsp.readdir(templateDir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const entry of entries) {
    if (skip.has(entry.name)) continue;
    await fsp.cp(path.join(templateDir, entry.name), path.join(workDir, entry.name), { recursive: true });
  }
}

/**
 * Compile a complete LaTeX document with XeLaTeX (two passes).
 * @returns {{ok:boolean, pdfPath?:string, log:string, error?:string, errorLines?:string[], elapsedMs:number, pages?:number|null}}
 */
export async function compileLatexDocument({ texSource, workDir, templateDir, timeoutMs = 120000 }) {
  const started = Date.now();
  const engine = findXelatex();
  if (!engine.available) {
    return {
      ok: false,
      log: '',
      error: '没有找到本机 XeLaTeX。请先安装 TeX Live / MiKTeX / TinyTeX，或设置环境变量 DSH_RESUME_XELATEX 指向 xelatex。',
      errorLines: [],
      elapsedMs: Date.now() - started,
    };
  }

  await fsp.rm(workDir, { recursive: true, force: true });
  await fsp.mkdir(workDir, { recursive: true });
  await copyTemplateAssets(templateDir, workDir);
  await fsp.writeFile(path.join(workDir, 'main.tex'), texSource, 'utf8');

  const first = await runPass(engine.enginePath, workDir, timeoutMs);
  let pass = first;
  if (first.ok) pass = await runPass(engine.enginePath, workDir, timeoutMs);

  let log = '';
  try {
    log = await fsp.readFile(path.join(workDir, 'main.log'), 'utf8');
  } catch {
    log = `${first.stdout}\n${first.stderr}`;
  }
  // Always append stdout/stderr tails when the log is missing useful info.
  if (!log.trim()) log = `${pass.stdout ?? ''}\n${pass.stderr ?? ''}`;
  const elapsedMs = Date.now() - started;
  const pdfPath = path.join(workDir, 'main.pdf');
  const havePdf = existsFile(pdfPath);

  if (!pass.ok || !havePdf) {
    const killed = pass.killed || first.killed;
    const errors = extractLatexErrors(log || `${first.stdout}\n${first.stderr}`);
    let error = killed
      ? `XeLaTeX 编译超时（${Math.round(timeoutMs / 1000)} 秒）。请检查模板是否存在死循环或等待交互。`
      : errors[0] ?? 'XeLaTeX 编译失败，请查看编译日志。';
    if (!pass.killed && pass.stderr && String(pass.stderr).trim() && errors.length === 0) {
      error = String(pass.stderr).trim().slice(0, 500);
    }
    return {
      ok: false,
      log: tail(log, 20000),
      error,
      errorLines: errors,
      elapsedMs,
      passes: first.ok ? 2 : 1,
    };
  }

  let pages = null;
  // XeTeX writes "Output written on main.pdf (1 page, 12345 bytes)." to the log.
  const pageMatch = log.match(/Output written on .*?\((\d+)\s+pages?[,)]/);
  if (pageMatch) pages = Number.parseInt(pageMatch[1], 10);
  if (pages === null) {
    try {
      const buf = await fsp.readFile(pdfPath);
      const m = buf.toString('latin1').match(/\/Type\s*\/Page\b/g);
      pages = m ? m.length : null;
    } catch {
      /* page count is best-effort */
    }
  }

  return {
    ok: true,
    pdfPath,
    log: tail(log, 20000),
    elapsedMs,
    pages,
    passes: 2,
    enginePath: engine.enginePath,
  };
}

export { resetFindCache };
