import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import {
  ERROR_CODES,
  CHARGE_TYPES,
  LEDGER_ACCOUNTS,
  CALL_STATES,
  SEGMENT_KINDS,
  RECONCILE_CLASSES,
  REFUND_REASONS,
  BILLING_ACTIONS,
  VERSUS_BOOTH_PATH,
  VERSUS_WEB_PATH,
  VERSUS_OUTCOMES,
  VERSUS_REFUSAL_REASONS,
  VERSUS_AUDIO_FORMATS,
  VERSUS_AUTH_MODES,
  type VersusBoothRequest,
} from '@contracts';
import { contractSha256, parseContract, validateSchema, component } from './contract-schema';
import { versusMock } from './versus-mock';

const yaml = readFileSync(path.resolve(process.cwd(), 'openapi/ivr.yaml'), 'utf8');
const boothRaw = readFileSync(path.resolve(process.cwd(), 'openapi/versus-booth.yaml'), 'utf8');
const webRaw = readFileSync(path.resolve(process.cwd(), 'openapi/versus-web.yaml'), 'utf8');

/** Sumy dosłownej treści z Dremaus/Versus@7a3abe6 (bez nagłówka źródła). */
const BOOTH_SHA256 = '78d212aed1c8e5d0238c4c67ad1ace2238003021758b326e6d0b1d3c9c98fd72';
const WEB_SHA256 = '5605533929038d8dc041856348d76244f85f82e9dce642ae25b11c425c4b65f2';

/** Contract-first: enumy w packages/provider-contracts NIE mogą dryfować od openapi/ivr.yaml. */
describe('Brak dryfu kontraktu: enumy TS ⊆ openapi/ivr.yaml', () => {
  const groups: Record<string, readonly string[]> = {
    ERROR_CODES,
    CHARGE_TYPES,
    LEDGER_ACCOUNTS,
    CALL_STATES,
    SEGMENT_KINDS,
    RECONCILE_CLASSES,
    REFUND_REASONS,
    BILLING_ACTIONS,
  };
  for (const [name, values] of Object.entries(groups)) {
    it(`${name}: każda wartość występuje w kontrakcie`, () => {
      const missing = values.filter((v) => !yaml.includes(v));
      expect(missing).toEqual([]);
    });
  }

  it('enumy Versus występują w kontraktach Versus', () => {
    for (const value of [...VERSUS_OUTCOMES, ...VERSUS_REFUSAL_REASONS, ...VERSUS_AUDIO_FORMATS]) {
      expect(boothRaw).toContain(value);
    }
    for (const value of VERSUS_AUTH_MODES) expect(boothRaw.toLowerCase()).toContain(value);
    for (const field of ['callId', 'transcript', 'audioBase64', 'audioFormat', 'language', 'answer', 'citations', 'quote', 'candidates']) {
      expect(boothRaw).toContain(field);
    }
    for (const field of ['question', 'stream', 'fragment']) expect(webRaw).toContain(field);
  });

  it('kontrakty Versus są dosłowną kopią wersji ze źródła (SHA-256)', () => {
    expect(contractSha256(boothRaw)).toBe(BOOTH_SHA256);
    expect(contractSha256(webRaw)).toBe(WEB_SHA256);
  });

  it('ścieżki klientów są 1:1 z kontraktami Versus', () => {
    const booth = parseContract<{ paths: Record<string, unknown> }>(boothRaw);
    const web = parseContract<{ paths: Record<string, unknown> }>(webRaw);
    expect(Object.keys(booth.paths)).toContain(VERSUS_BOOTH_PATH);
    expect(Object.keys(web.paths)).toContain(VERSUS_WEB_PATH);
  });

  it('health przyjmuje odpowiedź z polem corpus i bez niego', () => {
    const booth = parseContract(boothRaw) as {
      paths: Record<string, { get: { responses: Record<string, { content: Record<string, { schema: Record<string, unknown> }> }> } }>;
    };
    const schema = booth.paths['/v1/booth/health'].get.responses['200'].content['application/json'].schema;
    expect(validateSchema(booth, schema, { status: 'ok', service: 'booth' })).toEqual([]);
    expect(validateSchema(booth, schema, { status: 'ok', service: 'booth', corpus: 'ready' })).toEqual([]);
    expect(validateSchema(booth, schema, { status: 'ok', service: 'booth', corpus: 'loading' })).toEqual([]);
    expect(validateSchema(booth, schema, { status: 'ok', service: 'booth', corpus: 'bogus' })).not.toEqual([]);
  });

  it('żądania i odpowiedzi mocka przechodzą walidację schematów Versus', async () => {
    const booth = parseContract(boothRaw);
    const web = parseContract(webRaw);
    const mock = versusMock('answer');

    const request: VersusBoothRequest = { callId: 'call-versus-1', transcript: 'chcę informacji o karze', language: 'pl', audioFormat: 'wav' };
    expect(validateSchema(booth, component(booth, 'LookupRequest'), request)).toEqual([]);

    const answer = await mock.resolve(request);
    expect(validateSchema(booth, component(booth, 'AnswerResponse'), answer)).toEqual([]);

    const refusal = await versusMock('refusal').resolve(request);
    expect(validateSchema(booth, component(booth, 'RefusalResponse'), refusal)).toEqual([]);

    const webRequest = { question: 'Chcę informacji o karze', stream: false };
    expect(validateSchema(web, component(web, 'AskRequest'), webRequest)).toEqual([]);

    const webAnswer = {
      outcome: 'ok',
      stateDate: '2025-11-03',
      answer:
        'Stan prawny: 2025-11-03. To informacja prawna, nie porada. Kodeks normuje postępowanie [1].',
      citations: [
        {
          actSlug: 'kpa',
          article: '1',
          stateDate: '2025-11-03',
          fragment: 'Kodeks postępowania administracyjnego normuje',
        },
      ],
      candidates: [],
    };
    expect(validateSchema(web, component(web, 'AnswerResponse'), webAnswer)).toEqual([]);
    expect(
      validateSchema(web, component(web, 'RefusalResponse'), {
        outcome: 'refused',
        stateDate: '2025-11-03',
        reason: 'timeout',
        message: 'Brak źródła.',
        candidates: [{ actSlug: 'kpa', article: '1', segmentId: 'kpa:1', label: 'art. 1 Kodeks postępowania administracyjnego' }],
      })
    ).toEqual([]);
  });

  it('walidator odrzuca pola spoza kontraktu (kontrola, że test nie jest pusty)', async () => {
    const booth = parseContract(boothRaw);
    const broken = { ...(await versusMock('answer').resolve({ callId: 'c1', transcript: 'x' })), decision: 'answer' };
    const errors = validateSchema(booth, component(booth, 'AnswerResponse'), broken);
    expect(errors.some((e) => e.includes('decision'))).toBe(true);
  });

  // Strukturalny dowód: pola realnie produkowane przez services muszą być w kontrakcie.
  it('ReconcileReport.lines i schemat ReconcileLine są w kontrakcie', () => {
    expect(yaml).toContain('ReconcileLine');
    expect(yaml).toMatch(/ReconcileReport[\s\S]*lines:/);
    for (const f of ['operatorCallId', 'klass', 'cdrChargedMinor', 'ledgerGrossMinor', 'refundSuggestedMinor']) {
      expect(yaml).toContain(f);
    }
  });
});
