import type { VersusPort, VersusRequest, VersusResponse } from '@contracts';

export type VersusBehavior =
  | 'answer'
  | 'free'
  | 'refusal'
  | 'timeout'
  | 'injection'
  | 'invalid-citation'
  | 'mismatch'
  | 'wrong-date'
  | 'banned';

const CITATION_KKW_8 = {
  actSlug: 'kkw',
  article: '8',
  stateDate: '2026-09-02',
  quotedFragment: 'w postępowaniu wykonawczym skazany może korzystać z pomocy obrońcy',
};

const CITATION_KONSTYTUCJA_42 = {
  actSlug: 'konstytucja',
  article: '42',
  stateDate: '1997-10-17',
  quotedFragment: 'każdy, przeciw komu prowadzone jest postępowanie karne, ma prawo do obrony',
};

/** Mock Versus: zero audio/transcript storage; deterministyczna odpowiedź. */
export function versusMock(behavior: VersusBehavior): VersusPort {
  return {
    name: `mock-versus-${behavior}`,
    async resolve(input: VersusRequest): Promise<VersusResponse> {
      void input;
      if (behavior === 'timeout') return { decision: 'timeout' };
      if (behavior === 'refusal') return { decision: 'refusal', refusalReason: 'no_match' };
      if (behavior === 'injection') return { decision: 'refusal', refusalReason: 'prompt_injection' };
      if (behavior === 'invalid-citation') {
        return {
          decision: 'answer',
          answerText: 'Przepis dotyczy pomocy prawnej.',
          citations: [{ actSlug: 'nie-istnieje', article: '999', stateDate: '2026-09-02', quotedFragment: 'treść' }],
        };
      }
      if (behavior === 'mismatch') {
        return {
          decision: 'answer',
          answerText: 'Przepis dotyczy pomocy prawnej.',
          citations: [{ ...CITATION_KKW_8, quotedFragment: 'fragment, którego nie ma w artykule' }],
        };
      }
      if (behavior === 'wrong-date') {
        return {
          decision: 'answer',
          answerText: 'Przepis dotyczy pomocy prawnej.',
          citations: [{ ...CITATION_KKW_8, stateDate: '2020-01-01' }],
        };
      }
      if (behavior === 'banned') {
        return {
          decision: 'answer',
          answerText: 'Powinieneś tak zrobić, na pewno wygrasz.',
          citations: [CITATION_KKW_8],
        };
      }
      if (behavior === 'free') {
        return {
          decision: 'answer',
          answerText: 'Przepis dotyczy prawa do obrony w postępowaniu karnym.',
          citations: [CITATION_KONSTYTUCJA_42],
        };
      }
      return {
        decision: 'answer',
        answerText: 'Przepis dotyczy prawa skazanego do korzystania z pomocy obrońcy w postępowaniu wykonawczym.',
        citations: [CITATION_KKW_8],
      };
    },
    async health() {
      return { status: 'ok' as const };
    },
  };
}
