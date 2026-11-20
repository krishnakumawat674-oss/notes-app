const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

/**
 * Small fetch wrapper.
 * Concept: one place to attach the JWT and parse JSON errors.
 * Career tip: real teams almost always wrap HTTP clients like this (or use axios).
 */
async function request(path, { method = 'GET', body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const message = data?.message || `Request failed (${response.status})`;
    const error = new Error(message);
    error.status = response.status;
    throw error;
  }

  return data;
}

export const api = {
  signup: (payload) => request('/auth/signup', { method: 'POST', body: payload }),
  login: (payload) => request('/auth/login', { method: 'POST', body: payload }),
  me: (token) => request('/auth/me', { token }),
  getNotes: (token) => request('/notes', { token }),
  createNote: (token, payload) => request('/notes', { method: 'POST', body: payload, token }),
  updateNote: (token, id, payload) =>
    request(`/notes/${id}`, { method: 'PUT', body: payload, token }),
  deleteNote: (token, id) => request(`/notes/${id}`, { method: 'DELETE', token }),
};
