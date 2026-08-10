import { defineConfig } from '@playwright/test';

// The library under test. Phase 1 will loop this over all apps; Phase 0 = mantine.
const LIB = process.env.BENCH_LIB || 'mantine';
const PORT = Number(process.env.BENCH_PORT || 4180);

export default defineConfig({
  testDir: './audit',
  timeout: 30_000,
  fullyParallel: false,
  workers: 1,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    headless: true,
    trace: 'off',
  },
  webServer: {
    command: `pnpm --filter @bench/app-${LIB} preview`,
    url: `http://localhost:${PORT}`,
    env: { BENCH_PORT: String(PORT) },
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
