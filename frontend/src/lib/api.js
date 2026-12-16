/* Django API bilan aloqa. Sessiya cookie + CSRF tokeni. */
const BASE = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "") + "/api/";

function csrf() {
  const m = document.cookie.match(/(?:^|;\s*)csrftoken=([^;]+)/);
  return m ? decodeURIComponent(m[1]) : "";
}

async function call(method, path, data) {
  const opts = { method, credentials: "include", headers: {} };
  if (data !== undefined) {
    opts.headers["Content-Type"] = "application/json";
    opts.body = JSON.stringify(data);
  }
  if (method !== "GET") opts.headers["X-CSRFToken"] = csrf();
  const r = await fetch(BASE + path, opts);
  let j = null;
  try { j = await r.json(); } catch (e) { /* JSON emas */ }
  if (!r.ok) {
    const e = new Error((j && j.error) || "Server xatosi");
    e.status = r.status;
    throw e;
  }
  return j;
}

export const api = {
  get: (p) => call("GET", p),
  post: (p, d = {}) => call("POST", p, d),
  put: (p, d = {}) => call("PUT", p, d),
  del: (p) => call("DELETE", p),
};

/* Kesh bilan GET: sahifa qayta chizilganda serverni qayta-qayta so'ramaydi */
const cache = new Map();
export function cachedGet(path, ttl, onDone) {
  const c = cache.get(path);
  const now = Date.now();
  if (c && (c.loading || now - c.at < ttl)) return c.data;
  cache.set(path, { data: c ? c.data : null, at: c ? c.at : 0, loading: true });
  api.get(path)
    .then((d) => cache.set(path, { data: d, at: Date.now(), loading: false }))
    .catch(() => cache.set(path, { data: (c && c.data) || { _err: 1 }, at: Date.now(), loading: false }))
    .finally(() => onDone && onDone());
  return c ? c.data : null;
}
