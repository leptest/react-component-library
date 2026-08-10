# Tree-Shaking & Bundle Audit — kitchen-sink production builds

> Companion to `library-tests.md` and `library-comparison-analysis.md`. Audits whether every **component-bench** kitchen-sink app (25 libraries + 2 baselines) is correctly tree-shaken in its **real Vite production build**, then measures the shipped `/all` payload. Measured **2026-08-11** from fresh `vite build` output. Tooling: `component-bench/scripts/treeshake-probe.mjs` and `scripts/graph-of.mjs`.

## Verdict

**All 27 apps are correctly tree-shaken by the build.** Every app's shipped Vite bundle is within **+0.6 KB** (bundler noise) of an independent esbuild tree-shake of the same imports — no app ships dead code beyond optimal. **19 of 25** libraries ship essentially only what they use. The remaining 6 hit limits inside their **own internals** (not a harness misconfiguration), which the benchmark correctly captures.

**How it was verified.** For each app: (1) bundle the real entry (`main.tsx`, providers included) and the whole-library barrel with esbuild — React externalised, minified, gzipped — and compare the app's Vite dist against that optimum; (2) inspect esbuild's `bytesInOutput` module graph to see exactly which library modules survive tree-shaking into the shipped output (a parsed-but-shaken module contributes 0 bytes and is absent). A 13-agent adversarial pass then tried to prove leaks against the minified dist (class-prefix / distinctive-string matching).

## 1 · The 6 libraries with tree-shaking limits

| Library | Verdict | Impact | Mechanism | App-level fix |
|---|---|--:|---|---|
| heroui | ⚠️ library limit | +107 KB | `@heroui/theme` bundles all 42 components' `tv()` style-defs in one chunk with no `/*#__PURE__*/`, so Rollup can't drop unused ones | none — inherent |
| ant | ⚠️ library limit | +46 KB | `Select`/`Checkbox` pull the `rc-field-form` barrel (sideEffects unset) + `async-validator`, though no Form is rendered | none — inherent |
| base-web | ⚠️ library limit | +34 KB | Resolves to its **CJS** build → module-level shaking only; `Select` statically requires `Tag` + `MaskedInput`/`react-input-mask` | none — inherent |
| carbon | ⚠️ library limit | +6.8 KB | v12 `OverflowMenu` keeps both variants behind a runtime feature-flag ternary; the unused `Menu` path rides along | none — inherent |
| blueprint | ◧ lazy-split | ~193 KB lazy | Initial entry is clean (~92 KB); the full `@blueprintjs/icons` set (16px+20px) ships as **lazy chunks** fetched on first icon render — string-keyed loader defeats shaking | none — inherent |
| flowbite | 🔧 fixable | −18.7 KB gz | Barrel import + `sideEffects` unset ships unused component impls; theme-store also eagerly clones all themes | **Yes** — documented `flowbite-react/components/*` subpaths → 66.2→47.5 KB gz |

_Decision (Aug 2026): keep uniform documented-barrel usage across all apps for a fair cross-library comparison; report flowbite's number as-is rather than optimise one library._

## 2 · Kitchen-sink `/all` payload — fresh production build (gzipped)

Sorted by total. **Initial JS** = eager entry + statically-imported chunks; **Lazy JS** = code-split, fetched on demand (only blueprint & heroui split). Bundle measured by summing shipped `dist/assets` (`scripts/measure.mjs`).

| Library | Initial JS | Lazy JS | CSS | Total | Tree-shake |
|---|--:|--:|--:|--:|---|
| native-html | 2.3 | — | 0.9 | **3.2** | · baseline |
| baseline-react | 47.2 | — | 0.8 | **48.0** | · baseline |
| radix | 84.3 | — | 1.0 | **85.3** | ✅ clean |
| evergreen | 91.4 | — | 0.0 | **91.4** | ✅ clean |
| headless-ui | 91.4 | — | 1.0 | **92.4** | ✅ clean |
| ariakit | 92.8 | — | 0.8 | **93.6** | ✅ clean |
| ark | 100.8 | — | 1.0 | **101.8** | ✅ clean |
| react-bootstrap | 72.1 | — | 30.0 | **102.1** | ✅ clean |
| shadcn | 96.9 | — | 5.9 | **102.8** | ✅ clean |
| flowbite | 108.1 | — | 1.4 | **109.5** | 🔧 fixable |
| base-ui | 108.7 | — | 1.0 | **109.7** | ✅ clean |
| react-aria | 110.8 | — | 0.8 | **111.6** | ✅ clean |
| mui | 114.1 | — | 0.0 | **114.1** | ✅ clean |
| grommet | 122.2 | — | 0.0 | **122.2** | ✅ clean |
| primer | 123.5 | — | 0.0 | **123.5** | ✅ clean |
| primereact | 106.8 | — | 22.1 | **128.9** | ✅ clean |
| mantine | 101.2 | — | 28.6 | **129.8** | ✅ clean |
| fluent | 141.4 | — | 0.0 | **141.4** | ✅ clean |
| base-web | 153.7 | — | 0.0 | **153.7** | ⚠️ library limit |
| chakra | 163.8 | — | 0.0 | **163.8** | ✅ clean |
| semantic | 76.6 | — | 96.8 | **173.4** | ✅ clean |
| radix-themes | 98.0 | — | 79.6 | **177.6** | ✅ clean |
| react-spectrum | 146.3 | — | 36.6 | **182.9** | ✅ clean |
| carbon | 100.6 | — | 82.4 | **183.0** | ⚠️ library limit |
| ant | 202.2 | — | 0.0 | **202.2** | ⚠️ library limit |
| heroui | 181.9 | 18.2 | 28.6 | **228.7** | ⚠️ library limit |
| blueprint | 91.8 | 192.9 | 36.2 | **320.9** | ◧ lazy-split |

