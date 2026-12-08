import { useEffect, useState } from 'react';
import { getThemePreference, setThemePreference, type ThemePreference } from '../lib/theme';

const OPTIONS: { value: ThemePreference; label: string }[] = [
  { value: 'light', label: 'Jasny' },
  { value: 'dark', label: 'Ciemny' },
  { value: 'system', label: 'Systemowy' }
];

export default function ThemeSwitch() {
  const [preference, setPreference] = useState<ThemePreference>(() => getThemePreference());

  useEffect(() => {
    function sync() {
      setPreference(getThemePreference());
    }
    window.addEventListener('epapug-theme-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('epapug-theme-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  function choose(value: ThemePreference) {
    setThemePreference(value);
    setPreference(value);
  }

  return (
    <fieldset className="theme-switch">
      <legend>Motyw</legend>
      <div className="theme-options">
        {OPTIONS.map((option) => (
          <label className="theme-option" key={option.value}>
            <input
              type="radio"
              name="epapug-theme"
              value={option.value}
              checked={preference === option.value}
              onChange={() => choose(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      <p className="theme-hint">Systemowy podąża za ustawieniem urządzenia. Wybór zapisujemy tylko w tej przeglądarce.</p>
    </fieldset>
  );
}
