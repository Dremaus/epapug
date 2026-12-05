export default function TermsPage() {
  return (
    <>
      <p className="eyebrow">Regulamin</p>
      <h1>Regulamin korzystania</h1>
      <p className="lede">
        Szkielet regulaminu do uzupełnienia przez operatora. Korzystanie z aplikacji oznacza akceptację zastrzeżenia
        wyświetlanego przy pierwszym uruchomieniu.
      </p>

      <div className="banner banner-warn">
        <h2>Wersja robocza</h2>
        <p>
          Regulamin wymaga uzupełnienia danych operatora, zasad odpowiedzialności, reklamacji i rozstrzygania sporów.
          Przed publikacją należy poddać go weryfikacji prawnej.
        </p>
      </div>

      <div className="prose">
        <h2>1. Charakter usługi</h2>
        <p>
          ePapug jest aplikacją informacyjną i edukacyjną. Nie świadczy pomocy prawnej, nie tworzy relacji klient–prawnik i
          nie zastępuje uprawnionego profesjonalisty. Treści nie stanowią porady prawnej.
        </p>

        <h2>2. Zakres treści</h2>
        <p>
          Aplikacja prezentuje wybrane akty prawne, procedury, terminy i wzory pism. Korpus nie jest kompletny. Teksty
          mogą być nieaktualne lub zawierać artefakty ekstrakcji. Użytkownik zobowiązany jest zweryfikować treść u
          źródła.
        </p>

        <h2>3. Wzory pism</h2>
        <p>
          Wzory są dokumentami redakcyjnymi. Użytkownik samodzielnie wypełnia dane, potwierdza fakty i podpisuje pismo.
          Aplikacja nie składa pism w urzędach ani sądach, nie podpisuje elektronicznie i nie wysyła dokumentów.
        </p>

        <h2>4. Odpowiedzialność</h2>
        <p>
          Użytkownik korzysta z aplikacji na własną odpowiedzialność. Operator nie odpowiada za skutki wykorzystania,
          modyfikacji, złożenia lub zaniechania złożenia dokumentu ani za decyzje podjęte na podstawie treści. Zakres
          odpowiedzialności zostanie doprecyzowany w finalnym regulaminie.
        </p>

        <h2>5. Własność intelektualna</h2>
        <p>
          Teksty aktów prawnych są objęte zasadą nieobjęcia prawem autorskim w zakresie wynikającym z ustawy. Opracowania,
          opisy procedur, wzory redakcyjne i interfejs są chronione prawem. Nie kopiuj ich bez zgody operatora.
        </p>

        <h2>6. Dane i prywatność</h2>
        <p>
          Zasady przetwarzania danych opisuje <a href="/prywatnosc">polityka prywatności</a>. Sejf spraw jest szyfrowany
          lokalnie; hasła nie można odzyskać.
        </p>

        <h2>7. Reklamacje i spory</h2>
        <p>
          Tryb reklamacji, dane kontaktowe i właściwość sądu wymagają uzupełnienia przez operatora przed publikacją.
        </p>

        <h2>8. Zmiany</h2>
        <p>
          Operator może zmienić regulamin i zastrzeżenie. Zmiana zastrzeżenia wymaga ponownej akceptacji. Historia wersji
          powinna być publikowana razem z aplikacją.
        </p>
      </div>
    </>
  );
}
