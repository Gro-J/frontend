// 문제 1-6. state로 화면 전환하기
import { useState } from 'react';

const Front = () => <ul id="front"><li>HTML5</li><li>CSS3</li><li>React</li></ul>;
const Back = () => <ul id="back"><li>Java</li><li>Spring Boot</li><li>MySQL</li></ul>;

function App() {
  const [mode, setMode] = useState('both');

  // TODO 1: mode가 'front'이면 <Front />만 contents에 넣으세요.
  // TODO 2: mode가 'back'이면 <Back />만 contents에 넣으세요.
  // TODO 3: 그 밖에는 <Front />와 <Back />을 모두 넣으세요. (Fragment로 묶기)
  let contents;
  if (mode === 'front') {
     contents = <Front/>
  } else if(mode === 'back') {
    contents = <Back/>
  } else {
    contents = <><Front /><Back /></>
  }

  return (<>
    <h2>기술 목록 ({mode})</h2>
    <button type="button" onClick={() => setMode('front')}>프론트엔드</button>
    <button type="button" onClick={() => setMode('back')}>백엔드</button>
    <button type="button" onClick={() => setMode('both')}>전체</button>
    {contents}
  </>);
}

export default App;