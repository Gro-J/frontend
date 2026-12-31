// 자동 채점 규칙입니다. 학생이 고칠 필요가 없습니다.
const text = (root, sel) => root.querySelector(sel)?.textContent.trim() ?? null;
const btn = (root, label) => [...root.querySelectorAll('button')].find((b) => b.textContent.trim() === label);
const link = (root, label) => [...root.querySelectorAll('a')].find((a) => a.textContent.trim() === label);

// <li>를 그린 컴포넌트에 지정된 key를 읽습니다.
const reactKey = (el) => el[Object.keys(el).find((k) => k.startsWith('__reactFiber$'))]?.return?.key ?? '없음';

// t.root: 실습 화면, t.open(주소): 그 주소에서 새로 시작
// t.click(요소): 클릭 후 true면 브라우저 이동이 막힌 것, t.wait(): 화면 갱신 대기

export const checks = {
  P1_Jsx: [
    ['TODO 1 name 출력', (t) => text(t.root, 'h2') === '홍길동'],
    ['TODO 2 card 클래스', (t) => t.root.querySelector('p.card') !== null],
    ['TODO 3 계산 결과', (t) => text(t.root, '#next').endsWith(': 4')],
    ['TODO 4 글자색', (t) => t.root.querySelector('#cheer').style.color === 'blue'],
  ],
  P2_Component: [
    ['TODO 1 Header 완성', (t) => t.html(t.module.Header).includes('<header><h1>나의 카페</h1></header>')],
    ['TODO 2 MenuItem 완성', (t) => t.html(t.module.MenuItem).includes('<li>아메리카노</li>')],
    ['TODO 3 Header 사용', (t) => text(t.root, 'header h1') === '나의 카페'],
    ['TODO 4 MenuItem 세 번', (t) => t.root.querySelectorAll('ul > li').length === 3],
  ],
  P3_Props: [
    ['TODO 1·2 name과 price 출력', (t) => /키보드\s*:\s*30000원/.test(t.root.textContent)],
    ['TODO 3 세 개 출력', (t) => {
      const rows = [...t.root.querySelectorAll('li')].map((x) => x.textContent);
      return rows.length === 3 && rows[1].includes('마우스') && rows[2].includes('200000');
    }],
    ['TODO 4 key 지정', (t) => [...t.root.querySelectorAll('li')].map(reactKey).join() === '1,2,3'],
  ],
  P4_Event: [
    ['TODO 1~3 사과 버튼', async (t) => { await t.click(btn(t.root, '사과 좋아요')); return t.alerts.at(-1) === '사과를 좋아합니다'; }],
    ['TODO 1~3 바나나 버튼', async (t) => { await t.click(btn(t.root, '바나나 좋아요')); return t.alerts.at(-1) === '바나나를 좋아합니다'; }],
    ['TODO 4 링크 이동 막기', (t) => t.click(t.root.querySelector('a'))],
  ],
  P5_State: [
    ['TODO 1~3 증가', async (t) => {
      await t.click(btn(t.root, '증가')); await t.click(btn(t.root, '증가'));
      return text(t.root, '#count') === '2';
    }],
    ['TODO 4 감소와 최솟값 0', async (t) => {
      await t.click(btn(t.root, '증가')); await t.click(btn(t.root, '증가')); await t.click(btn(t.root, '감소'));
      if (text(t.root, '#count') !== '1') return false;
      await t.click(btn(t.root, '감소')); await t.click(btn(t.root, '감소'));
      return text(t.root, '#count') === '0';
    }],
    ['TODO 5 초기화', async (t) => {
      await t.click(btn(t.root, '증가'));
      if (text(t.root, '#count') !== '1') return false;
      await t.click(btn(t.root, '초기화'));
      return text(t.root, '#count') === '0';
    }],
  ],
  P6_Conditional: [
    ['TODO 1 프론트엔드만', async (t) => { await t.click(btn(t.root, '프론트엔드')); return !!t.root.querySelector('#front') && !t.root.querySelector('#back'); }],
    ['TODO 2 백엔드만', async (t) => { await t.click(btn(t.root, '백엔드')); return !t.root.querySelector('#front') && !!t.root.querySelector('#back'); }],
    ['TODO 3 처음에는 모두', (t) => !!t.root.querySelector('#front') && !!t.root.querySelector('#back')],
  ],
  P7_Form: [
    ['TODO 1·5 새로고침 막기', (t) => t.submit(t.root.querySelector('form'))],
    ['TODO 2·4 입력값 등록', async (t) => {
      t.root.querySelector('[name=title]').value = 'React';
      await t.submit(t.root.querySelector('form'));
      return text(t.root, '#message') === '등록: React' && t.root.querySelector('[name=title]').value === '';
    }],
    ['TODO 3 빈값 안내', async (t) => {
      t.root.querySelector('[name=title]').value = '   ';
      await t.submit(t.root.querySelector('form'));
      return text(t.root, '#message') === '빈값입니다';
    }],
  ],
  P8_Immutable: [
    ['TODO 1 추가', async (t) => { await t.click(btn(t.root, '추가')); return t.root.querySelectorAll('li').length === 3; }],
    ['TODO 2 완료 전환', async (t) => {
      const line = (i) => t.root.querySelectorAll('li span')[i].style.textDecoration;
      await t.click(t.root.querySelector('li span'));
      if (line(0) !== 'line-through' || line(1) !== 'none') return false;
      await t.click(t.root.querySelector('li span'));
      return line(0) === 'none';
    }],
    ['TODO 3 삭제', async (t) => {
      await t.click(t.root.querySelector('li button'));
      return t.root.querySelectorAll('li').length === 1 && t.root.textContent.includes('props 복습');
    }],
  ],
  R1_Routes: [
    ["TODO 1~3 '/' → 홈", (t) => text(t.root, 'h2') === '홈 화면'],
    ["TODO 4 '/about' → 소개", async (t) => { await t.open('/about'); return text(t.root, 'h2') === '소개 화면'; }],
  ],
  R2_NavLink: [
    ['TODO 1·2 로고 Link', async (t) => { await t.open('/news'); return (await t.click(t.root.querySelector('#logo'))) && text(t.root, 'h2') === '첫 화면'; }],
    ['TODO 3 메뉴 이동', async (t) => (await t.click(link(t.root, '소식'))) && text(t.root, 'h2') === '소식 화면'],
    ['TODO 3 현재 메뉴 표시', async (t) => {
      await t.open('/contact');
      return link(t.root, '문의').classList.contains('active') && !link(t.root, '소식').classList.contains('active');
    }],
  ],
  R3_NotFound: [
    ['TODO 1 홈으로 링크', async (t) => {
      const box = t.html(t.module.NotFound, true);
      return /<a [^>]*href="\/"[^>]*>홈으로<\/a>/.test(box);
    }],
    ['TODO 2 없는 주소 화면', async (t) => { await t.open('/no/such/page'); return text(t.root, 'h2') === '페이지를 찾을 수 없습니다'; }],
  ],
  R4_Outlet: [
    ['TODO 1~3 /shop 첫 화면', async (t) => { await t.open('/shop'); return text(t.root, 'main h2') === '쇼핑몰 첫 화면' && !!t.root.querySelector('footer'); }],
    ['TODO 4 /shop/cart', async (t) => { await t.open('/shop/cart'); return text(t.root, 'main h2') === '장바구니' && !!t.root.querySelector('header'); }],
  ],
  R5_Params: [
    ['TODO 2 링크 주소', (t) => link(t.root, '라우터 완성').getAttribute('href') === '/book/2'],
    ['TODO 1·3·4·5 상세 화면', async (t) => { await t.open('/book/2'); return text(t.root, 'h2') === '2번 책: 라우터 완성'; }],
    ['없는 번호 처리', async (t) => { await t.open('/book/99'); return text(t.root, 'h2') === '책이 없습니다'; }],
  ],
  R6_Search: [
    ['TODO 1~3 주소에서 읽기', async (t) => { await t.open('/?page=5'); return text(t.root, '#page') === '5'; }],
    ['TODO 4 다음 쪽', async (t) => { await t.click(btn(t.root, '다음')); return text(t.root, '#page') === '2' && location.search === '?page=2'; }],
    ['TODO 4 1보다 작아지지 않기', async (t) => {
      await t.open('/?page=2');
      if (text(t.root, '#page') !== '2') return false;
      await t.click(btn(t.root, '이전'));
      if (text(t.root, '#page') !== '1') return false;
      await t.click(btn(t.root, '이전'));
      return text(t.root, '#page') === '1';
    }],
  ],
};
