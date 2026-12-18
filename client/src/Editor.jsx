import React from 'react';
import { PreviewPane } from './Preview.jsx';
import {
  BASIC_FIELDS,
  SECTION_TYPES,
  BULLET_TYPES,
  sectionDef,
  emptyItem,
  createSection,
} from '../../shared/schema.js';

function Field({ label, value, onChange, placeholder = '', span = 1, multiline = false, rows = 3 }) {
  return (
    <label className="rl-field" style={span > 1 ? { gridColumn: 'span 2' } : undefined}>
      <span className="rl-label">{label}</span>
      {multiline ? (
        <textarea
          className="rl-textarea"
          rows={rows}
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="rl-input"
          type="text"
          value={value ?? ''}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

function BasicsEditor({ draft, changeDraft }) {
  const basics = draft.basics;
  const setBasic = (key, value) => {
    changeDraft((d) => {
      d.basics[key] = value;
    });
  };
  const extras = basics.extras || [];
  return (
    <section className="rl-card">
      <div className="rl-card-head">
        <h2 className="rl-card-title">基本信息</h2>
        <span className="rl-card-hint">固定在页首，显示在每一份 PDF 里</span>
      </div>
      <div className="rl-grid2">
        {BASIC_FIELDS.map((f) => (
          <Field
            key={f.key}
            label={f.label}
            value={basics[f.key]}
            placeholder={f.placeholder}
            span={f.span}
            onChange={(v) => setBasic(f.key, v)}
          />
        ))}
      </div>
      <div className="rl-extras">
        <div className="rl-subtitle">其他信息（可选，如政治面貌、到岗时间、籍贯）</div>
        {extras.map((e, i) => (
          <div className="rl-extra-row" key={i}>
            <input
              className="rl-input"
              aria-label="其他信息的标签"
              placeholder="标签"
              value={e.label}
              onChange={(ev) => changeDraft((d) => { d.basics.extras[i].label = ev.target.value; })}
            />
            <input
              className="rl-input"
              aria-label="其他信息的内容"
              placeholder="内容"
              value={e.value}
              onChange={(ev) => changeDraft((d) => { d.basics.extras[i].value = ev.target.value; })}
            />
            <button
              type="button"
              className="rl-iconbtn"
              title="删除这条其他信息"
              onClick={() => changeDraft((d) => { d.basics.extras.splice(i, 1); })}
            >
              ×
            </button>
          </div>
        ))}
        <button
          type="button"
          className="rl-addbtn"
          onClick={() => changeDraft((d) => { d.basics.extras.push({ label: '', value: '' }); })}
        >
          ＋ 添加其他信息
        </button>
      </div>
    </section>
  );
}

/** One editable highlight, with buttons that wrap the selection in ** or [](url). */
function HighlightRow({ value, onChange, onRemove, onUp, onDown, canUp, canDown }) {
  const ref = React.useRef(null);

  const wrapBold = () => {
    const ta = ref.current;
    if (!ta) return;
    const s = ta.selectionStart ?? 0;
    const e = ta.selectionEnd ?? 0;
    const text = ta.value;
    const selected = text.slice(s, e) || '加粗文字';
    const next = `${text.slice(0, s)}**${selected}**${text.slice(e)}`;
    onChange(next);
    requestAnimationFrame(() => {
      const node = ref.current;
      if (!node) return;
      node.focus();
      node.setSelectionRange(s + 2, s + 2 + selected.length);
    });
  };

  const wrapLink = () => {
    const ta = ref.current;
    if (!ta) return;
    const s = ta.selectionStart ?? 0;
    const e = ta.selectionEnd ?? 0;
    const text = ta.value;
    const label = text.slice(s, e) || '链接文字';
    const next = `${text.slice(0, s)}[${label}](https://)${text.slice(e)}`;
    onChange(next);
    requestAnimationFrame(() => {
      const node = ref.current;
      if (!node) return;
      node.focus();
      const urlStart = s + label.length + 3;
      node.setSelectionRange(urlStart, urlStart + 8);
    });
  };

  const preventMouseDownBlur = (event) => event.preventDefault();

  return (
    <div className="rl-hl-row">
      <textarea
        ref={ref}
        className="rl-textarea rl-hl-input"
        rows={2}
        value={value}
        placeholder="用动词开头写清做了什么、结果如何"
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="rl-hl-tools">
        <button type="button" className="rl-toolbtn rl-toolbtn-bold" title="把选中的文字加粗（**文字**）" onMouseDown={preventMouseDownBlur} onClick={wrapBold}>B</button>
        <button type="button" className="rl-toolbtn" title="给选中的文字加链接（[文字](https://…)）" onMouseDown={preventMouseDownBlur} onClick={wrapLink}>链接</button>
        <button type="button" className="rl-toolbtn" title="上移这个要点" disabled={!canUp} onClick={(e) => { e.currentTarget.blur(); onUp(); }}>↑</button>
        <button type="button" className="rl-toolbtn" title="下移这个要点" disabled={!canDown} onClick={(e) => { e.currentTarget.blur(); onDown(); }}>↓</button>
        <button type="button" className="rl-toolbtn rl-toolbtn-danger" title="删除这个要点" onClick={(e) => { e.currentTarget.blur(); onRemove(); }}>×</button>
      </div>
    </div>
  );
}

function ItemEditor({ section, sectionIndex, itemIndex, item, totalItems, changeDraft }) {
  const def = sectionDef(section.type);

  const patch = (key, value) => {
    changeDraft((d) => {
      d.sections[sectionIndex].items[itemIndex][key] = value;
    });
  };
  const moveItem = (delta) => {
    changeDraft((d) => {
      const list = d.sections[sectionIndex].items;
      const j = itemIndex + delta;
      if (j < 0 || j >= list.length) return;
      [list[itemIndex], list[j]] = [list[j], list[itemIndex]];
    });
  };
  const removeItem = () => {
    if (!window.confirm('删除这个条目？')) return;
    changeDraft((d) => { d.sections[sectionIndex].items.splice(itemIndex, 1); });
  };

  const highlights = Array.isArray(item.highlights) ? item.highlights : [];

  const setHighlights = (mutator) => {
    changeDraft((d) => {
      const sec = d.sections[sectionIndex];
      if (!Array.isArray(sec.items[itemIndex].highlights)) sec.items[itemIndex].highlights = [];
      mutator(sec.items[itemIndex].highlights);
    });
  };

  return (
    <div className="rl-item">
      <div className="rl-item-head">
        <span className="rl-item-index">条目 {itemIndex + 1}</span>
        <div className="rl-item-tools">
          <button type="button" className="rl-toolbtn" title="上移这个条目" disabled={itemIndex === 0} onClick={(e) => { e.currentTarget.blur(); moveItem(-1); }}>↑</button>
          <button type="button" className="rl-toolbtn" title="下移这个条目" disabled={itemIndex === totalItems - 1} onClick={(e) => { e.currentTarget.blur(); moveItem(1); }}>↓</button>
          <button type="button" className="rl-toolbtn rl-toolbtn-danger" onClick={removeItem}>删除条目</button>
        </div>
      </div>
      <div className="rl-grid2">
        {def.fields.map((f) => (
          <Field
            key={f.key}
            label={f.label}
            value={item[f.key]}
            placeholder={f.placeholder}
            span={f.span}
            onChange={(v) => patch(f.key, v)}
          />
        ))}
      </div>
      {BULLET_TYPES.has(section.type) ? (
        <div className="rl-bullets">
          <div className="rl-bullets-head">
            <span className="rl-subtitle">要点</span>
            <span className="rl-hint">支持 **加粗** 与 [文字](https://…) 链接</span>
          </div>
          {highlights.map((h, hi) => (
            <HighlightRow
              key={hi}
              value={h}
              onChange={(v) => setHighlights((list) => { list[hi] = v; })}
              onRemove={() => setHighlights((list) => { list.splice(hi, 1); })}
              onUp={() => setHighlights((list) => { if (hi > 0) [list[hi - 1], list[hi]] = [list[hi], list[hi - 1]]; })}
              onDown={() => setHighlights((list) => { if (hi < list.length - 1) [list[hi + 1], list[hi]] = [list[hi], list[hi + 1]]; })}
              canUp={hi > 0}
              canDown={hi < highlights.length - 1}
            />
          ))}
          {highlights.length === 0 ? <div className="rl-empty-line">还没有要点，点下面按钮添加。</div> : null}
          <button
            type="button"
            className="rl-addbtn"
            onClick={() => setHighlights((list) => { list.push(''); })}
          >
            ＋ 添加要点
          </button>
        </div>
      ) : null}
    </div>
  );
}

function SectionCard({ section, index, total, changeDraft, dragId, setDragId, onDropSection }) {
  const def = sectionDef(section.type);
  const [collapsed, setCollapsed] = React.useState(false);
  const isDragging = dragId === section.id;

  const patchSection = (mutator) => changeDraft((d) => { mutator(d.sections[index]); });

  const moveSection = (delta) => {
    changeDraft((d) => {
      const j = index + delta;
      if (j < 0 || j >= d.sections.length) return;
      [d.sections[index], d.sections[j]] = [d.sections[j], d.sections[index]];
    });
  };

  const removeSection = () => {
    if (!window.confirm(`删除模块「${section.title || def.label}」以及它的全部内容？`)) return;
    changeDraft((d) => { d.sections.splice(index, 1); });
  };

  const handleDrop = (event) => {
    event.preventDefault();
    const fromId = dragId || event.dataTransfer.getData('text/plain');
    setDragId(null);
    if (fromId && fromId !== section.id) onDropSection(fromId, section.id);
  };

  return (
    <section
      className={isDragging ? 'rl-card rl-sec rl-sec-dragging' : 'rl-card rl-sec'}
      onDragOver={(e) => { if (dragId) e.preventDefault(); }}
      onDrop={handleDrop}
      aria-label={`${section.title || def.label} 模块`}
    >
      <div className="rl-sec-head">
        <button
          type="button"
          className="rl-iconbtn"
          title={collapsed ? '展开模块' : '收起模块'}
          aria-label={collapsed ? '展开模块' : '收起模块'}
          aria-expanded={!collapsed}
          onClick={() => setCollapsed((v) => !v)}
        >
          {collapsed ? '▸' : '▾'}
        </button>
        <span
          className="rl-drag"
          draggable
          title="按住拖动，调整模块顺序"
          aria-label="拖动排序"
          onDragStart={(e) => {
            e.dataTransfer.effectAllowed = 'move';
            e.dataTransfer.setData('text/plain', section.id);
            setDragId(section.id);
          }}
          onDragEnd={() => setDragId(null)}
        >
          ⋮⋮
        </span>
        <input
          className="rl-sec-title-input"
          aria-label="模块标题"
          value={section.title}
          onChange={(e) => patchSection((s) => { s.title = e.target.value; })}
        />
        <span className="rl-chip">{def.label}</span>
        <label className="rl-mini-check" title="取消勾选后，这个模块不会出现在简历里">
          <input
            type="checkbox"
            checked={section.visible !== false}
            onChange={(e) => patchSection((s) => { s.visible = e.target.checked; })}
          />
          显示
        </label>
        <button type="button" className="rl-toolbtn" title="上移模块" disabled={index === 0} onClick={() => moveSection(-1)}>↑</button>
        <button type="button" className="rl-toolbtn" title="下移模块" disabled={index === total - 1} onClick={() => moveSection(1)}>↓</button>
        <button type="button" className="rl-toolbtn rl-toolbtn-danger" title="删除模块" onClick={removeSection}>×</button>
      </div>

      {collapsed ? null : (
        <div className="rl-sec-body">
          {section.type === 'summary' ? (
            <Field
              label="简介正文（支持 **加粗** 与 [文字](url) 链接）"
              value={section.text}
              onChange={(v) => patchSection((s) => { s.text = v; })}
              placeholder="2–4 行，说明你的定位和最强证据"
              multiline
              rows={4}
              span={2}
            />
          ) : (
            <>
              {(section.items || []).map((item, ii) => (
                <ItemEditor
                  key={ii}
                  section={section}
                  sectionIndex={index}
                  itemIndex={ii}
                  item={item}
                  totalItems={(section.items || []).length}
                  changeDraft={changeDraft}
                />
              ))}
              {(section.items || []).length === 0 ? (
                <div className="rl-empty-line">这个模块还没有条目，点下面按钮添加。</div>
              ) : null}
              <button
                type="button"
                className="rl-addbtn"
                onClick={() => changeDraft((d) => { d.sections[index].items.push(emptyItem(section.type)); })}
              >
                ＋ 添加条目
              </button>
            </>
          )}
        </div>
      )}
    </section>
  );
}

function AddSectionCard({ changeDraft }) {
  return (
    <section className="rl-card rl-addsection">
      <div className="rl-card-head">
        <h2 className="rl-card-title">＋ 添加模块</h2>
        <span className="rl-card-hint">加在简历的最后，可在上面拖动或上下移动</span>
      </div>
      <div className="rl-addsection-grid">
        {SECTION_TYPES.map((def) => (
          <button
            key={def.type}
            type="button"
            className="rl-addsection-btn"
            title={def.answer}
            onClick={() => changeDraft((d) => { d.sections.push(createSection(def.type)); })}
          >
            ＋ {def.label}
          </button>
        ))}
      </div>
    </section>
  );
}

export function EditView({
  draft,
  overview,
  changeDraft,
  pdfSrc,
  compiling,
  needsCompile,
  onGoSource,
  onResetSource,
  onLoadSample,
  onClear,
}) {
  const [dragId, setDragId] = React.useState(null);

  const moveSectionTo = (fromId, toId) => {
    changeDraft((d) => {
      const from = d.sections.findIndex((s) => s.id === fromId);
      const to = d.sections.findIndex((s) => s.id === toId);
      if (from < 0 || to < 0 || from === to) return;
      const [moved] = d.sections.splice(from, 1);
      d.sections.splice(to, 0, moved);
    });
  };

  const forked = overview.sourceMode === 'forked';

  return (
    <div className="rl-workspace">
      <div className="rl-pane rl-editpane">
        <div className="rl-scroll">
          {forked ? (
            <div className="rl-inline-banner">
              <div>
                <strong>当前使用的是独立 LaTeX 源码版本。</strong>
                表单里的修改会保存，但不会改变这份源码生成的 PDF。
              </div>
              <div className="rl-inline-banner-actions">
                <button type="button" className="rl-btn" onClick={onGoSource}>去改源码</button>
                <button type="button" className="rl-btn" onClick={onResetSource}>恢复模板生成</button>
              </div>
            </div>
          ) : null}

          <BasicsEditor draft={draft} changeDraft={changeDraft} />

          {draft.sections.map((section, index) => (
            <SectionCard
              key={section.id}
              section={section}
              index={index}
              total={draft.sections.length}
              changeDraft={changeDraft}
              dragId={dragId}
              setDragId={setDragId}
              onDropSection={moveSectionTo}
            />
          ))}

          <AddSectionCard changeDraft={changeDraft} />

          <div className="rl-editfoot">
            <div className="rl-editfoot-buttons">
              <button type="button" className="rl-linkbtn" onClick={onLoadSample}>载入示例内容</button>
              <span className="rl-sep">·</span>
              <button type="button" className="rl-linkbtn rl-linkbtn-danger" onClick={onClear}>清空为空白简历</button>
            </div>
            <div className="rl-storage-note" title={overview.dataDir}>
              内容保存在本机：{overview.dataDir}
            </div>
          </div>
        </div>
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
