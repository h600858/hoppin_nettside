/**
 * Ett sted for navn og adresse. Endrer vi produktnavn eller domene,
 * er det bare denne filen som skal endres.
 */
export const SITE = {
  name: 'Hoppin',
  /** Midlertidig. Byttes til det ekte domenet i steg 7. */
  url: 'http://localhost:4321',
  description: 'Hoppin finner vikar automatisk når en lærer melder fravær.',
  locale: 'nb',
  /** Vises i bunnteksten. Tom streng skjuler den til adressen er bestemt. */
  contactEmail: '',
} as const;
