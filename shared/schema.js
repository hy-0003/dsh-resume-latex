/**
 * The shared resume data model.
 *
 * This module is imported by both the Host (Node) and the Client bundle, so it
 * must stay free of Node-only and browser-only APIs.
 *
 * One resume document:
 *   { schemaVersion, basics, sections }
 * Sections are ordered exactly as they appear in `sections`; templates render
 * visible sections that have content. Inline emphasis inside highlight strings
 * uses a tiny Markdown subset: **bold** and [label](https://url).
 */

export const SCHEMA_VERSION = 1;

export const BASIC_KEYS = [
  'name',
  'headline',
  'email',
  'phone',
  'location',
  'website',
  'github',
];

export const BASIC_FIELDS = [
  { key: 'name', label: '姓名', placeholder: '林知远', span: 1 },
  { key: 'headline', label: '求职意向 / 一句话定位', placeholder: '前端开发工程师', span: 1 },
  { key: 'email', label: '邮箱', placeholder: 'name@example.com', span: 1 },
  { key: 'phone', label: '电话', placeholder: '138-0000-0000', span: 1 },
  { key: 'location', label: '所在城市', placeholder: '上海', span: 1 },
  { key: 'website', label: '个人网站', placeholder: 'yourname.example.com', span: 1 },
  { key: 'github', label: 'GitHub', placeholder: 'github.com/yourname', span: 2 },
];

/** Every section type, its default heading and its item fields. */
export const SECTION_TYPES = [
  {
    type: 'summary',
    label: '个人简介',
    title: '个人简介',
    answer: '一段 2–4 行的自我介绍，说明你的定位和最强证据。',
    fields: [],
  },
  {
    type: 'education',
    label: '教育背景',
    title: '教育背景',
    answer: '学校、专业、学历与时间；可补充 GPA、主修课程、荣誉。',
    fields: [
      { key: 'school', label: '学校', placeholder: '华东理工大学', span: 2 },
      { key: 'major', label: '专业', placeholder: '计算机科学与技术', span: 1 },
      { key: 'degree', label: '学历', placeholder: '本科 / 硕士', span: 1 },
      { key: 'start', label: '开始', placeholder: '2020.09', span: 1 },
      { key: 'end', label: '结束', placeholder: '2024.06', span: 1 },
      { key: 'location', label: '城市', placeholder: '上海', span: 1 },
      { key: 'gpa', label: '成绩 / 排名', placeholder: '3.8 / 4.0（前 10%）', span: 1 },
    ],
  },
  {
    type: 'experience',
    label: '工作 / 实习经历',
    title: '实习经历',
    answer: '公司、岗位、地点、起止时间，以及用动词开头的成果要点。',
    fields: [
      { key: 'company', label: '公司 / 组织', placeholder: '星图科技有限公司', span: 2 },
      { key: 'role', label: '岗位', placeholder: '前端开发工程师', span: 1 },
      { key: 'location', label: '城市', placeholder: '上海', span: 1 },
      { key: 'start', label: '开始', placeholder: '2024.07', span: 1 },
      { key: 'end', label: '结束', placeholder: '至今', span: 1 },
    ],
  },
  {
    type: 'projects',
    label: '项目经历',
    title: '项目经历',
    answer: '项目名、你的角色、链接与时间；突出你负责的部分和结果。',
    fields: [
      { key: 'name', label: '项目名称', placeholder: 'ResumeLens 开源简历工具', span: 2 },
      { key: 'role', label: '角色', placeholder: '核心开发者', span: 1 },
      { key: 'link', label: '项目链接', placeholder: 'github.com/you/project', span: 1 },
      { key: 'start', label: '开始', placeholder: '2023.03', span: 1 },
      { key: 'end', label: '结束', placeholder: '2023.08', span: 1 },
    ],
  },
  {
    type: 'skills',
    label: '专业技能',
    title: '专业技能',
    answer: '按类别分组，如“前端：React / TypeScript / Vite”。',
    fields: [
      { key: 'label', label: '类别', placeholder: '前端', span: 1 },
      { key: 'value', label: '内容', placeholder: 'React / TypeScript / Vite', span: 2 },
    ],
  },
  {
    type: 'awards',
    label: '荣誉奖项',
    title: '荣誉奖项',
    answer: '奖项名称、颁发方与时间。',
    fields: [
      { key: 'title', label: '奖项', placeholder: '国家励志奖学金', span: 2 },
      { key: 'org', label: '颁发方', placeholder: '教育部', span: 1 },
      { key: 'date', label: '时间', placeholder: '2022.10', span: 1 },
    ],
  },
  {
    type: 'custom',
    label: '自定义模块',
    title: '自定义模块',
    answer: '任意标题 + 条目（校园经历、证书、论文、作品集……）。',
    fields: [
      { key: 'title', label: '标题', placeholder: '校学生会技术部部长', span: 2 },
      { key: 'subtitle', label: '副标题', placeholder: '组织 / 角色', span: 1 },
      { key: 'location', label: '城市', placeholder: '上海', span: 1 },
      { key: 'start', label: '开始', placeholder: '2021.09', span: 1 },
      { key: 'end', label: '结束', placeholder: '2023.06', span: 1 },
    ],
  },
];

