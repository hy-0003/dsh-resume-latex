import React, { useState } from 'react';
import { errorText } from './api.js';

function withToolReminder(request) {
  return [
    '【墨简 · LaTeX 简历】请使用 resume_latex_* 工具处理我的简历：先调用 resume_latex_get 读取当前简历、rev 和「我的素材」(profile)，再按需修改；resume_latex_set 写回完整简历时必须带 expectedRev。不要编造我未提供的经历、数字、证书或时间；缺少关键信息先问我。',
    '',
    request,
  ].join('\n');
}

/** DSH composer: a small heading, one line of guidance, and one dialog box. */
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
      <div className="rl-assist-wrap">
        <h1 className="rl-assist-title">让 DSH 执笔</h1>
        <p className="rl-assist-sub">告诉它你想怎么改。DSH 会直接读取并修改这份简历，发送后可在 DSH 对话里继续聊。</p>
        <form
          className="rl-chatbox"
          onSubmit={(e) => { e.preventDefault(); send(); }}
        >
          <textarea
            className="rl-chatinput"
            aria-label="给 DSH 的消息"
            rows={4}
            value={text}
            placeholder="比如：把第二段实习改成 STAR 写法，保留所有数字；或者按目标岗位的 JD 帮我调整重点。"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
          />
          <div className="rl-chatfoot">
            {error ? <span className="rl-chaterror" role="alert">{error}</span> : <span>Enter 发送 · Shift + Enter 换行</span>}
            <button type="submit" className="rl-btn rl-btn-primary" disabled={text.trim() === ''}>
              发给 DSH
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
