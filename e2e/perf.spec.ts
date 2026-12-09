import { test, expect } from '@playwright/test';

test.describe('start aplikacji i statyczny disclaimer', () => {
  test('disclaimer jest w HTML przed JS', async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 375, height: 780 } });
    const page = await context.newPage();
    await page.goto('/');
    await expect(page.getByRole('heading', { name: 'To nie jest porada prawna' })).toBeVisible();
    await expect(page.getByText(/Aplikacja ePapug ma charakter wyłącznie informacyjny/i)).toBeVisible();
    await expect(page.getByRole('button', { name: 'Kontynuuj' })).toBeDisabled();
    await context.close();
  });

  test('React zastępuje statyczny disclaimer bez duplikatu', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('dialog')).toBeVisible();
    await expect(page.locator('#boot-disclaimer')).toHaveCount(0);
    await expect(page.locator('#disclaimer-title')).toHaveCount(1);
  });

  test('puste /szukaj nie pobiera indeksu wyszukiwania', async ({ page }) => {
    const requests: string[] = [];
    page.on('request', (request) => requests.push(request.url()));
    await page.goto('/szukaj', { waitUntil: 'networkidle' });
    expect(requests.filter((url) => url.includes('/corpus/search.json'))).toEqual([]);
  });

  test('startowy HTML nie preloaduje ciężkich danych i ma wersjonowany boot', async ({ request }) => {
    const html = await (await request.get('/')).text();
    expect(html).toContain('boot-disclaimer');
    expect(html).toMatch(/theme-boot\.js\?v=\d+/);
    expect(html).not.toMatch(/modulepreload[^>]+data-templates/);
    expect(html).not.toMatch(/modulepreload[^>]+data-guides/);
  });
});
