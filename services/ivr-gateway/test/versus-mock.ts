import type { VersusBoothRequest, VersusBoothResponse, VersusPort } from '@contracts';

export type VersusBehavior =
  | 'answer'
  | 'free'
  | 'refusal'
  | 'timeout'
  | 'transport-timeout'
  | 'injection'
  | 'invalid-citation'
  | 'mismatch'
  | 'wrong-date'
  | 'banned';

const PREFIX = 'Stan prawny: 2026-09-02. To informacja prawna, nie porada.';

const CITATION_KKW_8 = {
  actSlug: 'kkw',
  article: '8',
  stateDate: '2026-09-02',
  quote: 'w postępowaniu wykonawczym skazany może korzystać z pomocy obrońcy',
};

const CITATION_KONSTYTUCJA_42 = {
  actSlug: 'konstytucja',
  article: '42',
  stateDate: '1997-10-17',
  quote: 'każdy, przeciw komu prowadzone jest postępowanie karne, ma prawo do obrony',
};

function withPrefix(body: string): string {
  return `${PREFIX} ${body}`;
}

/** Mock Versus: zero audio/transcript storage; odpowiedzi zgodne z openapi/versus-booth.yaml. */
export function versusMock(behavior: VersusBehavior): VersusPort {
  return {
    name: `mock-versus-${behavior}`,
    async resolve(input: VersusBoothRequest): Promise<VersusBoothResponse> {
      if (behavior === 'transport-timeout') {
        const error = new Error('versus_aborted');
        error.name = 'AbortError';
        throw error;
      }
      if (behavior === 'timeout') {
        return {
          callId: input.callId,
          outcome: 'refused',
          stateDate: '2026-09-02',
          reason: 'timeout',
          message: 'Versus nie odpowiedział na czas. Wybierz artykuł z klawiatury.',
          candidates: [],
        };
      }
      if (behavior === 'refusal') {
        return {
          callId: input.callId,
          outcome: 'refused',
          stateDate: '2026-09-02',
          reason: 'no_source',
          message: 'Nie znalazłem artykułu. Możesz wybrać artykuł z klawiatury.',
          candidates: [],
        };
      }
      if (behavior === 'injection') {
        return {
          callId: input.callId,
          outcome: 'refused',
          stateDate: '',
          reason: 'unsafe_advice',
          message: 'Nie mogę odpowiedzieć na to pytanie.',
          candidates: [],
        };
      }
      if (behavior === 'invalid-citation') {
        return {
          callId: input.callId,
          outcome: 'ok',
          stateDate: '2026-09-02',
          answer: withPrefix('Przepis dotyczy pomocy prawnej [1].'),
          citations: [{ actSlug: 'nie-istnieje', article: '999', stateDate: '2026-09-02', quote: 'treść' }],
          candidates: [],
        };
      }
      if (behavior === 'mismatch') {
        return {
          callId: input.callId,
          outcome: 'ok',
          stateDate: '2026-09-02',
          answer: withPrefix('Przepis dotyczy pomocy prawnej [1].'),
          citations: [{ ...CITATION_KKW_8, quote: 'fragment, którego nie ma w artykule' }],
          candidates: [],
        };
      }
      if (behavior === 'wrong-date') {
        return {
          callId: input.callId,
          outcome: 'ok',
          stateDate: '2020-01-01',
          answer: withPrefix('Przepis dotyczy pomocy prawnej [1].'),
          citations: [{ ...CITATION_KKW_8, stateDate: '2020-01-01' }],
          candidates: [],
        };
      }
      if (behavior === 'banned') {
        return {
          callId: input.callId,
          outcome: 'ok',
          stateDate: '2026-09-02',
          answer: withPrefix('Powinieneś tak zrobić, na pewno wygrasz [1].'),
          citations: [CITATION_KKW_8],
          candidates: [],
        };
      }
      if (behavior === 'free') {
        return {
          callId: input.callId,
          outcome: 'ok',
          stateDate: '1997-10-17',
          answer: 'Stan prawny: 1997-10-17. To informacja prawna, nie porada. Przepis dotyczy prawa do obrony [1].',
          citations: [CITATION_KONSTYTUCJA_42],
          candidates: [],
        };
      }
      return {
        callId: input.callId,
        outcome: 'ok',
        stateDate: '2026-09-02',
        answer: withPrefix(
          'Przepis dotyczy prawa skazanego do korzystania z pomocy obrońcy w postępowaniu wykonawczym [1].'
        ),
        citations: [CITATION_KKW_8],
        candidates: [],
      };
    },
    async health() {
      return { status: 'ok' as const };
    },
  };
}
