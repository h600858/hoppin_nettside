import type { BookingIntent } from '../lib/booking';

/**
 * Alle tekstene på forsiden. Endre ordlyd her, ikke i komponentene.
 *
 * Regel: oppdiktede sitater, navn eller tall skal aldri publiseres.
 * Kundehistorien har derfor `published: false` til dere har en ekte historie
 * med samtykke fra skolen. Da vises den bare lokalt (npm run dev), aldri i bygget.
 */

export const hero = {
  heading: 'Læreren melder fravær. Vi finner vikaren.',
  lead:
    'Hoppin finner de best egnede vikarene, sender forespørselen og gir beskjed når timen er dekket. ' +
    'Du slipper telefonrunden før klokka åtte.',
  primaryLabel: 'Book en demo',
  secondaryLabel: 'Se hvordan det funker',
  secondaryHref: '/produktet',
  imageAlt:
    'Skjermbilde fra Hoppin-appen. En vikar får forespørsel om å ta 5B matematikk tirsdag ' +
    'klokka 08.30, med knappene «Ja, jeg tar den» og «Kan ikke denne gangen».',
};

export interface CustomerStory {
  published: boolean;
  eyebrow: string;
  quote: string;
  name: string;
  role: string;
  school: string;
  stats: { value: string; label: string }[];
}

export const customerStory: CustomerStory = {
  published: false,
  eyebrow: 'Kundehistorie',
  quote: 'Her kommer et ekte sitat fra en pilotskole om hvordan morgenene har endret seg.',
  name: 'Navn Navnesen',
  role: 'Rektor',
  school: 'Skolenavn',
  stats: [
    { value: '00 min', label: 'fra fraværsmelding til dekket time' },
    { value: '00 %', label: 'av timene dekket uten en eneste telefon' },
    { value: '00 t', label: 'spart i uka for den som skaffer vikar' },
  ],
};

export interface NextStepCard {
  intent: BookingIntent;
  title: string;
  text: string;
  buttonLabel: string;
}

export const nextSteps = {
  heading: 'Klar til å legge bort vikarlista?',
  lead: 'Velg det som passer best. Begge deler er gratis og uforpliktende.',
  cards: [
    {
      intent: 'demo',
      title: 'Se Hoppin i bruk',
      text: 'En halvtime der vi viser hele flyten, fra fraværsmeldingen kommer inn til timen er dekket.',
      buttonLabel: 'Book en demo',
    },
    {
      intent: 'ekspert',
      title: 'Snakk med en ekspert',
      text: 'Lurer du på hvordan Hoppin passer med deres rutiner, avtaler eller personvern? Vi tar en prat.',
      buttonLabel: 'Book et møte',
    },
  ] satisfies NextStepCard[],
};
