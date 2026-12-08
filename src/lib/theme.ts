export type ThemePreference = 'light' | 'dark' | 'system';

export const THEME_STORAGE_KEY = 'epapug-theme';

interface ThemeApi {
  key: string;
  get(): ThemePreference;
  resolved(): 'light' | 'dark';
  set(preference: ThemePreference): void;
}

declare global {
  interface Window {
    epapugTheme?: ThemeApi;
  }
}

export function getThemePreference(): ThemePreference {
  const stored = window.epapugTheme?.get() ?? document.documentElement.getAttribute('data-theme-preference');
  return stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
}

export function setThemePreference(preference: ThemePreference): void {
  window.epapugTheme?.set(preference);
}
