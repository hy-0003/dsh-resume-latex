import React from 'react';

/**
 * The right-hand PDF preview. `pdfSrc` is a same-origin URL to the latest
 * successfully compiled PDF, or null when there is no successful build yet.
 */
export function PreviewPane({ overview, pdfSrc, compiling, needsCompile }) {
  const last = overview?.lastCompile;
  const failed = !!last && last.ok === false && !needsCompile;

  return (
    <section className="rl-preview" aria-label="PDF 预览">
      <div className="rl-preview-head">
        <div className="rl-preview-title">PDF 预览</div>
        <div className="rl-preview-meta">
          {pdfSrc ? (
            <a className="rl-link" href={pdfSrc} target="_blank" rel="noreferrer">
              在新标签页打开
            </a>
          ) : null}
        </div>
      </div>
      <div className="rl-preview-frame">
        {pdfSrc && !failed ? (
          <iframe
            key={pdfSrc}
            className="rl-pdf"
            src={pdfSrc}
            title="简历 PDF 预览"
          />
        ) : null}

        {!pdfSrc && !failed ? (
          overview?.engine?.available === false ? (
            <div className="rl-preview-empty">
              <div className="rl-preview-empty-title">未找到 XeLaTeX</div>
            </div>
          ) : null
        ) : null}

        {failed ? (
          <div className="rl-preview-error" role="alert">
            <div className="rl-preview-error-title">编译失败</div>
            <div className="rl-preview-error-msg">{last.error || 'XeLaTeX 返回了错误。'}</div>
            {Array.isArray(last.errorLines) && last.errorLines.length > 0 ? (
              <pre className="rl-error-lines">{last.errorLines.join('\n')}</pre>
            ) : null}
          </div>
        ) : null}

        {compiling || needsCompile ? (
          <div className="rl-preview-busy" aria-live="polite">
            <span className="rl-spinner" />
            <span>正在编译…</span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
