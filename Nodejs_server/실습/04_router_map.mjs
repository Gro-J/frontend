/*
 =====================================================================
  [서버 04] 라우터 리팩터링 — 경로 맵 · 405 · 500 오류 처리                  ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · "경로 → 처리 함수" 를 객체(라우트 맵)로 분리해 if / else 없이 라우팅한다
    · 처리 함수에서 오류가 나도 서버가 죽지 않도록 try / catch 로 500 응답을 보낸다
    · 지원하지 않는 메서드에는 405(Method Not Allowed)와 Allow 헤더로 응답한다
  📌 요구사항
    ① 처리 함수 home · user · feed · boom 을 (req, res, url) 매개변수로 작성 (boom 은 일부러 throw)
    ② const routes = { '/': home, '/user': user, '/feed': feed, '/error': boom };
    ③ createServer : GET 이 아니면 405 + Allow: GET / 경로가 routes 에 있으면 실행, 없으면 404
    ④ 처리 함수 실행을 try / catch 로 감싸 오류 시 콘솔에 오류 메시지, 응답은 500 '500 server error'
  ▶ 실행 : node 04_router_map.mjs
  ✅ 완성 기준 (요청 → 응답)
     GET  /                   → 200 · HOME
     GET  /user?name=kim      → 200 · [user] name : kim, age: 0
     GET  /feed               → 200 · <ul><li>picture1</li><li>picture2</li><li>picture3</li></ul>
     GET  /error              → 500 · 500 server error      (서버는 계속 실행됨)
     GET  /nothing            → 404 · 404 page not found
     POST /user               → 405 · 405 method not allowed  (응답 헤더 Allow: GET)
 =====================================================================
*/
import http from 'node:http';

const PORT = process.env.PORT ?? 3000;
const send = (res, status, body, type = 'text/plain') => {
    res.writeHead(status, { 'Content-Type': type + '; charset=utf-8' });
    res.end(body);
};

// TODO 1 : 처리 함수 4개
//          const home = (req, res) => send(res, 200, 'HOME');
//          const user = (req, res, url) => send(res, 200, '[user] name : ' + (url.searchParams.get('name') ?? 'guest') + ', age: ' + (url.searchParams.get('age') ?? '0'));
//          const feed = (req, res) => send(res, 200, '<ul>…</ul>', 'text/html');
//          const boom = () => { throw new Error('일부러 발생시킨 오류'); };
// ✏️ 여기에 작성

// TODO 2 : const routes = { '/': home, '/user': user, '/feed': feed, '/error': boom };
// ✏️ 여기에 작성

const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://' + req.headers.host);

    // TODO 3 : if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return send(res, 405, '405 method not allowed'); }
    //          const handler = Object.hasOwn(routes, url.pathname) ? routes[url.pathname] : null;
    //          if (!handler) return send(res, 404, '404 page not found');
    // ✏️ 여기에 작성

    // TODO 4 : try { handler(req, res, url); } catch (err) { console.error('처리 중 오류 : ' + err.message); send(res, 500, '500 server error'); }
    // ✏️ 여기에 작성

});

server.listen(PORT, () => console.log('라우터 맵 서버 시작 : http://localhost:' + PORT));

// 🤔 생각해 보기
//   1) boom 이 setTimeout 안에서 throw 한다면 TODO 4 의 try / catch 가 잡을 수 있을까?
//   2) /user 에 POST 는 '회원 등록', GET 은 '회원 조회' 로 다르게 처리하려면 routes 를 어떻게 바꾸면 될까?
// ✏️ 1) 
// ✏️ 2) 
