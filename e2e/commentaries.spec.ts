import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

test.describe('komentarze do artykułów', () => {
  test('artykuł z konkretnym źródłem pokazuje cytat i ograniczenia', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/akty/kp#art-30');

    const article = page.locator('#art-30');
    await expect(article.getByText(/Komentarz ekspercki/)).toBeVisible();
    await article.getByText('Komentarz i źródła').click();
    await expect(article.getByRole('link', { name: 'Otwórz źródło' }).first()).toBeVisible();
    await expect(article.getByText(/Ograniczenia:/).first()).toBeVisible();
  });

  test('artykuł z komentarzem otwartym pokazuje treść i licencję', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/akty/kk#art-148');

    const article = page.locator('#art-148');
    await expect(article.getByText(/Komentarz otwarty/).first()).toBeVisible();
    await article.getByText('Komentarz i źródła').click();
    await expect(article.getByText(/Artykuł 148 otwiera rozdział XIX/)).toBeVisible();
    await expect(article.getByRole('link', { name: 'Licencja Apache-2.0' })).toBeVisible();
  });

  test('artykuł bez żadnego komentarza jawnie pokazuje lukę', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/akty/kk#art-178c');

    const article = page.locator('#art-178c');
    await expect(article.getByText(/Brak komentarza/)).toBeVisible();
    await article.getByText('Komentarz i źródła').click();
    await expect(article.getByText(/To luka w pokryciu/)).toBeVisible();
    await expect(article.getByRole('link', { name: 'Jak działa warstwa komentarzy' })).toHaveAttribute(
      'href',
      '/komentarze'
    );
  });

  test('strona pokrycia komentarzy pokazuje liczby i metodykę', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/komentarze');

    await expect(page.getByRole('heading', { level: 1, name: /Komentarz do każdego artykułu/ })).toBeVisible();
    await expect(page.getByText(/Dwie warstwy, nie jedna jakość/)).toBeVisible();
    await expect(page.getByText(/artykułów z komentarzem otwartym/)).toBeVisible();
    await expect(page.getByRole('link', { name: 'Kodeks cywilny' }).first()).toBeVisible();
    await expect(page.locator('.missing-list li')).toHaveCount(29);
    await expect(page.getByRole('link', { name: 'Kodeks karny, art. 178c' })).toHaveAttribute(
      'href',
      '/akty/kk#art-178c'
    );
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(overflow).toBeLessThanOrEqual(1);
  });

  test('axe: strona komentarzy', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/komentarze');
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
  });
});
