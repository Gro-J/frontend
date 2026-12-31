// 문제 1-5. useState로 카운터 만들기
// TODO 1: react에서 useState를 import하세요.
import { useState } from 'react';

function App() {
  // TODO 2: 아래 일반 변수를 지우고, 초깃값이 0인 state count와 setCount를 만드세요.
  const [count, setCount] = useState(0);

  return (<>
    <h2>현재 값: <span id="count">{count}</span></h2>
    {/* TODO 3: 클릭하면 count가 1 증가하게 하세요. */}
    <button type="button" onClick={() => setCount((prev) => prev + 1)}>증가</button>
    {/* TODO 4: 클릭하면 1 감소하되, 0보다 작아지지 않게 하세요. */}
    <button type="button" onClick={() => setCount((prev) => Math.max(0, prev - 1))}>감소</button>
    {/* TODO 5: 클릭하면 0으로 돌아가게 하세요. */}
    <button type="button" onClick={() => setCount(0)}>초기화</button>
  </>);
}

export default App;
