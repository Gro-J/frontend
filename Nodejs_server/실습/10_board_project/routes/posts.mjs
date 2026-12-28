/*
 =====================================================================
  [서버 10 · routes/posts.mjs] /posts 라우터 — 서버 09 와 같은 API 스펙
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  📌 요구사항
    ① export function postsRouter(store) — express.Router() 를 만들어 라우트를 등록하고 return
    ② 경로는 '/' 와 '/:id' 처럼 /posts 를 뺀 나머지만 쓴다 (app.mjs 에서 app.use('/posts', router) 로 연결)
    ③ 등록 · 수정 · 삭제는 store 의 async 메서드를 await → 오류가 나면 Express 5 가 자동으로 오류 처리기로 넘김
    ④ 검증 · id 검사는 서버 09 와 같은 규칙과 메시지
 =====================================================================
*/
import express from 'express';

// [제공] 서버 09 의 검증 함수와 같음
export function validate(body = {}, partial = false) {
    const errors = [];
    const has = key => body[key] !== undefined;
    const len = key => String(body[key] ?? '').trim().length;
    if ((!partial || has('title')) && (len('title') < 1 || len('title') > 100)) errors.push('title 은 1~100자');
    if ((!partial || has('name')) && (len('name') < 1 || len('name') > 20)) errors.push('name 은 1~20자');
    if ((!partial || has('text')) && len('text') < 1) errors.push('text 는 필수');
    return errors;
}

export function postsRouter(store) {
    // TODO 1 : const router = express.Router();
    //          function findPost(req, res) — 서버 09 와 같음 (단, posts.find 대신 store.get(id))
    // ✏️ 여기에 작성

    // TODO 2 : router.get('/', …) — q · page · limit 을 서버 09 처럼 계산해 res.json(store.list({ q, page, limit }))
    //          router.get('/:id', …) — findPost 후 res.json(post)
    // ✏️ 여기에 작성

    // TODO 3 : router.post('/', async (req, res) => { 검증 → 400 / const post = await store.create({ title, name, text (trim) }) → 201 + Location });
    // ✏️ 여기에 작성

    // TODO 4 : async function update(req, res, partial) — findPost → validate(req.body, partial) → 바꿀 값만 모아 await store.update(id, changes) → res.json
    //          router.put('/:id', (req, res) => update(req, res, false));   router.patch('/:id', (req, res) => update(req, res, true));
    // ✏️ 여기에 작성

    // TODO 5 : router.delete('/:id', async (req, res) => { findPost → await store.remove(post.id) → 204 });
    //          return router;
    // ✏️ 여기에 작성

}
