# 模板规范（MVP 1.1）

一个模板就是 `templates/` 下的一个文件夹：

```
templates/<template-id>/
├─ template.json   元数据（卡片、标签、排序、版本）
├─ main.tex        完整的 XeLaTeX 源文件，含模板占位符
└─ preview.png     用示例简历编译出的第一页预览（约 120 dpi）
```

可选文件（如模板需要的图片、字体）也可以放在同一目录；编译时插件会把它们复制到工作目录。MVP 内置模板均为单文件 `main.tex`。

## 1. `template.json`

```json
{
  "id": "ink-classic",
  "name": "墨蓝经典",
  "description": "深蓝衬线标题配细线分隔，稳重大方的单栏版式。适合校招、国央企和大多数通用岗位。",
  "tags": ["单栏", "通用", "校招", "社招"],
  "accent": "#1F3A5F",
  "version": "1.0.0",
  "author": "dsh-resume-latex",
  "license": "MIT",
  "paper": "A4",
  "language": "zh-CN",
  "order": 10
}
```

| 字段 | 必填 | 说明 |
|---|---|---|
| `id` | 是 | 小写字母、数字、连字符，必须等于文件夹名且全包唯一 |
| `name` | 是 | 模板卡片上显示的名称（简短清楚即可） |
| `description` | 是 | 一句话说明版式特点 + 适合什么岗位（卡片显示） |
| `tags` | 是 | 字符串数组，用于模板库标签筛选。常用：`单栏` `双栏` `侧栏` `通用` `校招` `社招` `极简` `技术` `产品` `学术` `考研` `科研` `ATS` `网申` |
| `accent` | 建议 | 模板主色 `#RRGGBB` |
| `version` | 建议 | 语义化版本；改了版式就升版本 |
| `author` / `license` | 建议 | 作者与许可（模板代码必须允许再分发） |
| `order` | 建议 | 模板库中的排序，越小越靠前（当前内置模板为 5–50） |
| `paper` / `language` | 可选 | 纸张用 `A4`；`language` 使用 BCP 47 代码（如 `zh-CN`、`en`）。`en` 模板的预览使用 `samples/sample-resume-en.json` 生成；模板仍应能渲染中文和英文内容 |

## 2. 简历数据模型

所有模板共用同一份 `resume.json`。根对象：

```jsonc
{
  "schemaVersion": 1,
  "basics": {
    "name": "林知远",
    "headline": "前端开发工程师",        // 求职意向 / 一句话定位
    "email": "…", "phone": "…", "location": "上海",
    "website": "…", "github": "…",
    "extras": [{ "label": "政治面貌", "value": "共青团员" }]
  },
  "sections": [ /* 顺序就是简历上模块的顺序 */ ]
}
```

`sections` 里每个模块：`{ id, type, title, visible, … }`。`visible: false` 不渲染；**空模块不渲染**（工具函数 `sections` 已经过滤好可见且有内容的模块）。类型与字段：

| `type` | 额外字段 | 条目 `items[]` 的字段 | 要点 `highlights[]` |
|---|---|---|---|
| `summary` | `text`（一段文字） | — | — |
| `education` | — | `school` `major` `degree` `start` `end` `location` `gpa` | 有 |
| `experience` | — | `company` `role` `location` `start` `end` | 有 |
| `projects` | — | `name` `role` `link` `start` `end` | 有 |
| `skills` | — | `label` `value` | 无 |
| `awards` | — | `title` `org` `date` | 无 |
| `custom` | — | `title` `subtitle` `location` `start` `end` | 有 |

- 所有字段都是字符串；缺失/空字符串表示未填，模板应优雅地跳过空项。
- 条目字段与要点都是**纯文本**。不要假设里面有 HTML 或 LaTeX。要点（以及简介、技能内容这些模板里调用了 `inline()`/`block()` 的长文字）支持下面的行内标记；公司、学校、职位、项目名等结构化短字段由模板用 `esc()` 输出，按纯文本处理。
- 要点 `highlights` 是字符串数组，支持：`**加粗**`、`[显示文字](https://example.com)`。其它 Markdown（标题、列表、代码）不支持。
- 模板只需负责排版：不要依赖 `sections` 中出现特定顺序；但可以像 `navy-sidebar` 那样按 `type` 选择把 skills/awards 放侧栏。
- 数据模型的代码定义在 `shared/schema.js`，新字段要先改那里，并在表单、模板、文档里一起加。

## 3. `main.tex` 模板语法

模板是真 LaTeX（默认 XeLaTeX）。它额外支持 EJS 风格标签：

| 标签 | 行为 | 何时用 |
|---|---|---|
| `<%= 表达式 %>` | 先按 LaTeX 规则转义再插入 | 普通文字：`<%= esc(s.title) %>` |
| `<%- 表达式 %>` | 原样插入（不转义） | 返回 LaTeX 的 helper：`<%- inline(h) %>`、`<%- block(s.text) %>`、`<%- webLink(url) %>`、`<%- dateRange(a,b) %>` |
| `<% 代码 %>` | 执行 JavaScript：`if`、`forEach`、`const` 等 | 循环 / 条件 |

> 重要：`inline()`、`block()`、`webLink()`、`mailLink()`、`dateRange()` 返回的是 **LaTeX 源码**，必须用 `<%- … %>` 原样插入；用 `<%= … %>` 会把命令再转义一次，PDF 里就会看到 `\textbf{…}` 字样。

