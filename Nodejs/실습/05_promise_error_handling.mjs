/*
 =====================================================================
  [비동기 05] Promise 에러 처리 — catch · finally · 다시 던지기 · 대체값       ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 체인 중간에서 거부(reject)되거나 throw 하면 다음 then 들을 건너뛰고 가장 가까운 catch 로 간다
    · finally 는 성공 · 실패와 관계없이 실행된다 (로딩 종료 · 자원 정리)
    · catch 에서 Error 를 return 하면 오류가 "성공 값"으로 바뀌어 사라지는 함정을 확인하고 바르게 고친다
    · then(성공, 실패) 두 번째 인자보다 catch 를 쓰는 이유를 확인한다
  📌 요구사항
    ① registerByPromise(user) : saveDB → sendEmail → getResult (이메일에 '@' 가 없으면 saveDB 에서 거부)
       잘못된 이메일로 호출 → catch 로 메시지 출력 → finally 로 '완료' 출력
    ② ✗ 함정 : .catch(error => new Error(error)) 뒤의 then 이 무엇을 받는지 확인
       ✓ 수정 : catch 에서 로그를 남기고 throw 로 다시 던지기 (원인은 { cause } 로 보존)
    ③ 대체값 : getPrice('없는상품') 실패 시 catch 에서 0 을 return 하여 체인을 계속 진행
    ④ then 의 성공 콜백 안에서 throw 한 오류를 두 번째 인자(실패 콜백)는 못 잡고 뒤의 catch 가 잡는지 확인
    ⑤ ①→②→③→④ 를 하나의 체인으로 순서대로 실행
  ▶ 실행 : node 05_promise_error_handling.mjs
  ✅ 완성 기준 (터미널 출력)
     ① catch : 이메일 형식 오류 (bora-test.com)
     ① finally : 완료 (성공 · 실패와 무관)
     ② ✗ 함정 : then 으로 도착 — 값이 Error 객체? true
     ② ✓ 수정 : catch 에서 기록 → 다시 던짐
     ② ✓ 바깥에서 받음 : 회원가입 실패 / 원인 : 이메일 형식 오류 (bora-test.com)
     ③ 가격 조회 실패 → 대체값 0원으로 계속 진행
     ④ 두 번째 인자는 못 잡고 catch 가 잡음 : then 안에서 발생한 오류
 =====================================================================
*/
const delay = (ms, value) => new Promise(resolve => setTimeout(() => resolve(value), ms));
const bora = { email: 'bora-test.com', name: 'bora' };
const prices = { 키보드: 59000, 마우스: 29000 };

const saveDB = user => delay(50).then(() => {
    if (!user.email.includes('@')) throw new Error('이메일 형식 오류 (' + user.email + ')');   // then 안의 throw = 거부
    return { ...user, id: 101 };
});
const sendEmail = user => delay(50, { ...user, mailed: true });
const getResult = user => delay(50, user.name + '님 가입 완료');
const registerByPromise = user => saveDB(user).then(sendEmail).then(getResult);
const getPrice = name => delay(50).then(() => {
    if (!(name in prices)) throw new Error('없는 상품 : ' + name);
    return prices[name];
});

// TODO 1 : function demo1() — return registerByPromise(bora)
//              .then(result => console.log('성공 : ' + result))            ← 실행되지 않음
//              .catch(err => console.log('① catch : ' + err.message))
//              .finally(() => console.log('① finally : 완료 (성공 · 실패와 무관)'));
// ✏️ 여기에 작성

// TODO 2 : function demo2()
//          ✗ return registerByPromise(bora)
//                .catch(error => new Error(error))     ← 오류를 삼키는 코드
//                .then(v => console.log('② ✗ 함정 : then 으로 도착 — 값이 Error 객체? ' + (v instanceof Error)))
//          ✓ 이어서 .then(() => registerByPromise(bora)
//                .catch(err => { console.log('② ✓ 수정 : catch 에서 기록 → 다시 던짐'); throw new Error('회원가입 실패', { cause: err }); }))
//            .catch(err => console.log('② ✓ 바깥에서 받음 : ' + err.message + ' / 원인 : ' + err.cause.message));
// ✏️ 여기에 작성

// TODO 3 : function demo3() — return getPrice('없는상품')
//              .catch(() => 0)                                                       ← 대체값으로 회복
//              .then(price => console.log('③ 가격 조회 실패 → 대체값 ' + price + '원으로 계속 진행'));
// ✏️ 여기에 작성

// TODO 4 : function demo4() — return Promise.resolve('ok')
//              .then(v => { throw new Error('then 안에서 발생한 오류'); },
//                    err => console.log('두 번째 인자 : ' + err.message))           ← 실행되지 않음
//              .catch(err => console.log('④ 두 번째 인자는 못 잡고 catch 가 잡음 : ' + err.message));
// ✏️ 여기에 작성

// TODO 5 : [실행] demo1().then(demo2).then(demo3).then(demo4);
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) catch 를 하나도 달지 않은 거부된 Promise 가 있으면 Node.js 는 어떻게 될까?
//   2) catch 를 체인 "중간"에 두는 경우와 "맨 끝"에 두는 경우는 각각 언제 쓸까?
// ✏️ 1) 
// ✏️ 2) 
