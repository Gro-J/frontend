/*
 =====================================================================
  [비동기 01] 실행 순서 예측하기 — 동기 · 마이크로태스크 · 타이머 · I/O      ★☆☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 자바스크립트(Node.js)는 한 번에 한 줄씩 실행하는 싱글 스레드임을 이해한다
    · 비동기 콜백은 "지금 코드가 모두 끝난 뒤" 이벤트 루프가 실행함을 출력 순서로 확인한다
    · 우선순위 : 동기 코드 → process.nextTick → Promise(마이크로태스크) → 타이머 → I/O → setImmediate
  📌 요구사항
    ① 1라운드(파일 최상위) : 동기 코드 2줄, Promise.then, setTimeout 0 의 순서 확인
    ② 2라운드(타이머 콜백 안) : 동기 코드, process.nextTick, Promise.then 의 순서 확인
    ③ 3라운드(readFile 콜백 안) : setTimeout 0 과 setImmediate 중 무엇이 먼저인지 확인
    ※ 각 console.log 는 알파벳 순서대로 출력되어야 한다 → 코드에 적힌 순서와 출력 순서가 다른 이유를 설명할 수 있으면 성공
  ▶ 실행 : node 01_event_loop_order.mjs
  ✅ 완성 기준 (터미널 출력)
     --- 1라운드 : 최상위 코드 ---
     A 동기 시작
     B 동기 끝
     C Promise.then (마이크로태스크)
     D setTimeout 0 (타이머)
     --- 2라운드 : 타이머 콜백 안 ---
     E 콜백 안의 동기 코드
     F process.nextTick
     G Promise.then
     --- 3라운드 : I/O 콜백 안 ---
     H readFile 완료 (I/O 콜백)
     I setImmediate (check 단계)
     J setTimeout 0 (다음 바퀴 타이머)
 =====================================================================
*/
import { readFile } from 'node:fs';

console.log('--- 1라운드 : 최상위 코드 ---');

// TODO 1 : console.log('A 동기 시작');
// ✏️ 여기에 작성
console.log('A 동기 시작');
// TODO 2 : setTimeout(() => { … }, 0);  — 콜백 안에서 아래 순서로 작성
//          ① console.log('D setTimeout 0 (타이머)');   ② console.log('--- 2라운드 : 타이머 콜백 안 ---');
//          ③ console.log('E 콜백 안의 동기 코드');
//          ④ Promise.resolve().then(() => console.log('G Promise.then'));
//          ⑤ process.nextTick(() => console.log('F process.nextTick'));     ← G 보다 아래에 적지만 먼저 출력됨
//          ⑥ readFile(import.meta.filename, () => {                          ← 이 파일 자신을 읽는다
//                 console.log('--- 3라운드 : I/O 콜백 안 ---');   console.log('H readFile 완료 (I/O 콜백)');
//                 setTimeout(() => console.log('J setTimeout 0 (다음 바퀴 타이머)'), 0);
//                 setImmediate(() => console.log('I setImmediate (check 단계)'));     ← J 보다 아래에 적지만 먼저 출력됨
//             });
setTimeout(() => {
  console.log('D setTimeout 0 (타이머)');
  console.log('--- 2라운드 : 타이머 콜백 안 ---');
  console.log('E 콜백 안의 동기 코드');
  Promise.resolve().then(() => console.log('G Promise.then'));
  process.nextTick(() => console.log('F process.nextTick')); // G 보다 아래에 적지만 먼저 출력됨
  readFile(import.meta.filename, () => { // 이 파일 자신을 읽는다
    console.log('--- 3라운드 : I/O 콜백 안 ---');
    console.log('H readFile 완료 (I/O 콜백)');
    setTimeout(() => console.log('J setTimeout 0 (다음 바퀴 타이머)'), 0);
    setImmediate(() => console.log('I setImmediate (check 단계)')); // J 보다 아래에 적지만 먼저 출력됨
  });
}, 0);
// TODO 3 : Promise.resolve().then(() => console.log('C Promise.then (마이크로태스크)'));
// ✏️ 여기에 작성
Promise.resolve().then(() => console.log('C Promise.then (마이크로태스크)'));
// TODO 4 : console.log('B 동기 끝');
// ✏️ 여기에 작성
console.log('B 동기 끝');

// 🤔 생각해 보기
//   1) setTimeout(콜백, 0) 의 0 은 "0ms 뒤에 반드시 실행" 이라는 뜻일까?
//   2) 이 파일 최상위(1라운드)에 process.nextTick 을 추가하면 Promise.then 보다 먼저 출력될까? 직접 실험해 보자.
// ✏️ 1) 
// ✏️ 2) 
