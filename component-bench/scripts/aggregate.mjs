// Normalizes results/<lib>.json + measure/<lib>.json + measure/components.json into a scorecard.
import fs from 'fs';
import path from 'path';

const readJson = (p) => JSON.parse(fs.readFileSync(p, 'utf8'));
const measures = {};
try { for (const f of fs.readdirSync('measure')) if (f.endsWith('.json') && f !== 'components.json') measures[f.replace('.json', '')] = readJson(path.join('measure', f)); } catch {}
let components = [];
try { components = readJson('measure/components.json'); } catch {}
const compBy = Object.fromEntries(components.map((c) => [c.lib, c]));
const lh = {}, ea = {};
try { for (const f of fs.readdirSync('results/lighthouse')) if (f.endsWith('.json')) lh[f.replace('.json', '')] = readJson(path.join('results/lighthouse', f)); } catch {}
try { for (const f of fs.readdirSync('results/achecker')) if (f.endsWith('.json')) ea[f.replace('.json', '')] = readJson(path.join('results/achecker', f)); } catch {}

const cards = [];
for (const f of fs.readdirSync('results')) {
  if (!f.endsWith('.json') || f === 'scorecard.json' || f === 'hydration.json') continue;
  const r = readJson(path.join('results', f));
  if (!r || !r.scenarios) continue; // skip non-audit result files
  let axeV = 0, axeOpenV = 0, seriousPlus = 0, checks = 0, pass = 0;
  const mounts = [], heaps = [], interact = [];
  for (const sc of Object.values(r.scenarios)) {
    axeV += sc.axe.violations;
    axeOpenV += sc.axeOpen?.violations || 0;
    seriousPlus += (sc.axe.byImpact.critical || 0) + (sc.axe.byImpact.serious || 0);
    for (const c of sc.checks) { checks++; if (c.pass) pass++; }
    if (sc.mountMs != null) mounts.push(sc.mountMs);
    if (sc.perf?.heapMB != null) heaps.push(sc.perf.heapMB);
    if (sc.perf?.interactionScriptMs != null) interact.push(sc.perf.interactionScriptMs);
  }
  const m = measures[r.lib] || {}, cmp = compBy[r.lib] || {};
  const L = lh[r.lib] || {}, E = ea[r.lib] || {};
  const avg = (a) => (a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(1) : null);
  cards.push({
    lib: r.lib,
    axeClosed: axeV,
    axeOpen: axeOpenV,
    eaViol: (E && !E.error && Object.keys(E).length) ? Object.values(E).reduce((a, b) => a + (b || 0), 0) : null,
    lhA11y: L.a11y ?? null,
    lhPerf: L.perf ?? null,
    seriousPlus,
    behaviour: checks ? `${pass}/${checks} (${Math.round((100 * pass) / checks)}%)` : 'n/a',
    behaviourPct: checks ? Math.round((100 * pass) / checks) : null,
    buttonGzKB: cmp.gzip ? +(cmp.gzip / 1024).toFixed(1) : null,
    ksJsGzKB: m.jsGzip ? +(m.jsGzip / 1024).toFixed(1) : null,
    ksCssGzKB: m.cssGzip != null ? +(m.cssGzip / 1024).toFixed(1) : null,
    lcpMs: L.lcpMs ?? null,
    tbtMs: L.tbtMs ?? null,
    heapMB: avg(heaps),
    interactMs: avg(interact),
    mountMs: avg(mounts),
  });
}
cards.sort((a, b) => (b.behaviourPct || 0) - (a.behaviourPct || 0) || a.seriousPlus - b.seriousPlus || (a.axeClosed + a.axeOpen) - (b.axeClosed + b.axeOpen));
fs.writeFileSync('results/scorecard.json', JSON.stringify(cards, null, 2));
console.log('\n=== SCORECARD ===');
console.table(cards);
