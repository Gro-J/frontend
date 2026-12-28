/*
 =====================================================================
  [서버 10] 종합 프로젝트 — 모듈로 나눈 게시판 API + 파일 저장             ★★★★★
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 한 파일에 몰려 있던 서버 코드를 역할별 모듈(서버 시작 · 앱 설정 · 라우터 · 저장소)로 나눈다
    · express.Router 로 /posts 관련 라우트를 묶고 app.use('/posts', router) 로 연결한다
    · 저장소(store)를 JSON 파일로 바꿔 서버를 다시 켜도 게시글이 유지되게 한다 (async 처리 함수 + Express 5 오류 전달)
    · 브라우저 화면(다른 주소)에서 호출할 수 있도록 CORS 헤더를 붙인다
  📁 구성
     server.mjs        서버 시작 (이 파일) — 저장소를 만들고 앱을 받아 listen
     app.mjs           Express 앱 설정 — 공통 미들웨어 · 라우터 연결 · 404 · 오류 처리
     routes/posts.mjs  /posts 라우터 — 서버 09 와 같은 API 스펙
     store.mjs         PostStore — data/posts.json 에 읽고 쓰기
  📌 요구사항 (각 파일의 TODO 순서 : store → routes/posts → app → server)
    ① 데이터 파일 경로는 환경변수 DATA_FILE, 없으면 이 폴더의 data/posts.json
    ② 서버 09 의 API(목록 · 상세 · 등록 · 전체 수정 · 부분 수정 · 삭제 · 검증 · 검색 · 페이지)를 그대로 제공
    ③ 등록 · 수정 · 삭제 때마다 파일에 저장 → 서버를 껐다 켜도 데이터 유지
    ④ GET /health → {"status":"ok","posts":게시글 수}
  ▶ 실행 : node 10_board_project/server.mjs   (또는 npm run board)  → Postman 컬렉션 「Nodejs 게시판 API」 전체 실행
  ✅ 완성 기준
     Postman 컬렉션 실행 결과 : 모든 테스트 통과
     게시글 등록 → 서버 종료(Ctrl + C) → 다시 실행 → GET /posts 에 그대로 남아 있음
     data/posts.json 파일에 { "nextId": n, "posts": [ … ] } 형식으로 저장됨
 =====================================================================
*/
import { join } from 'node:path';
import { PostStore } from './store.mjs';
import { createApp } from './app.mjs';

const PORT = process.env.PORT ?? 3000;

// TODO 1 : const file = process.env.DATA_FILE ?? join(import.meta.dirname, 'data', 'posts.json');
//          const store = new PostStore(file);
//          await store.load();
//          const app = createApp(store);
//          app.listen(PORT, () => console.log('게시판 서버 시작 : http://localhost:' + PORT + '  (데이터 : ' + file + ')'));
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) 파일을 나누기 전(서버 09)과 비교해, 게시글 저장 방식을 MySQL 로 바꾸려면 어느 파일만 고치면 될까?
//   2) 두 사람이 거의 동시에 글을 등록하면 JSON 파일 저장 방식에 어떤 문제가 생길 수 있을까?
// ✏️ 1) 
// ✏️ 2) 
