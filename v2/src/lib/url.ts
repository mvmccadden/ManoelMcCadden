export function withBase(path = ''): string {
  if (/^(https?:|mailto:|tel:|#)/.test(path)) return path;

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (!path || path === '/') return `${base}/`;

  return `${base}/${path.replace(/^\//, '')}`;
}
