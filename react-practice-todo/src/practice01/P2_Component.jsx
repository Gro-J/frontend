// 문제 1-2. 화면을 컴포넌트로 나누기

// TODO 1: <header><h1>나의 카페</h1></header>를 반환하도록 Header 컴포넌트를 완성하세요.
function Header() {
  return <header><h1>나의 카페</h1></header>;
}

// TODO 2: <li>아메리카노</li>를 반환하도록 MenuItem을 화살표 함수로 완성하세요.
const MenuItem = () => {
  return <li>아메리카노</li>;
};

function App() {
  return (<>
    {/* TODO 3: 이 줄 아래에 Header 컴포넌트를 태그처럼 사용하세요. */}
    <Header />
    <ul>
      {/* TODO 4: MenuItem을 세 번 사용하세요. */}
      <MenuItem />
      <MenuItem />
      <MenuItem />
    </ul>
  </>);
}

export { Header, MenuItem };
export default App;
