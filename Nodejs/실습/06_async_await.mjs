/*
 =====================================================================
  [비동기 06] async / await — Promise 를 동기 코드처럼 읽기                   ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · async 함수는 항상 Promise 를 반환하고, return 값은 이행 값 · throw 는 거부가 됨을 확인한다
    · await 는 Promise 가 끝날 때까지 "그 async 함수 안에서만" 기다린다 (프로그램 전체가 멈추지 않음)
    · try / catch / finally 로 비동기 오류를 동기 코드처럼 처리한다
    · ES 모듈(.mjs)의 최상위 await, 그리고 forEach 안의 await 함정을 이해한다
  📌 요구사항
    ① myName() 은 100ms 뒤 'andy' 로 이행 · async showName() 이 await 로 받아 출력하고 return
       console.log(showName()) 의 결과(Promise)와 이후 출력 순서 확인
    ② async 함수의 반환값 : return 1 → 이행된 Promise, throw → 거부된 Promise 확인
    ③ countOneToFive() : for…of + await sleep(200) 으로 1 ~ 5 를 0.2초마다 출력 후 '완료'
    ④ try / catch / finally : await myWork('doing') 의 오류를 잡아 출력
    ⑤ forEach 안의 await 는 기다려 주지 않는다 → '반복 끝' 이 먼저, 결과는 끝난 순서(바나나 50ms → 사과 150ms)
       for…of 로 고치면 배열 순서대로 하나씩 기다린 뒤 '반복 끝'
    ⑥ ①~⑤ 는 파일 최상위에서 await 로 하나씩 순서대로 실행한다
  ▶ 실행 : node 06_async_await.mjs
  ✅ 완성 기준 (터미널 출력 · 약 2초)
     showName() 의 반환값 : Promise { <pending> }
     이름 : andy
     await 로 받은 값 : andy
     async 반환 : Promise { 1 } / 거부 처리 : 비동기 오류
     1 / 5 (0.2초 대기)
     2 / 5 (0.2초 대기)
     3 / 5 (0.2초 대기)
     4 / 5 (0.2초 대기)
     5 / 5 (0.2초 대기)
     완료
     catch : 게임 불가능
     finally : 정리 완료
     forEach : 반복 끝
     forEach : 바나나
     forEach : 사과
     for…of : 사과
     for…of : 바나나
     for…of : 반복 끝
 =====================================================================
*/
import { inspect } from 'node:util';
import { setTimeout as sleep } from 'node:timers/promises';   // Node 내장 : ms 뒤 이행되는 Promise 를 주는 setTimeout

const myName = () => sleep(100, 'andy');                       // sleep(ms, 값) → ms 뒤 값으로 이행
const myWork = work => (work === 'done' ? Promise.resolve('게임 가능') : Promise.reject(new Error('게임 불가능')));
const fruits = ['사과', '바나나'];
const fetchFruit = name => sleep(name === '사과' ? 150 : 50, name);   // 사과가 더 오래 걸림

// TODO 1 : async function showName() { const name = await myName(); console.log('이름 : ' + name); return name; }
// ✏️ 여기에 작성

// TODO 2 : async function countOneToFive() — for (const n of [1, 2, 3, 4, 5]) { await sleep(200); console.log(n + ' / 5 (0.2초 대기)'); }  끝나면 '완료'
// ✏️ 여기에 작성

// TODO 3 : async function tryWork() — try { const v = await myWork('doing'); console.log('결과 : ' + v); }
//                                     catch (err) { console.log('catch : ' + err.message); }
//                                     finally { console.log('finally : 정리 완료'); }
// ✏️ 여기에 작성

// TODO 4 : async function forEachTrap() — fruits.forEach(async name => console.log('forEach : ' + await fetchFruit(name)));
//                                        console.log('forEach : 반복 끝');   그 뒤 await sleep(200);  (결과가 다 나올 때까지 잠시 기다림)
//          async function forOfFix()   — for (const name of fruits) console.log('for…of : ' + await fetchFruit(name));
//                                        console.log('for…of : 반복 끝');
// ✏️ 여기에 작성

// TODO 5 : [실행] 파일 최상위에서 await 사용 (.mjs 는 최상위 await 가능)
//          ① const promise = showName();   console.log('showName() 의 반환값 : ' + inspect(promise));
//             const result = await promise;  console.log('await 로 받은 값 : ' + result);
//          ② const one = (async () => 1)();  const bad = (async () => { throw new Error('비동기 오류'); })();
//             console.log('async 반환 : ' + inspect(one) + ' / 거부 처리 : ' + await bad.catch(e => e.message));
//          ③ await countOneToFive();   ④ await tryWork();   ⑤ await forEachTrap();  await forOfFix();
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) 일반 함수(async 가 없는 함수) 안에서 await 를 쓰면 어떻게 될까?
//   2) "async/await 는 내부적으로 제너레이터를 사용한다" 는 설명을 자주 볼 수 있다. 지금도 정확한 설명일까?
// ✏️ 1) 
// ✏️ 2) 
