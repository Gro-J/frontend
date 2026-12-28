/*
 =====================================================================
  [서버 05] 성능 측정 — 블로킹 처리 vs 논블로킹 처리                       ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 싱글 스레드 서버에서 동기(블로킹) 코드가 다른 요청을 모두 기다리게 만든다는 것을 숫자로 확인한다
    · 같은 100ms 라도 "기다리기(I/O · 타이머)" 와 "계산하기(CPU)" 는 서버 처리량에 전혀 다른 영향을 준다
    · Promise.all + fetch 로 동시 요청을 보내는 간단한 부하 측정기를 만든다
  📌 요구사항
    ① GET /wait  : 100ms 를 "비동기로" 기다린 뒤 'waited'   (timers/promises 의 setTimeout)
    ② GET /block : 100ms 동안 while 문으로 CPU 를 붙잡은 뒤 'blocked'
    ③ bench(path, n) : 서버에 n 개 요청을 동시에 보내 모두 끝날 때까지 걸린 ms 를 return
    ④ 실행하면 서버를 켜고 /wait · /block 에 각각 20개씩 동시 요청 → 결과 출력 후 서버 종료
    ⑤ node 05_blocking_benchmark.mjs --serve 로 실행하면 측정 없이 서버만 켠다 (k6 · Postman 으로 직접 측정할 때)
  ▶ 실행 : node 05_blocking_benchmark.mjs        (k6 사용 : node 05_blocking_benchmark.mjs --serve  →  k6 run k6_load_test.js)
  ✅ 완성 기준 (터미널 출력)
     /wait  20건 동시 요청 : 0.5초 미만 — 기다리는 동안 다른 요청을 처리
     /block 20건 동시 요청 : 1.5초 이상 — 요청이 한 줄로 서서 차례를 기다림
     결론 : 싱글 스레드 서버에서는 CPU 를 오래 붙잡는 동기 코드를 피한다
 =====================================================================
*/
import http from 'node:http';
import { setTimeout as sleep } from 'node:timers/promises';

const PORT = process.env.PORT ?? 3000;

const server = http.createServer(async (req, res) => {
    // TODO 1 : if (req.url === '/wait') { await sleep(100); return res.end('waited'); }
    // ✏️ 여기에 작성

    // TODO 2 : if (req.url === '/block') { const start = Date.now(); while (Date.now() - start < 100) {} return res.end('blocked'); }
    // ✏️ 여기에 작성

    res.statusCode = 404;
    res.end('404');
});

// TODO 3 : async function bench(path, n) {
//              const start = performance.now();
//              await Promise.all(Array.from({ length: n }, () => fetch('http://localhost:' + PORT + path).then(r => r.text())));
//              return performance.now() - start;
//          }
// ✏️ 여기에 작성

server.listen(PORT, async () => {
    if (process.argv.includes('--serve')) {
        console.log('측정용 서버 시작 : http://localhost:' + PORT + '  (/wait · /block)');
        return;
    }
    // TODO 4 : const waitMs = await bench('/wait', 20);   const blockMs = await bench('/block', 20);
    //          console.log('/wait  20건 동시 요청 : ' + (waitMs < 500 ? '0.5초 미만' : '0.5초 이상') + ' — 기다리는 동안 다른 요청을 처리');
    //          console.log('/block 20건 동시 요청 : ' + (blockMs >= 1500 ? '1.5초 이상' : '1.5초 미만') + ' — 요청이 한 줄로 서서 차례를 기다림');
    //          console.log('결론 : 싱글 스레드 서버에서는 CPU 를 오래 붙잡는 동기 코드를 피한다');
    //          console.error('(참고 : 실제 측정값 /wait ' + Math.round(waitMs) + 'ms · /block ' + Math.round(blockMs) + 'ms)');
    // ✏️ 여기에 작성

    server.close();
});

// 🤔 생각해 보기
//   1) /block 처리 중에 다른 사람이 /wait 를 요청하면 그 사람도 기다려야 할까? 왜 그럴까?
//   2) 꼭 필요한 무거운 계산(이미지 변환 등)은 Node.js 에서 어떻게 처리할까?
// ✏️ 1) 
// ✏️ 2) 
