# component-bench

Controlled **kitchen-sink apps per component library** + an **automated accessibility / performance audit harness**. Every library renders the *same* scenario set through its real API, then one pipeline audits them identically so the comparison is fair.

Lives in the `react-component-library` repo alongside the reports in [`../research/`](../research/) (see `tree-shaking-and-bundle-audit.md` and `component-libraries-final-report.html`). Built for the agency component-library evaluation.

---

## What it does (the pipeline)

```
pnpm bench  =  build → measure → components → audit → aggregate   (+ node scripts/gen-dashboard.mjs)
```

1. **build** — `vite build` each app in `apps/*` → real production bundle.
2. **measure** — sum the shipped JS/CSS and gzip it → the honest kitchen-sink payload (`measure/<lib>.json`).
3. **components** — esbuild tree-shakes a **single component** import (React externalized), minified + gzipped → the real per-component cost (`measure/components.json`).
4. **audit** (`pnpm run audit` → `scripts/audit-all.mjs`, one port per app) — Playwright starts each app's `vite preview`, then for every scenario:
   - **axe-core** (WCAG 2.1 A/AA) on the component **closed**, *and again on the opened overlay* (dialog/menu/listbox) — the two-pass a11y catches issues the closed scan misses;
   - **scripted keyboard / focus / ARIA assertions** (dialog focus-trap + Escape + focus-return, listbox expansion, menu roles, tab selection, switch role, …);
   - **CDP runtime perf** — JS heap, DOM nodes, and main-thread **scripting time across the interaction**;
   - writes `results/<lib>.json`.
5. **aggregate** — normalizes everything into a comparable **scorecard** (`results/scorecard.json`).
6. **gen-dashboard** — renders `results/dashboard.html` (self-contained; published as an artifact).

The scenario manifest (`packages/scenarios/scenarios.ts`) is the single source of truth: it defines the routes each app must expose (`/s/<id>`, plus `/all`) and the acceptance criteria the audit asserts.

## Run it

```bash
pnpm install          # esbuild build is pre-approved in pnpm-workspace.yaml
pnpm bench            # build + measure + audit + aggregate for all apps
# or step by step:
pnpm build
pnpm measure
pnpm run audit        # NOTE: `pnpm audit` is reserved by pnpm — use `pnpm run audit`
pnpm aggregate
```

Requirements: Node 20+, pnpm 11, a Playwright Chromium (`pnpm exec playwright install chromium` if not cached).

## Layout

```
packages/scenarios/   canonical scenario manifest + acceptance criteria (shared by every app + the audit)
apps/<lib>/           one Vite+React app per library; renders scenarios at /s/<id> and /all
audit/audit.spec.ts   Playwright: axe + keyboard/focus/ARIA assertions per scenario
scripts/measure.mjs   real bundle (js/css gzip) per app
scripts/aggregate.mjs results/* + measure/* → scorecard
results/  measure/     per-run JSON output (gitignored)
```

Adding a library = a new `apps/<lib>` that implements the same scenario ids with that library's real API, then `BENCH_LIB=<lib> pnpm run audit`.

---

## Results — 9 libraries + 2 baselines

All 11 apps audited green (0 test failures). Sorted by behavioural a11y, then bundle. `baseline-react` (hand-rolled React, no library) and `native-html` (no framework, native elements) are the **control** — they bracket every library.

