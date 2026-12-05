import { test, expect } from '@playwright/test';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

/** Strony z listami i tabelami metadanych — przy 360 px nic nie może wychodzić poza ekran. */
const PAGES = [
  '/',
  '/akty',
  '/akty/kpa',
  '/procedury',
  '/procedury/pod-postepowanie-srodki',
  '/katalog-pism?kategoria=Karne',
  '/wzory/rod-podzial-majatku',
  '/kolekcje/rodzina',
  '/sprawy-karne',
  '/szukaj?q=art.%20415%20kc',
  '/terminy',
  '/zrodla',
  '/sprawy',
  '/pokrycie',
  '/o-aplikacji'
];

for (const width of [320, 360]) {
test.describe(`${width} px: brak przewijania w poziomie`, () => {
  test.use({ viewport: { width, height: 780 } });

  test('żadna z głównych stron nie wychodzi poza szerokość ekranu', async ({ page }) => {
    await acceptDisclaimer(page);
    const offenders: string[] = [];
    for (const path of PAGES) {
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      if (overflow > 1) offenders.push(`${path}: +${overflow}px`);
    }
    expect(offenders).toEqual([]);
  });
});
}
