import type { CaseAnchor, Citation, LetterTemplate, RiskLevel, TemplateField } from '../lib/types';

export function v(values: Record<string, string>, key: string, label: string): string {
  const value = values[key]?.trim();
  return value || `[uzupełnij: ${label}]`;
}

export function COMMON(values: Record<string, string>): string {
  return `${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}

${v(values, 'imieNazwisko', 'imię i nazwisko / nazwa')}
${v(values, 'adres', 'adres')}
${values.telefon ? `tel. ${values.telefon}` : ''}
${values.email ? `e-mail: ${values.email}` : ''}`;
}

export function SIGN(values: Record<string, string>): string {
  return `

${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}


${v(values, 'podpis', 'podpis')}`;
}


export const LICENSE_EDITORIAL = 'Treść redakcyjna ePapug; podstawa: tekst ustawy (Dz.U. — akt prawny nieobjęty prawem autorskim).';

/** Pola wspólne: dane składającego, miejsce, data i podpis (5 pól wymaganych). */
export const PARTY_FIELDS: TemplateField[] = [
  { id: 'imieNazwisko', label: 'Imię i nazwisko', hint: 'Dane osoby składającej pismo, zgodne z dokumentem tożsamości.', type: 'text', required: true },
  { id: 'adres', label: 'Adres do korespondencji', hint: 'Na ten adres sąd lub organ doręczy odpowiedź.', type: 'text', required: true },
  { id: 'miejscowosc', label: 'Miejscowość', hint: 'Miejscowość, w której podpisujesz pismo.', type: 'text', required: true },
  { id: 'data', label: 'Data pisma', hint: 'Data podpisania lub nadania pisma.', type: 'date', required: true },
  { id: 'podpis', label: 'Podpis', hint: 'Wpisz imię i nazwisko; dokument podpisujesz osobiście.', type: 'text', required: true }
];

export const ORGAN_FIELD: TemplateField = {
  id: 'organ',
  label: 'Adresat (sąd lub organ)',
  hint: 'Pełna nazwa i adres sądu lub organu — sprawdź w ostatnim piśmie, które otrzymałeś.',
  type: 'textarea',
  required: true
};

export const SYGNATURA_FIELD: TemplateField = {
  id: 'sygnatura',
  label: 'Sygnatura sprawy',
  hint: 'Sygnatura akt lub numer sprawy z wezwania, postanowienia albo wyroku.',
  type: 'text',
  required: true
};

export interface Section {
  field: TemplateField;
  /** Nagłówek sekcji w piśmie; gdy brak — wartość wstawiana w linii `label: wartość`. */
  heading?: string;
}

export interface TemplateSpec {
  id: string;
  category: string;
  title: string;
  description: string;
  sourceUrl: string;
  sourceLabel: string;
  legalBasis: Citation[];
  authority: string;
  deadline: string;
  risk: RiskLevel;
  attachments: string[];
  checklist: string[];
  heading: string;
  /** Zdanie otwierające z podstawą prawną (redakcja, nie cytat). */
  intro: string;
  sections: Section[];
  /** Petitum: czego wnioskodawca żąda. */
  requests: string[];
  /** Uwaga końcowa w piśmie. */
  note: string;
  withSygnatura?: boolean;
  addedIn: string;
  audience?: LetterTemplate['audience'];
  caseAnchors?: CaseAnchor[];
  requiresLegalReviewBeforeExport?: boolean;
}

/** Buduje wzór z jednolitą strukturą pisma. Treść merytoryczna pochodzi ze specyfikacji, nie z generatora. */
export function buildTemplate(spec: TemplateSpec): LetterTemplate {
  const own = spec.sections.map((s) => s.field);
  const fields: TemplateField[] = [
    PARTY_FIELDS[0],
    PARTY_FIELDS[1],
    ORGAN_FIELD,
    ...(spec.withSygnatura === false ? [] : [SYGNATURA_FIELD]),
    ...own,
    ...PARTY_FIELDS.slice(2)
  ];
  return {
    id: spec.id,
    category: spec.category,
    title: spec.title,
    description: spec.description,
    sourceType: 'editorial_derived',
    sourceUrl: spec.sourceUrl,
    sourceLabel: spec.sourceLabel,
    license: LICENSE_EDITORIAL,
    legalBasis: spec.legalBasis,
    authority: spec.authority,
    deadline: spec.deadline,
    risk: spec.risk,
    attachments: spec.attachments,
    fields,
    checklist: spec.checklist,
    version: '1.0',
    lastReviewed: '2026-12-05',
    status: 'current',
    addedIn: spec.addedIn,
    audience: spec.audience,
    caseAnchors: spec.caseAnchors,
    requiresLegalReviewBeforeExport: spec.requiresLegalReviewBeforeExport,
    body: (values) => {
      const parts: string[] = [COMMON(values), '', v(values, 'organ', 'adresat')];
      if (spec.withSygnatura !== false) parts.push('', `Sygn. akt: ${v(values, 'sygnatura', 'sygnatura sprawy')}`);
      parts.push('', spec.heading, '', spec.intro);
      for (const s of spec.sections) {
        const value = v(values, s.field.id, s.field.label.toLowerCase());
        parts.push('', s.heading ? `${s.heading}:\n${value}` : `${s.field.label}: ${value}`);
      }
      if (spec.requests.length) {
        parts.push('', 'Wnoszę o:', ...spec.requests.map((r, i) => `${i + 1}) ${r}`));
      }
      parts.push('', 'Załączniki:', ...spec.attachments.map((a, i) => `${i + 1}. ${a}`));
      parts.push('', `Uwaga: ${spec.note} To wzór redakcyjny, nie porada prawna.`);
      return parts.join('\n') + SIGN(values);
    }
  };
}
