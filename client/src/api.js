/** Small same-origin fetch helpers for the Host's /dsh-resume-latex/api routes. */

const API = '/dsh-resume-latex/api';

export function apiPath(path) {
  const relative = `${API}${path}`.replace(/^\/+/, '');
  if (typeof document === 'undefined') return `/${relative}`;
  // Same base-relative rule the market uses: safe for root mounts and the
  // Desktop dsh-app:// page, since the UI uses no path routing. Keep the query
  // string: pdf?v=…, template-preview?id=… and download=1 depend on it.
  const url = new URL(relative, document.baseURI);
  return `${url.pathname}${url.search}`;
}

async function parse(response) {
  const text = await response.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    throw new Error(`服务器返回了无法解析的内容（HTTP ${response.status}）`);
  }
  if (!response.ok && data?.ok !== false) {
    throw new Error(data?.error || `请求失败（HTTP ${response.status}）`);
  }
  return data;
}

export async function apiGet(path) {
  const response = await fetch(apiPath(path), {
    cache: 'no-store',
    credentials: 'same-origin',
  });
  return parse(response);
}

export async function apiSend(method, path, body) {
  const response = await fetch(apiPath(path), {
    method,
    cache: 'no-store',
    credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body ?? {}),
  });
  return parse(response);
}

export function errorText(error) {
  return error instanceof Error ? error.message : String(error);
}
