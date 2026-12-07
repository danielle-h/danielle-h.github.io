// Every page in the sitemap (plus the 404 page) passes axe's WCAG 2 A and AA checks:
// image descriptions, colour contrast, labelled buttons and form fields, heading order, and so on.
import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { readFileSync } from 'node:fs';

const sitemap = readFileSync(new URL('../dist/sitemap.xml', import.meta.url), 'utf8');
const found = [...sitemap.matchAll(/<loc>https:\/\/danielle-honig\.com([^<]*)<\/loc>/g)].map((m) => m[1]);
// /import/ is Inhale Studio's import page, kept exactly as it was (not maintained).
const skip = ['/import/'];
const pages = found.filter((p) => !skip.includes(p)).concat('/404.html');

for (const theme of ['dark', 'light'] as const) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme });
    for (const path of pages) {
      test(path, async ({ page }) => {
        await page.goto(path);
        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa'])
          // Embedded videos, GIFs and sketches are other sites' (or generated) content.
          .exclude('iframe')
          .analyze();
        const summary = results.violations.map(
          (v) => `${v.id}: ${v.help}\n` + v.nodes.slice(0, 5).map((n) => `   ${n.target.join(' ')}`).join('\n'),
        );
        expect(summary, summary.join('\n')).toEqual([]);
      });
    }
  });
}
