// 문제 1-1. JSX로 자기소개 카드 만들기
import './practice.css';

function App() {
  const name = '홍길동';
  const skills = 3;

  return (<>
    {/* TODO 1: h2 안의 '이름'을 지우고 변수 name의 값을 출력하세요. */}
    <h2>{name}</h2>

    {/* TODO 2: 아래 p 태그에 CSS 클래스 card를 지정하세요. (JSX에서는 class가 아닙니다) */}
    <p className="card">React를 배우고 있습니다.</p>

    {/* TODO 3: '0'을 지우고 skills에 1을 더한 결과를 출력하세요. */}
    <p id="next">다음 달 목표 기술 수: {skills + 1}</p>

    {/* TODO 4: 글자색(color)이 blue가 되도록 style 속성을 추가하세요. */}
    <strong id="cheer" style={{ color: 'blue' }}>화이팅!</strong>
  </>);
}

export default App;
