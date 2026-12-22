/**
 * Joins an internal path with Astro's configured BASE_URL so links and assets
 * resolve identically on a root custom domain (/) and a GitHub Pages subpath (/portofolio/).
 */
export function withBase(path: string): string {
  if (/^(https?:|mailto:|tel:|#)/i.test(path)) {
    return path;
  }

  const rawBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;
  const cleanPath = path.replace(/^\/+/, '');

  if (!cleanPath) {
    return normalizedBase;
  }

  return `${normalizedBase}${cleanPath}`;
}

export function isExternalUrl(url: string): boolean {
  return /^https?:/i.test(url);
}
