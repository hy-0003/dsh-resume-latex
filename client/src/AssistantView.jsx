import React, { useEffect, useRef, useState } from 'react';
import {
  getChatState,
  subscribeChat,
  setChatDraft,
  clearChat,
  sendChatTurn,
} from './chatSession.js';

/** 「DSH 执笔」: an in-panel conversation that uses DSH's configured model directly. */
export function AssistantView({ onSend }) {
  const [chat, setChat] = useState(getChatState);
  const bottomRef = useRef(null);

  useEffect(() => subscribeChat(() => setChat(getChatState())), []);

  useEffect(() => {
    const el = bottomRef.current;
    if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ block: 'nearest' });
  }, [chat.messages.length, chat.sending]);

  const { messages, draft, sending, error } = chat;

  function send() {
    void sendChatTurn(onSend);
  }

  return (
    <div className="rl-assist">
      <div className="rl-assist-wrap">
        <div className="rl-assist-head">
          <h1 className="rl-assist-title">让 DSH 执笔</h1>
          {messages.length > 0 && !sending ? (
            <button type="button" className="rl-linkbtn" onClick={clearChat}>清空</button>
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
          onSubmit={(e) => { e.preventDefault(); send(); }}
        >
          <textarea
            className="rl-chatinput"
            aria-label="给 DSH 的消息"
            rows={4}
            value={draft}
            onChange={(e) => setChatDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
                e.preventDefault();
                send();
              }
            }}
          />
          <div className="rl-chatfoot">
            {error ? <span className="rl-chaterror" role="alert">{error}</span> : <span>Enter 发送 · Shift + Enter 换行</span>}
            <button type="submit" className="rl-btn rl-btn-primary" disabled={sending || draft.trim() === ''}>
              发给 DSH
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
