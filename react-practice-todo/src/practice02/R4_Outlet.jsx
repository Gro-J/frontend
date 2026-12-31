// 문제 2-4. 공통 레이아웃과 Outlet
// TODO 1: Outlet을 import에 추가하세요.
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const Layout = () => (
  <div>
    <header>공통 머리말</header>
    <main>
      {/* TODO 2: 자식 화면이 들어올 자리를 만드세요. */}
    </main>
    <footer>공통 꼬리말</footer>
  </div>
);

const ShopHome = () => <h2>쇼핑몰 첫 화면</h2>;
const Cart = () => <h2>장바구니</h2>;

function App() {
  return (
    <BrowserRouter>
      <Link to="/shop">쇼핑몰</Link>{' '}
      <Link to="/shop/cart">장바구니 보기</Link>
      <Routes>
        <Route path="/" element={<p>위 메뉴를 누르세요.</p>} />
        <Route path="/shop" element={<Layout />}>
          {/* TODO 3: '/shop'일 때 ShopHome이 보이도록 index 라우트를 추가하세요. */}
          {/* TODO 4: '/shop/cart'일 때 Cart가 보이도록 자식 라우트를 추가하세요. */}
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export { ShopHome, Cart };
export default App;
