import { test, expect, type Page } from '@playwright/test';

// Trasy błędów muszą omijać service worker, inaczej cache może przykryć symulowany błąd.
test.use({ serviceWorkers: 'block' });

async function acceptDisclaimer(page: Page) {
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible().catch(() => false)) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }
}

async function createVault(page: Page) {
  await page.goto('/sprawy', { waitUntil: 'networkidle' });
  await acceptDisclaimer(page);
  await page.getByLabel(/Hasło \(min\. 8 znaków\)/).fill('Test12345!');
  await page.getByLabel('Powtórz hasło').fill('Test12345!');
  await page.getByRole('button', { name: 'Utwórz sejf' }).click();
  await expect(page.getByRole('heading', { name: 'Dodaj sprawę' })).toBeVisible();
}

test.describe('Błędy wczytywania korpusu', () => {
  test('HTTP 500: komunikat po polsku i Ponów', async ({ page }) => {
    let fail = true;
    await page.route('**/corpus/index.json', (route) => {
      if (fail) return route.fulfill({ status: 500, body: 'error' });
      return route.continue();
    });
    await page.goto('/');
    await acceptDisclaimer(page);
    const alert = page.getByRole('alert');
    await expect(alert).toContainText(/HTTP 500/);
    await expect(alert.getByRole('button', { name: 'Ponów' })).toBeVisible();
    fail = false;
    await alert.getByRole('button', { name: 'Ponów' }).click();
    await expect(page.getByRole('alert')).toBeHidden();
    await expect(page.locator('.stat-row')).not.toContainText('—');
  });

  test('uszkodzony JSON: komunikat o danych i Ponów', async ({ page }) => {
    let fail = true;
    await page.route('**/corpus/index.json', (route) => {
      if (fail) {
        return route.fulfill({ status: 200, contentType: 'application/json', body: '{to-nie-json' });
      }
      return route.continue();
    });
    await page.goto('/');
    await acceptDisclaimer(page);
    await expect(page.getByRole('alert')).toContainText(/uszkodzone lub niekompletne/);
    fail = false;
    await page.getByRole('alert').getByRole('button', { name: 'Ponów' }).click();
    await expect(page.getByRole('alert')).toBeHidden();
  });

  test('timeout: komunikat o zbyt długiej odpowiedzi', async ({ page }) => {
    await page.route('**/corpus/index.json', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 9000));
      await route.fulfill({ status: 200, contentType: 'application/json', body: '{}' });
    });
    await page.goto('/');
    await acceptDisclaimer(page);
    await expect(page.getByRole('alert')).toContainText(/zbyt długo nie odpowiada/, { timeout: 12_000 });
  });

  test('offline po wczytaniu: banner statusu bez utraty danych', async ({ page, context }) => {
    await page.goto('/');
    await acceptDisclaimer(page);
    await context.setOffline(true);
    await expect(page.getByText(/Brak połączenia z internetem/i)).toBeVisible();
    await context.setOffline(false);
    await expect(page.getByText(/Brak połączenia z internetem/i)).toBeHidden();
  });
});

test.describe('Błędy plików i pamięci w Moich sprawach', () => {
  test('uszkodzony PDF: komunikat i brak crasha', async ({ page }) => {
    await createVault(page);
    await page.locator('#case-files').setInputFiles({
      name: 'uszkodzony.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('%PDF-1.4 to nie jest poprawny plik'),
    });
    await expect(page.getByText(/uszkodzony albo nie jest poprawnym PDF-em/i)).toBeVisible();
  });

  test('PDF większy niż 10 MB: komunikat o limicie', async ({ page }) => {
    await createVault(page);
    await page.locator('#case-files').setInputFiles({
      name: 'duzy.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.alloc(11 * 1024 * 1024, 1),
    });
    await expect(page.getByText(/większy niż 10 MB/i)).toBeVisible();
  });

  test('QuotaExceededError: komunikat i zachowana nazwa sprawy', async ({ page }) => {
    await createVault(page);
    await page.evaluate(() => {
      const original = Storage.prototype.setItem;
      Storage.prototype.setItem = function (key: string, value: string) {
        if (key === 'epapug.cases.v1') throw new DOMException('quota', 'QuotaExceededError');
        return original.call(this, key, value);
      };
    });
    await page.getByLabel('Nazwa sprawy *').fill('Sprawa quota');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByRole('alert')).toContainText(/Brak miejsca w pamięci przeglądarki/i);
    await expect(page.getByLabel('Nazwa sprawy *')).toHaveValue('Sprawa quota');
  });

  test('pamięć lokalna zablokowana: polski komunikat zamiast SecurityError', async ({ browser }) => {
    const context = await browser.newContext();
    await context.addInitScript(() => {
      Storage.prototype.setItem = function () {
        throw new DOMException('blocked', 'SecurityError');
      };
    });
    const page = await context.newPage();
    await page.goto('/sprawy');
    await acceptDisclaimer(page);
    await page.getByLabel(/Hasło \(min\. 8 znaków\)/).fill('Test12345!');
    await page.getByLabel('Powtórz hasło').fill('Test12345!');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await expect(page.getByRole('alert')).toContainText(/Przeglądarka blokuje pamięć lokalną/i);
    await context.close();
  });
});

test.describe('Błąd eksportu DOCX', () => {
  test('komunikat, Ponów i brak utraty pól', async ({ page }) => {
    await page.goto('/wzory/praca-wypowiedzenie-pracownika', { waitUntil: 'networkidle' });
    await acceptDisclaimer(page);
    const values = {
      imieNazwisko: 'Jan Testowy',
      adres: 'ul. Testowa 1, 00-001 Testowo',
      pracodawca: 'Fikcyjna Sp. z o.o.',
      stanowisko: 'Specjalista',
      okresWypowiedzenia: '1 miesiąc',
      miejscowosc: 'Testowo',
      podpis: 'Jan Testowy',
    };
    for (const [id, value] of Object.entries(values)) await page.locator(`#f-${id}`).fill(value);
    await page.locator('#f-rodzajUmowy').selectOption({ index: 1 });
    await page.locator('#f-dataZawarcia').fill('2024-01-15');
    await page.locator('#f-data').fill('2026-12-09');
    await page.getByRole('checkbox', { name: /Rozumiem, że to wyłącznie wzór/i }).check();

    await page.evaluate(() => {
      window.__originalCreateObjectURL = URL.createObjectURL;
      URL.createObjectURL = () => {
        throw new Error('symulowany błąd');
      };
    });
    await page.getByRole('button', { name: 'Eksport DOCX' }).click();
    const alert = page.locator('.error-box[role="alert"]').filter({ hasText: /Nie udało się wygenerować pliku DOCX/i });
    await expect(alert).toBeVisible();
    await expect(page.getByLabel('Imię i nazwisko')).toHaveValue('Jan Testowy');
    await page.evaluate(() => {
      URL.createObjectURL = window.__originalCreateObjectURL;
    });
    const download = page.waitForEvent('download');
    await alert.getByRole('button', { name: 'Ponów eksport' }).click();
    await expect((await download).suggestedFilename()).toMatch(/\.docx$/);
  });
});

declare global {
  interface Window {
    __originalCreateObjectURL: typeof URL.createObjectURL;
  }
}
