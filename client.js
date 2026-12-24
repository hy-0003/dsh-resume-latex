window.__ModuleLoader__.load({
  id: "dsh-resume-latex",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name2 in all)
    __defProp(target, name2, { get: all[name2], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// client/src/index.jsx
var index_exports = {};
__export(index_exports, {
  apply: () => apply,
  inject: () => inject,
  name: () => name
});
module.exports = __toCommonJS(index_exports);
var import_react8 = __toESM(require("react"), 1);

// client/src/App.jsx
var import_react7 = __toESM(require("react"), 1);

// client/src/api.js
var API = "/dsh-resume-latex/api";
function apiPath(path) {
  const relative = `${API}${path}`.replace(/^\/+/, "");
  if (typeof document === "undefined") return `/${relative}`;
  const url = new URL(relative, document.baseURI);
  return `${url.pathname}${url.search}`;
}
async function parse(response) {
  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`服务器返回了无法解析的内容（HTTP ${response.status}）`);
  }
  if (!response.ok && data?.ok !== false) {
    throw new Error(data?.error || `请求失败（HTTP ${response.status}）`);
  }
  return data;
}
async function apiGet(path) {
  const response = await fetch(apiPath(path), {
    cache: "no-store",
    credentials: "same-origin"
  });
  return parse(response);
}
async function apiSend(method, path, body) {
  const response = await fetch(apiPath(path), {
    method,
    cache: "no-store",
    credentials: "same-origin",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body ?? {})
  });
  return parse(response);
}
function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}

// client/src/Editor.jsx
var import_react2 = __toESM(require("react"), 1);

// client/src/Preview.jsx
var import_react = __toESM(require("react"), 1);
var import_jsx_runtime = require("react/jsx-runtime");
function PreviewPane({ overview, pdfSrc, compiling, needsCompile }) {
  const last = overview?.lastCompile;
  const failed = !!last && last.ok === false && !needsCompile;
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "rl-preview", "aria-label": "PDF 预览", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-title", children: "PDF 预览" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-meta", children: pdfSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "rl-link", href: pdfSrc, target: "_blank", rel: "noreferrer", children: "在新标签页打开" }) : null })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-frame", children: [
      pdfSrc && !failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
        "iframe",
        {
          className: "rl-pdf",
          src: pdfSrc,
          title: "简历 PDF 预览"
        },
        pdfSrc
      ) : null,
      !pdfSrc && !failed ? overview?.engine?.available === false ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-empty", children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-empty-title", children: "未找到 XeLaTeX" }) }) : null : null,
      failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-error", role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-error-title", children: "编译失败" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-error-msg", children: last.error || "XeLaTeX 返回了错误。" }),
        Array.isArray(last.errorLines) && last.errorLines.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "rl-error-lines", children: last.errorLines.join("\n") }) : null
      ] }) : null,
      compiling || needsCompile ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-busy", "aria-live": "polite", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "rl-spinner" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "正在编译…" })
      ] }) : null
    ] })
  ] });
}

// shared/schema.js
var BASIC_FIELDS = [
  { key: "name", label: "姓名", placeholder: "林知远", span: 1 },
  { key: "headline", label: "求职意向", placeholder: "前端开发工程师", span: 1 },
  { key: "email", label: "邮箱", placeholder: "name@example.com", span: 1 },
  { key: "phone", label: "电话", placeholder: "138-0000-0000", span: 1 },
  { key: "location", label: "所在城市", placeholder: "上海", span: 1 },
  { key: "website", label: "个人网站", placeholder: "yourname.example.com", span: 1 },
  { key: "github", label: "GitHub", placeholder: "github.com/yourname", span: 2 }
];
var SECTION_TYPES = [
  {
    type: "summary",
    label: "个人简介",
    title: "个人简介",
    answer: "一段 2–4 行的自我介绍，说明你的定位和最强证据。",
    fields: []
  },
  {
    type: "education",
    label: "教育背景",
    title: "教育背景",
    answer: "学校、专业、学历与时间；可补充 GPA、主修课程、荣誉。",
    fields: [
      { key: "school", label: "学校", placeholder: "华东理工大学", span: 2 },
      { key: "major", label: "专业", placeholder: "计算机科学与技术", span: 1 },
      { key: "degree", label: "学历", placeholder: "本科 / 硕士", span: 1 },
      { key: "start", label: "开始", placeholder: "2020.09", span: 1 },
      { key: "end", label: "结束", placeholder: "2024.06", span: 1 },
      { key: "location", label: "城市", placeholder: "上海", span: 1 },
      { key: "gpa", label: "成绩 / 排名", placeholder: "3.8 / 4.0（前 10%）", span: 1 }
    ]
  },
  {
    type: "experience",
    label: "工作 / 实习经历",
    title: "实习经历",
    answer: "公司、岗位、地点、起止时间，以及用动词开头的成果要点。",
    fields: [
      { key: "company", label: "公司 / 组织", placeholder: "星图科技有限公司", span: 2 },
      { key: "role", label: "岗位", placeholder: "前端开发工程师", span: 1 },
      { key: "location", label: "城市", placeholder: "上海", span: 1 },
      { key: "start", label: "开始", placeholder: "2024.07", span: 1 },
      { key: "end", label: "结束", placeholder: "至今", span: 1 }
    ]
  },
  {
    type: "projects",
    label: "项目经历",
    title: "项目经历",
    answer: "项目名、你的角色、链接与时间；突出你负责的部分和结果。",
    fields: [
      { key: "name", label: "项目名称", placeholder: "ResumeLens 开源简历工具", span: 2 },
      { key: "role", label: "角色", placeholder: "核心开发者", span: 1 },
      { key: "link", label: "项目链接", placeholder: "github.com/you/project", span: 1 },
      { key: "start", label: "开始", placeholder: "2023.03", span: 1 },
      { key: "end", label: "结束", placeholder: "2023.08", span: 1 }
    ]
  },
  {
    type: "skills",
    label: "专业技能",
    title: "专业技能",
    answer: "按类别分组，如“前端：React / TypeScript / Vite”。",
    fields: [
      { key: "label", label: "类别", placeholder: "前端", span: 1 },
      { key: "value", label: "内容", placeholder: "React / TypeScript / Vite", span: 2 }
    ]
  },
  {
    type: "awards",
    label: "荣誉奖项",
    title: "荣誉奖项",
    answer: "奖项名称、颁发方与时间。",
    fields: [
      { key: "title", label: "奖项", placeholder: "国家励志奖学金", span: 2 },
      { key: "org", label: "颁发方", placeholder: "教育部", span: 1 },
      { key: "date", label: "时间", placeholder: "2022.10", span: 1 }
    ]
  },
  {
    type: "custom",
    label: "自定义模块",
    title: "自定义模块",
    answer: "任意标题 + 条目（校园经历、证书、论文、作品集……）。",
    fields: [
      { key: "title", label: "标题", placeholder: "校学生会技术部部长", span: 2 },
      { key: "subtitle", label: "副标题", placeholder: "组织 / 角色", span: 1 },
      { key: "location", label: "城市", placeholder: "上海", span: 1 },
      { key: "start", label: "开始", placeholder: "2021.09", span: 1 },
      { key: "end", label: "结束", placeholder: "2023.06", span: 1 }
    ]
  }
];
var BULLET_TYPES = /* @__PURE__ */ new Set(["education", "experience", "projects", "custom"]);
var SECTION_BY_TYPE = new Map(SECTION_TYPES.map((d) => [d.type, d]));
function sectionDef(type) {
  return SECTION_BY_TYPE.get(type) ?? SECTION_BY_TYPE.get("custom");
}
function newId(prefix = "sec") {
  const c = typeof globalThis !== "undefined" ? globalThis.crypto : void 0;
  if (c && typeof c.randomUUID === "function") return `${prefix}-${c.randomUUID().slice(0, 8)}`;
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}
function emptyItem(type) {
  const item = {};
  for (const f of sectionDef(type).fields) item[f.key] = "";
  if (BULLET_TYPES.has(type)) item.highlights = [];
  return item;
}
function createSection(type = "custom") {
  const def = sectionDef(type);
  const section = {
    id: newId(),
    type: def.type,
    title: def.title,
    visible: true
  };
  if (def.type === "summary") section.text = "";
  else section.items = [emptyItem(def.type)];
  return section;
}

