import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Disclaimer akceptowany wyłącznie w świeżym profilu testowym Playwright.
async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

test('Powiązane akty: rozwinięcie z klawiatury, cytat, przejście do aktu, axe', async ({ page }) => {
  const errors: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  await acceptDisclaimer(page);
  await page.goto('/akty/ksh');
  const summary = page.locator('.related summary');
  await summary.focus();
  await page.keyboard.press('Enter');
  const out = page.locator('.related-column').first();
  await expect(out.getByRole('heading', { name: /Ten akt odsyła do/ })).toBeVisible();
  await expect(page.getByText('Brak pozycji nie oznacza braku związku', { exact: false })).toBeVisible();
  const axe = await new AxeBuilder({ page }).include('.related').analyze();
  expect(axe.violations).toEqual([]);
  await out.getByRole('link', { name: 'Kodeks cywilny' }).click();
  await expect(page).toHaveURL(/\/akty\/kc$/);
  await expect(page.getByRole('heading', { level: 1, name: 'Kodeks cywilny' })).toBeVisible();
  expect(errors).toEqual([]);
});

for (const width of [360, 768, 1440]) {
  test(`Powiązane akty: bez przewijania w poziomie przy ${width} px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await acceptDisclaimer(page);
    for (const slug of ['kpc', 'kro', 'ordynacja-podatkowa']) {
      await page.goto(`/akty/${slug}`);
      await page.locator('.related summary').click();
      await expect(page.locator('.related-column').first()).toBeVisible();
      const more = page.getByRole('button', { name: /^Pokaż wszystkie/ });
      while (await more.count()) await more.first().click();
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(overflow, `${slug} @ ${width}`).toBeLessThanOrEqual(1);
    }
  });
}
