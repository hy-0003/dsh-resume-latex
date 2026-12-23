# 简墨 · LaTeX 简历工作台

[English](README.md) | 简体中文

[![npm version](https://img.shields.io/npm/v/dsh-resume-latex)](https://www.npmjs.com/package/dsh-resume-latex)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

简墨是 DeepSeek Harness（DSH）里一款本地优先的简历工作台：用表单编辑结构化内容，或在面板内向 DSH 助手提出修改要求，实时预览 PDF，最后导出真正的 LaTeX 简历。

![Meridian 模板预览](templates/meridian-modern/preview.png)

## 安装

```sh
dsh plugin --profile web add dsh-resume-latex
```

把 `web` 换成你的 DSH profile 名称，然后从左侧边栏打开 **简墨**。首次打开会载入一份虚构的示例简历。

环境要求：DSH `>=0.3.0-rc.4 <0.4.0-0`，以及本机安装的 XeLaTeX。Windows 上可使用 TeX Live、MiKTeX 或 TinyTeX；如果插件找不到 `xelatex.exe`，可通过环境变量 `DSH_RESUME_XELATEX` 指定完整路径。

## 功能

- **真正的 LaTeX 输出**：每款模板都是完整的 XeLaTeX 源码，可导出 PDF 或 `.tex`，继续在 Overleaf、VS Code 中编辑。
- **一份结构化数据**：`resume.json` 驱动全部模板，切换版式不丢内容；支持表单编辑与 LaTeX 源码编辑。
- **面板内的 DSH 对话**：让 DSH 当前配置的模型压缩、改写或重组简历。模型返回结构化数据，简墨校验版本后写回并重新编译。
- **本地优先**：简历数据、模板源码和编译出的 PDF 都保存在本机，不需要账号，也不使用云编译。

## 模板

内置 8 款 XeLaTeX 模板：3 款英文优先，5 款原有版式。

| 模板 | 版式 | 适合 |
| --- | --- | --- |
| **Atlas Serif** | 衬线正文、深绿细线、左对齐头部 | 研究、策略及通用行业岗位 |
| **Meridian** | 无衬线正文、深色头部色块、琥珀色点缀 | 软件、产品与技术岗位 |
| **Scholar CV** | 居中标题的学术 CV，支持自定义论文、教学等模块 | 研究及研究生申请 |
| **墨蓝经典** | 海军蓝衬线标题、单栏 | 校招、国央企及通用岗位 |
| **青瓷极简** | 青瓷色点缀、留白单栏 | 产品、设计及通用岗位 |
| **深蓝侧栏** | 深蓝通栏侧栏、双栏 | 经历较丰富的候选人 |
| **学术墨韵** | 绛红编号章节、学术风格 | 考研复试、科研、教育类岗位 |
| **黑白 ATS** | 纯黑白、无图标、单栏 | 网申与 ATS 机筛 |

## 快速上手

1. 在左侧填写简历，停手片刻会自动保存并在右侧重新编译 PDF。
2. 在 **模板库** 中切换版式，内容不会丢失。
3. 打开 **DSH 执笔** 标签页，让 DSH 配置的模型直接修改当前简历。
4. 导出 PDF，或打开 **LaTeX 源码** 直接编辑并重新编译。

## 数据与隐私

简历数据默认保存在 `${DSH_HOME}/resume-latex/`，可用环境变量 `DSH_RESUME_LATEX_DATA_DIR` 修改。简墨自身不上传简历；使用面板内对话时，当前简历 JSON、对话历史和已保存的素材会发送给 DSH 中配置的模型服务商。

## 环境要求与当前限制

- 在 Windows、DSH Desktop 与 TeX Live 2026 下开发测试；必须安装本机 XeLaTeX。
- 仅支持内置模板；不能把任意 LaTeX 模板导入表单，表单与手改源码之间也不做双向同步。
- 暂无照片字段，也不会自动把内容压到一页。
- **面板界面目前为中文**；英文简历内容与三款英文优先模板可正常使用。

模板规范与开发说明见 [docs/template-format.md](docs/template-format.md)。

## 开发

```sh
pnpm install
pnpm run build       # 修改 client/src 后重新构建 client.js
pnpm test            # 单元 + UI 冒烟测试；有 XeLaTeX 时运行完整 UI 测试
pnpm run check       # 包结构和模板预检
```

## 许可

[MIT](LICENSE)
