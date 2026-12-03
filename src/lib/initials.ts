/**
 * Lager initialer til avataren i kundehistorien.
 * Første bokstav i første og siste navn.
 *
 *   getInitials('Kari Nordmann')         -> 'KN'
 *   getInitials('Kari Anne Nordmann')    -> 'KN'
 *   getInitials('kari')                  -> 'K'
 *   getInitials('Anne-Lise Berg')        -> 'AB'
 *   getInitials('   ')                   -> ''
 */
export function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);

  if (parts.length === 0) {
    return '';
  }

  const first = parts[0];
  const last = parts.length > 1 ? parts[parts.length - 1] : '';
  const initials = `${firstLetter(first)}${firstLetter(last)}`;

  return initials.toLocaleUpperCase('nb');
}

/** Første tegn, trygt også for tegn utenfor vanlig latin. */
function firstLetter(word: string): string {
  return Array.from(word)[0] ?? '';
}
