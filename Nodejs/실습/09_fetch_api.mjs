/*
 =====================================================================
  [비동기 09] fetch 로 API 다루기 — 영화 순위 TOP N                        ★★★★☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · Node.js 18+ 에 내장된 fetch 로 HTTP 요청을 보내고 res.json() 으로 응답을 받는다 (axios 설치 불필요)
    · fetch 는 404 · 500 같은 HTTP 오류에도 거부되지 않는다 → res.ok 를 직접 확인해야 한다
    · AbortSignal.timeout(ms) 으로 응답이 늦은 요청을 취소한다
    · 서로 독립적인 요청은 Promise.all 로 동시에 보낸다
  📌 준비
    · 인터넷 없이 실습할 수 있도록 이 파일이 실행되면 내 컴퓨터에 연습용 API 서버(127.0.0.1)가 먼저 켜진다 (제공 코드)
      GET /api/movies → { articleList: [{ title }, …20개] }   GET /api/notice → { notice }
      GET /api/error  → 500 { message: '서버 점검 중' }        GET /api/slow   → 1초 뒤 응답
    · 영화 제목은 연습용 가상 데이터
  📌 요구사항
    ① getJSON(path, options) : fetch → res.ok 가 false 면 Error('HTTP 상태코드 (서버 메시지)') throw → res.json() return
    ② getTopMovies(n) : /api/movies 의 articleList 를 { title, rank } 로 변환(map) 해서 앞 n 개 return → TOP 5 출력
    ③ /api/error : fetch 자체는 이행됨(ok · status 출력)을 확인 → getJSON 으로는 catch 에서 오류 메시지 출력
    ④ /api/slow : AbortSignal.timeout(300) 으로 취소 → err.name 출력
    ⑤ Promise.all 로 TOP 3 와 공지를 동시에 요청
    ⑥ finally 에서 연습용 서버 종료
  ▶ 실행 : node 09_fetch_api.mjs   (Node.js 22 이상 권장)
  ✅ 완성 기준 (터미널 출력)
     [1위] 별빛 수사대
     [2위] 마지막 정거장
     [3위] 한여름의 파도
     [4위] 새벽 배달부
     [5위] 서울 야간비행
     fetch 는 500 에도 이행 : ok = false, status = 500
     요청 실패 : HTTP 500 (서버 점검 중)
     시간 초과 : TimeoutError (300ms 안에 응답 없음)
     병렬 요청 : 별빛 수사대, 마지막 정거장, 한여름의 파도 / 공지 : 12월 정기 점검 안내
     연습용 서버 종료
 =====================================================================
*/
import { createServer } from 'node:http';
import { once } from 'node:events';

// ── [제공] 연습용 API 서버 ───────────────────────────────────────────
const MOVIES = ['별빛 수사대', '마지막 정거장', '한여름의 파도', '새벽 배달부', '서울 야간비행', '고양이 탐정 미오', '바람의 검객',
    '북극 기지 7', '은하 철도 식당', '기억 수집가', '초록 지붕 아래', '소리 없는 추격', '달빛 정원', '열두 번째 손님',
    '하늘 우체국', '붉은 사막', '비밀의 도서관', '마법사의 제자들', '첫눈의 약속', '내일의 날씨'];
const server = createServer((req, res) => {
    const send = (status, body, ms = 0) => setTimeout(() => {
        res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(body));
    }, ms);
    if (req.url === '/api/movies') return send(200, { articleList: MOVIES.map(title => ({ title })) }, 100);
    if (req.url === '/api/notice') return send(200, { notice: '12월 정기 점검 안내' }, 150);
    if (req.url === '/api/error') return send(500, { message: '서버 점검 중' }, 50);
    if (req.url === '/api/slow') return send(200, { message: '늦은 응답' }, 1000);
    send(404, { message: '없는 주소' });
});
server.listen(0, '127.0.0.1');                 // 0 : 비어 있는 포트를 자동으로 사용
await once(server, 'listening');               // 서버가 준비될 때까지 기다림 (실습 08 의 events.once)
const BASE = 'http://127.0.0.1:' + server.address().port;
// ────────────────────────────────────────────────────────────────────

// TODO 1 : async function getJSON(path, options) {
//              const res = await fetch(BASE + path, options);
//              if (!res.ok) { const body = await res.json().catch(() => ({})); throw new Error('HTTP ' + res.status + ' (' + (body.message ?? res.statusText) + ')'); }
//              return res.json();
//          }
// ✏️ 여기에 작성

// TODO 2 : async function getTopMovies(n) {
//              const data = await getJSON('/api/movies');
//              return data.articleList.map((article, idx) => ({ title: article.title, rank: idx + 1 })).slice(0, n);
//          }
// ✏️ 여기에 작성

try {
    // TODO 3 : const top5 = await getTopMovies(5);
    //          for (const movie of top5) console.log('[' + movie.rank + '위] ' + movie.title);
    // ✏️ 여기에 작성

    // TODO 4 : const raw = await fetch(BASE + '/api/error');  await raw.text();      ← 본문을 읽어 연결을 정리
    //          console.log('fetch 는 500 에도 이행 : ok = ' + raw.ok + ', status = ' + raw.status);
    //          try { await getJSON('/api/error'); } catch (err) { console.log('요청 실패 : ' + err.message); }
    // ✏️ 여기에 작성

    // TODO 5 : try { await getJSON('/api/slow', { signal: AbortSignal.timeout(300) }); }
    //          catch (err) { console.log('시간 초과 : ' + err.name + ' (300ms 안에 응답 없음)'); }
    // ✏️ 여기에 작성

    // TODO 6 : const [top3, info] = await Promise.all([getTopMovies(3), getJSON('/api/notice')]);
    //          console.log('병렬 요청 : ' + top3.map(m => m.title).join(', ') + ' / 공지 : ' + info.notice);
    // ✏️ 여기에 작성

} finally {
    // [제공] 성공 · 실패와 관계없이 연습용 서버를 닫는다
    server.closeAllConnections();
    server.close();
    console.log('연습용 서버 종료');
}

// 🤔 생각해 보기
//   1) getJSON 에서 if (!res.ok) 검사를 빼면 /api/error 요청은 어떻게 처리될까?
//   2) axios 로 작성된 코드를 fetch 로 바꿀 때 꼭 추가해야 하는 코드는 무엇일까?
// ✏️ 1) 
// ✏️ 2) 