// client/src/Editor.jsx
var import_jsx_runtime2 = require("react/jsx-runtime");
function Field({ label, value, onChange, span = 1, multiline = false, rows = 3 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "rl-field", style: span > 1 ? { gridColumn: "span 2" } : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-label", children: label }),
    multiline ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "textarea",
      {
        className: "rl-textarea",
        rows,
        value: value ?? "",
        onChange: (e) => onChange(e.target.value)
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "input",
      {
        className: "rl-input",
        type: "text",
        value: value ?? "",
        onChange: (e) => onChange(e.target.value)
      }
    )
  ] });
}
function BasicsEditor({ draft, changeDraft }) {
  const basics = draft.basics;
  const setBasic = (key, value) => {
    changeDraft((d) => {
      d.basics[key] = value;
    });
  };
  const extras = basics.extras || [];
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "rl-card", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-card-head", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "rl-card-title", children: "基本信息" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-grid2", children: BASIC_FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Field,
      {
        label: f.label,
        value: basics[f.key],
        span: f.span,
        onChange: (v) => setBasic(f.key, v)
      },
      f.key
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-extras", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-subtitle", children: "其他信息" }),
      extras.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-extra-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            className: "rl-input",
            "aria-label": "其他信息的标签",
            value: e.label,
            onChange: (ev) => changeDraft((d) => {
              d.basics.extras[i].label = ev.target.value;
            })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            className: "rl-input",
            "aria-label": "其他信息的内容",
            value: e.value,
            onChange: (ev) => changeDraft((d) => {
              d.basics.extras[i].value = ev.target.value;
            })
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "button",
          {
            type: "button",
            className: "rl-iconbtn",
            title: "删除这条其他信息",
            onClick: () => changeDraft((d) => {
              d.basics.extras.splice(i, 1);
            }),
            children: "×"
          }
        )
      ] }, i)),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "rl-addbtn",
          onClick: () => changeDraft((d) => {
            d.basics.extras.push({ label: "", value: "" });
          }),
          children: "＋ 添加"
        }
      )
    ] })
  ] });
}
function HighlightRow({ value, onChange, onRemove, onUp, onDown, canUp, canDown }) {
  const ref = import_react2.default.useRef(null);
  const wrapBold = () => {
    const ta = ref.current;
    if (!ta) return;
    const s = ta.selectionStart ?? 0;
    const e = ta.selectionEnd ?? 0;
    const text = ta.value;
    const selected = text.slice(s, e) || "加粗文字";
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
    const label = text.slice(s, e) || "链接文字";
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
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-hl-row", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "textarea",
      {
        ref,
        className: "rl-textarea rl-hl-input",
        rows: 2,
        value,
        onChange: (e) => onChange(e.target.value)
      }
    ),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-hl-tools", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn rl-toolbtn-bold", title: "把选中的文字加粗（**文字**）", onMouseDown: preventMouseDownBlur, onClick: wrapBold, children: "B" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "给选中的文字加链接（[文字](https://…)）", onMouseDown: preventMouseDownBlur, onClick: wrapLink, children: "链接" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "上移这个要点", disabled: !canUp, onClick: (e) => {
        e.currentTarget.blur();
        onUp();
      }, children: "↑" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "下移这个要点", disabled: !canDown, onClick: (e) => {
        e.currentTarget.blur();
        onDown();
      }, children: "↓" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn rl-toolbtn-danger", title: "删除这个要点", onClick: (e) => {
        e.currentTarget.blur();
        onRemove();
      }, children: "×" })
    ] })
  ] });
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
    if (!window.confirm("删除这个条目？")) return;
    changeDraft((d) => {
      d.sections[sectionIndex].items.splice(itemIndex, 1);
    });
  };
  const highlights = Array.isArray(item.highlights) ? item.highlights : [];
  const setHighlights = (mutator) => {
    changeDraft((d) => {
      const sec = d.sections[sectionIndex];
      if (!Array.isArray(sec.items[itemIndex].highlights)) sec.items[itemIndex].highlights = [];
      mutator(sec.items[itemIndex].highlights);
    });
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-item", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-item-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("span", { className: "rl-item-index", children: [
        "条目 ",
        itemIndex + 1
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-item-tools", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "上移这个条目", disabled: itemIndex === 0, onClick: (e) => {
          e.currentTarget.blur();
          moveItem(-1);
        }, children: "↑" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "下移这个条目", disabled: itemIndex === totalItems - 1, onClick: (e) => {
          e.currentTarget.blur();
          moveItem(1);
        }, children: "↓" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn rl-toolbtn-danger", onClick: removeItem, children: "删除条目" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-grid2", children: def.fields.map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Field,
      {
        label: f.label,
        value: item[f.key],
        span: f.span,
        onChange: (v) => patch(f.key, v)
      },
      f.key
    )) }),
    BULLET_TYPES.has(section.type) ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-bullets", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-subtitle", children: "要点" }),
      highlights.map((h, hi) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        HighlightRow,
        {
          value: h,
          onChange: (v) => setHighlights((list) => {
            list[hi] = v;
          }),
          onRemove: () => setHighlights((list) => {
            list.splice(hi, 1);
          }),
          onUp: () => setHighlights((list) => {
            if (hi > 0) [list[hi - 1], list[hi]] = [list[hi], list[hi - 1]];
          }),
          onDown: () => setHighlights((list) => {
            if (hi < list.length - 1) [list[hi + 1], list[hi]] = [list[hi], list[hi + 1]];
          }),
          canUp: hi > 0,
          canDown: hi < highlights.length - 1
        },
        hi
      )),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        "button",
        {
          type: "button",
          className: "rl-addbtn",
          onClick: () => setHighlights((list) => {
            list.push("");
          }),
          children: "＋ 添加要点"
        }
      )
    ] }) : null
  ] });
}
function SectionCard({ section, index, total, changeDraft, dragId, setDragId, onDropSection }) {
  const def = sectionDef(section.type);
  const [collapsed, setCollapsed] = import_react2.default.useState(false);
  const isDragging = dragId === section.id;
  const patchSection = (mutator) => changeDraft((d) => {
    mutator(d.sections[index]);
  });
  const moveSection = (delta) => {
    changeDraft((d) => {
      const j = index + delta;
      if (j < 0 || j >= d.sections.length) return;
      [d.sections[index], d.sections[j]] = [d.sections[j], d.sections[index]];
    });
  };
  const removeSection = () => {
    if (!window.confirm(`删除模块「${section.title || def.label}」以及它的全部内容？`)) return;
    changeDraft((d) => {
      d.sections.splice(index, 1);
    });
  };
  const handleDrop = (event) => {
    event.preventDefault();
    const fromId = dragId || event.dataTransfer.getData("text/plain");
    setDragId(null);
    if (fromId && fromId !== section.id) onDropSection(fromId, section.id);
  };
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
    "section",
    {
      className: isDragging ? "rl-card rl-sec rl-sec-dragging" : "rl-card rl-sec",
      onDragOver: (e) => {
        if (dragId) e.preventDefault();
      },
      onDrop: handleDrop,
      "aria-label": `${section.title || def.label} 模块`,
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-sec-head", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "rl-iconbtn",
              title: collapsed ? "展开模块" : "收起模块",
              "aria-label": collapsed ? "展开模块" : "收起模块",
              "aria-expanded": !collapsed,
              onClick: () => setCollapsed((v) => !v),
              children: collapsed ? "▸" : "▾"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "span",
            {
              className: "rl-drag",
              draggable: true,
              title: "按住拖动，调整模块顺序",
              "aria-label": "拖动排序",
              onDragStart: (e) => {
                e.dataTransfer.effectAllowed = "move";
                e.dataTransfer.setData("text/plain", section.id);
                setDragId(section.id);
              },
              onDragEnd: () => setDragId(null),
              children: "⋮⋮"
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "input",
            {
              className: "rl-sec-title-input",
              "aria-label": "模块标题",
              value: section.title,
              onChange: (e) => patchSection((s) => {
                s.title = e.target.value;
              })
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "rl-mini-check", title: "取消勾选后，这个模块不会出现在简历里", children: [
            /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
              "input",
              {
                type: "checkbox",
                checked: section.visible !== false,
                onChange: (e) => patchSection((s) => {
                  s.visible = e.target.checked;
                })
              }
            ),
            "显示"
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "上移模块", disabled: index === 0, onClick: () => moveSection(-1), children: "↑" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn", title: "下移模块", disabled: index === total - 1, onClick: () => moveSection(1), children: "↓" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-toolbtn rl-toolbtn-danger", title: "删除模块", onClick: removeSection, children: "×" })
        ] }),
        collapsed ? null : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-sec-body", children: section.type === "summary" ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          Field,
          {
            label: "简介内容",
            value: section.text,
            onChange: (v) => patchSection((s) => {
              s.text = v;
            }),
            multiline: true,
            rows: 4,
            span: 2
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(import_jsx_runtime2.Fragment, { children: [
          (section.items || []).map((item, ii) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            ItemEditor,
            {
              section,
              sectionIndex: index,
              itemIndex: ii,
              item,
              totalItems: (section.items || []).length,
              changeDraft
            },
            ii
          )),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
            "button",
            {
              type: "button",
              className: "rl-addbtn",
              onClick: () => changeDraft((d) => {
                d.sections[index].items.push(emptyItem(section.type));
              }),
              children: "＋ 添加条目"
            }
          )
        ] }) })
      ]
    }
  );
}
function AddSectionCard({ changeDraft }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("section", { className: "rl-card rl-addsection", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-card-head", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "rl-card-title", children: "添加模块" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-addsection-grid", children: SECTION_TYPES.map((def) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)(
      "button",
      {
        type: "button",
        className: "rl-addsection-btn",
        title: def.answer,
        onClick: () => changeDraft((d) => {
          d.sections.push(createSection(def.type));
        }),
        children: [
          "＋ ",
          def.label
        ]
      },
      def.type
    )) })
  ] });
}
function EditView({
  draft,
  overview,
  changeDraft,
  pdfSrc,
  compiling,
  needsCompile,
  onGoSource,
  onResetSource,
  onLoadSample,
  onClear
}) {
  const [dragId, setDragId] = import_react2.default.useState(null);
  const moveSectionTo = (fromId, toId) => {
    changeDraft((d) => {
      const from = d.sections.findIndex((s) => s.id === fromId);
      const to = d.sections.findIndex((s) => s.id === toId);
      if (from < 0 || to < 0 || from === to) return;
      const [moved] = d.sections.splice(from, 1);
      d.sections.splice(to, 0, moved);
    });
  };
  const forked = overview.sourceMode === "forked";
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-workspace", children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-pane rl-editpane", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-scroll", children: [
      forked ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-inline-banner", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "独立 LaTeX 源码" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-inline-banner-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-btn", onClick: onGoSource, children: "编辑源码" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-btn", onClick: onResetSource, children: "恢复模板" })
        ] })
      ] }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(BasicsEditor, { draft, changeDraft }),
      draft.sections.map((section, index) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
        SectionCard,
        {
          section,
          index,
          total: draft.sections.length,
          changeDraft,
          dragId,
          setDragId,
          onDropSection: moveSectionTo
        },
        section.id
      )),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(AddSectionCard, { changeDraft }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-editfoot", children: /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-editfoot-buttons", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-linkbtn", onClick: onLoadSample, children: "载入示例" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-sep", children: "·" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-linkbtn rl-linkbtn-danger", onClick: onClear, children: "清空简历" })
      ] }) })
    ] }) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      PreviewPane,
      {
        overview,
        pdfSrc,
        compiling,
        needsCompile
      }
    )
  ] });
}

