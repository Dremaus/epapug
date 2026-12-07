import type { LetterTemplate } from '../lib/types';
import { CRIMINAL_TEMPLATES } from './templates/criminal';
import { ADMINISTRATIVE_TEMPLATES } from './templates/administrative';
import { BUSINESS_TEMPLATES } from './templates/business';
import { LABOR_TEMPLATES } from './templates/labor';
import { CRIMINAL_TEMPLATES_S3 } from './templates/criminal-s3';
import { FAMILY_CIVIL_TEMPLATES } from './templates/family-civil';
import { BATCH4_TEMPLATES } from './templates/batch4';
import { BATCH5_KPK } from './templates/batch5-kpk';
import { BATCH5_KPC } from './templates/batch5-kpc';
import { BATCH5_KPA } from './templates/batch5-kpa';
import { BATCH5_KC } from './templates/batch5-kc';
import { BATCH5_KP } from './templates/batch5-kp';
import { BATCH5_TAX } from './templates/batch5-tax';
import { BATCH5_KRO } from './templates/batch5-kro';
import { BATCH5_BUSINESS } from './templates/batch5-business';
import { BATCH5_CRIMINAL } from './templates/batch5-criminal';
import { BATCH5_PUBLIC } from './templates/batch5-public';
import { BATCH5_OFFICIAL } from './templates/batch5-official';
import { BATCH6_KPK } from './templates/batch6-kpk';
import { BATCH6_KPC } from './templates/batch6-kpc';
import { BATCH6_KPA } from './templates/batch6-kpa';
import { BATCH6_KC } from './templates/batch6-kc';
import { BATCH6_KP } from './templates/batch6-kp';
import { BATCH6_TAX } from './templates/batch6-tax';
import { BATCH6_KRO } from './templates/batch6-kro';
import { BATCH6_BUSINESS } from './templates/batch6-business';
import { BATCH6_CRIMINAL } from './templates/batch6-criminal';
import { BATCH6_PUBLIC } from './templates/batch6-public';
import { BATCH7_KPK } from './templates/batch7-kpk';
import { BATCH7_KPC } from './templates/batch7-kpc';
import { BATCH7_KPA } from './templates/batch7-kpa';
import { BATCH7_KC } from './templates/batch7-kc';
import { BATCH7_KP } from './templates/batch7-kp';
import { BATCH7_TAX } from './templates/batch7-tax';
import { BATCH7_KRO } from './templates/batch7-kro';
import { BATCH7_BUSINESS } from './templates/batch7-business';
import { BATCH7_CRIMINAL } from './templates/batch7-criminal';
import { BATCH7_PUBLIC } from './templates/batch7-public';
import { BATCH8_KK_KKW } from './templates/batch8-kk-kkw';
import { BATCH9_KKW_COMPLAINTS } from './templates/batch9-kkw-complaints';
import { BATCH10_ETPC } from './templates/batch10-etpc';
import { BATCH11_ETPC2 } from './templates/batch11-etpc2';
import { CHILDREN_TEMPLATES } from './templates/children';

function v(values: Record<string, string>, key: string, label: string): string {
  const value = values[key]?.trim();
  return value || `[uzupełnij: ${label}]`;
}

const COMMON = (values: Record<string, string>) => `${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}

${v(values, 'imieNazwisko', 'imię i nazwisko / nazwa')}
${v(values, 'adres', 'adres')}
${values.telefon ? `tel. ${values.telefon}` : ''}
${values.email ? `e-mail: ${values.email}` : ''}`;

const SIGN = (values: Record<string, string>) => `

${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}


${v(values, 'podpis', 'podpis')}`;

