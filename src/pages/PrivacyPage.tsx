export default function PrivacyPage() {
  return (
    <>
      <p className="eyebrow">Prywatność</p>
      <h1>Prywatność i dane</h1>
      <p className="lede">
        ePapug działa w przeglądarce. Nie wysyłamy pytań, notatek ani zgody na zastrzeżenie do zewnętrznych modeli ani
        analityki. Poniższy dokument jest szkieletem do uzupełnienia przez operatora przed publikacją.
      </p>

      <div className="banner banner-warn">
        <h2>Dokument do uzupełnienia</h2>
        <p>
          Administratorem danych będzie operator wskazany w stopce. Przed publikacją należy uzupełnić nazwę, adres,
          kontakt, podstawy prawne, okresy retencji i tryb realizacji praw. Nie wymyślamy tych danych.
        </p>
      </div>

      <div className="prose">
        <h2>Jakie dane są przetwarzane</h2>
        <ul>
          <li>
            <strong>Zgoda na zastrzeżenie:</strong> wersja tekstu, data akceptacji i hash tekstu — zapis lokalny w
            localStorage.
          </li>
          <li>
            <strong>Dziennik zdarzeń:</strong> lokalne zdarzenia (akceptacja, eksport, zapis sprawy) bez treści pytań i
            bez danych osobowych.
          </li>
          <li>
            <strong>Moje sprawy:</strong> zaszyfrowany blob w localStorage; klucz wyprowadzany z hasła użytkownika.
            Operator nie ma dostępu do hasła ani danych.
          </li>
          <li>
            <strong>Pliki w Moich sprawach:</strong> czytane wyłącznie w przeglądarce (TXT, PDF, DOCX). Nie są wysyłane
            na serwer. W sejfie zapisujemy wyciąg tekstu i analizę, nie oryginalny plik.
          </li>
          <li>
            <strong>Pytania w wyszukiwarce:</strong> przetwarzane w pamięci przeglądarki; nie są zapisywane na serwerze
            przez aplikację.
          </li>
        </ul>

        <h2>Cookies i analityka</h2>
        <p>
          Aplikacja nie używa plików cookie do śledzenia ani analityki stron trzecich. localStorage służy do zapamiętania
          zgody, dziennika i sejfu spraw. Możesz wyczyścić dane witryny w przeglądarce — usunie to zgodę i sejf.
        </p>

        <h2>Szyfrowanie</h2>
        <p>
          Sejf „Moje sprawy” jest szyfrowany algorytmem AES-256-GCM. Klucz jest wyprowadzany z hasła przez PBKDF2-SHA256
          z 250 000 iteracji. Hasła nie można odzyskać. Eksport zawiera zaszyfrowany blob.
        </p>

        <h2>Brak tajemnicy zawodowej</h2>
        <p>
          ePapug nie jest kancelarią i nie zapewnia tajemnicy adwokackiej, radcowskiej, notarialnej ani innej tajemnicy
          zawodowej. Nie wpisuj informacji, których ujawnienie może Ci zaszkodzić. W sprawach wrażliwych skorzystaj z
          bezpiecznego kontaktu z prawnikiem.
        </p>

        <h2>Prawa użytkownika</h2>
        <p>
          Przysługuje Ci prawo dostępu do swoich danych, ich sprostowania, usunięcia i ograniczenia przetwarzania — w
          zakresie wynikającym z RODO. Dane lokalne możesz usunąć w każdej chwili przez „Usuń wszystko” w sekcji Moje sprawy lub
          czyszcząc dane witryny. Skarga przysługuje Prezesowi UODO.
        </p>

        <h2>Kontakt</h2>
        <p>
          Kontakt operatora: <strong>do uzupełnienia przed publikacją</strong>. Nie publikujemy fikcyjnych danych
          kontaktowych.
        </p>
      </div>
    </>
  );
}
