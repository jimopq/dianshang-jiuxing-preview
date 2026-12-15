/**
 * 站內根相對路徑加上 Astro `base`。
 * GitHub Pages 專案站會把網站掛在 /dianshang-jiuxing-preview/ 底下，
 * 以 / 開頭的連結與 public 資源不會被自動改寫。
 */
export function withBase(path: string): string {
  if (!path || path.startsWith('#') || /^[a-z][a-z0-9+.-]*:/i.test(path)) return path;
  const base = import.meta.env.BASE_URL;
  if (path === '/') return base;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  if (base === '/') return normalized;
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  if (normalized === prefix || normalized.startsWith(`${prefix}/`)) return normalized;
  return `${prefix}${normalized}`;
}