// client/src/Gallery.jsx
var import_react3 = __toESM(require("react"), 1);
var import_jsx_runtime3 = require("react/jsx-runtime");
function Gallery({ templates, activeTemplateId, forked, onUse }) {
  const [tag, setTag] = import_react3.default.useState("全部");
  const allTags = import_react3.default.useMemo(() => {
    const seen = /* @__PURE__ */ new Set(["全部"]);
    for (const t of templates) for (const x of t.tags || []) seen.add(x);
    return [...seen];
  }, [templates]);
  const shown = tag === "全部" ? templates : templates.filter((t) => (t.tags || []).includes(tag));
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rl-gallery", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-gallery-head", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h1", { className: "rl-gallery-title", children: "模板库" }) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-filter", role: "group", "aria-label": "按标签筛选模板", children: allTags.map((name2) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
      "button",
      {
        type: "button",
        className: name2 === tag ? "rl-filter-chip rl-filter-chip-active" : "rl-filter-chip",
        "aria-pressed": name2 === tag,
        onClick: () => setTag(name2),
        children: name2
      },
      name2
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-gallery-grid", children: shown.map((t) => {
      const active = t.id === activeTemplateId;
      return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("article", { className: active ? "rl-tcard rl-tcard-active" : "rl-tcard", children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-tcard-preview", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
          "img",
          {
            src: apiPath(`/template-preview?id=${encodeURIComponent(t.id)}&v=${encodeURIComponent(t.version || "1")}`),
            alt: `${t.name} 模板的示例页面`,
            loading: "lazy"
          }
        ) }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rl-tcard-body", children: [
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rl-tcard-title-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h2", { className: "rl-tcard-name", children: t.name }),
            active ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "rl-badge", children: forked ? "当前模板 · 独立源码" : "当前模板" }) : null
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-tags", children: (t.tags || []).map((x) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "rl-tag", children: x }, x)) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-tcard-footer", children: /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
            "button",
            {
              type: "button",
              className: active && !forked ? "rl-btn rl-btn-disabled" : "rl-btn rl-btn-primary",
              disabled: active && !forked,
              onClick: () => onUse(t.id),
              children: active ? forked ? "重新使用" : "正在使用" : "使用"
            }
          ) })
        ] })
      ] }, t.id);
    }) }),
    shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-empty-line", children: "暂无模板" }) : null
  ] });
}

// client/src/SourceView.jsx
var import_react4 = __toESM(require("react"), 1);
var import_jsx_runtime4 = require("react/jsx-runtime");
function SourceView({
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
  onDownload
}) {
  const forked = overview.sourceMode === "forked";
  const failed = overview.lastCompile && overview.lastCompile.ok === false;
  return /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rl-workspace", children: [
    /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rl-pane rl-sourcepane", children: [
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rl-source-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { className: "rl-gallery-title", children: "LaTeX 源码" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: forked ? "rl-badge rl-badge-strong" : "rl-badge", children: forked ? "独立源码" : "模板生成" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { className: "rl-source-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
          "button",
          {
            type: "button",
            className: "rl-btn rl-btn-primary",
            disabled: !sourceDirty || sourceLoading,
            onClick: onSave,
            children: sourceDirty ? "保存并编译" : "已保存"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "rl-btn", disabled: sourceLoading, onClick: onReload, children: "重新载入" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "rl-btn", onClick: onDownload, children: "导出 .tex" }),
        forked ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "rl-btn", onClick: onReset, children: "恢复模板" }) : null,
        failed && !compiling ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "rl-source-failed", children: "编译失败" }) : null,
        sourceDirty ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "rl-source-dirty", children: "未保存" }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "textarea",
        {
          className: "rl-code",
          "aria-label": "LaTeX 源码编辑器",
          spellCheck: false,
          wrap: "off",
          value: source,
          onChange: (e) => onChangeSource(e.target.value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "rl-log", open: !!failed, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: "编译日志" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pre", { children: overview.lastCompile?.log || "暂无日志" })
      ] })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
      PreviewPane,
      {
        overview,
        pdfSrc,
        compiling,
        needsCompile
      }
    )
  ] });
}

// client/src/AssistantView.jsx
var import_react5 = __toESM(require("react"), 1);

// client/src/chatSession.js
var MESSAGES_KEY = "jianmo.chat.v1";
var DRAFT_KEY = "jianmo.chat.draft.v1";
var MAX_STORED_MESSAGES = 50;
var MAX_HISTORY_MESSAGES = 16;
function readMessages() {
  try {
    const value = JSON.parse(localStorage.getItem(MESSAGES_KEY) || "[]");
    if (!Array.isArray(value)) return [];
    return value.filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string").slice(-MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}
function readDraft() {
  try {
    return localStorage.getItem(DRAFT_KEY) || "";
  } catch {
    return "";
  }
}
function storeMessages() {
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(state.messages.slice(-MAX_STORED_MESSAGES)));
  } catch {
  }
}
function storeDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, state.draft);
  } catch {
  }
}
var state = {
  messages: readMessages(),
  draft: readDraft(),
  sending: false,
  error: ""
};
var listeners = /* @__PURE__ */ new Set();
function getChatState() {
  return {
    messages: state.messages,
    draft: state.draft,
    sending: state.sending,
    error: state.error
  };
}
function subscribeChat(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
function isChatSending() {
  return state.sending;
}
function emit() {
  for (const listener of listeners) listener();
}
function setChatDraft(text) {
  if (state.draft === text) return;
  state.draft = text;
  storeDraft();
  emit();
}
function clearChat() {
  if (state.sending) return;
  state.messages = [];
  state.error = "";
  storeMessages();
  emit();
}
async function sendChatTurn(onSend) {
  const request = state.draft.trim();
  if (!request || state.sending) return;
  const history = state.messages.filter((m) => m.role === "user" || m.role === "assistant").slice(-MAX_HISTORY_MESSAGES).map((m) => ({ role: m.role, content: m.content }));
  state.messages = [...state.messages, { role: "user", content: request }];
  state.draft = "";
  state.error = "";
  state.sending = true;
  storeMessages();
  storeDraft();
  emit();
  let res;
  try {
    res = await onSend(request, history);
  } catch (e) {
    res = { ok: false, error: e instanceof Error ? e.message : String(e) };
  }
  if (res && res.ok) {
    let content = typeof res.reply === "string" ? res.reply.trim() : "";
    if (!content) content = "好了。";
    if (res.changed && res.compileOk === false) {
      content += `

（已更新简历，但 PDF 编译失败：${res.compileError || "请查看 LaTeX 源码页的日志"}）`;
    }
    state.messages = [...state.messages, { role: "assistant", content, changed: res.changed === true }];
    state.error = "";
  } else {
    state.error = res && res.error || "AI 请求失败。";
    const last = state.messages[state.messages.length - 1];
    if (last && last.role === "user" && last.content === request) {
      state.messages = state.messages.slice(0, -1);
    }
    if (!state.draft) state.draft = request;
  }
  state.sending = false;
  storeMessages();
  storeDraft();
  emit();
}

// client/src/AssistantView.jsx
var import_jsx_runtime5 = require("react/jsx-runtime");
function AssistantView({ onSend }) {
  const [chat, setChat] = (0, import_react5.useState)(getChatState);
  const bottomRef = (0, import_react5.useRef)(null);
  (0, import_react5.useEffect)(() => subscribeChat(() => setChat(getChatState())), []);
  (0, import_react5.useEffect)(() => {
    const el = bottomRef.current;
    if (el && typeof el.scrollIntoView === "function") el.scrollIntoView({ block: "nearest" });
  }, [chat.messages.length, chat.sending]);
  const { messages, draft, sending, error } = chat;
  function send() {
    void sendChatTurn(onSend);
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "rl-assist", children: /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-assist-wrap", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-assist-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "rl-assist-title", children: "让 DSH 执笔" }),
      messages.length > 0 && !sending ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "rl-linkbtn", onClick: clearChat, children: "清空" }) : null
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "rl-assist-sub", children: "发送后可在 DSH 对话里继续聊。" }),
    messages.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-chatlog", role: "log", "aria-live": "polite", "aria-label": "与 DSH 的对话", children: [
      messages.map((m, i) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: `rl-msg rl-msg-${m.role}`, children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { children: m.content }),
        m.changed ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-msg-meta", children: "已更新简历" }) : null
      ] }, i)),
      sending ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "rl-msg rl-msg-assistant rl-msg-thinking", children: "正在写…" }) : null,
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { ref: bottomRef })
    ] }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
      "form",
      {
        className: "rl-chatbox",
        onSubmit: (e) => {
          e.preventDefault();
          send();
        },
        children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "textarea",
            {
              className: "rl-chatinput",
              "aria-label": "给 DSH 的消息",
              rows: 4,
              value: draft,
              onChange: (e) => setChatDraft(e.target.value),
              onKeyDown: (e) => {
                if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
                  e.preventDefault();
                  send();
                }
              }
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-chatfoot", children: [
            error ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-chaterror", role: "alert", children: error }) : /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { children: "Enter 发送 · Shift + Enter 换行" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "submit", className: "rl-btn rl-btn-primary", disabled: sending || draft.trim() === "", children: "发给 DSH" })
          ] })
        ]
      }
    )
  ] }) });
}

// client/src/icons.jsx
var import_react6 = __toESM(require("react"), 1);

