# Status

## Stegene

1. Grunnmur: prosjektoppsett, mappestruktur, baselayout som kjører lokalt ✓
2. Header og meny: meny øverst til høyre, hamburgermeny på mobil, aktiv side ✓
3. Forsiden som skall: hero, kundehistorie, «Book en demo», plassholdertekst ← **pågår**
4. Undersidene: de fire menysidene, book demo, personvern, 404
5. Designgrunnlag: tokens, Figtree, WCAG, hentet fra appens designsystem
6. Booking: skjema eller kalender
7. Publisering: domene og hosting (Cloudflare Workers, statiske filer)

## Steg 1: Grunnmur ✓

Astro 7, TypeScript strict, Vitest 5, `site.ts`, `BaseLayout`, `buildPageTitle` (Eirik).

## Steg 2: Header og meny ✓

Meny fra `navigation.ts`, sticky header, mobilmeny med knapp, plassholdersider.
`navigation.ts` (normalizePath, isActivePath) manglet i steg 2-commiten og kom med i steg 3.

## Steg 3: Forsiden som skall

Gjort:
- `src/content/forside.ts`: alle tekstene på forsiden
- `Hero.astro`: overskrift, ingress, «Book en demo», lenke til `/produktet`, skjermbilde i telefonramme
- `CustomerStory.astro`: sitat, avatar med initialer, tre nøkkeltall. `published: false`
- `NextSteps.astro`: «Se Hoppin i bruk» og «Snakk med en ekspert»
- `SiteFooter.astro` og plassholderside `/personvern`
- `getInitials` og `buildBookingUrl` med tester (32 tester totalt)
- Alle bookinglenker merket med `type` og `fra`

Gjenstår:
- [ ] Sjekke forsiden i nettleseren
- [ ] Commit og push
