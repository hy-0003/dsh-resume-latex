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
export const inject = ['slots'];

export function apply(ctx) {
  function MainPanel() {
    return <ResumeApp />;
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
    label: () => '简墨',
  }, SidebarIcon));
}
