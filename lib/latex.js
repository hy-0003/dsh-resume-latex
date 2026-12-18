/**
 * LaTeX helpers and the tiny template engine used by bundled templates.
 *
 * A template's `main.tex` is a complete XeLaTeX document containing EJS-like
 * tags:
 *   <%= expression %>   insert the LaTeX-escaped value of a JS expression
 *   <%- expression %>   insert the raw value (advanced, not escaped)
 *   <% code %>          run JavaScript (loops, conditionals, …)
 *
 * The data model is already normalized by shared/schema.js. The context seen
 * by a template exposes: resume, basics, sections (visible + non-empty),
 * allSections, extras, esc(), inline(), block(), url(), webLink(), mailLink(),
 * dateRange() and has().
 */

import { renderableSections } from '../shared/schema.js';

const LATEX_MAP = {
  '\\': '\\textbackslash{}',
  '&': '\\&',
  '%': '\\%',
  '$': '\\$',
  '#': '\\#',
  '_': '\\_',
  '{': '\\{',
  '}': '\\}',
  '~': '\\textasciitilde{}',
  '^': '\\textasciicircum{}',
};

/** Escape plain text for LaTeX body text. */
export function latexEscape(value) {
  if (value === undefined || value === null) return '';
  return String(value).replace(/[\\&%$#_{}~^]/g, (ch) => LATEX_MAP[ch]);
}

/** Escape a URL for use inside \href{…}. */
export function latexUrl(value) {
  return String(value ?? '')
    .trim()
    .replace(/\s+/g, '%20')
    .replace(/[\\%#&_{}]/g, (ch) => '\\' + ch)
    .replace(/~/g, '\\string~')
    .replace(/\^/g, '\\string^');
}

function normalizedUrl(value) {
  const s = String(value ?? '').trim();
  if (s === '') return '';
  if (/^(?:https?:\/\/|mailto:)/i.test(s)) return s;
  return `https://${s.replace(/^\/+/, '')}`;
}

/** Convert the inline Markdown subset (**bold**, [label](url)) to LaTeX. */
function markupToLatex(src) {
  let out = '';
  let i = 0;
  while (i < src.length) {
    const rest = src.slice(i);
    const bold = rest.match(/^\*\*([^\n]+?)\*\*/);
    if (bold) {
      out += `\\textbf{${markupToLatex(bold[1])}}`;
      i += bold[0].length;
      continue;
    }
    const link = rest.match(/^\[([^\]\n]+)\]\(([^)\s]+)\)/);
    if (link) {
      out += `\\href{${latexUrl(link[2])}}{${latexEscape(link[1])}}`;
      i += link[0].length;
      continue;
    }
    if (rest.startsWith('**')) {
      out += latexEscape('**');
      i += 2;
      continue;
    }
    if (rest.startsWith('[')) {
      out += '[';
      i += 1;
      continue;
    }
    let next = src.length;
    const b = src.indexOf('**', i);
    if (b >= 0) next = Math.min(next, b);
    const l = src.indexOf('[', i);
    if (l >= 0) next = Math.min(next, l);
    if (next === i) next = i + 1;
    out += latexEscape(src.slice(i, next));
    i = next;
  }
  return out;
}

/** One line of resume prose: newlines collapse to spaces, inline markup works. */
export function latexInline(value) {
  if (value === undefined || value === null) return '';
  const single = String(value).replace(/\r/g, '').replace(/\s*\n\s*/g, ' ');
  return markupToLatex(single);
}

/** Multiple paragraphs: each non-empty line becomes a LaTeX paragraph. */
export function latexBlock(value) {
  if (value === undefined || value === null) return '';
  return String(value)
    .replace(/\r/g, '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => markupToLatex(p))
    .join('\\par\n');
}

export function hasValue(value) {
  if (value === undefined || value === null) return false;
  if (Array.isArray(value)) return value.length > 0;
  return String(value).trim() !== '';
}

/** \href link whose visible text is the value as written by the user. */
export function webLink(value) {
  const display = String(value ?? '').trim();
  if (display === '') return '';
  return `\\href{${latexUrl(normalizedUrl(display))}}{${latexEscape(display)}}`;
}

export function mailLink(value) {
  const display = String(value ?? '').trim();
  if (display === '') return '';
  return `\\href{mailto:${latexUrl(display)}}{${latexEscape(display)}}`;
}

/** "2022.09 -- 2024.06" from a start/end pair, using an en dash in LaTeX. */
export function dateRange(start, end, separator = ' -- ') {
  return [start, end]
    .map((v) => String(v ?? '').trim())
    .filter(Boolean)
    .map(latexEscape)
    .join(separator);
}

/** Join non-empty bits (already LaTeX-safe raw strings are NOT escaped). */
export function joinNonEmpty(items, separator = '') {
  return (Array.isArray(items) ? items : []).filter((v) => String(v ?? '').trim() !== '').join(separator);
}

/** Build the data context given to a template. */
export function buildTemplateContext(resume, extra = {}) {
  const basics = resume.basics;
  const ctx = {
    resume,
    basics,
    extras: basics.extras,
    sections: renderableSections(resume),
    allSections: resume.sections,
    esc: latexEscape,
    inline: latexInline,
    block: latexBlock,
    url: latexUrl,
    has: hasValue,
    webLink,
    mailLink,
    dateRange,
    join: joinNonEmpty,
    ...extra,
  };
  return ctx;
}

const cache = new Map();

/**
 * Compile an EJS-like template source into a function(context) => LaTeX.
 * This deliberately executes template code: only bundled or reviewed
 * templates may be rendered here.
 */
export function compileLatexTemplate(source) {
  const hit = cache.get(source);
  if (hit) return hit;

  let body = "var __out = '';\nwith (ctx) {\n";
  let last = 0;
  const re = /<%([=-]?)([\s\S]*?)%>/g;
  let m;
  while ((m = re.exec(source)) !== null) {
    const literal = source.slice(last, m.index);
    if (literal) body += `__out += ${JSON.stringify(literal)};\n`;
    const mode = m[1];
    const content = m[2];
    if (mode === '=') body += `__out += __esc(${content});\n`;
    else if (mode === '-') body += `__out += String(${content} ?? '');\n`;
    else body += `${content}\n`;
    last = re.lastIndex;
  }
  const tail = source.slice(last);
  if (tail) body += `__out += ${JSON.stringify(tail)};\n`;
  body += '}\nreturn __out;\n';

  let fn;
  try {
    // eslint-disable-next-line no-new-func
    fn = new Function('ctx', '__esc', body);
  } catch (error) {
    throw new Error(`模板语法错误：${error instanceof Error ? error.message : String(error)}`);
  }
  cache.set(source, fn);
  return fn;
}

/**
 * Templates are written with one tag/statement per line for readability.
 * Blank lines and lines that contain only template tags carry no literal
 * LaTeX; dropping them keeps loops from injecting accidental paragraph
 * breaks. Use \par (or latexBlock via <%= block(…) %>) for real paragraph
 * breaks inside a template.
 */
export function trimTemplateLayout(source) {
  let out = '';
  for (const line of String(source).replace(/\r\n?/g, '\n').split('\n')) {
    if (line.trim() === '') continue; // blank source line: layout only
    const hasOutputTag = /<%[=-]/.test(line);
    const literal = line.replace(/<%(=|-)?[\s\S]*?%>/g, '');
    if (!hasOutputTag && literal.trim() === '') {
      // A line holding only <% … %> control code: keep the code, drop its
      // newline (a space keeps adjacent tokens apart) so it adds no paragraph.
      out += `${line} `;
    } else {
      out += `${line}\n`;
    }
  }
  return out;
}

/** Render a resume through a template's main.tex source. */
export function renderResumeTex(templateSource, resume, extra = {}) {
  const ctx = buildTemplateContext(resume, extra);
  const fn = compileLatexTemplate(trimTemplateLayout(templateSource));
  return fn(ctx, latexEscape);
}
