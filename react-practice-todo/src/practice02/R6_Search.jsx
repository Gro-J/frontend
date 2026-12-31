// 문제 2-6. 쿼리스트링으로 페이지 번호 관리하기
// TODO 1: useSearchParams를 import에 추가하세요.
import { BrowserRouter } from 'react-router-dom';

function Pager() {
  // TODO 2: useSearchParams로 searchParams와 setSearchParams를 만드세요.

  // TODO 3: 주소의 page 값을 숫자로 바꿔 읽으세요. 값이 없으면 1입니다.
  const page = 1;

  const movePage = (next) => {
    // TODO 4: 주소의 page를 next로 바꾸세요. 단, 1보다 작으면 아무것도 하지 않습니다.
    console.log('이동할 페이지', next);
  };

  return (<>
    <h2>현재 <span id="page">{page}</span>쪽</h2>
    <button type="button" onClick={() => movePage(page - 1)}>이전</button>
    <button type="button" onClick={() => movePage(page + 1)}>다음</button>
  </>);
}

function App() {
  return <BrowserRouter><Pager /></BrowserRouter>;
}

export default App;
