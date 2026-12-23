/*
 =====================================================================
  [비동기 04] then 체이닝 — 콜백 지옥을 한 줄 흐름으로                        ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · then 은 항상 "새 Promise"를 돌려주므로 점(.)으로 이어 쓸 수 있음을 안다
    · then 콜백이 return 한 값(또는 Promise)이 다음 then 으로 전달되는 규칙을 익힌다
    · 실습 02 의 콜백 지옥 회원가입을 Promise 체이닝으로 바꾼다
    · Promise 안에서 Promise 를 중첩하지 않고 then 으로 평평하게 연결한다
  📌 요구사항
    ① saveDB · sendEmail · getResult 를 "Promise 를 return 하는 함수"로 작성 (delay 사용, 결과는 실습 02 와 같음)
    ② registerByPromise(user) : saveDB(user).then(sendEmail).then(getResult) 를 return
       호출 직후 반환값을 inspect 로 출력해 아직 pending 임을 확인
    ③ 값 전달 규칙 : 1 → +1 → (100ms 뒤) ×10 → 결과 출력, return 이 없는 then 다음 값 출력
    ④ 중첩 대신 연결 : myWork('done').then(playGame).then(console.log)
    ⑤ 위 ②→③→④ 를 하나의 체인으로 이어 순서대로 실행
  ▶ 실행 : node 04_promise_chaining.mjs
  ✅ 완성 기준 (터미널 출력)
     호출 직후 : Promise { <pending> }
     [DB] 저장 : andy
     [메일] 환영 메일 발송 : andy@test.com
     결과 : andy님 가입 완료 (id: 101)
     값 전달 : 1 → 2 → 20
     return 이 없으면 : undefined
     게임 가능 → 게임 시작!
     체인 끝
 =====================================================================
*/
import { inspect } from 'node:util';

let nextId = 101;
const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));
const myWork = work => (work === 'done' ? Promise.resolve('게임 가능') : Promise.reject(new Error('게임 불가능')));
const myUser = { email: 'andy@test.com', password: '1234', name: 'andy' };

// TODO 1 : Promise 를 return 하는 세 함수
//          const saveDB    = user => delay(100).then(() => { console.log('[DB] 저장 : ' + user.name); return { ...user, id: nextId++ }; });
//          const sendEmail = user => delay(100).then(() => { console.log('[메일] 환영 메일 발송 : ' + user.email); return { ...user, mailed: true }; });
//          const getResult = user => delay(50, user.name + '님 가입 완료 (id: ' + user.id + ')');
// ✏️ 여기에 작성

// TODO 2 : function registerByPromise(user) { return saveDB(user).then(sendEmail).then(getResult); }
// ✏️ 여기에 작성

// TODO 3 : function valueDemo() — return Promise.resolve(1)
//              .then(v => v + 1)                     ← 일반 값 return
//              .then(v => delay(100, v * 10))        ← Promise return : 끝날 때까지 기다림
//              .then(v => console.log('값 전달 : 1 → 2 → ' + v))
//              .then(() => {})                                                ← 아무것도 return 하지 않음
//              .then(v => console.log('return 이 없으면 : ' + v));
// ✏️ 여기에 작성

// TODO 4 : const playGame = result => delay(100, result + ' → 게임 시작!');
//          function flatDemo() { return myWork('done').then(playGame).then(console.log); }
//          ✗ 중첩 : myWork('done').then(r => { playGame(r).then(v => console.log(v)); })   ← 이렇게 쓰지 않는다
// ✏️ 여기에 작성

// TODO 5 : [실행] const pending = registerByPromise(myUser);
//          console.log('호출 직후 : ' + inspect(pending));
//          pending.then(result => console.log('결과 : ' + result))
//                 .then(valueDemo)
//                 .then(flatDemo)
//                 .then(() => console.log('체인 끝'));
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) TODO 5 에서 .then(valueDemo()) 처럼 괄호를 붙이면 출력 순서가 어떻게 달라질까?
//   2) valueDemo 의 두 번째 then 에서 return 을 빼고 delay(100, v * 10); 만 쓰면 다음 then 은 무엇을 받을까?
// ✏️ 1) 
// ✏️ 2) 
