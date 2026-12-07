// Browser tests (tests/): the converter works, and every page passes an accessibility check.
// They run against the built site, so run `npm run build` first, then `npm run test:browser`.
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  reporter: [['list']],
  use: { baseURL: 'http://localhost:4399', browserName: 'chromium' },
  webServer: {
    command: 'node scripts/serve-dist.mjs 4399',
    url: 'http://localhost:4399',
    reuseExistingServer: !process.env.CI,
  },
});
