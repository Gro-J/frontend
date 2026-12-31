// 문제 선택과 자동 채점을 담당하는 화면입니다. 학생이 고칠 필요가 없습니다.
import { Component, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { flushSync } from 'react-dom';
import { MemoryRouter } from 'react-router-dom';
import { list } from './list';
import { checks } from './checks';
import './shell.css';

const files = import.meta.glob('../practice0*/*.jsx');
const KEY = 'react-practice-current';
const wait = (ms = 60) => new Promise((r) => setTimeout(r, ms));

class ErrorBox extends Component {
  state = { error: null };
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    return this.state.error
      ? <p className="err" role="alert">오류: {this.state.error.message}</p>
      : this.props.children;
  }
}

const renderHtml = (Comp, router) => {
  const box = document.createElement('div');
  const root = createRoot(box);
  flushSync(() => root.render(router ? <MemoryRouter><Comp /></MemoryRouter> : <Comp />));
  const html = box.innerHTML;
  root.unmount();
  return html;
};

export default function Shell() {
  const [id, setId] = useState(() => {
    const saved = localStorage.getItem(KEY);
    return list.some((x) => x.id === saved) ? saved : list[0].id;
  });
  const [module, setModule] = useState(null);
  const [run, setRun] = useState(0);
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const stage = useRef(null);
  const item = list.find((x) => x.id === id);

  useEffect(() => {
    let ignore = false;
    files[`../${item.dir}/${item.id}.jsx`]().then((m) => { if (!ignore) setModule(m); });
    return () => { ignore = true; };
  }, [item]);

  const choose = (next) => {
    localStorage.setItem(KEY, next);
    history.replaceState(null, '', '/');
    if (next !== id) setModule(null);
    setResult(null);
    setRun((r) => r + 1);
    setId(next);
  };

  const open = async (path) => {
    history.replaceState(null, '', path);
    setRun((r) => r + 1);
    await wait();
  };

  // 이벤트를 보내고, 브라우저 기본 동작이 막혔는지 돌려줍니다. 막히지 않았어도 실제 이동은 하지 않습니다.
  const fire = async (type, el, send) => {
    let prevented = false;
    const guard = (e) => { prevented = e.defaultPrevented; e.preventDefault(); };
    window.addEventListener(type, guard);
    send(el);
    window.removeEventListener(type, guard);
    await wait();
    return prevented;
  };

  const grade = async () => {
    setBusy(true);
    const alerts = [];
    const originalAlert = window.alert;
    window.alert = (m) => { alerts.push(String(m)); };
    const t = {
      module, alerts, open, wait, html: renderHtml,
      get root() { return stage.current; },
      click: (el) => fire('click', el, (x) => x.click()),
      submit: (el) => fire('submit', el, (x) => x.requestSubmit()),
    };
    const rows = [];
    for (const [name, fn] of checks[id]) {
      let ok = false;
      try { await open('/'); ok = Boolean(await fn(t)); } catch { ok = false; }
      rows.push({ name, ok });
    }
    window.alert = originalAlert;
    await open('/');
    setResult(rows);
    setBusy(false);
  };

  const App = module?.default;
  const passed = result?.filter((r) => r.ok).length;

  return (
    <div className="shell">
      <div className="bar">
        <label>문제 <select value={id} disabled={busy} onChange={(e) => choose(e.target.value)}>
          {list.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
        </select></label>
        <button type="button" onClick={grade} disabled={!App || busy}>{busy ? '채점 중...' : '채점하기'}</button>
        <button type="button" onClick={() => choose(id)} disabled={busy}>처음부터</button>
        <code>src/{item.dir}/{item.id}.jsx</code>
      </div>
      <div className="stage" ref={stage}>
        {App && <ErrorBox key={`${id}-${run}`}><App /></ErrorBox>}
      </div>
      {result && (
        <div className="result" role="status">
          <b>{passed === result.length ? '모두 통과했습니다.' : `${result.length}개 중 ${passed}개 통과`}</b>
          <ul>{result.map((r) => <li key={r.name} className={r.ok ? 'ok' : 'no'}>{r.ok ? '통과' : '확인 필요'} · {r.name}</li>)}</ul>
        </div>
      )}
    </div>
  );
}
