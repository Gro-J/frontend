// 문제 1-7. 폼 값 받기
import { useState } from 'react';

function App() {
  const [message, setMessage] = useState('제목을 입력하세요');

  const handleSubmit = (e) => {
    // TODO 1: 폼의 기본 동작(새로고침)을 막으세요.

    // TODO 2: name이 title인 입력칸의 값을 변수 title에 담으세요.

    // TODO 3: title이 비어 있으면 message를 '빈값입니다'로 바꾸고 끝내세요.

    // TODO 4: 비어 있지 않으면 message를 '등록: 입력값'으로 바꾸고 입력칸을 비우세요.

  };

  return (<>
    <h2>제목 등록</h2>
    {/* TODO 5: 폼을 전송하면 handleSubmit이 실행되도록 연결하세요. */}
    <form>
      <input type="text" name="title" />
      <button type="submit">등록</button>
    </form>
    <p id="message">{message}</p>
  </>);
}

export default App;
