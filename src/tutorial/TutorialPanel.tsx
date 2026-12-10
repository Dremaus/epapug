import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  dismissTutorial,
  readTutorial,
  resetTutorialProgress,
  subscribeTutorial,
  type TutorialState,
} from './progress';
import { TUTORIAL_STEPS, type TutorialStep } from './steps';

function waitForAnchor(anchor: string): Promise<HTMLElement | null> {
  const deadline = performance.now() + 3000;
  return new Promise((resolve) => {
    const check = () => {
      const element = document.querySelector<HTMLElement>(`[data-tour="${anchor}"]`);
      if (element) {
        resolve(element);
        return;
      }
      if (performance.now() > deadline) {
        resolve(null);
        return;
      }
      window.setTimeout(check, 50);
    };
    check();
  });
}

export default function TutorialPanel({ onHide }: { onHide: () => void }) {
  const navigate = useNavigate();
  const [state, setState] = useState<TutorialState>(() => readTutorial());
  const [announcement, setAnnouncement] = useState('');
  const [missing, setMissing] = useState('');
  const [highlight, setHighlight] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const previousDone = useRef(state.done);

  useEffect(() => subscribeTutorial(() => setState(readTutorial())), []);

  useEffect(() => {
    const added = state.done.filter((id) => !previousDone.current.includes(id));
    previousDone.current = state.done;
    if (!added.length) return;
    const step = TUTORIAL_STEPS.find((candidate) => candidate.id === added[added.length - 1]);
    if (step) {
      setAnnouncement(`Zrobione: ${step.title}. ${state.done.length} z ${TUTORIAL_STEPS.length}.`);
      setHighlight(null);
    }
  }, [state.done]);

  useEffect(() => {
    if (!highlight) return;
    const element = document.querySelector<HTMLElement>(`[data-tour="${highlight}"]`);
    element?.classList.add('tutorial-highlight');
    return () => element?.classList.remove('tutorial-highlight');
  }, [highlight]);

  useEffect(() => {
    if (!highlight) return;
    const timer = window.setTimeout(() => setHighlight(null), 8000);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      setHighlight(null);
      setAnnouncement('Podświetlenie zamknięte.');
      trigger.current?.focus();
    };
    const onPointer = () => setHighlight(null);
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onPointer);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onPointer);
    };
  }, [highlight]);

  async function showStep(step: TutorialStep, button: HTMLButtonElement) {
    trigger.current = button;
    setMissing('');
    setAnnouncement('');
    setHighlight(null);
    navigate(step.route);
    const anchor = await waitForAnchor(step.anchor);
    if (!anchor) {
      setMissing(`Nie znaleziono elementu dla kroku „${step.title}”. Otwórz ekran i spróbuj ponownie.`);
      return;
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    anchor.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    anchor.focus({ preventScroll: true });
    setHighlight(step.anchor);
    setAnnouncement(`Krok „${step.title}”. Element podświetlony.`);
  }

  const done = new Set(state.done);
  const allDone = state.done.length === TUTORIAL_STEPS.length;
  const currentStep = TUTORIAL_STEPS.find((step) => !done.has(step.id));

  return (
    <section
      className="tutorial-panel"
      id="tutorial-panel"
      aria-labelledby="tutorial-title"
      data-tour-panel=""
      data-expanded={expanded ? 'true' : 'false'}
    >
      <div className="tutorial-head">
        <div>
          <p className="eyebrow">Demo</p>
          <h2 id="tutorial-title">Samouczek</h2>
        </div>
        <button
          type="button"
          className="btn btn-quiet"
          onClick={() => {
            dismissTutorial();
            onHide();
          }}
        >
          Ukryj
        </button>
      </div>
      <p className="tutorial-count">
        {state.done.length} z {TUTORIAL_STEPS.length}
      </p>
      {!allDone ? (
        <button
          type="button"
          className="btn btn-secondary tutorial-show-all"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Pokaż bieżące zadanie' : 'Pokaż wszystkie zadania'}
        </button>
      ) : null}
      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>
      {missing ? (
        <p className="field-error" role="alert">
          {missing}
        </p>
      ) : null}
      <ol className="tutorial-list">
        {TUTORIAL_STEPS.map((step) => {
          const complete = done.has(step.id);
          return (
            <li
              key={step.id}
              className={complete ? 'tutorial-step tutorial-step-done' : 'tutorial-step'}
              data-current={currentStep?.id === step.id ? 'true' : 'false'}
            >
              <p className="tutorial-step-status">{complete ? 'Zrobione:' : 'Do zrobienia:'}</p>
              <h3 className="tutorial-step-title">{step.title}</h3>
              <p className="small muted">{step.why}</p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={(event) => void showStep(step, event.currentTarget)}
              >
                Pokaż mi
              </button>
            </li>
          );
        })}
      </ol>
      {allDone ? (
        <div className="tutorial-complete" role="status">
          <p>Wszystkie zadania zrobione. Postęp zostaje w tej przeglądarce.</p>
          <div className="btn-row">
            <button type="button" className="btn" onClick={onHide}>
              Zamknij samouczek
            </button>
            <button
              type="button"
              className="btn btn-quiet"
              onClick={() => {
                resetTutorialProgress();
                setAnnouncement('Postęp samouczka wyczyszczony.');
              }}
            >
              Zacznij od nowa
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          className="btn btn-quiet tutorial-reset"
          onClick={() => {
            resetTutorialProgress();
            setAnnouncement('Postęp samouczka wyczyszczony.');
          }}
        >
          Zacznij od nowa
        </button>
      )}
    </section>
  );
}
