import React from 'react';
import { PreviewPane } from './Preview.jsx';

/**
 * Advanced mode: view and edit the complete LaTeX source, see the compile log,
 * export the .tex, and preview the compiled PDF.
 */
export function SourceView({
  overview,
  source,
  sourceDirty,
  sourceLoading,
  compiling,
  needsCompile,
  pdfSrc,
  onChangeSource,
  onSave,
  onReload,
  onReset,
  onDownload,
}) {
  const forked = overview.sourceMode === 'forked';
  const failed = overview.lastCompile && overview.lastCompile.ok === false;

  return (
    <div className="rl-workspace">
      <div className="rl-pane rl-sourcepane">
        <div className="rl-source-head">
          <div>
            <h1 className="rl-gallery-title">LaTeX 源码</h1>
            <p className="rl-gallery-sub">
              这是当前用来编译的完整 <code>main.tex</code>。会 LaTeX 的话可以直接改，保存后作为独立版本编译。
            </p>
          </div>
          <span className={forked ? 'rl-badge rl-badge-strong' : 'rl-badge'}>
            {forked ? '独立源码版本' : '由模板生成'}
          </span>
        </div>

        <div className={forked ? 'rl-inline-banner' : 'rl-inline-note'}>
          {forked ? (
            <>
              <div>
                <strong>独立源码版本：</strong>这份源码是你手改保存的，表单修改不会再影响它。
                想回到表单排版，可以恢复模板生成的源码（当前源码会归档到本机）。
              </div>
              <div className="rl-inline-banner-actions">
                <button type="button" className="rl-btn" onClick={onReset}>恢复模板生成源码</button>
              </div>
            </>
          ) : (
            <div>
              这是根据当前模板和表单内容实时生成的源码。直接编辑并点「保存并编译」后，会另存为
              <strong> 独立版本</strong>，之后表单修改不再影响 PDF。
            </div>
          )}
        </div>

        <div className="rl-source-actions">
          <button
            type="button"
            className="rl-btn rl-btn-primary"
            disabled={!sourceDirty || sourceLoading}
            onClick={onSave}
          >
            {sourceDirty ? '保存并编译' : '已保存'}
          </button>
          <button type="button" className="rl-btn" disabled={sourceLoading} onClick={onReload}>
            重新载入
          </button>
          <button type="button" className="rl-btn" onClick={onDownload}>
            导出 .tex
          </button>
          {failed && !compiling ? <span className="rl-source-failed">上次编译失败，请查看下方日志。</span> : null}
          {sourceDirty ? <span className="rl-source-dirty">有未保存的源码修改</span> : null}
        </div>

        <textarea
          className="rl-code"
          aria-label="LaTeX 源码编辑器"
          spellCheck={false}
          wrap="off"
          value={source}
          placeholder={sourceLoading ? '正在读取源码…' : ''}
          onChange={(e) => onChangeSource(e.target.value)}
        />

        <details className="rl-log" open={!!failed}>
          <summary>编译日志（XeLaTeX）</summary>
          <pre>{overview.lastCompile?.log || '还没有编译日志。保存并编译后会显示在这里。'}</pre>
        </details>
      </div>

      <PreviewPane
        overview={overview}
        pdfSrc={pdfSrc}
        compiling={compiling}
        needsCompile={needsCompile}
      />
    </div>
  );
}
