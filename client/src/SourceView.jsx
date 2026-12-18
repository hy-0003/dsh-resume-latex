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
          <h1 className="rl-gallery-title">LaTeX 源码</h1>
          <span className={forked ? 'rl-badge rl-badge-strong' : 'rl-badge'}>
            {forked ? '独立源码' : '模板生成'}
          </span>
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
          {forked ? <button type="button" className="rl-btn" onClick={onReset}>恢复模板</button> : null}
          {failed && !compiling ? <span className="rl-source-failed">编译失败</span> : null}
          {sourceDirty ? <span className="rl-source-dirty">未保存</span> : null}
        </div>

        <textarea
          className="rl-code"
          aria-label="LaTeX 源码编辑器"
          spellCheck={false}
          wrap="off"
          value={source}
          onChange={(e) => onChangeSource(e.target.value)}
        />

        <details className="rl-log" open={!!failed}>
          <summary>编译日志</summary>
          <pre>{overview.lastCompile?.log || '暂无日志'}</pre>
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
