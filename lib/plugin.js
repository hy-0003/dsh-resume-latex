/**
 * Host half of the LaTeX resume workbench.
 *
 * Registers the local HTTP API used by the Client panel and the agent tools
 * that edit the same resume data.
 */

import { ResumeStore } from './store.js';
import { registerRoutes } from './routes.js';
import { registerTools } from './tools.js';

export const name = 'dsh-resume-latex';
export const inject = ['tools', 'webServer'];

const RESUME_PROMPT = [
  '本机装有「墨简」LaTeX 简历工作台，并提供 resume_latex_* 工具。',
  '当用户提到简历、求职简历、写简历、改简历、简历排版或简历模板时，先调用 resume_latex_get 读取当前简历、rev 和「我的素材」（profile），再按需求使用这些工具：resume_latex_list_templates 看模板；resume_latex_set 写回完整修订后的简历 JSON（必须带上读取时的 expectedRev，并在保存前保留其他未改内容）；resume_latex_set_template 切模板；resume_latex_compile 单独重新编译；resume_latex_get_source / resume_latex_set_source / resume_latex_reset_source 处理手改的 LaTeX 源码。',
  '「我的素材」是用户授权长期保存的求职记忆：写简历或改简历前先读 profile 并优先引用其中真实经历、技能、成果和偏好，不要编造用户没有提供的经历、数字、证书或时间；缺少关键信息先问用户。用户说「记住……」「以后写简历用这个」时，可调用 resume_latex_set_profile 把求职相关的真实信息追加进去（不要记录密码、证件号等敏感信息）。',
  '用户在用墨简面板时看不到你的工具过程，只看到简历和 PDF 自动更新；完成后用简短的中文告诉用户改了什么、还有什么需要补充。改完后 resume_latex_set 会编译并刷新面板，不要重复调用 compile 除非需要。除非用户要求，不要在工作区创建与简历无关的文件。',
].join('\n');

export function apply(ctx, config) {
  const store = new ResumeStore(config && typeof config === 'object' ? config : {});
  ctx.effect(() => {
    const disposeRoutes = registerRoutes(ctx, store, ctx.logger ?? console);
    const disposeTools = registerTools(ctx, store);
    return () => {
      try {
        disposeRoutes?.();
      } catch {
        /* ignore */
      }
      try {
        disposeTools?.();
      } catch {
        /* ignore */
      }
    };
  }, 'resume-latex.routes-and-tools');

  // Make the model aware of the resume tools in every session (this section is
  // global and stays registered while the Host plugin is active). Optional
  // service: a Host without systemPrompt still gets tools and routes.
  ctx.inject(['systemPrompt'], (promptCtx) => {
    promptCtx.effect(
      () => promptCtx.systemPrompt.section({
        name: 'plugin:dsh-resume-latex',
        order: 1500,
        interpolate: false,
        text: RESUME_PROMPT,
      }),
      'resume-latex.system-prompt',
    );
  });
}
