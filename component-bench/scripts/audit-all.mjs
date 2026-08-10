// Runs the Playwright audit for every app in apps/*, each on its own port,
// so sequential runs never collide. Writes results/<lib>.json per library.
import { execSync } from 'child_process';
import fs from 'fs';

// only the Vite CSR apps (Next.js hydration apps have next.config, not vite.config, and are measured separately)
const apps = fs.readdirSync('apps').filter((a) => fs.existsSync(`apps/${a}/vite.config.ts`));
let failures = 0;
apps.forEach((lib, i) => {
  const port = 4180 + i;
  console.log(`\n########## AUDIT: ${lib} (port ${port}) ##########`);
  try {
    execSync('pnpm exec playwright test', {
      stdio: 'inherit',
      env: { ...process.env, BENCH_LIB: lib, BENCH_PORT: String(port) },
    });
  } catch {
    failures++;
    console.error(`audit failed for ${lib} — continuing`);
  }
});
console.log(`\nAudited ${apps.length} apps, ${failures} failed.`);
