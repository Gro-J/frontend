/*
 =====================================================================
  [서버 07] 미들웨어와 오류 처리 — 요청이 지나가는 파이프라인              ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 미들웨어 (req, res, next) 가 요청을 차례로 처리하고 next() 로 다음 단계에 넘기는 구조를 이해한다
    · 로깅 · 본문 파싱(express.json) · 인증 검사처럼 여러 라우트에 공통인 일을 미들웨어로 분리한다
    · req.params(경로 변수) · req.body(본문) 를 사용하고, 오류 처리 미들웨어 (err, req, res, next) 를 작성한다
    · Express 5 는 async 처리 함수의 오류(거부된 Promise)를 자동으로 오류 처리기로 넘긴다
  📌 요구사항
    ① logger 미들웨어 : 응답이 끝나면(res.on('finish')) 'GET /users/1 → 200 (3ms)' 형식으로 콘솔 출력
    ② app.use(express.json()) — JSON 본문을 req.body 로
    ③ GET  /users/:id   → 있으면 {"id":1,"name":"andy"} / 없으면 404 {"error":"사용자 없음"}
    ④ POST /echo        → 받은 JSON 본문을 { received: 본문 } 으로 그대로 돌려줌
    ⑤ requireKey 미들웨어 : x-api-key 헤더가 'secret' 이 아니면 401 {"error":"API 키가 필요합니다"} — /admin 에만 적용
    ⑥ GET  /async-error → async 함수 안에서 throw → 오류 처리기가 500 {"error":"서버 오류"} 로 응답
    ⑦ 404 미들웨어 → 오류 처리 미들웨어 (4개 매개변수) 순서로 맨 아래에 등록
  ▶ 실행 : node 07_express_middleware.mjs
  ✅ 완성 기준 (요청 → 응답)
     GET  /users/1                          → 200 · {"id":1,"name":"andy"}
     GET  /users/99                         → 404 · {"error":"사용자 없음"}
     POST /echo   {"msg":"hi"}              → 200 · {"received":{"msg":"hi"}}
     GET  /admin                            → 401 · {"error":"API 키가 필요합니다"}
     GET  /admin   (헤더 x-api-key: secret) → 200 · {"message":"관리자 페이지"}
     GET  /async-error                      → 500 · {"error":"서버 오류"}       (서버 콘솔 : 오류 기록 : 비동기 작업 실패)
     콘솔 : 요청마다  GET /users/1 → 200 (2ms)  형식의 로그
 =====================================================================
*/
import express from 'express';
import { setTimeout as sleep } from 'node:timers/promises';

const app = express();
const PORT = process.env.PORT ?? 3000;
const users = [{ id: 1, name: 'andy' }, { id: 2, name: 'bora' }];

// TODO 1 : function logger(req, res, next) {
//              const start = performance.now();
//              res.on('finish', () => console.log(req.method + ' ' + req.originalUrl + ' → ' + res.statusCode + ' (' + Math.round(performance.now() - start) + 'ms)'));
//              next();
//          }
//          app.use(logger);   app.use(express.json());
// ✏️ 여기에 작성

// TODO 2 : app.get('/users/:id', (req, res) => {
//              const user = users.find(u => u.id === Number(req.params.id));
//              if (!user) return res.status(404).json({ error: '사용자 없음' });
//              res.json(user);
//          });
//          app.post('/echo', (req, res) => res.json({ received: req.body }));
// ✏️ 여기에 작성

// TODO 3 : function requireKey(req, res, next) {
//              if (req.get('x-api-key') !== 'secret') return res.status(401).json({ error: 'API 키가 필요합니다' });
//              next();
//          }
//          app.get('/admin', requireKey, (req, res) => res.json({ message: '관리자 페이지' }));
// ✏️ 여기에 작성

// TODO 4 : app.get('/async-error', async (req, res) => { await sleep(50); throw new Error('비동기 작업 실패'); });
// ✏️ 여기에 작성

// TODO 5 : app.use((req, res) => res.status(404).json({ error: 'Not Found' }));
//          app.use((err, req, res, next) => { console.error('오류 기록 : ' + err.message); res.status(500).json({ error: '서버 오류' }); });
// ✏️ 여기에 작성

app.listen(PORT, () => console.log('미들웨어 서버 시작 : http://localhost:' + PORT));

// 🤔 생각해 보기
//   1) app.use(express.json()) 을 빼고 POST /echo 를 보내면 req.body 는 무엇이 될까?
//   2) logger 를 app.use(logger) 대신 맨 아래(404 처리기 뒤)에 등록하면 어떤 요청이 기록될까?
// ✏️ 1) 
// ✏️ 2) 
