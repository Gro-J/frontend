/*
 =====================================================================
  [종합 테스트 01~03] Node 카페 주문 서버 — 학생용                    ★★★☆☆
 =====================================================================
  범위 : 서버 01(기본 구조) · 서버 02(라우터) · 서버 03(쿼리 스트링 · JSON)      총점 : 100점
  ✏️ "✏️ 여기에 작성" 자리에 코드를 작성하고, 서버를 실행해 완성 기준과 비교하세요.
  📌 요구사항
    ① 서버 기본 (15점)
       · node:http 모듈 사용, 포트는 환경변수 PORT 가 있으면 그 값, 없으면 3000
       · 서버가 시작되면 '카페 서버 시작 : http://localhost:3000' 출력 (포트 번호는 실제 PORT 값)
    ② 응답 함수 (15점)
       · send(res, status, type, body) : 텍스트 · HTML 응답   (type 예 : 'text/plain')
       · sendJSON(res, status, data)   : 객체를 JSON 으로 응답
       · 모든 응답의 Content-Type 에 charset=utf-8 을 붙인다
    ③ GET / · GET /menu (15점)
       · /     → 200 · text/plain · 'Node 카페에 오신 것을 환영합니다'
       · /menu → 200 · text/html  · MENUS 의 메뉴를 <ul><li>이름 : 가격원</li>…</ul> 로 출력
    ④ GET /order (10점)
       · 200 · text/plain · '[order] name : 이름, menu : 메뉴id'
       · name 이 없으면 'guest', menu 가 없으면 'americano'   (메뉴가 있는지는 검사하지 않는다)
    ⑤ GET /api/order (20점)
       · menu 가 없으면 'americano', count 가 없으면 1
       · 아래 순서로 검사한다
         1. menu 가 MENUS 에 없으면            → 400 · {"error":"없는 메뉴입니다"}
         2. count 가 1 이상의 정수가 아니면     → 400 · {"error":"count 는 1 이상의 정수여야 합니다"}
       · 정상이면 200 · {"menu":"latte","count":2,"total":8000}   (count · total 은 숫자, total = 가격 × 수량)
    ⑥ 그 밖의 경로 → 404 · JSON {"error":"Not Found"} (5점)
    ⑦ 모든 요청마다 콘솔에 'GET /order → 200' 처럼 메서드 · 경로(쿼리 제외) · 상태 코드 출력 (5점)
    ⑧ 서술형 3문제 (각 5점, 15점)
  ▶ 실행 : node 01-03_test_student.mjs   (종료 : Ctrl + C)
  ✅ 완성 기준 (요청 → 응답)
     GET /                                → 200 · Node 카페에 오신 것을 환영합니다
     GET /menu                            → 200 · <ul><li>아메리카노 : 3000원</li><li>카페라떼 : 4000원</li><li>카페모카 : 4500원</li></ul>
     GET /order?name=홍길동&menu=latte     → 200 · [order] name : 홍길동, menu : latte
     GET /order                           → 200 · [order] name : guest, menu : americano
     GET /api/order?menu=latte&count=2    → 200 · {"menu":"latte","count":2,"total":8000}
     GET /api/order                       → 200 · {"menu":"americano","count":1,"total":3000}
     GET /api/order?menu=pizza            → 400 · {"error":"없는 메뉴입니다"}
     GET /api/order?menu=latte&count=abc  → 400 · {"error":"count 는 1 이상의 정수여야 합니다"}
     GET /api/order?menu=latte&count=0    → 400 · {"error":"count 는 1 이상의 정수여야 합니다"}
     GET /nothing                         → 404 · {"error":"Not Found"}
 =====================================================================
*/

// TODO 1 : http 모듈 불러오기, PORT 상수 만들기
import http from 'node:http';

const PORT = process.env.PORT || 3000;


// 제공 데이터 (수정하지 않습니다)
const MENUS = [
    { id: 'americano', name: '아메리카노', price: 3000 },
    { id: 'latte', name: '카페라떼', price: 4000 },
    { id: 'mocha', name: '카페모카', price: 4500 },
];

