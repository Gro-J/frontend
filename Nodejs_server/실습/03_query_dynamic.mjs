/*
 =====================================================================
  [서버 03] 동적으로 응답하기 — 쿼리 스트링과 JSON 응답                    ★★☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · URL 의 쿼리 스트링(?name=mike&age=20)을 URLSearchParams 로 읽어 응답을 바꾼다
    · 값이 없을 때의 기본값, 잘못된 값일 때의 400(잘못된 요청) 응답을 구현한다
    · 객체를 JSON.stringify 해서 application/json 으로 응답한다 (API 서버의 기본)
  📌 요구사항
    ① GET /user?name=mike&age=20 → '[user] name : mike, age: 20'  (name 없으면 'guest', age 없으면 '0')
    ② GET /api/user?name=mike&age=20 → 200 · JSON {"name":"mike","age":20}   (age 는 숫자로 변환)
    ③ /api/user 의 age 가 숫자가 아니면 → 400 · JSON {"error":"age 는 숫자여야 합니다"}
    ④ 그 밖의 경로 → 404 · JSON {"error":"Not Found"}
  ▶ 실행 : node 03_query_dynamic.mjs
  ✅ 완성 기준 (요청 → 응답)
     GET /user?name=mike&age=20        → 200 · [user] name : mike, age: 20
     GET /user                         → 200 · [user] name : guest, age: 0
     GET /user?name=홍길동&age=25       → 200 · [user] name : 홍길동, age: 25
     GET /api/user?name=mike&age=20    → 200 · {"name":"mike","age":20}
     GET /api/user?name=mike&age=abc   → 400 · {"error":"age 는 숫자여야 합니다"}
     GET /nothing                      → 404 · {"error":"Not Found"}
 =====================================================================
*/
import http from 'node:http';

const PORT = process.env.PORT ?? 3000;
const sendText = (res, status, body) => {
    res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(body);
};

// TODO 1 : const sendJSON = (res, status, data) => { res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' }); res.end(JSON.stringify(data)); };
// ✏️ 여기에 작성

const server = http.createServer((req, res) => {
    const { pathname, searchParams } = new URL(req.url, 'http://' + req.headers.host);

    // TODO 2 : if (pathname === '/user') { const name = searchParams.get('name') ?? 'guest'; const age = searchParams.get('age') ?? '0';
    //                                      return sendText(res, 200, '[user] name : ' + name + ', age: ' + age); }
    // ✏️ 여기에 작성

    // TODO 3 : if (pathname === '/api/user') {
    //              const age = Number(searchParams.get('age') ?? 0);
    //              if (Number.isNaN(age)) return sendJSON(res, 400, { error: 'age 는 숫자여야 합니다' });
    //              return sendJSON(res, 200, { name: searchParams.get('name') ?? 'guest', age });
    //          }
    // ✏️ 여기에 작성

    // TODO 4 : sendJSON(res, 404, { error: 'Not Found' });
    // ✏️ 여기에 작성

});

server.listen(PORT, () => console.log('동적 응답 서버 시작 : http://localhost:' + PORT));

// 🤔 생각해 보기
//   1) /user?name=<b>mike</b> 처럼 HTML 태그를 넣어 요청하면, text/plain 과 text/html 응답에서 각각 어떻게 보일까? 어떤 위험이 있을까?
//   2) /user?age=20&age=30 처럼 같은 키가 두 번 오면 get 은 무엇을 돌려줄까? 모두 받으려면?
// ✏️ 1) 
// ✏️ 2) 
