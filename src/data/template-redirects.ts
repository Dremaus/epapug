/**
 * Przekierowania starych identyfikatorów wzorów po scaleniu duplikatów (sesja 4, 2026-12-05).
 * Stary adres /wzory/<stare-id> prowadzi do następcy. Nie usuwaj wpisów: chronią zapisane linki i zakładki.
 * Scalono tylko pary o tej samej czynności i tym samym adresacie; ryzyko następcy nie jest niższe niż ryzyko starego wzoru.
 */
export const TEMPLATE_REDIRECTS: Readonly<Record<string, string>> = {
  'odwolanie-decyzja': 'adm-odwolanie-od-decyzji',
  ponaglenie: 'adm-ponaglenie',
  'przywrocenie-terminu': 'adm-przywrocenie-terminu',
  'wniosek-informacja-publiczna': 'adm-wniosek-o-informacje-publiczna',
  'wniosek-zaswiadczenie': 'adm-wniosek-o-zaswiadczenie',
  'zazalenie-postanowienie': 'adm-zazalenie-na-postanowienie',
  'odstapienie-umowy': 'kons-odstapienie-27',
  'reklamacja-konsumencka': 'kons-reklamacja-7a',
  'wniosek-interpretacja': 'pod-interpretacja-14b',
  'wypowiedzenie-praca': 'praca-wypowiedzenie-pracownika',
  'wniosek-rodo': 'rodo-dostep-15'
};

/** Ryzyko scalonych starych wzorów — test pilnuje, by następca nie miał niższego. */
export const REDIRECTED_RISK: Readonly<Record<string, 'standard' | 'elevated' | 'high'>> = {
  'odwolanie-decyzja': 'elevated',
  ponaglenie: 'standard',
  'przywrocenie-terminu': 'elevated',
  'wniosek-informacja-publiczna': 'standard',
  'wniosek-zaswiadczenie': 'standard',
  'zazalenie-postanowienie': 'elevated',
  'odstapienie-umowy': 'elevated',
  'reklamacja-konsumencka': 'elevated',
  'wniosek-interpretacja': 'elevated',
  'wypowiedzenie-praca': 'high',
  'wniosek-rodo': 'standard'
};

export function resolveTemplateId(id: string | undefined): string | undefined {
  if (!id) return id;
  return redirectTarget(id) ?? id;
}

/** Cel przekierowania albo undefined. Sprawdza tylko własne klucze — nie prototyp obiektu. */
export function redirectTarget(id: string | undefined): string | undefined {
  return id !== undefined && Object.hasOwn(TEMPLATE_REDIRECTS, id) ? TEMPLATE_REDIRECTS[id] : undefined;
}
