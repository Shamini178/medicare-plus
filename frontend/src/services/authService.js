const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

async function request(path, payload) {
  const response = await fetch(`${API_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  const data = await response.json().catch(() => ({ message: 'The server returned an invalid response.' }));
  if (!response.ok) {
    throw new Error(data.message || 'Request failed.');
  }
  return data;
}

export function registerUser(payload) {
  return request('/auth/register', payload);
}

export function loginUser(payload) {
  return request('/auth/login', payload);
}

export async function logoutUser() {
  const token = localStorage.getItem('medicare_token');
  if (!token) return;
  await fetch(`${API_URL}/auth/logout`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => undefined);
}
