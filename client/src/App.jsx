import React, { useEffect, useRef, useState } from 'react';
import { apiGet, apiSend, apiPath, errorText } from './api.js';
import { EditView } from './Editor.jsx';
import { Gallery } from './Gallery.jsx';
import { SourceView } from './SourceView.jsx';
import { AssistantView } from './AssistantView.jsx';
import { isChatSending } from './chatSession.js';
import { ResumeMark } from './icons.jsx';
import css from './styles.css';

/** After the last form edit, wait this long before asking XeLaTeX for a new PDF. */
const QUIET_COMPILE_MS = 1800;

function overviewNeedsCompile(o) {
  if (!o) return false;
  const lc = o.lastCompile;
  return !lc || lc.atRev !== o.rev;
}

export function ResumeApp() {
  const [overview, setOverview] = useState(null);
  const [draft, setDraft] = useState(null);
  const [view, setView] = useState('edit');
  const [loadError, setLoadError] = useState('');
  const [saving, setSaving] = useState('saved');
  const [compiling, setCompiling] = useState(false);
  const [compileError, setCompileError] = useState('');
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [conflict, setConflict] = useState(null);
  const [source, setSource] = useState('');
  const [sourceDirty, setSourceDirty] = useState(false);
  const [sourceLoading, setSourceLoading] = useState(false);

  const overviewRef = useRef(null);
  const revRef = useRef(0);
  const draftRef = useRef(null);
  const dirtyRef = useRef(false);
  const savingRef = useRef(false);
  const blockedRef = useRef(false);
  const saveTimerRef = useRef(null);
  const compileBusyRef = useRef(false);
  const lastEditAtRef = useRef(0);
  const viewRef = useRef('edit');
  const sourceRef = useRef('');
  const sourceDirtyRef = useRef(false);
  const sourceBaseRevRef = useRef(0);
  const noticeTimerRef = useRef(null);
  const chatBusyRef = useRef(false);

  function showNotice(text) {
    setNotice(text);
    clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setNotice(''), 4000);
  }

  function acceptOverview(o) {
    overviewRef.current = o;
    revRef.current = o.rev;
    draftRef.current = o.resume;
    dirtyRef.current = false;
    blockedRef.current = false;
    setOverview(o);
    setDraft(o.resume);
    setSaving('saved');
    setConflict(null);
  }

  async function flushSave() {
    if (savingRef.current || blockedRef.current) return;
    if (!dirtyRef.current || !draftRef.current) return;
    savingRef.current = true;
    setSaving('saving');
    const snapshot = draftRef.current;
    const baseRev = revRef.current;
    let shouldRetry = false;
    try {
      const res = await apiSend('PUT', '/resume', { resume: snapshot, expectedRev: baseRev });
      if (res.ok) {
        const o = res.overview;
        overviewRef.current = o;
        revRef.current = o.rev;
        setOverview(o);
        if (draftRef.current === snapshot) {
          // Keep the locally typed text as-is (including a just-typed trailing
          // space). The server normalized its copy; replacing the controlled
          // draft here would move the caret and glue words together.
          dirtyRef.current = false;
          setSaving('saved');
        } else {
          shouldRetry = true;
          setSaving('dirty');
        }
        setConflict(null);
        setError('');
      } else if (res.conflict) {
        blockedRef.current = true;
        setConflict(res.overview);
        setSaving('dirty');
      } else {
        setError(res.error || '保存失败。');
        setSaving('error');
        shouldRetry = true;
      }
    } catch (e) {
      setError(`保存失败：${errorText(e)}`);
      setSaving('error');
      shouldRetry = true;
    } finally {
      savingRef.current = false;
      if (shouldRetry && dirtyRef.current && !blockedRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => { void flushSave(); }, 1200);
      }
    }
  }

  async function ensureSaved() {
    for (let i = 0; i < 20; i += 1) {
      if (blockedRef.current) return false;
      if (!dirtyRef.current && !savingRef.current) return true;
      if (dirtyRef.current && !savingRef.current) {
        clearTimeout(saveTimerRef.current);
        await flushSave();
      }
      await new Promise((resolve) => setTimeout(resolve, 150));
    }
    return !dirtyRef.current && !blockedRef.current;
  }

  function commitLocal(next) {
    draftRef.current = next;
    setDraft(next);
    dirtyRef.current = true;
    lastEditAtRef.current = Date.now();
    setSaving('dirty');
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => { void flushSave(); }, 650);
  }

  function changeDraft(mutator) {
    const base = draftRef.current;
    if (!base) return;
    const next = JSON.parse(JSON.stringify(base));
    mutator(next);
    commitLocal(next);
  }

  async function runCompile() {
    if (compileBusyRef.current) return;
    compileBusyRef.current = true;
    setCompileError('');
    setCompiling(true);
    try {
      const res = await apiSend('POST', '/compile', {});
      if (!res || !res.overview) {
        setCompileError(res?.error || '编译请求失败。');
        return;
      }
      setCompileError('');
      if (res && res.overview) {
        const o = res.overview;
        overviewRef.current = o;
        if (o.rev !== revRef.current) {
          const sourceHasEdits = viewRef.current === 'source' && sourceDirtyRef.current;
          if (savingRef.current) {
            // Our own save is in flight; its response will reconcile the revision.
          } else if (!dirtyRef.current && !blockedRef.current && !sourceHasEdits) {
            acceptOverview(o);
            if (viewRef.current === 'source' && !sourceDirtyRef.current) void loadSource();
          }
          else {
            blockedRef.current = true;
            setOverview(o);
            setConflict(o);
          }
        } else {
          setOverview(o);
        }
      }
    } catch (e) {
      setCompileError(errorText(e));
    } finally {
      compileBusyRef.current = false;
      setCompiling(false);
    }
  }

  async function manualCompile() {
    setCompileError('');
    setError('');
    const ready = await ensureSaved();
    if (!ready) {
      setError('请先处理未保存的修改或版本冲突，再编译。');
      return;
    }
    void runCompile();
  }

  async function loadSource() {
    setSourceLoading(true);
    try {
      const res = await apiGet('/tex');
      if (res.ok) {
        sourceRef.current = res.tex;
        setSource(res.tex);
        sourceBaseRevRef.current = res.rev;
        sourceDirtyRef.current = false;
        setSourceDirty(false);
      } else {
        setError(res.error || '读取 LaTeX 源码失败。');
      }
    } catch (e) {
      setError(`读取 LaTeX 源码失败：${errorText(e)}`);
    } finally {
      setSourceLoading(false);
    }
  }

  async function navigate(next) {
    if (next === viewRef.current) {
      if (next === 'source' && !sourceDirtyRef.current) void loadSource();
      return;
    }
    if (viewRef.current === 'source' && sourceDirtyRef.current && next !== 'source') {
      if (!window.confirm('LaTeX 源码还有未保存的修改，离开会丢失。确定离开吗？')) return;
      sourceDirtyRef.current = false;
      setSourceDirty(false);
    }
    if (next === 'source') {
      // Make sure pending form edits are committed before reading the
      // generated source, otherwise the source would be based on stale data.
      sourceRef.current = '';
      setSource('');
      sourceDirtyRef.current = false;
      setSourceDirty(false);
      viewRef.current = next;
      setView(next);
      if (dirtyRef.current) {
        const ready = await ensureSaved();
        if (!ready) return;
      }
      await loadSource();
      return;
    }
    viewRef.current = next;
    setView(next);
  }

  function changeSource(value) {
    sourceRef.current = value;
    setSource(value);
    sourceDirtyRef.current = true;
    setSourceDirty(true);
  }

  async function reloadSource() {
    if (sourceDirtyRef.current && !window.confirm('重新载入会丢弃你尚未保存的源码修改，继续吗？')) return;
    await loadSource();
  }

  async function saveSource() {
    if (savingRef.current) {
      showNotice('正在保存，请稍候再试。');
      return;
    }
    if (!sourceRef.current.trim()) {
      setError('LaTeX 源码不能为空。');
      return;
    }
    const ready = await ensureSaved();
    if (!ready) {
      setError('请先处理未保存的修改或版本冲突，再保存源码。');
      return;
    }
    if (sourceBaseRevRef.current !== revRef.current) {
      setConflict(overviewRef.current);
      showNotice('源码载入后简历已更新，请先重新载入源码。');
      return;
    }
    savingRef.current = true;
    setSaving('saving');
    try {
      const res = await apiSend('POST', '/tex', { tex: sourceRef.current, expectedRev: sourceBaseRevRef.current });
      if (res.ok) {
        const o = res.overview;
        overviewRef.current = o;
        revRef.current = o.rev;
        sourceBaseRevRef.current = o.rev;
        draftRef.current = o.resume;
        dirtyRef.current = false;
        blockedRef.current = false;
        setOverview(o);
        setDraft(o.resume);
        setConflict(null);
        setSaving('saved');
        setCompileError('');
        sourceDirtyRef.current = false;
        setSourceDirty(false);
        showNotice('源码已保存');
      } else if (res.conflict) {
        blockedRef.current = true;
        setConflict(res.overview);
        setSaving('dirty');
      } else {
        setError(res.error || '保存 LaTeX 源码失败。');
        setSaving('error');
      }
    } catch (e) {
      setError(`保存 LaTeX 源码失败：${errorText(e)}`);
      setSaving('error');
    } finally {
      savingRef.current = false;
    }
  }

  async function resetSource() {
    if (!window.confirm('恢复为模板根据表单生成的源码？当前手改的独立源码会归档到本机，表单内容和 PDF 将按模板重新生成。')) return;
    const ready = await ensureSaved();
    if (!ready) {
      setError('请先处理未保存的修改或版本冲突。');
      return;
    }
    try {
      const res = await apiSend('POST', '/tex/reset', {});
      if (res.ok) {
        acceptOverview(res.overview);
        await loadSource();
      showNotice('已恢复模板源码');
      } else {
        setError(res.error || '恢复模板源码失败。');
      }
    } catch (e) {
      setError(`恢复模板源码失败：${errorText(e)}`);
    }
  }

  async function useTemplate(id) {
    const cur = overviewRef.current;
    if (!cur) return;
    if (id === cur.activeTemplateId && cur.sourceMode !== 'forked') {
      navigate('edit');
      return;
    }
    if (cur.sourceMode === 'forked' && !window.confirm('切换模板会归档当前手改的独立 LaTeX 源码，并恢复为模板根据表单生成。继续吗？')) return;
    const ready = await ensureSaved();
    if (!ready) {
      setError('请先处理未保存的修改或版本冲突，再切换模板。');
      return;
    }
    try {
      const res = await apiSend('POST', '/template', { templateId: id, expectedRev: revRef.current });
      if (res.ok) {
        acceptOverview(res.overview);
        navigate('edit');
        showNotice('已切换模板');
      } else if (res.conflict) {
        blockedRef.current = true;
        setConflict(res.overview);
      } else {
        setError(res.error || '切换模板失败。');
      }
    } catch (e) {
      setError(`切换模板失败：${errorText(e)}`);
    }
  }

  async function resetResume(kind) {
    const msg = kind === 'blank'
      ? '会清空当前简历内容（手改的源码也会归档），不可撤销。继续吗？'
      : '会用内置示例内容替换当前简历和手改源码，不可撤销。继续吗？';
    if (!window.confirm(msg)) return;
    const ready = await ensureSaved();
    if (!ready) {
      setError('请先处理未保存的修改或版本冲突。');
      return;
    }
    try {
      const res = await apiSend('POST', '/reset', { kind });
      if (res.ok) {
        acceptOverview(res.overview);
        navigate('edit');
        showNotice(kind === 'blank' ? '已清空' : '已载入示例');
      } else {
        setError(res.error || '重置简历失败。');
      }
    } catch (e) {
      setError(`重置简历失败：${errorText(e)}`);
    }
  }

  function loadLatest() {
    if (!conflict) return;
    clearTimeout(saveTimerRef.current);
    dirtyRef.current = false;
    savingRef.current = false;
    blockedRef.current = false;
    acceptOverview(conflict);
    showNotice('已载入最新');
    if (viewRef.current === 'source') void loadSource();
  }

  async function downloadTex() {
    let tex = viewRef.current === 'source' ? sourceRef.current : null;
    if (tex === null) {
      try {
        const res = await apiGet('/tex');
        if (res.ok) tex = res.tex;
        else throw new Error(res.error || '读取源码失败');
      } catch (e) {
        setError(`导出源码失败：${errorText(e)}`);
        return;
      }
    }
    const blob = new Blob([tex], { type: 'text/x-tex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = `${overviewRef.current?.fileStem || '我的-简历'}.tex`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  async function sendChat(message, history) {
    // The model works on the saved resume. Never send while a local edit is
    // still debounced or a conflict is waiting for the user.
    const ready = await ensureSaved();
    if (!ready) return { ok: false, error: '请先处理未保存的修改或版本冲突。' };
    chatBusyRef.current = true;
    try {
      const res = await apiSend('POST', '/chat', { message, history });
      if (res && res.ok && res.overview) {
        acceptOverview(res.overview);
        if (viewRef.current === 'source') void loadSource();
      }
      return res && typeof res === 'object' ? res : { ok: false, error: 'AI 请求失败。' };
    } catch (e) {
      return { ok: false, error: errorText(e) };
    } finally {
      chatBusyRef.current = false;
    }
  }

  // Initial load.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await apiGet('/overview');
        if (cancelled) return;
        if (!res.ok) throw new Error(res.error || '加载失败');
        const o = res.overview;
        overviewRef.current = o;
        revRef.current = o.rev;
        draftRef.current = o.resume;
        setOverview(o);
        setDraft(o.resume);
        setSaving('saved');
      } catch (e) {
        if (!cancelled) setLoadError(errorText(e));
      }
    })();
    return () => { cancelled = true; };
  }, []);

  // Poll for changes made by DSH tools (or another tab) so the panel follows.
  useEffect(() => {
    let stopped = false;
    const tick = async () => {
      if (document.visibilityState === 'hidden') return;
      if (chatBusyRef.current || isChatSending()) return;
      try {
        const res = await apiGet('/overview');
        if (stopped || !res.ok) return;
        const o = res.overview;
        overviewRef.current = o;
        if (o.rev !== revRef.current) {
          if (savingRef.current) {
            // Our own save is in flight; ignore this stale poll and let the
            // save response update the revision.
            return;
          }
          const sourceHasEdits = viewRef.current === 'source' && sourceDirtyRef.current;
          if (!dirtyRef.current && !savingRef.current && !blockedRef.current && !sourceHasEdits) {
            acceptOverview(o);
            if (viewRef.current === 'source') void loadSource();
          }
          else {
            blockedRef.current = true;
            setOverview(o);
            setConflict(o);
          }
        } else {
          setOverview(o);
        }
      } catch {
        /* transient network error: keep the last good state and try again */
      }
    };
    const timer = setInterval(tick, 1500);
    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        // Try to persist the last typed characters before the page is hidden.
        if (dirtyRef.current && !savingRef.current && !blockedRef.current) {
          clearTimeout(saveTimerRef.current);
          void flushSave();
        }
      } else {
        void tick();
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    window.addEventListener('focus', onVisibility);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener('visibilitychange', onVisibility);
      window.removeEventListener('focus', onVisibility);
    };
  }, []);

  // Keep the PDF in step with the data. Every revision bump (form save, template
  // switch, tool write) leaves lastCompile.atRev behind. The preview compile is
  // deliberately lazy: after the last form edit wait QUIET_COMPILE_MS before
  // starting XeLaTeX, and skip the timer entirely while the user is still typing.
  // Saving still happens every ~0.65s so nothing is lost; only compilation waits.
  useEffect(() => {
    if (!overview) return undefined;
    if (!overviewNeedsCompile(overview)) return undefined;
    const sinceEdit = Date.now() - lastEditAtRef.current;
    const delay = Math.max(300, QUIET_COMPILE_MS - sinceEdit);
    const timer = setTimeout(() => {
      if (dirtyRef.current || savingRef.current || compileBusyRef.current || blockedRef.current || chatBusyRef.current || isChatSending()) return;
      void runCompile();
    }, delay);
    return () => clearTimeout(timer);
  }, [overview?.rev, overview?.lastCompile?.atRev, overview?.sourceMode]);

  // Warn on closing the page with unsaved data, and flush a pending debounce
  // when the panel unmounts (for example after switching host panels).
  useEffect(() => {
    const beforeUnload = (event) => {
      if (dirtyRef.current || sourceDirtyRef.current) {
        event.preventDefault();
        event.returnValue = '';
      }
    };
    window.addEventListener('beforeunload', beforeUnload);
    return () => {
      window.removeEventListener('beforeunload', beforeUnload);
      clearTimeout(saveTimerRef.current);
      clearTimeout(noticeTimerRef.current);
      if (dirtyRef.current && !savingRef.current && !blockedRef.current) void flushSave();
    };
  }, []);

  if (loadError) {
    return (
      <div className="rl-root">
        <style>{css}</style>
        <div className="rl-loading">
          <h1>无法打开简墨</h1>
          <p>{loadError}</p>
        </div>
      </div>
    );
  }

  if (!overview || !draft) {
    return (
      <div className="rl-root">
        <style>{css}</style>
        <div className="rl-loading">正在加载简墨…</div>
      </div>
    );
  }

  const activeTemplate = overview.templates.find((t) => t.id === overview.activeTemplateId);
  const lc = overview.lastCompile;
  const needsCompile = overviewNeedsCompile(overview);
  const compileBlocked = Boolean(compileError) && needsCompile;
  const hasGoodPdf = !!lc && lc.ok === true;
  const previewNeedsCompile = !hasGoodPdf && needsCompile && !compileBlocked;
  const pdfSrc = lc && lc.ok ? apiPath(`/pdf?v=${encodeURIComponent(String(lc.pdfRev ?? ''))}`) : null;
  const pdfDownload = lc && lc.ok ? apiPath(`/pdf?download=1&v=${encodeURIComponent(String(lc.pdfRev ?? ''))}`) : null;

  let compileLabel = '';
  if (compileBlocked) compileLabel = '编译请求失败';
  else if (compiling) compileLabel = '编译中…';
  else if (needsCompile) compileLabel = (saving === 'dirty' || saving === 'saving') ? '输入中' : '等待编译';
  else if (!lc) compileLabel = '未编译';
  else if (lc.ok) compileLabel = `已编译 · ${lc.pages == null ? '–' : lc.pages} 页`;
  else compileLabel = '编译失败';

  let saveLabel = '已保存';
  if (saving === 'saving') saveLabel = '保存中…';
  else if (saving === 'dirty') saveLabel = '未保存';
  else if (saving === 'error') saveLabel = '保存失败';

  return (
    <div className="rl-root">
      <style>{css}</style>

      <header className="rl-topbar">
        <div className="rl-brand">
          <span className="rl-brand-mark"><ResumeMark size={22} /></span>
          <div className="rl-brand-text">
            <div className="rl-title">简墨<span className="rl-title-tail">LaTeX 简历</span></div>
            <div className="rl-subtitle">
              {activeTemplate ? activeTemplate.name : overview.activeTemplateId}
              {overview.sourceMode === 'forked' ? ' · 独立源码' : ''}
            </div>
          </div>
        </div>

        <nav className="rl-tabs" role="tablist" aria-label="简历工作台视图">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'edit'}
            className={view === 'edit' ? 'rl-tab rl-tab-active' : 'rl-tab'}
            onClick={() => navigate('edit')}
          >
            编辑简历
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'ai'}
            className={view === 'ai' ? 'rl-tab rl-tab-active' : 'rl-tab'}
            onClick={() => navigate('ai')}
          >
            DSH 执笔
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'gallery'}
            className={view === 'gallery' ? 'rl-tab rl-tab-active' : 'rl-tab'}
            onClick={() => navigate('gallery')}
          >
            模板库
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'source'}
            className={view === 'source' ? 'rl-tab rl-tab-active' : 'rl-tab'}
            onClick={() => navigate('source')}
          >
            LaTeX 源码
          </button>
        </nav>

        <div className="rl-top-actions">
          <div className="rl-status" title="简历数据的保存状态">
            <span className={saving === 'error' ? 'rl-dot rl-dot-error' : 'rl-dot'} />
            {saveLabel}
          </div>
          <div className="rl-status" title="XeLaTeX 的编译状态">
            <span className={compileBlocked || (lc && lc.ok === false && !needsCompile) ? 'rl-dot rl-dot-error' : (compiling || needsCompile ? 'rl-dot rl-dot-busy' : 'rl-dot rl-dot-ok')} />
            {compileLabel}
          </div>
          <button
            type="button"
            className="rl-btn"
            disabled={compiling}
            title="用当前内容重新编译 PDF（安装好 XeLaTeX 后也点这里）"
            onClick={() => { void manualCompile(); }}
          >
            重新编译
          </button>
          {pdfDownload ? (
            <a
              className="rl-btn rl-btn-primary"
              href={pdfDownload}
              download
              title={needsCompile ? '预览稍后更新：导出的是上一版 PDF' : '导出当前 PDF'}
            >
              导出 PDF
            </a>
          ) : (
            <button type="button" className="rl-btn rl-btn-primary" disabled>导出 PDF</button>
          )}
        </div>
      </header>

      {overview.engine && overview.engine.available === false ? (
        <div className="rl-banner rl-banner-warn">
          <span>未找到 XeLaTeX</span>
          <button type="button" className="rl-btn" onClick={() => { void manualCompile(); }}>重试</button>
        </div>
      ) : null}

      {compileBlocked ? (
        <div className="rl-banner rl-banner-error" role="alert">
          <span>编译失败：{compileError}</span>
          <button type="button" className="rl-btn" onClick={() => { void manualCompile(); }}>重试</button>
        </div>
      ) : null}

      {error ? (
        <div className="rl-banner rl-banner-error" role="alert">
          <span>{error}</span>
          <button type="button" className="rl-banner-close" onClick={() => setError('')}>关闭</button>
        </div>
      ) : null}

      {conflict ? (
        <div className="rl-banner rl-banner-warn" role="alert">
          <span>
            内容已在别处更新。载入最新版本会丢弃这里未保存的修改。
          </span>
          <button type="button" className="rl-btn" onClick={loadLatest}>载入最新</button>
        </div>
      ) : null}

      {notice ? <div className="rl-toast" role="status">{notice}</div> : null}

      <main className="rl-main">
        {view === 'edit' ? (
          <EditView
            draft={draft}
            overview={overview}
            changeDraft={changeDraft}
            pdfSrc={pdfSrc}
            compiling={compiling}
            needsCompile={previewNeedsCompile}
            onGoSource={() => navigate('source')}
            onResetSource={resetSource}
            onLoadSample={() => resetResume('sample')}
            onClear={() => resetResume('blank')}
          />
        ) : null}

        {view === 'gallery' ? (
          <Gallery
            templates={overview.templates}
            activeTemplateId={overview.activeTemplateId}
            forked={overview.sourceMode === 'forked'}
            onUse={useTemplate}
            onBack={() => navigate('edit')}
          />
        ) : null}

        {view === 'ai' ? (
          <AssistantView onSend={sendChat} />
        ) : null}

        {view === 'source' ? (
          <SourceView
            overview={overview}
            source={source}
            sourceDirty={sourceDirty}
            sourceLoading={sourceLoading}
            compiling={compiling}
            needsCompile={previewNeedsCompile}
            pdfSrc={pdfSrc}
            onChangeSource={changeSource}
            onSave={saveSource}
            onReload={reloadSource}
            onReset={resetSource}
            onDownload={downloadTex}
          />
        ) : null}
      </main>
    </div>
  );
}
