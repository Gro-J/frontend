import { useState, useEffect } from 'react';
import { useParams, NavLink } from 'react-router-dom';
import { listFiles, deleteFile } from '../storageApi';

const FileLists = () => {
  const params = useParams();
  const folder = params['*'];

  const [data, setData] = useState({ prefixes: [], items: [] });
  const [error, setError] = useState('');
  const [renderFlag, setRenderFlag] = useState(false);

  useEffect(() => {
    let ignore = false;
    listFiles(folder)
      .then((json) => {
        if (ignore) return;
        setData(json);
        setError('');
      })
      .catch((err) => {
        if (ignore) return;
        setData({ prefixes: [], items: [] });
        setError(err.message);
      });
    return () => { ignore = true; };
  }, [folder, renderFlag]);

  const handleDelete = async (id) => {
    if (!window.confirm('삭제할까요?')) return;
    try {
      await deleteFile(id);
      setRenderFlag((prev) => !prev);
    } catch (err) {
      setError(err.message);
    }
  };

  return (<>
    <h2>Storage - 목록보기</h2>
    <p>현재위치 : /{folder}</p>
    {error && <p role="alert">{error}</p>}
    <table border={1}>
      <thead>
        <tr>
          <th>구분</th><th>이미지</th><th>이름</th><th>관리</th>
        </tr>
      </thead>
      <tbody>
        {data.prefixes.map((name) => (
          <tr key={`folder-${name}`}>
            <td>폴더</td>
            <td></td>
            <td><NavLink to={`/filelists/${folder ? folder + '/' : ''}${name}`}>{name}</NavLink></td>
            <td></td>
          </tr>
        ))}
        {data.items.map((item) => (
          <tr key={item.id}>
            <td>파일</td>
            <td><img src={item.url} alt={item.name} width="200" /></td>
            <td>{item.name}</td>
            <td><button type='button' onClick={() => handleDelete(item.id)}>삭제</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  </>);
};

export default FileLists;
