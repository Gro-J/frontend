import { useState } from 'react';
import { uploadFile } from '../storageApi';

const FileUpload = () => {
  const [folder, setFolder] = useState('');
  const [message, setMessage] = useState('');

  const handleChange = async (e) => {
    const input = e.target;
    const file = input.files[0];
    if (!file) return;
    setMessage('업로드 중...');
    try {
      const saved = await uploadFile(folder, file);
      setMessage(`업로드 성공 : /${saved.fullPath}`);
    } catch (error) {
      setMessage(`업로드 실패 : ${error.message}`);
    }
    input.value = '';
  };

  return (<>
    <h2>Storage - 업로드</h2>
    <p>파일을 선택하면 즉시 업로드 됩니다.</p>
    폴더명 : <input type="text" name="folder" value={folder}
                onChange={(e)=>setFolder(e.target.value)} /> <br />
    <input type="file" name="myfile" accept="image/*" onChange={handleChange} />
    <p role="status">{message}</p>
  </>);
}

export default FileUpload;
