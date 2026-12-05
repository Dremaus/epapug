import type { Citation, LetterTemplate, RiskLevel, TemplateField } from '../../lib/types';
import { COMMON, SIGN, v } from '../template-helpers';

export const KPK_URL = 'https://api.sejm.gov.pl/eli/acts/DU/1997/555/text.pdf?type=T';
export const KKW_URL = 'https://api.sejm.gov.pl/eli/acts/DU/1997/557/text.pdf?type=T';
export const KPC_URL = 'https://api.sejm.gov.pl/eli/acts/DU/1964/296/text.pdf?type=T';
export const KRO_URL = 'https://api.sejm.gov.pl/eli/acts/DU/1964/59/text.pdf?type=T';
export const KC_URL = 'https://api.sejm.gov.pl/eli/acts/DU/1964/93/text.pdf?type=T';
export const BATCH = '2026-12-05-s3';

export const LICENSE = 'Treść redakcyjna ePapug; podstawa: tekst ustawy (Dz.U. — akt prawny nieobjęty prawem autorskim).';

export const BASE_FIELDS: TemplateField[] = [
  { id: 'imieNazwisko', label: 'Imię i nazwisko / nazwa', hint: 'Dane osoby składającej pismo.', type: 'text', required: true },
  { id: 'adres', label: 'Adres', hint: 'Adres do korespondencji.', type: 'text', required: true },
  { id: 'telefon', label: 'Telefon', hint: 'Opcjonalnie.', type: 'text', required: false },
  { id: 'email', label: 'E-mail', hint: 'Opcjonalnie.', type: 'text', required: false },
  { id: 'miejscowosc', label: 'Miejscowość', hint: 'Miejscowość złożenia pisma.', type: 'text', required: true },
  { id: 'data', label: 'Data pisma', hint: 'Data złożenia lub wysłania.', type: 'date', required: true },
  { id: 'podpis', label: 'Podpis', hint: 'Wpisz imię i nazwisko; dokument podpisujesz osobiście.', type: 'text', required: true }
];

export interface MotionSpec {
  id: string;
  title: string;
  description: string;
  authority: string;
  deadline: string;
  risk: RiskLevel;
  legalBasis: Citation[];
  legalText: string;
  request: string;
  note: string;
  sourceUrl?: string;
  sourceLabel?: string;
  attachments?: string[];
  checklist?: string[];
}

export function makeMotion(spec: MotionSpec): LetterTemplate {
  return {
    id: spec.id,
    category: 'Karne',
    title: spec.title,
    description: spec.description,
    sourceType: 'editorial_derived',
    sourceUrl: spec.sourceUrl ?? KPK_URL,
    sourceLabel: spec.sourceLabel ?? 'Kodeks postępowania karnego — tekst jednolity (ISAP)',
    license: LICENSE,
    legalBasis: spec.legalBasis,
    authority: spec.authority,
    deadline: spec.deadline,
    risk: spec.risk,
    attachments: spec.attachments ?? ['Kopia pisma lub postanowienia, którego dotyczy wniosek', 'Dowody i załączniki'],
    fields: [
      ...BASE_FIELDS,
      { id: 'organ', label: 'Sąd lub organ', hint: 'Pełna nazwa i adres sądu lub organu prowadzącego sprawę.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: 'Numer sprawy lub postanowienia.', type: 'text', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Fakty i okoliczności. Bez ocen prawnych i bez wymyślania dowodów.', type: 'textarea', required: true },
      { id: 'zalaczniki', label: 'Załączniki', hint: 'Lista dokumentów dołączonych do pisma.', type: 'textarea', required: false }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'organ', 'sąd lub organ')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

${spec.title.toUpperCase()}

Na podstawie ${spec.legalText} wnoszę o ${spec.request}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

${spec.note}

Uwaga: to wzór. Przed złożeniem sprawdź właściwy organ, termin i załączniki; skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: spec.checklist ?? [
      'Sprawdź sygnaturę i etap sprawy.',
      'Opisz fakty, nie oceny prawne.',
      'Dołącz wymagane dokumenty.',
      'Zachowaj kopię i potwierdzenie złożenia.',
      'Skonsultuj się z prawnikiem, jeśli sprawa jest sporna.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    addedIn: BATCH
  };
}

export interface CivilSpec {
  id: string;
  category: 'Rodzinne' | 'Cywilne';
  title: string;
  description: string;
  authority: string;
  deadline: string;
  risk: RiskLevel;
  legalBasis: Citation[];
  legalText: string;
  request: string;
  note: string;
  sourceUrl: string;
  sourceLabel: string;
}

export function makeCivil(spec: CivilSpec): LetterTemplate {
  return {
    id: spec.id,
    category: spec.category,
    title: spec.title,
    description: spec.description,
    sourceType: 'editorial_derived',
    sourceUrl: spec.sourceUrl,
    sourceLabel: spec.sourceLabel,
    license: LICENSE,
    legalBasis: spec.legalBasis,
    authority: spec.authority,
    deadline: spec.deadline,
    risk: spec.risk,
    attachments: ['Odpis pisma, którego dotyczy wniosek', 'Dowody i załączniki'],
    fields: [
      ...BASE_FIELDS,
      { id: 'sad', label: 'Sąd', hint: 'Sąd właściwy miejscowo i rzeczowo — nazwa i adres.', type: 'textarea', required: true },
      { id: 'sygnatura', label: 'Sygnatura sprawy', hint: 'Numer sprawy, jeżeli już istnieje.', type: 'text', required: true },
      { id: 'stronaPrzeciwna', label: 'Druga strona', hint: 'Imię i nazwisko / nazwa oraz adres drugiej strony.', type: 'textarea', required: true },
      { id: 'uzasadnienie', label: 'Uzasadnienie', hint: 'Fakty, żądanie i dowody. Bez ocen prawnych.', type: 'textarea', required: true },
      { id: 'zalaczniki', label: 'Załączniki', hint: 'Lista dokumentów.', type: 'textarea', required: false }
    ],
    body: (values) => `${COMMON(values)}

${v(values, 'sad', 'sąd')}

Sygnatura: ${v(values, 'sygnatura', 'sygnatura sprawy')}

Druga strona: ${v(values, 'stronaPrzeciwna', 'druga strona')}

${spec.title.toUpperCase()}

Na podstawie ${spec.legalText} wnoszę o ${spec.request}.

Uzasadnienie:
${v(values, 'uzasadnienie', 'uzasadnienie')}

Załączniki:
${v(values, 'zalaczniki', 'lista załączników')}

${spec.note}

Uwaga: to wzór. Przed złożeniem sprawdź właściwy sąd, opłatę i załączniki; skonsultuj się z prawnikiem.${SIGN(values)}`,
    checklist: [
      'Sprawdź właściwy sąd i tryb.',
      'Ustal opłatę i termin.',
      'Opisz fakty i żądanie.',
      'Dołącz dowody i odpis pisma.',
      'Skonsultuj się z prawnikiem — to sprawa wymagająca weryfikacji.'
    ],
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    addedIn: BATCH
  };
}
