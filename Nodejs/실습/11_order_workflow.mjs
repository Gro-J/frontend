/*
 =====================================================================
  [비동기 11] 주문 처리 업무 플로우 — DB · 서버 없이 알림 · 로그 남기기          ★★★☆☆
 =====================================================================
  ✅ TODO 없이 바로 실행되는 완성 예제입니다. (재고 · 결제 · 알림톡 모두 메모리로 흉내냄)
  🎯 학습 목표
    · 주문 접수 → 검증 → 재고 확보 → 결제 → 출고 흐름을 async/await 로 한 줄기로 작성한다
    · EventEmitter 로 "업무 코드" 와 "로그 · 알림 코드" 를 분리한다 (업무 코드는 emit 만 한다)
    · 일시 오류(PG 지연)는 재시도, 영구 오류(한도 초과)는 즉시 실패 + 재고 롤백(보상 처리)
  📌 업무 플로우
    접수(placed) → 검증 → 재고 확보(reserved) → 결제(paid, 실패 시 재시도) → 출고(shipped)
                                  └─ 어느 단계든 실패하면 → (재고 복구 rollback) → 실패(failed)
  📌 이벤트별 처리 (리스너)
    · 로거   : 모든 단계를 [경과 ms] 주문번호 단계 · 내용 형태로 기록하고 auditLog 배열에 보관
    · 알림   : 출고 → 고객 알림톡 + 물류팀 / 실패 → 고객 알림톡, 재고 부족이면 운영팀까지
    ※ emit 은 동기 호출이다 → 리스너는 emit 줄에서 바로, 등록한 순서대로 실행된다 (01 번 실습의 "동기 코드" 와 같은 규칙)
  ▶ 실행 : node 11_order_workflow.mjs
  ✅ 출력 예 (경과 ms 값은 실행마다 조금씩 다름)
     ▶ ORD-1001 처리
       [  0ms] ORD-1001 접수 · andy · 키보드 ×1
       [ 21ms] ORD-1001 재고 · 키보드 확보 (남은 재고 1)
       [ 52ms] ORD-1001 결제 · 완료 TX-1001
       [ 73ms] ORD-1001 출고 · 운송장 KR-1001
         🔔 [고객 알림톡] andy님, 주문(ORD-1001)이 출고되었습니다 (운송장 KR-1001)
         🔔 [물류팀] ORD-1001 키보드 ×1 포장 요청
     ▶ ORD-1002 처리 … (결제 재시도 2회 후 성공)
     ▶ ORD-1003 처리 … (재고 부족 → 고객 + 운영팀 알림)
     ▶ ORD-1004 처리 … (수량 오류)
     ▶ ORD-1005 처리 … (카드 한도 초과 → 재고 롤백)
     (console.table : 5행 — 주문 · 고객 · 상태 · 결제 · 사유)
     요약 : 완료 2건 · 실패 3건 · 결제 재시도 2회 · 알림 8건 · 로그 18건
     남은 재고 : { '키보드': 1, '마우스': 3, '모니터': 3 }
 =====================================================================
*/
import { EventEmitter } from 'node:events';
import { setTimeout as sleep } from 'node:timers/promises';

// ── 1. 가짜 환경 : DB · 서버 대신 메모리 ──────────────────────────────
const stock = { 키보드: 2, 마우스: 5, 모니터: 3 };   // 재고
const payFailPlan = { bora: 2 };                      // 고객별 "앞으로 PG 가 지연될 횟수"
const stats = { 재시도: 0, 알림: 0 };
const auditLog = [];                                  // 로그 보관소 (파일 · DB 대신 배열)
const startedAt = Date.now();

const orders = [
    { id: 'ORD-1001', customer: 'andy', item: '키보드', qty: 1 },   // 정상
    { id: 'ORD-1002', customer: 'bora', item: '마우스', qty: 2 },   // PG 지연 2번 → 재시도 끝에 성공
    { id: 'ORD-1003', customer: 'chul', item: '모니터', qty: 5 },   // 재고 부족 (재고 3)
    { id: 'ORD-1004', customer: 'dami', item: '마우스', qty: 0 },   // 입력 오류
    { id: 'ORD-1005', customer: 'eun', item: '키보드', qty: 1 }     // 카드 한도 초과 → 재고 롤백
];

// ── 2. 로그 · 알림 도구 ───────────────────────────────────────────────
function record(orderId, step, message) {
    const entry = { seq: auditLog.length + 1, ms: Date.now() - startedAt, orderId, step, message };
    auditLog.push(entry);
    console.log(`  [${String(entry.ms).padStart(4)}ms] ${orderId} ${step} · ${message}`);
}
function sendAlert(channel, message) {                // 실제라면 카카오 알림톡 · 슬랙 · 메일 API 호출 자리
    stats.알림++;
    console.log(`    🔔 [${channel}] ${message}`);
}
function fail(message, code, retryable = false) {     // 코드와 재시도 가능 여부를 가진 오류
    return Object.assign(new Error(message), { code, retryable });
}

