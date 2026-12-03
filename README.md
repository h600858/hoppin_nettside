# Hoppin nettside

Markedsnettsiden for Hoppin, bygd med [Astro](https://astro.build) som statisk side.

## Kom i gang

Krever Node 24 (se `.nvmrc`).

```bash
npm install
npm run dev
```

Åpne http://localhost:4321.

## Kommandoer

| Kommando | Hva den gjør |
|---|---|
| `npm run dev` | Utviklingsserver med automatisk oppdatering |
| `npm test` | Kjører testene én gang |
| `npm run test:watch` | Kjører testene på nytt ved hver endring |
| `npm run build` | Bygger ferdig nettside til `dist/` |
| `npm run preview` | Viser det bygde resultatet lokalt |

## Struktur

```
src/
  config/site.ts         Navn, domene og beskrivelse (ett sted)
  layouts/BaseLayout.astro  Felles <head> og ramme for alle sider
  lib/                   Rene hjelpefunksjoner med tester
  pages/                 Én fil per side. Filnavnet blir URL-en
  styles/global.css      Globale stiler
public/                  Filer som serveres som de er (favicon, bilder)
docs/                    Status, åpne spørsmål og beslutninger
```

## VS Code

Installer de anbefalte utvidelsene når VS Code spør (Astro og Vitest).