// client/src/jian-glyph.js
var JIAN_GLYPH_PATH = "M26 8.5Q26 8.5 26.3 8.7Q26.5 8.9 26.9 9.2Q27.3 9.5 27.7 9.9Q28.1 10.2 28.4 10.5Q28.3 10.9 27.8 10.9H20.1V10.2H24.7ZM16.5 8.7Q16.5 8.7 16.8 9Q17.2 9.3 17.7 9.7Q18.2 10.2 18.6 10.6Q18.5 10.9 18 10.9H11.4V10.3H15.3ZM21.8 10.5Q23.1 10.7 23.8 11.2Q24.5 11.6 24.7 12.1Q24.9 12.5 24.7 13Q24.6 13.4 24.2 13.6Q23.8 13.9 23.4 13.8Q22.9 13.8 22.4 13.3Q22.5 12.6 22.2 11.9Q22 11.1 21.6 10.6ZM23 8.6Q22.9 8.8 22.7 9Q22.5 9.1 22.1 9.1Q21.2 10.8 20 12.1Q18.9 13.4 17.5 14.3L17.2 14.1Q17.9 12.9 18.5 11.1Q19.2 9.4 19.5 7.5ZM13.1 10.5Q14.3 10.8 14.9 11.2Q15.6 11.6 15.8 12Q16 12.5 15.8 12.9Q15.7 13.3 15.4 13.5Q15 13.8 14.6 13.7Q14.1 13.7 13.7 13.3Q13.7 12.6 13.5 11.8Q13.2 11.1 12.9 10.6ZM14.2 8.5Q14.1 8.7 13.9 8.8Q13.7 8.9 13.3 8.9Q12.3 11.3 10.9 13.1Q9.5 14.9 7.9 16.1L7.6 15.9Q8.2 14.9 8.8 13.5Q9.3 12.1 9.8 10.6Q10.3 9 10.6 7.5ZM24.6 14.6V15.2H15.9L15.7 14.6ZM11.6 13.2Q13 13.3 13.8 13.7Q14.5 14.1 14.9 14.5Q15.2 15 15.2 15.5Q15.1 15.9 14.8 16.3Q14.6 16.6 14.1 16.6Q13.6 16.7 13.1 16.3Q13 15.8 12.8 15.2Q12.5 14.7 12.1 14.2Q11.8 13.6 11.5 13.3ZM13 15.7Q13 16 12.8 16.1Q12.6 16.3 12.2 16.4V27.9Q12.2 28 11.9 28.1Q11.6 28.2 11.1 28.3Q10.7 28.4 10.2 28.4H9.8V15.4ZM23.2 14.6 24.4 13.3 26.9 15.2Q26.8 15.3 26.5 15.4Q26.3 15.6 26 15.6V25.8Q26 26.6 25.8 27.1Q25.5 27.7 24.9 28Q24.2 28.4 22.8 28.5Q22.8 28 22.7 27.6Q22.6 27.2 22.4 26.9Q22.2 26.7 21.8 26.5Q21.5 26.3 20.8 26.2V25.9Q20.8 25.9 21 25.9Q21.3 25.9 21.7 25.9Q22.1 25.9 22.5 26Q22.8 26 23 26Q23.3 26 23.3 25.9Q23.4 25.8 23.4 25.6V14.6ZM20.1 23.6V24.2H15.4V23.6ZM20.2 17.5V18.2H15.4V17.5ZM20.2 20.5V21.1H15.5V20.5ZM19.2 17.5 20.3 16.5 22.3 18Q22.3 18.1 22.1 18.2Q21.9 18.3 21.7 18.4V24.5Q21.7 24.6 21.4 24.8Q21.1 25 20.6 25.1Q20.2 25.3 19.8 25.3H19.4V17.5ZM14.1 16.6 16.4 17.5H16.3V25.2Q16.3 25.3 15.8 25.6Q15.3 25.8 14.5 25.8H14.1V17.5Z";

// client/src/icons.jsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function ResumeMark({ size = 18 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 36 36",
      fill: "none",
      "aria-hidden": "true",
      style: { display: "block", flex: "none" },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "18", cy: "18", r: "14", fill: "#1F2D36" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("g", { transform: "translate(18 18) scale(0.86) translate(-18 -18)", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("path", { d: JIAN_GLYPH_PATH, fill: "#F8F1E4" }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("circle", { cx: "29.4", cy: "28.6", r: "2.8", fill: "#D65B44" })
      ]
    }
  );
}

