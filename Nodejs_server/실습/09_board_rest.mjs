/*
 =====================================================================
  [서버 09] REST 게시판 API — 조회 · 수정 · 입력 검증 · 검색 · 페이지        ★★★★☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 자원(posts)을 중심으로 메서드(GET · POST · PUT · PATCH · DELETE)와 상태 코드를 맞춰 REST API 를 설계한다
    · 입력값을 서버에서 검증해 400 과 오류 목록(details)으로 응답한다
    · 쿼리로 검색(q) · 페이지(page · limit)를 처리하고 { total, page, limit, items } 형태로 응답한다
    · Postman 컬렉션(postman 폴더)으로 전체 API 를 자동 테스트한다
  📌 API 스펙
     GET    /health              서버 상태 {"status":"ok"}
     GET    /posts?q=&page=&limit=   목록 (제목 · 내용 검색, 최신 글 먼저)
     GET    /posts/:id           상세
     POST   /posts               등록 → 201 + Location 헤더
     PUT    /posts/:id           전체 수정 (title · name · text 모두 필요)
     PATCH  /posts/:id           부분 수정 (보낸 값만)
     DELETE /posts/:id           삭제 → 204
  📌 검증 규칙 : title 1 ~ 100자 · name 1 ~ 20자 · text 1자 이상 (앞뒤 공백 제거 후) / id 가 양의 정수가 아니면 400
  ▶ 실행 : node 09_board_rest.mjs   → Postman 에서 컬렉션 「Nodejs 게시판 API」 실행
  ✅ 완성 기준 (요청 → 응답)
     POST   /posts {"title":"첫 글","name":"andy","text":"안녕하세요"} → 201 · Location: /posts/1 · {"id":1,…}
     POST   /posts {}                        → 400 · {"error":"입력값 오류","details":["title 은 1~100자","name 은 1~20자","text 는 필수"]}
     GET    /posts/1                         → 200 · {"id":1,"title":"첫 글",…}
     GET    /posts/abc                       → 400 · {"error":"id 는 양의 정수여야 합니다"}
     GET    /posts/999                       → 404 · {"error":"게시글이 없습니다"}
     PUT    /posts/1 {"title":"수정된 글","name":"andy","text":"전체 수정"}  → 200 · updatedAt 추가
     PATCH  /posts/1 {"text":"내용만 수정"}    → 200 · title 은 그대로
     GET    /posts?q=수정&page=1&limit=10     → 200 · {"total":1,"page":1,"limit":10,"items":[…]}
     DELETE /posts/1                         → 204   →  다시 GET /posts/1 → 404
 =====================================================================
*/
import express from 'express';

const app = express();
const PORT = process.env.PORT ?? 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

let posts = [];
let nextId = 1;

// TODO 1 : function validate(body, partial = false) — 오류 메시지 배열 return
//          const title = body.title?.trim(), name = body.name?.trim(), text = body.text?.trim();
//          partial 이면 보낸 값만 검사, 아니면 모두 검사
//          title : 1~100자 아니면 'title 은 1~100자' / name : 1~20자 아니면 'name 은 1~20자' / text : 비었으면 'text 는 필수'
// ✏️ 여기에 작성

// TODO 2 : function findPost(req, res) — id 검사 후 게시글 반환, 문제가 있으면 응답을 보내고 null 반환
//          const id = Number(req.params.id);
//          if (!Number.isInteger(id) || id < 1) { res.status(400).json({ error: 'id 는 양의 정수여야 합니다' }); return null; }
//          const post = posts.find(p => p.id === id);
//          if (!post) { res.status(404).json({ error: '게시글이 없습니다' }); return null; }
//          return post;
// ✏️ 여기에 작성

app.get('/health', (req, res) => res.json({ status: 'ok' }));

// TODO 3 : app.get('/posts', …) — q · page(기본 1) · limit(기본 10, 최대 50)
//          const filtered = posts.filter(p => !q || p.title.includes(q) || p.text.includes(q)).toSorted((a, b) => b.id - a.id);
//          const items = filtered.slice((page - 1) * limit, page * limit);
//          res.json({ total: filtered.length, page, limit, items });
// ✏️ 여기에 작성

// TODO 4 : app.get('/posts/:id', (req, res) => { const post = findPost(req, res); if (post) res.json(post); });
//          app.post('/posts', …) — validate 오류가 있으면 400 { error: '입력값 오류', details }
//                                 없으면 { id, title, name, text(모두 trim), createdAt } 저장 → res.status(201).location('/posts/' + id).json(post)
// ✏️ 여기에 작성

// TODO 5 : app.put('/posts/:id', …)   — 전체 검증(validate(body)) → title · name · text 모두 교체 + updatedAt
//          app.patch('/posts/:id', …) — 부분 검증(validate(body, true)) → 보낸 값만 교체 + updatedAt
//          두 경우 모두 결과 객체로 posts 배열의 해당 글을 바꾸고 res.json(updated)
// ✏️ 여기에 작성

// TODO 6 : app.delete('/posts/:id', …) — findPost 로 확인 → posts 에서 제거 → 204
// ✏️ 여기에 작성

// TODO 7 : 404 미들웨어 {"error":"Not Found"} 와 오류 처리 미들웨어 (잘못된 JSON 본문 → 400, 그 밖의 오류 → 500)
//          app.use((err, req, res, next) => { if (err.type === 'entity.parse.failed') return res.status(400).json({ error: 'JSON 형식 오류' }); … });
// ✏️ 여기에 작성

app.listen(PORT, () => console.log('REST 게시판 서버 시작 : http://localhost:' + PORT));

// 🤔 생각해 보기
//   1) 같은 PUT 요청을 두 번 보내면 결과가 어떻게 될까? 같은 POST 요청을 두 번 보내면? (멱등성)
//   2) 게시글이 10만 개라면 GET /posts 에서 filter → toSorted → slice 하는 방식의 문제는? 실무에서는 어떻게 할까?
// ✏️ 1) 
// ✏️ 2) 
