/*
 =====================================================================
  [서버 10 · app.mjs] Express 앱 설정 — 미들웨어 순서가 곧 요청의 흐름
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  📌 요구사항
    ① export function createApp(store) — 앱을 만들어 return (listen 은 server.mjs 에서)
    ② 순서 : 로그 → CORS → 본문 파서(json · urlencoded) → /health → /posts 라우터 → 404 → 오류 처리
    ③ CORS : 모든 응답에 Access-Control-Allow-Origin: *  · 허용 메서드 · Content-Type 헤더 허용, OPTIONS 요청은 204 로 바로 응답
    ④ 오류 처리 : 잘못된 JSON 본문 → 400 {"error":"JSON 형식 오류"}, 그 밖 → 500 {"error":"서버 오류"} (서버 콘솔에는 오류 기록)
 =====================================================================
*/
import express from 'express';
import { postsRouter } from './routes/posts.mjs';

export function createApp(store) {
    const app = express();

    // TODO 1 : 요청 로그 미들웨어 (서버 07 의 logger 와 같음 · 'GET /posts → 200 (3ms)')
    // ✏️ 여기에 작성

    // TODO 2 : CORS 미들웨어
    //          res.set({ 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Methods': 'GET,POST,PUT,PATCH,DELETE,OPTIONS', 'Access-Control-Allow-Headers': 'Content-Type' });
    //          if (req.method === 'OPTIONS') return res.status(204).end();
    //          next();
    // ✏️ 여기에 작성

    // TODO 3 : app.use(express.json());  app.use(express.urlencoded({ extended: false }));
    //          app.get('/health', (req, res) => res.json({ status: 'ok', posts: store.posts.length }));
    //          app.use('/posts', postsRouter(store));
    // ✏️ 여기에 작성

    // TODO 4 : 404 미들웨어와 오류 처리 미들웨어 (서버 09 와 같음)
    // ✏️ 여기에 작성

    return app;
}
