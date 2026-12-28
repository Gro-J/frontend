/*
 =====================================================================
  [서버 01] OK 를 반환하는 서버 — http.createServer 의 기본 구조          ★☆☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · node:http 모듈로 서버를 만들고 포트를 열어 요청을 기다리게 할 수 있다
    · 요청(req)마다 실행되는 콜백과 응답(res)의 상태 코드 · 헤더 · 본문 개념을 이해한다
  📌 요구사항
    ① import http from 'node:http'
    ② 포트는 환경변수 PORT 가 있으면 그 값, 없으면 3000
    ③ http.createServer((req, res) => { … }) — 모든 요청에 상태 200, Content-Type 'text/plain; charset=utf-8', 본문 'OK'
    ④ 요청이 올 때마다 콘솔에 '요청 : GET /경로' 출력
    ⑤ server.listen(PORT, 콜백) — 'OK 서버 시작 : http://localhost:3000' 출력
  ▶ 실행 : node 01_ok_server.mjs   → 브라우저 또는 Postman 으로 요청   (종료 : Ctrl + C)
  ✅ 완성 기준 (요청 → 응답)
     GET /            → 200 · OK
     GET /hello       → 200 · OK          (어떤 주소든 OK)
     응답 헤더 Content-Type : text/plain; charset=utf-8
 =====================================================================
*/

// TODO 1 : import http from 'node:http';
//          const PORT = process.env.PORT ?? 3000;
import http from 'node:http';

const PORT = process.env.PORT ?? 3000;

// TODO 2 : const server = http.createServer((req, res) => {
//              console.log('요청 : ' + req.method + ' ' + req.url);
//              res.statusCode = 200;
//              res.setHeader('Content-Type', 'text/plain; charset=utf-8');
//              res.end('OK');
//          });
const server = http.createServer((req, res) => {
    console.log('요청 : ' + req.method + ' ' + req.url);
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.end('OK');
});

// TODO 3 : server.listen(PORT, () => console.log('OK 서버 시작 : http://localhost:' + PORT));
server.listen(PORT, () => console.log('OK 서버 시작 : http://localhost:' + PORT));

// 🤔 생각해 보기
//   1) res.end() 를 빠뜨리면 브라우저에서 어떤 일이 생길까?
//   2) 브라우저로 http://localhost:3000 을 한 번 열었는데 콘솔에 요청이 두 줄(GET / · GET /favicon.ico) 찍히는 이유는?
// ✏️ 1) 응답이 끝나지 않아 브라우저가 계속 로딩 상태로 대기하다 타임아웃된다.
// ✏️ 2) 브라우저가 페이지 요청(GET /) 외에 탭 아이콘을 가져오려고 /favicon.ico 를 자동으로 따로 요청하기 때문이다.
