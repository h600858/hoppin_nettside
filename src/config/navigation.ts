/**
 * Menyvalgene på ett sted. Korte ord i menyen, og det lekne spørsmålet
 * som overskrift på selve siden (decisions/0002).
 */
export interface NavItem {
  /** URL-en. Nøktern og stabil, fordi Google og lenker peker hit. */
  href: string;
  /** Teksten i menyen og i fanetittelen. */
  label: string;
  /** Overskriften (h1) på siden. Her bor humoren. */
  heading: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: '/produktet', label: 'Produktet', heading: 'Hvordan funker det egentlig?' },
  { href: '/kom-i-gang', label: 'Kom i gang', heading: 'Hvordan setter vi i gang?' },
  { href: '/pris', label: 'Pris', heading: 'Er dette dyrt da?' },
  { href: '/om-oss', label: 'Om oss', heading: 'Hvem står bak?' },
];

/** Knappen helt til høyre i headeren. */
export const NAV_CTA: NavItem = {
  href: '/book-demo',
  label: 'Book en demo',
  heading: 'Skal vi ta en prat?',
};

/** Henter et menyvalg. Feiler ved bygg hvis en side peker på et valg som ikke finnes. */
export function findNavItem(href: string): NavItem {
  const item = [...NAV_ITEMS, NAV_CTA].find((navItem) => navItem.href === href);
  if (!item) {
    throw new Error(`Fant ikke menyvalget ${href} i src/config/navigation.ts`);
  }
  return item;
}
