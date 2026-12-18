import React, { useEffect, useRef, useState } from 'react';
import { apiSend, errorText } from './api.js';

/** Common requests. Clicking one opens a new DSH conversation with it prefilled. */
const RECIPES = [
  {
    id: 'from-zero',
    title: '从零帮我写一份简历',
    desc: '一次只问一个问题，用你的真实经历写第一版',
    prompt: '我想让你帮我写一份简历。请先调用 resume_latex_get 读取当前简历、rev 和「我的素材」（profile）；然后一次只问我一个最关键的问题，帮我收集目标岗位、教育背景、实习/工作经历、项目、技能与成果。信息足够后按 STAR 写法整理，调用 resume_latex_set 写回并编译。不要编造；缺少的数字请先问我。',
  },
  {
    id: 'star',
    title: '把经历改成 STAR 写法',
    desc: '强化动作、方法和量化结果',
    prompt: '请调用 resume_latex_get 读取我的简历和「我的素材」，找出工作/实习经历中最值得改写的要点，把其中 1–3 条改成 STAR 写法，用 **加粗** 标出关键动作与结果，再调用 resume_latex_set 写回并编译。不要编造数字、职责或技术栈；缺数字就问我。',
  },
  {
    id: 'jd',
    title: '按岗位 JD 优化简历',
    desc: '按目标岗位调整模块顺序与措辞',
    prompt: '我想按一个岗位 JD 优化简历。请先问我 JD 内容（或让我粘贴），再调用 resume_latex_get 读取当前简历和「我的素材」，根据岗位相关性和我的真实经历调整模块顺序与措辞，用 resume_latex_set 写回并编译。没有依据的内容不要加。',
  },
  {
    id: 'polish',
    title: '精简润色 · 去掉空泛表达',
    desc: '改得更具体、更像成果，同时保留事实',
    prompt: '请调用 resume_latex_get 读取我的简历，做一次精简润色：删掉空泛重复的表达，把职责描述改得更具体、更像成果；不要改变事实和数字。用 resume_latex_set 写回并编译，然后用两三句话告诉我你改了什么、哪些地方还需要我补充。',
  },
  {
    id: 'remember',
    title: '把刚才聊到的经历记进「我的素材」',
    desc: '把对话里的真实经历变成 DSH 下次也能读到的记忆',
    prompt: '请把我们这次对话里我告诉过你的真实经历、技能、求职意向与成果，整理成简洁要点，调用 resume_latex_set_profile（mode: append）追加写入「我的素材」；不要写入密码、证件号等敏感信息，也不要编造。写完后告诉我记下了哪些。',
  },
  {
    id: 'template',
    title: '帮我选一个合适的模板',
    desc: '根据岗位与经历推荐版式并切换',
    prompt: '请先调用 resume_latex_get 看我的简历与目标岗位（不清楚就先问我），再调用 resume_latex_list_templates 看可用模板，从版式特点出发推荐一个最合适的模板，并用 resume_latex_set_template 切换并重新编译。说明推荐理由。',
  },
];

function withToolReminder(request) {
  return [
    '【来自墨简 · LaTeX 简历工作台】',
    '请使用 resume_latex_* 工具读取并修改我的本机简历：先调用 resume_latex_get 读取当前简历、rev 和「我的素材」(profile)，再按需使用其他工具。resume_latex_set 写回完整修订后的简历时必须带 expectedRev，并保留其他未改内容。不要编造我未提供的经历、数字、证书或时间；缺少关键信息先问我。',
    '',
    '我的请求：',
    request,
  ].join('\n');
}

