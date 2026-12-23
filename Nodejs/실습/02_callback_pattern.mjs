/*
 =====================================================================
  [비동기 02] 콜백 패턴 — 에러 우선 콜백과 콜백 지옥                          ★★☆☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 비동기 함수가 결과를 return 이 아니라 콜백으로 "나중에" 전달하는 이유를 안다
    · Node.js 의 약속인 에러 우선 콜백 callback(err, data) 을 작성하고 처리한다
    · 3단계 회원가입(DB 저장 → 메일 발송 → 결과 생성)을 콜백으로 이어 보며 콜백 지옥을 직접 겪는다
  📌 요구사항
    ① saveDB(user, callback)   : 200ms 뒤 — 이메일에 '@' 가 없으면 callback(new Error('이메일 형식 오류 (이메일)'))
                                 있으면 '[DB] 저장 : 이름' 출력 후 callback(null, { ...user, id: nextId++ })
    ② sendEmail(user, callback) : 200ms 뒤 '[메일] 환영 메일 발송 : 이메일' 출력 후 callback(null, { ...user, mailed: true })
    ③ getResult(user, callback) : 100ms 뒤 callback(null, '이름님 가입 완료 (id: 번호)')
    ④ register(user, done)      : ①→②→③ 을 콜백 안에서 차례로 호출, 단계마다 err 확인, 마지막에 done(null, 결과)
    ⑤ [실행] andy 가입 → 끝나면 이메일이 잘못된 bora 가입 → 끝나면 없는 파일 읽기(fs.readFile) 오류 코드 출력
  ▶ 실행 : node 02_callback_pattern.mjs
  ✅ 완성 기준 (터미널 출력 · 약 1초)
     [DB] 저장 : andy
     [메일] 환영 메일 발송 : andy@test.com
     결과 : andy님 가입 완료 (id: 101)
     실패 : 이메일 형식 오류 (bora-test.com)
     파일 읽기 실패 : ENOENT
 =====================================================================
*/
import { readFile } from 'node:fs';

let nextId = 101;
const andy = { email: 'andy@test.com', password: '1234', name: 'andy' };
const bora = { email: 'bora-test.com', password: '5678', name: 'bora' };

// TODO 1 : function saveDB(user, callback) — setTimeout 200ms 안에서
//          if (!user.email.includes('@')) { callback(new Error('이메일 형식 오류 (' + user.email + ')')); return; }
//          console.log('[DB] 저장 : ' + user.name);   callback(null, { ...user, id: nextId++ });
// ✏️ 여기에 작성

// TODO 2 : function sendEmail(user, callback) — 200ms 뒤 '[메일] 환영 메일 발송 : ' + user.email 출력 → callback(null, { ...user, mailed: true })
//          function getResult(user, callback) — 100ms 뒤 callback(null, user.name + '님 가입 완료 (id: ' + user.id + ')')
// ✏️ 여기에 작성

// TODO 3 : function register(user, done)
//          saveDB(user, (err, saved) => {
//              if (err) return done(err);
//              sendEmail(saved, (err, mailed) => {
//                  if (err) return done(err);
//                  getResult(mailed, (err, result) => { … done(null, result); });
//              });
//          });
// ✏️ 여기에 작성

// TODO 4 : [실행] register(andy, (err, result) => {
//              err 이면 '실패 : ' + err.message, 아니면 '결과 : ' + result 출력
//              → 이어서 register(bora, …) 를 같은 방식으로 호출
//              → 그 콜백 안에서 readFile('없는파일.txt', (err) => console.log('파일 읽기 실패 : ' + err.code));
//          });
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) saveDB 안에서 return callback(…) 대신 결과를 그냥 return 하면 register 는 결과를 받을 수 있을까?
//   2) 회원가입에 '쿠폰 발급' 단계를 하나 더 넣으려면 코드 어디를 어떻게 고쳐야 할까? 무엇이 불편할까?
// ✏️ 1) 
// ✏️ 2) 
