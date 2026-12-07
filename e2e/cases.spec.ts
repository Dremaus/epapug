import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';
import { Document, Packer, Paragraph, TextRun } from 'docx';
import { PDFDocument, StandardFonts } from 'pdf-lib';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

test.describe('Moje sprawy — pliki i wstępna analiza', () => {
  test('plik tekstowy daje analizę, możliwe kroki i zastrzeżenie', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await expect(page.getByRole('heading', { name: 'Dodaj sprawę' })).toBeVisible();

    await page.getByLabel(/Nazwa sprawy/).fill('Wezwanie od firmy');
    await page.getByLabel(/Termin/).fill('2026-12-20');
    await page.getByLabel(/^Notatka$/).fill('Zachować potwierdzenie nadania');
    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'wezwanie.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from(
        'Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni od doręczenia. Pismo z dnia 12.03.2026.'
      )
    });

    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/)).toBeVisible();
    await expect(page.getByText(/To tylko informacja, nie porada prawna/).first()).toBeVisible();
    await expect(page.getByText(/1 200 zł/).first()).toBeVisible();
    await expect(page.getByText(/Możliwe kolejne kroki/)).toBeVisible();

    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();
    await expect(page.getByText(/Pliki: wezwanie.txt/).first()).toBeVisible();
    await expect(page.getByRole('button', { name: /Drukuj spraw/ })).toBeVisible();
    const printCard = page.locator('.print-only').filter({ hasText: 'Karta sprawy: Wezwanie od firmy' });
    await expect(printCard).toBeHidden();

    await page.emulateMedia({ media: 'print' });
    await expect(printCard).toBeVisible();
    await expect(printCard.getByText('Termin: 2026-12-20')).toBeVisible();
    await expect(printCard.getByText('Notatka: Zachować potwierdzenie nadania')).toBeVisible();
    await expect(page.locator('li .no-print').first()).toBeHidden();
    await expect(page.getByRole('heading', { name: 'Dodaj sprawę' })).toBeHidden();
    await expect(page.getByRole('button', { name: /Drukuj spraw/ })).toBeHidden();
  });

  test('ręczny wybór typu pisma działa, gdy automat się myli', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    await page.getByLabel(/Typ pisma/).selectOption('skarga-do-uodo');
    await page.getByLabel(/Wklej treść pisma/).fill('Skarga na przetwarzanie danych osobowych przez administratora.');
    await page.getByRole('button', { name: 'Analizuj tekst' }).click();

    await expect(page.getByText(/Wstępna analiza: Skarga do UODO/)).toBeVisible();
    await expect(page.getByText(/Obszar: RODO/)).toBeVisible();
  });

  test('plik DOCX jest czytany lokalnie i analizowany', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    const doc = new Document({
      sections: [
        {
          children: [
            new Paragraph({
              children: [new TextRun('Wezwanie do zaplaty kwoty 1200 zl w terminie 7 dni.')]
            })
          ]
        }
      ]
    });
    const buffer = await Packer.toBuffer(doc);

    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'wezwanie.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      buffer
    });

    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/)).toBeVisible();
    await expect(page.getByText(/\(docx\)/)).toBeVisible();
    await expect(page.getByText(/To tylko informacja, nie porada prawna/).first()).toBeVisible();
  });

  test('DOCX bez tekstu pokazuje jawny komunikat', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    const doc = new Document({ sections: [{ children: [new Paragraph(' ')] }] });
    const buffer = await Packer.toBuffer(doc);

    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'pusty.docx',
      mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      buffer
    });

    await expect(page.getByText(/DOCX nie zawiera tekstu/)).toBeVisible();
    await expect(page.getByText(/Wstępna analiza/)).toHaveCount(0);
  });

  test('plik PDF jest czytany lokalnie i analizowany', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    const pdf = await PDFDocument.create();
    const pdfPage = pdf.addPage([595, 842]);
    const font = await pdf.embedFont(StandardFonts.Helvetica);
    pdfPage.drawText('Wezwanie do zaplaty kwoty 1200 zl w terminie 7 dni.', {
      x: 50,
      y: 780,
      size: 12,
      font
    });
    const bytes = await pdf.save();

    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'wezwanie.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(bytes)
    });

    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/)).toBeVisible();
    await expect(page.getByText(/\(pdf\)/)).toBeVisible();
    await expect(page.getByText(/To tylko informacja, nie porada prawna/).first()).toBeVisible();
  });

  test('PDF bez warstwy tekstowej pokazuje jawne ograniczenie', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    const pdf = await PDFDocument.create();
    pdf.addPage([595, 842]);
    const bytes = await pdf.save();

    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'skan.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from(bytes)
    });

    await expect(page.getByText(/PDF nie zawiera tekstu/)).toBeVisible();
    await expect(page.getByText(/Wstępna analiza/)).toHaveCount(0);
  });

  test('obraz bez OCR pokazuje ograniczenie, a wklejona treść daje analizę', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'skan.png',
      mimeType: 'image/png',
      buffer: Buffer.from([0x89, 0x50, 0x4e, 0x47])
    });

    await expect(page.getByText(/Nie odczytujemy tekstu z obrazów/)).toBeVisible();
    await expect(page.getByText(/Wstępna analiza/)).toHaveCount(0);

    await page.getByLabel(/Wklej treść pisma/).fill(
      'Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni od doręczenia.'
    );
    await page.getByRole('button', { name: 'Analizuj tekst' }).click();
    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/)).toBeVisible();
    await expect(page.getByText(/To tylko informacja, nie porada prawna/).first()).toBeVisible();
  });

  test('złe hasło nie odsłania spraw, dobre odblokowuje sejf', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa poufna');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();

    await page.reload();
    await expect(page.getByRole('heading', { name: 'Odblokuj sejf' })).toBeVisible();
    await expect(page.getByText(/Sprawa poufna/)).toHaveCount(0);

    await page.getByLabel(/^Hasło$/).fill('zle-haslo-123');
    await page.getByRole('button', { name: 'Odblokuj' }).click();
    await expect(page.getByRole('alert')).toContainText(/Sprawdź hasło/);
    await expect(page.getByText(/Sprawa poufna/)).toHaveCount(0);

    await page.getByLabel(/^Hasło$/).fill('testpass123');
    await page.getByRole('button', { name: 'Odblokuj' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();
    await expect(page.getByText(/Sprawa poufna/).first()).toBeVisible();
  });

  test('eksport spraw jest zaszyfrowany i nie zawiera tytułu', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa poufna');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();

    const downloadPromise = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Eksport zaszyfrowany' }).click();
    const download = await downloadPromise;
    const filePath = await download.path();
    expect(filePath).toBeTruthy();
    const content = readFileSync(filePath as string, 'utf8');

    expect(content).toContain('"type": "encrypted-cases"');
    expect(content).toContain('"ciphertext"');
    expect(content).not.toContain('Sprawa poufna');
  });

  test('usunięcie sprawy i sejfu czyści dane', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa pierwsza');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();
    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa druga');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(2\)/)).toBeVisible();

    await page.getByRole('button', { name: 'Usuń sprawę Sprawa pierwsza' }).click();
    await expect(page.getByText(/Zapisane sprawy \(2\)/)).toBeVisible();

    page.once('dialog', (dialog) => dialog.dismiss());
    await page.getByRole('button', { name: 'Usuń sprawę Sprawa pierwsza' }).click();
    await expect(page.getByText(/Zapisane sprawy \(2\)/)).toBeVisible();

    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Usuń sprawę Sprawa pierwsza' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();
    await expect(page.getByText(/Sprawa pierwsza/)).toHaveCount(0);
    await expect(page.getByText(/Sprawa druga/).first()).toBeVisible();

    page.once('dialog', (dialog) => dialog.accept());
    await page.getByRole('button', { name: 'Usuń wszystko' }).click();
    await expect(page.getByRole('status')).toContainText(/Usunięto sejf/);
    await expect(page.getByRole('heading', { name: 'Utwórz zaszyfrowany sejf' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { name: 'Utwórz zaszyfrowany sejf' })).toBeVisible();
  });

  test('Zablokuj ukrywa sprawy bez przeładowania', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa widoczna');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Sprawa widoczna/).first()).toBeVisible();

    await page.getByLabel(/Nazwa sprawy/).fill('Szkic, który nie może wrócić');
    await page.getByRole('button', { name: 'Zablokuj' }).click();
    await expect(page.getByRole('heading', { name: 'Odblokuj sejf' })).toBeVisible();
    await expect(page.getByRole('status')).toContainText(/Sejf zablokowany/);
    await expect(page.getByText(/Sprawa widoczna/)).toHaveCount(0);
    await expect(page.getByLabel(/^Hasło$/)).toHaveValue('');

    await page.getByLabel(/^Hasło$/).fill('testpass123');
    await page.getByRole('button', { name: 'Odblokuj' }).click();
    await expect(page.getByRole('status')).toContainText(/Sejf odblokowany/);
    await expect(page.getByLabel(/Nazwa sprawy/)).toHaveValue('');
  });

  test('analiza pliku nie wysyła żądań poza aplikację', async ({ page }) => {
    const external: string[] = [];
    page.on('request', (request) => {
      const url = new URL(request.url());
      if (url.protocol.startsWith('http') && url.hostname !== '127.0.0.1' && url.hostname !== 'localhost') {
        external.push(request.url());
      }
    });

    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await page.getByLabel(/Dodaj pliki/).setInputFiles({
      name: 'wezwanie.txt',
      mimeType: 'text/plain',
      buffer: Buffer.from('Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni.')
    });
    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/)).toBeVisible();

    expect(external).toEqual([]);
  });

  test('termin, notatka i analiza przeżywają blokadę i odblokowanie', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa z terminem');
    await page.getByLabel(/Termin/).fill('2026-12-20');
    await page.getByLabel(/^Notatka$/).fill('Zachować potwierdzenie nadania');
    await page.getByLabel(/Wklej treść pisma/).fill('Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni.');
    await page.getByRole('button', { name: 'Analizuj tekst' }).click();
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();

    await page.getByRole('button', { name: 'Zablokuj' }).click();
    await page.getByLabel(/^Hasło$/).fill('testpass123');
    await page.getByRole('button', { name: 'Odblokuj' }).click();

    await expect(page.getByText(/Sprawa z terminem/).first()).toBeVisible();
    await expect(page.getByText(/Termin: 2026-12-20/).first()).toBeVisible();
    await expect(page.getByText(/Zachować potwierdzenie nadania/).first()).toBeVisible();
    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/).first()).toBeVisible();
    await page.getByText('Zapisana wklejona treść').click();
    const excerpt = page.locator('details').filter({ hasText: 'Zapisana wklejona treść' });
    await expect(excerpt.getByText(/Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni\./)).toBeVisible();
  });

  test('aplikacja nie ustawia cookies ani obcych kluczy localStorage', async ({ page, context }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa testowa');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();

    expect(await context.cookies()).toEqual([]);
    const keys = await page.evaluate(() => Object.keys(localStorage));
    expect(keys.sort()).toEqual([
      'epapug.audit',
      'epapug.cases.v1',
      'epapug.disclaimer.consent'
    ]);
  });

  test('tworzenie sejfu waliduje długość i zgodność haseł', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('krotkie');
    await page.getByLabel('Powtórz hasło').fill('krotkie');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await expect(page.getByRole('alert')).toContainText(/co najmniej 8 znaków/);

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass124');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await expect(page.getByRole('alert')).toContainText(/nie są identyczne/);
    await expect(page.getByRole('heading', { name: 'Utwórz zaszyfrowany sejf' })).toBeVisible();
  });

  test('zapis liczy analizę z aktualnej treści, nie z poprzedniej', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');
    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();

    await page.getByLabel(/Nazwa sprawy/).fill('Zmieniona treść');
    await page.getByLabel(/Wklej treść pisma/).fill('Skarga do UODO na przetwarzanie danych osobowych.');
    await page.getByRole('button', { name: 'Analizuj tekst' }).click();
    await expect(page.getByText(/Wstępna analiza: Skarga do UODO/)).toBeVisible();

    await page.getByLabel(/Wklej treść pisma/).fill('Wezwanie do zapłaty kwoty 1 200 zł w terminie 7 dni.');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();
    await page.getByRole('button', { name: 'Zablokuj' }).click();
    await page.getByLabel(/^Hasło$/).fill('testpass123');
    await page.getByRole('button', { name: 'Odblokuj' }).click();

    await expect(page.getByText(/Wstępna analiza: Wezwanie do zapłaty/).first()).toBeVisible();
    await expect(page.getByText(/Wstępna analiza: Skarga do UODO/)).toHaveCount(0);
  });

  test('axe: Moje sprawy po utworzeniu sejfu', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/sprawy');

    await page.getByLabel('Hasło (min. 8 znaków)').fill('testpass123');
    await page.getByLabel('Powtórz hasło').fill('testpass123');
    await page.getByRole('button', { name: 'Utwórz sejf' }).click();
    await expect(page.getByRole('heading', { name: 'Dodaj sprawę' })).toBeVisible();
    await page.getByLabel(/Nazwa sprawy/).fill('Sprawa axe');
    await page.getByRole('button', { name: 'Zapisz sprawę' }).click();
    await expect(page.getByText(/Zapisane sprawy \(1\)/)).toBeVisible();

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
});