// client/src/styles.css
var styles_default = ".rl-root {\r\n  --rl-bg: var(--dsw-alias-bg-base, #f6f6f4);\r\n  --rl-surface: var(--dsw-alias-bg-layer-1, #ffffff);\r\n  --rl-surface2: var(--dsw-alias-bg-layer-2, #eef0ef);\r\n  --rl-overlay: var(--dsw-alias-bg-overlay, #ffffff);\r\n  --rl-border: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.1));\r\n  --rl-border-strong: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.2));\r\n  --rl-text: var(--dsw-alias-label-primary, #1d1f20);\r\n  --rl-text2: var(--dsw-alias-label-secondary, #61696c);\r\n  /* DSH's brand-primary is a monochrome foreground (dark in light theme,\r\n     near-white in dark theme). It is the FILL of a primary button, never a\r\n     colour to hard-code white text against. These map the host's own button\r\n     tokens so dark/light both keep readable contrast. */\r\n  --rl-brand: var(--dsw-alias-brand-primary, #1d1f20);\r\n  --rl-accent: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4a78e6);\r\n  --rl-brand-fill: var(--dsw-alias-button-primary-fill, var(--rl-brand));\r\n  --rl-brand-fill-hover: var(--dsw-alias-button-primary-hover, var(--rl-brand));\r\n  --rl-on-brand: var(--dsw-alias-label-primary-inverted, #ffffff);\r\n  --rl-error: var(--dsw-alias-state-error-primary, #c0443e);\r\n  --rl-success: var(--dsw-alias-state-success-primary, #2f895a);\r\n  --rl-warn: var(--dsw-alias-state-warn-primary, #ad7612);\r\n  box-sizing: border-box;\r\n  height: 100%;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: calc(28px + var(--dsh-frame-top-clearance, 0px)) 24px 16px;\r\n  background: var(--rl-bg);\r\n  color: var(--rl-text);\r\n  font-family: inherit;\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-root *,\r\n.rl-root *::before,\r\n.rl-root *::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n.rl-root h1,\r\n.rl-root h2,\r\n.rl-root h3,\r\n.rl-root p {\r\n  margin-top: 0;\r\n}\r\n\r\n.rl-root button {\r\n  font-family: inherit;\r\n}\r\n\r\n.rl-root :focus-visible {\r\n  outline: 2px solid var(--rl-accent);\r\n  outline-offset: 1px;\r\n}\r\n\r\n/* ---------- top bar ---------- */\r\n\r\n.rl-topbar {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 18px;\r\n  flex-wrap: wrap;\r\n  padding-bottom: 12px;\r\n  flex: none;\r\n}\r\n\r\n.rl-brand {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-width: 0;\r\n}\r\n\r\n.rl-brand-mark {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 34px;\r\n  height: 34px;\r\n  border-radius: 9px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  flex: none;\r\n}\r\n\r\n.rl-title {\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.01em;\r\n  line-height: 1.3;\r\n}\r\n\r\n.rl-title-tail {\r\n  margin-left: 7px;\r\n  font-size: 11.5px;\r\n  font-weight: 500;\r\n  letter-spacing: 0;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-subtitle {\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n  line-height: 1.4;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-tabs {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  padding: 3px;\r\n  border-radius: 10px;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-tab {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 12.5px;\r\n  line-height: 1.2;\r\n  padding: 6px 13px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-tab:hover {\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-tab-active {\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\r\n}\r\n\r\n.rl-top-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  margin-left: auto;\r\n}\r\n\r\n.rl-status {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-dot {\r\n  display: inline-block;\r\n  width: 6px;\r\n  height: 6px;\r\n  border-radius: 50%;\r\n  background: var(--rl-success);\r\n  flex: none;\r\n}\r\n\r\n.rl-dot-ok { background: var(--rl-success); }\r\n.rl-dot-busy { background: var(--rl-warn); }\r\n.rl-dot-error { background: var(--rl-error); }\r\n\r\n/* ---------- buttons ---------- */\r\n\r\n.rl-btn {\r\n  appearance: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  border: 1px solid var(--rl-border-strong);\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text);\r\n  font-size: 12.5px;\r\n  font-weight: 550;\r\n  line-height: 1.2;\r\n  padding: 8px 12px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-btn:hover:not(:disabled) {\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-btn:disabled {\r\n  opacity: 0.48;\r\n  cursor: default;\r\n}\r\n\r\n.rl-btn-primary {\r\n  border-color: transparent;\r\n  background: var(--rl-brand-fill);\r\n  color: var(--rl-on-brand);\r\n}\r\n\r\n.rl-btn-primary:hover:not(:disabled) {\r\n  background: var(--rl-brand-fill-hover);\r\n}\r\n\r\n.rl-link {\r\n  color: var(--rl-accent);\r\n  text-decoration: none;\r\n  font-size: 11px;\r\n}\r\n\r\n.rl-link:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.rl-linkbtn {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11.5px;\r\n  padding: 2px 0;\r\n  cursor: pointer;\r\n  text-decoration: underline;\r\n  text-underline-offset: 2px;\r\n}\r\n\r\n.rl-linkbtn:hover {\r\n  color: var(--rl-accent);\r\n}\r\n\r\n.rl-linkbtn-danger:hover {\r\n  color: var(--rl-error);\r\n}\r\n\r\n.rl-iconbtn {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 13px;\r\n  line-height: 1;\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 6px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  flex: none;\r\n}\r\n\r\n.rl-iconbtn:hover {\r\n  background: var(--rl-surface2);\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-toolbtn {\r\n  appearance: none;\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11px;\r\n  line-height: 1.4;\r\n  padding: 3px 7px;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-toolbtn:hover:not(:disabled) {\r\n  background: var(--rl-surface2);\r\n  color: var(--rl-text);\r\n  border-color: var(--rl-border);\r\n}\r\n\r\n.rl-toolbtn:disabled {\r\n  opacity: 0.35;\r\n  cursor: default;\r\n}\r\n\r\n.rl-toolbtn-danger:hover:not(:disabled) {\r\n  color: var(--rl-error);\r\n  border-color: var(--rl-error);\r\n}\r\n\r\n.rl-toolbtn-bold {\r\n  font-family: Georgia, 'Times New Roman', serif;\r\n  font-weight: 800;\r\n  font-size: 12px;\r\n}\r\n\r\n.rl-addbtn {\r\n  appearance: none;\r\n  align-self: flex-start;\r\n  border: 1px dashed var(--rl-border-strong);\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11.5px;\r\n  padding: 5px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n}\r\n\r\n.rl-addbtn:hover {\r\n  color: var(--rl-text);\r\n  border-color: var(--rl-accent);\r\n}\r\n\r\n/* ---------- banners, toast, loading ---------- */\r\n\r\n.rl-banner {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  padding: 9px 12px;\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 9px;\r\n  font-size: 12.5px;\r\n  line-height: 1.55;\r\n  margin-bottom: 10px;\r\n  flex: none;\r\n  background: var(--rl-surface);\r\n}\r\n\r\n.rl-banner-error { border-color: var(--rl-error); }\r\n.rl-banner-warn { border-color: var(--rl-warn); }\r\n\r\n.rl-banner-close {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  padding: 2px 4px;\r\n}\r\n\r\n.rl-banner-close:hover { color: var(--rl-text); }\r\n\r\n.rl-toast {\r\n  position: fixed;\r\n  left: 50%;\r\n  bottom: 24px;\r\n  transform: translateX(-50%);\r\n  z-index: 1000;\r\n  max-width: min(90vw, 560px);\r\n  padding: 9px 16px;\r\n  border-radius: 999px;\r\n  background: var(--rl-brand-fill);\r\n  color: var(--rl-on-brand);\r\n  font-size: 12.5px;\r\n  text-align: center;\r\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);\r\n}\r\n\r\n.rl-loading {\r\n  padding: 36px 6px;\r\n  color: var(--rl-text2);\r\n  font-size: 13px;\r\n}\r\n\r\n.rl-loading h1 {\r\n  color: var(--rl-text);\r\n  font-size: 18px;\r\n  margin: 0 0 8px;\r\n}\r\n\r\n/* ---------- main workspace ---------- */\r\n\r\n.rl-main {\r\n  flex: 1;\r\n  min-height: 0;\r\n  display: flex;\r\n  width: 100%;\r\n}\r\n\r\n.rl-main > * {\r\n  flex: 1;\r\n  min-height: 0;\r\n  min-width: 0;\r\n}\r\n\r\n.rl-workspace {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);\r\n  gap: 18px;\r\n  width: 100%;\r\n  height: 100%;\r\n  min-height: 0;\r\n}\r\n\r\n.rl-pane {\r\n  min-width: 0;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.rl-editpane {\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-scroll {\r\n  flex: 1;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  padding: 1px 4px 24px 1px;\r\n}\r\n\r\n/* ---------- cards and fields ---------- */\r\n\r\n.rl-card {\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 12px;\r\n  padding: 15px 16px 13px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.rl-card-head {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.rl-card-title {\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  margin: 0;\r\n}\r\n\r\n.rl-card-hint {\r\n  font-size: 11px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-subtitle {\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-hint {\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-grid2 {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 10px 12px;\r\n}\r\n\r\n.rl-field {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 4px;\r\n  min-width: 0;\r\n}\r\n\r\n.rl-label {\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  color: var(--rl-text2);\r\n  letter-spacing: 0.01em;\r\n}\r\n\r\n.rl-input,\r\n.rl-textarea {\r\n  width: 100%;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--rl-text);\r\n  background: var(--rl-bg);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 7px;\r\n  padding: 7px 9px;\r\n  outline: none;\r\n}\r\n\r\n.rl-input:focus,\r\n.rl-textarea:focus {\r\n  border-color: var(--rl-accent);\r\n}\r\n\r\n.rl-textarea {\r\n  resize: vertical;\r\n  min-height: 46px;\r\n  line-height: 1.55;\r\n}\r\n\r\n.rl-extras {\r\n  margin-top: 12px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-extra-row {\r\n  display: grid;\r\n  grid-template-columns: minmax(90px, 150px) minmax(0, 1fr) 28px;\r\n  gap: 8px;\r\n  align-items: center;\r\n}\r\n\r\n/* ---------- section cards ---------- */\r\n\r\n.rl-sec {\r\n  padding: 9px 12px 12px;\r\n}\r\n\r\n.rl-sec-dragging {\r\n  opacity: 0.45;\r\n}\r\n\r\n.rl-sec-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.rl-sec-title-input {\r\n  flex: 1 1 110px;\r\n  min-width: 70px;\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--rl-text);\r\n  font: inherit;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  padding: 4px 6px;\r\n  border-radius: 6px;\r\n  outline: none;\r\n}\r\n\r\n.rl-sec-title-input:hover { border-color: var(--rl-border); }\r\n.rl-sec-title-input:focus { border-color: var(--rl-accent); background: var(--rl-bg); }\r\n\r\n.rl-drag {\r\n  cursor: grab;\r\n  color: var(--rl-text2);\r\n  font-size: 15px;\r\n  letter-spacing: -2px;\r\n  line-height: 1;\r\n  user-select: none;\r\n  padding: 3px 3px;\r\n  flex: none;\r\n}\r\n\r\n.rl-drag:active { cursor: grabbing; }\r\n\r\n.rl-chip {\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n  background: var(--rl-surface2);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 999px;\r\n  padding: 2px 8px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-mini-check {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 11px;\r\n  color: var(--rl-text2);\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-sec-body {\r\n  margin-top: 8px;\r\n}\r\n\r\n.rl-item {\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 9px;\r\n  padding: 9px 10px 8px;\r\n  margin-bottom: 10px;\r\n  background: var(--rl-bg);\r\n}\r\n\r\n.rl-item-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.rl-item-index {\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-item-tools {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n}\r\n\r\n.rl-bullets {\r\n  margin-top: 10px;\r\n  border-top: 1px dashed var(--rl-border);\r\n  padding-top: 8px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n}\r\n\r\n.rl-bullets-head {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.rl-hl-row {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n}\r\n\r\n.rl-hl-input {\r\n  min-height: 42px;\r\n  font-size: 12.5px;\r\n}\r\n\r\n.rl-hl-tools {\r\n  display: flex;\r\n  gap: 2px;\r\n  justify-content: flex-end;\r\n  align-items: center;\r\n}\r\n\r\n.rl-empty-line {\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n  padding: 3px 1px 5px;\r\n}\r\n\r\n.rl-addsection-grid {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-addsection-btn {\r\n  appearance: none;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-bg);\r\n  color: var(--rl-text);\r\n  font-size: 12px;\r\n  padding: 7px 11px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n}\r\n\r\n.rl-addsection-btn:hover {\r\n  border-color: var(--rl-accent);\r\n  color: var(--rl-accent);\r\n}\r\n\r\n.rl-editfoot {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n  margin: 8px 2px 0;\r\n}\r\n\r\n.rl-editfoot-buttons {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.rl-sep { color: var(--rl-text2); }\r\n\r\n.rl-storage-note {\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n/* ---------- inline banners ---------- */\r\n\r\n.rl-inline-banner {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-warn);\r\n  border-radius: 9px;\r\n  padding: 10px 12px;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.rl-inline-banner-actions {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-inline-note {\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface);\r\n  border-radius: 9px;\r\n  padding: 9px 12px;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--rl-text2);\r\n  margin-bottom: 10px;\r\n}\r\n\r\n/* ---------- preview ---------- */\r\n\r\n.rl-preview {\r\n  min-width: 0;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface);\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-preview-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  padding: 8px 12px;\r\n  border-bottom: 1px solid var(--rl-border);\r\n  flex: none;\r\n}\r\n\r\n.rl-preview-title {\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n}\r\n\r\n.rl-preview-meta {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  color: var(--rl-text2);\r\n  font-size: 11px;\r\n}\r\n\r\n.rl-preview-frame {\r\n  position: relative;\r\n  flex: 1;\r\n  min-height: 0;\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-pdf {\r\n  display: block;\r\n  width: 100%;\r\n  height: 100%;\r\n  border: 0;\r\n  background: #ffffff;\r\n}\r\n\r\n.rl-preview-empty {\r\n  height: 100%;\r\n  min-height: 220px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  padding: 28px;\r\n  text-align: center;\r\n}\r\n\r\n.rl-preview-empty-title {\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n\r\n.rl-preview-empty-text {\r\n  max-width: 420px;\r\n  font-size: 12px;\r\n  color: var(--rl-text2);\r\n  line-height: 1.6;\r\n}\r\n\r\n.rl-preview-error {\r\n  position: absolute;\r\n  inset: 0;\r\n  overflow: auto;\r\n  padding: 24px 26px;\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-preview-error-title {\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  color: var(--rl-error);\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.rl-preview-error-msg {\r\n  font-size: 12.5px;\r\n  color: var(--rl-text);\r\n  margin-bottom: 10px;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.rl-error-lines {\r\n  margin: 0 0 10px;\r\n  padding: 10px 12px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 8px;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-preview-error-hint {\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-preview-busy {\r\n  position: absolute;\r\n  top: 12px;\r\n  right: 12px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 5px 11px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-overlay);\r\n  color: var(--rl-text);\r\n  font-size: 11px;\r\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.rl-spinner {\r\n  display: inline-block;\r\n  width: 12px;\r\n  height: 12px;\r\n  border-radius: 50%;\r\n  border: 2px solid var(--rl-border-strong);\r\n  border-top-color: var(--rl-accent);\r\n  animation: rl-spin 0.8s linear infinite;\r\n}\r\n\r\n@keyframes rl-spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n/* ---------- gallery ---------- */\r\n\r\n.rl-gallery {\r\n  width: 100%;\r\n  height: 100%;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  padding: 1px 4px 28px 1px;\r\n}\r\n\r\n.rl-gallery-head {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.rl-gallery-title {\r\n  font-size: 19px;\r\n  font-weight: 650;\r\n  margin: 0 0 4px;\r\n  line-height: 1.35;\r\n}\r\n\r\n.rl-gallery-sub {\r\n  margin: 0;\r\n  max-width: 720px;\r\n  font-size: 12px;\r\n  line-height: 1.65;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-filter {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  margin-bottom: 14px;\r\n}\r\n\r\n.rl-filter-chip {\r\n  appearance: none;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text2);\r\n  border-radius: 999px;\r\n  padding: 4px 11px;\r\n  font-size: 11.5px;\r\n  line-height: 1.4;\r\n  cursor: pointer;\r\n}\r\n\r\n.rl-filter-chip:not(.rl-filter-chip-active):hover { color: var(--rl-text); }\r\n\r\n.rl-filter-chip-active {\r\n  background: var(--rl-brand-fill);\r\n  color: var(--rl-on-brand);\r\n  border-color: var(--rl-brand-fill);\r\n}\r\n\r\n.rl-gallery-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));\r\n  gap: 16px;\r\n  align-items: stretch;\r\n}\r\n\r\n.rl-tcard {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-tcard-active {\r\n  border-color: var(--rl-accent);\r\n  box-shadow: 0 0 0 1px var(--rl-accent);\r\n}\r\n\r\n.rl-tcard-preview {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 14px 16px 0;\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-tcard-preview img {\r\n  display: block;\r\n  width: 100%;\r\n  max-width: 250px;\r\n  aspect-ratio: 210 / 297;\r\n  object-fit: cover;\r\n  object-position: top center;\r\n  border-radius: 4px 4px 0 0;\r\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);\r\n  background: #ffffff;\r\n}\r\n\r\n.rl-tcard-body {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  flex: 1;\r\n  padding: 12px 14px 14px;\r\n}\r\n\r\n.rl-tcard-title-row {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-tcard-name {\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  margin: 0;\r\n}\r\n\r\n.rl-tcard-desc {\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  color: var(--rl-text2);\r\n  margin: 0;\r\n}\r\n\r\n.rl-badge {\r\n  font-size: 10.5px;\r\n  border-radius: 999px;\r\n  padding: 2px 8px;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface2);\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-badge-strong {\r\n  border-color: var(--rl-accent);\r\n  color: var(--rl-accent);\r\n}\r\n\r\n.rl-tags {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px;\r\n}\r\n\r\n.rl-tag {\r\n  font-size: 10px;\r\n  color: var(--rl-text2);\r\n  background: var(--rl-surface2);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 4px;\r\n  padding: 1px 6px;\r\n}\r\n\r\n.rl-tcard-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 4px;\r\n}\r\n\r\n.rl-tcard-version {\r\n  font-size: 10px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n/* ---------- source view ---------- */\r\n\r\n.rl-sourcepane {\r\n  overflow-y: auto;\r\n  padding: 1px 4px 20px 1px;\r\n}\r\n\r\n.rl-source-head {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.rl-source-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.rl-source-dirty { font-size: 11px; color: var(--rl-warn); }\r\n.rl-source-failed { font-size: 11px; color: var(--rl-error); }\r\n\r\n.rl-code {\r\n  width: 100%;\r\n  flex: 1;\r\n  height: 52vh;\r\n  min-height: 320px;\r\n  resize: vertical;\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 9px;\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text);\r\n  padding: 12px 14px;\r\n  font-family: ui-monospace, 'Cascadia Code', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  white-space: pre;\r\n  overflow: auto;\r\n  outline: none;\r\n  tab-size: 2;\r\n}\r\n\r\n.rl-code:focus { border-color: var(--rl-accent); }\r\n\r\n.rl-log {\r\n  margin-top: 10px;\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-log summary {\r\n  cursor: pointer;\r\n  user-select: none;\r\n  padding: 2px 0;\r\n}\r\n\r\n.rl-log pre {\r\n  margin: 6px 0 0;\r\n  padding: 10px 12px;\r\n  max-height: 280px;\r\n  overflow: auto;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 8px;\r\n  font-family: ui-monospace, Consolas, monospace;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--rl-text);\r\n}\r\n\r\n/* ---------- narrower windows ---------- */\r\n\r\n@media (max-width: 1080px) {\r\n  .rl-root {\r\n    overflow: auto;\r\n  }\r\n\r\n  .rl-workspace {\r\n    grid-template-columns: minmax(0, 1fr);\r\n    grid-auto-rows: auto;\r\n    overflow-y: auto;\r\n    height: auto;\r\n    flex: none;\r\n  }\r\n\r\n  .rl-editpane,\r\n  .rl-sourcepane {\r\n    overflow: visible;\r\n  }\r\n\r\n  .rl-scroll {\r\n    overflow: visible;\r\n    padding-bottom: 4px;\r\n  }\r\n\r\n  .rl-preview {\r\n    height: 70vh;\r\n    min-height: 380px;\r\n  }\r\n\r\n  .rl-gallery {\r\n    overflow: visible;\r\n    height: auto;\r\n  }\r\n}\r\n\r\n@media (max-width: 760px) {\r\n  .rl-root {\r\n    padding-left: 14px;\r\n    padding-right: 14px;\r\n  }\r\n\r\n  .rl-tabs {\r\n    order: 5;\r\n    width: 100%;\r\n    justify-content: space-between;\r\n  }\r\n\r\n  .rl-top-actions {\r\n    width: 100%;\r\n    justify-content: flex-start;\r\n    margin-left: 0;\r\n  }\r\n\r\n  .rl-grid2 {\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\r\n\r\n  .rl-grid2 > .rl-field {\r\n    grid-column: span 1 !important;\r\n  }\r\n}\r\n\r\n/* ---------- AI assistant ---------- */\r\n\r\n.rl-assist {\r\n  flex: 1;\r\n  min-height: 0;\r\n  width: 100%;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 0 0 10vh;\r\n}\r\n\r\n.rl-chatbox {\r\n  width: min(760px, 100%);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n  padding: 16px 16px 10px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border-strong);\r\n  border-radius: 16px;\r\n  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);\r\n}\r\n\r\n.rl-chatbox:focus-within {\r\n  border-color: var(--rl-text2);\r\n  box-shadow: 0 3px 18px rgba(0, 0, 0, 0.14);\r\n}\r\n\r\n.rl-root .rl-chatinput:focus,\r\n.rl-root .rl-chatinput:focus-visible {\r\n  outline: none;\r\n  border: 0;\r\n  box-shadow: none;\r\n}\r\n\r\n.rl-chatinput {\r\n  width: 100%;\r\n  min-height: 100px;\r\n  max-height: 50vh;\r\n  padding: 0;\r\n  border: 0;\r\n  outline: none;\r\n  resize: none;\r\n  background: transparent;\r\n  color: var(--rl-text);\r\n  font: inherit;\r\n  font-size: 14px;\r\n  line-height: 1.65;\r\n}\r\n\r\n.rl-chatfoot {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n}\r\n\r\n.rl-chaterror {\r\n  color: var(--rl-error);\r\n  font-size: 11.5px;\r\n  line-height: 1.4;\r\n}\r\n\r\n.rl-assist-wrap {\r\n  width: min(760px, 100%);\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.rl-assist-title {\r\n  margin: 0 0 6px;\r\n  font-size: 24px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.01em;\r\n  line-height: 1.3;\r\n}\r\n\r\n.rl-assist-sub {\r\n  margin: 0 0 10px;\r\n  font-size: 12.5px;\r\n  line-height: 1.65;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-assist-wrap .rl-chatbox {\r\n  width: 100%;\r\n}\r\n\r\n.rl-chatfoot > span {\r\n  font-size: 11px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-assist-head {\r\n  display: flex;\r\n  align-items: baseline;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n}\r\n\r\n.rl-chatlog {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 10px;\r\n  max-height: 42vh;\r\n  overflow-y: auto;\r\n  margin: 2px 0 12px;\r\n  padding: 2px 4px 2px 2px;\r\n}\r\n\r\n.rl-msg {\r\n  max-width: 88%;\r\n  padding: 9px 12px;\r\n  border-radius: 12px;\r\n  font-size: 13px;\r\n  line-height: 1.65;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.rl-msg-user {\r\n  align-self: flex-end;\r\n  border: 1px solid var(--rl-border);\r\n  border-bottom-right-radius: 4px;\r\n  background: var(--rl-surface2);\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-msg-assistant {\r\n  align-self: flex-start;\r\n  border: 1px solid var(--rl-border);\r\n  border-bottom-left-radius: 4px;\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-msg-thinking {\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-msg-meta {\r\n  display: block;\r\n  margin-top: 4px;\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n}\r\n";

