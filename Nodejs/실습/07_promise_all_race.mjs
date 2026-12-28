/*
 =====================================================================
  [비동기 07] 여러 Promise 다루기 — 순차 vs 병렬 · all · allSettled · race · any   ★★★★☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 서로 기다릴 필요가 없는 작업은 동시에 시작해 Promise.all 로 모으면 시간이 크게 준다
    · all(하나라도 실패하면 실패) · allSettled(모두 끝까지) · race(가장 먼저 끝난 것) · any(가장 먼저 성공한 것) 를 구분한다
    · race 로 시간 제한(timeout)을 만든다
  📌 요구사항
    ① request(name, ms, ok = true) : ms 뒤 '이름 데이터' 로 이행, ok 가 false 면 Error('이름 응답 실패') 로 거부
    ② 순차 : await 를 세 번 (회원 300ms · 주문 200ms · 공지 100ms) → 걸린 시간
       병렬 : Promise.all([…]) → 걸린 시간과 결과 배열   (시간은 100ms 단위로 반올림해 '약 n ms')
    ③ all 의 빠른 실패 : 주문 서버가 실패하면 전체가 거부됨을 try / catch 로 확인
    ④ allSettled : 성공 · 실패 결과를 모두 받아 status 별로 출력
    ⑤ withTimeout(promise, ms) : Promise.race 로 ms 안에 끝나지 않으면 Error('시간 초과 (ms ms)')
    ⑥ any : 가장 먼저 "성공한" 서버 결과 · 모두 실패하면 AggregateError
  ▶ 실행 : node 07_promise_all_race.mjs
  ✅ 완성 기준 (터미널 출력 · 약 2초)
     순차 : 약 600ms
     병렬(all) : 약 300ms → 회원 데이터, 주문 데이터, 공지 데이터
     all 실패 : 주문 응답 실패 (약 200ms 에 즉시 실패)
     allSettled : fulfilled 회원 데이터 / rejected 주문 응답 실패 / fulfilled 공지 데이터
     race : 빠른 서버 데이터
     race 시간 제한 : 시간 초과 (200ms)
     any : B 서버 데이터
     any 모두 실패 : AggregateError (2개 실패)
 =====================================================================
*/
import { setTimeout as sleep } from 'node:timers/promises';

const round = ms => Math.round(ms / 100) * 100;     // 걸린 시간을 100ms 단위로 반올림
const since = start => '약 ' + round(performance.now() - start) + 'ms';

// TODO 1 : function request(name, ms, ok = true) — return sleep(ms).then(() => { if (!ok) throw new Error(name + ' 응답 실패'); return name + ' 데이터'; });
// ✏️ 여기에 작성

// TODO 2 : 순차 — let start = performance.now();  await request('회원', 300);  await request('주문', 200);  await request('공지', 100);
//                 console.log('순차 : ' + since(start));
//          병렬 — start = performance.now();
//                 const all = await Promise.all([request('회원', 300), request('주문', 200), request('공지', 100)]);
//                 console.log('병렬(all) : ' + since(start) + ' → ' + all.join(', '));
// ✏️ 여기에 작성

// TODO 3 : start = performance.now();
//          try { await Promise.all([request('회원', 300), request('주문', 200, false), request('공지', 100)]); }
//          catch (err) { console.log('all 실패 : ' + err.message + ' (' + since(start) + ' 에 즉시 실패)'); }
// ✏️ 여기에 작성

// TODO 4 : const settled = await Promise.allSettled([request('회원', 300), request('주문', 200, false), request('공지', 100)]);
//          settled.map(r => r.status + ' ' + (r.status === 'fulfilled' ? r.value : r.reason.message)).join(' / ') 출력
// ✏️ 여기에 작성

// TODO 5 : console.log('race : ' + await Promise.race([request('느린 서버', 300), request('빠른 서버', 100)]));
//          function withTimeout(promise, ms) — return Promise.race([promise, sleep(ms).then(() => { throw new Error('시간 초과 (' + ms + 'ms)'); })]);
//          try { await withTimeout(request('느린 서버', 500), 200); } catch (err) { console.log('race 시간 제한 : ' + err.message); }
// ✏️ 여기에 작성

// TODO 6 : console.log('any : ' + await Promise.any([request('A 서버', 50, false), request('B 서버', 200), request('C 서버', 300)]));
//          try { await Promise.any([request('A 서버', 50, false), request('B 서버', 100, false)]); }
//          catch (err) { console.log('any 모두 실패 : ' + err.name + ' (' + err.errors.length + '개 실패)'); }
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) 회원 정보로 주문 목록을 조회해야 한다면(주문 요청에 회원 id 가 필요) Promise.all 로 동시에 보낼 수 있을까?
//   2) 사용자 100명에게 메일을 보낼 때 all 과 allSettled 중 무엇이 알맞을까?
// ✏️ 1) 
// ✏️ 2) 
