/*
 =====================================================================
  [서버 02] 라우터 만들기 — 주소(경로)에 따라 다른 응답                     ★★☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · URL 의 구조(protocol · host · port · pathname · query · hash)를 이해한다
    · WHATWG URL API(new URL)로 요청 주소에서 pathname 을 꺼낸다 (예전 url.parse 는 사용 중단 권고)
    · 경로별 응답과 404(페이지 없음)를 구현하고 Content-Type 을 알맞게 지정한다
  📌 요구사항
    ① const { pathname } = new URL(req.url, 'http://' + req.headers.host)
    ② GET /user → 200 · text/plain · '[user] name : andy, age: 30'
    ③ GET /feed → 200 · text/html · <ul><li>picture1</li><li>picture2</li><li>picture3</li></ul>
    ④ 그 밖의 경로 → 404 · text/plain · '404 page not found'
    ⑤ 요청마다 콘솔에 'GET /user → 200' 처럼 메서드 · 경로 · 상태 코드 출력
  ▶ 실행 : node 02_router.mjs
  ✅ 완성 기준 (요청 → 응답)
     GET /user        → 200 · [user] name : andy, age: 30
     GET /feed        → 200 · <ul><li>picture1</li><li>picture2</li><li>picture3</li></ul>
     GET /nothing     → 404 · 404 page not found
 =====================================================================
*/
import http from 'node:http';

const PORT = process.env.PORT ?? 3000;

// TODO 1 : const send = (res, status, type, body) => { res.statusCode = status; res.setHeader('Content-Type', type + '; charset=utf-8'); res.end(body); };
// ✏️ 여기에 작성

const server = http.createServer((req, res) => {
    // TODO 2 : const { pathname } = new URL(req.url, 'http://' + req.headers.host);
    // ✏️ 여기에 작성

    // TODO 3 : if (pathname === '/user') send(res, 200, 'text/plain', '[user] name : andy, age: 30');
    //          else if (pathname === '/feed') send(res, 200, 'text/html', '<ul><li>picture1</li><li>picture2</li><li>picture3</li></ul>');
    //          else send(res, 404, 'text/plain', '404 page not found');
    // ✏️ 여기에 작성

    // TODO 4 : console.log(req.method + ' ' + pathname + ' → ' + res.statusCode);
    // ✏️ 여기에 작성

});

server.listen(PORT, () => console.log('라우터 서버 시작 : http://localhost:' + PORT));

// 🤔 생각해 보기
//   1) http://localhost:3000/user?name=mike#top 을 요청하면 서버가 받는 req.url 은 무엇일까? #top 은 왜 없을까?
//   2) 경로가 20개로 늘어나면 if / else if 방식은 어떤 점이 불편할까? (→ 서버 04 에서 개선)
// ✏️ 1) 
// ✏️ 2) 
