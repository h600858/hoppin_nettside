import { describe, expect, it } from 'vitest';
import { NAV_CTA } from '../config/navigation';
import { buildBookingUrl } from './booking';

describe('buildBookingUrl', () => {
  it('lenker til bookingsiden med type', () => {
    expect(buildBookingUrl('demo')).toBe(`${NAV_CTA.href}?type=demo`);
  });

  it('tar med hvor klikket kom fra', () => {
    expect(buildBookingUrl('ekspert', 'forside')).toBe(`${NAV_CTA.href}?type=ekspert&fra=forside`);
  });

  it('dropper fra når kilden er tom eller bare mellomrom', () => {
    expect(buildBookingUrl('demo', '')).toBe(`${NAV_CTA.href}?type=demo`);
    expect(buildBookingUrl('demo', '   ')).toBe(`${NAV_CTA.href}?type=demo`);
  });

  it('fjerner mellomrom rundt kilden', () => {
    expect(buildBookingUrl('demo', ' header ')).toBe(`${NAV_CTA.href}?type=demo&fra=header`);
  });

  it('koder tegn som ikke hører hjemme i en URL', () => {
    expect(buildBookingUrl('demo', 'kunde historie&ø')).toBe(
      `${NAV_CTA.href}?type=demo&fra=kunde+historie%26%C3%B8`,
    );
  });
});
