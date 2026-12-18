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
  const meta = last && last.ok ? `${last.pages == null ? "–" : last.pages} 页 · ${(last.elapsedMs / 1e3).toFixed(1)} s` : "";
  return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { className: "rl-preview", "aria-label": "PDF 预览", children: [
    /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-title", children: "PDF 预览" }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-meta", children: [
        meta && !needsCompile ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: meta }) : null,
        pdfSrc ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", { className: "rl-link", href: pdfSrc, target: "_blank", rel: "noreferrer", children: "在新标签页打开" }) : null
      ] })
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
      !pdfSrc && !failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-empty", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-empty-title", children: "还没有 PDF" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-empty-text", children: overview?.engine?.available === false ? "没有找到本机 XeLaTeX。请先安装 TeX Live / MiKTeX / TinyTeX，然后重新打开这个面板。" : "填写左侧内容后会自动编译，生成的 PDF 会显示在这里。" })
      ] }) : null,
      failed ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "rl-preview-error", role: "alert", children: [
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-error-title", children: "编译失败" }),
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-error-msg", children: last.error || "XeLaTeX 返回了错误。" }),
        Array.isArray(last.errorLines) && last.errorLines.length > 0 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("pre", { className: "rl-error-lines", children: last.errorLines.join("\n") }) : null,
        /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "rl-preview-error-hint", children: "可以切到「LaTeX 源码」查看完整日志，或修改内容后自动重新编译。" })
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
  { key: "headline", label: "求职意向 / 一句话定位", placeholder: "前端开发工程师", span: 1 },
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
function Field({ label, value, onChange, placeholder = "", span = 1, multiline = false, rows = 3 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("label", { className: "rl-field", style: span > 1 ? { gridColumn: "span 2" } : void 0, children: [
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-label", children: label }),
    multiline ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "textarea",
      {
        className: "rl-textarea",
        rows,
        value: value ?? "",
        placeholder,
        onChange: (e) => onChange(e.target.value)
      }
    ) : /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      "input",
      {
        className: "rl-input",
        type: "text",
        value: value ?? "",
        placeholder,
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
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-card-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "rl-card-title", children: "基本信息" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-card-hint", children: "固定在页首，显示在每一份 PDF 里" })
    ] }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-grid2", children: BASIC_FIELDS.map((f) => /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
      Field,
      {
        label: f.label,
        value: basics[f.key],
        placeholder: f.placeholder,
        span: f.span,
        onChange: (v) => setBasic(f.key, v)
      },
      f.key
    )) }),
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-extras", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-subtitle", children: "其他信息（可选，如政治面貌、到岗时间、籍贯）" }),
      extras.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-extra-row", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)(
          "input",
          {
            className: "rl-input",
            "aria-label": "其他信息的标签",
            placeholder: "标签",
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
            placeholder: "内容",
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
          children: "＋ 添加其他信息"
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
        placeholder: "用动词开头写清做了什么、结果如何",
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
        placeholder: f.placeholder,
        span: f.span,
        onChange: (v) => patch(f.key, v)
      },
      f.key
    )) }),
    BULLET_TYPES.has(section.type) ? /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-bullets", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-bullets-head", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-subtitle", children: "要点" }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-hint", children: "支持 **加粗** 与 [文字](https://…) 链接" })
      ] }),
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
      highlights.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-empty-line", children: "还没有要点，点下面按钮添加。" }) : null,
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
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-chip", children: def.label }),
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
            label: "简介正文（支持 **加粗** 与 [文字](url) 链接）",
            value: section.text,
            onChange: (v) => patchSection((s) => {
              s.text = v;
            }),
            placeholder: "2–4 行，说明你的定位和最强证据",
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
          (section.items || []).length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("div", { className: "rl-empty-line", children: "这个模块还没有条目，点下面按钮添加。" }) : null,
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
    /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-card-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("h2", { className: "rl-card-title", children: "＋ 添加模块" }),
      /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-card-hint", children: "加在简历的最后，可在上面拖动或上下移动" })
    ] }),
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
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("strong", { children: "当前使用的是独立 LaTeX 源码版本。" }),
          "表单里的修改会保存，但不会改变这份源码生成的 PDF。"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-inline-banner-actions", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-btn", onClick: onGoSource, children: "去改源码" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-btn", onClick: onResetSource, children: "恢复模板生成" })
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
      /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-editfoot", children: [
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-editfoot-buttons", children: [
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-linkbtn", onClick: onLoadSample, children: "载入示例内容" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("span", { className: "rl-sep", children: "·" }),
          /* @__PURE__ */ (0, import_jsx_runtime2.jsx)("button", { type: "button", className: "rl-linkbtn rl-linkbtn-danger", onClick: onClear, children: "清空为空白简历" })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime2.jsxs)("div", { className: "rl-storage-note", title: overview.dataDir, children: [
          "内容保存在本机：",
          overview.dataDir
        ] })
      ] })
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
function Gallery({ templates, activeTemplateId, forked, onUse, onBack }) {
  const [tag, setTag] = import_react3.default.useState("全部");
  const allTags = import_react3.default.useMemo(() => {
    const seen = /* @__PURE__ */ new Set(["全部"]);
    for (const t of templates) for (const x of t.tags || []) seen.add(x);
    return [...seen];
  }, [templates]);
  const shown = tag === "全部" ? templates : templates.filter((t) => (t.tags || []).includes(tag));
  return /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rl-gallery", children: [
    /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rl-gallery-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("h1", { className: "rl-gallery-title", children: "模板库" }),
        /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "rl-gallery-sub", children: "模板只决定排版，内容保存在你的简历数据里，切换模板不会丢内容。 先点选一个喜欢的版式，再回到编辑页写内容。" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("button", { type: "button", className: "rl-btn", onClick: onBack, children: "返回编辑" })
    ] }),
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
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("p", { className: "rl-tcard-desc", children: t.description }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-tags", children: (t.tags || []).map((x) => /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("span", { className: "rl-tag", children: x }, x)) }),
          /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("div", { className: "rl-tcard-footer", children: [
            /* @__PURE__ */ (0, import_jsx_runtime3.jsx)(
              "button",
              {
                type: "button",
                className: active && !forked ? "rl-btn rl-btn-disabled" : "rl-btn rl-btn-primary",
                disabled: active && !forked,
                onClick: () => onUse(t.id),
                children: active ? forked ? "重新使用模板" : "正在使用" : "使用此模板"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime3.jsxs)("span", { className: "rl-tcard-version", children: [
              "v",
              t.version || "1.0.0"
            ] })
          ] })
        ] })
      ] }, t.id);
    }) }),
    shown.length === 0 ? /* @__PURE__ */ (0, import_jsx_runtime3.jsx)("div", { className: "rl-empty-line", children: "这个标签下暂时没有模板。" }) : null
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
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("h1", { className: "rl-gallery-title", children: "LaTeX 源码" }),
          /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("p", { className: "rl-gallery-sub", children: [
            "这是当前用来编译的完整 ",
            /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("code", { children: "main.tex" }),
            "。会 LaTeX 的话可以直接改，保存后作为独立版本编译。"
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: forked ? "rl-badge rl-badge-strong" : "rl-badge", children: forked ? "独立源码版本" : "由模板生成" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: forked ? "rl-inline-banner" : "rl-inline-note", children: forked ? /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)(import_jsx_runtime4.Fragment, { children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
          /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: "独立源码版本：" }),
          "这份源码是你手改保存的，表单修改不会再影响它。 想回到表单排版，可以恢复模板生成的源码（当前源码会归档到本机）。"
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("div", { className: "rl-inline-banner-actions", children: /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("button", { type: "button", className: "rl-btn", onClick: onReset, children: "恢复模板生成源码" }) })
      ] }) : /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("div", { children: [
        "这是根据当前模板和表单内容实时生成的源码。直接编辑并点「保存并编译」后，会另存为",
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("strong", { children: " 独立版本" }),
        "，之后表单修改不再影响 PDF。"
      ] }) }),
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
        failed && !compiling ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "rl-source-failed", children: "上次编译失败，请查看下方日志。" }) : null,
        sourceDirty ? /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("span", { className: "rl-source-dirty", children: "有未保存的源码修改" }) : null
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsx)(
        "textarea",
        {
          className: "rl-code",
          "aria-label": "LaTeX 源码编辑器",
          spellCheck: false,
          wrap: "off",
          value: source,
          placeholder: sourceLoading ? "正在读取源码…" : "",
          onChange: (e) => onChangeSource(e.target.value)
        }
      ),
      /* @__PURE__ */ (0, import_jsx_runtime4.jsxs)("details", { className: "rl-log", open: !!failed, children: [
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("summary", { children: "编译日志（XeLaTeX）" }),
        /* @__PURE__ */ (0, import_jsx_runtime4.jsx)("pre", { children: overview.lastCompile?.log || "还没有编译日志。保存并编译后会显示在这里。" })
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
var import_jsx_runtime5 = require("react/jsx-runtime");
var RECIPES = [
  {
    id: "from-zero",
    title: "从零帮我写一份简历",
    desc: "一次只问一个问题，用你的真实经历写第一版",
    prompt: "我想让你帮我写一份简历。请先调用 resume_latex_get 读取当前简历、rev 和「我的素材」（profile）；然后一次只问我一个最关键的问题，帮我收集目标岗位、教育背景、实习/工作经历、项目、技能与成果。信息足够后按 STAR 写法整理，调用 resume_latex_set 写回并编译。不要编造；缺少的数字请先问我。"
  },
  {
    id: "star",
    title: "把经历改成 STAR 写法",
    desc: "强化动作、方法和量化结果",
    prompt: "请调用 resume_latex_get 读取我的简历和「我的素材」，找出工作/实习经历中最值得改写的要点，把其中 1–3 条改成 STAR 写法，用 **加粗** 标出关键动作与结果，再调用 resume_latex_set 写回并编译。不要编造数字、职责或技术栈；缺数字就问我。"
  },
  {
    id: "jd",
    title: "按岗位 JD 优化简历",
    desc: "按目标岗位调整模块顺序与措辞",
    prompt: "我想按一个岗位 JD 优化简历。请先问我 JD 内容（或让我粘贴），再调用 resume_latex_get 读取当前简历和「我的素材」，根据岗位相关性和我的真实经历调整模块顺序与措辞，用 resume_latex_set 写回并编译。没有依据的内容不要加。"
  },
  {
    id: "polish",
    title: "精简润色 · 去掉空泛表达",
    desc: "改得更具体、更像成果，同时保留事实",
    prompt: "请调用 resume_latex_get 读取我的简历，做一次精简润色：删掉空泛重复的表达，把职责描述改得更具体、更像成果；不要改变事实和数字。用 resume_latex_set 写回并编译，然后用两三句话告诉我你改了什么、哪些地方还需要我补充。"
  },
  {
    id: "remember",
    title: "把刚才聊到的经历记进「我的素材」",
    desc: "把对话里的真实经历变成 DSH 下次也能读到的记忆",
    prompt: "请把我们这次对话里我告诉过你的真实经历、技能、求职意向与成果，整理成简洁要点，调用 resume_latex_set_profile（mode: append）追加写入「我的素材」；不要写入密码、证件号等敏感信息，也不要编造。写完后告诉我记下了哪些。"
  },
  {
    id: "template",
    title: "帮我选一个合适的模板",
    desc: "根据岗位与经历推荐版式并切换",
    prompt: "请先调用 resume_latex_get 看我的简历与目标岗位（不清楚就先问我），再调用 resume_latex_list_templates 看可用模板，从版式特点出发推荐一个最合适的模板，并用 resume_latex_set_template 切换并重新编译。说明推荐理由。"
  }
];
function withToolReminder(request) {
  return [
    "【来自墨简 · LaTeX 简历工作台】",
    "请使用 resume_latex_* 工具读取并修改我的本机简历：先调用 resume_latex_get 读取当前简历、rev 和「我的素材」(profile)，再按需使用其他工具。resume_latex_set 写回完整修订后的简历时必须带 expectedRev，并保留其他未改内容。不要编造我未提供的经历、数字、证书或时间；缺少关键信息先问我。",
    "",
    "我的请求：",
    request
  ].join("\n");
}
function AssistantView({ overview, onAsk, onProfileSaved, onGoEdit }) {
  const [text, setText] = (0, import_react5.useState)(overview.profile || "");
  const [dirty, setDirty] = (0, import_react5.useState)(false);
  const [saving, setSaving] = (0, import_react5.useState)(false);
  const [status, setStatus] = (0, import_react5.useState)("");
  const [error, setError] = (0, import_react5.useState)("");
  const [custom, setCustom] = (0, import_react5.useState)("");
  const latestRef = (0, import_react5.useRef)(overview.profile || "");
  const dirtyRef = (0, import_react5.useRef)(false);
  const savingRef = (0, import_react5.useRef)(false);
  const timerRef = (0, import_react5.useRef)(null);
  const profileProp = overview.profile || "";
  (0, import_react5.useEffect)(() => {
    if (!dirtyRef.current) {
      latestRef.current = profileProp;
      setText(profileProp);
    }
  }, [profileProp]);
  (0, import_react5.useEffect)(() => () => {
    clearTimeout(timerRef.current);
    if (dirtyRef.current) {
      void apiSend("PUT", "/profile", { text: latestRef.current }).then((res) => {
        if (res && res.ok) onProfileSaved?.(res.overview);
      }).catch(() => {
      });
    }
  }, []);
  async function persistProfile() {
    if (savingRef.current) return true;
    const value = latestRef.current;
    savingRef.current = true;
    setSaving(true);
    setError("");
    try {
      const res = await apiSend("PUT", "/profile", { text: value });
      if (!res.ok) throw new Error(res.error || "保存失败");
      if (res.overview) onProfileSaved?.(res.overview);
      if (latestRef.current === value) {
        dirtyRef.current = false;
        setDirty(false);
        setStatus("素材已保存");
      }
      return true;
    } catch (e) {
      setError(`素材保存失败：${errorText(e)}`);
      return false;
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }
  function changeProfile(value) {
    latestRef.current = value;
    setText(value);
    dirtyRef.current = true;
    setDirty(true);
    setStatus("有未保存的修改");
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      void persistProfile();
    }, 700);
  }
  async function sendRequest(request) {
    const req = String(request || "").trim();
    if (req === "") {
      setError("先写一句想让 DSH 做什么。");
      return;
    }
    setError("");
    if (dirtyRef.current) {
      clearTimeout(timerRef.current);
      const saved = await persistProfile();
      if (!saved) return;
    }
    try {
      const ok = onAsk(withToolReminder(req));
      if (ok === false) return;
      setStatus("已把请求写进 DSH 对话的输入框，按 Enter 发送。");
    } catch (e) {
      setError(`打开 DSH 对话失败：${errorText(e)}`);
    }
  }
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-gallery rl-assistant", children: [
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-gallery-head", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h1", { className: "rl-gallery-title", children: "AI 助手" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "rl-gallery-sub", children: "你告诉 DSH 要做什么，它会读取并修改左边那份简历，改完面板会自动刷新、自动重排 PDF。 每次点击都会打开一个新的 DSH 对话，并把请求预填在输入框里——按 Enter 发送即可。" })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("button", { type: "button", className: "rl-btn", onClick: onGoEdit, children: "返回编辑" })
    ] }),
    error ? /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "rl-inline-banner", role: "alert", children: error }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-assist-grid", children: [
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-assist-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "rl-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-card-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "rl-card-title", children: "常用请求" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-card-hint", children: "点一下 → 去 DSH 对话里按 Enter 发送" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("div", { className: "rl-recipe-grid", children: RECIPES.map((r) => /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
            "button",
            {
              type: "button",
              className: "rl-recipe",
              onClick: () => {
                void sendRequest(r.prompt);
              },
              children: [
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-recipe-title", children: r.title }),
                /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-recipe-desc", children: r.desc })
              ]
            },
            r.id
          )) })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "rl-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-card-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "rl-card-title", children: "或者直接告诉 DSH" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-card-hint", children: "也可以用输入框和 DSH 多轮对话" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "textarea",
            {
              className: "rl-textarea rl-ask-input",
              rows: 3,
              value: custom,
              placeholder: "例如：把第二段实习的职责改得更有成果感，保留所有数字；或者：我下周面试产品岗，帮我突出项目里的用户增长结果。",
              onChange: (e) => setCustom(e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-ask-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "rl-btn rl-btn-primary",
                onClick: () => {
                  void sendRequest(custom);
                },
                children: "发给 DSH"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-hint", children: "会打开新对话并预填请求；发送前你可以再改。" })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-assist-col", children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "rl-card", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-card-head", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "rl-card-title", children: "我的素材" }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-card-hint", children: "给 DSH 的长期求职记忆（只保存在本机）" })
          ] }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("p", { className: "rl-assist-note", children: "DSH 不会自动读取你在别处说过的个人信息。这里的内容是你明确授权给它、每次写或改简历时都会一起读到的素材： 真实经历、技能、成果、求职偏好、面试反馈……都可以写。你也可以直接对 DSH 说 「记住：……」，让它调用 resume_latex_set_profile 帮你记下来。" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
            "textarea",
            {
              className: "rl-textarea rl-profile",
              rows: 10,
              value: text,
              placeholder: "例如：\n- 求职方向：产品经理 / 数据产品\n- 教育：……\n- 实习：公司、岗位、做了什么、结果数字\n- 项目：……\n- 技能 / 证书：……\n- 不想再投的行业：……",
              onChange: (e) => changeProfile(e.target.value)
            }
          ),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("div", { className: "rl-ask-row", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)(
              "button",
              {
                type: "button",
                className: "rl-btn",
                disabled: saving,
                onClick: () => {
                  clearTimeout(timerRef.current);
                  void persistProfile();
                },
                children: saving ? "保存中…" : "保存素材"
              }
            ),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("span", { className: "rl-hint", children: dirty ? "有未保存的修改" : status || "已保存" })
          ] })
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("section", { className: "rl-card rl-assist-howto", children: [
          /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("h2", { className: "rl-card-title", children: "它是怎么工作的" }),
          /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("ul", { className: "rl-assist-list", children: [
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "同一份数据" }),
              "：DSH 用 ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: "resume_latex_get" }),
              " 读、用 ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: "resume_latex_set" }),
              " 写；改的就是你旁边表单/模板用的那份简历。"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "不会乱改" }),
              "：写入会带版本号校验；它写的时候你这里若有没保存的修改，会弹冲突提示，而不是互相覆盖。"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "「我的素材」是记忆" }),
              "：每次 ",
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("code", { children: "resume_latex_get" }),
              " 都会把它返回给 DSH；它也可以把对话里的真实经历追加进去。DSH 本身不会读取你其他会话的隐私内容。"
            ] }),
            /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)("li", { children: [
              /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("strong", { children: "写之前先读" }),
              "：所有提示词都要求它先读简历和素材、不编造经历与数字；缺信息会来问你的。"
            ] })
          ] })
        ] })
      ] })
    ] })
  ] });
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
var styles_default = ".rl-root {\r\n  --rl-bg: var(--dsw-alias-bg-base, #f6f6f4);\r\n  --rl-surface: var(--dsw-alias-bg-layer-1, #ffffff);\r\n  --rl-surface2: var(--dsw-alias-bg-layer-2, #eef0ef);\r\n  --rl-overlay: var(--dsw-alias-bg-overlay, #ffffff);\r\n  --rl-border: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.1));\r\n  --rl-border-strong: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.2));\r\n  --rl-text: var(--dsw-alias-label-primary, #1d1f20);\r\n  --rl-text2: var(--dsw-alias-label-secondary, #61696c);\r\n  /* DSH's brand-primary is a monochrome foreground (dark in light theme,\r\n     near-white in dark theme). It is the FILL of a primary button, never a\r\n     colour to hard-code white text against. These map the host's own button\r\n     tokens so dark/light both keep readable contrast. */\r\n  --rl-brand: var(--dsw-alias-brand-primary, #1d1f20);\r\n  --rl-accent: var(--dsw-alias-brand-primary-new-colorprimary-new-color, #4a78e6);\r\n  --rl-brand-fill: var(--dsw-alias-button-primary-fill, var(--rl-brand));\r\n  --rl-brand-fill-hover: var(--dsw-alias-button-primary-hover, var(--rl-brand));\r\n  --rl-on-brand: var(--dsw-alias-label-primary-inverted, #ffffff);\r\n  --rl-error: var(--dsw-alias-state-error-primary, #c0443e);\r\n  --rl-success: var(--dsw-alias-state-success-primary, #2f895a);\r\n  --rl-warn: var(--dsw-alias-state-warn-primary, #ad7612);\r\n  box-sizing: border-box;\r\n  height: 100%;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  padding: calc(28px + var(--dsh-frame-top-clearance, 0px)) 24px 16px;\r\n  background: var(--rl-bg);\r\n  color: var(--rl-text);\r\n  font-family: inherit;\r\n  font-size: 13px;\r\n  line-height: 1.5;\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-root *,\r\n.rl-root *::before,\r\n.rl-root *::after {\r\n  box-sizing: border-box;\r\n}\r\n\r\n.rl-root h1,\r\n.rl-root h2,\r\n.rl-root h3,\r\n.rl-root p {\r\n  margin-top: 0;\r\n}\r\n\r\n.rl-root button {\r\n  font-family: inherit;\r\n}\r\n\r\n.rl-root :focus-visible {\r\n  outline: 2px solid var(--rl-accent);\r\n  outline-offset: 1px;\r\n}\r\n\r\n/* ---------- top bar ---------- */\r\n\r\n.rl-topbar {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 18px;\r\n  flex-wrap: wrap;\r\n  padding-bottom: 12px;\r\n  flex: none;\r\n}\r\n\r\n.rl-brand {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 10px;\r\n  min-width: 0;\r\n}\r\n\r\n.rl-brand-mark {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  width: 34px;\r\n  height: 34px;\r\n  border-radius: 9px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  flex: none;\r\n}\r\n\r\n.rl-title {\r\n  font-size: 17px;\r\n  font-weight: 650;\r\n  letter-spacing: 0.01em;\r\n  line-height: 1.3;\r\n}\r\n\r\n.rl-title-tail {\r\n  margin-left: 7px;\r\n  font-size: 11.5px;\r\n  font-weight: 500;\r\n  letter-spacing: 0;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-subtitle {\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n  line-height: 1.4;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-tabs {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n  padding: 3px;\r\n  border-radius: 10px;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-tab {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 12.5px;\r\n  line-height: 1.2;\r\n  padding: 6px 13px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-tab:hover {\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-tab-active {\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text);\r\n  font-weight: 600;\r\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\r\n}\r\n\r\n.rl-top-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: flex-end;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  margin-left: auto;\r\n}\r\n\r\n.rl-status {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 6px;\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-dot {\r\n  display: inline-block;\r\n  width: 6px;\r\n  height: 6px;\r\n  border-radius: 50%;\r\n  background: var(--rl-success);\r\n  flex: none;\r\n}\r\n\r\n.rl-dot-ok { background: var(--rl-success); }\r\n.rl-dot-busy { background: var(--rl-warn); }\r\n.rl-dot-error { background: var(--rl-error); }\r\n\r\n/* ---------- buttons ---------- */\r\n\r\n.rl-btn {\r\n  appearance: none;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 6px;\r\n  border: 1px solid var(--rl-border-strong);\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text);\r\n  font-size: 12.5px;\r\n  font-weight: 550;\r\n  line-height: 1.2;\r\n  padding: 8px 12px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n  text-decoration: none;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-btn:hover:not(:disabled) {\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-btn:disabled {\r\n  opacity: 0.48;\r\n  cursor: default;\r\n}\r\n\r\n.rl-btn-primary {\r\n  border-color: transparent;\r\n  background: var(--rl-brand-fill);\r\n  color: var(--rl-on-brand);\r\n}\r\n\r\n.rl-btn-primary:hover:not(:disabled) {\r\n  background: var(--rl-brand-fill-hover);\r\n}\r\n\r\n.rl-link {\r\n  color: var(--rl-accent);\r\n  text-decoration: none;\r\n  font-size: 11px;\r\n}\r\n\r\n.rl-link:hover {\r\n  text-decoration: underline;\r\n}\r\n\r\n.rl-linkbtn {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11.5px;\r\n  padding: 2px 0;\r\n  cursor: pointer;\r\n  text-decoration: underline;\r\n  text-underline-offset: 2px;\r\n}\r\n\r\n.rl-linkbtn:hover {\r\n  color: var(--rl-accent);\r\n}\r\n\r\n.rl-linkbtn-danger:hover {\r\n  color: var(--rl-error);\r\n}\r\n\r\n.rl-iconbtn {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 13px;\r\n  line-height: 1;\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 6px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  flex: none;\r\n}\r\n\r\n.rl-iconbtn:hover {\r\n  background: var(--rl-surface2);\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-toolbtn {\r\n  appearance: none;\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11px;\r\n  line-height: 1.4;\r\n  padding: 3px 7px;\r\n  border-radius: 6px;\r\n  cursor: pointer;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-toolbtn:hover:not(:disabled) {\r\n  background: var(--rl-surface2);\r\n  color: var(--rl-text);\r\n  border-color: var(--rl-border);\r\n}\r\n\r\n.rl-toolbtn:disabled {\r\n  opacity: 0.35;\r\n  cursor: default;\r\n}\r\n\r\n.rl-toolbtn-danger:hover:not(:disabled) {\r\n  color: var(--rl-error);\r\n  border-color: var(--rl-error);\r\n}\r\n\r\n.rl-toolbtn-bold {\r\n  font-family: Georgia, 'Times New Roman', serif;\r\n  font-weight: 800;\r\n  font-size: 12px;\r\n}\r\n\r\n.rl-addbtn {\r\n  appearance: none;\r\n  align-self: flex-start;\r\n  border: 1px dashed var(--rl-border-strong);\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11.5px;\r\n  padding: 5px 10px;\r\n  border-radius: 7px;\r\n  cursor: pointer;\r\n}\r\n\r\n.rl-addbtn:hover {\r\n  color: var(--rl-text);\r\n  border-color: var(--rl-accent);\r\n}\r\n\r\n/* ---------- banners, toast, loading ---------- */\r\n\r\n.rl-banner {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  padding: 9px 12px;\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 9px;\r\n  font-size: 12.5px;\r\n  line-height: 1.55;\r\n  margin-bottom: 10px;\r\n  flex: none;\r\n  background: var(--rl-surface);\r\n}\r\n\r\n.rl-banner-error { border-color: var(--rl-error); }\r\n.rl-banner-warn { border-color: var(--rl-warn); }\r\n\r\n.rl-banner-close {\r\n  appearance: none;\r\n  border: 0;\r\n  background: transparent;\r\n  color: var(--rl-text2);\r\n  font-size: 11.5px;\r\n  cursor: pointer;\r\n  padding: 2px 4px;\r\n}\r\n\r\n.rl-banner-close:hover { color: var(--rl-text); }\r\n\r\n.rl-toast {\r\n  position: fixed;\r\n  left: 50%;\r\n  bottom: 24px;\r\n  transform: translateX(-50%);\r\n  z-index: 1000;\r\n  max-width: min(90vw, 560px);\r\n  padding: 9px 16px;\r\n  border-radius: 999px;\r\n  background: var(--rl-text);\r\n  color: var(--rl-bg);\r\n  font-size: 12.5px;\r\n  text-align: center;\r\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);\r\n}\r\n\r\n.rl-loading {\r\n  padding: 36px 6px;\r\n  color: var(--rl-text2);\r\n  font-size: 13px;\r\n}\r\n\r\n.rl-loading h1 {\r\n  color: var(--rl-text);\r\n  font-size: 18px;\r\n  margin: 0 0 8px;\r\n}\r\n\r\n/* ---------- main workspace ---------- */\r\n\r\n.rl-main {\r\n  flex: 1;\r\n  min-height: 0;\r\n  display: flex;\r\n  width: 100%;\r\n}\r\n\r\n.rl-main > * {\r\n  flex: 1;\r\n  min-height: 0;\r\n  min-width: 0;\r\n}\r\n\r\n.rl-workspace {\r\n  display: grid;\r\n  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);\r\n  gap: 18px;\r\n  width: 100%;\r\n  height: 100%;\r\n  min-height: 0;\r\n}\r\n\r\n.rl-pane {\r\n  min-width: 0;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n}\r\n\r\n.rl-editpane {\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-scroll {\r\n  flex: 1;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  padding: 1px 4px 24px 1px;\r\n}\r\n\r\n/* ---------- cards and fields ---------- */\r\n\r\n.rl-card {\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 12px;\r\n  padding: 15px 16px 13px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.rl-card-head {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.rl-card-title {\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  margin: 0;\r\n}\r\n\r\n.rl-card-hint {\r\n  font-size: 11px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-subtitle {\r\n  font-size: 11.5px;\r\n  font-weight: 600;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-hint {\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-grid2 {\r\n  display: grid;\r\n  grid-template-columns: repeat(2, minmax(0, 1fr));\r\n  gap: 10px 12px;\r\n}\r\n\r\n.rl-field {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 4px;\r\n  min-width: 0;\r\n}\r\n\r\n.rl-label {\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  color: var(--rl-text2);\r\n  letter-spacing: 0.01em;\r\n}\r\n\r\n.rl-input,\r\n.rl-textarea {\r\n  width: 100%;\r\n  font: inherit;\r\n  font-size: 12.5px;\r\n  color: var(--rl-text);\r\n  background: var(--rl-bg);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 7px;\r\n  padding: 7px 9px;\r\n  outline: none;\r\n}\r\n\r\n.rl-input:focus,\r\n.rl-textarea:focus {\r\n  border-color: var(--rl-accent);\r\n}\r\n\r\n.rl-textarea {\r\n  resize: vertical;\r\n  min-height: 46px;\r\n  line-height: 1.55;\r\n}\r\n\r\n.rl-extras {\r\n  margin-top: 12px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-extra-row {\r\n  display: grid;\r\n  grid-template-columns: minmax(90px, 150px) minmax(0, 1fr) 28px;\r\n  gap: 8px;\r\n  align-items: center;\r\n}\r\n\r\n/* ---------- section cards ---------- */\r\n\r\n.rl-sec {\r\n  padding: 9px 12px 12px;\r\n}\r\n\r\n.rl-sec-dragging {\r\n  opacity: 0.45;\r\n}\r\n\r\n.rl-sec-head {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 5px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.rl-sec-title-input {\r\n  flex: 1 1 110px;\r\n  min-width: 70px;\r\n  border: 1px solid transparent;\r\n  background: transparent;\r\n  color: var(--rl-text);\r\n  font: inherit;\r\n  font-size: 14px;\r\n  font-weight: 650;\r\n  padding: 4px 6px;\r\n  border-radius: 6px;\r\n  outline: none;\r\n}\r\n\r\n.rl-sec-title-input:hover { border-color: var(--rl-border); }\r\n.rl-sec-title-input:focus { border-color: var(--rl-accent); background: var(--rl-bg); }\r\n\r\n.rl-drag {\r\n  cursor: grab;\r\n  color: var(--rl-text2);\r\n  font-size: 15px;\r\n  letter-spacing: -2px;\r\n  line-height: 1;\r\n  user-select: none;\r\n  padding: 3px 3px;\r\n  flex: none;\r\n}\r\n\r\n.rl-drag:active { cursor: grabbing; }\r\n\r\n.rl-chip {\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n  background: var(--rl-surface2);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 999px;\r\n  padding: 2px 8px;\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-mini-check {\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 4px;\r\n  font-size: 11px;\r\n  color: var(--rl-text2);\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-sec-body {\r\n  margin-top: 8px;\r\n}\r\n\r\n.rl-item {\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 9px;\r\n  padding: 9px 10px 8px;\r\n  margin-bottom: 10px;\r\n  background: var(--rl-bg);\r\n}\r\n\r\n.rl-item-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.rl-item-index {\r\n  font-size: 11px;\r\n  font-weight: 600;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-item-tools {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 2px;\r\n}\r\n\r\n.rl-bullets {\r\n  margin-top: 10px;\r\n  border-top: 1px dashed var(--rl-border);\r\n  padding-top: 8px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 6px;\r\n}\r\n\r\n.rl-bullets-head {\r\n  display: flex;\r\n  align-items: baseline;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.rl-hl-row {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 3px;\r\n}\r\n\r\n.rl-hl-input {\r\n  min-height: 42px;\r\n  font-size: 12.5px;\r\n}\r\n\r\n.rl-hl-tools {\r\n  display: flex;\r\n  gap: 2px;\r\n  justify-content: flex-end;\r\n  align-items: center;\r\n}\r\n\r\n.rl-empty-line {\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n  padding: 3px 1px 5px;\r\n}\r\n\r\n.rl-addsection-grid {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-addsection-btn {\r\n  appearance: none;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-bg);\r\n  color: var(--rl-text);\r\n  font-size: 12px;\r\n  padding: 7px 11px;\r\n  border-radius: 8px;\r\n  cursor: pointer;\r\n}\r\n\r\n.rl-addsection-btn:hover {\r\n  border-color: var(--rl-accent);\r\n  color: var(--rl-accent);\r\n}\r\n\r\n.rl-editfoot {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 5px;\r\n  margin: 8px 2px 0;\r\n}\r\n\r\n.rl-editfoot-buttons {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n}\r\n\r\n.rl-sep { color: var(--rl-text2); }\r\n\r\n.rl-storage-note {\r\n  font-size: 10.5px;\r\n  color: var(--rl-text2);\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n/* ---------- inline banners ---------- */\r\n\r\n.rl-inline-banner {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 8px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-warn);\r\n  border-radius: 9px;\r\n  padding: 10px 12px;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.rl-inline-banner-actions {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-inline-note {\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface);\r\n  border-radius: 9px;\r\n  padding: 9px 12px;\r\n  font-size: 12px;\r\n  line-height: 1.6;\r\n  color: var(--rl-text2);\r\n  margin-bottom: 10px;\r\n}\r\n\r\n/* ---------- preview ---------- */\r\n\r\n.rl-preview {\r\n  min-width: 0;\r\n  min-height: 0;\r\n  display: flex;\r\n  flex-direction: column;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface);\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-preview-head {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 10px;\r\n  flex-wrap: wrap;\r\n  padding: 8px 12px;\r\n  border-bottom: 1px solid var(--rl-border);\r\n  flex: none;\r\n}\r\n\r\n.rl-preview-title {\r\n  font-size: 12px;\r\n  font-weight: 600;\r\n}\r\n\r\n.rl-preview-meta {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 12px;\r\n  flex-wrap: wrap;\r\n  color: var(--rl-text2);\r\n  font-size: 11px;\r\n}\r\n\r\n.rl-preview-frame {\r\n  position: relative;\r\n  flex: 1;\r\n  min-height: 0;\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-pdf {\r\n  display: block;\r\n  width: 100%;\r\n  height: 100%;\r\n  border: 0;\r\n  background: #ffffff;\r\n}\r\n\r\n.rl-preview-empty {\r\n  height: 100%;\r\n  min-height: 220px;\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  justify-content: center;\r\n  gap: 8px;\r\n  padding: 28px;\r\n  text-align: center;\r\n}\r\n\r\n.rl-preview-empty-title {\r\n  font-size: 14px;\r\n  font-weight: 600;\r\n}\r\n\r\n.rl-preview-empty-text {\r\n  max-width: 420px;\r\n  font-size: 12px;\r\n  color: var(--rl-text2);\r\n  line-height: 1.6;\r\n}\r\n\r\n.rl-preview-error {\r\n  position: absolute;\r\n  inset: 0;\r\n  overflow: auto;\r\n  padding: 24px 26px;\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-preview-error-title {\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  color: var(--rl-error);\r\n  margin-bottom: 8px;\r\n}\r\n\r\n.rl-preview-error-msg {\r\n  font-size: 12.5px;\r\n  color: var(--rl-text);\r\n  margin-bottom: 10px;\r\n  overflow-wrap: anywhere;\r\n}\r\n\r\n.rl-error-lines {\r\n  margin: 0 0 10px;\r\n  padding: 10px 12px;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 8px;\r\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\r\n  font-size: 11px;\r\n  line-height: 1.55;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n  color: var(--rl-text);\r\n}\r\n\r\n.rl-preview-error-hint {\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-preview-busy {\r\n  position: absolute;\r\n  top: 12px;\r\n  right: 12px;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  padding: 5px 11px;\r\n  border-radius: 999px;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-overlay);\r\n  color: var(--rl-text);\r\n  font-size: 11px;\r\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\r\n}\r\n\r\n.rl-spinner {\r\n  display: inline-block;\r\n  width: 12px;\r\n  height: 12px;\r\n  border-radius: 50%;\r\n  border: 2px solid var(--rl-border-strong);\r\n  border-top-color: var(--rl-accent);\r\n  animation: rl-spin 0.8s linear infinite;\r\n}\r\n\r\n@keyframes rl-spin {\r\n  to { transform: rotate(360deg); }\r\n}\r\n\r\n/* ---------- gallery ---------- */\r\n\r\n.rl-gallery {\r\n  width: 100%;\r\n  height: 100%;\r\n  min-height: 0;\r\n  overflow-y: auto;\r\n  padding: 1px 4px 28px 1px;\r\n}\r\n\r\n.rl-gallery-head {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 16px;\r\n  margin-bottom: 12px;\r\n}\r\n\r\n.rl-gallery-title {\r\n  font-size: 19px;\r\n  font-weight: 650;\r\n  margin: 0 0 4px;\r\n  line-height: 1.35;\r\n}\r\n\r\n.rl-gallery-sub {\r\n  margin: 0;\r\n  max-width: 720px;\r\n  font-size: 12px;\r\n  line-height: 1.65;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-filter {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 6px;\r\n  margin-bottom: 14px;\r\n}\r\n\r\n.rl-filter-chip {\r\n  appearance: none;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text2);\r\n  border-radius: 999px;\r\n  padding: 4px 11px;\r\n  font-size: 11.5px;\r\n  line-height: 1.4;\r\n  cursor: pointer;\r\n}\r\n\r\n.rl-filter-chip:hover { color: var(--rl-text); }\r\n\r\n.rl-filter-chip-active {\r\n  background: var(--rl-text);\r\n  color: var(--rl-bg);\r\n  border-color: var(--rl-text);\r\n}\r\n\r\n.rl-gallery-grid {\r\n  display: grid;\r\n  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));\r\n  gap: 16px;\r\n  align-items: stretch;\r\n}\r\n\r\n.rl-tcard {\r\n  display: flex;\r\n  flex-direction: column;\r\n  min-width: 0;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 12px;\r\n  overflow: hidden;\r\n}\r\n\r\n.rl-tcard-active {\r\n  border-color: var(--rl-accent);\r\n  box-shadow: 0 0 0 1px var(--rl-accent);\r\n}\r\n\r\n.rl-tcard-preview {\r\n  display: flex;\r\n  justify-content: center;\r\n  padding: 14px 16px 0;\r\n  background: var(--rl-surface2);\r\n}\r\n\r\n.rl-tcard-preview img {\r\n  display: block;\r\n  width: 100%;\r\n  max-width: 250px;\r\n  aspect-ratio: 210 / 297;\r\n  object-fit: cover;\r\n  object-position: top center;\r\n  border-radius: 4px 4px 0 0;\r\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);\r\n  background: #ffffff;\r\n}\r\n\r\n.rl-tcard-body {\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 7px;\r\n  flex: 1;\r\n  padding: 12px 14px 14px;\r\n}\r\n\r\n.rl-tcard-title-row {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  flex-wrap: wrap;\r\n  gap: 8px;\r\n}\r\n\r\n.rl-tcard-name {\r\n  font-size: 15px;\r\n  font-weight: 650;\r\n  margin: 0;\r\n}\r\n\r\n.rl-tcard-desc {\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  color: var(--rl-text2);\r\n  margin: 0;\r\n}\r\n\r\n.rl-badge {\r\n  font-size: 10.5px;\r\n  border-radius: 999px;\r\n  padding: 2px 8px;\r\n  border: 1px solid var(--rl-border);\r\n  background: var(--rl-surface2);\r\n  white-space: nowrap;\r\n}\r\n\r\n.rl-badge-strong {\r\n  border-color: var(--rl-accent);\r\n  color: var(--rl-accent);\r\n}\r\n\r\n.rl-tags {\r\n  display: flex;\r\n  flex-wrap: wrap;\r\n  gap: 4px;\r\n}\r\n\r\n.rl-tag {\r\n  font-size: 10px;\r\n  color: var(--rl-text2);\r\n  background: var(--rl-surface2);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 4px;\r\n  padding: 1px 6px;\r\n}\r\n\r\n.rl-tcard-footer {\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: space-between;\r\n  gap: 8px;\r\n  margin-top: auto;\r\n  padding-top: 4px;\r\n}\r\n\r\n.rl-tcard-version {\r\n  font-size: 10px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n/* ---------- source view ---------- */\r\n\r\n.rl-sourcepane {\r\n  overflow-y: auto;\r\n  padding: 1px 4px 20px 1px;\r\n}\r\n\r\n.rl-source-head {\r\n  display: flex;\r\n  align-items: flex-start;\r\n  justify-content: space-between;\r\n  gap: 12px;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.rl-source-actions {\r\n  display: flex;\r\n  align-items: center;\r\n  gap: 8px;\r\n  flex-wrap: wrap;\r\n  margin-bottom: 10px;\r\n}\r\n\r\n.rl-source-dirty { font-size: 11px; color: var(--rl-warn); }\r\n.rl-source-failed { font-size: 11px; color: var(--rl-error); }\r\n\r\n.rl-code {\r\n  width: 100%;\r\n  flex: 1;\r\n  height: 52vh;\r\n  min-height: 320px;\r\n  resize: vertical;\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 9px;\r\n  background: var(--rl-surface);\r\n  color: var(--rl-text);\r\n  padding: 12px 14px;\r\n  font-family: ui-monospace, 'Cascadia Code', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\r\n  font-size: 12px;\r\n  line-height: 1.55;\r\n  white-space: pre;\r\n  overflow: auto;\r\n  outline: none;\r\n  tab-size: 2;\r\n}\r\n\r\n.rl-code:focus { border-color: var(--rl-accent); }\r\n\r\n.rl-log {\r\n  margin-top: 10px;\r\n  font-size: 11.5px;\r\n  color: var(--rl-text2);\r\n}\r\n\r\n.rl-log summary {\r\n  cursor: pointer;\r\n  user-select: none;\r\n  padding: 2px 0;\r\n}\r\n\r\n.rl-log pre {\r\n  margin: 6px 0 0;\r\n  padding: 10px 12px;\r\n  max-height: 280px;\r\n  overflow: auto;\r\n  white-space: pre-wrap;\r\n  overflow-wrap: anywhere;\r\n  background: var(--rl-surface);\r\n  border: 1px solid var(--rl-border);\r\n  border-radius: 8px;\r\n  font-family: ui-monospace, Consolas, monospace;\r\n  font-size: 11px;\r\n  line-height: 1.5;\r\n  color: var(--rl-text);\r\n}\r\n\r\n/* ---------- narrower windows ---------- */\r\n\r\n@media (max-width: 1080px) {\r\n  .rl-root {\r\n    overflow: auto;\r\n  }\r\n\r\n  .rl-workspace {\r\n    grid-template-columns: minmax(0, 1fr);\r\n    grid-auto-rows: auto;\r\n    overflow-y: auto;\r\n    height: auto;\r\n    flex: none;\r\n  }\r\n\r\n  .rl-editpane,\r\n  .rl-sourcepane {\r\n    overflow: visible;\r\n  }\r\n\r\n  .rl-scroll {\r\n    overflow: visible;\r\n    padding-bottom: 4px;\r\n  }\r\n\r\n  .rl-preview {\r\n    height: 70vh;\r\n    min-height: 380px;\r\n  }\r\n\r\n  .rl-gallery {\r\n    overflow: visible;\r\n    height: auto;\r\n  }\r\n}\r\n\r\n@media (max-width: 760px) {\r\n  .rl-root {\r\n    padding-left: 14px;\r\n    padding-right: 14px;\r\n  }\r\n\r\n  .rl-tabs {\r\n    order: 5;\r\n    width: 100%;\r\n    justify-content: space-between;\r\n  }\r\n\r\n  .rl-top-actions {\r\n    width: 100%;\r\n    justify-content: flex-start;\r\n    margin-left: 0;\r\n  }\r\n\r\n  .rl-grid2 {\r\n    grid-template-columns: minmax(0, 1fr);\r\n  }\r\n\r\n  .rl-grid2 > .rl-field {\r\n    grid-column: span 1 !important;\r\n  }\r\n}\r\n\n/* ---------- AI assistant / memory tab ---------- */\n\n.rl-assistant {\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 1px 4px 28px 1px;\n}\n\n.rl-assist-grid {\n  display: grid;\n  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);\n  gap: 16px;\n  align-items: start;\n}\n\n.rl-assist-col {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n}\n\n.rl-recipe-grid {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.rl-recipe {\n  appearance: none;\n  display: flex;\n  flex-direction: column;\n  align-items: flex-start;\n  gap: 3px;\n  text-align: left;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-bg);\n  color: var(--rl-text);\n  border-radius: 9px;\n  padding: 9px 11px;\n  cursor: pointer;\n}\n\n.rl-recipe:hover {\n  border-color: var(--rl-accent);\n}\n\n.rl-recipe-title {\n  font-size: 12.5px;\n  font-weight: 600;\n}\n\n.rl-recipe-desc {\n  font-size: 11px;\n  color: var(--rl-text2);\n  line-height: 1.5;\n}\n\n.rl-ask-input {\n  min-height: 74px;\n  margin-bottom: 9px;\n}\n\n.rl-ask-row {\n  display: flex;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 9px;\n  margin-top: 9px;\n}\n\n.rl-assist-note {\n  margin: 0 0 10px;\n  font-size: 12px;\n  line-height: 1.7;\n  color: var(--rl-text2);\n}\n\n.rl-profile {\n  width: 100%;\n  min-height: 190px;\n  font-size: 12.5px;\n  line-height: 1.65;\n}\n\n.rl-assist-list {\n  margin: 10px 0 0;\n  padding-left: 18px;\n  font-size: 12px;\n  line-height: 1.75;\n  color: var(--rl-text2);\n}\n\n.rl-assist-list li {\n  margin-bottom: 6px;\n}\n\n.rl-assist-list code {\n  font-family: ui-monospace, Consolas, monospace;\n  font-size: 11px;\n  color: var(--rl-text);\n  background: var(--rl-surface2);\n  border-radius: 4px;\n  padding: 1px 4px;\n}\n\n.rl-assist-howto .rl-card-title {\n  margin-bottom: 2px;\n}\n\n@media (max-width: 1080px) {\n  .rl-assist-grid {\n    grid-template-columns: minmax(0, 1fr);\n  }\n}\r\n";