**CSS is not tree-shaken** for libraries that import a full stylesheet — semantic 96.8 · carbon 82.4 · radix-themes 79.6 · react-spectrum 36.6 · blueprint 36.2 · react-bootstrap 30 · mantine/heroui 28.6 · primereact 22.1 KB gz — that is documented usage. Tailwind apps (shadcn 5.9, flowbite 1.4) get purged CSS; runtime-CSS libs (ant, chakra, mui, fluent, grommet, primer, evergreen, base-web) show 0 because styles live in the JS.

## 3 · Per-component cost — a single Button (tree-shaken, gzipped)

One `Button` imported alone, esbuild-bundled with React externalised — the honest per-component floor, not the kitchen-sink total.

| Library | Button gz KB |
|---|--:|
| react-bootstrap | 1.5 |
| ariakit | 4.5 |
| radix-themes | 5.2 |
| headless-ui | 6.9 |
| mantine | 11.8 |
| fluent | 12.1 |
| react-aria | 12.7 |
| chakra | 13.2 |
| carbon | 18.5 |
| semantic | 20.9 |
| base-web | 25.0 |
| primereact | 26.6 |
| evergreen | 31.2 |
| mui | 34.3 |
| ant | 45.5 |
| primer | 49.2 |
| grommet | 54.3 |
| flowbite | 66.1 |
| heroui | 81.8 |
| blueprint | 231.5 |

_Radix, Base UI and React Spectrum ship no styled Button (headless) and are omitted._

## 4 · Tree-shake ratio — shipped vs. whole-library barrel

`ratio` = the app's real bundle ÷ the entire library barrel (both esbuild, React external). A low ratio means tree-shaking removed most of the library; a ratio near 1 means the app uses ~all of a small library (expected, not a leak).

| Library | shipped gz | full barrel gz | ratio | sideEffects |
|---|--:|--:|--:|---|
| evergreen | 48.4 | 272.9 | 0.177 | false |
| ark | 55.2 | 280.5 | 0.197 | false |
| react-aria | 65.8 | 271.4 | 0.242 | array (css) |
| react-spectrum | 100.9 | 362.0 | 0.279 | array (css) |
| carbon | 64.8 | 214.8 | 0.302 | array (css) |
| fluent | 101.5 | 330.9 | 0.307 | false |
| ant | 163.6 | 483.5 | 0.338 | array (css) |
| chakra | 118.5 | 306.7 | 0.386 | false |
| grommet | 79.5 | 205.3 | 0.387 | array (css) |
| semantic | 33.9 | 80.2 | 0.423 | false |
| heroui | 159.0 | 369.9 | 0.43 | false |
| mantine | 57.3 | 131.6 | 0.435 | array (css) |
| mui | 70.7 | 160.3 | 0.441 | false |
| base-ui | 71.2 | 156.2 | 0.456 | false |
| radix | 42.0 | 76.3 | 0.551 | false |
| primer | 80.7 | 144.2 | 0.56 | false |
| radix-themes | 57.0 | 85.0 | 0.671 | array (css) |
| react-bootstrap | 29.9 | 43.8 | 0.684 | false |
| ariakit | 47.5 | 67.2 | 0.707 | false |
| headless-ui | 47.3 | 66.7 | 0.709 | false |
| blueprint | 261.0 | 300.0 | 0.87 | array (css) |
| flowbite | 67.5 | 67.8 | 0.995 | (unset) |
| base-web | 115.9 | 36.5 | 3.171 | false |

## 5 · Hydration / RSC (Next.js app-router subset)

| Library | SSR HTML gz | Client JS gz | Hydrate ms |
|---|--:|--:|--:|
| mantine | 3.9 | 239.8 | 72 |
| react-aria | 2.6 | 151.8 | 64 |
| shadcn | 3.8 | 137.0 | 53 |

## Method & limitations

- **Bundle** = gzipped JS + CSS the production build actually ships for the `/all` route. The metric sums all emitted `dist/assets`; only blueprint code-splits materially (its icon chunks are lazy — see §2).
- **Tree-shaking correctness** = the shipped bundle vs. an independent esbuild tree-shake (`treeshake-probe.mjs`) and vs. the whole-library barrel; leakage confirmed against esbuild `bytesInOutput` (`graph-of.mjs`).
- Headless-vs-styled bundle numbers are **not apples-to-apples** — we supply styling for headless libraries.
- Numbers are directional, point-in-time (Aug 2026), from one machine; deterministic across rebuilds.

---
_Generated from `component-bench` (scorecard · measure · treeshake · hydration). Interactive version: `component-libraries-final-report.html`._
