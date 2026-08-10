// Measures RSC/hydration cost for the Next.js subset (apps/next-*): how much HTML is
// server-rendered, how much JS ships to hydrate (gzipped, comparable to the CSR numbers),
// and how long hydration takes. Starts `next start`, drives it with Playwright.
import fs from 'fs';
import http from 'http';
import zlib from 'zlib';
import { spawn, execSync } from 'child_process';
import { chromium } from '@playwright/test';

const apps = fs.readdirSync('apps').filter((a) => a.startsWith('next-') && fs.existsSync(`apps/${a}/next.config.mjs`));
const waitPort = (port, ms = 60000) => new Promise((res, rej) => {
  const t0 = Date.now();
  (function tick() {
    const req = http.get({ host: 'localhost', port, path: '/' }, (r) => { r.resume(); res(); });
    req.on('error', () => (Date.now() - t0 > ms ? rej(new Error('port timeout')) : setTimeout(tick, 400)));
  })();
});

const out = [];
let port = 6180;
const browser = await chromium.launch();
for (const app of apps) {
  const lib = app.replace(/^next-/, '');
  const p = port++;
  const child = spawn('pnpm', ['--filter', `@bench/${app}`, 'start'], {
    env: { ...process.env, PORT: String(p) }, shell: true, stdio: 'ignore',
  });
  try {
    await waitPort(p);
    const ctx = await browser.newContext();
    const page = await ctx.newPage();
    let jsGz = 0, jsRaw = 0;
    page.on('response', async (resp) => {
      try {
        const url = resp.url();
        const ct = resp.headers()['content-type'] || '';
        if (url.endsWith('.js') || ct.includes('javascript')) {
          const buf = await resp.body();
          jsRaw += buf.length; jsGz += zlib.gzipSync(buf).length;
        }
      } catch {}
    });
    const resp = await page.goto(`http://localhost:${p}/`, { waitUntil: 'networkidle', timeout: 30000 });
    const html = await resp.body();
    const htmlGz = zlib.gzipSync(html).length;
    // how much of the kitchen sink is actually server-rendered (data-scenario sections present in raw HTML)
    const ssrSections = (html.toString().match(/data-scenario=/g) || []).length;
    await page.waitForFunction(() => document.body.getAttribute('data-hydrated') === '1', { timeout: 12000 }).catch(() => {});
    const hydrateMs = await page.evaluate(() => (window).__hydratedMs ?? null);
    await ctx.close();
    const rec = {
      lib, serverHtmlGzKB: +(htmlGz / 1024).toFixed(1), serverHtmlRawKB: +(html.length / 1024).toFixed(1),
      ssrSections, clientJsGzKB: +(jsGz / 1024).toFixed(1), clientJsRawKB: +(jsRaw / 1024).toFixed(1),
      hydrateMs,
    };
    out.push(rec);
    console.log(`${lib}: SSR html ${rec.serverHtmlGzKB}KB gz (${rec.ssrSections}/6 sections) · client JS ${rec.clientJsGzKB}KB gz · hydrate ${rec.hydrateMs}ms`);
  } catch (e) {
    console.error(`${app} failed: ${String(e.message || e).slice(0, 140)}`);
  } finally {
    try { execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' }); } catch {}
  }
}
await browser.close();
fs.mkdirSync('results', { recursive: true });
fs.writeFileSync('results/hydration.json', JSON.stringify(out, null, 2));
