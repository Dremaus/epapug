import type { VersusPort, VersusRequest, VersusResponse } from '@contracts';

export type VersusBehavior = 'candidate' | 'free' | 'refusal' | 'timeout' | 'injection' | 'unapproved';

/** Mock Versus: zero audio/transcript storage; tylko deterministyczna odpowiedź. */
export function versusMock(behavior: VersusBehavior): VersusPort {
  return {
    name: `mock-versus-${behavior}`,
    async resolve(input: VersusRequest): Promise<VersusResponse> {
      void input;
      if (behavior === 'timeout') return { decision: 'timeout', candidates: [] };
      if (behavior === 'refusal') return { decision: 'refusal', candidates: [], refusalReason: 'no_match' };
      if (behavior === 'injection') return { decision: 'refusal', candidates: [], refusalReason: 'prompt_injection' };
      if (behavior === 'free') {
        return { decision: 'candidates', candidates: [{ actSlug: 'konstytucja', article: '42', segmentId: 'konstytucja:42', score: 0.93 }] };
      }
      if (behavior === 'unapproved') {
        return { decision: 'candidates', candidates: [{ actSlug: 'kkw', article: '105', segmentId: 'kkw:105', score: 0.9 }] };
      }
      return { decision: 'candidates', candidates: [{ actSlug: 'kkw', article: '8', segmentId: 'kkw:8', score: 0.91 }] };
    },
    async health() {
      return { status: 'ok' as const };
    },
  };
}
