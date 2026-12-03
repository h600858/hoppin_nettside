# Status

## Stegene

1. Grunnmur: prosjektoppsett, mappestruktur, baselayout som kjører lokalt ✓
2. Header og meny: meny øverst til høyre, hamburgermeny på mobil, aktiv side ← **pågår**
3. Forsiden som skall: hero, kundehistorie, «Book en demo», plassholdertekst
4. Undersidene: de fire menysidene, book demo, personvern, 404
5. Designgrunnlag: tokens, Figtree, WCAG, hentet fra appens designsystem
6. Booking: skjema eller kalender
7. Publisering: domene og hosting (Cloudflare Workers, statiske filer)

## Steg 1: Grunnmur ✓

Astro 7, TypeScript strict, Vitest 5, `site.ts`, `BaseLayout`, `buildPageTitle` (Eirik).

## Steg 2: Header og meny

Gjort:
- `src/config/navigation.ts`: menyvalg med kort tekst, URL og leken overskrift
- `src/components/SiteHeader.astro`: logo, meny, «Book en demo», sticky, mobilmeny
- Mobilmeny: knapp med `aria-expanded`, Escape lukker, fungerer uten JavaScript
- «Hopp til innhold», synlig fokus, aktiv side med farge og understrek
- Plassholdersider: `/produktet`, `/kom-i-gang`, `/pris`, `/om-oss`, `/book-demo`
- Første fargetokens, avstander og `.button` i `global.css`
- 13 tester i `navigation.test.ts`

Gjenstår:
- [ ] Eirik skriver `normalizePath` og `isActivePath` i `src/lib/navigation.ts`
- [ ] Sjekke menyen i nettleseren på desktop og smal skjerm, og med bare tastatur
- [ ] Commit og push
