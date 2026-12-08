import {
  EpapugError,
  type AudioSegment,
  type BillingDirective,
  type CallState,
  type CallStateResponse,
  type ContentSource,
  type DtmfKey,
  type Price,
  type VersusPort,
} from '@contracts';

export interface MachineConfig {
  stateDate: string; // stan prawny korpusu, podawany w powitaniu
  priceForPaidSegment: () => Price;
  /** Ścieżka mowy wyłączona domyślnie. DTMF działa zawsze. */
  versusEnabled?: boolean;
}

interface Ctx {
  callId: string;
  state: CallState;
  buffer: string;
  pendingActSlug?: string;
  pendingActShort?: string;
  pendingArticle?: string;
  currentSegment?: AudioSegment;
  paidCommitted: boolean;
  lastPlan: AudioSegment[];
  versusAnswer?: string;
  approvedFullSegment?: AudioSegment;
}

const DIGITS = new Set(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']);

function seg(kind: AudioSegment['kind'], text: string, free = true): AudioSegment {
  return { kind, text, free };
}

/**
 * Deterministyczna maszyna IVR/DTMF. Brak LLM. Czysta funkcja stanu:
 * ten sam stan + ta sama cyfra = ten sam wynik. Treść tylko z ContentSource.
 */
export class IvrMachine {
  private ctx: Ctx;

  constructor(
    callId: string,
    private readonly content: ContentSource,
    private readonly cfg: MachineConfig,
  ) {
    this.ctx = { callId, state: 'greeting', buffer: '', paidCommitted: false, lastPlan: [] };
  }

  get state(): CallState {
    return this.ctx.state;
  }
  get paidCommitted(): boolean {
    return this.ctx.paidCommitted;
  }

  /** Pierwszy plan audio: disclaimer, monitoring, darmowa część, zachęta. */
  start(): CallStateResponse {
    const segments: AudioSegment[] = [
      seg('disclaimer', 'ePapug. To jest informacja o prawie, nie porada prawna.'),
      seg('monitoring_notice', 'Połączenie może być monitorowane i nagrywane przez zakład. Nie zapewniamy poufności.'),
      seg('price_notice', `Stan prawny na dzień ${this.cfg.stateDate}. Streszczenie i informacje o pomocy prawnej są bezpłatne. Za pełne treści płatne usłyszysz cenę zanim cokolwiek zapłacisz.`),
      seg('prompt', 'Naciśnij 1, aby kontynuować. Naciśnij 0, aby zakończyć.'),
    ];
    return this.respond('greeting', segments, { action: 'none' });
  }

  /** Jedno zdarzenie DTMF. */
  input(key: DtmfKey, buffer?: string): CallStateResponse {
    // Nawigacja globalna
    if (key === '*') return this.cancel();
    if (key === '0' && this.ctx.state !== 'pick_act' && this.ctx.state !== 'pick_article') {
      return this.repeat();
    }
    switch (this.ctx.state) {
      case 'greeting':
        return key === '1' ? this.toMenu() : key === '0' ? this.cancel() : this.repeat();
      case 'menu':
        return this.fromMenu(key);
      case 'speech_intro':
        return key === '9' ? this.toMenu() : this.repeat();
      case 'pick_act':
        return this.pickAct(key, buffer);
      case 'pick_article':
        return this.pickArticle(key, buffer);
      case 'offer_price':
        return key === '#' ? this.commitPaid() : key === '9' ? this.toMenu() : this.repeat();
      case 'playing':
        return this.fromPlaying(key);
      case 'help_legal':
      case 'report':
        return key === '9' ? this.toMenu() : this.repeat();
      default:
        return this.repeat();
    }
  }

  private toMenu(): CallStateResponse {
    this.ctx.buffer = '';
    const voice = this.cfg.versusEnabled
      ? ' 5, aby powiedzieć, czego dotyczy sprawa.'
      : '';
    const segments = [
      seg('prompt', `Menu. Naciśnij 1, aby znaleźć artykuł. 2, aby przejść problem i procedurę. 3, aby poprosić o kontakt z pomocą prawną. 4, aby zgłosić problem.${voice} 0 powtarza, gwiazdka anuluje.`),
    ];
    return this.respond('menu', segments, { action: 'none' });
  }

  private fromMenu(key: DtmfKey): CallStateResponse {
    switch (key) {
      case '1':
        this.ctx.buffer = '';
        return this.respond('pick_act', [seg('prompt', 'Podaj kod aktu, na przykład 10 Konstytucja, 40 Kodeks karny, 60 Kodeks karny wykonawczy. Zatwierdź krzyżykiem.')], { action: 'none' });
      case '2':
        return this.respond('menu', [seg('prompt', 'Ścieżka problem i procedura jest w przygotowaniu w tej wersji. Naciśnij 1, aby znaleźć artykuł.')], { action: 'none' });
      case '3':
        return this.respond('help_legal', [
          seg('prompt', 'Kontakt z pomocą prawną. To nie tworzy relacji z obrońcą i nie jest poufne. Aby wyrazić zgodę na przekazanie prośby do organizacji pomocy prawnej, naciśnij 1. 9 wraca.'),
        ], { action: 'none' });
      case '4':
        return this.respond('report', [seg('prompt', 'Zgłoszenie problemu. 1 brak artykułu, 2 błędne audio, 3 rozliczenie, 4 dostępność. 9 wraca.')], { action: 'none' });
      case '5':
        return this.startSpeech();
      default:
        return this.repeat();
    }
  }

  /** Wejście w ścieżkę mowy; domyślnie wyłączone. DTMF zawsze działa. */
  startSpeech(): CallStateResponse {
    if (!this.cfg.versusEnabled) {
      return this.speechFallback('as_path_disabled');
    }
    this.ctx.versusAnswer = undefined;
    this.ctx.approvedFullSegment = undefined;
    return this.respond('speech_intro', [
      seg('prompt', 'Powiedz, czego dotyczy sprawa. Przygotuję krótką odpowiedź z cytatem. Naciśnij 9, aby wrócić do menu.'),
    ], { action: 'none' });
  }

  /**
   * Wynik rozumienia mowy. Kontrakt Versus: `outcome: 'ok' | 'refused'`,
   * cytat to `quote`. Treść i cytat i tak sprawdzamy w ContentSource.
   */
  async handleSpeech(transcript: string, versus: VersusPort): Promise<CallStateResponse> {
    if (!this.cfg.versusEnabled) return this.speechFallback('as_path_disabled');
    if (this.ctx.state !== 'speech_intro') return this.repeat();
    let result;
    try {
      result = await versus.resolve({
        callId: this.ctx.callId,
        transcript,
        language: 'pl',
        audioFormat: 'wav',
      });
    } catch (error) {
      // Jawny timeout transportu ma własny powód; inna awaria to answer_unavailable.
      const timedOut = error instanceof Error && error.name === 'AbortError';
      return this.speechFallback(timedOut ? 'timeout' : 'answer_unavailable');
    }
    if (result.outcome !== 'ok') return this.speechFallback(result.reason, result.stateDate);
    const answer = result.answer.trim();
    if (
      !answer ||
      answer.length > 1500 ||
      !result.citations.length ||
      !/^Stan prawny:\s*\d{4}-\d{2}-\d{2}\./.test(answer) ||
      !/nie porada/i.test(answer) ||
      /(powinieneś|radzę|wygrasz|masz szans|gwarantuj|strategi|skuteczno)/i.test(answer)
    ) {
      return this.speechFallback('invalid_answer');
    }
    const markers = [...answer.matchAll(/\[(\d+)\]/g)].map((match) => Number(match[1]));
    if (markers.some((n) => n < 1 || n > result.citations.length)) {
      return this.speechFallback('invalid_citation');
    }
    for (const citation of result.citations) {
      const articleText = this.content.getArticleText(citation.actSlug, citation.article);
      const articleStateDate = this.content.getArticleStateDate(citation.actSlug, citation.article);
      if (
        !articleText ||
        !citation.stateDate ||
        citation.stateDate !== articleStateDate ||
        citation.stateDate !== result.stateDate ||
        !this.normalize(articleText).includes(this.normalize(citation.quote))
      ) {
        return this.speechFallback('invalid_citation');
      }
    }
    const first = result.citations[0];
    this.ctx.versusAnswer = answer;
    this.ctx.approvedFullSegment = result.citations
      .map((c) => this.content.getSegment(c.actSlug, c.article))
      .find((s) => s?.reviewStatus === 'przejrzany') ?? undefined;
    this.ctx.currentSegment = {
      kind: 'legal_summary',
      free: false,
      // Markery [n] są dla czytającego; na głos ich nie czytamy.
      text: answer.replace(/\s*\[\d+\]/g, ''),
      actSlug: first.actSlug,
      article: first.article,
      stateDate: first.stateDate,
    };
    const price = this.cfg.priceForPaidSegment();
    return this.respond('offer_price', [this.priceSegment(price)], { action: 'announce_price', price });
  }

  private normalize(value: string): string {
    return String(value ?? '').replace(/\s+/g, ' ').trim().toLowerCase();
  }

  /** Brak odpowiedzi/timeout/injection/niezgodny cytat: komunikat i powrót do DTMF, bez opłaty. */
  speechFallback(_reason: string, stateDate?: string): CallStateResponse {
    this.ctx.versusAnswer = undefined;
    this.ctx.approvedFullSegment = undefined;
    const legalState = stateDate ? `Stan prawny: ${stateDate}. ` : '';
    return this.respond('menu', [
      seg('prompt', `${legalState}Nie mogę bezpiecznie odtworzyć odpowiedzi. Przechodzę do menu DTMF; możesz wybrać artykuł ręcznie. Nie naliczono opłaty za tę próbę.`),
    ], { action: 'cancel_no_charge' });
  }

  private pickAct(key: DtmfKey, buffer?: string): CallStateResponse {
    if (DIGITS.has(key)) {
      this.ctx.buffer += key;
      return this.respond('pick_act', [seg('prompt', `Masz ${this.ctx.buffer}. Dodaj cyfry lub zatwierdź krzyżykiem.`)], { action: 'none' });
    }
    if (key === '0') {
      this.ctx.buffer = '';
      return this.respond('pick_act', [seg('prompt', 'Wyczyszczono. Podaj kod aktu i zatwierdź krzyżykiem.')], { action: 'none' });
    }
    if (key === '#') {
      const code = buffer ?? this.ctx.buffer;
      const act = this.content.resolveAct(code);
      if (!act) {
        this.ctx.buffer = '';
        return this.respond('pick_act', [seg('error', 'Nie znam tego kodu aktu. Spróbuj ponownie i zatwierdź krzyżykiem.')], { action: 'none' });
      }
      this.ctx.pendingActSlug = act.actSlug;
      this.ctx.pendingActShort = act.actShort;
      this.ctx.buffer = '';
      return this.respond('pick_article', [seg('prompt', `${act.actShort}. Podaj numer artykułu z klawiatury i zatwierdź krzyżykiem.`)], { action: 'none' });
    }
    return this.repeat();
  }

  private pickArticle(key: DtmfKey, buffer?: string): CallStateResponse {
    if (DIGITS.has(key)) {
      this.ctx.buffer += key;
      return this.respond('pick_article', [seg('prompt', `Masz ${this.ctx.buffer}. Dodaj cyfry lub zatwierdź krzyżykiem.`)], { action: 'none' });
    }
    if (key === '0') {
      this.ctx.buffer = '';
      return this.respond('pick_article', [seg('prompt', 'Wyczyszczono. Podaj numer artykułu i zatwierdź krzyżykiem.')], { action: 'none' });
    }
    if (key === '#') {
      const article = (buffer ?? this.ctx.buffer).trim();
      if (!/^\d+[a-z]*$/.test(article)) {
        this.ctx.buffer = '';
        return this.respond('pick_article', [seg('error', 'To nie jest poprawny numer artykułu.')], { action: 'none' });
      }
      const segment = this.content.getSegment(this.ctx.pendingActSlug!, article);
      if (!segment) {
        this.ctx.buffer = '';
        return this.respond('pick_article', [seg('error', 'Nie mam tego artykułu w tej wersji. Spróbuj innego numeru.')], { action: 'none' });
      }
      // Bramka jakości: tylko 'przejrzany' może zostać odtworzony.
      if (segment.reviewStatus !== 'przejrzany') {
        this.ctx.buffer = '';
        return this.respond('pick_article', [seg('error', 'Ta treść nie przeszła jeszcze przeglądu i nie może być odczytana. Spróbuj innego artykułu.')], { action: 'none' });
      }
      this.ctx.pendingArticle = article;
      this.ctx.currentSegment = segment;
      this.ctx.buffer = '';
      if (segment.free) {
        return this.play(segment, { action: 'none' }, false);
      }
      // Płatne: ogłoś cenę PRZED naliczeniem; czekaj na # lub anulowanie.
      const price = this.cfg.priceForPaidSegment();
      return this.respond('offer_price', [this.priceSegment(price)], { action: 'announce_price', price });
    }
    return this.repeat();
  }

  private priceSegment(price: Price): AudioSegment {
    const zl = (price.totalGrossMinor / 100).toFixed(2);
    return seg('price_notice', `Pełna treść tego artykułu kosztuje ${zl} złotych brutto. Naciśnij krzyżyk, aby potwierdzić, lub gwiazdkę, aby zrezygnować bez opłaty.`);
  }

  private commitPaid(): CallStateResponse {
    const segment = this.ctx.currentSegment!;
    const price = this.cfg.priceForPaidSegment();
    this.ctx.paidCommitted = true;
    return this.play(segment, { action: 'commit_paid_content', price }, true);
  }

  private play(segment: AudioSegment, billing: BillingDirective, paid: boolean): CallStateResponse {
    const segments: AudioSegment[] = [];
    segments.push({ ...segment, kind: 'legal_summary' });
    segments.push(seg('prompt', 'Naciśnij 4, aby powtórzyć. 1 pełny tekst. 9 menu. Gwiazdka kończy.'));
    this.ctx.currentSegment = segment;
    return this.respond('playing', segments, billing, paid ? segment : undefined);
  }

  private fromPlaying(key: DtmfKey): CallStateResponse {
    const segment = this.ctx.currentSegment!;
    switch (key) {
      case '4':
        return this.respond('playing', [{ ...segment, kind: 'legal_summary' }, seg('prompt', 'Naciśnij 9, aby wrócić do menu.')], { action: 'none' });
      case '1': {
        const full = this.ctx.approvedFullSegment ?? (segment.reviewStatus === 'przejrzany' ? segment : null);
        if (!full) {
          return this.respond('playing', [
            seg('error', 'Brak zatwierdzonego pełnego tekstu dla tej odpowiedzi. 9 wraca do menu.'),
          ], { action: 'none' });
        }
        return this.respond('playing', [
          { ...full, kind: 'legal_fulltext' },
          seg('prompt', 'To był pełny dostępny tekst zatwierdzonego segmentu. 9 menu.'),
        ], { action: 'none' });
      }
      case '9':
        return this.toMenu();
      default:
        return this.repeat();
    }
  }

  private cancel(): CallStateResponse {
    const billing: BillingDirective = this.ctx.paidCommitted ? { action: 'none' } : { action: 'cancel_no_charge' };
    return this.respond('ended', [seg('cancel_notice', 'Zakończono. Jeśli nie potwierdzono płatnej treści, nie naliczono opłaty.')], billing);
  }

  private repeat(): CallStateResponse {
    const segments = this.ctx.lastPlan.length ? this.ctx.lastPlan : [seg('prompt', 'Powtarzam.')];
    return { callId: this.ctx.callId, state: this.ctx.state, audioPlan: { segments }, billing: { action: 'none' } };
  }

  private respond(state: CallState, segments: AudioSegment[], billing: BillingDirective, _played?: AudioSegment): CallStateResponse {
    // Niezmiennik: żaden odtwarzany segment nie może być 'nieprzejrzany'.
    for (const s of segments) {
      if (s.reviewStatus === 'nieprzejrzany') {
        throw new EpapugError('CONTENT_NOT_REVIEWED', 'Próba odtworzenia segmentu nieprzejrzanego.');
      }
    }
    this.ctx.state = state;
    this.ctx.lastPlan = segments;
    return { callId: this.ctx.callId, state, audioPlan: { segments }, billing };
  }
}
