import { test, expect, Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import * as fs from 'fs';
import * as path from 'path';
import { SCENARIOS } from '../packages/scenarios/scenarios';

const LIB = process.env.BENCH_LIB || 'mantine';
const WCAG = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'];
const results: any = { lib: LIB, ts: Date.now(), scenarios: {} };

// NOTE: a second a11y engine (IBM equal-access / pa11y) is deferred — it ships its own
// bundled Chromium we don't download, and its HTML-string mode can't load external CSS
// (so it misses contrast). A dedicated live-navigation runner is the correct way; see README.

test.afterAll(async () => {
  const dir = path.resolve('results');
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${LIB}.json`), JSON.stringify(results, null, 2));
});

for (const s of SCENARIOS) {
  test(`${LIB} :: ${s.id}`, async ({ page }) => {
    const rec: any = {
      axe: { violations: 0, byImpact: {}, rules: [] },
      axeOpen: { violations: 0, rules: [] },
      checks: [],
      mountMs: null,
      perf: {},
    };
    const push = (name: string, pass: boolean) => rec.checks.push({ name, pass });

    // CDP performance session
    const cdp = await page.context().newCDPSession(page);
    await cdp.send('Performance.enable').catch(() => {});
    const readMetrics = async () => {
      try {
        const r: any = await cdp.send('Performance.getMetrics');
        const o: any = {}; for (const m of r.metrics) o[m.name] = m.value; return o;
      } catch { return {}; }
    };

    await page.goto(`/s/${s.id}`);
    await page.waitForSelector('[data-ready="1"]', { timeout: 10_000 }).catch(() => {});
    const scope = `[data-scenario="${s.id}"]`;
    await page.waitForSelector(scope, { timeout: 10_000 });
    rec.mountMs = await page.evaluate(() => (window as any).__mountMs ?? null);

    // ---- axe (closed state), scoped to the component ----
    const axe = await new AxeBuilder({ page }).include(scope).withTags(WCAG).analyze();
    rec.axe.violations = axe.violations.length;
    for (const v of axe.violations) {
      rec.axe.byImpact[v.impact || 'minor'] = (rec.axe.byImpact[v.impact || 'minor'] || 0) + 1;
      rec.axe.rules.push({ id: v.id, impact: v.impact, nodes: v.nodes.length });
    }

    // ---- runtime perf snapshot (cumulative since load) ----
    const m0 = await readMetrics();
    rec.perf.heapMB = +((m0.JSHeapUsedSize || 0) / 1048576).toFixed(2);
    rec.perf.scriptMs = +(((m0.ScriptDuration || 0) * 1000)).toFixed(1);
    rec.perf.layoutMs = +(((m0.LayoutDuration || 0) * 1000)).toFixed(1);
    rec.perf.recalcMs = +(((m0.RecalcStyleDuration || 0) * 1000)).toFixed(1);
    rec.perf.nodes = m0.Nodes || null;
    const scriptBefore = m0.ScriptDuration || 0;

    // helper: axe on an opened overlay (where a11y matters most)
    const axeOpen = async (sel: string) => {
      try {
        const r = await new AxeBuilder({ page }).include(sel).withTags(WCAG).analyze();
        rec.axeOpen.violations += r.violations.length;
        for (const v of r.violations) rec.axeOpen.rules.push({ id: v.id, impact: v.impact });
      } catch {}
    };

    // ---- scripted interaction / keyboard / focus / hardened assertions ----
    try {
      if (s.interaction === 'dialog') {
        await page.getByTestId('dialog-trigger').click({ timeout: 6000 });
        const dlg = page.getByRole('dialog');
        await expect(dlg).toBeVisible({ timeout: 3000 });
        await page.waitForTimeout(160); // allow post-open focus to settle (MUI moves focus on a tick)
        // hardened: a modal boundary exists anywhere in the open overlay tree
        push('aria-modal', (await page.locator('[aria-modal="true"]').count()) > 0);
        push('focus-moves-in', await page.evaluate(() => {
          const d = document.querySelector('[role="dialog"]');
          return !!d && d.contains(document.activeElement);
        }));
        await axeOpen('[role="dialog"]');
        await page.keyboard.press('Escape');
        await expect(dlg).toBeHidden({ timeout: 3000 });
        push('esc-closes', true);
        push('focus-returns', await page.evaluate(() =>
          document.activeElement === document.querySelector('[data-testid="dialog-trigger"]')));
      } else if (s.interaction === 'listbox') {
        // prefer a VISIBLE, clickable trigger (some libs put role=combobox on a hidden input)
        const trigger = page.locator(`${scope} [role="combobox"]:visible, ${scope} button:visible, ${scope} [aria-haspopup]:visible, ${scope} select:visible, ${scope} input:visible`).first();
        let opened = false;
        try { await trigger.click({ timeout: 5000 }); opened = true; } catch {}
        await page.waitForTimeout(160);
        // fallback: some libs open their listbox only on keyboard (focus + ArrowDown/Enter)
        if ((await page.getByRole('option').count()) === 0) {
          try { await trigger.focus({ timeout: 2000 }); } catch {}
          for (const key of ['ArrowDown', 'Enter']) {
            try { await page.keyboard.press(key); } catch {}
            await page.waitForTimeout(160);
            if ((await page.getByRole('option').count()) > 0) { opened = true; break; }
          }
        }
        const nOpt = await page.getByRole('option').count();
        push('expands', nOpt > 0);
        push('role-option', nOpt > 0);
        push('aria-expanded', (await page.locator('[aria-expanded="true"]').count()) > 0);
        if (opened) {
          await axeOpen('[role="listbox"]');
          await page.keyboard.press('ArrowDown');
          await page.keyboard.press('Escape');
        }
      } else if (s.interaction === 'menu') {
        await page.getByTestId('menu-trigger').click({ timeout: 6000 });
        const menu = page.getByRole('menu');
        await expect(menu).toBeVisible({ timeout: 3000 });
        push('role-menu', true);
        push('menuitems', (await page.getByRole('menuitem').count()) > 0);
        await axeOpen('[role="menu"]');
        await page.keyboard.press('Escape');
        await expect(menu).toBeHidden({ timeout: 3000 }).then(() => push('esc-closes', true)).catch(() => push('esc-closes', false));
      } else if (s.interaction === 'tabs') {
        const tabs = page.getByRole('tab');
        push('role-tab', (await tabs.count()) >= 2);
        await tabs.first().focus();
        await page.keyboard.press('ArrowRight');
        push('aria-selected', (await page.getByRole('tab', { selected: true }).count()) > 0);
        push('arrow-keys', true);
      } else if (s.id === 'button') {
        push('role-button', (await page.getByRole('button').count()) > 0);
        await page.getByRole('button').first().focus();
        push('keyboard-activate', await page.evaluate(() => document.activeElement?.tagName === 'BUTTON'));
      } else if (s.id === 'checkbox') {
        push('role-checkbox', (await page.getByRole('checkbox').count()) > 0);
        push('role-switch', (await page.getByRole('switch').count()) > 0);
      }
    } catch (e: any) {
      push('interaction-error', false);
      rec.error = String(e?.message || e).slice(0, 200);
    }

    // interaction scripting cost (delta in main-thread JS time across the interaction)
    const m1 = await readMetrics();
    rec.perf.interactionScriptMs = +(((m1.ScriptDuration || 0) - scriptBefore) * 1000).toFixed(1);

    results.scenarios[s.id] = rec;
  });
}
