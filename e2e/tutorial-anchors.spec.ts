import { test, expect, type Page } from '@playwright/test';
import { inflateRawSync } from 'node:zlib';
import { TUTORIAL_STEPS } from '../src/tutorial/steps';

function docxDocumentXml(buffer: Buffer): string {
  let offset = 0;
  while (offset + 30 <= buffer.length) {
    if (buffer.readUInt32LE(offset) !== 0x04034b50) {
      offset += 1;
      continue;
    }
    const flags = buffer.readUInt16LE(offset + 6);
    const method = buffer.readUInt16LE(offset + 8);
    const compressed = buffer.readUInt32LE(offset + 18);
    const nameLength = buffer.readUInt16LE(offset + 26);
    const extraLength = buffer.readUInt16LE(offset + 28);
    const name = buffer.toString('utf8', offset + 30, offset + 30 + nameLength);
    const dataStart = offset + 30 + nameLength + extraLength;
    if (flags & 0x08) throw new Error('DOCX: nieobsługiwany data descriptor');
    if (name === 'word/document.xml') {
      const data = buffer.subarray(dataStart, dataStart + compressed);
      const xml = method === 8 ? inflateRawSync(data) : data;
      return xml.toString('utf8');
    }
    offset = dataStart + compressed;
  }
  throw new Error('DOCX: brak word/document.xml');
}

async function acceptDisclaimer(page: Page) {
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible().catch(() => false)) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }
}

test.describe('Samouczek — plik kroków i kotwice', () => {
  test('kroki spełniają model i limity tekstów', () => {
    expect(TUTORIAL_STEPS.length).toBeGreaterThanOrEqual(3);
    expect(TUTORIAL_STEPS.length).toBeLessThanOrEqual(5);
    expect(new Set(TUTORIAL_STEPS.map((step) => step.id)).size).toBe(TUTORIAL_STEPS.length);
    for (const step of TUTORIAL_STEPS) {
      expect(step.id).toMatch(/^[a-z0-9-]+$/);
      expect(step.title.length).toBeLessThanOrEqual(40);
      expect(step.why.length).toBeLessThanOrEqual(120);
      expect(step.anchor).toMatch(/^[a-z0-9-]+$/);
      expect(step.route.startsWith('/')).toBe(true);
      expect(step.route.startsWith('//')).toBe(false);
      expect(step.doneWhen).toMatch(/^[a-z0-9_]+$/);
    }
  });

  for (const step of TUTORIAL_STEPS) {
    test(`kotwica ${step.anchor} istnieje na ${step.route}`, async ({ page }) => {
      await page.goto(step.route);
      await acceptDisclaimer(page);
      await expect(page.locator(`[data-tour="${step.anchor}"]`)).toBeVisible();
      expect(await page.locator(`[data-tour="${step.anchor}"]`).count()).toBe(1);
    });
  }
});

test.describe('Samouczek nie trafia do eksportu', () => {
  test('panel i podświetlenie są ukryte w druku i nie zmieniają DOCX', async ({ page }) => {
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

    async function exportBuffer(): Promise<Buffer> {
      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Eksport DOCX' }).click();
      const download = await downloadPromise;
      const stream = await download.createReadStream();
      const chunks: Buffer[] = [];
      for await (const chunk of stream) chunks.push(Buffer.from(chunk));
      return Buffer.concat(chunks);
    }

    const before = await exportBuffer();

    await page.evaluate(() => {
      const panel = document.createElement('section');
      panel.setAttribute('data-tour-panel', '');
      panel.textContent = 'SAMOUCZEK-TEST-MARKER';
      const highlight = document.createElement('div');
      highlight.setAttribute('data-tour-highlight', '');
      highlight.textContent = 'PODSWIETLENIE-TEST-MARKER';
      document.body.append(panel, highlight);
    });

    await page.emulateMedia({ media: 'print' });
    expect(await page.locator('[data-tour-panel]').evaluate((el) => getComputedStyle(el).display)).toBe('none');
    expect(await page.locator('[data-tour-highlight]').evaluate((el) => getComputedStyle(el).display)).toBe('none');
    await page.emulateMedia({ media: 'screen' });

    const after = await exportBuffer();
    const xmlBefore = docxDocumentXml(before);
    const xmlAfter = docxDocumentXml(after);
    expect(xmlAfter).toBe(xmlBefore);
    expect(xmlAfter).not.toContain('SAMOUCZEK');
    expect(xmlAfter).not.toContain('PODSWIETLENIE');
  });
});
