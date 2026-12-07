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
      if (overflow > 1) {
        const detail = await page.evaluate(() => {
          const vw = document.documentElement.clientWidth;
          return [...document.querySelectorAll('*')]
            .map((el) => {
              const r = el.getBoundingClientRect();
              return {
                tag: el.tagName,
                cls: typeof el.className === 'string' ? el.className : '',
                text: (el.textContent ?? '').replace(/\s+/g, ' ').slice(0, 70),
                right: Math.round(r.right),
                width: Math.round(r.width),
                scrollWidth: el.scrollWidth,
                clientWidth: el.clientWidth
              };
            })
            .filter((x) => x.right > vw + 1 || x.scrollWidth > x.clientWidth + 1)
            .slice(0, 8);
        });
        offenders.push(`${path}: +${overflow}px ${JSON.stringify(detail)}`);
      }
    }
    expect(offenders).toEqual([]);
  });

  test('Moje sprawy po utworzeniu sejfu nie wychodzą poza ekran', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    await page.getByLabel(/Nazwa sprawy/).fill(`Sprawa${'9'.repeat(90)}`);
    await page.getByLabel(/Wklej treść pisma/).fill(
      `Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni. Nr dokumentu: ${'9'.repeat(80)}`
    );
    await page.getByRole('button', { name: 'Analizuj tekst' }).click();
    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/)).toBeVisible();
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();
    await page.getByText('Zapisana wklejona treść').click();

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow, `overflow +${overflow}px`).toBeLessThanOrEqual(1);
  });
});
}
