# Node.js 비동기 처리 실습

각 파일의 TODO 주석을 순서대로 완성하세요.

| No | 실습 | 난이도 | 실행 |
|---|---|---|---|
| 01 | 실행 순서 예측하기 — 동기 · 마이크로태스크 · 타이머 · I/O | ★☆☆☆☆ | `node 01_event_loop_order.mjs` |
| 02 | 콜백 패턴 — 에러 우선 콜백과 콜백 지옥 | ★★☆☆☆ | `node 02_callback_pattern.mjs` |
| 03 | Promise 기초 — 만들기 · 상태 · then · catch | ★★☆☆☆ | `node 03_promise_basics.mjs` |
| 04 | then 체이닝 — 콜백 지옥을 한 줄 흐름으로 | ★★★☆☆ | `node 04_promise_chaining.mjs` |
| 05 | Promise 에러 처리 — catch · finally · 다시 던지기 · 대체값 | ★★★☆☆ | `node 05_promise_error_handling.mjs` |
| 06 | async / await — Promise 를 동기 코드처럼 읽기 | ★★★☆☆ | `node 06_async_await.mjs` |
| 07 | 여러 Promise 다루기 — 순차 vs 병렬 · all · allSettled · race · any | ★★★★☆ | `node 07_promise_all_race.mjs` |
| 08 | Node.js 의 Promise API — promisify · fs/promises · events.once | ★★★☆☆ | `node 08_node_promise_api.mjs` |
| 09 | fetch 로 API 다루기 — 영화 순위 TOP N | ★★★★☆ | `node 09_fetch_api.mjs` |
| 10 | 종합 프로젝트 — 회원가입 처리 파이프라인 | ★★★★★ | `node 10_signup_pipeline.mjs` |

## 실행 방법
1. Node.js 22 이상을 설치합니다 (`node -v` 로 확인, 권장 : 현재 LTS).
2. 이 폴더에서 터미널을 열고 `node 파일이름.mjs` 로 실행합니다.
3. 각 파일 맨 위 주석의 **완성 기준** 과 터미널 출력이 같으면 성공입니다.

- 별도 패키지 설치(npm install)가 필요 없습니다. 09 는 실행할 때 내 컴퓨터에 연습용 API 서버를 잠시 켜므로 인터넷 없이도 됩니다.
- 08 은 실행 중 이 폴더에 `lab-data` 폴더를 만들었다가 마지막에 지웁니다.
