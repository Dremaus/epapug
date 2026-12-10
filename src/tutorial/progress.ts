import { TUTORIAL_STEPS } from './steps';

export const TUTORIAL_KEY = 'epapug.tutorial.v1';

export interface TutorialState {
  done: string[];
  dismissed: boolean;
}

const listeners = new Set<() => void>();
const STEP_IDS = new Set(TUTORIAL_STEPS.map((step) => step.id));

function emptyState(): TutorialState {
  return { done: [], dismissed: false };
}

function isStepId(value: unknown): value is string {
  return typeof value === 'string' && STEP_IDS.has(value);
}

export function readTutorial(): TutorialState {
  try {
    const raw = localStorage.getItem(TUTORIAL_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as { done?: unknown; dismissed?: unknown };
    return {
      done: Array.isArray(parsed.done) ? [...new Set(parsed.done.filter(isStepId))] : [],
      dismissed: parsed.dismissed === true,
    };
  } catch {
    return emptyState();
  }
}

function writeTutorial(state: TutorialState): void {
  try {
    localStorage.setItem(
      TUTORIAL_KEY,
      JSON.stringify({ done: [...new Set(state.done)], dismissed: state.dismissed })
    );
  } catch {
    // Pamięć może być zablokowana (tryb prywatny); panel działa do końca sesji.
  }
  listeners.forEach((listener) => listener());
}

export function subscribeTutorial(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function completeTutorialStep(id: string): void {
  if (!isStepId(id)) return;
  const state = readTutorial();
  if (state.done.includes(id)) return;
  writeTutorial({ ...state, done: [...state.done, id] });
}

export function resetTutorialProgress(): void {
  writeTutorial(emptyState());
}

export function dismissTutorial(): void {
  writeTutorial({ ...readTutorial(), dismissed: true });
}

export function reopenTutorial(): void {
  writeTutorial({ ...readTutorial(), dismissed: false });
}
