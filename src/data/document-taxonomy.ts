/**
 * Taksonomia dokumentów rozpoznawanych lokalnie w „Moich sprawach”.
 *
 * To nie jest lista wszystkich możliwych pism w polskim prawie. To pokrycie
 * głównych rodzin pism i dokumentów użytkownika w 13 obszarach. Każdy wpis
 * ma jawne wzorce, obszar i rodzinę kroków. Ręczny wybór typu jest zawsze
 * dostępny, bo klasyfikator oparty na słowach kluczowych może się mylić.
 */

export const DOCUMENT_CATALOG = [
  // ——— Pisma wspólne i finansowe ———
  {
    type: 'wezwanie-do-zaplaty',
    label: 'Wezwanie do zapłaty',
    proceeding: 'cywilne',
    family: 'payment',
    patterns: ['wezwanie do zaplaty', 'wezwanie do zaplacenia', 'ostateczne wezwanie', 'wezwanie przedsadowe', 'do zaplaty kwoty'],
    query: 'wezwanie'
  },
  {
    type: 'wypowiedzenie-umowy',
    label: 'Wypowiedzenie umowy',
    proceeding: 'cywilne',
    family: 'contract',
    patterns: ['wypowiedzenie umowy', 'wypowiedzenie najmu', 'okres wypowiedzenia'],
    query: 'wypowiedzenie'
  },
  {
    type: 'mandat',
    label: 'Mandat lub grzywna',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['mandat karny', 'mandat', 'grzywna', 'pouczenie o prawie odmowy'],
    query: 'mandat'
  },
  {
    type: 'decyzja-administracyjna',
    label: 'Decyzja administracyjna',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['decyzja administracyjna', 'decyzja nr', 'organ administracji', 'postanowienie', 'pouczenie'],
    query: 'decyzja'
  },

  // ——— Karne i wykonawcze ———
  {
    type: 'zawiadomienie-o-przestepstwie',
    label: 'Zawiadomienie o przestępstwie',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['zawiadomienie o przestepstwie', 'doniesienie o przestepstwie', 'zawiadamiam o popelnieniu'],
    query: 'zawiadomienie'
  },
  {
    type: 'wniosek-o-sciganie',
    label: 'Wniosek o ściganie',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['wniosek o sciganie', 'wnosze o sciganie'],
    query: 'wniosek o ściganie'
  },
  {
    type: 'akt-oskarzenia',
    label: 'Akt oskarżenia',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['akt oskarzenia', 'oskarzyciel publiczny', 'zarzut'],
    query: 'akt oskarżenia'
  },
  {
    type: 'odpowiedz-na-akt-oskarzenia',
    label: 'Odpowiedź na akt oskarżenia',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['odpowiedz na akt oskarzenia'],
    query: 'odpowiedź na akt oskarżenia'
  },
  {
    type: 'wniosek-o-umorzenie-karne',
    label: 'Wniosek o umorzenie postępowania',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['wniosek o umorzenie', 'umorzenie postepowania'],
    query: 'umorzenie'
  },
  {
    type: 'warunkowe-umorzenie',
    label: 'Wniosek o warunkowe umorzenie',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['warunkowe umorzenie'],
    query: 'warunkowe umorzenie'
  },
  {
    type: 'apelacja-karna',
    label: 'Apelacja karna',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['apelacja od wyroku karnego', 'apelacja karna', 'sad karny'],
    query: 'apelacja karna'
  },
  {
    type: 'zazalenie-karne',
    label: 'Zażalenie karne',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['zazalenie', 'sad penitencjarny', 'postanowienie prokuratora'],
    query: 'zażalenie karne'
  },
  {
    type: 'skarga-kasacyjna-karna',
    label: 'Skarga kasacyjna karna',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['skarga kasacyjna', 'sad najwyzszy', 'kpk'],
    query: 'skarga kasacyjna'
  },
  {
    type: 'wniosek-o-warunkowe-zwolnienie',
    label: 'Wniosek o warunkowe zwolnienie',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['warunkowe zwolnienie', 'przedterminowe zwolnienie', 'art. 77', 'art. 78'],
    query: 'warunkowe zwolnienie'
  },
  {
    type: 'wniosek-o-przerwe',
    label: 'Wniosek o przerwę w karze',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['przerwa w wykonaniu kary', 'przerwe w karze', 'art. 153'],
    query: 'przerwa'
  },
  {
    type: 'wniosek-o-odroczenie',
    label: 'Wniosek o odroczenie kary',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['odroczenie wykonania kary', 'odroczenie kary'],
    query: 'odroczenie'
  },
  {
    type: 'dozor-elektroniczny',
    label: 'Wniosek o dozór elektroniczny',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['dozor elektroniczny', 'system dozoru elektronicznego', 'art. 43la'],
    query: 'dozór elektroniczny'
  },
  {
    type: 'zatarcie-skazania',
    label: 'Wniosek o zatarcie skazania',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['zatarcie skazania', 'zatarcie kary'],
    query: 'zatarcie'
  },
  {
    type: 'raty-grzywny',
    label: 'Wniosek o rozłożenie grzywny na raty',
    proceeding: 'karne',
    family: 'criminal',
    patterns: ['grzywna na raty', 'rozlozenie grzywny', 'raty grzywny'],
    query: 'raty grzywny'
  },

  // ——— Więziennictwo ———
  {
    type: 'skarga-na-traktowanie',
    label: 'Skarga na traktowanie w zakładzie karnym',
    proceeding: 'wieziennictwo',
    family: 'criminal',
    patterns: ['traktowanie w zakladzie karnym', 'warunki bytowe', 'opieka zdrowotna w wiezieniu', 'skarga do dyrektora zakladu karnego'],
    query: 'skarga osadzonego'
  },
  {
    type: 'skarga-do-dyrektora-zk',
    label: 'Skarga do dyrektora zakładu karnego',
    proceeding: 'wieziennictwo',
    family: 'criminal',
    patterns: ['skarga do dyrektora', 'dyrektor zakladu karnego'],
    query: 'skarga osadzonego'
  },
  {
    type: 'wniosek-o-widzenie',
    label: 'Wniosek o widzenie',
    proceeding: 'wieziennictwo',
    family: 'criminal',
    patterns: ['wniosek o widzenie', 'widzenie z osadzonym'],
    query: 'widzenie'
  },
  {
    type: 'wniosek-o-przepustke',
    label: 'Wniosek o przepustkę',
    proceeding: 'wieziennictwo',
    family: 'criminal',
    patterns: ['przepustka', 'czasowe zezwolenie na opuszczenie'],
    query: 'przepustka'
  },
  {
    type: 'skarga-do-rpo',
    label: 'Skarga do Rzecznika Praw Obywatelskich',
    proceeding: 'wieziennictwo',
    family: 'human-rights',
    patterns: ['rzecznik praw obywatelskich', 'skarga do rpo', 'rpo'],
    query: 'RPO'
  },

  // ——— Cywilne ———
  {
    type: 'pozew-o-zaplate',
    label: 'Pozew o zapłatę',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['pozew o zaplate', 'zadanie zaplaty', 'roszczenie o zaplate'],
    query: 'pozew o zapłatę'
  },
  {
    type: 'pozew-o-wydanie-rzeczy',
    label: 'Pozew o wydanie rzeczy',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['pozew o wydanie', 'wydanie rzeczy'],
    query: 'wydanie rzeczy'
  },
  {
    type: 'pozew-o-naprawienie-szkody',
    label: 'Pozew o naprawienie szkody',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['naprawienie szkody', 'odszkodowanie', 'zadoscuczynienie'],
    query: 'odszkodowanie'
  },
  {
    type: 'sprzeciw-od-nakazu-zaplaty',
    label: 'Sprzeciw od nakazu zapłaty',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['sprzeciw od nakazu zaplaty', 'nakaz zaplaty'],
    query: 'sprzeciw'
  },
  {
    type: 'odpowiedz-na-pozew',
    label: 'Odpowiedź na pozew',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['odpowiedz na pozew'],
    query: 'odpowiedź na pozew'
  },
  {
    type: 'apelacja-cywilna',
    label: 'Apelacja cywilna',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['apelacja', 'sad okregowy', 'wyrok cywilny'],
    query: 'apelacja'
  },
  {
    type: 'zazalenie-cywilne',
    label: 'Zażalenie cywilne',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['zazalenie', 'postanowienie', 'kpc'],
    query: 'zażalenie'
  },
  {
    type: 'skarga-kasacyjna-cywilna',
    label: 'Skarga kasacyjna cywilna',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['skarga kasacyjna', 'sad najwyzszy'],
    query: 'skarga kasacyjna'
  },
  {
    type: 'wniosek-o-zabezpieczenie',
    label: 'Wniosek o zabezpieczenie roszczenia',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['zabezpieczenie roszczenia', 'zabezpieczenie powodztwa', 'art. 730'],
    query: 'zabezpieczenie'
  },
  {
    type: 'wniosek-o-zwolnienie-od-kosztow',
    label: 'Wniosek o zwolnienie od kosztów',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['zwolnienie od kosztow', 'prawo pomocy', 'koszty sadowe'],
    query: 'zwolnienie od kosztów'
  },
  {
    type: 'wniosek-o-przywrocenie-terminu',
    label: 'Wniosek o przywrócenie terminu',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['przywrocenie terminu', 'uchybienie terminowi'],
    query: 'przywrócenie terminu'
  },
  {
    type: 'wniosek-o-uzasadnienie',
    label: 'Wniosek o uzasadnienie',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['wniosek o uzasadnienie', 'sporzadzenie uzasadnienia'],
    query: 'uzasadnienie'
  },
  {
    type: 'wniosek-o-doreczenie',
    label: 'Wniosek o doręczenie',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['wniosek o doreczenie', 'doreczenie odpisu'],
    query: 'doręczenie'
  },
  {
    type: 'wezwanie-do-proby-ugodowej',
    label: 'Wezwanie do próby ugodowej',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['wezwanie do proby ugodowej', 'proba ugodowa'],
    query: 'ugoda'
  },
  {
    type: 'skarga-na-przewleklosc',
    label: 'Skarga na przewlekłość postępowania',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['przewleklosc postepowania', 'skarga na przewleklosc'],
    query: 'przewlekłość'
  },
  {
    type: 'sprzeciw-od-wyroku-zaocznego',
    label: 'Sprzeciw od wyroku zaocznego',
    proceeding: 'cywilne',
    family: 'court',
    patterns: ['sprzeciw od wyroku zaocznego', 'wyrok zaoczny'],
    query: 'sprzeciw'
  },

  // ——— Rodzinne ———
  {
    type: 'pozew-o-alimenty',
    label: 'Pozew o alimenty',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['pozew o alimenty', 'alimenty', 'obowiazek alimentacyjny'],
    query: 'alimenty'
  },
  {
    type: 'wniosek-o-zabezpieczenie-alimentow',
    label: 'Wniosek o zabezpieczenie alimentów',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['zabezpieczenie alimentow'],
    query: 'zabezpieczenie alimentów'
  },
  {
    type: 'pozew-o-rozwod',
    label: 'Pozew o rozwód',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['pozew o rozwod', 'rozwod'],
    query: 'rozwód'
  },
  {
    type: 'pozew-o-separacje',
    label: 'Pozew o separację',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['separacja', 'pozew o separacje'],
    query: 'separacja'
  },
  {
    type: 'wniosek-o-podzial-majatku',
    label: 'Wniosek o podział majątku',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['podzial majatku', 'zniesienie wspolnosci majatkowej'],
    query: 'podział majątku'
  },
  {
    type: 'wniosek-o-ubezwlasnowolnienie',
    label: 'Wniosek o ubezwłasnowolnienie',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['ubezwlasnowolnienie'],
    query: 'ubezwłasnowolnienie'
  },
  {
    type: 'wniosek-o-wladze-rodzicielska',
    label: 'Wniosek o władzę rodzicielską',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['wladza rodzicielska', 'piecza nad dzieckiem'],
    query: 'władza rodzicielska'
  },
  {
    type: 'wniosek-o-kontakty',
    label: 'Wniosek o kontakty z dzieckiem',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['kontakty z dzieckiem', 'kontakty z maloletnim'],
    query: 'kontakty'
  },
  {
    type: 'wniosek-o-przysposobienie',
    label: 'Wniosek o przysposobienie',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['przysposobienie', 'adopcja'],
    query: 'przysposobienie'
  },
  {
    type: 'wniosek-o-uznanie-ojcostwa',
    label: 'Wniosek o uznanie ojcostwa',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['uznanie ojcostwa'],
    query: 'ojcostwo'
  },
  {
    type: 'pozew-o-zaprzeczenie-ojcostwa',
    label: 'Pozew o zaprzeczenie ojcostwa',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['zaprzeczenie ojcostwa'],
    query: 'ojcostwo'
  },
  {
    type: 'wniosek-o-dzial-spadku',
    label: 'Wniosek o dział spadku',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['dzial spadku', 'podzial spadku'],
    query: 'spadek'
  },
  {
    type: 'pozew-o-zachowek',
    label: 'Pozew o zachowek',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['zachowek', 'uzupelnienie zachowku'],
    query: 'zachowek'
  },
  {
    type: 'testament',
    label: 'Testament',
    proceeding: 'rodzinne',
    family: 'family',
    patterns: ['testament', 'spadkodawca', 'spadkobierca'],
    query: 'testament'
  },

  // ——— Praca ———
  {
    type: 'pozew-o-przywrocenie-do-pracy',
    label: 'Pozew o przywrócenie do pracy',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['przywrocenie do pracy', 'rozwiazanie umowy bez wypowiedzenia'],
    query: 'przywrócenie do pracy'
  },
  {
    type: 'pozew-o-odszkodowanie-praca',
    label: 'Pozew o odszkodowanie pracownicze',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['odszkodowanie za niezgodne wypowiedzenie', 'odszkodowanie pracownicze'],
    query: 'odszkodowanie pracownicze'
  },
  {
    type: 'pozew-o-mobbing',
    label: 'Pozew o mobbing',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['mobbing', 'nekanie w pracy'],
    query: 'mobbing'
  },
  {
    type: 'pozew-o-dyskryminacje',
    label: 'Pozew o dyskryminację',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['dyskryminacja', 'rowne traktowanie'],
    query: 'dyskryminacja'
  },
  {
    type: 'pozew-o-wynagrodzenie',
    label: 'Pozew o wynagrodzenie',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['wynagrodzenie za prace', 'niedoplata', 'nadgodziny'],
    query: 'wynagrodzenie'
  },
  {
    type: 'wniosek-o-urlop',
    label: 'Wniosek o urlop',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['wniosek o urlop', 'urlop wypoczynkowy'],
    query: 'urlop'
  },
  {
    type: 'wypowiedzenie-umowy-o-prace',
    label: 'Wypowiedzenie umowy o pracę',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['wypowiedzenie umowy o prace', 'rozwiazanie umowy o prace'],
    query: 'wypowiedzenie pracy'
  },
  {
    type: 'swiadectwo-pracy',
    label: 'Świadectwo pracy',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['swiadectwo pracy'],
    query: 'świadectwo pracy'
  },
  {
    type: 'skarga-do-pip',
    label: 'Skarga do PIP',
    proceeding: 'praca',
    family: 'labor',
    patterns: ['panstwowa inspekcja pracy', 'skarga do pip', 'pip'],
    query: 'PIP'
  },
  {
    type: 'decyzja-zus',
    label: 'Decyzja ZUS lub KRUS',
    proceeding: 'praca',
    family: 'social',
    patterns: ['decyzja zus', 'zus', 'krus', 'renta', 'emerytura', 'niezdolnosc do pracy'],
    query: 'ZUS'
  },
  {
    type: 'odwolanie-zus',
    label: 'Odwołanie od decyzji ZUS',
    proceeding: 'praca',
    family: 'social',
    patterns: ['odwolanie od decyzji zus', 'odwolanie zus', 'odwolanie od decyzji krus'],
    query: 'ZUS'
  },

  // ——— Administracja ———
  {
    type: 'odwolanie-administracyjne',
    label: 'Odwołanie administracyjne',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['odwolanie od decyzji', 'organ odwolawczy', 'odwolanie'],
    query: 'odwołanie'
  },
  {
    type: 'zazalenie-administracyjne',
    label: 'Zażalenie administracyjne',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['zazalenie na postanowienie', 'zazalenie'],
    query: 'zażalenie'
  },
  {
    type: 'ponaglenie',
    label: 'Ponaglenie',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['ponaglenie', 'przewlekle prowadzenie', 'bezczynnosc organu'],
    query: 'ponaglenie'
  },
  {
    type: 'wniosek-o-wznowienie-admin',
    label: 'Wniosek o wznowienie postępowania',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['wznowienie postepowania', 'art. 145'],
    query: 'wznowienie'
  },
  {
    type: 'wniosek-o-stwierdzenie-niewaznosci',
    label: 'Wniosek o stwierdzenie nieważności',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['stwierdzenie niewaznosci', 'art. 156'],
    query: 'nieważność'
  },
  {
    type: 'wniosek-o-uchylenie-zmiane',
    label: 'Wniosek o uchylenie lub zmianę decyzji',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['uchylenie decyzji', 'zmiana decyzji', 'art. 154', 'art. 155'],
    query: 'uchylenie decyzji'
  },
  {
    type: 'skarga-do-wsa',
    label: 'Skarga do WSA',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['skarga do wsa', 'wojewodzki sad administracyjny', 'skarga na decyzje'],
    query: 'skarga do WSA'
  },
  {
    type: 'skarga-kasacyjna-nsa',
    label: 'Skarga kasacyjna do NSA',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['skarga kasacyjna', 'naczelny sad administracyjny', 'nsa'],
    query: 'skarga kasacyjna'
  },
  {
    type: 'wniosek-o-dostep-do-informacji',
    label: 'Wniosek o dostęp do informacji publicznej',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['dostep do informacji publicznej', 'informacja publiczna', 'wniosek o udostepnienie'],
    query: 'informacja publiczna'
  },
  {
    type: 'skarga-na-bezczynnosc',
    label: 'Skarga na bezczynność',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['bezczynnosc', 'przewlekle prowadzenie', 'art. 149'],
    query: 'bezczynność'
  },
  {
    type: 'wniosek-o-wylaczenie-pracownika',
    label: 'Wniosek o wyłączenie pracownika',
    proceeding: 'administracja',
    family: 'admin',
    patterns: ['wylaczenie pracownika', 'wylaczenie urzednika'],
    query: 'wyłączenie'
  },

  // ——— Podatki ———
  {
    type: 'odwolanie-podatkowe',
    label: 'Odwołanie podatkowe',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['odwolanie od decyzji podatkowej', 'organ podatkowy', 'ordynacja podatkowa'],
    query: 'odwołanie podatkowe'
  },
  {
    type: 'zazalenie-podatkowe',
    label: 'Zażalenie podatkowe',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['zazalenie na postanowienie', 'ordynacja podatkowa'],
    query: 'zażalenie podatkowe'
  },
  {
    type: 'wniosek-o-interpretacje',
    label: 'Wniosek o interpretację indywidualną',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['interpretacja indywidualna', 'wniosek o interpretacje', 'art. 14b'],
    query: 'interpretacja'
  },
  {
    type: 'korekta-deklaracji',
    label: 'Korekta deklaracji',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['korekta deklaracji', 'deklaracja podatkowa'],
    query: 'korekta'
  },
  {
    type: 'wniosek-o-zwrot-vat',
    label: 'Wniosek o zwrot VAT',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['zwrot vat', 'nadwyzka podatku'],
    query: 'zwrot VAT'
  },
  {
    type: 'wniosek-o-raty-podatkowe',
    label: 'Wniosek o raty podatkowe',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['raty podatku', 'rozlozenie na raty'],
    query: 'raty'
  },
  {
    type: 'wniosek-o-umorzenie-podatkowe',
    label: 'Wniosek o umorzenie zaległości',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['umorzenie zaleglosci', 'umorzenie podatku'],
    query: 'umorzenie'
  },
  {
    type: 'skarga-do-wsa-podatkowa',
    label: 'Skarga do WSA w sprawie podatkowej',
    proceeding: 'podatki',
    family: 'tax',
    patterns: ['skarga do wsa', 'decyzja podatkowa'],
    query: 'skarga podatkowa'
  },

  // ——— Gospodarcze ———
  {
    type: 'pozew-o-zaplate-gospodarczy',
    label: 'Pozew o zapłatę (gospodarczy)',
    proceeding: 'gospodarcze',
    family: 'court',
    patterns: ['pozew o zaplate', 'sad gospodarczy', 'faktura'],
    query: 'pozew gospodarczy'
  },
  {
    type: 'uchylenie-uchwaly',
    label: 'Pozew o uchylenie uchwały',
    proceeding: 'gospodarcze',
    family: 'court',
    patterns: ['uchylenie uchwaly', 'wazne zgromadzenie', 'wspolnicy'],
    query: 'uchylenie uchwały'
  },
  {
    type: 'stwierdzenie-niewaznosci-uchwaly',
    label: 'Pozew o stwierdzenie nieważności uchwały',
    proceeding: 'gospodarcze',
    family: 'court',
    patterns: ['stwierdzenie niewaznosci uchwaly', 'niewazna uchwala'],
    query: 'nieważność uchwały'
  },
  {
    type: 'odpowiedzialnosc-czlonka-zarzadu',
    label: 'Pozew przeciw członkowi zarządu',
    proceeding: 'gospodarcze',
    family: 'court',
    patterns: ['art. 299', 'czlonek zarzadu', 'bezskutecznosc egzekucji'],
    query: 'art. 299'
  },
  {
    type: 'szkoda-spolki',
    label: 'Pozew o naprawienie szkody spółki',
    proceeding: 'gospodarcze',
    family: 'court',
    patterns: ['art. 295', 'szkoda spolki'],
    query: 'art. 295'
  },
  {
    type: 'wypowiedzenie-umowy-spolki',
    label: 'Wypowiedzenie umowy spółki',
    proceeding: 'gospodarcze',
    family: 'contract',
    patterns: ['wypowiedzenie umowy spolki', 'wystapienie ze spolki'],
    query: 'spółka'
  },
  {
    type: 'doplaty',
    label: 'Wezwanie do dopłat',
    proceeding: 'gospodarcze',
    family: 'contract',
    patterns: ['doplaty', 'wezwanie do doplat'],
    query: 'dopłaty'
  },
  {
    type: 'wniosek-o-informacje-429',
    label: 'Wniosek o informacje (art. 429 KSH)',
    proceeding: 'gospodarcze',
    family: 'contract',
    patterns: ['art. 429', 'wniosek o informacje', 'ksh'],
    query: 'informacje KSH'
  },

  // ——— Egzekucja ———
  {
    type: 'wniosek-o-egzekucje',
    label: 'Wniosek o wszczęcie egzekucji',
    proceeding: 'egzekucja',
    family: 'enforcement',
    patterns: ['wniosek o wszczecie egzekucji', 'tytul wykonawczy', 'komornik'],
    query: 'egzekucja'
  },
  {
    type: 'skarga-na-czynnosc-komornika',
    label: 'Skarga na czynność komornika',
    proceeding: 'egzekucja',
    family: 'enforcement',
    patterns: ['skarga na czynnosc komornika', 'czynnosc komornika'],
    query: 'skarga komornik'
  },
  {
    type: 'powodztwo-opozycyjne',
    label: 'Powództwo opozycyjne',
    proceeding: 'egzekucja',
    family: 'enforcement',
    patterns: ['powodztwo opozycyjne', 'art. 840'],
    query: 'powództwo opozycyjne'
  },
  {
    type: 'wniosek-o-zawieszenie-egzekucji',
    label: 'Wniosek o zawieszenie egzekucji',
    proceeding: 'egzekucja',
    family: 'enforcement',
    patterns: ['zawieszenie egzekucji'],
    query: 'zawieszenie egzekucji'
  },
  {
    type: 'wniosek-o-umorzenie-egzekucji',
    label: 'Wniosek o umorzenie egzekucji',
    proceeding: 'egzekucja',
    family: 'enforcement',
    patterns: ['umorzenie egzekucji'],
    query: 'umorzenie egzekucji'
  },

  // ——— Konsument ———
  {
    type: 'reklamacja',
    label: 'Reklamacja konsumencka',
    proceeding: 'konsument',
    family: 'consumer',
    patterns: ['reklamacja', 'konsument', 'niezgodnosc towaru'],
    query: 'reklamacja'
  },
  {
    type: 'odstapienie-od-umowy',
    label: 'Odstąpienie od umowy',
    proceeding: 'konsument',
    family: 'consumer',
    patterns: ['odstapienie od umowy', 'umowa na odleglosc', '14 dni'],
    query: 'odstąpienie'
  },
  {
    type: 'wniosek-o-naprawe',
    label: 'Wniosek o naprawę',
    proceeding: 'konsument',
    family: 'consumer',
    patterns: ['wniosek o naprawe', 'naprawa rzeczy'],
    query: 'naprawa'
  },
  {
    type: 'wniosek-o-wymiane',
    label: 'Wniosek o wymianę',
    proceeding: 'konsument',
    family: 'consumer',
    patterns: ['wniosek o wymiane', 'wymiana rzeczy'],
    query: 'wymiana'
  },
  {
    type: 'skarga-do-uokik',
    label: 'Skarga do UOKiK',
    proceeding: 'konsument',
    family: 'consumer',
    patterns: ['uokik', 'prezes uokik', 'praktyki naruszajace'],
    query: 'UOKiK'
  },

  // ——— RODO ———
  {
    type: 'skarga-do-uodo',
    label: 'Skarga do UODO',
    proceeding: 'rodo',
    family: 'data',
    patterns: ['uodo', 'dane osobowe', 'skarga do uodo'],
    query: 'UODO'
  },
  {
    type: 'wniosek-o-dostep-rodo',
    label: 'Wniosek o dostęp do danych',
    proceeding: 'rodo',
    family: 'data',
    patterns: ['wniosek o dostep', 'art. 15 rodo', 'kopie danych'],
    query: 'dostęp RODO'
  },
  {
    type: 'wniosek-o-usuniecie-rodo',
    label: 'Wniosek o usunięcie danych',
    proceeding: 'rodo',
    family: 'data',
    patterns: ['usuniecie danych', 'art. 17 rodo', 'prawo do zapomnienia'],
    query: 'usunięcie RODO'
  },
  {
    type: 'wniosek-o-sprostowanie-rodo',
    label: 'Wniosek o sprostowanie danych',
    proceeding: 'rodo',
    family: 'data',
    patterns: ['sprostowanie danych', 'art. 16 rodo'],
    query: 'sprostowanie RODO'
  },
  {
    type: 'wniosek-o-sprzeciw-rodo',
    label: 'Sprzeciw wobec przetwarzania',
    proceeding: 'rodo',
    family: 'data',
    patterns: ['sprzeciw', 'art. 21 rodo'],
    query: 'sprzeciw RODO'
  },
  {
    type: 'pozew-o-odszkodowanie-rodo',
    label: 'Pozew o odszkodowanie za naruszenie danych',
    proceeding: 'rodo',
    family: 'data',
    patterns: ['odszkodowanie za naruszenie', 'art. 82 rodo'],
    query: 'odszkodowanie RODO'
  },

  // ——— ETPC ———
  {
    type: 'skarga-indywidualna-etpc',
    label: 'Skarga indywidualna do ETPC',
    proceeding: 'etpc',
    family: 'human-rights',
    patterns: ['etpc', 'trybunal w strasburgu', 'skarga indywidualna', 'art. 34'],
    query: 'ETPC'
  },
  {
    type: 'wniosek-rule-39',
    label: 'Wniosek o środek tymczasowy (Rule 39)',
    proceeding: 'etpc',
    family: 'human-rights',
    patterns: ['rule 39', 'srodek tymczasowy'],
    query: 'Rule 39'
  },
  {
    type: 'wniosek-o-pomoc-prawna',
    label: 'Wniosek o pomoc prawną',
    proceeding: 'etpc',
    family: 'human-rights',
    patterns: ['pomoc prawna', 'art. 47 regulaminu'],
    query: 'pomoc prawna'
  },
  {
    type: 'wniosek-o-ugode',
    label: 'Wniosek o ugodę',
    proceeding: 'etpc',
    family: 'human-rights',
    patterns: ['ugoda', 'art. 39 konwencji'],
    query: 'ugoda'
  },
  {
    type: 'wniosek-o-sluszne-zadoscuczynienie',
    label: 'Wniosek o słuszne zadośćuczynienie',
    proceeding: 'etpc',
    family: 'human-rights',
    patterns: ['sluszne zadoscuczynienie', 'art. 41'],
    query: 'zadośćuczynienie'
  },

  // ——— Dokumenty użytkownika ———
  {
    type: 'umowa',
    label: 'Umowa',
    proceeding: 'dokumenty',
    family: 'contract',
    patterns: ['umowa', 'strony umowy', 'wynagrodzenie'],
    query: 'umowa'
  },
  {
    type: 'pelnomocnictwo',
    label: 'Pełnomocnictwo',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['pelnomocnictwo', 'mocodawca', 'pelnomocnik'],
    query: 'pełnomocnictwo'
  },
  {
    type: 'oswiadczenie',
    label: 'Oświadczenie',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['oswiadczenie', 'oswiadczam'],
    query: 'oświadczenie'
  },
  {
    type: 'zaswiadczenie',
    label: 'Zaświadczenie',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['zaswiadczenie', 'zaswiadcza sie'],
    query: 'zaświadczenie'
  },
  {
    type: 'faktura',
    label: 'Faktura',
    proceeding: 'dokumenty',
    family: 'payment',
    patterns: ['faktura', 'faktura vat', 'nip'],
    query: 'faktura'
  },
  {
    type: 'dowod-zaplaty',
    label: 'Dowód zapłaty',
    proceeding: 'dokumenty',
    family: 'payment',
    patterns: ['potwierdzenie przelewu', 'dowod zaplaty', 'przelew'],
    query: 'dowód zapłaty'
  },
  {
    type: 'umowa-o-prace',
    label: 'Umowa o pracę',
    proceeding: 'dokumenty',
    family: 'labor',
    patterns: ['umowa o prace', 'stosunek pracy'],
    query: 'umowa o pracę'
  },
  {
    type: 'umowa-najmu',
    label: 'Umowa najmu',
    proceeding: 'dokumenty',
    family: 'contract',
    patterns: ['umowa najmu', 'najemca', 'wynajmujacy'],
    query: 'najem'
  },
  {
    type: 'dokumentacja-medyczna',
    label: 'Dokumentacja medyczna',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['dokumentacja medyczna', 'historia choroby', 'zaswiadczenie lekarskie'],
    query: 'dokumentacja medyczna'
  },
  {
    type: 'akt-stanu-cywilnego',
    label: 'Akt stanu cywilnego',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['akt urodzenia', 'akt malzenstwa', 'akt zgonu'],
    query: 'akt stanu cywilnego'
  },
  {
    type: 'dokument-tozsamosci',
    label: 'Dokument tożsamości',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['dowod osobisty', 'paszport', 'dokument tozsamosci'],
    query: 'dokument tożsamości'
  },
  {
    type: 'korespondencja',
    label: 'Korespondencja',
    proceeding: 'dokumenty',
    family: 'generic',
    patterns: ['pismo', 'korespondencja'],
    query: 'korespondencja'
  }
] as const;