export function AssistantView({ overview, onAsk, onProfileSaved, onGoEdit }) {
  const [text, setText] = useState(overview.profile || '');
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');
  const [custom, setCustom] = useState('');

  const latestRef = useRef(overview.profile || '');
  const dirtyRef = useRef(false);
  const savingRef = useRef(false);
  const timerRef = useRef(null);
  const profileProp = overview.profile || '';

  // Follow external profile changes (for example DSH just called
  // resume_latex_set_profile) unless the user has unsaved local edits here.
  useEffect(() => {
    if (!dirtyRef.current) {
      latestRef.current = profileProp;
      setText(profileProp);
    }
  }, [profileProp]);

  // Flush a pending debounce when leaving the AI tab; switching the main view
  // unmounts this component without firing beforeunload.
  useEffect(() => () => {
    clearTimeout(timerRef.current);
    if (dirtyRef.current) {
      void apiSend('PUT', '/profile', { text: latestRef.current })
        .then((res) => { if (res && res.ok) onProfileSaved?.(res.overview); })
        .catch(() => {});
    }
  }, []);

  async function persistProfile() {
    if (savingRef.current) return true;
    const value = latestRef.current;
    savingRef.current = true;
    setSaving(true);
    setError('');
    try {
      const res = await apiSend('PUT', '/profile', { text: value });
      if (!res.ok) throw new Error(res.error || '保存失败');
      if (res.overview) onProfileSaved?.(res.overview);
      if (latestRef.current === value) {
        dirtyRef.current = false;
        setDirty(false);
        setStatus('素材已保存');
      }
      return true;
    } catch (e) {
      setError(`素材保存失败：${errorText(e)}`);
      return false;
    } finally {
      savingRef.current = false;
      setSaving(false);
    }
  }

  function changeProfile(value) {
    latestRef.current = value;
    setText(value);
    dirtyRef.current = true;
    setDirty(true);
    setStatus('有未保存的修改');
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => { void persistProfile(); }, 700);
  }

  async function sendRequest(request) {
    const req = String(request || '').trim();
    if (req === '') {
      setError('先写一句想让 DSH 做什么。');
      return;
    }
    setError('');
    if (dirtyRef.current) {
      clearTimeout(timerRef.current);
      const saved = await persistProfile();
      if (!saved) return;
    }
    try {
      const ok = onAsk(withToolReminder(req));
      if (ok === false) return;
      setStatus('已把请求写进 DSH 对话的输入框，按 Enter 发送。');
    } catch (e) {
      setError(`打开 DSH 对话失败：${errorText(e)}`);
    }
  }

  return (
    <div className="rl-gallery rl-assistant">
      <div className="rl-gallery-head">
        <div>
          <h1 className="rl-gallery-title">AI 助手</h1>
          <p className="rl-gallery-sub">
            你告诉 DSH 要做什么，它会读取并修改左边那份简历，改完面板会自动刷新、自动重排 PDF。
            每次点击都会打开一个新的 DSH 对话，并把请求预填在输入框里——按 Enter 发送即可。
          </p>
        </div>
        <button type="button" className="rl-btn" onClick={onGoEdit}>返回编辑</button>
      </div>

      {error ? <div className="rl-inline-banner" role="alert">{error}</div> : null}

      <div className="rl-assist-grid">
        <div className="rl-assist-col">
          <section className="rl-card">
            <div className="rl-card-head">
              <h2 className="rl-card-title">常用请求</h2>
              <span className="rl-card-hint">点一下 → 去 DSH 对话里按 Enter 发送</span>
            </div>
            <div className="rl-recipe-grid">
              {RECIPES.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  className="rl-recipe"
                  onClick={() => { void sendRequest(r.prompt); }}
                >
                  <span className="rl-recipe-title">{r.title}</span>
                  <span className="rl-recipe-desc">{r.desc}</span>
                </button>
              ))}
            </div>
          </section>

          <section className="rl-card">
            <div className="rl-card-head">
              <h2 className="rl-card-title">或者直接告诉 DSH</h2>
              <span className="rl-card-hint">也可以用输入框和 DSH 多轮对话</span>
            </div>
            <textarea
              className="rl-textarea rl-ask-input"
              rows={3}
              value={custom}
              placeholder="例如：把第二段实习的职责改得更有成果感，保留所有数字；或者：我下周面试产品岗，帮我突出项目里的用户增长结果。"
              onChange={(e) => setCustom(e.target.value)}
            />
            <div className="rl-ask-row">
              <button
                type="button"
                className="rl-btn rl-btn-primary"
                onClick={() => { void sendRequest(custom); }}
              >
                发给 DSH
              </button>
              <span className="rl-hint">会打开新对话并预填请求；发送前你可以再改。</span>
            </div>
          </section>
        </div>

        <div className="rl-assist-col">
          <section className="rl-card">
            <div className="rl-card-head">
              <h2 className="rl-card-title">我的素材</h2>
              <span className="rl-card-hint">给 DSH 的长期求职记忆（只保存在本机）</span>
            </div>
            <p className="rl-assist-note">
              DSH 不会自动读取你在别处说过的个人信息。这里的内容是你明确授权给它、每次写或改简历时都会一起读到的素材：
              真实经历、技能、成果、求职偏好、面试反馈……都可以写。你也可以直接对 DSH 说
              「记住：……」，让它调用 resume_latex_set_profile 帮你记下来。
            </p>
            <textarea
              className="rl-textarea rl-profile"
              rows={10}
              value={text}
              placeholder={'例如：\n- 求职方向：产品经理 / 数据产品\n- 教育：……\n- 实习：公司、岗位、做了什么、结果数字\n- 项目：……\n- 技能 / 证书：……\n- 不想再投的行业：……'}
              onChange={(e) => changeProfile(e.target.value)}
            />
            <div className="rl-ask-row">
              <button
                type="button"
                className="rl-btn"
                disabled={saving}
                onClick={() => { clearTimeout(timerRef.current); void persistProfile(); }}
              >
                {saving ? '保存中…' : '保存素材'}
              </button>
              <span className="rl-hint">
                {dirty ? '有未保存的修改' : (status || '已保存')}
              </span>
            </div>
          </section>

          <section className="rl-card rl-assist-howto">
            <h2 className="rl-card-title">它是怎么工作的</h2>
            <ul className="rl-assist-list">
              <li><strong>同一份数据</strong>：DSH 用 <code>resume_latex_get</code> 读、用 <code>resume_latex_set</code> 写；改的就是你旁边表单/模板用的那份简历。</li>
              <li><strong>不会乱改</strong>：写入会带版本号校验；它写的时候你这里若有没保存的修改，会弹冲突提示，而不是互相覆盖。</li>
              <li><strong>「我的素材」是记忆</strong>：每次 <code>resume_latex_get</code> 都会把它返回给 DSH；它也可以把对话里的真实经历追加进去。DSH 本身不会读取你其他会话的隐私内容。</li>
              <li><strong>写之前先读</strong>：所有提示词都要求它先读简历和素材、不编造经历与数字；缺信息会来问你的。</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
