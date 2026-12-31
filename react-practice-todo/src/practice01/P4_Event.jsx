// 문제 1-4. 자식의 클릭을 부모에게 알리기

function LikeButton({ label, onLike }) {
  // TODO 1: 부모가 준 함수 onLike를 props로 받으세요.
  // TODO 2: 버튼을 클릭하면 onLike를 호출하면서 label을 전달하세요.
  return (
    <button type="button" onClick={() => onLike(label)}>{label} 좋아요</button>
  );
}

function App() {
  const handleLike = (msg) => {
    alert(`${msg}를 좋아합니다`);
  };

  return (<>
    <h2>좋아하는 과일</h2>
    {/* TODO 3: 두 버튼에 handleLike 함수를 onLike라는 이름으로 전달하세요. */}
    <LikeButton label="사과" onLike={handleLike} />
    <LikeButton label="바나나" onLike={handleLike} />
    <p>
      {/* TODO 4: 클릭해도 페이지가 이동하지 않게 기본 동작을 막으세요. */}
      <a href="/moved" onClick={(event) => event.preventDefault()}>이동하면 안 되는 링크</a>
    </p>
  </>);
}

export default App;
