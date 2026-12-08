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

/** Sumy dosłownej treści z Dremaus/Versus@a1b6771 (bez nagłówka źródła). */
const BOOTH_SHA256 = '3511bff8cd2bc3e54959806d698ae92e23682c38a9fe63d1b73f7a1046f65857';
const WEB_SHA256 = '15dc8230f6c4b700c3859a2d9dd7b0721ad3bc453662d638e8789602ef9d4dd0';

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
        reason: 'no_source',
        message: 'Brak źródła.',
        candidates: [],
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