// ── 3. 이벤트 리스너 : 업무 코드는 emit 만, 로그 · 알림은 여기서 ─────────
const bus = new EventEmitter();

bus.on('placed', (o) => record(o.id, '접수', `${o.customer} · ${o.item} ×${o.qty}`));
bus.on('reserved', (o) => record(o.id, '재고', `${o.item} 확보 (남은 재고 ${stock[o.item]})`));
bus.on('retry', (o, n, max, err) => record(o.id, '재시도', `결제 ${n}/${max} : ${err.message}`));
bus.on('paid', (o, txId) => record(o.id, '결제', `완료 ${txId}`));
bus.on('rollback', (o) => record(o.id, '롤백', `${o.item} 재고 복구 (재고 ${stock[o.item]})`));
bus.on('shipped', (o, trackingNo) => {
    record(o.id, '출고', `운송장 ${trackingNo}`);
    sendAlert('고객 알림톡', `${o.customer}님, 주문(${o.id})이 출고되었습니다 (운송장 ${trackingNo})`);
    sendAlert('물류팀', `${o.id} ${o.item} ×${o.qty} 포장 요청`);
});
bus.on('failed', (o, err) => {
    record(o.id, '실패', err.message);
    sendAlert('고객 알림톡', `${o.customer}님, 주문(${o.id})을 처리하지 못했습니다 : ${err.message}`);
    if (err.code === 'OUT_OF_STOCK') sendAlert('운영팀', `${o.item} 재고 확인 필요 (${o.id})`);
});

// ── 4. 업무 단계 (가짜 서비스) ────────────────────────────────────────
function validate(o) {
    if (!Number.isInteger(o.qty) || o.qty <= 0) throw fail(`입력 오류 : 수량 (${o.qty})`, 'INVALID');
    if (!(o.item in stock)) throw fail(`입력 오류 : 없는 상품 (${o.item})`, 'INVALID');
}
function reserve(o) {
    if (stock[o.item] < o.qty) {
        throw fail(`재고 부족 : ${o.item} (요청 ${o.qty} / 재고 ${stock[o.item]})`, 'OUT_OF_STOCK');
    }
    stock[o.item] -= o.qty;
}
async function pay(o) {
    await sleep(30);
    if (o.customer === 'eun') throw fail('카드 한도 초과', 'CARD_LIMIT');                // 영구 오류 : 재시도 무의미
    if (payFailPlan[o.customer] > 0) {                                                  // 일시 오류 : 재시도하면 성공
        payFailPlan[o.customer]--;
        throw fail('PG 응답 지연', 'PG_TIMEOUT', true);
    }
    return 'TX-' + o.id.slice(-4);
}
async function retry(task, { retries = 3, wait = 50, onRetry } = {}) {
    for (let attempt = 1; ; attempt++) {
        try { return await task(); }
        catch (err) {
            if (!err.retryable || attempt >= retries) throw err;                        // 영구 오류 · 횟수 초과는 그대로 던짐
            onRetry(attempt, retries, err);
            await sleep(wait * 2 ** (attempt - 1));                                     // 50 → 100ms (지수 백오프)
        }
    }
}

// ── 5. 업무 플로우 : 접수 → 검증 → 재고 → 결제 → 출고 ──────────────────
async function processOrder(o) {
    let reserved = false;
    let txId = '-';
    try {
        bus.emit('placed', o);
        validate(o);

        reserve(o);
        reserved = true;
        await sleep(20);                                    // 재고 시스템 응답 시간 흉내
        bus.emit('reserved', o);

        txId = await retry(() => pay(o), {
            onRetry: (n, max, err) => { stats.재시도++; bus.emit('retry', o, n, max, err); }
        });
        bus.emit('paid', o, txId);

        await sleep(20);                                    // 물류 시스템 응답 시간 흉내
        bus.emit('shipped', o, 'KR-' + o.id.slice(-4));
        return { 주문: o.id, 고객: o.customer, 상태: '완료', 결제: txId, 사유: '' };
    } catch (err) {
        if (reserved) {                                     // 보상 처리 : 잡아둔 재고를 되돌린다
            stock[o.item] += o.qty;
            bus.emit('rollback', o);
        }
        bus.emit('failed', o, err);
        return { 주문: o.id, 고객: o.customer, 상태: '실패', 결제: '-', 사유: err.message };
    }
}

// ── 6. 실행 : 주문을 한 건씩 처리하고 결과를 보고 ───────────────────────
const results = [];
for (const order of orders) {
    console.log(`▶ ${order.id} 처리`);
    results.push(await processOrder(order));
}

console.table(results);
const done = results.filter((r) => r.상태 === '완료').length;
console.log(`요약 : 완료 ${done}건 · 실패 ${results.length - done}건 · 결제 재시도 ${stats.재시도}회 · 알림 ${stats.알림}건 · 로그 ${auditLog.length}건`);
console.log('남은 재고 :', stock);
