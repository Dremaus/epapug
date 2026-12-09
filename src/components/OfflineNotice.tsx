import { useEffect, useState } from 'react';

export default function OfflineNotice() {
  const [online, setOnline] = useState(() => navigator.onLine !== false);

  useEffect(() => {
    const up = () => setOnline(true);
    const down = () => setOnline(false);
    window.addEventListener('online', up);
    window.addEventListener('offline', down);
    return () => {
      window.removeEventListener('online', up);
      window.removeEventListener('offline', down);
    };
  }, []);

  if (online) return null;

  return (
    <div className="banner banner-warn no-print" role="status" aria-live="polite">
      <strong>Brak połączenia z internetem.</strong> Dane już wczytane pozostają dostępne, ale nowe wyszukiwanie i akty mogą
      się nie wczytać. Sprawdź sieć — aplikacja wróci automatycznie, bez utraty wpisanych danych.
    </div>
  );
}