**空白规则**（避免循环产生空段落）：源文件里的空行被忽略；**只包含 `<% … %>` 控制代码的行**会保留代码、去掉换行；其他行原样输出。需要段落分隔请用 `\par` 或 `block()`。

### 模板上下文（可直接使用的变量/函数）

| 名称 | 说明 |
|---|---|
| `resume` / `basics` | 归一化后的简历与基本信息 |
| `extras` | `basics.extras` 数组 |
| `sections` | **已过滤**：可见且有内容的模块；模板循环它即可 |
| `allSections` | 原始模块数组（含隐藏/空），一般不用 |
| `template` / `templates` | 当前模板元数据 / 全部模板元数据（很少需要） |
| `esc(v)` | LaTeX 正文转义（`& % $ # _ { } ~ ^ \`） |
| `inline(v)` | 单行：转义 + `**加粗**` + `[文字](url)` → `\textbf{}` / `\href{}{}`；换行压成空格 |
| `block(v)` | 多段：每个非空行转成 `\par` 分隔的段落（自动转义/行内标记） |
| `url(v)` | 只转义 URL 给 `\href{}` 用 |
| `has(v)` | 字符串非空 / 数组非空的判断（适合 `filter(has)`、`if (has(x))`） |
| `webLink(v)` | 返回 `\href{…}{…}`；无协议自动补 `https://`；空串返回空 |
| `mailLink(v)` | 返回 `mailto:` 的 `\href`；空串返回空 |
| `dateRange(a,b)` | `"2022.09 -- 2024.06"`；缺失的一侧自动省略；已转义 |
| `join(list, sep)` | 只拼非空项（很少用） |

> 在 JS 字符串里写反斜杠要写两个：`'\\contactsep'`。模板里 `\newcommand{\contactsep}{…}` 后，把它拼进 JS 数组时，若下一项直接是中文，要写成 `'\\contactsep{}'`（否则 TeX 会把控制序列名和中文黏在一起）。

### 一个能跑的最小片段

```latex
<% sections.forEach(function(s) { %>
\section*{<%= s.title %>}
<% if (s.type === 'summary') { %>
<%- block(s.text) %>
<% } else if (s.type === 'experience') { %>
<% s.items.forEach(function(item) { %>
{\bfseries <%= esc(item.company) %>}\hfill <%- dateRange(item.start, item.end) %>\par
<% if (item.highlights.some(has)) { %>\begin{itemize}
<% item.highlights.filter(has).forEach(function(h) { %>\item <%- inline(h) %>
<% }); %>\end{itemize}
<% } %>
<% }); %>
<% } %>
<% }); %>
```

直接学习内置模板：从 `templates/ink-classic/main.tex` 开始改最省事。

## 4. 写模板的硬性要求

- **只用 XeLaTeX**；中文必须用 `ctex` 的 `fontset=fandol`（或其它明确随 TeX Live 分发的开源字体）：
  ```latex
  \usepackage[UTF8,fontset=fandol]{ctex}
  ```
  不要依赖 Windows 的宋体、黑体或用户自装字体。
- 可用的常用宏包（本机 TeX Live 2026 已用）：`geometry`、`xcolor`、`fontawesome5`、`enumitem`、`titlesec`、`hyperref`、`graphicx`、`tabbing/tabularx`、`paracol`、`changepage`、`multicol`、`booktabs`、`tcolorbox`、`tikz`、`eso-pic`、`fancyhdr`、`setspace` 等。用新宏包前先在目标机上编译通过；TinyTeX 用户可能缺包。
- 编译使用 `-no-shell-escape`；模板不得写 `\write18`、不得联网、不得读取模板目录之外的本机文件。
- 模板代码会被直接执行（模板引擎用 `new Function`）。**当前只允许审核过的内置模板**，不要把陌生人上传的模板直接放进 `templates/` 就运行。
- 单个模板用示例数据编译应在 120 秒内完成（内置模板约 4–6 秒两遍）。不要写无限循环或需要交互的命令。
- A4、正文 10pt 左右、页边距别太小。中文示例和英文示例都应能编译；英文优先模板的预览使用英文示例，示例数据下最好 1 页。
- 用 `has(...)` 判空跳过缺失字段，别因为缺电话/链接就编译失败。
- 预览图用示例简历编译后截第一页：`node scripts/make-previews.mjs <id>`（需要 `xelatex` 和 `pdftoppm`）。它会覆盖 `templates/<id>/preview.png`。

## 5. 自测清单（提交前）

```powershell
node scripts/make-previews.mjs <id>   # 编译 + 重拍预览
node scripts/check-bundle.mjs         # 元数据/预览/包结构
node --test test/unit.test.mjs        # 所有模板都渲染示例且不泄漏 <%= … %>
```

并人工确认：

- [ ] `template.json` 的 id 与文件夹同名，描述/标签准确
- [ ] 示例数据、空白简历（全空字段）、只有必填项三种情况都能编译
- [ ] 中文字体不是缺字方框；链接可点击；加粗正常
- [ ] 页面无明显溢出（overfull）或只剩一行孤零零到第 2 页
- [ ] 没有修改共享数据模型，没有要别人装 Python 等额外依赖
- [ ] 附上许可（自己原创或有权再分发）
