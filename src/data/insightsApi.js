/* Client for the admin/blog backend (EazivooltServer).
   Every endpoint lives under <origin>/api.

   - dev: same-origin /api — Vite proxies it to the backend (see vite.config.js).
   - production: set VITE_API_BASE_URL to the deployed backend ORIGIN, e.g.
     https://eazivoolt.onrender.com. The "/api" prefix is added automatically,
     so a bare origin and an explicit ".../api" value both work. */

const rawBase = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const API_BASE = rawBase ? (rawBase.endsWith('/api') ? rawBase : `${rawBase}/api`) : '/api';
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

/* ---- Admin reads (include drafts) ---- */
export const fetchAdminInsights = () => request('/insights/admin', { auth: true });
export const fetchAdminInsight = (slug) =>
  request(`/insights/admin/${encodeURIComponent(slug)}`, { auth: true });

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

/* ---- Media upload (blog images) ---- */
export const uploadMedia = async (kind, file) => {
  const form = new FormData();
  form.append('file', file);
  const headers = {};
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${API_BASE}/media/${encodeURIComponent(kind)}`, {
    method: 'POST',
    headers,
    body: form,
  });
  if (!res.ok) {
    let message = `Upload failed (${res.status})`;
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
  return res.json();
};

