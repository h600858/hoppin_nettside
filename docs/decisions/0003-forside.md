# 0003 Forsiden

Dato: 2026-12-03

## Beslutning

- **Hero:** Skjermbildet av vikarforespørselen i telefonramme, til videoen kommer.
  Flaten (`.hero__media`) byttes ut med video uten at resten endres.
- **Kundehistorie:** Oppdiktede sitater, navn eller tall publiseres aldri. Historien har
  `published: false` og vises bare med `npm run dev`. Ekte historie krever samtykke fra
  skolen og målte tall.
- **To kort nederst:** «Se Hoppin i bruk» og «Snakk med en ekspert». Begge går til
  `/book-demo` med `type=demo|ekspert`. Om det blir to kalendere, bestemmes i steg 6.
- **Sporing uten cookies:** Hver bookinglenke har `fra=` (header, hero, forside), så
  vi ser hvilke knapper som gir møter uten analyseverktøy.
- **Tekster** ligger i `src/content/forside.ts`.
- **Bunntekst** med navn, personvern og e-post (skjult til adressen er bestemt).
