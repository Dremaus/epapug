const ELIS = {
  'DU/1997/483': 'Konstytucja',
  'DU/1964/93': 'KC',
  'DU/1964/296': 'KPC',
  'DU/1997/553': 'KK',
  'DU/1997/555': 'KPK',
  'DU/1997/557': 'KKW',
  'DU/1974/141': 'KP',
  'DU/1960/168': 'KPA',
  'DU/2000/1037': 'KSH',
  'DU/1964/59': 'KRO',
  'DU/1997/2709': 'Ordynacja podatkowa',
  'DU/1971/114': 'KW',
  'DU/2001/1064': 'KPKW',
  'DU/1997/602': 'PORD',
  'DU/2014/827': 'Prawa konsumenta',
  'DU/2018/1000': 'UODO',
  'DU/2018/646': 'Prawo przedsiębiorców',
  'DU/2001/1198': 'Dostęp do informacji publicznej',
  'DU/2002/1271': 'PPSA',
  'DU/1998/887': 'System ubezpieczeń społecznych'
};
for (const [eli, label] of Object.entries(ELIS)) {
  try {
    const r = await fetch(`https://api.sejm.gov.pl/eli/acts/${eli}`);
    if (!r.ok) { console.log(`FAIL ${eli} ${label} -> HTTP ${r.status}`); continue; }
    const j = await r.json();
    console.log(`OK   ${eli} | ${label} | ${j.status} | html=${j.textHTML} | ${j.title.slice(0, 90)}`);
  } catch (e) {
    console.log(`ERR  ${eli} ${label} -> ${e.message}`);
  }
}
