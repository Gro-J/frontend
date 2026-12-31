// 문제 1-3. props로 데이터 전달하기

// TODO 1: props에서 name과 price를 꺼내 쓰도록 매개변수를 구조분해 할당으로 바꾸세요.
// TODO 2: '상품명'과 '0' 자리에 name과 price를 출력하세요.
function Product({ name, price }) {
  return <li>{name} : {price}원</li>;
}

function App() {
  const products = [
    { id: 1, name: '키보드', price: 30000 },
    { id: 2, name: '마우스', price: 15000 },
    { id: 3, name: '모니터', price: 200000 },
  ];

  return (<>
    <h2>상품 목록</h2>
    <ul>
      {/* TODO 3: products를 map으로 돌며 Product를 세 개 출력하세요. (name, price 전달) */}
      {/* TODO 4: 각 Product에 key로 id를 지정하세요. */}
      {products.map(({ id, name, price }) => (
        <Product key={id} name={name} price={price} />
      ))}
    </ul>
    <p>모두 {products.length}개</p>
  </>);
}

export default App;
