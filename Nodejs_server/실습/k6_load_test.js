// k6 부하 테스트 스크립트 — 서버 05 를 --serve 로 켠 뒤 실행
//   node 05_blocking_benchmark.mjs --serve
//   k6 run k6_load_test.js                       (다른 터미널에서)
//   k6 run -e TARGET=/block k6_load_test.js      (블로킹 경로 측정)
// 설치 : Windows  winget install k6 --source winget   ·  macOS  brew install k6
import http from 'k6/http';
import { check } from 'k6';

const TARGET = __ENV.TARGET || '/wait';

export const options = {
    vus: 20,             // 동시에 요청하는 가상 사용자 수
    duration: '10s',     // 테스트 시간
    thresholds: {
        http_req_duration: ['p(95)<500'],   // 95% 요청이 500ms 안에 끝나야 통과
    },
};

export default function () {
    const res = http.get('http://localhost:3000' + TARGET);
    check(res, { '상태 코드 200': (r) => r.status === 200 });
}
