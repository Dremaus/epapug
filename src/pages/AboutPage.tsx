import { Link } from 'react-router-dom';
import { DISCLAIMER_VERSION, DISCLAIMER_TEXT } from '../lib/disclaimer';

export default function AboutPage() {
  return (
    <>
      <p className="eyebrow">O aplikacji</p>
      <h1>ePapug — granice i zasady</h1>
      <p className="lede">
        Aplikacja informacyjna i edukacyjna o polskim prawie. Łączy teksty aktów, procedury, terminy i wzory pism z
        jawnym wskazaniem źródła. Nie jest kancelarią i nie świadczy pomocy prawnej.
      </p>

      <div className="banner banner-danger">
        <h2>Zastrzeżenie (wersja {DISCLAIMER_VERSION})</h2>
        <p>{DISCLAIMER_TEXT}</p>
        <p>
          W zagrożeniu życia lub bezpieczeństwa dzwoń pod <a href="tel:112">112</a>.
        </p>
      </div>

      <div className="prose">
        <h2>Co ePapug robi</h2>
        <ul>
          <li>Pobiera teksty aktów z oficjalnego API Sejmu (ISAP) i dzieli je na artykuły.</li>
          <li>Wyszukuje deterministycznie — bez modelu językowego ustalającego przepisy.</li>
          <li>Pokazuje akt, artykuł, źródło, datę stanu prawnego i hash treści.</li>
          <li>Prowadzi przez typowe procedury: organ, termin, opłata, forma, odwołanie, ryzyka.</li>
          <li>Udostępnia wzory pism z polami, podstawą prawną i checklistą; eksportuje plik, nie składa pisma.</li>
          <li>Odmawia odpowiedzi, gdy w korpusie nie ma wystarczającej podstawy.</li>
        </ul>

        <h2>Czego ePapug nie robi</h2>
        <ul>
          <li>Nie udziela porady prawnej i nie tworzy relacji klient–prawnik.</li>
          <li>Nie obejmuje tajemnicą zawodową pytań ani notatek.</li>
          <li>Nie przewiduje wyniku sprawy, nie ocenia szans i nie gwarantuje skutku.</li>
          <li>Nie zastępuje adwokata, radcy prawnego, notariusza, komornika, doradcy podatkowego ani rzecznika patentowego.</li>
          <li>Nie składa pism, pozwów, apelacji ani skarg; nie podpisuje elektronicznie i nie wysyła do urzędów.</li>
          <li>Nie pokrywa wszystkich aktów prawa miejscowego ani całego orzecznictwa.</li>
        </ul>

        <h2>Jak chronimy przed fałszywym cytatem</h2>
        <ol>
          <li>Teksty aktów pochodzą z API Sejmu, a nie z pamięci modelu.</li>
          <li>Każdy wynik wskazuje akt i artykuł; link prowadzi do tekstu i źródła.</li>
          <li>Brak trafienia oznacza jawną odmowę, nie uzupełnienie wiedzą ogólną.</li>
          <li>Testy weryfikują, że cytowane artykuły istnieją w korpusie.</li>
          <li>Nie mieszamy wersji: pokazujemy tekst jednolity i metadane nowelizacji, a nie dowolną wersję historyczną.</li>
        </ol>

        <h2>Korpus i ograniczenia</h2>
        <p>
          Korpus obejmuje wybrane akty: Konstytucję, kluczowe kodeksy i kilka ustaw. To nie jest pełny zbiór prawa
          polskiego. Teksty jednolite pochodzą z PDF-ów ISAP; ekstrakcja może pozostawić artefakty formatowania. Data
          stanu prawnego jest datą wskazaną w źródle, nie datą dzisiejszą. Szczegóły techniczne i raport luk znajdują się
          w repozytorium w katalogu <code>docs/</code>.
        </p>

        <h2>Operator</h2>
        <p>
          Dane operatora, adres, kontakt, regulamin i polityka prywatności wymagają uzupełnienia przed publikacją. Ta
          wersja jest demonstratorem i nie została wdrożona produkcyjnie. Nie wymyślamy nazwy firmy ani adresu.
        </p>

        <h2>Prywatność</h2>
        <p>
          Aplikacja nie używa analityki stron trzecich ani trackerów. Zgoda na zastrzeżenie i notatki są przechowywane
          lokalnie. „Moje sprawy” jest szyfrowane hasłem w przeglądarce. Pliki dodane w „Moich sprawach” są czytane
          lokalnie i nie są wysyłane na serwer. Szczegóły w <Link to="/prywatnosc">polityce prywatności</Link>.
        </p>
      </div>
    </>
  );
}
