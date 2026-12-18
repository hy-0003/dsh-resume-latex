import React from 'react';
import { JIAN_GLYPH_PATH } from './jian-glyph.js';

/** 简墨 mark: a round ink seal with a cream 简 and a small cinnabar dot. */
export function ResumeMark({ size = 18 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      style={{ display: 'block', flex: 'none' }}
    >
      <circle cx="18" cy="18" r="14" fill="#1F2D36" />
      <g transform="translate(18 18) scale(0.86) translate(-18 -18)">
        <path d={JIAN_GLYPH_PATH} fill="#F8F1E4" />
      </g>
      <circle cx="29.4" cy="28.6" r="2.8" fill="#D65B44" />
    </svg>
  );
}

export function PlusIcon({ size = 14 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M8 3v10M3 8h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
