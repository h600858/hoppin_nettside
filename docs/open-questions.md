# Åpne spørsmål

- **Produktnavn og domene:** Arbeidsnavn er Hoppin. Appen bruker Innhopp. Domene er ikke
  valgt eller sjekket. Påvirker bare `src/config/site.ts` (steg 7).
- **Booking:** Kalender (Cal.com, Calendly, Google Kalender) eller skjema som sender e-post?
  Hvem er «ekspertene»? (steg 6)
- **Kundehistorie:** Plassholder med `published: false` til en pilotskole har gitt en ekte
  historie og samtykke. Tallene må være målt, ikke anslått.
- **Overskrift i heroen:** Foreløpig «Læreren melder fravær. Vi finner vikaren.» Kan pusses på.
- **Kontakt-e-post:** Ikke bestemt. `SITE.contactEmail` er tom, og bunnteksten skjuler den.
- **Demo og ekspert:** To ulike møter eller samme møte? Begge går til `/book-demo` med `type`. (steg 6)
- **Engelsk:** Når, om noen gang? Strukturen er klar (decisions/0001).
- **Typesjekk:** `astro check` krever pakkene `@astrojs/check` og `typescript`. Ikke godkjent
  ennå. Til da sjekker VS Code-utvidelsen typene mens du skriver.
