/**
 * Local storage of the active resume, template choice and generated files.
 *
 * Everything lives outside the workspace in:
 *   <DSH_HOME>/resume-latex/
 *     resume.json       the structured resume data (source of truth for forms)
 *     state.json        revision counter, active template, source mode, last compile
 *     fork.tex          the independent LaTeX source after a manual source edit
 *     builds/current/   compile directory (main.tex, main.log, main.pdf)
 *     exports/          exported PDF named <姓名>-简历.pdf
 *     archives/         archived independent LaTeX sources
 */

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import {
  normalizeResume,
  createEmptyResume,
  resumeFileStem,
} from '../shared/schema.js';
import {
  listTemplates,
  getTemplate,
  renderTemplate,
  templateDirPath,
  SAMPLE_RESUME_PATH,
} from './templates.js';
import { compileLatexDocument, findXelatex } from './tex.js';

const STATE_VERSION = 1;
const MAX_TEX_BYTES = 2 * 1024 * 1024;

export function resolveDataDir() {
  if (process.env.DSH_RESUME_LATEX_DATA_DIR) return process.env.DSH_RESUME_LATEX_DATA_DIR;
  const home = process.env.DSH_HOME || path.join(os.homedir(), '.dsh');
  return path.join(home, 'resume-latex');
}

function nowIso() {
  return new Date().toISOString();
}

function timestampForFile(date = new Date()) {
  return date.toISOString().replace(/[:.]/g, '-');
}

function atomicWrite(file, text) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
  fs.writeFileSync(tmp, text, 'utf8');
  fs.renameSync(tmp, file);
}