// client/src/App.jsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var QUIET_COMPILE_MS = 1800;
function overviewNeedsCompile(o) {
  if (!o) return false;
  const lc = o.lastCompile;
  return !lc || lc.atRev !== o.rev;
}
function ResumeApp() {
  const [overview, setOverview] = (0, import_react7.useState)(null);
  const [draft, setDraft] = (0, import_react7.useState)(null);
  const [view, setView] = (0, import_react7.useState)("edit");
  const [loadError, setLoadError] = (0, import_react7.useState)("");
  const [saving, setSaving] = (0, import_react7.useState)("saved");
  const [compiling, setCompiling] = (0, import_react7.useState)(false);
  const [compileError, setCompileError] = (0, import_react7.useState)("");
  const [error, setError] = (0, import_react7.useState)("");
  const [notice, setNotice] = (0, import_react7.useState)("");
  const [conflict, setConflict] = (0, import_react7.useState)(null);
  const [source, setSource] = (0, import_react7.useState)("");
  const [sourceDirty, setSourceDirty] = (0, import_react7.useState)(false);
  const [sourceLoading, setSourceLoading] = (0, import_react7.useState)(false);
  const overviewRef = (0, import_react7.useRef)(null);
  const revRef = (0, import_react7.useRef)(0);
  const draftRef = (0, import_react7.useRef)(null);
  const dirtyRef = (0, import_react7.useRef)(false);
  const savingRef = (0, import_react7.useRef)(false);
  const blockedRef = (0, import_react7.useRef)(false);
  const saveTimerRef = (0, import_react7.useRef)(null);
  const compileBusyRef = (0, import_react7.useRef)(false);
  const lastEditAtRef = (0, import_react7.useRef)(0);
  const viewRef = (0, import_react7.useRef)("edit");
  const sourceRef = (0, import_react7.useRef)("");
  const sourceDirtyRef = (0, import_react7.useRef)(false);
  const sourceBaseRevRef = (0, import_react7.useRef)(0);
  const noticeTimerRef = (0, import_react7.useRef)(null);
  const chatBusyRef = (0, import_react7.useRef)(false);
  function showNotice(text) {
    setNotice(text);
    clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setNotice(""), 4e3);
  }
  function acceptOverview(o) {
    overviewRef.current = o;
    revRef.current = o.rev;
    draftRef.current = o.resume;
    dirtyRef.current = false;
    blockedRef.current = false;
    setOverview(o);
    setDraft(o.resume);
    setSaving("saved");
    setConflict(null);
  }
  async function flushSave() {
    if (savingRef.current || blockedRef.current) return;
    if (!dirtyRef.current || !draftRef.current) return;
    savingRef.current = true;
    setSaving("saving");
    const snapshot = draftRef.current;
    const baseRev = revRef.current;
    let shouldRetry = false;
    try {
      const res = await apiSend("PUT", "/resume", { resume: snapshot, expectedRev: baseRev });
      if (res.ok) {
        const o = res.overview;
        overviewRef.current = o;
        revRef.current = o.rev;
        setOverview(o);
        if (draftRef.current === snapshot) {
          dirtyRef.current = false;
          setSaving("saved");
        } else {
          shouldRetry = true;
          setSaving("dirty");
        }
        setConflict(null);
        setError("");
      } else if (res.conflict) {
        blockedRef.current = true;
        setConflict(res.overview);
        setSaving("dirty");
      } else {
        setError(res.error || "保存失败。");
        setSaving("error");
        shouldRetry = true;
      }
    } catch (e) {
      setError(`保存失败：${errorText(e)}`);
      setSaving("error");
      shouldRetry = true;
    } finally {
      savingRef.current = false;
      if (shouldRetry && dirtyRef.current && !blockedRef.current) {
        clearTimeout(saveTimerRef.current);
        saveTimerRef.current = setTimeout(() => {
          void flushSave();
        }, 1200);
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
    setSaving("dirty");
    clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      void flushSave();
    }, 650);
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
    setCompileError("");
    setCompiling(true);
    try {
      const res = await apiSend("POST", "/compile", {});
      if (!res || !res.overview) {
        setCompileError(res?.error || "编译请求失败。");
        return;
      }
      setCompileError("");
      if (res && res.overview) {
        const o = res.overview;
        overviewRef.current = o;
        if (o.rev !== revRef.current) {
          const sourceHasEdits = viewRef.current === "source" && sourceDirtyRef.current;
          if (savingRef.current) {
          } else if (!dirtyRef.current && !blockedRef.current && !sourceHasEdits) {
            acceptOverview(o);
            if (viewRef.current === "source" && !sourceDirtyRef.current) void loadSource();
          } else {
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
    setCompileError("");
    setError("");
    const ready = await ensureSaved();
    if (!ready) {
      setError("请先处理未保存的修改或版本冲突，再编译。");
      return;
    }
    void runCompile();
  }
  async function loadSource() {
    setSourceLoading(true);
    try {
      const res = await apiGet("/tex");
      if (res.ok) {
        sourceRef.current = res.tex;
        setSource(res.tex);
        sourceBaseRevRef.current = res.rev;
        sourceDirtyRef.current = false;
        setSourceDirty(false);
      } else {
        setError(res.error || "读取 LaTeX 源码失败。");
      }
    } catch (e) {
      setError(`读取 LaTeX 源码失败：${errorText(e)}`);
    } finally {
      setSourceLoading(false);
    }
  }
  async function navigate(next) {
    if (next === viewRef.current) {
      if (next === "source" && !sourceDirtyRef.current) void loadSource();
      return;
    }
    if (viewRef.current === "source" && sourceDirtyRef.current && next !== "source") {
      if (!window.confirm("LaTeX 源码还有未保存的修改，离开会丢失。确定离开吗？")) return;
      sourceDirtyRef.current = false;
      setSourceDirty(false);
    }
    if (next === "source") {
      sourceRef.current = "";
      setSource("");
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
    if (sourceDirtyRef.current && !window.confirm("重新载入会丢弃你尚未保存的源码修改，继续吗？")) return;
    await loadSource();
  }
  async function saveSource() {
    if (savingRef.current) {
      showNotice("正在保存，请稍候再试。");
      return;
    }
    if (!sourceRef.current.trim()) {
      setError("LaTeX 源码不能为空。");
      return;
    }
    const ready = await ensureSaved();
    if (!ready) {
      setError("请先处理未保存的修改或版本冲突，再保存源码。");
      return;
    }
    if (sourceBaseRevRef.current !== revRef.current) {
      setConflict(overviewRef.current);
      showNotice("源码载入后简历已更新，请先重新载入源码。");
      return;
    }
    savingRef.current = true;
    setSaving("saving");
    try {
      const res = await apiSend("POST", "/tex", { tex: sourceRef.current, expectedRev: sourceBaseRevRef.current });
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
        setSaving("saved");
        setCompileError("");
        sourceDirtyRef.current = false;
        setSourceDirty(false);
        showNotice("源码已保存");
      } else if (res.conflict) {
        blockedRef.current = true;
        setConflict(res.overview);
        setSaving("dirty");
      } else {
        setError(res.error || "保存 LaTeX 源码失败。");
        setSaving("error");
      }
    } catch (e) {
      setError(`保存 LaTeX 源码失败：${errorText(e)}`);
      setSaving("error");
    } finally {
      savingRef.current = false;
    }
  }
  async function resetSource() {
    if (!window.confirm("恢复为模板根据表单生成的源码？当前手改的独立源码会归档到本机，表单内容和 PDF 将按模板重新生成。")) return;
    const ready = await ensureSaved();
    if (!ready) {
      setError("请先处理未保存的修改或版本冲突。");
      return;
    }
    try {
      const res = await apiSend("POST", "/tex/reset", {});
      if (res.ok) {
        acceptOverview(res.overview);
        await loadSource();
        showNotice("已恢复模板源码");
      } else {
        setError(res.error || "恢复模板源码失败。");
      }
    } catch (e) {
      setError(`恢复模板源码失败：${errorText(e)}`);
    }
  }
  async function useTemplate(id) {
    const cur = overviewRef.current;
    if (!cur) return;
    if (id === cur.activeTemplateId && cur.sourceMode !== "forked") {
      navigate("edit");
      return;
    }
    if (cur.sourceMode === "forked" && !window.confirm("切换模板会归档当前手改的独立 LaTeX 源码，并恢复为模板根据表单生成。继续吗？")) return;
    const ready = await ensureSaved();
    if (!ready) {
      setError("请先处理未保存的修改或版本冲突，再切换模板。");
      return;
    }
    try {
      const res = await apiSend("POST", "/template", { templateId: id, expectedRev: revRef.current });
      if (res.ok) {
        acceptOverview(res.overview);
        navigate("edit");
        showNotice("已切换模板");
      } else if (res.conflict) {
        blockedRef.current = true;
        setConflict(res.overview);
      } else {
        setError(res.error || "切换模板失败。");
      }
    } catch (e) {
      setError(`切换模板失败：${errorText(e)}`);
    }
  }
  async function resetResume(kind) {
    const msg = kind === "blank" ? "会清空当前简历内容（手改的源码也会归档），不可撤销。继续吗？" : "会用内置示例内容替换当前简历和手改源码，不可撤销。继续吗？";
    if (!window.confirm(msg)) return;
    const ready = await ensureSaved();
    if (!ready) {
      setError("请先处理未保存的修改或版本冲突。");
      return;
    }
    try {
      const res = await apiSend("POST", "/reset", { kind });
      if (res.ok) {
        acceptOverview(res.overview);
        navigate("edit");
        showNotice(kind === "blank" ? "已清空" : "已载入示例");
      } else {
        setError(res.error || "重置简历失败。");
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
    showNotice("已载入最新");
    if (viewRef.current === "source") void loadSource();
  }
  async function downloadTex() {
    let tex = viewRef.current === "source" ? sourceRef.current : null;
    if (tex === null) {
      try {
        const res = await apiGet("/tex");
        if (res.ok) tex = res.tex;
        else throw new Error(res.error || "读取源码失败");
      } catch (e) {
        setError(`导出源码失败：${errorText(e)}`);
        return;
      }
    }
    const blob = new Blob([tex], { type: "text/x-tex;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${overviewRef.current?.fileStem || "我的-简历"}.tex`;
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  async function sendChat(message, history) {
    const ready = await ensureSaved();
    if (!ready) return { ok: false, error: "请先处理未保存的修改或版本冲突。" };
    chatBusyRef.current = true;
    try {
      const res = await apiSend("POST", "/chat", { message, history });
      if (res && res.ok && res.overview) {
        acceptOverview(res.overview);
        if (viewRef.current === "source") void loadSource();
      }
      return res && typeof res === "object" ? res : { ok: false, error: "AI 请求失败。" };
    } catch (e) {
      return { ok: false, error: errorText(e) };
    } finally {
      chatBusyRef.current = false;
    }
  }
  (0, import_react7.useEffect)(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await apiGet("/overview");
        if (cancelled) return;
        if (!res.ok) throw new Error(res.error || "加载失败");
        const o = res.overview;
        overviewRef.current = o;
        revRef.current = o.rev;
        draftRef.current = o.resume;
        setOverview(o);
        setDraft(o.resume);
        setSaving("saved");
      } catch (e) {
        if (!cancelled) setLoadError(errorText(e));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);
  (0, import_react7.useEffect)(() => {
    let stopped = false;
    const tick = async () => {
      if (document.visibilityState === "hidden") return;
      if (chatBusyRef.current || isChatSending()) return;
      try {
        const res = await apiGet("/overview");
        if (stopped || !res.ok) return;
        const o = res.overview;
        overviewRef.current = o;
        if (o.rev !== revRef.current) {
          if (savingRef.current) {
            return;
          }
          const sourceHasEdits = viewRef.current === "source" && sourceDirtyRef.current;
          if (!dirtyRef.current && !savingRef.current && !blockedRef.current && !sourceHasEdits) {
            acceptOverview(o);
            if (viewRef.current === "source") void loadSource();
          } else {
            blockedRef.current = true;
            setOverview(o);
            setConflict(o);
          }
        } else {
          setOverview(o);
        }
      } catch {
      }
    };
    const timer = setInterval(tick, 1500);
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        if (dirtyRef.current && !savingRef.current && !blockedRef.current) {
          clearTimeout(saveTimerRef.current);
          void flushSave();
        }
      } else {
        void tick();
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("focus", onVisibility);
    return () => {
      stopped = true;
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("focus", onVisibility);
    };
  }, []);
  (0, import_react7.useEffect)(() => {
    if (!overview) return void 0;
    if (!overviewNeedsCompile(overview)) return void 0;
    const sinceEdit = Date.now() - lastEditAtRef.current;
    const delay = Math.max(300, QUIET_COMPILE_MS - sinceEdit);
    const timer = setTimeout(() => {
      if (dirtyRef.current || savingRef.current || compileBusyRef.current || blockedRef.current || chatBusyRef.current || isChatSending()) return;
      void runCompile();
    }, delay);
    return () => clearTimeout(timer);
  }, [overview?.rev, overview?.lastCompile?.atRev, overview?.sourceMode]);
  (0, import_react7.useEffect)(() => {
    const beforeUnload = (event) => {
      if (dirtyRef.current || sourceDirtyRef.current) {
        event.preventDefault();
        event.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", beforeUnload);
    return () => {
      window.removeEventListener("beforeunload", beforeUnload);
      clearTimeout(saveTimerRef.current);
      clearTimeout(noticeTimerRef.current);
      if (dirtyRef.current && !savingRef.current && !blockedRef.current) void flushSave();
    };
  }, []);
  if (loadError) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-root", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("style", { children: styles_default }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-loading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { children: "无法打开简墨" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: loadError })
      ] })
    ] });
  }
  if (!overview || !draft) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-root", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("style", { children: styles_default }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "rl-loading", children: "正在加载简墨…" })
    ] });
  }
  const activeTemplate = overview.templates.find((t) => t.id === overview.activeTemplateId);
  const lc = overview.lastCompile;
  const needsCompile = overviewNeedsCompile(overview);
  const compileBlocked = Boolean(compileError) && needsCompile;
  const hasGoodPdf = !!lc && lc.ok === true;
  const previewNeedsCompile = !hasGoodPdf && needsCompile && !compileBlocked;
  const pdfSrc = lc && lc.ok ? apiPath(`/pdf?v=${encodeURIComponent(String(lc.pdfRev ?? ""))}`) : null;
  const pdfDownload = lc && lc.ok ? apiPath(`/pdf?download=1&v=${encodeURIComponent(String(lc.pdfRev ?? ""))}`) : null;
  let compileLabel = "";
  if (compileBlocked) compileLabel = "编译请求失败";
  else if (compiling) compileLabel = "编译中…";
  else if (needsCompile) compileLabel = saving === "dirty" || saving === "saving" ? "输入中" : "等待编译";
  else if (!lc) compileLabel = "未编译";
  else if (lc.ok) compileLabel = `已编译 · ${lc.pages == null ? "–" : lc.pages} 页`;
  else compileLabel = "编译失败";
  let saveLabel = "已保存";
  if (saving === "saving") saveLabel = "保存中…";
  else if (saving === "dirty") saveLabel = "未保存";
  else if (saving === "error") saveLabel = "保存失败";
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("style", { children: styles_default }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { className: "rl-topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rl-brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ResumeMark, { size: 22 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-brand-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-title", children: [
            "简墨",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rl-title-tail", children: "LaTeX 简历" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-subtitle", children: [
            activeTemplate ? activeTemplate.name : overview.activeTemplateId,
            overview.sourceMode === "forked" ? " · 独立源码" : ""
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("nav", { className: "rl-tabs", role: "tablist", "aria-label": "简历工作台视图", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": view === "edit",
            className: view === "edit" ? "rl-tab rl-tab-active" : "rl-tab",
            onClick: () => navigate("edit"),
            children: "编辑简历"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": view === "ai",
            className: view === "ai" ? "rl-tab rl-tab-active" : "rl-tab",
            onClick: () => navigate("ai"),
            children: "DSH 执笔"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": view === "gallery",
            className: view === "gallery" ? "rl-tab rl-tab-active" : "rl-tab",
            onClick: () => navigate("gallery"),
            children: "模板库"
          }
        ),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            role: "tab",
            "aria-selected": view === "source",
            className: view === "source" ? "rl-tab rl-tab-active" : "rl-tab",
            onClick: () => navigate("source"),
            children: "LaTeX 源码"
          }
        )
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-top-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-status", title: "简历数据的保存状态", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: saving === "error" ? "rl-dot rl-dot-error" : "rl-dot" }),
          saveLabel
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-status", title: "XeLaTeX 的编译状态", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: compileBlocked || lc && lc.ok === false && !needsCompile ? "rl-dot rl-dot-error" : compiling || needsCompile ? "rl-dot rl-dot-busy" : "rl-dot rl-dot-ok" }),
          compileLabel
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "button",
          {
            type: "button",
            className: "rl-btn",
            disabled: compiling,
            title: "用当前内容重新编译 PDF（安装好 XeLaTeX 后也点这里）",
            onClick: () => {
              void manualCompile();
            },
            children: "重新编译"
          }
        ),
        pdfDownload ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
          "a",
          {
            className: "rl-btn rl-btn-primary",
            href: pdfDownload,
            download: true,
            title: needsCompile ? "预览稍后更新：导出的是上一版 PDF" : "导出当前 PDF",
            children: "导出 PDF"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn rl-btn-primary", disabled: true, children: "导出 PDF" })
      ] })
    ] }),
    overview.engine && overview.engine.available === false ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-warn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "未找到 XeLaTeX" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn", onClick: () => {
        void manualCompile();
      }, children: "重试" })
    ] }) : null,
    compileBlocked ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        "编译失败：",
        compileError
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn", onClick: () => {
        void manualCompile();
      }, children: "重试" })
    ] }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: error }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-banner-close", onClick: () => setError(""), children: "关闭" })
    ] }) : null,
    conflict ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-warn", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "内容已在别处更新。载入最新版本会丢弃这里未保存的修改。" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn", onClick: loadLatest, children: "载入最新" })
    ] }) : null,
    notice ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "rl-toast", role: "status", children: notice }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("main", { className: "rl-main", children: [
      view === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        EditView,
        {
          draft,
          overview,
          changeDraft,
          pdfSrc,
          compiling,
          needsCompile: previewNeedsCompile,
          onGoSource: () => navigate("source"),
          onResetSource: resetSource,
          onLoadSample: () => resetResume("sample"),
          onClear: () => resetResume("blank")
        }
      ) : null,
      view === "gallery" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        Gallery,
        {
          templates: overview.templates,
          activeTemplateId: overview.activeTemplateId,
          forked: overview.sourceMode === "forked",
          onUse: useTemplate,
          onBack: () => navigate("edit")
        }
      ) : null,
      view === "ai" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(AssistantView, { onSend: sendChat }) : null,
      view === "source" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        SourceView,
        {
          overview,
          source,
          sourceDirty,
          sourceLoading,
          compiling,
          needsCompile: previewNeedsCompile,
          pdfSrc,
          onChangeSource: changeSource,
          onSave: saveSource,
          onReload: reloadSource,
          onReset: resetSource,
          onDownload: downloadTex
        }
      ) : null
    ] })
  ] });
}

// client/src/index.jsx
var import_jsx_runtime8 = require("react/jsx-runtime");
var PANEL_ID = "dsh-resume-latex";
function SidebarIcon({ size = 18, active = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(
    "span",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: active ? 1 : 0.84
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ResumeMark, { size })
    }
  );
}
var name = "dsh-resume-latex-client";
var inject = ["slots"];
function apply(ctx) {
  function MainPanel() {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ResumeApp, {});
  }
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID
  }, MainPanel));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 2,
    label: () => "简墨"
  }, SidebarIcon));
}

    return module.exports;
  }
});
