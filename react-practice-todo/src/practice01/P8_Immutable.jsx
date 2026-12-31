// 문제 1-8. 원본을 고치지 않고 목록 바꾸기
import { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'JSX 복습', done: false },
    { id: 2, text: 'props 복습', done: false },
  ]);

  const addTodo = () => {
    const newTodo = { id: Date.now(), text: 'state 복습', done: false };
    // TODO 1: push는 원본을 고쳐서 화면이 바뀌지 않습니다. 새 배열을 만들도록 고치세요.
    todos.push(newTodo);
    setTodos(todos);
  };

  const toggleTodo = (id) => {
    // TODO 2: map을 사용해 id가 같은 항목만 done을 뒤집은 새 객체로 바꾸세요.
    console.log('완료 전환', id);
  };

  const deleteTodo = (id) => {
    // TODO 3: filter를 사용해 id가 다른 항목만 남기세요.
    console.log('삭제', id);
  };

  return (<>
    <h2>할 일 {todos.length}개</h2>
    <button type="button" onClick={addTodo}>추가</button>
    <ul>
      {todos.map((t) => (
        <li key={t.id}>
          <span onClick={() => toggleTodo(t.id)}
            style={{ cursor: 'pointer', textDecoration: t.done ? 'line-through' : 'none' }}>
            {t.text}
          </span>{' '}
          <button type="button" onClick={() => deleteTodo(t.id)}>삭제</button>
        </li>
      ))}
    </ul>
  </>);
}

export default App;
