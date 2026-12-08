import { test, expect, type Page } from '@playwright/test';

const ROUTES = ['/', '/akty/kk', '/katalog-pism', '/terminy'];

async function acceptDisclaimer(page: Page) {
  const dialog = page.getByRole('dialog');
  if (await dialog.isVisible().catch(() => false)) {
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Kontynuuj' }).click();
    await dialog.waitFor({ state: 'hidden' });
  }
}

test.describe('CSP bez unsafe-inline', () => {
  for (const width of [375, 1280]) {
    for (const scheme of ['light', 'dark'] as const) {
      test(`${width}px ${scheme}: 0 naruszeń na głównych trasach`, async ({ browser, baseURL }) => {
        const context = await browser.newContext({ viewport: { width, height: 900 }, colorScheme: scheme });
        await context.addInitScript(() => {
          window.__csp = [];
          document.addEventListener('securitypolicyviolation', (event) => {
            window.__csp.push({
              directive: event.effectiveDirective,
              blocked: event.blockedURI,
              sample: event.sample,
            });
          });
        });
        const page = await context.newPage();
        const response = await page.goto('/');
        expect(response?.headers()['content-security-policy']).toContain("style-src 'self'");
        expect(response?.headers()['content-security-policy']).not.toContain('unsafe-inline');
        await acceptDisclaimer(page);
        const violations: unknown[] = [];
        for (const route of ROUTES) {
          await page.goto(route, { waitUntil: 'networkidle' });
          await acceptDisclaimer(page);
          await page.waitForTimeout(100);
          violations.push(...(await page.evaluate(() => window.__csp)));
        }
        expect(violations, JSON.stringify(violations, null, 2)).toEqual([]);
        await context.close();
      });
    }
  }

  test('statyczny disclaimer bez Reacta nie łamie CSP', async ({ browser }) => {
    const context = await browser.newContext({ viewport: { width: 375, height: 780 } });
    await context.addInitScript(() => {
      window.__csp = [];
      document.addEventListener('securitypolicyviolation', (event) => {
        window.__csp.push({ directive: event.effectiveDirective, blocked: event.blockedURI, sample: event.sample });
      });
    });
    await context.route('**/assets/*.js', (route) => route.abort());
    const page = await context.newPage();
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await page.waitForTimeout(300);
    const state = await page.evaluate(() => {
      const root = document.getElementById('boot-disclaimer');
      const paragraphs = root ? [...root.querySelectorAll('p')] : [];
      const emergency = paragraphs[paragraphs.length - 1];
      return {
        present: Boolean(root),
        marginTop: emergency ? getComputedStyle(emergency).marginTop : null,
        inlineStyle: emergency?.getAttribute('style') ?? null,
        buttonDisabled: root?.querySelector('button')?.disabled ?? null,
      };
    });
    expect(state.present).toBe(true);
    expect(state.inlineStyle).toBeNull();
    expect(state.marginTop).toBe('16px');
    expect(state.buttonDisabled).toBe(true);
    expect(await page.evaluate(() => window.__csp)).toEqual([]);
    await context.close();
  });
});

declare global {
  interface Window {
    __csp: { directive: string; blocked: string; sample: string }[];
  }
}
