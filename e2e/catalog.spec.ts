import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

test.describe('sesja 3 — katalog pism i nawigacja', () => {
  test('nawigacja prowadzi do katalogu pism z realnym licznikiem', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.getByRole('navigation', { name: 'Nawigacja główna' }).getByRole('link', { name: 'Katalog pism' }).click();
    await expect(page).toHaveURL(/\/katalog-pism$/);
    await expect(page.getByRole('heading', { level: 1, name: /Wszystkie wzory/ })).toBeVisible();
    const status = page.getByRole('status').filter({ hasText: 'Wyniki:' });
    await expect(status).toContainText(/Wyniki: \d+ z \d+/);
  });

  test('filtr kategorii, ryzyka i frazy zawęża wyniki i trafia do adresu', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/katalog-pism');
    await page.getByLabel('Kategoria').selectOption('Karne');
    await expect(page).toHaveURL(/kategoria=Karne/);
    await page.getByLabel('Ryzyko').selectOption('high');
    const items = page.locator('.catalog-item');
    await expect(items.first()).toBeVisible();
    for (const tag of await items.locator('.tag-accent').allTextContents()) expect(tag).toBe('Karne');
    await page.getByLabel('Szukaj w katalogu').fill('areszt');
    await expect(page.getByRole('link', { name: /uchylenie lub zmianę środka zapobiegawczego/i })).toBeVisible();
  });

  test('filtr kontekstu orzeczniczego pokazuje tylko wzory z opisem', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/katalog-pism');
    await page.getByLabel('Kontekst orzeczniczy').selectOption('z-opisem');
    await expect(page).toHaveURL(/kontekst=z-opisem/);
    const items = page.locator('.catalog-item');
    await expect(items.first()).toBeVisible();
    const count = await items.count();
    expect(count).toBeGreaterThanOrEqual(12);
    await expect(items.locator('.tag', { hasText: 'kontekst orzeczniczy' })).toHaveCount(count);
    await page.getByLabel('Kontekst orzeczniczy').selectOption('bez-opisu');
    await expect(page).toHaveURL(/kontekst=bez-opisu/);
    await expect(page.locator('.catalog-item .tag', { hasText: 'kontekst orzeczniczy' })).toHaveCount(0);
  });

  test('pusta kategoria pokazuje jawną lukę, nie atrapę', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/katalog-pism?kategoria=Najem&q=xyzbrakfrazy');
    await expect(page.getByRole('heading', { name: 'Brak wzorów dla tych filtrów' })).toBeVisible();
  });

  test('strona główna ma 7 kolekcji, popularne sprawy i ostatnio dodane wzory', async ({ page }) => {
    await acceptDisclaimer(page);
    await expect(page.locator('section[aria-labelledby="kolekcje-title"] a.card-link')).toHaveCount(7);
    await expect(page.getByRole('heading', { name: 'Popularne sprawy' })).toBeVisible();
    await expect(page.locator('section[aria-labelledby="popularne-title"] a')).not.toHaveCount(0);
    await expect(page.getByRole('heading', { name: 'Ostatnio dodane wzory' })).toBeVisible();
    await page.getByRole('link', { name: 'Pozew o alimenty' }).first().click();
    await expect(page.getByRole('heading', { level: 1, name: /Pozew o alimenty/ })).toBeVisible();
    await expect(page.getByText(/WZÓR — WYMAGA WERYFIKACJI PRAWNIKA/).first()).toBeVisible();
  });

  test('strona główna prowadzi od sytuacji do procedury', async ({ page }) => {
    await acceptDisclaimer(page);
    await expect(page.getByRole('heading', { name: 'Wybierz sytuację' })).toBeVisible();
    await expect(page.locator('section[aria-labelledby="sytuacje-title"] a')).toHaveCount(6);
    await page.getByRole('link', { name: /Zatrzymała mnie policja/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: /Zatrzymanie/ })).toBeVisible();
  });

  test('kolekcja „Dziecko i niepełnosprawność” ma procedury, wzory i kontakty pomocowe', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/kolekcje/dziecko-niepelnosprawnosc');
    await expect(page.getByRole('heading', { level: 1, name: /Prawa rodzicielskie i dziecko/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Orzeczenie o niepełnosprawności dziecka/ })).toBeVisible();
    await expect(page.locator('section[aria-labelledby="collection-templates"] a.card-link').first()).toBeVisible();
    await expect(page.getByText(/800 12 12 12/).first()).toBeVisible();
    await expect(page.getByText(/116 111/).first()).toBeVisible();
    await expect(page.getByText(/112/).first()).toBeVisible();
  });

  test('wyszukiwanie „niepełnosprawność” trafia w nową procedurę', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/szukaj?q=niepe%C5%82nosprawno%C5%9B%C4%87');
    await expect(page.getByText(/Orzeczenie o niepełnosprawności dziecka|Kształcenie specjalne/).first()).toBeVisible();
  });

  test('wzór o nieodwracalnych skutkach ma zablokowany eksport do przeglądu', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/wzory/rodzina-zawiadomienie-przemoc');
    await expect(page.getByRole('heading', { level: 1, name: /Zawiadomienie o podejrzeniu przemocy/ })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Eksport wstrzymany do przeglądu prawnego' })).toBeVisible();
    await page.getByRole('checkbox', { name: /Rozumiem, że to wyłącznie wzór/i }).check();
    await expect(page.getByRole('button', { name: 'Eksport DOCX' })).toBeDisabled();
    await expect(page.getByRole('button', { name: 'Drukuj / PDF' })).toBeDisabled();
  });

  test('kolekcja „Rodzina” ma wzory, procedury, pytania do prawnika i „co dalej”', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/kolekcje/rodzina');
    await expect(page.getByRole('heading', { level: 1, name: /Rodzina, spadek/ })).toBeVisible();
    await expect(page.locator('section[aria-labelledby="collection-templates"] a.card-link').first()).toBeVisible();
    await expect(page.locator('section[aria-labelledby="collection-guides"] a.card-link').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Pytania do prawnika' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Co dalej' })).toBeVisible();
  });

  test('procedura pokazuje powiązane wzory, a wzór powiązane procedury', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/procedury/karne-srodki-zapobiegawcze');
    await expect(page.getByRole('heading', { level: 1, name: /Środki zapobiegawcze/ })).toBeVisible();
    await page.getByRole('link', { name: /Wniosek o przyjęcie poręczenia majątkowego/ }).click();
    await expect(page.getByRole('heading', { level: 1, name: /poręczenia majątkowego/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Środki zapobiegawcze: areszt/ })).toBeVisible();
    await expect(page.getByRole('alert').filter({ hasText: '112' }).first()).toBeVisible();
  });

  test('wyszukiwanie „sprzeciw od nakazu zapłaty” pokazuje wzór cywilny', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/szukaj?q=sprzeciw%20od%20nakazu%20zap%C5%82aty');
    await expect(page.getByRole('heading', { name: /^Wzory pism \(\d+\)$/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Sprzeciw od nakazu zapłaty/ }).first()).toBeVisible();
  });

  test('mobile 360 px: nawigacja i katalog bez poziomego przewijania', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 780 });
    await acceptDisclaimer(page);
    await page.goto('/katalog-pism');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });
});

test.describe('dostępność WCAG 2.2 AA — nowe strony', () => {
  for (const [name, path] of [
    ['katalog pism', '/katalog-pism'],
    ['strona główna', '/'],
    ['katalog — filtr', '/katalog-pism?kategoria=Rodzinne'],
    ['kolekcja rodzina', '/kolekcje/rodzina'],
    ['procedura karna nowa', '/procedury/karne-wykonanie-kary'],
    ['wzór karny nowy', '/wzory/karne-uchylenie-zmiana-srodka'],
    ['wzór cywilny nowy', '/wzory/cyw-sprzeciw-nakaz-zaplaty'],
    ['prywatność', '/prywatnosc'],
    ['regulamin', '/regulamin'],
    ['kolekcja dziecko i niepełnosprawność', '/kolekcje/dziecko-niepelnosprawnosc']
  ] as const) {
    test(`axe: ${name}`, async ({ page }) => {
      await acceptDisclaimer(page);
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
});
