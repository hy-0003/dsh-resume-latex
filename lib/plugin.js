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

}
