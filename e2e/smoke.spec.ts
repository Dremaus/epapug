import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(dialog).toBeHidden();
}

test.describe('ePapug — przepływy krytyczne', () => {
  test('disclaimer blokuje start i zapisuje zgodę', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Kontynuuj' })).toBeDisabled();
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await expect(page.getByRole('heading', { name: /Prawo pokazane/ })).toBeVisible();
    const consent = await page.evaluate(() => localStorage.getItem('epapug.disclaimer.consent'));
    expect(consent).toContain('"version":"1.0"');
  });

  test('wyszukiwanie po artykule prowadzi do tekstu i źródła', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/szukaj?q=art.%20415%20kc');
    const link = page.getByRole('link', { name: /Art\. 415 — Kodeks cywilny/i }).first();
    await expect(link).toBeVisible();
    await link.click();
    await expect(page).toHaveURL(/\/akty\/kc#art-415/);
    await expect(page.getByRole('heading', { level: 1, name: 'Kodeks cywilny' })).toBeVisible();
    await expect(page.locator('#art-415')).toBeVisible();
  });

  test('czytelnia aktów pokazuje metadane i źródło', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/akty');
    await expect(page.getByRole('heading', { name: 'Akty prawne' })).toBeVisible();
    await page.getByRole('link', { name: /Kodeks pracy/i }).first().click();
    await expect(page.getByRole('heading', { level: 1, name: 'Kodeks pracy' })).toBeVisible();
    await expect(page.getByText(/Stan prawny:/i).first()).toBeVisible();
    await expect(page.getByRole('link', { name: /oficjalnego pliku ISAP/i })).toBeVisible();
  });

  test('kalkulator terminów pokazuje wynik i zastrzeżenie', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/terminy');
    await page.locator('#start-date').fill('2026-12-05');
    await page.locator('#amount').fill('14');
    await page.getByRole('button', { name: 'Oblicz termin' }).click();
    await expect(page.getByText('21 grudnia 2026')).toBeVisible();
    await expect(page.getByText(/Nie gwarantuje zachowania terminu/i)).toBeVisible();
  });

  test('wzór high-risk wymaga zgody i nie ma auto-send', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/wzory/wypowiedzenie-praca');
    await expect(page).toHaveURL(/\/wzory\/praca-wypowiedzenie-pracownika$/);
    await expect(page.getByRole('heading', { level: 1, name: /Wypowiedzenie umowy o pracę/i })).toBeVisible();
    await expect(page.getByText(/WZÓR — WYMAGA WERYFIKACJI PRAWNIKA/).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Eksport DOCX' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Drukuj / PDF' })).toBeDisabled();
    await page.locator('#f-imieNazwisko').fill('Jan Testowy');
    await page.locator('#f-adres').fill('ul. Testowa 1, 00-001 Warszawa');
    await page.locator('#f-pracodawca').fill('Testowa Sp. z o.o., ul. Firmowa 2, 00-002 Warszawa');
    await page.locator('#f-stanowisko').fill('Specjalista');
    await page.locator('#f-dataZawarcia').fill('2024-01-01');
    await page.locator('#f-rodzajUmowy').selectOption('na czas nieokreślony');
    await page.locator('#f-okresWypowiedzenia').fill('1 miesiąc');
    await page.locator('#f-miejscowosc').fill('Warszawa');
    await page.locator('#f-data').fill('2026-12-05');
    await page.locator('#f-podpis').fill('Jan Testowy');
    await page.getByRole('checkbox', { name: /Rozumiem, że to wyłącznie wzór/i }).check();
    await expect(page.getByRole('button', { name: 'Eksport DOCX' })).toBeEnabled();
  });

  test('strona źródeł ładuje rejestr', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/zrodla');
    await expect(page.getByRole('heading', { level: 1, name: /Skąd wiemy/i })).toBeVisible();
  });

  test('kolekcja spraw karnych ma procedury i wzory', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy-karne');
    await expect(page.getByRole('heading', { level: 1, name: 'Sprawy karne' })).toBeVisible();
    await expect(page.locator('section[aria-labelledby="collection-guides"] a.card-link').first()).toBeVisible();
    await expect(page.locator('section[aria-labelledby="collection-templates"] a.card-link').first()).toBeVisible();
  });

  test('wyszukiwanie „sprawa karna” pokazuje procedury i wzory', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/szukaj?q=sprawa%20karna');
    await expect(page.getByRole('heading', { name: /^Procedury \(\d+\)$/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: /^Wzory pism \(\d+\)$/ })).toBeVisible();
  });

  test('wzór karny ma watermark i blokadę eksportu bez zgody', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy-karne');
    const first = page.locator('section[aria-labelledby="collection-templates"] a.card-link').first();
    await expect(first).toBeVisible();
    await first.click();
    await expect(page.getByText(/WZÓR — WYMAGA WERYFIKACJI PRAWNIKA|WZÓR — SPRAWDŹ PRZED UŻYCIEM/).first()).toBeVisible();
    await expect(page.getByRole('button', { name: 'Eksport DOCX' })).toBeDisabled();
  });

  test('procedura mandatowa rozdziela odmowę mandatu od sprzeciwu od wyroku', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/procedury/sprzeciw-mandat');
    await expect(page.getByRole('heading', { level: 1, name: /Odmowa przyjęcia mandatu/i })).toBeVisible();
    await expect(page.getByText(/Nie ma ustawowego „sprzeciwu od mandatu”/i)).toBeVisible();
  });

  test('strona główna pokazuje status prawny i placeholder operatora', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'Status prawny i operator' })).toBeVisible();
    await expect(page.getByText(/0 z \d+ po przeglądzie prawnika/i)).toBeVisible();
    await expect(page.getByText(/do uzupełnienia przed publikacją/i).first()).toBeVisible();
  });
});

test.describe('dostępność WCAG 2.2 AA', () => {
  for (const [name, path] of [
    ['strona główna', '/'],
    ['wyszukiwanie', '/szukaj?q=reklamacja'],
    ['akt', '/akty/kpa'],
    ['procedura', '/procedury/odwolanie-decyzja-administracyjna'],
    ['wzór', '/wzory/kons-reklamacja-7a'],
    ['sprawy karne', '/sprawy-karne'],
    ['terminy', '/terminy']
  ] as const) {
    test(`axe: ${name}`, async ({ page }) => {
      await acceptDisclaimer(page);
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
});
