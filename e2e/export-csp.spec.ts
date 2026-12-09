import { test, expect, type Page } from '@playwright/test';

async function acceptDisclaimer(page: Page) {
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible().catch(() => false)) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }
}

async function cspEvents(page: Page) {
  return page.evaluate(() => window.__csp ?? []);
}

test.describe('Eksport i podgląd PDF pod CSP style-src self', () => {
  test.beforeEach(async ({ page }) => {
    await page.addInitScript(() => {
      window.__csp = [];
      document.addEventListener('securitypolicyviolation', (event) => {
        window.__csp.push({ directive: event.effectiveDirective, blocked: event.blockedURI, sample: event.sample });
      });
    });
  });

  test('DOCX i druk/PDF generują się bez naruszeń CSP', async ({ page }) => {
    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));

    await page.goto('/wzory/praca-wypowiedzenie-pracownika', { waitUntil: 'networkidle' });
    await acceptDisclaimer(page);

    const values: Record<string, string> = {
      imieNazwisko: 'Jan Testowy',
      adres: 'ul. Testowa 1, 00-001 Testowo',
      pracodawca: 'Fikcyjna Sp. z o.o., ul. Przykładowa 2, 00-002 Testowo',
      stanowisko: 'Specjalista ds. testów',
      okresWypowiedzenia: '1 miesiąc',
      miejscowosc: 'Testowo',
      podpis: 'Jan Testowy',
    };
    for (const [id, value] of Object.entries(values)) {
      await page.locator(`#f-${id}`).fill(value);
    }
    await page.locator('#f-rodzajUmowy').selectOption({ index: 1 });
    await page.locator('#f-dataZawarcia').fill('2024-01-15');
    await page.locator('#f-data').fill('2026-12-09');
    await page.getByRole('checkbox', { name: /Rozumiem, że to wyłącznie wzór/i }).check();

    const docx = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Eksport DOCX' }).click();
    const download = await docx;
    expect(download.suggestedFilename()).toMatch(/\.docx$/);
    const stream = await download.createReadStream();
    let bytes = 0;
    for await (const chunk of stream) bytes += chunk.length;
    expect(bytes).toBeGreaterThan(1000);

    await page.evaluate(() => {
      window.__printed = 0;
      window.print = () => {
        window.__printed += 1;
      };
    });
    await page.getByRole('button', { name: 'Drukuj / PDF' }).click();
    expect(await page.evaluate(() => window.__printed)).toBe(1);

    expect(await cspEvents(page)).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });

  test('PDF w Moich sprawach czyta się przez pdfjs bez naruszeń CSP', async ({ page, browser }) => {
    const pdfPage = await browser.newPage();
    await pdfPage.setContent('<p>Jan Testowy — fikcyjne pismo testowe do analizy PDF.</p>');
    const pdf = await pdfPage.pdf({ format: 'A4' });
    await pdfPage.close();

    const consoleErrors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    page.on('pageerror', (error) => consoleErrors.push(error.message));

    await page.goto('/sprawy', { waitUntil: 'networkidle' });
    await acceptDisclaimer(page);
    await page.getByLabel(/Hasło \(min\. 8 znaków\)/).fill('Test12345!');
    await page.getByLabel('Powtórz hasło').fill('Test12345!');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await expect(page.getByRole('heading', { name: 'Dodaj sprawę' })).toBeVisible();

    await page.getByLabel('Nazwa sprawy *').fill('Sprawa testowa');
    await page.locator('#case-files').setInputFiles({
      name: 'pismo-testowe.pdf',
      mimeType: 'application/pdf',
      buffer: pdf,
    });
    await expect(page.getByText(/Wstępna analiza:/i)).toBeVisible({ timeout: 20_000 });
    await expect(page.getByText(/Odczytano plik lokalnie/i)).toBeVisible();
    await expect(page.getByText('pismo-testowe.pdf')).toBeVisible();

    expect(await cspEvents(page)).toEqual([]);
    expect(consoleErrors).toEqual([]);
  });
});

declare global {
  interface Window {
    __csp: { directive: string; blocked: string; sample: string }[];
    __printed: number;
  }
}