// TODO 2 : 응답 함수 send · sendJSON 만들기
function send(res, status, type, body) {
    res.writeHead(status, { 'Content-Type': `${type}; charset=utf-8` });
    res.end(body);
}

function sendJSON(res, status, data) {
    send(res, status, 'application/json', JSON.stringify(data));
}


// TODO 3 : 서버 만들기 — 요청 주소에서 pathname 과 searchParams 를 꺼내고, 경로별로 응답하기
//          힌트 : 쿼리 스트링 값은 항상 문자열이다. 정수인지는 Number.isInteger(값) 으로 검사할 수 있다.
//          힌트 : 콘솔 출력은 400 · 404 응답에서도 빠지면 안 된다.
const server = http.createServer((req, res) => {
    const { pathname, searchParams } = new URL(req.url, 'http://localhost');

    // 응답이 끝나면 항상 로그 출력 (200 · 400 · 404 모두 포함, 쿼리 스트링 제외)
    res.on('finish', () => {
        console.log(`${req.method} ${pathname} → ${res.statusCode}`);
    });

    if (req.method === 'GET' && pathname === '/') {
        return send(res, 200, 'text/plain', 'Node 카페에 오신 것을 환영합니다');
    }

    if (req.method === 'GET' && pathname === '/menu') {
        const items = MENUS.map((m) => `<li>${m.name} : ${m.price}원</li>`).join('');
        return send(res, 200, 'text/html', `<ul>${items}</ul>`);
    }

    if (req.method === 'GET' && pathname === '/order') {
        const name = searchParams.get('name') ?? 'guest';
        const menu = searchParams.get('menu') ?? 'americano';
        return send(res, 200, 'text/plain', `[order] name : ${name}, menu : ${menu}`);
    }

    if (req.method === 'GET' && pathname === '/api/order') {
        const menuId = searchParams.get('menu') ?? 'americano';
        const countParam = searchParams.get('count');
        const count = countParam === null ? 1 : Number(countParam);

        // 1. 메뉴 검사
        const menu = MENUS.find((m) => m.id === menuId);
        if (!menu) {
            return sendJSON(res, 400, { error: '없는 메뉴입니다' });
        }

        // 2. 수량 검사 (쿼리 값은 문자열이므로 Number 로 변환 후 검사)
        if (!Number.isInteger(count) || count < 1) {
            return sendJSON(res, 400, { error: 'count 는 1 이상의 정수여야 합니다' });
        }

        return sendJSON(res, 200, { menu: menu.id, count, total: menu.price * count });
    }

    // 그 밖의 경로
    sendJSON(res, 404, { error: 'Not Found' });
});


// TODO 4 : 포트를 열고 시작 메시지 출력하기
server.listen(PORT, () => {
    console.log(`카페 서버 시작 : http://localhost:${PORT}`);
});


// 📝 서술형
//   1) /order 처리에서 res.end() 를 빠뜨리면 브라우저와 서버 콘솔에는 각각 어떤 일이 생길까?
// ✏️ 답 : 브라우저는 응답이 끝나지 않아 계속 로딩 상태로 대기하다 타임아웃된다.
//         서버 콘솔에는 에러 없이 아무것도 찍히지 않는다. (로그를 응답 완료 시점에 출력하므로 로그도 나오지 않는다)

//   2) http://localhost:3000/order?name=mike#top 을 요청할 때 req.url 과 pathname 은 각각 무엇일까? #top 은 왜 없을까?
// ✏️ 답 : req.url 은 '/order?name=mike', pathname 은 '/order' 이다.
//         #top (해시) 은 브라우저 안에서 페이지 내 위치를 찾는 용도라 서버로 전송되지 않기 때문이다.

//   3) /api/order?menu=pizza 는 400, /nothing 은 404 로 응답한다. 두 상태 코드의 차이는 무엇일까?
// ✏️ 답 : 400 은 경로는 존재하지만 요청 값(쿼리)이 잘못된 경우(클라이언트 요청 오류), 404 는 요청한 경로(자원) 자체가 서버에 없는 경우이다.

