// 문제 2-2. 새로고침 없이 이동하는 메뉴
// TODO 1: Link와 NavLink를 import에 추가하세요.
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './router.css';

function App() {
  return (
    <BrowserRouter>
      <nav>
        {/* TODO 2: 로고의 a 태그를 Link로 바꾸세요. (href 대신 to) */}
        <a href="/" id="logo">나의 사이트</a>{' | '}
        {/* TODO 3: 아래 메뉴 두 개를 NavLink로 바꾸세요. */}
        <a href="/news">소식</a>{' '}
        <a href="/contact">문의</a>
      </nav>
      <Routes>
        <Route path="/" element={<h2>첫 화면</h2>} />
        <Route path="/news" element={<h2>소식 화면</h2>} />
        <Route path="/contact" element={<h2>문의 화면</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