const BASE_TEMPLATES: LetterTemplate[] = [
  {
    id: 'wypowiedzenie-najmu',
    category: 'Najem',
    title: 'Wypowiedzenie umowy najmu',
    description: 'Pismo wypowiadające najem. Sprawdź umowę i termin ustawowy.',
    sourceType: 'editorial_derived',
    sourceUrl: 'https://api.sejm.gov.pl/eli/acts/DU/1964/93/text.pdf?type=T',
    sourceLabel: 'Kodeks cywilny — tekst jednolity (ISAP)',
    license: 'Treść redakcyjna ePapug; podstawa: tekst ustawy.',
    legalBasis: [{ actSlug: 'kc', actShort: 'Kodeks cywilny', article: '673' }],
    authority: 'Wynajmujący / najemca',
    deadline: 'Termin z umowy lub ustawowy — sprawdź art. 673 KC',
    risk: 'elevated',
    attachments: ['Kopia umowy najmu', 'Protokół zdania lokalu'],
    fields: [
      { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: '', type: 'text', required: true },
      { id: 'adres', label: 'Adres', hint: '', type: 'text', required: true },
      { id: 'drugaStrona', label: 'Druga strona umowy', hint: 'Wynajmujący lub najemca — nazwa i adres.', type: 'textarea', required: true },
      { id: 'lokal', label: 'Przedmiot najmu', hint: 'Adres lokalu / opis rzeczy.', type: 'text', required: true },
      { id: 'dataUmowy', label: 'Data umowy najmu', hint: '', type: 'date', required: true },
      { id: 'termin', label: 'Termin wypowiedzenia', hint: 'Wskaż datę zakończenia najmu.', type: 'text', required: true },
      { id: 'miejscowosc', label: 'Miejscowość', hint: '', type: 'text', required: true },
      { id: 'data', label: 'Data pisma', hint: '', type: 'date', required: true },
      { id: 'podpis', label: 'Podpis', hint: '', type: 'text', required: true }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'drugaStrona', 'druga strona umowy')}

WYPOWIEDZENIE UMOWY NAJMU

Na podstawie art. 673 Kodeksu cywilnego wypowiadam umowę najmu z dnia ${v(values, 'dataUmowy', 'data umowy najmu')} dotyczącą: ${v(values, 'lokal', 'przedmiot najmu')}.

Wypowiedzenie ma skutek na koniec okresu wypowiedzenia: ${v(values, 'termin', 'termin wypowiedzenia')}.

Proszę o potwierdzenie przyjęcia wypowiedzenia i ustalenie terminu zdania przedmiotu najmu.

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}${SIGN(values)}`,
    checklist: [
      'Sprawdź termin wypowiedzenia w umowie.',
      'Sprawdź, czy umowa wymaga formy szczególnej.',
      'Doręcz pismo drugiej stronie i zachowaj dowód.',
      'Ustal protokół zdania lokalu.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current'
  },
];

/**
 * Podpowiedzi dla typowych pól. Wcześniejsze partie miały puste `hint` przy polach wymaganych;
 * uzupełniamy je jednym mechanizmem zamiast ręcznie w 60 miejscach. Pole z własną podpowiedzią jej nie traci.
 */
const DEFAULT_HINTS: Record<string, string> = {
  imieNazwisko: 'Imię i nazwisko albo nazwa podmiotu, który składa pismo.',
  adres: 'Adres do korespondencji; na ten adres organ doręczy odpowiedź.',
  miejscowosc: 'Miejscowość, w której podpisujesz pismo.',
  data: 'Data podpisania lub nadania pisma.',
  podpis: 'Wpisz imię i nazwisko; dokument podpisujesz osobiście.',
  telefon: 'Opcjonalnie — ułatwia kontakt.',
  email: 'Opcjonalnie — ułatwia kontakt.',
  organ: 'Pełna nazwa i adres organu lub sądu — sprawdź w pouczeniu.',
  sygnatura: 'Sygnatura lub numer sprawy z pisma, które otrzymałeś.',
  pracodawca: 'Pełna nazwa i adres pracodawcy z umowy o pracę.',
  stanowisko: 'Stanowisko zgodnie z umową o pracę albo własne stanowisko w sprawie.',
  administrator: 'Nazwa i adres administratora danych — sprawdź w klauzuli informacyjnej.',
  nip: 'Numer NIP, jeżeli go masz.',
  pesel: 'Podaj tylko, jeżeli organ wymaga PESEL do identyfikacji.',
  uzasadnienie: 'Fakty i okoliczności, które uzasadniają żądanie. Bez ocen.',
  zadanie: 'Czego dokładnie żądasz od organu lub adresata.'
};

function withHints(t: LetterTemplate): LetterTemplate {
  if (t.fields.every((f) => f.hint.trim())) return t;
  return {
    ...t,
    fields: t.fields.map((f) =>
      f.hint.trim() ? f : { ...f, hint: DEFAULT_HINTS[f.id] ?? `Uzupełnij: ${f.label.toLowerCase()}. Wpisz fakty, bez ocen prawnych.` }
    )
  };
}

export const TEMPLATES: LetterTemplate[] = [
  ...BASE_TEMPLATES,
  ...CRIMINAL_TEMPLATES,
  ...CRIMINAL_TEMPLATES_S3,
  ...FAMILY_CIVIL_TEMPLATES,
  ...ADMINISTRATIVE_TEMPLATES,
  ...BUSINESS_TEMPLATES,
  ...LABOR_TEMPLATES,
  ...BATCH4_TEMPLATES,
  ...BATCH5_KPK,
  ...BATCH5_KPC,
  ...BATCH5_KPA,
  ...BATCH5_KC,
  ...BATCH5_KP,
  ...BATCH5_TAX,
  ...BATCH5_KRO,
  ...BATCH5_BUSINESS,
  ...BATCH5_CRIMINAL,
  ...BATCH5_PUBLIC,
  ...BATCH5_OFFICIAL,
  ...BATCH6_KPK,
  ...BATCH6_KPC,
  ...BATCH6_KPA,
  ...BATCH6_KC,
  ...BATCH6_KP,
  ...BATCH6_TAX,
  ...BATCH6_KRO,
  ...BATCH6_BUSINESS,
  ...BATCH6_CRIMINAL,
  ...BATCH6_PUBLIC,
  ...BATCH7_KPK,
  ...BATCH7_KPC,
  ...BATCH7_KPA,
  ...BATCH7_KC,
  ...BATCH7_KP,
  ...BATCH7_TAX,
  ...BATCH7_KRO,
  ...BATCH7_BUSINESS,
  ...BATCH7_CRIMINAL,
  ...BATCH7_PUBLIC,
  ...BATCH8_KK_KKW,
  ...BATCH9_KKW_COMPLAINTS,
  ...BATCH10_ETPC,
  ...BATCH11_ETPC2,
  ...CHILDREN_TEMPLATES
].map(withHints);

export const TEMPLATE_CATEGORIES = [...new Set(TEMPLATES.map((t) => t.category))].sort();
