import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const LIGHT = 'rgb(246, 242, 233)';
const DARK = 'rgb(20, 22, 20)';

async function acceptDisclaimer(page: Page) {
  await page.goto('/');
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible()) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await expect(dialog).toBeHidden();
  }
}

async function theme(page: Page) {
  return page.evaluate(() => ({
    resolved: document.documentElement.getAttribute('data-theme'),
    preference: document.documentElement.getAttribute('data-theme-preference'),
    colorScheme: getComputedStyle(document.documentElement).colorScheme,
    meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
    manifest: document.querySelector('link[rel="manifest"]')?.getAttribute('href'),
    body: getComputedStyle(document.body).backgroundColor,
    stored: localStorage.getItem('epapug-theme'),
  }));
}

test.describe('motyw: cztery warianty systemu i wymuszenia', () => {
  const variants = [
    { name: 'system jasny', os: 'light' as const, stored: null, expected: 'light' as const, meta: '#f6f2e9', body: LIGHT },
    { name: 'system ciemny', os: 'dark' as const, stored: null, expected: 'dark' as const, meta: '#141614', body: DARK },
    { name: 'wymuszony jasny przy ciemnym OS', os: 'dark' as const, stored: 'light', expected: 'light' as const, meta: '#f6f2e9', body: LIGHT },
    { name: 'wymuszony ciemny przy jasnym OS', os: 'light' as const, stored: 'dark', expected: 'dark' as const, meta: '#141614', body: DARK },
  ];

  for (const variant of variants) {
    test(variant.name, async ({ page }) => {
      await page.emulateMedia({ colorScheme: variant.os });
      if (variant.stored) {
        await page.addInitScript((value) => localStorage.setItem('epapug-theme', value), variant.stored);
      }
      await acceptDisclaimer(page);
      const state = await theme(page);
      expect(state.resolved).toBe(variant.expected);
      expect(state.preference).toBe(variant.stored ?? 'system');
      expect(state.colorScheme).toBe(variant.expected);
      expect(state.meta).toBe(variant.meta);
      expect(state.manifest).toBe(
        variant.expected === 'dark' ? '/manifest-dark.webmanifest?v=2' : '/manifest.webmanifest?v=2'
      );
      expect(state.body).toBe(variant.body);
      const checked = variant.stored ?? 'system';
      await expect(page.getByRole('radio', { name: checked === 'light' ? 'Jasny' : checked === 'dark' ? 'Ciemny' : 'Systemowy' })).toBeChecked();
    });
  }
});

test.describe('motyw: trwałość, klawiatura, axe, brak mignięcia', () => {
  test('wybór z klawiatury zapisuje się i przeżywa reload', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await acceptDisclaimer(page);
    const system = page.getByRole('radio', { name: 'Systemowy' });
    await system.focus();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Jasny' })).toBeChecked();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Ciemny' })).toBeChecked();
    await page.keyboard.press('ArrowRight');
    await expect(page.getByRole('radio', { name: 'Systemowy' })).toBeChecked();
    await page.keyboard.press('ArrowLeft');
    await expect(page.getByRole('radio', { name: 'Ciemny' })).toBeChecked();
    expect((await theme(page)).resolved).toBe('dark');
    expect((await theme(page)).stored).toBe('dark');

    await page.reload();
    expect((await theme(page)).resolved).toBe('dark');
    await expect(page.getByRole('radio', { name: 'Ciemny' })).toBeChecked();

    await page.getByRole('radio', { name: 'Jasny' }).check();
    await expect(page.getByRole('radio', { name: 'Jasny' })).toBeChecked();
    await page.reload();
    expect((await theme(page)).resolved).toBe('light');
  });

  test('axe 0 i brak poziomego przewijania przy 360 px w obu motywach', async ({ page }) => {
    await acceptDisclaimer(page);
    await page.setViewportSize({ width: 360, height: 780 });
    for (const theme of ['light', 'dark'] as const) {
      await page.getByRole('radio', { name: theme === 'light' ? 'Jasny' : 'Ciemny' }).check();
      await page.goto('/');
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(overflow).toBeLessThanOrEqual(1);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations, `${theme}: ${JSON.stringify(results.violations, null, 2)}`).toEqual([]);
    }
  });

  test('theme-boot jest wersjonowany, a oba manifesty istnieją', async ({ request }) => {
    const html = await (await request.get('/')).text();
    const version = /\/theme-boot\.js\?v=(\d+)/.exec(html)?.[1];
    expect(version).toBeTruthy();
    const boot = await request.get(`/theme-boot.js?v=${version}`);
    expect(boot.status()).toBe(200);
    expect(await boot.text()).toContain('syncManifest');

    const light = await request.get('/manifest.webmanifest?v=2');
    const dark = await request.get('/manifest-dark.webmanifest?v=2');
    expect(light.status()).toBe(200);
    expect(dark.status()).toBe(200);
    expect((await light.json()).theme_color).toBe('#f6f2e9');
    expect((await dark.json()).theme_color).toBe('#141614');
  });

  test('motyw jest ustawiony przed zamontowaniem Reacta (bez mignięcia)', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.addInitScript(() => localStorage.setItem('epapug-theme', 'dark'));
    await page.route('**/assets/*.js', async (route) => {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      await route.continue();
    });
    await page.goto('/', { waitUntil: 'commit' });
    await page.waitForFunction(() => document.documentElement.getAttribute('data-theme') === 'dark');
    const beforeReact = await page.evaluate(() => ({
      theme: document.documentElement.getAttribute('data-theme'),
      meta: document.querySelector('meta[name="theme-color"]')?.getAttribute('content'),
      rootChildren: document.getElementById('root')?.childElementCount ?? 0,
      bootDisclaimer: Boolean(document.getElementById('boot-disclaimer')),
    }));
    expect(beforeReact.theme).toBe('dark');
    expect(beforeReact.meta).toBe('#141614');
    expect(beforeReact.rootChildren).toBe(1);
    expect(beforeReact.bootDisclaimer).toBe(true);
  });
});
