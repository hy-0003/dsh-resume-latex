import React, { useEffect, useRef, useState } from 'react';
import { errorText } from './api.js';

const STORAGE_KEY = 'jianmo.chat.v1';
const MAX_STORED_MESSAGES = 50;

function loadMessages() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    if (!Array.isArray(value)) return [];
    return value
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}

/** 「DSH 执笔」: an in-panel conversation that uses DSH's configured model directly. */
export function AssistantView({ onSend }) {
  const [messages, setMessages] = useState(loadMessages);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const busyRef = useRef(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-MAX_STORED_MESSAGES)));
    } catch {
      /* localStorage may be unavailable; the conversation still works in memory */
    }
  }, [messages]);

  useEffect(() => {
    const el = bottomRef.current;
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' });
  }, [messages.length, sending]);

  async function send() {
    const request = text.trim();
    if (!request || busyRef.current) return;
    const history = messages
      .filter((m) => m.role === 'user' || m.role === 'assistant')
      .slice(-16)
      .map((m) => ({ role: m.role, content: m.content }));
    const userMessage = { role: 'user', content: request };

    setError('');
    setText('');
    setMessages((prev) => [...prev, userMessage]);
    busyRef.current = true;
    setSending(true);
    try {
      const res = await onSend(request, history);
      if (res && res.ok) {
        let content = typeof res.reply === 'string' ? res.reply.trim() : '';
        if (!content) content = '好了。';
        if (res.changed && res.compileOk === false) {
          content += `\n\n（已更新简历，但 PDF 编译失败：${res.compileError || '请查看 LaTeX 源码页的日志'}）`;
        }
        setMessages((prev) => [...prev, { role: 'assistant', content, changed: res.changed === true }]);
      } else {
        setError((res && res.error) || 'AI 请求失败。');
        setText(request);
        setMessages((prev) => {
          const last = prev[prev.length - 1];
          if (last && last.role === 'user' && last.content === request) return prev.slice(0, -1);
          return prev;
        });
      }
    } catch (e) {
      setError(errorText(e));
      setText(request);
      setMessages((prev) => {
        const last = prev[prev.length - 1];
        if (last && last.role === 'user' && last.content === request) return prev.slice(0, -1);
        return prev;
      });
    } finally {
      busyRef.current = false;
      setSending(false);
    }
  }

  return (
    <div className="rl-assist">
      <div className="rl-assist-wrap">
        <div className="rl-assist-head">
          <h1 className="rl-assist-title">让 DSH 执笔</h1>
          {messages.length > 0 ? (
            <button type="button" className="rl-linkbtn" onClick={() => setMessages([])}>清空</button>
          ) : null}
        </div>
        <p className="rl-assist-sub">发送后可在 DSH 对话里继续聊。</p>

        {messages.length > 0 ? (
          <div className="rl-chatlog" role="log" aria-live="polite" aria-label="与 DSH 的对话">
            {messages.map((m, i) => (
              <div key={i} className={`rl-msg rl-msg-${m.role}`}>
                <div>{m.content}</div>
                {m.changed ? <span className="rl-msg-meta">已更新简历</span> : null}
              </div>
            ))}
            {sending ? <div className="rl-msg rl-msg-assistant rl-msg-thinking">正在写…</div> : null}
            <div ref={bottomRef} />
          </div>
        ) : null}

        <form
          className="rl-chatbox"
          onSubmit={(e) => { e.preventDefault(); void send(); }}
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
                void send();
              }
            }}
          />
          <div className="rl-chatfoot">
            {error ? <span className="rl-chaterror" role="alert">{error}</span> : <span>Enter 发送 · Shift + Enter 换行</span>}
            <button type="submit" className="rl-btn rl-btn-primary" disabled={sending || text.trim() === ''}>
              发给 DSH
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
