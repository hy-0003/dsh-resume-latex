/**
 * Module-level state for the 「DSH 执笔」 tab.
 *
 * The tab is unmounted whenever the user opens another 简墨 view or switches to
 * another DSH main panel. Keeping the draft, transcript and in-flight request
 * here means leaving the tab never loses typed text and never orphans a reply.
 * Messages and the draft are also mirrored to localStorage so they survive a
 * reload.
 */

const MESSAGES_KEY = 'jianmo.chat.v1';
const DRAFT_KEY = 'jianmo.chat.draft.v1';
const MAX_STORED_MESSAGES = 50;
const MAX_HISTORY_MESSAGES = 16;

function readMessages() {
  try {
    const value = JSON.parse(localStorage.getItem(MESSAGES_KEY) || '[]');
    if (!Array.isArray(value)) return [];
    return value
      .filter((m) => m && (m.role === 'user' || m.role === 'assistant') && typeof m.content === 'string')
      .slice(-MAX_STORED_MESSAGES);
  } catch {
    return [];
  }
}

function readDraft() {
  try {
    return localStorage.getItem(DRAFT_KEY) || '';
  } catch {
    return '';
  }
}

function storeMessages() {
  try {
    localStorage.setItem(MESSAGES_KEY, JSON.stringify(state.messages.slice(-MAX_STORED_MESSAGES)));
  } catch {
    /* keep working in memory when localStorage is unavailable */
  }
}

function storeDraft() {
  try {
    localStorage.setItem(DRAFT_KEY, state.draft);
  } catch {
    /* keep working in memory when localStorage is unavailable */
  }
}

const state = {
  messages: readMessages(),
  draft: readDraft(),
  sending: false,
  error: '',
};

const listeners = new Set();

export function getChatState() {
  return {
    messages: state.messages,
    draft: state.draft,
    sending: state.sending,
    error: state.error,
  };
}

export function subscribeChat(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function isChatSending() {
  return state.sending;
}

function emit() {
  for (const listener of listeners) listener();
}

export function setChatDraft(text) {
  if (state.draft === text) return;
  state.draft = text;
  storeDraft();
  emit();
}

/** Clear the transcript. An in-flight answer is preserved, so clearing is ignored while sending. */
export function clearChat() {
  if (state.sending) return;
  state.messages = [];
  state.error = '';
  storeMessages();
  emit();
}

/**
 * Start one turn. The request and its result live in this module, not in a
 * React component, so they keep running if the 执笔 tab or the whole panel
 * unmounts. `onSend` is App's sendChat (it saves pending edits, calls /chat and
 * adopts the returned overview); it stays valid even after the panel closes.
 */
export async function sendChatTurn(onSend) {
  const request = state.draft.trim();
  if (!request || state.sending) return;

  const history = state.messages
    .filter((m) => m.role === 'user' || m.role === 'assistant')
    .slice(-MAX_HISTORY_MESSAGES)
    .map((m) => ({ role: m.role, content: m.content }));

  state.messages = [...state.messages, { role: 'user', content: request }];
  state.draft = '';
  state.error = '';
  state.sending = true;
  storeMessages();
  storeDraft();
  emit();

  let res;
  try {
    res = await onSend(request, history);
  } catch (e) {
    res = { ok: false, error: e instanceof Error ? e.message : String(e) };
  }

  if (res && res.ok) {
    let content = typeof res.reply === 'string' ? res.reply.trim() : '';
    if (!content) content = '好了。';
    if (res.changed && res.compileOk === false) {
      content += `\n\n（已更新简历，但 PDF 编译失败：${res.compileError || '请查看 LaTeX 源码页的日志'}）`;
    }
    state.messages = [...state.messages, { role: 'assistant', content, changed: res.changed === true }];
    state.error = '';
  } else {
    state.error = (res && res.error) || 'AI 请求失败。';
    // Let the user retry without retyping: roll the un-answered turn back,
    // but never overwrite something they started typing while waiting.
    const last = state.messages[state.messages.length - 1];
    if (last && last.role === 'user' && last.content === request) {
      state.messages = state.messages.slice(0, -1);
    }
    if (!state.draft) state.draft = request;
  }

  state.sending = false;
  storeMessages();
  storeDraft();
  emit();
}
