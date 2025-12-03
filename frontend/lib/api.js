const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

async function api(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.message || `Request failed: ${res.status}`);
  }

  return res.json();
}

export const apiClient = {
  get: (path) => api(path),
  post: (path, data) => api(path, { method: 'POST', body: JSON.stringify(data) }),
  put: (path, data) => api(path, { method: 'PUT', body: JSON.stringify(data) }),
  del: (path) => api(path, { method: 'DELETE' }),
};
