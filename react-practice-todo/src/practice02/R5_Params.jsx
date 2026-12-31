// 문제 2-5. 주소에 들어 있는 값 읽기
// TODO 1: useParams를 import에 추가하세요.
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const books = [
  { id: 1, title: 'React 입문' },
  { id: 2, title: '라우터 완성' },
];

const BookList = () => (
  <ul>
    {books.map((b) => (
      <li key={b.id}>
        {/* TODO 2: '/book/책번호'로 이동하도록 to를 고치세요. */}
        <Link to="/">{b.title}</Link>
      </li>
    ))}
  </ul>
);

const BookDetail = () => {
  // TODO 3: useParams로 주소의 id를 꺼내세요.
  const id = null;

  // TODO 4: id가 같은 책을 찾도록 고치세요. (주소에서 온 id는 문자열입니다)
  const book = null;

  if (!book) return <h2>책이 없습니다</h2>;
  return <h2>{id}번 책: {book.title}</h2>;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        {/* TODO 5: 책 번호 자리가 변하는 주소로 path를 고치세요. */}
        <Route path="/book" element={<BookDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
