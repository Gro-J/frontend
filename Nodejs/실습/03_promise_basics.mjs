/*
 =====================================================================
  [비동기 03] Promise 기초 — 만들기 · 상태 · then · catch                    ★★☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · new Promise((resolve, reject) => { … }) 로 Promise 를 직접 만든다
    · Promise 의 세 가지 상태 : 대기(pending) → 이행(fulfilled) 또는 거부(rejected), 한 번 정해지면 바뀌지 않음(settled)
    · executor 는 즉시(동기로) 실행되고, then · catch 콜백은 나중에(비동기로) 실행됨을 확인한다
  📌 요구사항
    ① delay(ms, value) : ms 뒤에 value 로 이행되는 Promise 를 return
    ② executor 가 즉시 실행되는지 확인 — Promise 를 만든 직후 상태를 inspect 로 출력 (pending)
    ③ myWork(work) : 'done' 이면 resolve('게임 가능'), 아니면 reject(new Error('게임 불가능'))
       myWork('done').then(…) · myWork('doing').catch(…) 로 결과 출력
    ④ resolve 를 두 번, reject 를 한 번 더 호출해도 처음 결정만 유지되는지 확인
    ⑤ 100ms 뒤 이행된 Promise 의 then 결과와 이행된 뒤의 상태 출력
    ⑥ ① 의 delay 로 100ms 뒤 값을 받아 출력
  ▶ 실행 : node 03_promise_basics.mjs
  ✅ 완성 기준 (터미널 출력)
     1. Promise 생성 전
     2. executor 는 즉시 실행
     3. 생성 직후 상태 : Promise { <pending> }
     4. myWork('done') → 게임 가능
     5. 한 번 정해지면 끝 : 첫 번째
     6. myWork('doing') → 오류 : 게임 불가능
     7. 100ms 뒤 then : 게임 가능
     8. 이행된 뒤 상태 : Promise { '게임 가능' }
     9. delay → 100ms 뒤 도착
 =====================================================================
*/
import { inspect } from 'node:util';     // inspect(promise) : Promise 의 현재 상태를 문자열로 보여 준다

// TODO 1 : function delay(ms, value) {
//              return new Promise(resolve => setTimeout(() => resolve(value), ms));
//          }
// ✏️ 여기에 작성

// TODO 2 : console.log('1. Promise 생성 전');
//          const p = new Promise(resolve => { console.log('2. executor 는 즉시 실행'); setTimeout(() => resolve('게임 가능'), 100); });
//          console.log('3. 생성 직후 상태 : ' + inspect(p));
// ✏️ 여기에 작성

// TODO 3 : function myWork(work) — return new Promise((resolve, reject) => { work === 'done' ? resolve('게임 가능') : reject(new Error('게임 불가능')); });
//          myWork('done').then(v => console.log("4. myWork('done') → " + v));
//          myWork('doing').catch(err => console.log("6. myWork('doing') → 오류 : " + err.message));
// ✏️ 여기에 작성

// TODO 4 : new Promise((resolve, reject) => { resolve('첫 번째'); resolve('두 번째'); reject(new Error('무시됨')); })
//              .then(v => console.log('5. 한 번 정해지면 끝 : ' + v));
// ✏️ 여기에 작성

// TODO 5 : p.then(v => { console.log('7. 100ms 뒤 then : ' + v); console.log('8. 이행된 뒤 상태 : ' + inspect(p)); });
// ✏️ 여기에 작성

// TODO 6 : delay(100, '100ms 뒤 도착').then(v => console.log('9. delay → ' + v));
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) executor 안에서 resolve 를 호출하지 않으면 then 콜백은 어떻게 될까?
//   2) 출력 4 · 5 · 6 은 모두 기다림 없이 결정된 Promise 인데, 왜 3 보다 뒤에 출력될까?
// ✏️ 1) 
// ✏️ 2) 
