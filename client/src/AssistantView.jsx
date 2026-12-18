import React, { useState } from 'react';
import { errorText } from './api.js';

function withToolReminder(request) {
  return [
    '【墨简 · LaTeX 简历】请使用 resume_latex_* 工具处理我的简历：先调用 resume_latex_get 读取当前简历、rev 和「我的素材」(profile)，再按需修改；resume_latex_set 写回完整简历时必须带 expectedRev。不要编造我未提供的经历、数字、证书或时间；缺少关键信息先问我。',
    '',
    request,
  ].join('\n');
}

/** Minimal AI composer: one dialog box, nothing else. Sending opens a DSH chat with the prompt prefilled. */
export function AssistantView({ onAsk }) {
  const [text, setText] = useState('');
  const [error, setError] = useState('');

  function send() {
    const request = text.trim();
    if (!request) return;
    setError('');
    try {
      const ok = onAsk(withToolReminder(request));
      if (ok === false) return;
      setText('');
    } catch (e) {
      setError(errorText(e));
    }
  }

  return (
    <div className="rl-assist">
      <form
        className="rl-chatbox"
        onSubmit={(e) => { e.preventDefault(); send(); }}
      >
        <textarea
          className="rl-chatinput"
          aria-label="给 DSH 的消息"
          rows={4}
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              send();
            }
          }}
        />
        <div className="rl-chatfoot">
          {error ? <span className="rl-chaterror" role="alert">{error}</span> : <span />}
          <button type="submit" className="rl-btn rl-btn-primary" disabled={text.trim() === ''}>
            发送
          </button>
        </div>
      </form>
    </div>
  );
}
