import React from 'react';
import { ResumeApp } from './App.jsx';
import { ResumeMark } from './icons.jsx';

const PANEL_ID = 'dsh-resume-latex';

function SidebarIcon({ size = 18, active = false }) {
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: active ? 1 : 0.84,
      }}
    >
      <ResumeMark size={size} />
    </span>
  );
}

export const name = 'dsh-resume-latex-client';
export const inject = ['slots', 'uiWorkspace'];

export function apply(ctx) {
  const aiBridge = {
    /**
     * Open a new DSH conversation (in the current/most recent workspace) with
     * the prompt prefilled in its composer. startSession navigates to the
     * conversation and keeps any existing draft by appending with `append`.
     */
    askDSH(prompt) {
      const workspace = ctx.uiWorkspace;
      if (!workspace || typeof workspace.startSession !== 'function') {
        throw new Error('DSH 对话服务暂不可用。');
      }
      workspace.startSession(undefined, { prompt, whenDraftExists: 'append' });
    },
  };

  function MainPanel() {
    return <ResumeApp aiBridge={aiBridge} />;
  }

  // One left-rail entry that selects the full main-column workbench.
  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: PANEL_ID,
  }, MainPanel));

  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: PANEL_ID,
    order: 2,
    label: () => '墨简',
  }, SidebarIcon));
}
