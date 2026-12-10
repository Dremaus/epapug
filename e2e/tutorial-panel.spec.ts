import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

async function acceptDisclaimer(page: Page) {
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible().catch(() => false)) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }
}

async function fillTemplate(page: Page) {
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
}

const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

test.describe('Panel samouczka', () => {
  test('5 zadań odhacza się prawdziwymi akcjami, postęp przetrwa reload i reset', async ({ page, context }) => {
    test.setTimeout(180_000);
    const violations: unknown[] = [];
    await page.addInitScript(() => {
      window.__csp = [];
      document.addEventListener('securitypolicyviolation', (event) => {
        window.__csp.push({ directive: event.effectiveDirective, blocked: event.blockedURI });
      });
    });
    context.on('page', (popup) => void popup.close());

    await page.goto('/');
    await acceptDisclaimer(page);
    const toggle = page.getByRole('button', { name: 'Samouczek' });
    await expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const panel = page.locator('#tutorial-panel');
    await expect(panel).toBeVisible();
    await expect(panel).toContainText('0 z 5');

    // 1. Wyszukaj artykuł 415.
    await panel.getByRole('button', { name: 'Pokaż mi' }).nth(0).click();
    await expect(page).toHaveURL(/\/szukaj\?q=art\.%20415%20kc/);
    const searchForm = page.locator('[data-tour="search-form"]');
    await expect(searchForm).toBeFocused();
    await expect(searchForm).toHaveClass(/tutorial-highlight/);
    await page.keyboard.press('Escape');
    await expect(searchForm).not.toHaveClass(/tutorial-highlight/);
    await expect(panel.getByRole('button', { name: 'Pokaż mi' }).nth(0)).toBeFocused();
    await panel.getByRole('button', { name: 'Pokaż mi' }).nth(0).click();
    await page.getByRole('searchbox').first().press('Enter');
    await expect(panel).toContainText('1 z 5');

    // 2. Otwórz źródło przepisu.
    await panel.getByRole('button', { name: 'Pokaż mi' }).nth(1).click();
    const source = page.locator('[data-tour="act-source"]');
    await expect(source).toBeFocused();
    await expect(source).toHaveClass(/tutorial-highlight/);
    await source.click();
    await expect(panel).toContainText('2 z 5');

    // 3. Otwórz przewodnik.
    await panel.getByRole('button', { name: 'Pokaż mi' }).nth(2).click();
    await expect(page).toHaveURL(/\/procedury\/sprzeciw-mandat/);
    await expect(panel).toContainText('3 z 5');

    // 4. Policz termin.
    await panel.getByRole('button', { name: 'Pokaż mi' }).nth(3).click();
    await page.locator('#start-date').fill('2026-12-05');
    await page.locator('#amount').fill('14');
    await page.getByRole('button', { name: 'Oblicz termin' }).click();
    await expect(panel).toContainText('4 z 5');

    // 5. Przygotuj wzór do eksportu.
    await panel.getByRole('button', { name: 'Pokaż mi' }).nth(4).click();
    await fillTemplate(page);
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Eksport DOCX' }).click();
    await download;
    await expect(panel).toContainText('5 z 5');
    await expect(panel.getByText(/Wszystkie zadania zrobione/i)).toBeVisible();

    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('epapug.tutorial.v1') ?? '{}'));
    expect(stored.done).toHaveLength(5);
    expect(Object.keys(stored).sort()).toEqual(['dismissed', 'done']);
    expect(violations).toEqual([]);

    await page.reload();
    await acceptDisclaimer(page);
    await page.getByRole('button', { name: 'Samouczek' }).click();
    await expect(page.locator('#tutorial-panel')).toContainText('5 z 5');
    await page.locator('#tutorial-panel').getByRole('button', { name: 'Zacznij od nowa' }).click();
    await expect(page.locator('#tutorial-panel')).toContainText('0 z 5');

    await page.locator('#tutorial-panel').getByRole('button', { name: 'Ukryj' }).click();
    await expect(page.locator('#tutorial-panel')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Samouczek' })).toHaveAttribute('aria-expanded', 'false');
    await page.getByRole('button', { name: 'Samouczek' }).click();
    await expect(page.locator('#tutorial-panel')).toBeVisible();

    expect(await page.evaluate(() => window.__csp)).toEqual([]);
  });

  test('axe 0, 320 px bez zasłoniętego nagłówka, panel ukryty w druku', async ({ page }) => {
    await page.goto('/');
    await acceptDisclaimer(page);
    await page.getByRole('button', { name: 'Samouczek' }).click();
    await page.locator('#tutorial-panel').getByRole('button', { name: 'Pokaż mi' }).first().click();
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.emulateMedia({ colorScheme: 'light' });
    const light = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(light.violations, JSON.stringify(light.violations, null, 2)).toEqual([]);

    await page.setViewportSize({ width: 320, height: 800 });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.locator('#tutorial-panel').getByRole('button', { name: 'Pokaż mi' }).first().click();
    const dark = await new AxeBuilder({ page }).withTags(TAGS).analyze();
    expect(dark.violations, JSON.stringify(dark.violations, null, 2)).toEqual([]);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    const boxes = await page.evaluate(() => {
      const header = document.querySelector('.site-header') as HTMLElement | null;
      const panel = document.querySelector('#tutorial-panel')?.getBoundingClientRect();
      return {
        headerHeight: header?.offsetHeight ?? 0,
        panelTop: (panel?.top ?? 0) + window.scrollY,
      };
    });
    expect(boxes.panelTop).toBeGreaterThanOrEqual(boxes.headerHeight - 1);
    const anchorRect = await page.locator('[data-tour="search-form"]').evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return { top: rect.top, bottom: rect.bottom, viewport: window.innerHeight };
    });
    expect(anchorRect.top).toBeGreaterThanOrEqual(0);
    expect(anchorRect.bottom).toBeLessThanOrEqual(anchorRect.viewport);

    await page.emulateMedia({ media: 'print' });
    expect(await page.locator('#tutorial-panel').evaluate((el) => getComputedStyle(el).display)).toBe('none');
    const highlighted = page.locator('[data-tour="search-form"]');
    if (await highlighted.evaluate((el) => el.classList.contains('tutorial-highlight'))) {
      expect(await highlighted.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('none');
    }
  });

  test('320 i 375 px: tylko bieżące zadanie, wyszukiwarka w pierwszym ekranie, klawiatura', async ({ browser }) => {
    for (const width of [320, 375]) {
      const context = await browser.newContext({ viewport: { width, height: 800 } });
      await context.addInitScript(() => {
        window.__csp = [];
        document.addEventListener('securitypolicyviolation', (event) => {
          window.__csp.push({ directive: event.effectiveDirective, blocked: event.blockedURI });
        });
      });
      const page = await context.newPage();
      await page.goto('/');
      await acceptDisclaimer(page);
      await page.getByRole('heading', { name: /Prawo pokazane/i }).waitFor();
      const toggle = page.getByRole('button', { name: 'Samouczek' });
      await toggle.click();
      const panel = page.locator('#tutorial-panel');
      await expect(panel.locator('.tutorial-step:visible')).toHaveCount(1);
      const formRect = await page.locator('#q-main').evaluate((el) => {
        const rect = el.getBoundingClientRect();
        return { top: rect.top, bottom: rect.bottom, viewport: window.innerHeight };
      });
      expect(formRect.top).toBeGreaterThanOrEqual(0);
      expect(formRect.bottom).toBeLessThanOrEqual(formRect.viewport);

      const showAll = panel.locator('.tutorial-show-all');
      await expect(showAll).toHaveText('Pokaż wszystkie zadania');
      await expect(showAll).toHaveAttribute('aria-expanded', 'false');
      const showAllBox = await showAll.boundingBox();
      expect(showAllBox?.height ?? 0).toBeGreaterThanOrEqual(24);
      await showAll.click();
      await expect(showAll).toHaveAttribute('aria-expanded', 'true');
      await expect(showAll).toHaveText('Pokaż bieżące zadanie');
      await expect(panel.locator('.tutorial-step:visible')).toHaveCount(5);
      await showAll.click();
      await expect(panel.locator('.tutorial-step:visible')).toHaveCount(1);

      await toggle.focus();
      await page.keyboard.press('Tab');
      await expect(page.getByRole('button', { name: 'Ukryj' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(panel.getByRole('button', { name: 'Pokaż wszystkie zadania' })).toBeFocused();
      await page.keyboard.press('Tab');
      await expect(panel.getByRole('button', { name: 'Pokaż mi' })).toBeFocused();

      const light = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(light.violations, JSON.stringify(light.violations, null, 2)).toEqual([]);
      await page.emulateMedia({ colorScheme: 'dark' });
      const dark = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(dark.violations, JSON.stringify(dark.violations, null, 2)).toEqual([]);
      expect(await page.evaluate(() => window.__csp)).toEqual([]);
      await context.close();
    }
  });

  test('prefers-reduced-motion: przewijanie bez smooth', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce', viewport: { width: 375, height: 780 } });
    await context.addInitScript(() => {
      window.__scrollBehaviors = [];
      const original = HTMLElement.prototype.scrollIntoView;
      HTMLElement.prototype.scrollIntoView = function (options?: boolean | ScrollIntoViewOptions) {
        window.__scrollBehaviors.push(typeof options === 'object' ? options?.behavior : undefined);
        return original.call(this, options);
      };
    });
    const page = await context.newPage();
    await page.goto('/');
    await acceptDisclaimer(page);
    await page.getByRole('button', { name: 'Samouczek' }).click();
    await page.locator('#tutorial-panel').getByRole('button', { name: 'Pokaż mi' }).first().click();
    await expect(page.locator('[data-tour="search-form"]')).toBeFocused();
    expect(await page.evaluate(() => window.__scrollBehaviors)).toContain('auto');
    await context.close();
  });
});

declare global {
  interface Window {
    __csp: { directive: string; blocked: string }[];
    __scrollBehaviors: (ScrollBehavior | undefined)[];
  }
}
