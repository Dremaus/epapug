export function v(values: Record<string, string>, key: string, label: string): string {
  const value = values[key]?.trim();
  return value || `[uzupełnij: ${label}]`;
}

export function COMMON(values: Record<string, string>): string {
  return `${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}

${v(values, 'imieNazwisko', 'imię i nazwisko / nazwa')}
${v(values, 'adres', 'adres')}
${values.telefon ? `tel. ${values.telefon}` : ''}
${values.email ? `e-mail: ${values.email}` : ''}`;
}

export function SIGN(values: Record<string, string>): string {
  return `

${v(values, 'miejscowosc', 'miejscowość')}, ${v(values, 'data', 'data')}


${v(values, 'podpis', 'podpis')}`;
}
