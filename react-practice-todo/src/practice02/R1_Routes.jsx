// 문제 2-1. 주소와 화면 연결하기
// TODO 1: react-router-dom에서 BrowserRouter, Routes, Route를 import하세요.

const Home = () => <h2>홈 화면</h2>;
const About = () => <h2>소개 화면</h2>;

function App() {
  // TODO 2: BrowserRouter로 전체를 감싸고 그 안에 Routes를 넣으세요.
  // TODO 3: 주소 '/'에는 Home을 연결하세요.
  // TODO 4: 주소 '/about'에는 About을 연결하세요.
  return <p>라우터를 만들어 주세요.</p>;
}

export { Home, About };
export default App;
