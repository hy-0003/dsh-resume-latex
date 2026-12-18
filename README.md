# 简墨 · LaTeX 简历工作台（dsh-resume-latex）

简墨（Jianmo）是 DeepSeek Harness 里的 LaTeX 简历工作台：不会 LaTeX 也能像填表一样选模板、改内容、看实时 PDF；懂 LaTeX 的人可以打开源码直接改。内部包名仍为 `dsh-resume-latex`，已有数据和工具名不变。

当前版本 **1.0.1**：**5 个中文模板、表单编辑、DSH 对话改稿、本机 XeLaTeX 编译、源码高级模式**。内容全部保存在本机，没有账号、上传或云编译。

仓库：[github.com/hy-0003/dsh-resume-latex](https://github.com/hy-0003/dsh-resume-latex)

![简墨 · 墨蓝经典模板的简历预览](templates/ink-classic/preview.png)

## 功能

- **5 个中文 LaTeX 简历模板**：一个统一的数据结构 `resume.json` 驱动全部模板，切换模板不丢内容。
- **模板库**：卡片 + 第一页预览图 + 标签筛选。模板可选：单栏、双栏、学术、ATS、极简、校招、社招等。
- **结构化编辑器**：基本信息、教育、工作/实习、项目、技能、奖项、自定义模块；模块可增删、拖动或用上下按钮排序、可隐藏；条目可增删/排序；要点支持 `**加粗**` 与 `[文字](https://链接)`。
- **实时 PDF 预览 + 导出**：保存后自动用本机 XeLaTeX 编译，右侧显示 PDF；一键「导出 PDF」（文件名 `<姓名>-简历.pdf`）。打字时先只保存不编译；停手约 1.8 秒后才重新编译，也可以随时点「重新编译」。
- **「DSH 执笔」：面板里的简历对话**：标签页里直接和 DSH 当前默认模型多轮聊天。发送后，Host 把当前简历 JSON 和「我的素材」一起交给 DSH 的模型，模型返回回复与完整的新简历 JSON；简墨校验后用 `expectedRev` 写回同一份 `resume.json` 并重新编译。对话只留在简墨面板里（本机 localStorage），**不会新建工作区里的 DSH 会话**，也不会向普通会话注入提示。写了一半的提示词、对话记录和正在进行的请求由模块级状态保存：切到模板库、源码或其他 DSH 会话再回来，输入不会丢，已经发出的请求会继续跑并显示回复。
- **长期记忆（后台）**：本机 `profile.md` 是用户授权给 DSH 的求职素材，每次「执笔」对话都会作为上下文发给模型；普通 DSH 会话里仍可用 `resume_latex_set_profile` 工具维护它。DSH 不会自动读取你其他会话的隐私内容；面板不展示这份素材。
- **LaTeX 源码模式**：查看当前生成的 `main.tex`、在页面里直接编辑、保存后成为「独立源码版本」并编译；可导出 `.tex` 拿去 Overleaf 或 VS Code 打开；可恢复由模板重新生成（旧源码自动归档到本机）。
- **模板作者规范**：模板目录 = `template.json` + `main.tex` + 预览图。详见 [docs/template-format.md](docs/template-format.md) 与 [docs/UPLOAD.md](docs/UPLOAD.md)。

## 和别的简历插件有什么不同

一句话：**别人多数是「让 AI 帮你写简历」，简墨是「让不会 LaTeX 的人也能用真正的 LaTeX 模板做简历」，同时让懂 LaTeX 的人不被困在表单里。**

- **真正的 LaTeX 排版**：模板是完整可编译的 XeLaTeX 源码，PDF 由 LaTeX 生成；不是 HTML/CSS 或 Word 模拟出来的排版。可导出 `.tex` 拿去 Overleaf / VS Code，不被工具锁死。
- **一套数据，五套版式**：`resume.json` 同时驱动全部模板；在模板库点一下即换模板，不重写内容、不丢内容。
- **双轨编辑**：非技术用户可以填表 + 在简墨里对 DSH 说一句话；会 LaTeX 的人在同一个面板看源码、改、编译、恢复模板生成。手改会另存为独立版本，不污染模板。
- **直接使用 DSH 的模型**：「DSH 执笔」通过 DSH 的 `llm` / 默认模型设置工作，改的是同一份 `resume.json`，不是「复制一段让 AI 改写再粘贴回来」；写入带版本校验，面板自动刷新并重新编译。
- **本机优先**：简历文件、模板、编译都在本机；无账号、无云编译、无上传。模板和规范都在仓库里，可以自己加模板。

现在的不足也要说清楚：模板只有 5 个、没有照片字段、不支持任意第三方 LaTeX 模板直接变成表单、需要本机装 TeX。真正的长期优势会是「高质量中文 LaTeX 模板库 + 普通人也觉得顺滑的体验 + LaTeX 作者愿意贡献的模板规范」；单有源码模式还不够。

## 当前状态（MVP）

- 面向 **DSH Desktop 0.3.0-rc.4**，在 Windows 上开发与实测；`engines.dsh` 声明 `>=0.3.0-rc.4 <0.4.0-0`。
- 编译需要本机有 **XeLaTeX**（开发机用 TeX Live 2026 实测），插件会自动探测 `xelatex` 并编译。
- 还没做「一键装 TeX」：换一台没有 TeX 的电脑，请先安装 TeX Live / MiKTeX / TinyTeX，或把环境变量 `DSH_RESUME_XELATEX` 设成 `xelatex.exe` 的完整路径。

## 安装

市场收录后，可以在 DSH 的「插件」页搜索 **简墨** 安装。收录前也可以直接从 GitHub Release 安装：

```powershell
dsh plugin --profile <你的 profile> add https://github.com/hy-0003/dsh-resume-latex/releases/download/v1.0.1/dsh-resume-latex-1.0.1.tgz
```

也可以在 [Releases](https://github.com/hy-0003/dsh-resume-latex/releases) 下载 `.tgz`，在「插件」页 →「添加插件」里选择它。构建过的 `client.js` 已包含在包里，使用者不需要自己运行 esbuild。安装/更新后按 DSH 提示重启或刷新。

## 怎么用

1. 打开 DSH，左侧边栏会看到新的 **「简墨」** 图标（在「插件」「市场」旁边）。点它进入工作台。
2. 第一次打开会载入一份虚构的示例简历（林知远 / 前端开发工程师），直接改就行。
3. 左边填内容——改完约 0.65 秒自动保存；连续打字时先不编译，停手约 1.8 秒后才重新编译；右边看 PDF 预览。
4. 想换版式：点顶部的 **「模板库」**，用标签筛选，选一个模板点「使用」。
5. 想加模块：左边列表最下方有 **「＋ 添加模块」**，可加教育、实习、项目、技能、奖项、自定义等模块。
6. 想让 DSH 写/改：点顶部 **「DSH 执笔」**，在对话框里写一句请求并发送（Enter 或「发给 DSH」）。回复会直接显示在同一页里，可以继续追问；需要改简历时它会返回完整的新简历，简墨自动写回并重新编译，切回「编辑简历」就能看到最新内容。例如：
   - 「把我的简历第二段实习的第一个要点改成 STAR 写法，带量化结果」
   - 「把个人简介压缩到三句话以内」
   - 「换到『深蓝侧栏』模板，然后把我新加的项目经历也排进去」
   - 「看看当前 LaTeX 源码的第一页有没有排版问题」
7. 想让 DSH 记得你：普通 DSH 会话里可以对 DSH 说「记住：……」，让它用 `resume_latex_set_profile` 把真实经历/技能/求职偏好追加到本机 `profile.md`。之后「DSH 执笔」的每次对话都会把这份素材作为上下文（这份记忆不显示在面板里）。
8. 导出：点右上角 **「导出 PDF」**；或在 **「LaTeX 源码」** 页点「导出 .tex」。
9. 高级模式：**「LaTeX 源码」** 页可直接编辑 `.tex`。点「保存并编译」后，这会成为「独立源码版本」，之后表单修改只保存数据、不会改变这份源码生成的 PDF。想回到模板生成：点「恢复模板」（当前手改版归档到 `archives/`）。

> 中文提示：截图里如果显示主题是英文/中文都不影响；插件界面目前是中文。

## 五个内置模板

| id | 名称 | 版式与适用 |
|---|---|---|
| `ink-classic` | 墨蓝经典 | 单栏、衬线风格、深蓝标题配细线；通用、校招、国央企。当前默认模板 |
| `jade-minimal` | 青瓷极简 | 单栏、青瓷色竖条、左对齐留白；产品、运营、设计、技术 |
| `navy-sidebar` | 深蓝侧栏 | 双栏：左侧深蓝通栏放联系方式、技能、荣誉；右侧主栏写经历；经历较丰富时好用 |
| `academic-maroon` | 学术墨韵 | 单栏、绛红、带编号章节；考研复试、科研申请、教育类岗位 |
| `mono-ats` | 黑白 ATS | 纯黑白、无图标、无装饰的单栏；网申、机筛、朴素风格 |

示例内容中的电话、邮箱、公司、项目均为虚构占位。模板的 `main.tex` 是完整可读的 XeLaTeX 源码，可自行复制修改（新模板规范见 [docs/template-format.md](docs/template-format.md)）。

## DSH 工具

安装后 Agent 会看到这些工具（都操作同一份 `resume.json` / 源码）：

| 工具 | 作用 |
|---|---|
| `resume_latex_get` | 读取当前简历 JSON、版本、当前模板与模式，以及「我的素材」`profile` |
| `resume_latex_list_templates` | 列出可用模板 |
| `resume_latex_set` | 用修改后的完整简历 JSON 替换（先读再写，`expectedRev` 必填）；保存后自动编译 |
| `resume_latex_set_template` | 切换模板（会归档手改源码并重新生成；`expectedRev` 必填），自动编译 |
| `resume_latex_compile` | 只编译当前状态，返回页数、耗时、导出路径或错误行 |
| `resume_latex_get_source` | 读取当前完整 LaTeX 源码 |
| `resume_latex_set_source` | 把手改源码保存为独立版本并编译（`expectedRev` 必填） |
| `resume_latex_reset_source` | 放弃独立源码，恢复模板生成并编译（`expectedRev` 必填） |
| `resume_latex_set_profile` | 写入/追加「我的素材」（`mode: append` 或 `replace`），供以后写简历时参考 |

工具返回 JSON 文本；编译失败会返回 `error`、`errorLines` 和日志尾部，便于 Agent 自己修。「DSH 执笔」不通过工具调用：它直接把当前简历 JSON 交给 DSH 当前默认模型，要求只返回一个 JSON 对象（`reply` + 可选的完整 `resume`），简墨再校验、写回并编译。模型偶尔不按 JSON 输出时，简墨会先静默地再做一次「格式修复」；如果仍解析不了，就把模型的自然语言回复正常显示、暂不改简历，**不会把 JSON 解析报错抛给用户**。Host 插件不再注册全局 system prompt，也不会给普通 DSH 会话预填任何内容。

## 数据都在哪

默认在 `%DSH_HOME%/resume-latex/`（可用环境变量 `DSH_RESUME_LATEX_DATA_DIR` 覆盖）：

```
resume.json            结构化简历数据（表单和 DSH 工具的共同源头）
profile.md             用户授权给 DSH 的长期求职记忆（每次 resume_latex_get 返回，不显示在面板）
state.json             rev 版本号、当前模板、源码模式、上次编译结果
resume.pdf             最近一次成功编译的稳定副本（预览与导出读取它，编译期间不会被删）
fork.tex               手改的独立 LaTeX 源码（存在且 sourceMode=forked 时使用）
builds\current\        编译工作目录：main.tex、main.log、main.pdf
exports\               导出的 PDF：<姓名>-简历.pdf
archives\              被恢复/切换模板时归档的独立源码 fork-时间戳.tex
```

- **XeLaTeX** 自动在 PATH 与常见安装目录（TeX Live / MiKTeX / TinyTeX）里查找。自定义路径用环境变量 `DSH_RESUME_XELATEX`。
- 编译参数包含 `-no-shell-escape`，不会让 LaTeX 执行系统命令；模板里也无需 shell-escape。
- 插件不联网；「DSH 执笔」使用的是你配置的 DSH 默认模型，因此会把当前简历 JSON、对话历史和「我的素材」发给该模型服务商（由 DSH 的模型设置决定）。

## 已知限制（诚实版）

- 只支持受控的 `resume.json` 数据模型与内置模板渲染，**不能把任意第三方 LaTeX 简历直接丢进来变成表单**。想加新模板请按规范改 `main.tex`。
- 没有照片上传（新模板/数据模型暂未包含头像字段）。
- 「像 Word 一样改」指的是**改内容**：表单/要点层面。不是拖拽自由排版；版式由模板决定。
- 源码模式和表单模式**不做双向同步**：手改源码后就作为独立版本，表单修改不再影响 PDF；恢复模板生成会归档手改源码。
- 页数/排版不会自动适配一页；内容多了会自然翻页。改模板 CSS/宏包要自己负责编译通过。
- 未做自动安装 TeX、未做云编译、未做公开模板商店/上传后台、未做账号与多人协作。
- 还没有「自动读取其他 DSH 会话作为记忆」：目前的长期记忆是本机 `profile.md` 这份明确授权的文本（面板不展示）；后续可再接 DSH 的 session search 或记忆插件。
- 「DSH 执笔」的对话记录只保存在当前浏览器的 localStorage；换浏览器或清掉本地数据后不会保留。每次发送都会等模型完整回复后才显示（不是流式输出）。刷新或关闭整个页面会中断正在进行的请求；只切换简墨视图或 DSH 会话不会。
- `navy-sidebar` 把 `skills`、`awards` 两类模块固定放在左侧深蓝栏，其余模块按你排的顺序放右侧。
- 模板预览图是示例简历的第一页（静态图），不是你的实时内容；实时内容看右侧 PDF。

## 常见问题

**编译失败「没有找到本机 XeLaTeX」**
→ 安装 TeX Live / MiKTeX / TinyTeX 后有 `xelatex` 在 PATH，或设置 `DSH_RESUME_XELATEX`；然后点右上角「重新编译」（面板每次读取状态都会重新探测，但不会自己替你再点一次编译）。

**编译失败、报某行 Undefined control sequence**
→ 切到「LaTeX 源码」看完整日志；一般是手改源码写错命令或用了未安装的宏包。把错误行改掉，或点「恢复模板」。表单模式下如果某段文字里有孤立的 `\`、`{`、`}` 等符号也会被转义，通常没问题；若仍失败请把日志尾部和内容发我。

**在面板有没保存的修改时，我又让 DSH 改了简历**
→ 顶部会出现冲突提示（表单修改和源码修改都算）。先复制需要保留的文字，再点「载入最新」。Agent 工具现在必须带 `expectedRev` 才能写入，版本对不上会被拒绝并返回最新状态，所以不会悄悄覆盖另一边的已保存内容；但「载入最新」会丢弃你本地未保存的文字，请先复制。

**点了保存但页面正在编译 / 切到别的侧栏页**
→ PDF 编译时，旧的成功 PDF 仍保留可查看/可导出（右上角会标注「编译中」）。表单内容 0.65 秒防抖保存，切回页面时如需立即落盘可等到「已保存」；源码修改不自动保存，离开「LaTeX 源码」页前请点「保存并编译」，或确认离开时的提示。

**为什么中文没有缺字方框？**
→ 模板用 `ctex` + Fandol 字体（`fontset=fandol`），随 TeX Live 一起安装，跨机器不依赖 Windows 的宋体/黑体；但也因此请使用完整 TeX Live 或带 ctex/Fandol 的 MiKTeX。

## 开发与测试

```powershell
pnpm install                 # 仅开发用：esbuild、react、jsdom 等
node scripts/build-client.mjs # 构建 client.js（改了 client/src 后必须）
node scripts/make-previews.mjs # 用示例简历重拍 5 张模板预览图（需 xelatex + pdftoppm）
node scripts/check-bundle.mjs  # 检查包结构与元数据
node --test test/unit.test.mjs # 数据结构 / 转义 / 模板渲染 / store
node --test --test-force-exit test/ui-smoke.test.mjs # 真实 client.js + 真 XeLaTeX 的 jsdom 集成测试
```

`ui-smoke.test.mjs` 会在无 `xelatex` 的机器上自动跳过。测试数据都在系统临时目录，不碰真实的 `DSH_HOME/resume-latex`。

目录结构：

```
dsh-resume-latex/
├─ index.js / lib/           Host 插件：store、路由、工具、LaTeX 编译
├─ shared/schema.js          表单/模板/测试共用的简历数据模型
├─ client/src/               React 客户端源码（构建为根目录 client.js）
├─ templates/<id>/           template.json + main.tex + preview.png
├─ samples/sample-resume.json 示例简历（全部为虚构内容）
├─ locale/zh.json, en.json   插件管理器里的标题与说明
├─ docs/template-format.md   模板规范
├─ docs/UPLOAD.md            投稿/审核流程
├─ scripts/                  构建、预览图、预检
└─ test/                     单元 + UI 集成测试
```

## 许可

MIT。模板的 `main.tex` 为本项目原创排版，欢迎按 MIT 使用和改；第三方模板若引用，请保留原作者许可与署名。

图标「简墨」中的「简」字轮廓取自 Noto Serif SC（SIL Open Font License 1.1），其余几何图形为本项目原创。
