/*
 =====================================================================
  [서버 06] Express 시작하기 — 서버 02 · 03 을 Express 로 다시 만들기         ★★☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · npm 으로 Express 를 설치하고 import 해서 앱을 만든다 (package.json 의 "type": "module")
    · app.get(경로, 처리함수) 로 라우팅하고 req.query 로 쿼리를 읽는다
    · res.send · res.json · res.status 로 응답하고, 마지막 미들웨어로 404 를 처리한다
  📌 준비 : 이 폴더에서 한 번만  npm install   (package.json 에 express 가 들어 있음)
  📌 요구사항
    ① import express from 'express';  const app = express();
    ② GET /          → res.send('헬로 Express')
    ③ GET /user      → req.query 의 name(기본 'guest') · age(기본 '0') 로 '[user] name : …, age: …'
    ④ GET /feed      → HTML 목록 (res.send 는 문자열이 '<' 로 시작하면 text/html 로 보냄)
    ⑤ GET /api/user  → res.json({ name, age: Number(age) })
    ⑥ 위 경로에 해당하지 않는 모든 요청 → app.use 로 404 JSON {"error":"Not Found"}
  ▶ 실행 : node 06_express_hello.mjs
  ✅ 완성 기준 (요청 → 응답)
     GET /                           → 200 · 헬로 Express
     GET /user?name=mike&age=20      → 200 · [user] name : mike, age: 20
     GET /feed                       → 200 · <ul><li>picture1</li><li>picture2</li><li>picture3</li></ul>
     GET /api/user?name=mike&age=20  → 200 · {"name":"mike","age":20}
     GET /nothing                    → 404 · {"error":"Not Found"}
 =====================================================================
*/

// TODO 1 : import express from 'express';
//          const app = express();
//          const PORT = process.env.PORT ?? 3000;
// ✏️ 여기에 작성

// TODO 2 : app.get('/', (req, res) => res.send('헬로 Express'));
//          app.get('/user', (req, res) => { const { name = 'guest', age = '0' } = req.query; res.send('[user] name : ' + name + ', age: ' + age); });
//          app.get('/feed', (req, res) => res.send('<ul><li>picture1</li><li>picture2</li><li>picture3</li></ul>'));
//          app.get('/api/user', (req, res) => { const { name = 'guest', age = '0' } = req.query; res.json({ name, age: Number(age) }); });
// ✏️ 여기에 작성

// TODO 3 : app.use((req, res) => res.status(404).json({ error: 'Not Found' }));
// ✏️ 여기에 작성

// TODO 4 : app.listen(PORT, () => console.log('Express 서버 시작 : http://localhost:' + PORT));
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) 404 처리 app.use 를 app.get 들보다 위에 쓰면 어떻게 될까?
//   2) 서버 02 ~ 04 에서 직접 만든 기능 중 Express 가 대신 해 주는 것을 세 가지 이상 찾아보자.
// ✏️ 1) 
// ✏️ 2) 
