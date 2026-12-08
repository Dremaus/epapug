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
  type VersusResponse,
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
  versusCandidates: VersusResponse['candidates'];
  versusIndex: number;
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
    this.ctx = { callId, state: 'greeting', buffer: '', paidCommitted: false, lastPlan: [], versusCandidates: [], versusIndex: 0 };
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
    if (key === '0' && this.ctx.state !== 'pick_act' && this.ctx.state !== 'pick_article' && this.ctx.state !== 'speech_question') {
      return this.repeat();
    }
    switch (this.ctx.state) {
      case 'greeting':
        return key === '1' ? this.toMenu() : key === '0' ? this.cancel() : this.repeat();
      case 'menu':
        return this.fromMenu(key);
      case 'speech_intro':
        return key === '9' ? this.toMenu() : this.repeat();
      case 'speech_question':
        return this.fromSpeechQuestion(key);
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
    this.ctx.versusCandidates = [];
    this.ctx.versusIndex = 0;
    return this.respond('speech_intro', [
      seg('prompt', 'Powiedz, czego dotyczy sprawa. Po chwili zadam pytania zamknięte. Naciśnij 9, aby wrócić do menu.'),
    ], { action: 'none' });
  }

  /**
   * Wynik rozumienia mowy. Versus zwraca wyłącznie kandydatów lub odmowę;
   * treść prawną i tak bierzemy z ContentSource i tylko po reviewStatus.
   */
  async handleSpeech(transcript: string, versus: VersusPort): Promise<CallStateResponse> {
    if (!this.cfg.versusEnabled) return this.speechFallback('as_path_disabled');
    if (this.ctx.state !== 'speech_intro') return this.repeat();
    const result = await versus.resolve({
      callId: this.ctx.callId,
      language: 'pl',
      menuState: this.ctx.state,
      transcript,
    });
    if (result.decision !== 'candidates') {
      return this.speechFallback(result.refusalReason ?? result.decision);
    }
    const approved = result.candidates
      .filter((c) => Boolean(c.actSlug && c.article))
      .filter((c) => this.content.getSegment(c.actSlug!, c.article!)?.reviewStatus === 'przejrzany')
      .slice(0, 3);
    if (!approved.length) return this.speechFallback('no_match');
    this.ctx.versusCandidates = approved;
    this.ctx.versusIndex = 0;
    return this.speechQuestion();
  }

  private speechQuestion(): CallStateResponse {
    const c = this.ctx.versusCandidates[this.ctx.versusIndex];
    const label = this.content.getActLabel?.(c.actSlug ?? '') ?? c.actSlug ?? 'przepis';
    const question = c.article
      ? `Czy chodzi o: ${label}, artykuł ${c.article}?`
      : `Czy chodzi o procedurę ${c.procedureId ?? c.segmentId}?`;
    return this.respond('speech_question', [
      seg('prompt', `${question} Naciśnij 1 tak, 2 następny, 9 wstecz.`),
    ], { action: 'none' });
  }

  private fromSpeechQuestion(key: DtmfKey): CallStateResponse {
    const c = this.ctx.versusCandidates[this.ctx.versusIndex];
    if (key === '1') {
      if (!c?.actSlug || !c.article) return this.speechFallback('no_match');
      const segment = this.content.getSegment(c.actSlug, c.article);
      if (!segment || segment.reviewStatus !== 'przejrzany') return this.speechFallback('no_match');
      this.ctx.pendingActSlug = c.actSlug;
      this.ctx.pendingArticle = c.article;
      this.ctx.currentSegment = segment;
      if (segment.free) return this.play(segment, { action: 'none' }, false);
      const price = this.cfg.priceForPaidSegment();
      return this.respond('offer_price', [this.priceSegment(price)], { action: 'announce_price', price });
    }
    if (key === '2') {
      if (this.ctx.versusIndex + 1 >= this.ctx.versusCandidates.length) return this.speechFallback('no_match');
      this.ctx.versusIndex += 1;
      return this.speechQuestion();
    }
    if (key === '9') return this.toMenu();
    if (key === '0') return this.speechQuestion();
    if (key === '*') return this.cancel();
    return this.speechQuestion();
  }

  /** Brak kandydata/timeout/injection: komunikat i bezpieczny powrót do DTMF, bez opłaty. */
  speechFallback(_reason: string): CallStateResponse {
    this.ctx.versusCandidates = [];
    this.ctx.versusIndex = 0;
    return this.respond('menu', [
      seg('prompt', 'Nie rozpoznałem sprawy albo nie mogę bezpiecznie dopasować przepisu. Przechodzę do menu DTMF. Nie naliczono opłaty za tę próbę.'),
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
      case '1':
        return this.respond('playing', [{ ...segment, kind: 'legal_fulltext' }, seg('prompt', 'To był pełny dostępny tekst. 9 menu.')], { action: 'none' });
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
