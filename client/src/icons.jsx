import React from 'react';

/** The bundle's mark: a navy page with a folded corner and a teal pen nib. */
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
      <rect x="8" y="4" width="20" height="28" rx="2.6" fill="#1F3A5F" />
      <path d="M28 8.5V11.5C28 12.6 27.1 13.5 26 13.5H23V6.5" fill="#3F6693" />
      <rect x="11.5" y="8.4" width="7.5" height="2" rx="1" fill="#F4F8FC" />
      <rect x="11.5" y="13.4" width="13" height="1.5" rx="0.75" fill="#A8C5E2" />
      <rect x="11.5" y="17.1" width="10.5" height="1.5" rx="0.75" fill="#A8C5E2" />
      <rect x="11.5" y="20.8" width="7.5" height="1.5" rx="0.75" fill="#A8C5E2" />
      <path d="M21.2 27.9L22.2 24.4L27.5 19.1L30.4 22L25.1 27.3L21.2 27.9Z" fill="#2E8B7D" />
      <path d="M26.3 20.3L29.2 23.2" stroke="#D5F2EB" strokeWidth="0.9" strokeLinecap="round" />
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
