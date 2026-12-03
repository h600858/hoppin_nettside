import { describe, expect, it } from 'vitest';
import { getInitials } from './initials';

describe('getInitials', () => {
  it('tar første bokstav i fornavn og etternavn', () => {
    expect(getInitials('Kari Nordmann')).toBe('KN');
  });

  it('hopper over mellomnavn', () => {
    expect(getInitials('Kari Anne Nordmann')).toBe('KN');
  });

  it('gir én bokstav for ett navn', () => {
    expect(getInitials('Kari')).toBe('K');
  });

  it('gjør bokstavene store', () => {
    expect(getInitials('kari nordmann')).toBe('KN');
  });

  it('håndterer bindestrek i fornavn', () => {
    expect(getInitials('Anne-Lise Berg')).toBe('AB');
  });

  it('håndterer norske bokstaver', () => {
    expect(getInitials('øystein ås')).toBe('ØÅ');
  });

  it('tåler ekstra mellomrom', () => {
    expect(getInitials('  Kari   Nordmann  ')).toBe('KN');
  });

  it('gir tom streng for tomt navn', () => {
    expect(getInitials('')).toBe('');
    expect(getInitials('   ')).toBe('');
  });
});
