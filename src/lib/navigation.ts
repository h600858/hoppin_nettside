/**
 * Gjør stier like, så de kan sammenlignes.
 *
 *   normalizePath('/pris/')  -> '/pris'
 *   normalizePath('Pris')    -> '/pris'
 *   normalizePath('')        -> '/'
 *   normalizePath('/')       -> '/'
 */
export function normalizePath(path: string): string {
  const trimmed = path.trim().toLowerCase();
  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, '');

  return withoutTrailingSlash === '' ? '/' : withoutTrailingSlash;
}

/**
 * Avgjør om et menyvalg skal markeres som aktivt.
 *
 *   isActivePath('/pris', '/pris')                    -> true
 *   isActivePath('/produktet/varsling', '/produktet') -> true
 *   isActivePath('/pris', '/')                        -> false
 *   isActivePath('/prisliste', '/pris')               -> false
 */
export function isActivePath(currentPath: string, href: string): boolean {
  const current = normalizePath(currentPath);
  const target = normalizePath(href);

  if (target === '/') {
    return current === '/';
  }

  return current === target || current.startsWith(`${target}/`);
}
