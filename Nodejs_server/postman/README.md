# 게시판 API Postman 테스트

| 파일 | 내용 |
|---|---|
| `Nodejs_게시판_API.postman_collection.json` | 요청 17개 · 테스트 41개 (서버 확인 → 등록 → 조회 → 수정 · 검색 → 오류 케이스 → 삭제) |
| `Nodejs_게시판_local.postman_environment.json` | 환경 「Nodejs 게시판 local」 — `baseUrl = http://localhost:3000` |

## 사용 방법
1. 실습 폴더에서 서버 실행 : `node 09_board_rest.mjs` 또는 `node 10_board_project/server.mjs`
2. Postman 데스크톱 앱 → 왼쪽 위 **Import** → 두 파일을 끌어다 놓기
3. 오른쪽 위 환경 목록에서 **Nodejs 게시판 local** 선택
4. 요청을 하나씩 **Send** → 응답과 **Test Results** 확인 (테스트 코드는 각 요청의 **Scripts → Post-response** 탭)
5. 컬렉션 이름 옆 **…** → **Run collection** → **Run** : 17개 요청을 순서대로 실행

- 등록 응답의 id 는 컬렉션 변수 `postId` · `formPostId` 에 저장되어 상세 · 수정 · 삭제 요청에서 자동으로 쓰입니다.
- 마지막 폴더에서 테스트로 만든 글을 지우므로 같은 서버에 여러 번 실행해도 통과합니다.
- 포트를 바꿨다면 환경의 `baseUrl` 을 고칩니다 (예 : `http://localhost:3001`).
- 명령줄 실행 : `npx newman run Nodejs_게시판_API.postman_collection.json -e Nodejs_게시판_local.postman_environment.json`
