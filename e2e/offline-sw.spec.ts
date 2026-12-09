import { test, expect } from '@playwright/test';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible().catch(() => false)) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }
}

test('offline po instalacji service workera: shell i banner', async ({ page, context }) => {
  await page.goto('/');
  await acceptDisclaimer(page);
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await acceptDisclaimer(page);

  await context.setOffline(true);
  await page.reload({ waitUntil: 'domcontentloaded', timeout: 20_000 });
  await expect(page.getByText(/Brak połączenia z internetem/i)).toBeVisible({ timeout: 10_000 });
  await expect(page.getByRole('heading', { name: /Prawo pokazane/i })).toBeVisible();
});
