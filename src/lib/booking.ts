import { NAV_CTA } from '../config/navigation';

/** Hva slags møte knappen gjelder. */
export type BookingIntent = 'demo' | 'ekspert';

/**
 * Lager lenken til bookingsiden, merket med hvilket møte og hvor klikket kom fra.
 *
 *   buildBookingUrl('demo')                 -> '/book-demo?type=demo'
 *   buildBookingUrl('ekspert', 'forside')   -> '/book-demo?type=ekspert&fra=forside'
 *
 * Bookingsiden (steg 6) leser `type`, og `fra` viser hvilke knapper som gir møter.
 */
export function buildBookingUrl(intent: BookingIntent, source?: string): string {
  const params = new URLSearchParams({ type: intent });
  const trimmedSource = source?.trim();

  if (trimmedSource) {
    params.set('fra', trimmedSource);
  }

  return `${NAV_CTA.href}?${params.toString()}`;
}