// client/src/App.jsx
var import_jsx_runtime7 = require("react/jsx-runtime");
var QUIET_COMPILE_MS = 1800;
function overviewNeedsCompile(o) {
  if (!o) return false;
  const lc = o.lastCompile;
  return !lc || lc.atRev !== o.rev;
}
function ResumeApp({ aiBridge }) {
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
        showNotice("已保存为独立 LaTeX 源码版本，正在编译…");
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
        showNotice("已恢复为模板生成的源码，正在编译…");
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
        const name2 = res.overview.templates.find((t) => t.id === id)?.name || id;
        navigate("edit");
        showNotice(`已切换到「${name2}」，正在重新编译…`);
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
        showNotice(kind === "blank" ? "已清空为空白简历。" : "已载入示例内容。");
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
    showNotice("已载入最新版本。");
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
  function askDSH(prompt) {
    if (!aiBridge || typeof aiBridge.askDSH !== "function") {
      setError("当前环境没有可用的 DSH 对话服务。");
      return false;
    }
    try {
      aiBridge.askDSH(prompt);
      return true;
    } catch (e) {
      setError(`打开 DSH 对话失败：${errorText(e)}`);
      return false;
    }
  }
  function applyProfileOverview(o) {
    overviewRef.current = o;
    setOverview(o);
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
      if (dirtyRef.current || savingRef.current || compileBusyRef.current || blockedRef.current) return;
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
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("h1", { children: "无法打开墨简" }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("p", { children: loadError })
      ] })
    ] });
  }
  if (!overview || !draft) {
    return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-root", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("style", { children: styles_default }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("div", { className: "rl-loading", children: "正在加载墨简…" })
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
  else if (needsCompile) compileLabel = saving === "dirty" || saving === "saving" ? "输入中 · 暂停预览编译" : "稍后更新预览";
  else if (!lc) compileLabel = "未编译";
  else if (lc.ok) compileLabel = `PDF 已更新 · ${lc.pages == null ? "–" : lc.pages} 页`;
  else compileLabel = "编译失败";
  let saveLabel = "已保存";
  if (saving === "saving") saveLabel = "保存中…";
  else if (saving === "dirty") saveLabel = "有未保存的修改";
  else if (saving === "error") saveLabel = "保存失败";
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("style", { children: styles_default }),
    /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("header", { className: "rl-topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rl-brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ResumeMark, { size: 22 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-brand-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-title", children: [
            "墨简",
            /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { className: "rl-title-tail", children: "LaTeX 简历工作台" })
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
            children: "AI 助手"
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
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "没有找到本机 XeLaTeX，暂时无法编译 PDF。请安装 TeX Live / MiKTeX / TinyTeX，或设置环境变量 DSH_RESUME_XELATEX。" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn", onClick: () => {
        void manualCompile();
      }, children: "重新检测并编译" })
    ] }) : null,
    compileBlocked ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("span", { children: [
        "编译请求失败：",
        compileError
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn", onClick: () => {
        void manualCompile();
      }, children: "重试编译" })
    ] }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: error }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-banner-close", onClick: () => setError(""), children: "关闭" })
    ] }) : null,
    conflict ? /* @__PURE__ */ (0, import_jsx_runtime7.jsxs)("div", { className: "rl-banner rl-banner-warn", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("span", { children: "内容已在别处更新（例如你在 DSH 对话里让模型改了简历）。你在这里还有未保存的修改。 请先复制需要保留的文字，再载入最新版本。" }),
      /* @__PURE__ */ (0, import_jsx_runtime7.jsx)("button", { type: "button", className: "rl-btn", onClick: loadLatest, children: "载入最新版本" })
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
      view === "ai" ? /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
        AssistantView,
        {
          overview,
          onAsk: askDSH,
          onProfileSaved: applyProfileOverview,
          onGoEdit: () => navigate("edit")
        }
      ) : null,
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
var inject = ["slots", "uiWorkspace"];
function apply(ctx) {
  const aiBridge = {
    /**
     * Open a new DSH conversation (in the current/most recent workspace) with
     * the prompt prefilled in its composer. startSession navigates to the
     * conversation and keeps any existing draft by appending with `append`.
     */
    askDSH(prompt) {
      const workspace = ctx.uiWorkspace;
      if (!workspace || typeof workspace.startSession !== "function") {
        throw new Error("DSH 对话服务暂不可用。");
      }
      workspace.startSession(void 0, { prompt, whenDraftExists: "append" });
    }
  };
  function MainPanel() {
    return /* @__PURE__ */ (0, import_jsx_runtime8.jsx)(ResumeApp, { aiBridge });
  }
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID
  }, MainPanel));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 2,
    label: () => "墨简"
  }, SidebarIcon));
}

    return module.exports;
  }
});
