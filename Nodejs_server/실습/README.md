# Node.js 서버 실습

각 파일의 TODO 주석을 순서대로 완성하세요.

| No | 실습 | 난이도 | 실행 |
|---|---|---|---|
| 01 | OK 를 반환하는 서버 — http.createServer 의 기본 구조 | ★☆☆☆☆ | `node 01_ok_server.mjs` |
| 02 | 라우터 만들기 — 주소(경로)에 따라 다른 응답 | ★★☆☆☆ | `node 02_router.mjs` |
| 03 | 동적으로 응답하기 — 쿼리 스트링과 JSON 응답 | ★★☆☆☆ | `node 03_query_dynamic.mjs` |
| 04 | 라우터 리팩터링 — 경로 맵 · 405 · 500 오류 처리 | ★★★☆☆ | `node 04_router_map.mjs` |
| 05 | 성능 측정 — 블로킹 처리 vs 논블로킹 처리 | ★★★☆☆ | `node 05_blocking_benchmark.mjs` |
| 06 | Express 시작하기 — 서버 02 · 03 을 Express 로 다시 만들기 | ★★☆☆☆ | `node 06_express_hello.mjs` |
| 07 | 미들웨어와 오류 처리 — 요청이 지나가는 파이프라인 | ★★★☆☆ | `node 07_express_middleware.mjs` |
| 08 | 게시판 API 기본 — 목록 · 등록 · 삭제 | ★★★☆☆ | `node 08_board_basic.mjs` |
| 09 | REST 게시판 API — 조회 · 수정 · 입력 검증 · 검색 · 페이지 | ★★★★☆ | `node 09_board_rest.mjs` |
| 10 | 종합 프로젝트 — 모듈로 나눈 게시판 API + 파일 저장 | ★★★★★ | `node 10_board_project/server.mjs` |

## 준비
1. Node.js 22 이상 (`node -v` 로 확인)
2. 이 폴더에서 터미널을 열고 **한 번만** `npm install` (06 ~ 10 에서 쓰는 Express 설치)

## 실행과 확인
- 서버 실습(01 ~ 04 · 06 ~ 10)은 실행하면 `http://localhost:3000` 에서 요청을 기다립니다. 브라우저 · Postman · curl 로 요청하고, 끝나면 터미널에서 `Ctrl + C`.
- 05 는 서버를 켜고 스스로 측정한 뒤 종료합니다. k6 로 측정하려면 `node 05_blocking_benchmark.mjs --serve` 실행 후 다른 터미널에서 `k6 run k6_load_test.js`.
- 09 · 10 게시판 API 는 `Nodejs_서버/postman` 폴더(이 폴더의 상위 폴더 안)의 컬렉션 · 환경 파일을 Postman 에 가져와(Import) 전체 테스트를 실행합니다.
- 포트가 이미 사용 중(EADDRINUSE)이면 앞의 서버를 끄거나 PowerShell 에서 `$env:PORT=3001` 후 실행합니다.
- 10 은 `10_board_project/data/posts.json` 에 게시글을 저장합니다. 처음 상태로 되돌리려면 이 파일을 지웁니다.
