export interface Collection {
  id: string;
  title: string;
  lead: string;
  description: string;
  guideDomain?: string;
  templateCategories: string[];
  actSlugs: string[];
  risk: 'standard' | 'elevated' | 'high';
}

export const COLLECTIONS: Collection[] = [
  {
    id: 'sprawy-karne',
    title: 'Sprawy karne',
    lead: 'Zawiadomienie, dostęp do akt, zażalenia, obrońca, zatrzymanie, mandat.',
    description:
      'Sprawy karne i wykroczeniowe są wysokiego ryzyka. Kolekcja porządkuje pierwsze czynności, pisma procesowe i źródła. Nie zastępuje obrońcy.',
    guideDomain: 'karne',
    templateCategories: ['Karne'],
    actSlugs: ['kpk', 'kk', 'kkw', 'kw', 'kpk-wykroczenia'],
    risk: 'high'
  },
  {
    id: 'administracja',
    title: 'Urząd i administracja',
    lead: 'Decyzje, postanowienia, bezczynność, dostęp do akt i skargi do WSA.',
    description: 'Sprawy administracyjne: terminy, właściwe organy, odwołania i skargi.',
    guideDomain: 'administracyjne',
    templateCategories: ['Administracja'],
    actSlugs: ['kpa', 'ppsa', 'dostep-do-informacji-publicznej'],
    risk: 'elevated'
  },
  {
    id: 'praca',
    title: 'Praca i ubezpieczenia',
    lead: 'Wypowiedzenia, wynagrodzenie, zasiłki, wypadki i odwołania do sądu pracy.',
    description: 'Sprawy pracownicze i ubezpieczeniowe z terminami i właściwymi organami.',
    guideDomain: 'praca',
    templateCategories: ['Praca'],
    actSlugs: ['kp', 'system-ubezpieczen-spolecznych'],
    risk: 'elevated'
  },
  {
    id: 'konsument',
    title: 'Konsument',
    lead: 'Reklamacje, odstąpienie od umowy, rękojmia i spory z sprzedawcą.',
    description: 'Prawa konsumenta w praktyce: reklamacja, odstąpienie, dowody i dalsze kroki.',
    guideDomain: 'konsumenckie',
    templateCategories: ['Konsument'],
    actSlugs: ['prawa-konsumenta', 'kc'],
    risk: 'elevated'
  },
  {
    id: 'rodzina',
    title: 'Rodzina i spadek',
    lead: 'Alimenty, rozwód, separacja, spadek i zachowek.',
    description: 'Sprawy rodzinne i spadkowe. Wysokie ryzyko — wymagają weryfikacji prawnika.',
    guideDomain: 'rodzinne',
    templateCategories: ['Rodzinne', 'Cywilne'],
    actSlugs: ['kro', 'kpc', 'kc'],
    risk: 'high'
  },
  {
    id: 'firma',
    title: 'Firma, podatki i RODO',
    lead: 'Spółka, KRS, interpretacje podatkowe, reklamacje RODO.',
    description: 'Sprawy gospodarcze i podatkowe dla przedsiębiorców.',
    guideDomain: 'gospodarcze',
    templateCategories: ['Gospodarcze', 'Podatki', 'RODO'],
    actSlugs: ['ksh', 'ordynacja-podatkowa', 'uodo', 'prawo-przedsiebiorcow'],
    risk: 'elevated'
  }
];

export function getCollection(id: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.id === id);
}
