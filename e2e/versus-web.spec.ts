import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

const valid = {
  outcome: 'ok',
  stateDate: '2025-11-03',
  answer:
    'Stan prawny: 2025-11-03. To informacja prawna, nie porada. Przepis normuje postępowanie przed organami administracji publicznej [1].',
  citations: [
    {
      actSlug: 'kpa',
      article: '1',
      stateDate: '2025-11-03',
      fragment: 'Kodeks postępowania administracyjnego normuje'
    }
  ],
  candidates: [
    {
      actSlug: 'kpa',
      article: '1',
      segmentId: 'kpa:1',
      label: 'art. 1 Kodeks postępowania administracyjnego'
    }
  ]
};

async function mock(page: import('@playwright/test').Page, body: unknown, status = 200) {
  await page.route('**/api/versus/epapug', (route) =>
    route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(body) })
  );
}

async function ask(page: import('@playwright/test').Page, question = 'Chcę informacji o postępowaniu administracyjnym') {
  await page.goto('/zapytaj');
  await page.getByLabel('Czego dotyczy sprawa?').fill(question);
  await page.getByRole('button', { name: 'Zapytaj' }).click();
}

const PANEL_BUILD = process.env.VITE_VERSUS_WEB_ENABLED === 'true';

test.describe('panel Versus w SPA (build z flagą)', () => {
  test.beforeEach(async ({ page }) => {
    test.skip(!PANEL_BUILD, 'panel Zapytaj wyłączony w tym buildzie (VITE_VERSUS_WEB_ENABLED != true)');
    await acceptDisclaimer(page);
    await page.goto('/zapytaj');
  });

  test('poprawna odpowiedź pokazuje AI, stan prawny i link do cytatu', async ({ page }) => {
    await mock(page, valid);
    await ask(page);
    await expect(page.getByText('Odpowiedź AI')).toBeVisible();
    await expect(page.getByText(/Stan prawny:/)).toBeVisible();
    await expect(page.getByText(/nie porada prawna/i).first()).toBeVisible();
    await expect(page.getByRole('link', { name: 'kpa art. 1', exact: true })).toHaveAttribute('href', '/akty/kpa#art-1');
    await expect(page.getByRole('link', { name: /Cytat 1: kpa art\. 1/i })).toHaveAttribute('href', '/akty/kpa#art-1');
    await expect(page.getByRole('link', { name: /art\. 1 Kodeks postępowania administracyjnego/i }).first()).toHaveAttribute(
      'href',
      '/akty/kpa#art-1'
    );
  });

  test('zmyślony cytat kończy się odmową i linkiem do wyszukiwarki', async ({ page }) => {
    await mock(page, { ...valid, citations: [{ ...valid.citations[0], article: '999' }] });
    await ask(page);
    await expect(page.getByText(/Nie mogę bezpiecznie odtworzyć odpowiedzi/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /Szukaj „/i })).toBeVisible();
  });

  test('odmowa Versus pokazuje stan prawny, kandydatów i nie psuje wyszukiwarki', async ({ page }) => {
    await mock(page, {
      outcome: 'refused',
      stateDate: '2025-11-03',
      reason: 'no_source',
      message: 'Brak źródła. Proponuję artykuł z korpusu.',
      candidates: [
        {
          actSlug: 'kpa',
          article: '1',
          segmentId: 'kpa:1',
          label: 'art. 1 Kodeks postępowania administracyjnego'
        }
      ]
    });
    await ask(page);
    await expect(page.getByText(/Brak źródła/i)).toBeVisible();
    await expect(page.getByText(/Stan prawny: 03\.11\.2025/i)).toBeVisible();
    await expect(page.getByRole('link', { name: /art\. 1 Kodeks postępowania administracyjnego/i })).toHaveAttribute(
      'href',
      '/akty/kpa#art-1'
    );
    await page.getByRole('link', { name: 'Wyszukiwarka' }).click();
    await expect(page).toHaveURL(/\/szukaj/);
  });

  test('timeout Versus pokazuje komunikat o braku odpowiedzi', async ({ page }) => {
    await page.route('**/api/versus/epapug', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(valid) });
    });
    await ask(page);
    await expect(page.getByRole('alert').getByText(/Versus nie odpowiada/i)).toBeVisible();
  });

  test('brak Versus nie blokuje wyszukiwarki ani wzorów', async ({ page }) => {
    await page.route('**/api/versus/epapug', (route) => route.abort());
    await ask(page);
    await expect(page.getByRole('alert').getByText(/Versus nie odpowiada/i)).toBeVisible();
    await page.getByRole('link', { name: 'Katalog wzorów' }).click();
    await expect(page).toHaveURL(/\/katalog-pism/);
  });

  test('axe i mobilny układ panelu bez poziomego przewijania', async ({ page }) => {
    await mock(page, valid);
    await page.setViewportSize({ width: 360, height: 780 });
    await page.goto('/zapytaj');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
