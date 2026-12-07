import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

const PRIMARY = ['Szukaj', 'Procedury', 'Katalog pism', 'Terminy'];
const MORE = ['Akty', 'Sprawy karne', 'Rodzina i spadek', 'Źródła', 'Moje sprawy'];

test.describe('nawigacja na 360 px — menu „Więcej”', () => {
  test.use({ viewport: { width: 360, height: 780 } });

  test('4 główne linki w jednym wierszu, reszta w menu „Więcej”', async ({ page }) => {
    await acceptDisclaimer(page);
    const nav = page.getByRole('navigation', { name: 'Nawigacja główna' });
    for (const name of PRIMARY) await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
    for (const name of MORE) await expect(nav.getByRole('link', { name, exact: true })).toBeHidden();
    const box = await nav.boundingBox();
    expect(box!.height).toBeLessThanOrEqual(56);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('„Więcej” otwiera pozostałe linki, link prowadzi do strony i zamyka menu', async ({ page }) => {
    await acceptDisclaimer(page);
    const nav = page.getByRole('navigation', { name: 'Nawigacja główna' });
    await nav.getByText('Więcej', { exact: true }).click();
    for (const name of MORE) await expect(nav.getByRole('link', { name, exact: true })).toBeVisible();
    await nav.getByRole('link', { name: 'Źródła', exact: true }).click();
    await expect(page).toHaveURL(/\/zrodla$/);
    await expect(nav.getByRole('link', { name: 'Akty', exact: true })).toBeHidden();
  });

  test('klawiatura: Enter otwiera „Więcej”, Escape zamyka i wraca fokusem', async ({ page }) => {
    await acceptDisclaimer(page);
    const summary = page.getByRole('navigation', { name: 'Nawigacja główna' }).locator('summary');
    await summary.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('link', { name: 'Akty', exact: true })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('link', { name: 'Akty', exact: true })).toBeHidden();
    await expect(summary).toBeFocused();
  });

  test('aktywna strona z menu „Więcej” jest oznaczona na przycisku', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/akty');
    await expect(page.getByRole('navigation', { name: 'Nawigacja główna' }).locator('summary')).toHaveText(/Więcej: Akty/);
    // otwarte menu na podstronie z aktywnym linkiem nie może poszerzać strony
    await page.getByRole('navigation', { name: 'Nawigacja główna' }).locator('summary').click();
    await expect(page.getByRole('link', { name: 'Moje sprawy', exact: true })).toBeVisible();
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const panel = await page.locator('.nav-more-panel').boundingBox();
    expect(panel!.x).toBeGreaterThanOrEqual(0);
    expect(panel!.x + panel!.width).toBeLessThanOrEqual(360);
  });

  test('axe: strona główna i menu otwarte na 360 px', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.getByRole('navigation', { name: 'Nawigacja główna' }).getByText('Więcej', { exact: true }).click();
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
});

test.describe('nawigacja na desktopie bez zmian', () => {
  test('1440 px: wszystkie 9 linków widoczne w dotychczasowej kolejności, bez „Więcej”', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await acceptDisclaimer(page);
    const nav = page.getByRole('navigation', { name: 'Nawigacja główna' });
    const visible = await nav.locator('a:visible').allTextContents();
    expect(visible).toEqual(['Szukaj', 'Akty', 'Procedury', 'Katalog pism', 'Sprawy karne', 'Rodzina i spadek', 'Terminy', 'Źródła', 'Moje sprawy']);
    await expect(nav.getByText('Więcej', { exact: true })).toBeHidden();
  });
});
