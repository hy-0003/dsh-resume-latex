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
var import_react7 = __toESM(require("react"), 1);

// client/src/App.jsx
var import_react6 = __toESM(require("react"), 1);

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

// client/src/icons.jsx
var import_react5 = __toESM(require("react"), 1);
var import_jsx_runtime5 = require("react/jsx-runtime");
function ResumeMark({ size = 18 }) {
  return /* @__PURE__ */ (0, import_jsx_runtime5.jsxs)(
    "svg",
    {
      width: size,
      height: size,
      viewBox: "0 0 36 36",
      fill: "none",
      "aria-hidden": "true",
      style: { display: "block", flex: "none" },
      children: [
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "8", y: "4", width: "20", height: "28", rx: "2.6", fill: "#1F3A5F" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M28 8.5V11.5C28 12.6 27.1 13.5 26 13.5H23V6.5", fill: "#3F6693" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "11.5", y: "8.4", width: "7.5", height: "2", rx: "1", fill: "#F4F8FC" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "11.5", y: "13.4", width: "13", height: "1.5", rx: "0.75", fill: "#A8C5E2" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "11.5", y: "17.1", width: "10.5", height: "1.5", rx: "0.75", fill: "#A8C5E2" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("rect", { x: "11.5", y: "20.8", width: "7.5", height: "1.5", rx: "0.75", fill: "#A8C5E2" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M21.2 27.9L22.2 24.4L27.5 19.1L30.4 22L25.1 27.3L21.2 27.9Z", fill: "#2E8B7D" }),
        /* @__PURE__ */ (0, import_jsx_runtime5.jsx)("path", { d: "M26.3 20.3L29.2 23.2", stroke: "#D5F2EB", strokeWidth: "0.9", strokeLinecap: "round" })
      ]
    }
  );
}