export type CaseDocumentType = (typeof DOCUMENT_CATALOG)[number]['type'] | 'nieznany';
export type ProceedingId = (typeof DOCUMENT_CATALOG)[number]['proceeding'];
export type CaseDocumentFamily = (typeof DOCUMENT_CATALOG)[number]['family'];

export interface ProceedingDef {
  id: ProceedingId;
  label: string;
  description: string;
}

export const PROCEEDINGS: ProceedingDef[] = [
  { id: 'karne', label: 'Sprawy karne', description: 'Postępowanie karne, wykonawcze i pisma obrońcy.' },
  { id: 'wieziennictwo', label: 'Więziennictwo', description: 'Pisma osadzonych, skargi, widzenia i przepustki.' },
  { id: 'cywilne', label: 'Sprawy cywilne', description: 'Pozwy, odpowiedzi, apelacje i zabezpieczenia.' },
  { id: 'rodzinne', label: 'Sprawy rodzinne', description: 'Alimenty, rozwód, władza rodzicielska i spadek.' },
  { id: 'praca', label: 'Prawo pracy', description: 'Wypowiedzenia, mobbing, wynagrodzenie i PIP.' },
  { id: 'administracja', label: 'Administracja', description: 'Decyzje, odwołania, skargi do WSA i informacja publiczna.' },
  { id: 'podatki', label: 'Podatki', description: 'Odwołania, interpretacje, korekty i zwroty.' },
  { id: 'gospodarcze', label: 'Sprawy gospodarcze', description: 'Spółki, uchwały, zarząd i zobowiązania.' },
  { id: 'egzekucja', label: 'Egzekucja', description: 'Komornik, zajęcia, skargi i powództwo opozycyjne.' },
  { id: 'konsument', label: 'Konsument', description: 'Reklamacje, odstąpienie, naprawa i UOKiK.' },
  { id: 'rodo', label: 'RODO', description: 'Skargi do UODO i wnioski osób, których dane dotyczą.' },
  { id: 'etpc', label: 'ETPC', description: 'Skarga indywidualna, Rule 39, ugoda i zadośćuczynienie.' },
  { id: 'dokumenty', label: 'Dokumenty użytkownika', description: 'Umowy, zaświadczenia, faktury, akty i korespondencja.' }
];

export const CASE_DOCUMENT_TYPES: { type: CaseDocumentType; label: string }[] = [
  ...DOCUMENT_CATALOG.map((entry) => ({ type: entry.type as CaseDocumentType, label: entry.label })),
  { type: 'nieznany', label: 'Nieznany / inne pismo' }
];

export function documentTypesForProceeding(proceeding: ProceedingId): { type: CaseDocumentType; label: string }[] {
  return DOCUMENT_CATALOG.filter((entry) => entry.proceeding === proceeding).map((entry) => ({
    type: entry.type as CaseDocumentType,
    label: entry.label
  }));
}
