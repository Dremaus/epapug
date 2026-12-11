import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

const answer = {
  answer: 'Poprawiona struktura tekstu. Zachowano sens i nie dodano faktów.',
  sources: [{ label: 'kpa art. 1', href: '/akty/kpa#art-1' }],
};

test.use({ serviceWorkers: 'block' });

test.describe('Asystent Versus w ePapug', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await acceptDisclaimer(page);
  });

  test('jedna funkcja: popraw strukturę, źródło, klawiatura i 375 px', async ({ page }) => {
    await page.route('**/api/assistant/status', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ configured: true }) })
    );
    let askBody = '';
    await page.route('**/api/assistant/ask', (route) => {
      askBody = route.request().postData() ?? '';
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(answer) });
    });
    await page.goto('/');

    await expect(page.getByTestId('assistant-panel')).toBeVisible();
    const textarea = page.getByLabel('Tekst do poprawy');
    await textarea.fill('Tekst do poprawy');
    await page.getByRole('button', { name: 'Popraw strukturę tekstu' }).focus();
    await page.keyboard.press('Enter');
    await expect(page.getByTestId('assistant-result')).toBeVisible();
    await expect(page.getByText(answer.answer)).toBeVisible();
    await expect(page.getByTestId('assistant-sources').getByRole('link', { name: 'kpa art. 1', exact: true })).toHaveAttribute(
      'href',
      '/akty/kpa#art-1'
    );
    expect(askBody).toContain('Tekst do poprawy');

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const results = await new AxeBuilder({ page })
      .include('[data-testid="assistant-panel"]')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test('brak źródła jest pokazany wprost', async ({ page }) => {
    await page.route('**/api/assistant/status', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ configured: true }) })
    );
    await page.route('**/api/assistant/ask', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ answer: 'Coś', sources: [] }) })
    );
    await page.goto('/');
    await page.getByLabel('Tekst do poprawy').fill('Tekst');
    await page.getByRole('button', { name: 'Popraw strukturę tekstu' }).click();
    await expect(page.getByTestId('assistant-result').getByText('brak źródła').first()).toBeVisible();
  });

  test('503 pokazuje "Asystent chwilowo niedostępny"', async ({ page }) => {
    await page.route('**/api/assistant/status', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ configured: true }) })
    );
    await page.route('**/api/assistant/ask', (route) =>
      route.fulfill({ status: 503, contentType: 'application/json', body: '{}' })
    );
    await page.goto('/');
    await page.getByLabel('Tekst do poprawy').fill('Tekst');
    await page.getByRole('button', { name: 'Popraw strukturę tekstu' }).click();
    await expect(page.getByTestId('assistant-error')).toHaveText('Asystent chwilowo niedostępny');
  });

  test('bez konfiguracji panel jest ukryty i nie ma POST /ask', async ({ page }) => {
    let askCalls = 0;
    page.on('request', (request) => {
      if (request.url().includes('/api/assistant/ask')) askCalls += 1;
    });
    await page.route('**/api/assistant/status', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ configured: false }) })
    );
    await page.goto('/');
    await expect(page.getByTestId('assistant-panel')).toHaveCount(0);
    expect(askCalls).toBe(0);
  });

  test('fallback SPA 200 text/html jest traktowany jak brak konfiguracji', async ({ page }) => {
    await page.route('**/api/assistant/status', (route) =>
      route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>ePapug</title>' })
    );
    await page.goto('/');
    await expect(page.getByTestId('assistant-panel')).toHaveCount(0);
  });
});