function readJsonFile(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function defaultTemplateId() {
  const templates = listTemplates();
  return templates[0]?.id ?? 'ink-classic';
}

function normalizeState(raw) {
  const s = raw && typeof raw === 'object' ? raw : {};
  return {
    schemaVersion: STATE_VERSION,
    rev: Number.isFinite(s.rev) ? s.rev : 1,
    activeTemplateId: typeof s.activeTemplateId === 'string' ? s.activeTemplateId : defaultTemplateId(),
    sourceMode: s.sourceMode === 'forked' ? 'forked' : 'template',
    updatedAt: typeof s.updatedAt === 'string' ? s.updatedAt : nowIso(),
    pdfRev: Number.isFinite(s.pdfRev) ? s.pdfRev : 0,
    lastCompile: s.lastCompile && typeof s.lastCompile === 'object' ? s.lastCompile : null,
  };
}

export class ResumeStore {
  constructor(options = {}) {
    this.dataDir = options.dataDir ?? resolveDataDir();
    this.samplePath = options.samplePath ?? SAMPLE_RESUME_PATH;
    this._compileQueue = Promise.resolve();
    fs.mkdirSync(this.dataDir, { recursive: true });
    this.ensure();
  }

  get resumePath() { return path.join(this.dataDir, 'resume.json'); }
  get statePath() { return path.join(this.dataDir, 'state.json'); }
  get forkPath() { return path.join(this.dataDir, 'fork.tex'); }
  get profilePath() { return path.join(this.dataDir, 'profile.md'); }
  get buildDir() { return path.join(this.dataDir, 'builds', 'current'); }
  get publishedPdfPath() { return path.join(this.dataDir, 'resume.pdf'); }
  get exportsDir() { return path.join(this.dataDir, 'exports'); }
  get archivesDir() { return path.join(this.dataDir, 'archives'); }

  ensure() {
    fs.mkdirSync(this.dataDir, { recursive: true });
    if (!fs.existsSync(this.resumePath)) {
      let sample;
      try {
        sample = normalizeResume(readJsonFile(this.samplePath));
      } catch {
        sample = createEmptyResume();
      }
      atomicWrite(this.resumePath, JSON.stringify(sample, null, 2));
    }
    if (!fs.existsSync(this.statePath)) {
      const state = normalizeState({ activeTemplateId: defaultTemplateId(), updatedAt: nowIso() });
      atomicWrite(this.statePath, JSON.stringify(state, null, 2));
    }
  }

  readState() {
    let state;
    try {
      state = normalizeState(readJsonFile(this.statePath));
    } catch {
      state = normalizeState({});
    }
    if (!getTemplate(state.activeTemplateId)) state.activeTemplateId = defaultTemplateId();
    return state;
  }

  readResume() {
    try {
      return normalizeResume(readJsonFile(this.resumePath));
    } catch {
      return createEmptyResume();
    }
  }

  writeState(state) {
    atomicWrite(this.statePath, JSON.stringify(state, null, 2));
  }

  writeResume(resume) {
    atomicWrite(this.resumePath, JSON.stringify(resume, null, 2));
  }

  /** User-authorized long-term notes ("我的素材") read by the agent with every resume_latex_get. */
  readProfile() {
    try {
      return fs.readFileSync(this.profilePath, 'utf8');
    } catch {
      return '';
    }
  }

  writeProfile(text) {
    if (typeof text !== 'string') throw new Error('「我的素材」必须是文本。');
    if (Buffer.byteLength(text, 'utf8') > 200 * 1024) throw new Error('「我的素材」太大（上限 200 KB）。');
    atomicWrite(this.profilePath, text);
    return { ok: true, overview: this.overview() };
  }

  bump(state) {
    state.rev += 1;
    state.updatedAt = nowIso();
    return state;
  }

  hasFork() {
    const state = this.readState();
    return state.sourceMode === 'forked' && fs.existsSync(this.forkPath);
  }

  /** Everything the panel needs to render; safe to poll. */
  overview() {
    const state = this.readState();
    const resume = this.readResume();
    // Re-probe on every overview so installing TeX while DSH is open is seen
    // without a host restart (candidate checks are just a few stats).
    const engine = findXelatex({ refresh: true });
    return {
      rev: state.rev,
      updatedAt: state.updatedAt,
      activeTemplateId: state.activeTemplateId,
      sourceMode: this.hasFork() ? 'forked' : 'template',
      resume,
      profile: this.readProfile(),
      templates: listTemplates(),
      lastCompile: state.lastCompile,
      engine: { available: engine.available, source: engine.source },
      dataDir: this.dataDir,
      fileStem: resumeFileStem(resume),
    };
  }

  _conflict(state = this.readState()) {
    return { ok: false, conflict: true, error: '内容已在其他地方更新，请先载入最新版本。', overview: this.overview() };
  }

  /** Save structured resume data. expectedRev (optional) guards against lost updates. */
  saveResume(input, expectedRev) {
    const state = this.readState();
    if (expectedRev !== undefined && expectedRev !== null && expectedRev !== state.rev) return this._conflict(state);
    const resume = normalizeResume(input);
    this.writeResume(resume);
    this.bump(state);
    this.writeState(state);
    return { ok: true, overview: this.overview() };
  }

  /** Switch the active template and return to template-generated source. */
  setTemplate(templateId, expectedRev) {
    const state = this.readState();
    if (expectedRev !== undefined && expectedRev !== null && expectedRev !== state.rev) return this._conflict(state);
    if (!getTemplate(templateId)) throw new Error(`模板不存在：${templateId}`);
    if (state.activeTemplateId === templateId && state.sourceMode !== 'forked') {
      return { ok: true, unchanged: true, overview: this.overview() };
    }
    this.archiveFork(state);
    state.activeTemplateId = templateId;
    state.sourceMode = 'template';
    this.bump(state);
    this.writeState(state);
    return { ok: true, overview: this.overview() };
  }

  archiveFork(state = this.readState()) {
    if (!fs.existsSync(this.forkPath)) return null;
    fs.mkdirSync(this.archivesDir, { recursive: true });
    const dest = path.join(this.archivesDir, `fork-${timestampForFile()}.tex`);
    try {
      fs.copyFileSync(this.forkPath, dest);
    } catch {
      /* archiving is best effort */
    }
    try {
      fs.rmSync(this.forkPath, { force: true });
    } catch {
      /* ignore */
    }
    if (state.sourceMode === 'forked') state.sourceMode = 'template';
    return dest;
  }

  /** Return the LaTeX source currently used for compilation. */
  getTex() {
    const state = this.readState();
    if (state.sourceMode === 'forked' && fs.existsSync(this.forkPath)) {
      return {
        tex: fs.readFileSync(this.forkPath, 'utf8'),
        sourceMode: 'forked',
        activeTemplateId: state.activeTemplateId,
        rev: state.rev,
      };
    }
    const resume = this.readResume();
    const tex = renderTemplate(state.activeTemplateId, resume);
    return { tex, sourceMode: 'template', activeTemplateId: state.activeTemplateId, rev: state.rev };
  }

  /** Save manually edited LaTeX as an independent (forked) source. */
  saveTex(tex, expectedRev) {
    const state = this.readState();
    if (expectedRev !== undefined && expectedRev !== null && expectedRev !== state.rev) return this._conflict(state);
    if (typeof tex !== 'string' || tex.trim() === '') throw new Error('LaTeX 源码不能为空。');
    if (Buffer.byteLength(tex, 'utf8') > MAX_TEX_BYTES) throw new Error('LaTeX 源码太大（上限 2 MB）。');
    atomicWrite(this.forkPath, tex);
    state.sourceMode = 'forked';
    this.bump(state);
    this.writeState(state);
    return { ok: true, overview: this.overview() };
  }

  /** Discard the fork and go back to the template-generated source. */
  resetTex(expectedRev) {
    const state = this.readState();
    if (expectedRev !== undefined && expectedRev !== null && expectedRev !== state.rev) return this._conflict(state);
    if (state.sourceMode !== 'forked' && !fs.existsSync(this.forkPath)) {
      return { ok: true, unchanged: true, overview: this.overview() };
    }
    this.archiveFork(state);
    state.sourceMode = 'template';
    this.bump(state);
    this.writeState(state);
    return { ok: true, overview: this.overview() };
  }

  /** Replace the resume content with the bundled example or a blank document. */
  resetResume(kind) {
    const state = this.readState();
    let next;
    if (kind === 'blank') {
      next = createEmptyResume();
    } else {
      try {
        next = normalizeResume(readJsonFile(this.samplePath));
      } catch {
        next = createEmptyResume();
      }
    }
    this.writeResume(next);
    this.archiveFork(state);
    state.sourceMode = 'template';
    this.bump(state);
    this.writeState(state);
    return { ok: true, overview: this.overview() };
  }

  /** Compile requests run one at a time; concurrent callers await their own run. */
  compileCurrent() {
    const run = () => this._compileNow();
    const result = this._compileQueue.then(run, run);
    this._compileQueue = result.catch(() => {});
    return result;
  }

  async _compileNow() {
    const state = this.readState();
    const startRev = state.rev;
    const resume = this.readResume();
    let tex;
    let sourceMode = 'template';
    try {
      if (state.sourceMode === 'forked' && fs.existsSync(this.forkPath)) {
        tex = fs.readFileSync(this.forkPath, 'utf8');
        sourceMode = 'forked';
      } else {
        tex = renderTemplate(state.activeTemplateId, resume);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      const failed = this._finishCompile(state, {
        ok: false,
        elapsedMs: 0,
        error: `生成 LaTeX 源码失败：${message}`,
        errorLines: [message],
        log: '',
        atRev: startRev,
        sourceMode,
      });
      return { ok: false, overview: failed, log: '' };
    }

    const engine = findXelatex({ refresh: true });
    let result;
    if (!engine.available) {
      result = {
        ok: false,
        elapsedMs: 0,
        error: '没有找到本机 XeLaTeX。请安装 TeX Live / MiKTeX / TinyTeX，或把环境变量 DSH_RESUME_XELATEX 设为 xelatex 可执行文件的完整路径。',
        errorLines: [],
        log: '',
      };
    } else {
      try {
        result = await compileLatexDocument({
          texSource: tex,
          workDir: this.buildDir,
          templateDir: templateDirPath(state.activeTemplateId),
        });
      } catch (error) {
        result = {
          ok: false,
          elapsedMs: 0,
          error: error instanceof Error ? error.message : String(error),
          errorLines: [],
          log: '',
        };
      }
    }

    let exportPath = null;
    if (result.ok && result.pdfPath) {
      try {
        // Publish an immutable-for-readers copy of the latest successful PDF.
        // Compilation deletes builds/current, so /pdf must never read from there:
        // the previous complete PDF stays downloadable while a new build runs.
        await fsp.mkdir(this.dataDir, { recursive: true });
        const tmpPdf = path.join(this.dataDir, `.resume-${process.pid}.pdf.tmp`);
        await fsp.copyFile(result.pdfPath, tmpPdf);
        await fsp.rename(tmpPdf, this.publishedPdfPath);
        await fsp.mkdir(this.exportsDir, { recursive: true });
        const stem = resumeFileStem(resume);
        exportPath = path.join(this.exportsDir, `${stem}.pdf`);
        await fsp.copyFile(result.pdfPath, exportPath);
      } catch {
        exportPath = result.pdfPath;
      }
    }

    const finished = this._finishCompile(state, {
      ok: result.ok === true,
      elapsedMs: result.elapsedMs ?? 0,
      pages: result.pages ?? null,
      error: result.ok ? undefined : result.error ?? '编译失败',
      errorLines: result.ok ? undefined : result.errorLines ?? [],
      log: result.log ?? '',
      atRev: startRev,
      sourceMode,
      exportPath: exportPath ?? undefined,
    });
    return { ok: result.ok === true, overview: finished, log: result.log ?? '' };
  }

  _finishCompile(state, result) {
    // Re-read so we don't clobber a resume save that happened while compiling.
    const latest = this.readState();
    latest.pdfRev = (latest.pdfRev ?? 0) + (result.ok ? 1 : 0);
    latest.lastCompile = {
      ok: result.ok,
      atRev: result.atRev,
      at: nowIso(),
      elapsedMs: result.elapsedMs ?? 0,
      pages: result.pages ?? null,
      error: result.error,
      errorLines: result.errorLines,
      log: (result.log ?? '').length > 12000 ? (result.log ?? '').slice(-12000) : (result.log ?? ''),
      pdfRev: latest.pdfRev,
      sourceMode: result.sourceMode ?? 'template',
      exportPath: result.exportPath,
    };
    this.writeState(latest);
    return this.overview();
  }

  /** Absolute path of the current PDF for download (only when a successful build exists). */
  pdfPath() {
    return this.publishedPdfPath;
  }
}
