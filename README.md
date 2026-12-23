# Jianmo · LaTeX Resume Workbench

[![npm version](https://img.shields.io/npm/v/dsh-resume-latex)](https://www.npmjs.com/package/dsh-resume-latex)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

English | [简体中文](README.zh-CN.md)

Jianmo (简墨) is a local-first resume workbench for DeepSeek Harness. Edit structured content in a form or ask the in-panel DSH assistant to revise it, preview the PDF live, then export a real LaTeX document.

![Meridian template preview](templates/meridian-modern/preview.png)

## Install

```sh
dsh plugin --profile web add dsh-resume-latex
```

Replace `web` with your DSH profile name. Then open **Jianmo** from the left sidebar. The first launch loads a fictional sample resume.

Requirements: DSH `>=0.3.0-rc.4 <0.4.0-0` and a local XeLaTeX installation. On Windows, TeX Live, MiKTeX or TinyTeX all work; set `DSH_RESUME_XELATEX` to the full path of `xelatex.exe` if it is not found automatically.

## What it does

- **Real LaTeX output.** Every template is a complete XeLaTeX source file. Export a PDF or the `.tex` source and keep working in Overleaf or VS Code.
- **One structured source.** `resume.json` drives every template. Switch layouts without retyping content; edit with a form or directly in the source.
- **In-panel DSH chat.** Ask the configured DSH model to shorten, rewrite or reorganize your resume. It returns validated resume data, which Jianmo saves with a revision check and recompiles.
- **Local-first by default.** Resume data, template sources and compiled PDFs stay on your machine. There is no account or cloud compiler.

## Templates

Eight XeLaTeX templates ship with Jianmo: three English-first layouts plus five established layouts.

| Template | Layout | Good for |
| --- | --- | --- |
| **Atlas Serif** | Editorial serif, deep-green rules, left-aligned header | Research, strategy, general industry |
| **Meridian** | Sans-serif, dark header band, amber accents | Software, product, technology |
| **Scholar CV** | Centred academic CV with tracked headings and custom sections | Research and postgraduate applications |
| **Ink Classic** · 墨蓝经典 | Navy serif accents, single column | General applications and campus recruiting |
| **Jade Minimal** · 青瓷极简 | Airy single column with jade accents | Product, design, general roles |
| **Navy Sidebar** · 深蓝侧栏 | Two columns with a navy sidebar | Candidates with varied experience |
| **Academic Maroon** · 学术墨韵 | Numbered academic sections in maroon | Graduate school, research, education |
| **Mono ATS** · 黑白 ATS | Monochrome, no icons, single column | ATS and online applications |

## Quick start

1. Fill in the form on the left. Jianmo saves after a short pause and recompiles the PDF on the right.
2. Switch templates from **Template gallery** without losing your content.
3. Open the **DSH chat** tab to revise content through the model configured in DSH.
4. Export the PDF, or open **LaTeX source** to edit and recompile the source directly.

## Data and privacy

Resume data lives in `${DSH_HOME}/resume-latex/` by default. You can change the directory with `DSH_RESUME_LATEX_DATA_DIR`. Jianmo does not send your resume anywhere itself; when you use the in-panel DSH chat, the current resume JSON, chat history and your saved profile notes go to the model provider configured in DSH.

## Requirements and current limits

- Tested on Windows with DSH Desktop and TeX Live 2026. Local XeLaTeX is required; Jianmo can detect a custom path through `DSH_RESUME_XELATEX`.
- Built-in templates only. The form does not import arbitrary LaTeX templates, and switching between form and manually edited source is one-way.
- No photo field yet, and page count is not automatically fitted to one page.
- The panel interface is currently in Chinese. English resume content and the three new English-first templates are fully supported.

For template authoring, see [docs/template-format.md](docs/template-format.md) (in Chinese).

## Development

```sh
pnpm install
pnpm run build       # rebuild client.js after changing client/src
pnpm test            # unit + UI smoke tests (XeLaTeX enables the full UI test)
pnpm run check       # bundle metadata and file preflight
```

## License

[MIT](LICENSE)
