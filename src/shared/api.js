const configuredBase = import.meta.env.VITE_API_URL || '';
export const API_BASE = configuredBase.replace(/\/$/, '');
export const apiEnabled = Boolean(API_BASE);

export async function apiRequest(path, options = {}, token) {
  if (!apiEnabled) return null;
  const headers = { 'Content-Type': 'application/json', ...(options.headers || {}) };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_BASE}${path}`, { ...options, headers });
  let payload = null;
  try { payload = await response.json(); } catch { payload = null; }
  if (!response.ok) throw new Error(payload?.error || `Request failed (${response.status})`);
  return payload;
}
