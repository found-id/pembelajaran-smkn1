const ADMIN_TOKEN_KEY = 'ototools_admin_token';

export const getAdminToken = () => {
  try {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || '';
  } catch {
    return '';
  }
};

export const setAdminToken = (token) => {
  try {
    if (token) {
      localStorage.setItem(ADMIN_TOKEN_KEY, token.trim());
    } else {
      localStorage.removeItem(ADMIN_TOKEN_KEY);
    }
  } catch {
    // ignore storage errors
  }
};

export async function sqlApiRequest(action, { method = 'GET', body, token } = {}) {
  const activeToken = token !== undefined ? token : getAdminToken();
  const headers = { Accept: 'application/json' };
  if (body !== undefined) {
    headers['Content-Type'] = 'application/json';
  }
  if (activeToken) {
    headers['X-Admin-Token'] = activeToken;
  }

  const res = await fetch(`/api.php?action=${encodeURIComponent(action)}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    return { ok: false, unavailable: true, status: res.status };
  }

  const data = await res.json();
  return { ...data, status: res.status };
}
