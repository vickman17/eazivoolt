/* Client for the admin/blog backend (server/index.mjs).
   All calls are same-origin under /api. In dev, Vite proxies /api to the
   backend (see vite.config.js). */

const API_BASE = '/api';
const TOKEN_KEY = 'eazivoolt.admin.token';

export const getToken = () => {
  try {
    return localStorage.getItem(TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setToken = (token) => {
  try {
    if (token) localStorage.setItem(TOKEN_KEY, token);
    else localStorage.removeItem(TOKEN_KEY);
  } catch {
    /* ignore storage errors (e.g. private mode) */
  }
};

async function request(path, { method = 'GET', body, auth = false } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (auth) {
    const token = getToken();
    if (token) headers.Authorization = `Bearer ${token}`;
  }

  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.error) message = data.error;
    } catch {
      /* non-JSON error body */
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  return res.status === 204 ? null : res.json();
}

/* ---- Public reads ---- */
export const fetchInsights = () => request('/insights');
export const fetchInsight = (slug) => request(`/insights/${encodeURIComponent(slug)}`);

/* ---- Auth ---- */
export const login = (password) =>
  request('/login', { method: 'POST', body: { password } });

/* ---- Admin writes ---- */
export const createInsight = (post) =>
  request('/insights', { method: 'POST', body: post, auth: true });
export const updateInsight = (slug, post) =>
  request(`/insights/${encodeURIComponent(slug)}`, { method: 'PUT', body: post, auth: true });
export const deleteInsight = (slug) =>
  request(`/insights/${encodeURIComponent(slug)}`, { method: 'DELETE', auth: true });
