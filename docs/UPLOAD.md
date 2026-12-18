# 投稿一个模板（MVP 阶段：维护者审核制）

MVP 先不做账号和上传后台。模板都放在插件包的 `templates/` 里，由维护者审核后合并。
等这个项目有了公开的 GitHub 仓库，流程就是 PR；在那之前，把模板目录打包发给维护者也可以。

## 投稿文件

一个 `templates/<id>/` 文件夹，里面三样东西：

```
templates/<id>/
├─ template.json
├─ main.tex
└─ preview.png
```

（若模板还需图片/字体等资产，一起放进去；单文件 `main.tex` 最省事。格式与占位符见 [template-format.md](template-format.md)。）

## 投稿步骤（GitHub PR）

1. Fork 本仓库，新建分支：`template/<id>`。
2. 在 `templates/` 下新建文件夹 `<id>/`（小写连字符，如 `coral-modern`），在 `template.json` 里写清楚 name、description、tags、accent、version、author、license、order。
3. 用 `templates/ink-classic/main.tex` 做底改样式；不要修改 `shared/schema.js`（需要新字段请单独提 issue 讨论）。
4. 在本机跑：
   ```powershell
   node scripts/make-previews.mjs <id>
   node scripts/check-bundle.mjs
   node --test test/unit.test.mjs
   ```
   确保示例简历能编成 PDF、预览图更新成功。
5. 提交 PR，说明：版式特点、适合的岗位、你测试过的平台/TeX 版本、素材来源与许可。把 `preview.png` 一并提交。

或者：把 `templates/<id>/` 文件夹和一段说明发给维护者，由维护者审核后合并。

## 审核清单（维护者）

- [ ] 版权干净：模板自己的排版，或原许可允许再分发；保留原作者署名与许可
- [ ] `template.json` 元数据完整，id 唯一，描述不夸大
- [ ] 不使用 shell escape / 网络 / 模板目录外文件；没有可疑宏包
- [ ] 中文用 `ctex` + Fandol（或明确的开源自带字体），没有缺字
- [ ] 示例数据 1 页内（或溢出可解释），无严重 overfull
- [ ] 空字段/只有必填项也能编译
- [ ] 预览图与 `main.tex` 一致（重跑预览脚本确认）
- [ ] `check-bundle` 与测试通过
- [ ] `order` 排在合适位置，标签不重复造词（沿用现有标签优先）

## 上架之后（MVP 不做，记录一下）

后续如果做公开模板市场，还需要：模板上传/下载接口、PNG 预览、许可证字段展示、版本更新、举报/下架、以及**模板代码的沙箱编译**（目前模板引擎直接执行模板 JS，不能运行不信任的代码）。这一版不做这些。
