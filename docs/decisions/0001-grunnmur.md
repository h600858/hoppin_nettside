# 0001 Grunnmur: Astro, ren CSS, norsk først

Dato: 2026-12-03

## Beslutning

- **Astro** som rammeverk, ren statisk side. Gir ren HTML, lite JavaScript i nettleseren
  og god synlighet i søk. Vue-komponenter kan brukes der noe må være interaktivt.
- **Ren CSS med CSS-variabler**, ikke Tailwind. Tokens hentes fra appens designsystem.
- **Bare norsk nå**, på roten (`/pris`). Engelsk kan komme under `/en/` ved å legge til
  `'en'` i `i18n.locales` og lage `src/pages/en/`. Ingenting må bygges om.
- **Pakker:** `astro` og `vitest`.
- **Design** følger appens designsystem.
- **Hosting senere:** Cloudflare Workers med statiske filer (gratis, ingen server å drifte).
  Ikke Vercel, ikke Firebase Hosting (holdes adskilt fra appens produksjon).

## Konsekvens

Navnebytte og domene påvirker bare `src/config/site.ts`.