/** Section types whose items carry a `highlights` array of bullet strings. */
export const BULLET_TYPES = new Set(['education', 'experience', 'projects', 'custom']);

const SECTION_BY_TYPE = new Map(SECTION_TYPES.map((d) => [d.type, d]));

export function sectionDef(type) {
  return SECTION_BY_TYPE.get(type) ?? SECTION_BY_TYPE.get('custom');
}

export function newId(prefix = 'sec') {
  const c = typeof globalThis !== 'undefined' ? globalThis.crypto : undefined;
  if (c && typeof c.randomUUID === 'function') return `${prefix}-${c.randomUUID().slice(0, 8)}`;
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function emptyBasics() {
  return {
    name: '',
    headline: '',
    email: '',
    phone: '',
    location: '',
    website: '',
    github: '',
    extras: [],
  };
}

export function emptyItem(type) {
  const item = {};
  for (const f of sectionDef(type).fields) item[f.key] = '';
  if (BULLET_TYPES.has(type)) item.highlights = [];
  return item;
}

export function createSection(type = 'custom') {
  const def = sectionDef(type);
  const section = {
    id: newId(),
    type: def.type,
    title: def.title,
    visible: true,
  };
  if (def.type === 'summary') section.text = '';
  else section.items = [emptyItem(def.type)];
  return section;
}

export function createEmptyResume() {
  return { schemaVersion: SCHEMA_VERSION, basics: emptyBasics(), sections: [] };
}

function isObj(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function str(v) {
  if (typeof v === 'string') return v;
  if (v === undefined || v === null) return '';
  return String(v);
}

function arr(v) {
  return Array.isArray(v) ? v : [];
}

/**
 * Coerce an untrusted JSON value into the canonical shape. Unknown fields are
 * dropped, strings are trimmed of surrounding whitespace, and malformed
 * subsections become empty ones. Throws only when the root is not an object.
 */
export function normalizeResume(input) {
  if (!isObj(input)) throw new Error('简历数据必须是一个 JSON 对象（resume）');
  const basicsIn = isObj(input.basics) ? input.basics : {};
  const basics = emptyBasics();
  for (const key of BASIC_KEYS) basics[key] = str(basicsIn[key]).trim();
  basics.extras = arr(basicsIn.extras)
    .filter(isObj)
    .map((e) => ({ label: str(e.label).trim(), value: str(e.value).trim() }));

  const usedIds = new Set();
  const sections = arr(input.sections)
    .filter(isObj)
    .map((raw, index) => {
      const def = SECTION_BY_TYPE.get(raw.type) ? sectionDef(raw.type) : SECTION_BY_TYPE.get('custom');
      let id = str(raw.id).trim();
      if (!id || usedIds.has(id)) id = newId();
      usedIds.add(id);
      const section = {
        id,
        type: def.type,
        title: str(raw.title).trim() || def.title,
        visible: raw.visible !== false,
      };
      if (def.type === 'summary') {
        section.text = str(raw.text);
        return section;
      }
      section.items = arr(raw.items)
        .filter(isObj)
        .map((rawItem) => {
          const item = emptyItem(def.type);
          for (const f of def.fields) item[f.key] = str(rawItem[f.key]).trim();
          if (BULLET_TYPES.has(def.type)) item.highlights = arr(rawItem.highlights).map((h) => str(h));
          return item;
        });
      return section;
    });

  return { schemaVersion: SCHEMA_VERSION, basics, sections };
}

/** True when a section would print something meaningful under its heading. */
export function sectionHasContent(section) {
  if (!isObj(section)) return false;
  if (section.type === 'summary') return str(section.text).trim() !== '';
  if (!Array.isArray(section.items)) return false;
  return section.items.some((item) => {
    if (!isObj(item)) return false;
    const def = sectionDef(section.type);
    if (def.fields.some((f) => str(item[f.key]).trim() !== '')) return true;
    return arr(item.highlights).some((h) => str(h).trim() !== '');
  });
}

/** Sections that templates should render: visible and non-empty. */
export function renderableSections(resume) {
  return arr(resume?.sections).filter((s) => s.visible !== false && sectionHasContent(s));
}

/** A safe filename stem for exports, e.g. "林知远-简历". */
export function resumeFileStem(resume) {
  const rawName = str(resume?.basics?.name).trim() || '我的';
  const safe = rawName.replace(/[\\/:*?"<>|\u0000-\u001f]/g, '').slice(0, 40) || '我的';
  return `${safe}-简历`;
}
