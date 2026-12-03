import { describe, expect, it } from 'vitest';
import { SITE } from '../config/site';
import { buildPageTitle } from './seo';

describe('buildPageTitle', () => {
  it('gir bare produktnavnet når sidenavn mangler', () => {
    expect(buildPageTitle()).toBe(SITE.name);
  });

  it('gir bare produktnavnet når sidenavnet er tomt', () => {
    expect(buildPageTitle('')).toBe(SITE.name);
  });

  it('gir bare produktnavnet når sidenavnet bare er mellomrom', () => {
    expect(buildPageTitle('   ')).toBe(SITE.name);
  });

  it('setter sidenavnet foran produktnavnet', () => {
    expect(buildPageTitle('Pris')).toBe(`Pris | ${SITE.name}`);
  });

  it('fjerner mellomrom rundt sidenavnet', () => {
    expect(buildPageTitle('  Hvem står bak?  ')).toBe(`Hvem står bak? | ${SITE.name}`);
  });

  it('dobler ikke produktnavnet når sidenavnet er det samme', () => {
    expect(buildPageTitle(SITE.name)).toBe(SITE.name);
  });
});