// client/src/styles.css
var styles_default = ".rl-root {\n  --rl-bg: var(--dsw-alias-bg-base, #f6f6f4);\n  --rl-surface: var(--dsw-alias-bg-layer-1, #ffffff);\n  --rl-surface2: var(--dsw-alias-bg-layer-2, #eef0ef);\n  --rl-overlay: var(--dsw-alias-bg-overlay, #ffffff);\n  --rl-border: var(--dsw-alias-border-l1, rgba(0, 0, 0, 0.1));\n  --rl-border-strong: var(--dsw-alias-border-l2, rgba(0, 0, 0, 0.2));\n  --rl-text: var(--dsw-alias-label-primary, #1d1f20);\n  --rl-text2: var(--dsw-alias-label-secondary, #61696c);\n  --rl-brand: var(--dsw-alias-brand-primary, #2b6de0);\n  --rl-error: var(--dsw-alias-state-error-primary, #c0443e);\n  --rl-success: var(--dsw-alias-state-success-primary, #2f895a);\n  --rl-warn: var(--dsw-alias-state-warn-primary, #ad7612);\n  box-sizing: border-box;\n  height: 100%;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  padding: calc(28px + var(--dsh-frame-top-clearance, 0px)) 24px 16px;\n  background: var(--rl-bg);\n  color: var(--rl-text);\n  font-family: inherit;\n  font-size: 13px;\n  line-height: 1.5;\n  overflow: hidden;\n}\n\n.rl-root *,\n.rl-root *::before,\n.rl-root *::after {\n  box-sizing: border-box;\n}\n\n.rl-root h1,\n.rl-root h2,\n.rl-root h3,\n.rl-root p {\n  margin-top: 0;\n}\n\n.rl-root button {\n  font-family: inherit;\n}\n\n.rl-root :focus-visible {\n  outline: 2px solid var(--rl-brand);\n  outline-offset: 1px;\n}\n\n/* ---------- top bar ---------- */\n\n.rl-topbar {\n  display: flex;\n  align-items: center;\n  gap: 18px;\n  flex-wrap: wrap;\n  padding-bottom: 12px;\n  flex: none;\n}\n\n.rl-brand {\n  display: flex;\n  align-items: center;\n  gap: 10px;\n  min-width: 0;\n}\n\n.rl-brand-mark {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 34px;\n  height: 34px;\n  border-radius: 9px;\n  background: var(--rl-surface);\n  border: 1px solid var(--rl-border);\n  flex: none;\n}\n\n.rl-title {\n  font-size: 17px;\n  font-weight: 650;\n  letter-spacing: 0.01em;\n  line-height: 1.3;\n}\n\n.rl-subtitle {\n  font-size: 11.5px;\n  color: var(--rl-text2);\n  line-height: 1.4;\n  white-space: nowrap;\n}\n\n.rl-tabs {\n  display: inline-flex;\n  align-items: center;\n  gap: 2px;\n  padding: 3px;\n  border-radius: 10px;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-surface2);\n}\n\n.rl-tab {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--rl-text2);\n  font-size: 12.5px;\n  line-height: 1.2;\n  padding: 6px 13px;\n  border-radius: 7px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.rl-tab:hover {\n  color: var(--rl-text);\n}\n\n.rl-tab-active {\n  background: var(--rl-surface);\n  color: var(--rl-text);\n  font-weight: 600;\n  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);\n}\n\n.rl-top-actions {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-left: auto;\n}\n\n.rl-status {\n  display: inline-flex;\n  align-items: center;\n  gap: 6px;\n  font-size: 11.5px;\n  color: var(--rl-text2);\n  white-space: nowrap;\n}\n\n.rl-dot {\n  display: inline-block;\n  width: 6px;\n  height: 6px;\n  border-radius: 50%;\n  background: var(--rl-success);\n  flex: none;\n}\n\n.rl-dot-ok { background: var(--rl-success); }\n.rl-dot-busy { background: var(--rl-warn); }\n.rl-dot-error { background: var(--rl-error); }\n\n/* ---------- buttons ---------- */\n\n.rl-btn {\n  appearance: none;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 6px;\n  border: 1px solid var(--rl-border-strong);\n  background: var(--rl-surface);\n  color: var(--rl-text);\n  font-size: 12.5px;\n  font-weight: 550;\n  line-height: 1.2;\n  padding: 8px 12px;\n  border-radius: 8px;\n  cursor: pointer;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.rl-btn:hover:not(:disabled) {\n  background: var(--rl-surface2);\n}\n\n.rl-btn:disabled {\n  opacity: 0.48;\n  cursor: default;\n}\n\n.rl-btn-primary {\n  border-color: transparent;\n  background: var(--rl-brand);\n  color: #ffffff;\n}\n\n.rl-btn-primary:hover:not(:disabled) {\n  background: var(--rl-brand);\n  filter: brightness(1.07);\n}\n\n.rl-link {\n  color: var(--rl-brand);\n  text-decoration: none;\n  font-size: 11px;\n}\n\n.rl-link:hover {\n  text-decoration: underline;\n}\n\n.rl-linkbtn {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--rl-text2);\n  font-size: 11.5px;\n  padding: 2px 0;\n  cursor: pointer;\n  text-decoration: underline;\n  text-underline-offset: 2px;\n}\n\n.rl-linkbtn:hover {\n  color: var(--rl-brand);\n}\n\n.rl-linkbtn-danger:hover {\n  color: var(--rl-error);\n}\n\n.rl-iconbtn {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--rl-text2);\n  font-size: 13px;\n  line-height: 1;\n  width: 26px;\n  height: 26px;\n  border-radius: 6px;\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  cursor: pointer;\n  flex: none;\n}\n\n.rl-iconbtn:hover {\n  background: var(--rl-surface2);\n  color: var(--rl-text);\n}\n\n.rl-toolbtn {\n  appearance: none;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--rl-text2);\n  font-size: 11px;\n  line-height: 1.4;\n  padding: 3px 7px;\n  border-radius: 6px;\n  cursor: pointer;\n  white-space: nowrap;\n}\n\n.rl-toolbtn:hover:not(:disabled) {\n  background: var(--rl-surface2);\n  color: var(--rl-text);\n  border-color: var(--rl-border);\n}\n\n.rl-toolbtn:disabled {\n  opacity: 0.35;\n  cursor: default;\n}\n\n.rl-toolbtn-danger:hover:not(:disabled) {\n  color: var(--rl-error);\n  border-color: var(--rl-error);\n}\n\n.rl-toolbtn-bold {\n  font-family: Georgia, 'Times New Roman', serif;\n  font-weight: 800;\n  font-size: 12px;\n}\n\n.rl-addbtn {\n  appearance: none;\n  align-self: flex-start;\n  border: 1px dashed var(--rl-border-strong);\n  background: transparent;\n  color: var(--rl-text2);\n  font-size: 11.5px;\n  padding: 5px 10px;\n  border-radius: 7px;\n  cursor: pointer;\n}\n\n.rl-addbtn:hover {\n  color: var(--rl-text);\n  border-color: var(--rl-brand);\n}\n\n/* ---------- banners, toast, loading ---------- */\n\n.rl-banner {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  flex-wrap: wrap;\n  padding: 9px 12px;\n  border: 1px solid var(--rl-border);\n  border-radius: 9px;\n  font-size: 12.5px;\n  line-height: 1.55;\n  margin-bottom: 10px;\n  flex: none;\n  background: var(--rl-surface);\n}\n\n.rl-banner-error { border-color: var(--rl-error); }\n.rl-banner-warn { border-color: var(--rl-warn); }\n\n.rl-banner-close {\n  appearance: none;\n  border: 0;\n  background: transparent;\n  color: var(--rl-text2);\n  font-size: 11.5px;\n  cursor: pointer;\n  padding: 2px 4px;\n}\n\n.rl-banner-close:hover { color: var(--rl-text); }\n\n.rl-toast {\n  position: fixed;\n  left: 50%;\n  bottom: 24px;\n  transform: translateX(-50%);\n  z-index: 1000;\n  max-width: min(90vw, 560px);\n  padding: 9px 16px;\n  border-radius: 999px;\n  background: var(--rl-text);\n  color: var(--rl-bg);\n  font-size: 12.5px;\n  text-align: center;\n  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.22);\n}\n\n.rl-loading {\n  padding: 36px 6px;\n  color: var(--rl-text2);\n  font-size: 13px;\n}\n\n.rl-loading h1 {\n  color: var(--rl-text);\n  font-size: 18px;\n  margin: 0 0 8px;\n}\n\n/* ---------- main workspace ---------- */\n\n.rl-main {\n  flex: 1;\n  min-height: 0;\n  display: flex;\n  width: 100%;\n}\n\n.rl-main > * {\n  flex: 1;\n  min-height: 0;\n  min-width: 0;\n}\n\n.rl-workspace {\n  display: grid;\n  grid-template-columns: minmax(0, 0.94fr) minmax(0, 1.06fr);\n  gap: 18px;\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n}\n\n.rl-pane {\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n}\n\n.rl-editpane {\n  overflow: hidden;\n}\n\n.rl-scroll {\n  flex: 1;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 1px 4px 24px 1px;\n}\n\n/* ---------- cards and fields ---------- */\n\n.rl-card {\n  background: var(--rl-surface);\n  border: 1px solid var(--rl-border);\n  border-radius: 12px;\n  padding: 15px 16px 13px;\n  margin-bottom: 12px;\n}\n\n.rl-card-head {\n  display: flex;\n  align-items: baseline;\n  gap: 10px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n\n.rl-card-title {\n  font-size: 14px;\n  font-weight: 650;\n  margin: 0;\n}\n\n.rl-card-hint {\n  font-size: 11px;\n  color: var(--rl-text2);\n}\n\n.rl-subtitle {\n  font-size: 11.5px;\n  font-weight: 600;\n  color: var(--rl-text2);\n}\n\n.rl-hint {\n  font-size: 10.5px;\n  color: var(--rl-text2);\n}\n\n.rl-grid2 {\n  display: grid;\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n  gap: 10px 12px;\n}\n\n.rl-field {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n  min-width: 0;\n}\n\n.rl-label {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--rl-text2);\n  letter-spacing: 0.01em;\n}\n\n.rl-input,\n.rl-textarea {\n  width: 100%;\n  font: inherit;\n  font-size: 12.5px;\n  color: var(--rl-text);\n  background: var(--rl-bg);\n  border: 1px solid var(--rl-border);\n  border-radius: 7px;\n  padding: 7px 9px;\n  outline: none;\n}\n\n.rl-input:focus,\n.rl-textarea:focus {\n  border-color: var(--rl-brand);\n  box-shadow: 0 0 0 2px rgba(90, 140, 230, 0.22);\n}\n\n.rl-textarea {\n  resize: vertical;\n  min-height: 46px;\n  line-height: 1.55;\n}\n\n.rl-extras {\n  margin-top: 12px;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.rl-extra-row {\n  display: grid;\n  grid-template-columns: minmax(90px, 150px) minmax(0, 1fr) 28px;\n  gap: 8px;\n  align-items: center;\n}\n\n/* ---------- section cards ---------- */\n\n.rl-sec {\n  padding: 9px 12px 12px;\n}\n\n.rl-sec-dragging {\n  opacity: 0.45;\n}\n\n.rl-sec-head {\n  display: flex;\n  align-items: center;\n  gap: 5px;\n  flex-wrap: wrap;\n}\n\n.rl-sec-title-input {\n  flex: 1 1 110px;\n  min-width: 70px;\n  border: 1px solid transparent;\n  background: transparent;\n  color: var(--rl-text);\n  font: inherit;\n  font-size: 14px;\n  font-weight: 650;\n  padding: 4px 6px;\n  border-radius: 6px;\n  outline: none;\n}\n\n.rl-sec-title-input:hover { border-color: var(--rl-border); }\n.rl-sec-title-input:focus { border-color: var(--rl-brand); background: var(--rl-bg); }\n\n.rl-drag {\n  cursor: grab;\n  color: var(--rl-text2);\n  font-size: 15px;\n  letter-spacing: -2px;\n  line-height: 1;\n  user-select: none;\n  padding: 3px 3px;\n  flex: none;\n}\n\n.rl-drag:active { cursor: grabbing; }\n\n.rl-chip {\n  font-size: 10.5px;\n  color: var(--rl-text2);\n  background: var(--rl-surface2);\n  border: 1px solid var(--rl-border);\n  border-radius: 999px;\n  padding: 2px 8px;\n  white-space: nowrap;\n}\n\n.rl-mini-check {\n  display: inline-flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 11px;\n  color: var(--rl-text2);\n  white-space: nowrap;\n}\n\n.rl-sec-body {\n  margin-top: 8px;\n}\n\n.rl-item {\n  border: 1px solid var(--rl-border);\n  border-radius: 9px;\n  padding: 9px 10px 8px;\n  margin-bottom: 10px;\n  background: var(--rl-bg);\n}\n\n.rl-item-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-bottom: 8px;\n}\n\n.rl-item-index {\n  font-size: 11px;\n  font-weight: 600;\n  color: var(--rl-text2);\n}\n\n.rl-item-tools {\n  display: flex;\n  align-items: center;\n  gap: 2px;\n}\n\n.rl-bullets {\n  margin-top: 10px;\n  border-top: 1px dashed var(--rl-border);\n  padding-top: 8px;\n  display: flex;\n  flex-direction: column;\n  gap: 6px;\n}\n\n.rl-bullets-head {\n  display: flex;\n  align-items: baseline;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.rl-hl-row {\n  display: flex;\n  flex-direction: column;\n  gap: 3px;\n}\n\n.rl-hl-input {\n  min-height: 42px;\n  font-size: 12.5px;\n}\n\n.rl-hl-tools {\n  display: flex;\n  gap: 2px;\n  justify-content: flex-end;\n  align-items: center;\n}\n\n.rl-empty-line {\n  font-size: 11.5px;\n  color: var(--rl-text2);\n  padding: 3px 1px 5px;\n}\n\n.rl-addsection-grid {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.rl-addsection-btn {\n  appearance: none;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-bg);\n  color: var(--rl-text);\n  font-size: 12px;\n  padding: 7px 11px;\n  border-radius: 8px;\n  cursor: pointer;\n}\n\n.rl-addsection-btn:hover {\n  border-color: var(--rl-brand);\n  color: var(--rl-brand);\n}\n\n.rl-editfoot {\n  display: flex;\n  flex-direction: column;\n  gap: 5px;\n  margin: 8px 2px 0;\n}\n\n.rl-editfoot-buttons {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.rl-sep { color: var(--rl-text2); }\n\n.rl-storage-note {\n  font-size: 10.5px;\n  color: var(--rl-text2);\n  overflow-wrap: anywhere;\n}\n\n/* ---------- inline banners ---------- */\n\n.rl-inline-banner {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n  background: var(--rl-surface);\n  border: 1px solid var(--rl-warn);\n  border-radius: 9px;\n  padding: 10px 12px;\n  font-size: 12px;\n  line-height: 1.6;\n  margin-bottom: 12px;\n}\n\n.rl-inline-banner-actions {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.rl-inline-note {\n  border: 1px solid var(--rl-border);\n  background: var(--rl-surface);\n  border-radius: 9px;\n  padding: 9px 12px;\n  font-size: 12px;\n  line-height: 1.6;\n  color: var(--rl-text2);\n  margin-bottom: 10px;\n}\n\n/* ---------- preview ---------- */\n\n.rl-preview {\n  min-width: 0;\n  min-height: 0;\n  display: flex;\n  flex-direction: column;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-surface);\n  border-radius: 12px;\n  overflow: hidden;\n}\n\n.rl-preview-head {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 10px;\n  flex-wrap: wrap;\n  padding: 8px 12px;\n  border-bottom: 1px solid var(--rl-border);\n  flex: none;\n}\n\n.rl-preview-title {\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.rl-preview-meta {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  flex-wrap: wrap;\n  color: var(--rl-text2);\n  font-size: 11px;\n}\n\n.rl-preview-frame {\n  position: relative;\n  flex: 1;\n  min-height: 0;\n  background: var(--rl-surface2);\n}\n\n.rl-pdf {\n  display: block;\n  width: 100%;\n  height: 100%;\n  border: 0;\n  background: #ffffff;\n}\n\n.rl-preview-empty {\n  height: 100%;\n  min-height: 220px;\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  gap: 8px;\n  padding: 28px;\n  text-align: center;\n}\n\n.rl-preview-empty-title {\n  font-size: 14px;\n  font-weight: 600;\n}\n\n.rl-preview-empty-text {\n  max-width: 420px;\n  font-size: 12px;\n  color: var(--rl-text2);\n  line-height: 1.6;\n}\n\n.rl-preview-error {\n  position: absolute;\n  inset: 0;\n  overflow: auto;\n  padding: 24px 26px;\n  background: var(--rl-surface2);\n}\n\n.rl-preview-error-title {\n  font-size: 15px;\n  font-weight: 650;\n  color: var(--rl-error);\n  margin-bottom: 8px;\n}\n\n.rl-preview-error-msg {\n  font-size: 12.5px;\n  color: var(--rl-text);\n  margin-bottom: 10px;\n  overflow-wrap: anywhere;\n}\n\n.rl-error-lines {\n  margin: 0 0 10px;\n  padding: 10px 12px;\n  background: var(--rl-surface);\n  border: 1px solid var(--rl-border);\n  border-radius: 8px;\n  font-family: ui-monospace, 'Cascadia Code', Consolas, monospace;\n  font-size: 11px;\n  line-height: 1.55;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  color: var(--rl-text);\n}\n\n.rl-preview-error-hint {\n  font-size: 11.5px;\n  color: var(--rl-text2);\n}\n\n.rl-preview-busy {\n  position: absolute;\n  top: 12px;\n  right: 12px;\n  display: inline-flex;\n  align-items: center;\n  gap: 8px;\n  padding: 5px 11px;\n  border-radius: 999px;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-overlay);\n  color: var(--rl-text);\n  font-size: 11px;\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);\n}\n\n.rl-spinner {\n  display: inline-block;\n  width: 12px;\n  height: 12px;\n  border-radius: 50%;\n  border: 2px solid var(--rl-border-strong);\n  border-top-color: var(--rl-brand);\n  animation: rl-spin 0.8s linear infinite;\n}\n\n@keyframes rl-spin {\n  to { transform: rotate(360deg); }\n}\n\n/* ---------- gallery ---------- */\n\n.rl-gallery {\n  width: 100%;\n  height: 100%;\n  min-height: 0;\n  overflow-y: auto;\n  padding: 1px 4px 28px 1px;\n}\n\n.rl-gallery-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 16px;\n  margin-bottom: 12px;\n}\n\n.rl-gallery-title {\n  font-size: 19px;\n  font-weight: 650;\n  margin: 0 0 4px;\n  line-height: 1.35;\n}\n\n.rl-gallery-sub {\n  margin: 0;\n  max-width: 720px;\n  font-size: 12px;\n  line-height: 1.65;\n  color: var(--rl-text2);\n}\n\n.rl-filter {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin-bottom: 14px;\n}\n\n.rl-filter-chip {\n  appearance: none;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-surface);\n  color: var(--rl-text2);\n  border-radius: 999px;\n  padding: 4px 11px;\n  font-size: 11.5px;\n  line-height: 1.4;\n  cursor: pointer;\n}\n\n.rl-filter-chip:hover { color: var(--rl-text); }\n\n.rl-filter-chip-active {\n  background: var(--rl-text);\n  color: var(--rl-bg);\n  border-color: var(--rl-text);\n}\n\n.rl-gallery-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fill, minmax(230px, 1fr));\n  gap: 16px;\n  align-items: stretch;\n}\n\n.rl-tcard {\n  display: flex;\n  flex-direction: column;\n  min-width: 0;\n  background: var(--rl-surface);\n  border: 1px solid var(--rl-border);\n  border-radius: 12px;\n  overflow: hidden;\n}\n\n.rl-tcard-active {\n  border-color: var(--rl-brand);\n  box-shadow: 0 0 0 1px var(--rl-brand);\n}\n\n.rl-tcard-preview {\n  display: flex;\n  justify-content: center;\n  padding: 14px 16px 0;\n  background: var(--rl-surface2);\n}\n\n.rl-tcard-preview img {\n  display: block;\n  width: 100%;\n  max-width: 250px;\n  aspect-ratio: 210 / 297;\n  object-fit: cover;\n  object-position: top center;\n  border-radius: 4px 4px 0 0;\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.16);\n  background: #ffffff;\n}\n\n.rl-tcard-body {\n  display: flex;\n  flex-direction: column;\n  gap: 7px;\n  flex: 1;\n  padding: 12px 14px 14px;\n}\n\n.rl-tcard-title-row {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  flex-wrap: wrap;\n  gap: 8px;\n}\n\n.rl-tcard-name {\n  font-size: 15px;\n  font-weight: 650;\n  margin: 0;\n}\n\n.rl-tcard-desc {\n  font-size: 12px;\n  line-height: 1.55;\n  color: var(--rl-text2);\n  margin: 0;\n}\n\n.rl-badge {\n  font-size: 10.5px;\n  border-radius: 999px;\n  padding: 2px 8px;\n  border: 1px solid var(--rl-border);\n  background: var(--rl-surface2);\n  white-space: nowrap;\n}\n\n.rl-badge-strong {\n  border-color: var(--rl-brand);\n  color: var(--rl-brand);\n}\n\n.rl-tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 4px;\n}\n\n.rl-tag {\n  font-size: 10px;\n  color: var(--rl-text2);\n  background: var(--rl-surface2);\n  border: 1px solid var(--rl-border);\n  border-radius: 4px;\n  padding: 1px 6px;\n}\n\n.rl-tcard-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 8px;\n  margin-top: auto;\n  padding-top: 4px;\n}\n\n.rl-tcard-version {\n  font-size: 10px;\n  color: var(--rl-text2);\n}\n\n/* ---------- source view ---------- */\n\n.rl-sourcepane {\n  overflow-y: auto;\n  padding: 1px 4px 20px 1px;\n}\n\n.rl-source-head {\n  display: flex;\n  align-items: flex-start;\n  justify-content: space-between;\n  gap: 12px;\n  margin-bottom: 10px;\n}\n\n.rl-source-actions {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  flex-wrap: wrap;\n  margin-bottom: 10px;\n}\n\n.rl-source-dirty { font-size: 11px; color: var(--rl-warn); }\n.rl-source-failed { font-size: 11px; color: var(--rl-error); }\n\n.rl-code {\n  width: 100%;\n  flex: 1;\n  height: 52vh;\n  min-height: 320px;\n  resize: vertical;\n  border: 1px solid var(--rl-border);\n  border-radius: 9px;\n  background: var(--rl-surface);\n  color: var(--rl-text);\n  padding: 12px 14px;\n  font-family: ui-monospace, 'Cascadia Code', 'SFMono-Regular', Consolas, 'Liberation Mono', monospace;\n  font-size: 12px;\n  line-height: 1.55;\n  white-space: pre;\n  overflow: auto;\n  outline: none;\n  tab-size: 2;\n}\n\n.rl-code:focus { border-color: var(--rl-brand); }\n\n.rl-log {\n  margin-top: 10px;\n  font-size: 11.5px;\n  color: var(--rl-text2);\n}\n\n.rl-log summary {\n  cursor: pointer;\n  user-select: none;\n  padding: 2px 0;\n}\n\n.rl-log pre {\n  margin: 6px 0 0;\n  padding: 10px 12px;\n  max-height: 280px;\n  overflow: auto;\n  white-space: pre-wrap;\n  overflow-wrap: anywhere;\n  background: var(--rl-surface);\n  border: 1px solid var(--rl-border);\n  border-radius: 8px;\n  font-family: ui-monospace, Consolas, monospace;\n  font-size: 11px;\n  line-height: 1.5;\n  color: var(--rl-text);\n}\n\n/* ---------- narrower windows ---------- */\n\n@media (max-width: 1080px) {\n  .rl-root {\n    overflow: auto;\n  }\n\n  .rl-workspace {\n    grid-template-columns: minmax(0, 1fr);\n    grid-auto-rows: auto;\n    overflow-y: auto;\n    height: auto;\n    flex: none;\n  }\n\n  .rl-editpane,\n  .rl-sourcepane {\n    overflow: visible;\n  }\n\n  .rl-scroll {\n    overflow: visible;\n    padding-bottom: 4px;\n  }\n\n  .rl-preview {\n    height: 70vh;\n    min-height: 380px;\n  }\n\n  .rl-gallery {\n    overflow: visible;\n    height: auto;\n  }\n}\n\n@media (max-width: 760px) {\n  .rl-root {\n    padding-left: 14px;\n    padding-right: 14px;\n  }\n\n  .rl-tabs {\n    order: 5;\n    width: 100%;\n    justify-content: space-between;\n  }\n\n  .rl-top-actions {\n    width: 100%;\n    justify-content: flex-start;\n    margin-left: 0;\n  }\n\n  .rl-grid2 {\n    grid-template-columns: minmax(0, 1fr);\n  }\n\n  .rl-grid2 > .rl-field {\n    grid-column: span 1 !important;\n  }\n}\n";

