export interface TutorialStep {
  /** Stały identyfikator; nie zmieniać po wdrożeniu. */
  id: string;
  /** Tryb rozkazujący, max 40 znaków. */
  title: string;
  /** Jedno zdanie: co to daje osobie, max 120 znaków. */
  why: string;
  /** Wartość atrybutu data-tour na prawdziwym elemencie. */
  anchor: string;
  /** Trasa, na której znajduje się kotwica. */
  route: string;
  /** Zdarzenie aplikacji, które kończy krok. */
  doneWhen: string;
}

/**
 * Jedno źródło kroków samouczka ePapug (etap przygotowania, bez panelu UI).
 * Panel i podświetlenie powstaną po przeglądzie pilotów.
 */
export const TUTORIAL_STEPS: TutorialStep[] = [
  {
    id: 'search-415',
    title: 'Wyszukaj artykuł 415',
    why: 'Zobaczysz treść przepisu i jego źródło bez zgadywania.',
    anchor: 'search-form',
    route: '/szukaj?q=art.%20415%20kc',
    doneWhen: 'search_submitted',
  },
  {
    id: 'open-source',
    title: 'Otwórz źródło przepisu',
    why: 'Sprawdzisz, skąd pochodzi tekst i na kiedy był aktualny.',
    anchor: 'act-source',
    route: '/akty/kc#art-415',
    doneWhen: 'source_opened',
  },
  {
    id: 'open-guide',
    title: 'Otwórz przewodnik',
    why: 'Zobaczysz kolejne kroki procedury zamiast szukać ich samodzielnie.',
    anchor: 'guide-steps',
    route: '/procedury/sprzeciw-mandat',
    doneWhen: 'guide_opened',
  },
  {
    id: 'count-deadline',
    title: 'Policz termin',
    why: 'Sprawdzisz możliwą datę bez liczenia w pamięci.',
    anchor: 'deadline-form',
    route: '/terminy',
    doneWhen: 'deadline_calculated',
  },
  {
    id: 'prepare-template',
    title: 'Przygotuj wzór do eksportu',
    why: 'Zobaczysz, jak powstaje pismo z podstawą i polami.',
    anchor: 'template-export',
    route: '/wzory/praca-wypowiedzenie-pracownika',
    doneWhen: 'template_export_ready',
  },
];
