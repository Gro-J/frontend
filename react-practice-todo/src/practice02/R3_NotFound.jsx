// 문제 2-3. 없는 주소 처리하기
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const NotFound = () => (
  <div>
    <h2>페이지를 찾을 수 없습니다</h2>
    {/* TODO 1: 첫 화면('/')으로 가는 Link를 만드세요. 글자는 '홈으로'입니다. */}
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Link to="/">홈</Link>{' '}
      <Link to="/nothing">없는 주소</Link>
      <Routes>
        <Route path="/" element={<h2>홈 화면</h2>} />
        {/* TODO 2: 어떤 주소와도 맞지 않을 때 NotFound를 보여 주는 Route를 추가하세요. */}
      </Routes>
    </BrowserRouter>
  );
}

export { NotFound };
export default App;