// client/src/App.jsx
var import_jsx_runtime6 = require("react/jsx-runtime");
function overviewNeedsCompile(o) {
  if (!o) return false;
  const lc = o.lastCompile;
  return !lc || lc.atRev !== o.rev;
}
function ResumeApp() {
  const [overview, setOverview] = (0, import_react6.useState)(null);
  const [draft, setDraft] = (0, import_react6.useState)(null);
  const [view, setView] = (0, import_react6.useState)("edit");
  const [loadError, setLoadError] = (0, import_react6.useState)("");
  const [saving, setSaving] = (0, import_react6.useState)("saved");
  const [compiling, setCompiling] = (0, import_react6.useState)(false);
  const [compileError, setCompileError] = (0, import_react6.useState)("");
  const [error, setError] = (0, import_react6.useState)("");
  const [notice, setNotice] = (0, import_react6.useState)("");
  const [conflict, setConflict] = (0, import_react6.useState)(null);
  const [source, setSource] = (0, import_react6.useState)("");
  const [sourceDirty, setSourceDirty] = (0, import_react6.useState)(false);
  const [sourceLoading, setSourceLoading] = (0, import_react6.useState)(false);
  const overviewRef = (0, import_react6.useRef)(null);
  const revRef = (0, import_react6.useRef)(0);
  const draftRef = (0, import_react6.useRef)(null);
  const dirtyRef = (0, import_react6.useRef)(false);
  const savingRef = (0, import_react6.useRef)(false);
  const blockedRef = (0, import_react6.useRef)(false);
  const saveTimerRef = (0, import_react6.useRef)(null);
  const compileBusyRef = (0, import_react6.useRef)(false);
  const compileAgainRef = (0, import_react6.useRef)(false);
  const viewRef = (0, import_react6.useRef)("edit");
  const sourceRef = (0, import_react6.useRef)("");
  const sourceDirtyRef = (0, import_react6.useRef)(false);
  const sourceBaseRevRef = (0, import_react6.useRef)(0);
  const noticeTimerRef = (0, import_react6.useRef)(null);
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
    if (compileBusyRef.current) {
      compileAgainRef.current = true;
      return;
    }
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
      if (compileAgainRef.current) {
        compileAgainRef.current = false;
        setTimeout(() => {
          void runCompile();
        }, 50);
      }
    }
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
  (0, import_react6.useEffect)(() => {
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
  (0, import_react6.useEffect)(() => {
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
  (0, import_react6.useEffect)(() => {
    if (!overview) return void 0;
    if (!overviewNeedsCompile(overview)) return void 0;
    const timer = setTimeout(() => {
      void runCompile();
    }, 300);
    return () => clearTimeout(timer);
  }, [overview?.rev, overview?.lastCompile?.atRev, overview?.sourceMode]);
  (0, import_react6.useEffect)(() => {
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
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-root", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("style", { children: styles_default }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-loading", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("h1", { children: "无法打开简历工作台" }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("p", { children: loadError })
      ] })
    ] });
  }
  if (!overview || !draft) {
    return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-root", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("style", { children: styles_default }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "rl-loading", children: "正在加载简历工作台…" })
    ] });
  }
  const activeTemplate = overview.templates.find((t) => t.id === overview.activeTemplateId);
  const lc = overview.lastCompile;
  const needsCompile = overviewNeedsCompile(overview);
  const compileBlocked = Boolean(compileError) && needsCompile;
  const busyForPreview = needsCompile && !compileBlocked;
  const pdfSrc = lc && lc.ok ? apiPath(`/pdf?v=${encodeURIComponent(String(lc.pdfRev ?? ""))}`) : null;
  const pdfDownload = lc && lc.ok ? apiPath(`/pdf?download=1&v=${encodeURIComponent(String(lc.pdfRev ?? ""))}`) : null;
  let compileLabel = "";
  if (compileBlocked) compileLabel = "编译请求失败";
  else if (compiling || needsCompile) compileLabel = "编译中…";
  else if (!lc) compileLabel = "未编译";
  else if (lc.ok) compileLabel = `PDF 已更新 · ${lc.pages == null ? "–" : lc.pages} 页`;
  else compileLabel = "编译失败";
  let saveLabel = "已保存";
  if (saving === "saving") saveLabel = "保存中…";
  else if (saving === "dirty") saveLabel = "有未保存的修改";
  else if (saving === "error") saveLabel = "保存失败";
  return /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-root", children: [
    /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("style", { children: styles_default }),
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("header", { className: "rl-topbar", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-brand", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: "rl-brand-mark", children: /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(ResumeMark, { size: 22 }) }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-brand-text", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "rl-title", children: "LaTeX 简历工作台" }),
          /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-subtitle", children: [
            activeTemplate ? activeTemplate.name : overview.activeTemplateId,
            overview.sourceMode === "forked" ? " · 独立源码" : ""
          ] })
        ] })
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("nav", { className: "rl-tabs", role: "tablist", "aria-label": "简历工作台视图", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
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
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-top-actions", children: [
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-status", title: "简历数据的保存状态", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: saving === "error" ? "rl-dot rl-dot-error" : "rl-dot" }),
          saveLabel
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-status", title: "XeLaTeX 的编译状态", children: [
          /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { className: compileBlocked || lc && lc.ok === false && !needsCompile ? "rl-dot rl-dot-error" : compiling || needsCompile ? "rl-dot rl-dot-busy" : "rl-dot rl-dot-ok" }),
          compileLabel
        ] }),
        /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "button",
          {
            type: "button",
            className: "rl-btn",
            disabled: compiling,
            title: "用当前内容重新编译 PDF（安装好 XeLaTeX 后也点这里）",
            onClick: () => {
              setCompileError("");
              setError("");
              void runCompile();
            },
            children: "重新编译"
          }
        ),
        pdfDownload ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
          "a",
          {
            className: "rl-btn rl-btn-primary",
            href: pdfDownload,
            download: true,
            title: needsCompile ? "正在编译：导出的是上一版 PDF" : "导出当前 PDF",
            children: "导出 PDF"
          }
        ) : /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "rl-btn rl-btn-primary", disabled: true, children: "导出 PDF" })
      ] })
    ] }),
    overview.engine && overview.engine.available === false ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-banner rl-banner-warn", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "没有找到本机 XeLaTeX，暂时无法编译 PDF。请安装 TeX Live / MiKTeX / TinyTeX，或设置环境变量 DSH_RESUME_XELATEX。" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "rl-btn", onClick: () => {
        setCompileError("");
        void runCompile();
      }, children: "重新检测并编译" })
    ] }) : null,
    compileBlocked ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-banner rl-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("span", { children: [
        "编译请求失败：",
        compileError
      ] }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "rl-btn", onClick: () => {
        setCompileError("");
        setError("");
        void runCompile();
      }, children: "重试编译" })
    ] }) : null,
    error ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-banner rl-banner-error", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: error }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "rl-banner-close", onClick: () => setError(""), children: "关闭" })
    ] }) : null,
    conflict ? /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("div", { className: "rl-banner rl-banner-warn", role: "alert", children: [
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("span", { children: "内容已在别处更新（例如你在 DSH 对话里让模型改了简历）。你在这里还有未保存的修改。 请先复制需要保留的文字，再载入最新版本。" }),
      /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("button", { type: "button", className: "rl-btn", onClick: loadLatest, children: "载入最新版本" })
    ] }) : null,
    notice ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)("div", { className: "rl-toast", role: "status", children: notice }) : null,
    /* @__PURE__ */ (0, import_jsx_runtime6.jsxs)("main", { className: "rl-main", children: [
      view === "edit" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        EditView,
        {
          draft,
          overview,
          changeDraft,
          pdfSrc,
          compiling,
          needsCompile: busyForPreview,
          onGoSource: () => navigate("source"),
          onResetSource: resetSource,
          onLoadSample: () => resetResume("sample"),
          onClear: () => resetResume("blank")
        }
      ) : null,
      view === "gallery" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        Gallery,
        {
          templates: overview.templates,
          activeTemplateId: overview.activeTemplateId,
          forked: overview.sourceMode === "forked",
          onUse: useTemplate,
          onBack: () => navigate("edit")
        }
      ) : null,
      view === "source" ? /* @__PURE__ */ (0, import_jsx_runtime6.jsx)(
        SourceView,
        {
          overview,
          source,
          sourceDirty,
          sourceLoading,
          compiling,
          needsCompile: busyForPreview,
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
var import_jsx_runtime7 = require("react/jsx-runtime");
var PANEL_ID = "dsh-resume-latex";
function SidebarIcon({ size = 18, active = false }) {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(
    "span",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: active ? 1 : 0.84
      },
      children: /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ResumeMark, { size })
    }
  );
}
function MainPanel() {
  return /* @__PURE__ */ (0, import_jsx_runtime7.jsx)(ResumeApp, {});
}
var name = "dsh-resume-latex-client";
var inject = ["slots"];
function apply(ctx) {
  ctx.slots.inject("main", () => ctx.slots.register({
    name: "main",
    key: PANEL_ID
  }, MainPanel));
  ctx.slots.inject("sidebar.panellist", () => ctx.slots.register({
    name: "sidebar.panellist",
    id: PANEL_ID,
    order: 2,
    label: () => "简历"
  }, SidebarIcon));
}

    return module.exports;
  }
});
