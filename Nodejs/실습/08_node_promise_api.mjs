/*
 =====================================================================
  [비동기 08] Node.js 의 Promise API — promisify · fs/promises · events.once   ★★★☆☆
 =====================================================================
  ✏️ TODO 주석 아래 "✏️ 여기에 작성" 자리에 코드를 작성하고, node 로 실행해 완성 기준과 비교하세요.
  🎯 학습 목표
    · 콜백 방식 함수(에러 우선 콜백)를 util.promisify 로 Promise 함수로 바꾼다
    · 처음부터 Promise 를 주는 Node 내장 모듈(node:fs/promises · node:timers/promises)을 사용한다
    · 여러 파일을 Promise.all 로 동시에 읽고, JSON 으로 저장 · 다시 읽기를 한다
    · events.once 로 "이벤트가 한 번 일어날 때까지" await 한다
  📌 요구사항
    ① legacyAdd(a, b, callback) (제공 · 콜백 방식) 를 promisify 해서 await 로 결과 받기, 음수면 오류 확인
    ② 이 파일 옆에 lab-data 폴더 생성 → memo1 ~ memo3.txt 저장 (writeFile)
    ③ readdir 로 목록(정렬) → Promise.all + readFile 로 동시에 읽고 파일별 줄 수 · 전체 글자 수 계산
    ④ summary.json 에 { files, lines, chars } 를 JSON 으로 저장 → 다시 읽어 parse 한 값 출력
    ⑤ EventEmitter 가 100ms 뒤 'ready' 이벤트를 보내면 events.once 로 받아 출력
    ⑥ 마지막에 lab-data 폴더를 rm 으로 삭제하고, 삭제됐는지 확인
  ▶ 실행 : node 08_node_promise_api.mjs
  ✅ 완성 기준 (터미널 출력)
     promisify : 2 + 3 = 5
     promisify 오류 : 음수는 더할 수 없습니다
     저장 완료 : memo1.txt, memo2.txt, memo3.txt
     memo1.txt : 2줄
     memo2.txt : 3줄
     memo3.txt : 1줄
     summary.json : {"files":3,"lines":6,"chars":61}
     이벤트 수신 : ready (port 3000)
     정리 완료 : lab-data 삭제됨 (존재? false)
 =====================================================================
*/
import { promisify } from 'node:util';
import { mkdir, writeFile, readdir, readFile, rm, access } from 'node:fs/promises';
import { join } from 'node:path';
import { EventEmitter, once } from 'node:events';

const DIR = join(import.meta.dirname, 'lab-data');     // import.meta.dirname : 이 파일이 있는 폴더 (Node 20.11+)
const MEMOS = {
    'memo1.txt': '비동기는 기다리는 동안\n다른 일을 한다',
    'memo2.txt': '콜백\nPromise\nasync / await',
    'memo3.txt': '이벤트 루프가 콜백을 실행한다'
};

// [제공] 옛날 방식(에러 우선 콜백) 라이브러리 함수라고 가정
function legacyAdd(a, b, callback) {
    setTimeout(() => {
        if (a < 0 || b < 0) return callback(new Error('음수는 더할 수 없습니다'));
        callback(null, a + b);
    }, 50);
}

// TODO 1 : const addAsync = promisify(legacyAdd);
//          console.log('promisify : 2 + 3 = ' + await addAsync(2, 3));
//          try { await addAsync(-1, 3); } catch (err) { console.log('promisify 오류 : ' + err.message); }
// ✏️ 여기에 작성

// TODO 2 : await mkdir(DIR, { recursive: true });
//          await Promise.all(Object.entries(MEMOS).map(([name, text]) => writeFile(join(DIR, name), text)));
//          console.log('저장 완료 : ' + Object.keys(MEMOS).join(', '));
// ✏️ 여기에 작성

// TODO 3 : const names = (await readdir(DIR)).sort();
//          const texts = await Promise.all(names.map(name => readFile(join(DIR, name), 'utf8')));
//          names.forEach((name, i) => console.log(name + ' : ' + texts[i].split('\n').length + '줄'));
//          const summary = { files: names.length, lines: 줄 수 합계, chars: 글자 수 합계 };   (reduce 사용)
// ✏️ 여기에 작성

// TODO 4 : await writeFile(join(DIR, 'summary.json'), JSON.stringify(summary, null, 2));
//          const loaded = JSON.parse(await readFile(join(DIR, 'summary.json'), 'utf8'));
//          console.log('summary.json : ' + JSON.stringify(loaded));
// ✏️ 여기에 작성

// TODO 5 : const server = new EventEmitter();
//          setTimeout(() => server.emit('ready', { port: 3000 }), 100);
//          const [info] = await once(server, 'ready');
//          console.log('이벤트 수신 : ready (port ' + info.port + ')');
// ✏️ 여기에 작성

// TODO 6 : await rm(DIR, { recursive: true, force: true });
//          const exists = await access(DIR).then(() => true, () => false);
//          console.log('정리 완료 : lab-data 삭제됨 (존재? ' + exists + ')');
// ✏️ 여기에 작성

// 🤔 생각해 보기
//   1) fs.readFileSync(동기) 와 await readFile(fs/promises) 은 둘 다 "다 읽은 뒤 다음 줄" 로 가는 것처럼 보인다. 무엇이 다를까?
//   2) 파일 1,000개를 Promise.all 로 한꺼번에 열면 어떤 문제가 생길 수 있을까?
// ✏️ 1) 
// ✏️ 2) 
