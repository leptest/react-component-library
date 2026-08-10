// External audits that need their own browser/live navigation:
//  - Lighthouse (a11y + perf + CWV) via Playwright's Chromium
//  - IBM equal-access (2nd a11y engine) via a live URL (CSS loads → contrast is real)
// Starts each app's `vite preview`, audits /all + each /s/<id>, tears the server down.
import fs from 'fs';
import http from 'http';
import { spawn, execSync } from 'child_process';
import lighthouse from 'lighthouse';
import { launch as launchChrome } from 'chrome-launcher';
import { chromium } from '@playwright/test';
import aChecker from 'accessibility-checker';

// equal-access drives its bundled puppeteer; point it at Playwright's Chromium instead
// of puppeteer 13.7's un-downloaded 2022 revision.
process.env.PUPPETEER_EXECUTABLE_PATH = process.env.PUPPETEER_EXECUTABLE_PATH || chromium.executablePath();

const SCEN = ['button', 'dialog', 'select', 'menu', 'tabs', 'checkbox'];
const APPS = process.argv.slice(2).length
  ? process.argv.slice(2)
  : fs.readdirSync('apps').filter((a) => fs.existsSync(`apps/${a}/vite.config.ts`)); // Vite apps only (Next apps measured separately)

const waitPort = (port, ms = 40000) => new Promise((res, rej) => {
  const t0 = Date.now();
  (function tick() {
    const req = http.get({ host: 'localhost', port, path: '/' }, (r) => { r.resume(); res(); });
    req.on('error', () => (Date.now() - t0 > ms ? rej(new Error('port timeout')) : setTimeout(tick, 300)));
  })();
});
const withTimeout = (p, ms, fb) => Promise.race([p, new Promise((r) => setTimeout(() => r(fb), ms))]);

async function runLighthouse(url) {
  const chrome = await launchChrome({
    chromePath: chromium.executablePath(),
    chromeFlags: ['--headless=new', '--no-sandbox', '--disable-gpu'],
  });
  try {
    const { lhr } = await lighthouse(url, {
      port: chrome.port, output: 'json', logLevel: 'error',
      onlyCategories: ['accessibility', 'performance'],
    });
    return {
      a11y: Math.round((lhr.categories.accessibility.score || 0) * 100),
      perf: Math.round((lhr.categories.performance.score || 0) * 100),
      lcpMs: Math.round(lhr.audits['largest-contentful-paint']?.numericValue || 0),
      tbtMs: Math.round(lhr.audits['total-blocking-time']?.numericValue || 0),
      cls: +(lhr.audits['cumulative-layout-shift']?.numericValue || 0).toFixed(3),
    };
  } finally { try { await chrome.kill(); } catch {} }
}

async function runEqualAccess(base, lib) {
  const out = {};
  for (const id of SCEN) {
    try {
      const res = await withTimeout(aChecker.getCompliance(`${base}/s/${id}`, `${lib}-${id}`), 30000, null);
      if (res) { const rep = res.report || res; out[id] = (rep.results || []).filter((r) => r.level === 'violation').length; }
      else out[id] = null;
    } catch { out[id] = null; }
  }
  return out;
}

fs.mkdirSync('results/lighthouse', { recursive: true });
fs.mkdirSync('results/achecker', { recursive: true });
let port = 5180;
for (const lib of APPS) {
  const p = port++;
  const child = spawn('pnpm', ['--filter', `@bench/app-${lib}`, 'preview'], {
    env: { ...process.env, BENCH_PORT: String(p) }, shell: true, stdio: 'ignore',
  });
  try {
    await waitPort(p);
    const lh = await runLighthouse(`http://localhost:${p}/all`).catch((e) => ({ error: String(e.message || e).slice(0, 120) }));
    fs.writeFileSync(`results/lighthouse/${lib}.json`, JSON.stringify(lh, null, 2));
    const ea = await runEqualAccess(`http://localhost:${p}`, lib);
    fs.writeFileSync(`results/achecker/${lib}.json`, JSON.stringify(ea, null, 2));
    const eaTotal = Object.values(ea).reduce((a, b) => a + (b || 0), 0);
    const eaNull = Object.values(ea).filter((v) => v == null).length;
    console.log(`${lib}: LH a11y=${lh.a11y ?? '?'} perf=${lh.perf ?? '?'} lcp=${lh.lcpMs}ms tbt=${lh.tbtMs}ms | equal-access=${eaTotal}${eaNull ? ` (${eaNull} null)` : ''}`);
  } catch (e) {
    console.error(`${lib} failed: ${String(e.message || e).slice(0, 140)}`);
  } finally {
    try { execSync(`taskkill /pid ${child.pid} /T /F`, { stdio: 'ignore' }); } catch {}
  }
}
try { if (aChecker.close) await aChecker.close(); } catch {}
