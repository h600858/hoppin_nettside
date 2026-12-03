import { describe, expect, it } from 'vitest';
import { isActivePath, normalizePath } from './navigation';

describe('normalizePath', () => {
  it('lar roten være roten', () => {
    expect(normalizePath('/')).toBe('/');
  });

  it('gjør tom sti om til roten', () => {
    expect(normalizePath('')).toBe('/');
    expect(normalizePath('   ')).toBe('/');
  });

  it('fjerner skråstrek på slutten', () => {
    expect(normalizePath('/pris/')).toBe('/pris');
    expect(normalizePath('/pris//')).toBe('/pris');
  });

  it('legger til skråstrek foran når den mangler', () => {
    expect(normalizePath('pris')).toBe('/pris');
  });

  it('gjør alt til små bokstaver', () => {
    expect(normalizePath('/Pris')).toBe('/pris');
  });

  it('fjerner mellomrom rundt stien', () => {
    expect(normalizePath('  /pris  ')).toBe('/pris');
  });

  it('beholder undersider', () => {
    expect(normalizePath('/produktet/varsling/')).toBe('/produktet/varsling');
  });
});

describe('isActivePath', () => {
  it('markerer forsiden bare på forsiden', () => {
    expect(isActivePath('/', '/')).toBe(true);
    expect(isActivePath('/pris', '/')).toBe(false);
  });

  it('markerer siden man står på', () => {
    expect(isActivePath('/pris', '/pris')).toBe(true);
  });

  it('bryr seg ikke om skråstrek på slutten eller store bokstaver', () => {
    expect(isActivePath('/pris/', '/pris')).toBe(true);
    expect(isActivePath('/Pris', '/pris/')).toBe(true);
  });

  it('markerer menyvalget også på undersider', () => {
    expect(isActivePath('/produktet/varsling', '/produktet')).toBe(true);
  });

  it('blander ikke sider som bare starter likt', () => {
    expect(isActivePath('/prisliste', '/pris')).toBe(false);
  });

  it('markerer ikke andre sider', () => {
    expect(isActivePath('/pris', '/kom-i-gang')).toBe(false);
  });
});

export function normalizePath(path: string): string {
  const trimmed = path.trim().toLowerCase();


  const withLeadingSlash = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;

  const withoutTrailingSlash = withLeadingSlash.replace(/\/+$/, '');

  return withoutTrailingSlash === "" ? '/' : withoutTrailingSlash;
}

export function isActivePath(currentPath: string, href: string): boolean {
  const current = normalizePath(currentPath);
  const target = normalizePath(href);

  if( target === '/') {
    return current === '/';
  }
  return current === target || current.startsWith(`${target}/`);
} 
