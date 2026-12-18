import React from 'react';
import { apiPath } from './api.js';

/**
 * Template gallery: cards with the template's real first-page preview and a
 * tag filter. Template switching is handled by the parent.
 */
export function Gallery({ templates, activeTemplateId, forked, onUse, onBack }) {
  const [tag, setTag] = React.useState('全部');
  const allTags = React.useMemo(() => {
    const seen = new Set(['全部']);
    for (const t of templates) for (const x of t.tags || []) seen.add(x);
    return [...seen];
  }, [templates]);
  const shown = tag === '全部'
    ? templates
    : templates.filter((t) => (t.tags || []).includes(tag));

  return (
    <div className="rl-gallery">
      <div className="rl-gallery-head">
        <div>
          <h1 className="rl-gallery-title">模板库</h1>
          <p className="rl-gallery-sub">
            模板只决定排版，内容保存在你的简历数据里，切换模板不会丢内容。
            先点选一个喜欢的版式，再回到编辑页写内容。
          </p>
        </div>
        <button type="button" className="rl-btn" onClick={onBack}>
          返回编辑
        </button>
      </div>

      <div className="rl-filter" role="group" aria-label="按标签筛选模板">
        {allTags.map((name) => (
          <button
            key={name}
            type="button"
            className={name === tag ? 'rl-filter-chip rl-filter-chip-active' : 'rl-filter-chip'}
            aria-pressed={name === tag}
            onClick={() => setTag(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="rl-gallery-grid">
        {shown.map((t) => {
          const active = t.id === activeTemplateId;
          return (
            <article key={t.id} className={active ? 'rl-tcard rl-tcard-active' : 'rl-tcard'}>
              <div className="rl-tcard-preview">
                <img
                  src={apiPath(`/template-preview?id=${encodeURIComponent(t.id)}&v=${encodeURIComponent(t.version || '1')}`)}
                  alt={`${t.name} 模板的示例页面`}
                  loading="lazy"
                />
              </div>
              <div className="rl-tcard-body">
                <div className="rl-tcard-title-row">
                  <h2 className="rl-tcard-name">{t.name}</h2>
                  {active ? <span className="rl-badge">{forked ? '当前模板 · 独立源码' : '当前模板'}</span> : null}
                </div>
                <p className="rl-tcard-desc">{t.description}</p>
                <div className="rl-tags">
                  {(t.tags || []).map((x) => (
                    <span key={x} className="rl-tag">{x}</span>
                  ))}
                </div>
                <div className="rl-tcard-footer">
                  <button
                    type="button"
                    className={active && !forked ? 'rl-btn rl-btn-disabled' : 'rl-btn rl-btn-primary'}
                    disabled={active && !forked}
                    onClick={() => onUse(t.id)}
                  >
                    {active ? (forked ? '重新使用模板' : '正在使用') : '使用此模板'}
                  </button>
                  <span className="rl-tcard-version">v{t.version || '1.0.0'}</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {shown.length === 0 ? (
        <div className="rl-empty-line">这个标签下暂时没有模板。</div>
      ) : null}
    </div>
  );
}
