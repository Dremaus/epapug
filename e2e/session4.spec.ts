import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: import('@playwright/test').Page) {
  await page.goto('/');
  await page.getByRole('checkbox').check();
  await page.getByRole('button', { name: 'Kontynuuj' }).click();
  await expect(page.getByRole('dialog')).toBeHidden();
}

test.describe('sesja 4 — scalenie, przegląd, stan korpusu, katalog', () => {
  test('stare id wzoru przekierowuje do następcy', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/wzory/odwolanie-decyzja');
    await expect(page).toHaveURL(/\/wzory\/adm-odwolanie-od-decyzji$/);
    await expect(page.getByRole('heading', { level: 1, name: /Odwołanie od decyzji administracyjnej/ })).toBeVisible();
  });

  test('wzór pokazuje status przeglądu i datę stanu korpusu', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/wzory/rod-zaprzeczenie-ojcostwa');
    const prov = page.getByRole('region', { name: 'Pochodzenie wzoru' });
    await expect(prov.getByText('nieprzejrzany przez prawnika')).toBeVisible();
    await expect(prov.getByText(/Dz\.U\. 2026 poz\. 236, stan prawny z 2026-02-19/)).toBeVisible();
    await expect(page.getByRole('alert').filter({ hasText: '112' }).first()).toBeVisible();
    await expect(page.locator('.meta-table').getByText(/w ciągu roku od dnia, w którym dowiedział się/)).toBeVisible();
  });

  test('wzór pokazuje kontekst orzeczniczy albo jawny brak', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/wzory/etpc-szkic-skargi');
    await expect(page.getByRole('heading', { name: 'Opisane rozstrzygnięcia' })).toBeVisible();
    await expect(page.getByText(/W\.W\. przeciwko Polsce/).first()).toBeVisible();
    await expect(page.getByText(/Nie są przeglądem tego wzoru/)).toBeVisible();

    await page.goto('/wzory/rod-zmiana-alimentow');
    await expect(page.getByText(/Sąd Rejonowy w Lipsku III RC 5\/24/)).toBeVisible();

    await page.goto('/wzory/karne-warunkowe-zwolnienie');
    await expect(page.getByText(/III Kow 543\/18/).first()).toBeVisible();
    await expect(page.getByText(/III Kow 1984\/13/).first()).toBeVisible();

    await page.goto('/wzory/rod-pozew-alimenty');
    await expect(page.getByText(/Brak opisanych publicznych rozstrzygnięć/)).toBeVisible();
  });

  test('wzór ma drukowaną kartę „Przed złożeniem”', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/wzory/karne-warunkowe-zwolnienie');
    const card = page.locator('.print-only').filter({ hasText: 'Przed złożeniem — karta kontrolna' });
    await expect(card).toBeAttached();
    await expect(card).toContainText(/Sąd penitencjarny/);
    await expect(card).toContainText(/ePapug nie składa pisma/);
  });

  test('katalog jest pogrupowany po kategorii; filtr przeglądu działa', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/katalog-pism');
    await expect(page.getByRole('heading', { level: 2, name: /^Karne/ })).toBeVisible();
    await expect(page.getByRole('heading', { level: 2, name: /^Podatki/ })).toBeVisible();
    await expect(page.locator('.catalog-item').first()).toBeHidden();
    await page.getByText(/^Wzory: podatki/).click();
    await expect(page.getByRole('link', { name: 'Ponaglenie organu podatkowego (niezałatwienie sprawy w terminie)' })).toBeVisible();
    await page.getByLabel('Przegląd prawnika').selectOption('przejrzany');
    await expect(page).toHaveURL(/przeglad=przejrzany/);
    await expect(page.getByRole('heading', { name: 'Brak wzorów dla tych filtrów' })).toBeVisible();
  });

  test('nowa procedura partii 4 prowadzi do wzorów', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.goto('/procedury/gosp-wspolnik-spzoo');
    await expect(page.getByRole('heading', { level: 1, name: /Prawa wspólnika sp\. z o\.o\./ })).toBeVisible();
    await page.getByRole('link', { name: /Pozew o uchylenie uchwały wspólników/ }).first().click();
    await expect(page.getByRole('heading', { level: 1, name: /uchylenie uchwały/ })).toBeVisible();
  });
});

test.describe('dostępność WCAG 2.2 AA — sesja 4', () => {
  for (const [name, path] of [
    ['katalog grupowany', '/katalog-pism'],
    ['katalog — filtr przeglądu', '/katalog-pism?przeglad=nieprzejrzany&kategoria=Podatki'],
    ['wzór rodzinny partii 4', '/wzory/rod-podzial-majatku'],
    ['wzór gospodarczy partii 4', '/wzory/biz-pp-sprzeciw-kontrola'],
    ['procedura partii 4', '/procedury/pod-postepowanie-srodki']
  ] as const) {
    test(`axe: ${name}`, async ({ page }) => {
      await acceptDisclaimer(page);
      await page.goto(path);
      await page.waitForLoadState('networkidle');
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([]);
    });
  }
});
