async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) {
    const body = await res.json().catch(() => null);
    const message = typeof body?.detail === 'string'
      ? body.detail : `서버 오류가 발생했습니다. (${res.status})`;
    throw new Error(message);
  }
  return res.status === 204 ? null : res.json();
}

export function uploadFile(folder, file) {
  const formData = new FormData();
  formData.append('folder', folder);
  formData.append('file', file);
  return request('/api/files', { method: 'POST', body: formData });
}

export function listFiles(folder) {
  return request(`/api/files?folder=${encodeURIComponent(folder)}`);
}

export function deleteFile(id) {
  return request(`/api/files/${id}`, { method: 'DELETE' });
}
