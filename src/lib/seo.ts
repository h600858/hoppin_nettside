import { SITE } from '../config/site';

/**
 * Lager tittelen som vises i nettleserfanen og i søkeresultater.
 *
 *   buildPageTitle()          -> 'Hoppin'
 *   buildPageTitle('  ')      -> 'Hoppin'
 *   buildPageTitle('Pris')    -> 'Pris | Hoppin'
 *   buildPageTitle(' Pris ')  -> 'Pris | Hoppin'
 *
 * Produktnavnet hentes fra SITE.name, aldri hardkodet.
 * Testene ligger i seo.test.ts. Kjør `npm test`.
 */
export function buildPageTitle(pageName?: string): string {
  const name = pageName?.trim();

  if (!name || name === SITE.name) {
    return SITE.name;
  }

  return `${name} | ${SITE.name}`;
}
