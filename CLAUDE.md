# Hoppin nettside

Les denne filen først i hver økt. Deretter `docs/STATUS.md` og `docs/open-questions.md`.

## Hva dette er

Markedsnettsiden for Hoppin (arbeidsnavn; produktet heter Innhopp i app-repoet).
Hoppin fyller vikarbehov i norsk grunnskole automatisk. Selve appen ligger i
`../hoppin`. Nettsiden selger tjenesten: forsiden forteller hva produktet gjør,
viser en kundehistorie og ender i «Book en demo» eller «Snakk med en ekspert».

Tonen er leken og litt humoristisk. Menyen har korte ord (Produktet, Kom i gang,
Pris, Om oss), og humoren bor i overskriften på hver side: «Hvordan funker det
egentlig?», «Hvordan setter vi i gang?», «Er dette dyrt da?», «Hvem står bak?».
URL-er og fanetitler er nøkterne, fordi Google og innkjøpere i kommunene leser dem.
Menyvalgene ligger i `src/config/navigation.ts` (decisions/0002).

## Arbeidsmåte (viktig)

- **Eieren skriver kjernefunksjonene selv**, én eller to per steg. Forklar, foreslå og
  svar på spørsmål.
- Hvert steg starter med en plan. Må noe besluttes, skrives ingen kode før eieren har svart.
- Rutinedeler (oppsett, markup, CSS, tester) kan Claude skrive når eieren har godkjent
  steget, og gir da en gjennomgang av hva som er gjort.
- Små steg som kan committes hver for seg.
- Avslutt hvert steg med å oppdatere `docs/STATUS.md` og `docs/open-questions.md`.
- Nye beslutninger skrives som korte notater i `docs/decisions/`.

## Regler

1. Statisk side. Astro genererer ren HTML ved bygg; ingen server og ingen adapter.
2. Ren CSS med CSS-variabler. Ingen CSS-rammeverk.
3. Navn, domene og beskrivelse finnes bare i `src/config/site.ts`.
4. Design følger appens designsystem (`../hoppin/docs/design/design-system.md`):
   Figtree, grønn palett, ingen skygger, kort skilles med kantlinje.
5. Universell utforming (WCAG 2.1 AA): kontrast minst 4.5:1, berøringsmål minst 44x44,
   synlig fokus, fungerer med tastatur, tåler 200 % tekst, respekterer redusert bevegelse.
6. Ingen sporingskapsler og ingen kall til tredjepart for fonter eller skript.
   Fonter ligger lokalt i prosjektet.
7. Bare norsk nå, men strukturen tåler `/en/` senere (se decisions/0001).
8. Ingen nye pakker uten at eieren har godkjent dem.
9. Oppdiktede sitater, navn eller tall publiseres aldri. Plassholdere har
   `published: false` og vises bare lokalt (decisions/0003).
10. Tekster ligger som data i `src/content/`, ikke i komponentene.

## Pakker (godkjent)

- `astro`: rammeverket
- `vitest`: tester

## Kommandoer

- `npm run dev`: utviklingsserver på http://localhost:4321
- `npm test`: kjør testene én gang (`npm run test:watch` for å kjøre ved endring)
- `npm run build`: bygg til `dist/`
- `npm run preview`: se det bygde resultatet lokalt
