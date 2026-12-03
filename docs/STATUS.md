# Status

## Stegene

1. Grunnmur: prosjektoppsett, mappestruktur, baselayout som kjører lokalt ← **pågår**
2. Header og meny: meny øverst til høyre, hamburgermeny på mobil, aktiv side
3. Forsiden som skall: hero, kundehistorie, «Book en demo», plassholdertekst
4. Undersidene: de fire menysidene, book demo, personvern, 404
5. Designgrunnlag: tokens, Figtree, WCAG, hentet fra appens designsystem
6. Booking: skjema eller kalender
7. Publisering: domene og hosting (Cloudflare Workers, statiske filer)

## Steg 1: Grunnmur

Gjort:
- Astro 7 med TypeScript (strict), Vitest 5
- `src/config/site.ts`, `BaseLayout.astro`, `index.astro`, `global.css`
- i18n satt opp med bare norsk (`nb`) på roten
- CLAUDE.md, README, docs

Gjenstår:
- [ ] Eirik skriver `buildPageTitle` i `src/lib/seo.ts`
- [ ] `npm install` på Windows, `npm test` grønt, `npm run dev` viser forsiden
- [ ] GitHub-repoet omdøpt til `hoppin_nettside`
- [ ] Første commit og push