| app | architecture | behaviour | axe (closed+open) | Button gz | kitchen-sink JS gz | CSS gz | interact ms | mount ms |
|---|---|--:|--:|--:|--:|--:|--:|--:|
| **native-html** | no framework · native HTML | 82% | 0 | — | **2.3** | 0.9 | 0.3 | 23 |
| **baseline-react** | no library · hand-rolled | **100%** | 0 | — | **47.2** | 0.8 | 1.8 | 28 |
| radix | headless primitives | **100%** | 0 | — | 84.3 | 1.0 | 5.0 | 32 |
| shadcn | Tailwind · copy-in (Radix) | 88% | 0 | — | 96.9 | 5.9 | 5.9 | 39 |
| ark | headless · Zag machines | 94% | 0 | — | 100.8 | 1.0 | 5.1 | 35 |
| mantine | CSS Modules · zero-runtime | 94% | 6 (3+3) | 11.8 | 101.2 | 28.6 | 5.3 | 38 |
| react-aria | headless · BYO styles | 94% | 0 | 12.7 | 110.8 | 0.8 | 8.2 | 43 |
| mui | Emotion · runtime | 88% | 1 (0+1) | 34.3 | 114.1 | 0.0 | 7.6 | 48 |
| chakra | Emotion · recipes | 94% | 1 (0+1) | 13.2 | 163.8 | 0.0 | 7.8 | 82 |
| heroui | Tailwind · React Aria | 82%¹ | 1 (0+1) | 80.7 | 198.1 | 2.6 | 10.1 | 69 |
| ant | cssinjs · rc-* | 88% | 4 (3+1) | 45.5 | 202.2 | 0.0 | 7.8 | 58 |

¹ HeroUI's Tailwind theme did not fully load under pnpm (the `@source` glob into `.pnpm`), leaving components partly unstyled; its `select` didn't open in the audit. Functional/behaviour data is otherwise valid; treat its numbers as provisional.

Headline reads:
- **Bundle floor is stark:** native HTML is **2.3 KB** JS; hand-rolled React is **47 KB** (almost entirely React itself); every library lands **84–202 KB**. The cost of a library is mostly *the library*, not React.
- **A well-hand-rolled baseline can be a11y-complete** (baseline-react 100%, radix 100%) — but native-platform HTML scores lower on our DOM checks (82%) because native `<select>` options aren't in the DOM and there's no native menu/switch primitive. Native `<dialog>`, though, passes every focus check for free.
- **Real findings, not noise:** Mantine 3 `color-contrast` + an unlabeled modal close button (`button-name`, caught only by the *opened-overlay* axe pass); Ant 3 `color-contrast` on its defaults; MUI `Switch` not exposed as `role=switch`.
- **Per-component gz** (single Button, tree-shaken): Mantine 11.8 · Chakra 13.2 · React Aria 12.7 · MUI 34.3 · Ant 45.5 · HeroUI 80.7.

Per-scenario detail (every axe rule id + each behaviour check ✓/✗ + perf) is in `results/<lib>.json` and the published dashboard.

---

## Status — all phases done

- ✅ **11 apps** — 9 libraries (`mantine`, `mui`, `react-aria`, `radix`, `ark`, `chakra`, `heroui`, `ant`, `shadcn`) + 2 baselines (`baseline-react`, `native-html`).
- ✅ **Three a11y engines** cross-validating: axe-core (closed + opened overlays), **IBM equal-access** and **Lighthouse** — all via a live preview server (`scripts/external-audits.mjs`), so CSS/contrast is real.
- ✅ **Performance**: Lighthouse (perf + LCP/TBT/CLS) + CDP (heap, interaction scripting, DOM nodes); per-component esbuild gzip.
- ✅ **RSC / hydration** (`scripts/measure-hydration.mjs`): Next.js app-router builds of `shadcn`, `mantine`, `react-aria` — SSR HTML gz, client-JS gz, hydration ms (apps under `apps/next-*`).
- ✅ **Dashboard** (`results/dashboard.html`, published artifact) — sortable scorecard + hydration panel + per-scenario detail.

Run the CSR pipeline with `pnpm bench`; add the live-browser passes (Lighthouse + equal-access + hydration) with `pnpm bench:full`.

Remaining (noted, not blocking): hydration currently covers the 3 libs that SSR without an Emotion/SSR style registry — MUI/Chakra/Ant would need their app-router style registries added; HeroUI's `select` didn't open under automation (its Tailwind theme now loads via an exact `.pnpm` `@source` path).

## Honest limitations

Automated a11y (axe) catches ~40% of WCAG issues; the scripted keyboard/ARIA checks close much of the gap but true screen-reader/subjective testing is not fully automatable. Headless-vs-styled bundle numbers are not apples-to-apples (we supply the styling for headless libs). Adapter quality affects results — scenarios use each library's **documented** usage. Synthetic perf ≠ field data. Every number in the scorecard is labelled with what it does and does not prove.
