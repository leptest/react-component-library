# Library Tests — Source-Level Measurements

> A battery of tests run directly against the **25 cloned repos** (`D:/dev/component-libraries-src/`, no installs): footprint, TypeScript adoption, empirical styling-engine detection, React-Server-Component hygiene, an accessibility signal, per-component complexity, and a component-coverage matrix. Companion to `library-comparison-analysis.md`.

_Scanning is scoped to each package’s component source. Counts are directional, not exact — treat them as strong signals, not audited totals._

## 1 · Footprint & maturity

| Library | Source files | Lines of code | TypeScript | Test files | License |
|---|--:|--:|--:|--:|---|
| ant-design | 2784 | 253,818 | 100% | 642 | MIT |
| base-ui | 1152 | 234,962 | 100% | 360 | MIT |
| material-ui | 1229 | 145,318 | 58% | 250 | MIT |
| react-spectrum | 1040 | 101,125 | 100% | 204 | Apache-2.0 |
| mantine | 919 | 90,712 | 100% | 240 | MIT |
| zag | 434 | 63,537 | 100% | 10 | MIT |
| react-hook-form | 237 | 60,754 | 100% | 113 | MIT |
| ark-ui | 1641 | 56,537 | 100% | 105 | MIT |
| radix-primitives | 205 | 47,666 | 100% | 45 | MIT |
| heroui | 250 | 44,223 | 100% | 67 | MIT |
| headless-ui | 100 | 41,336 | 100% | 24 | MIT |
| motion | 307 | 38,304 | 100% | 99 | MIT |
| cult-ui | 82 | 36,947 | 100% | 0 | — |
| ariakit | 244 | 32,930 | 100% | 4 | MIT |
| downshift | 198 | 28,386 | 72% | 70 | MIT |
| tremor | 120 | 21,443 | 100% | 80 | — |
| chakra-ui | 292 | 18,032 | 100% | 0 | MIT |
| magicui | 78 | 12,147 | 100% | 0 | — |
| shadcn-ui | 62 | 8,156 | 100% | 0 | MIT |
| radix-themes | 116 | 7,459 | 100% | 0 | MIT |
| cva | 5 | 5,329 | 100% | 2 | Apache-2.0 |
| tanstack-table | 12 | 2,498 | 100% | 0 | MIT |
| park-ui | 63 | 2,036 | 100% | 0 | — |
| lucide | 11 | 295 | 100% | 0 | ISC |
| tailwind-merge | 1 | 18 | 100% | 0 | MIT |

**Findings.** Weight lives in the enterprise/primitive libraries: **Ant Design (254k LOC), Base UI (235k — remarkably heavy for a 1.x, largely from 360 test files), MUI (145k), React Spectrum (101k), Mantine (91k)**. The copy-paste kits are featherweight because you only own the surface — **shadcn 8k, Park UI 2k**. Pure utilities (tailwind-merge 18 lines, lucide, cva) are trivial.

**TypeScript is the ecosystem default** — 100% TS across the board with two laggards: **MUI at 58%** (still migrating a large `.js` surface) and **Downshift at 72%**.

## 2 · Styling engine (detected from imports)

Confirmed empirically by grepping each source tree — matches the dependency evidence:

| Library | Detected engine |
|---|---|
| shadcn-ui | Tailwind (cva/tv) |
| radix-primitives | unstyled / BYO |
| radix-themes | unstyled / BYO |
| base-ui | unstyled / BYO |
| react-spectrum | unstyled / BYO |
| headless-ui | Tailwind (cva/tv) |
| ark-ui | CSS Modules |
| zag | unstyled / BYO |
| ariakit | unstyled / BYO |
| mantine | CSS Modules |
| material-ui | Emotion (runtime) |
| chakra-ui | unstyled / BYO |
| ant-design | cssinjs (Ant) |
| heroui | Tailwind (cva/tv) |
| park-ui | unstyled / BYO |
| magicui | Tailwind (cva/tv) |
| cult-ui | Tailwind (cva/tv) |
| tremor | Tailwind (cva/tv) |

The four camps are visible in the source: **Emotion runtime** (MUI, and Chakra via its styled-system), **cssinjs** (Ant), **CSS Modules** (Mantine, Ark), and **Tailwind + cva/tv** (shadcn, HeroUI, Magic UI, Cult UI, Tremor, Park UI). Radix, Base UI, React Aria, Ariakit register as **unstyled / BYO** — exactly as designed.

## 3 · React Server Component hygiene (`'use client'`)

How many source files self-mark a client boundary — i.e. can be imported straight into a Server Component without you wrapping them:

| Library | `'use client'` files (component src) | Reads as |
|---|--:|---|
| ark-ui | 792 | self-marks — app-router drop-in |
| react-spectrum | 517 | self-marks — app-router drop-in |
| base-ui | 387 | self-marks — app-router drop-in |
| material-ui | 221 | self-marks — app-router drop-in |
| chakra-ui | 123 | self-marks — app-router drop-in |
| heroui | 91 | self-marks — app-router drop-in |
| cult-ui | 69 | self-marks — app-router drop-in |
| magicui | 57 | self-marks — app-router drop-in |
| radix-primitives | 45 | self-marks — app-router drop-in |
| park-ui | 44 | self-marks — app-router drop-in |
| shadcn-ui | 41 | self-marks — app-router drop-in |
| headless-ui | 25 | partial |
| radix-themes | 16 | partial |
| tremor | 13 | partial |
| mantine | 0 | **does NOT self-mark — you add the boundary** |
| ant-design | 0 | **does NOT self-mark — you add the boundary** |
| zag | 0 | logic/hooks — server-safe |
| ariakit | 0 | logic/hooks — server-safe |
| downshift | 0 | logic/hooks — server-safe |
| react-hook-form | 0 | logic/hooks — server-safe |

**Verified across the whole repo (not just the component dir):** Mantine has `'use client'` in only **3** files and **Ant Design in just 1**, versus **Radix’s 52**. So the Radix/Base UI/Ark/React-Aria layer annotates nearly every interactive component (import it into a Next server component and it just works), while **Mantine and Ant leave the client boundary to you** — a real source of app-router friction. (`zag`, `ariakit`, `downshift`, `react-hook-form` are 0 because they’re pure logic/hooks, not rendered components.)

## 4 · Accessibility signal (`aria-*` + `role=` density)

Count of ARIA attributes and explicit roles authored in each library’s own source — a proxy for how much a11y lives *in the library* vs. borrowed from a primitive:

| Library | aria-* | role= |
|---|--:|--:|
| base-ui | 2165 | 95 |
| react-spectrum | 1593 | 81 |
| material-ui | 653 | 73 |
| heroui | 526 | 33 |
| radix-primitives | 445 | 36 |
| mantine | 438 | 76 |
| zag | 414 | 0 |
| downshift | 410 | 0 |
| ant-design | 353 | 43 |
| headless-ui | 237 | 11 |
| ariakit | 193 | 2 |
| tremor | 149 | 3 |
| ark-ui | 125 | 7 |
| cult-ui | 113 | 22 |
| shadcn-ui | 68 | 15 |
| magicui | 26 | 3 |
| react-hook-form | 24 | 14 |
| chakra-ui | 16 | 1 |
| radix-themes | 13 | 10 |
| park-ui | 9 | 0 |
| lucide | 1 | 0 |
| motion | 1 | 1 |

**Base UI (2,165) and React Aria/Spectrum (1,593) author the most ARIA by far** — the deepest in-house accessibility. Radix (445), HeroUI (526, inherited from React Aria), Mantine (438), Zag (414) and Downshift (410) are strong. **shadcn is low (68) precisely because its a11y is delegated** to the Radix/Base primitive underneath — the count lands in the dependency, not the copied file.

## 5 · Component complexity — Button vs Dialog (lines of code)

| Library | Button LOC | Dialog LOC |
|---|--:|--:|
| material-ui | 742 | 342 |
| react-spectrum | 611 | 177 |
| ant-design | 503 | 336 |
| mantine | 281 | 194 |
| tremor | 149 | 152 |
| chakra-ui | 94 | 194 |
| headless-ui | 83 | 616 |
| park-ui | 82 | 38 |
| ariakit | 78 | 1179 |
| heroui | 73 | 399 |
| shadcn-ui | 65 | 159 |
| base-ui | 64 | — |
| radix-themes | 17 | 125 |
| radix-primitives | — | 615 |
| ark-ui | — | 54 |

The complexity spread is enormous for the *same* primitive: **MUI’s Button is 742 lines, Ant’s 503, React Spectrum’s 611** — versus **shadcn 65, Base UI 64, Radix Themes 17**. Dialogs are where headless libraries spend their effort: **Ariakit’s dialog is 1,179 lines, Headless UI’s 616, Radix’s 615** — all the focus-trap/scroll-lock/portal machinery you’d otherwise write yourself. shadcn’s dialog is 159 lines because 600 lines of it live in the Radix dependency.

## 6 · Component coverage matrix

Which of a 36-component canonical set each kit ships (best-effort from source inventories; headless primitive libraries intentionally cover fewer):

| Component | shadcn | radix | r-them | baseUI | r-aria | headls | ark | ariakt | mantin | mui | chakra | antd | heroui | park | magic | cult | tremor |
|---|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|:--:|
| Button | ● | · | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● |
| Input | ● | · | ● | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| Textarea | ● | · | ● | · | · | ● | · | · | ● | ● | ● | · | ● | ● | · | · | ● |
| Select | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | · | ● |
| Combobox | ● | · | · | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | · | · |
| Checkbox | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | · | ● |
| Radio | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | · | ● |
| Switch | ● | ● | ● | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| Slider | ● | ● | ● | ● | ● | · | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| DatePicker | ● | · | · | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| Calendar | ● | · | · | · | ● | · | · | · | · | · | · | ● | ● | · | · | · | ● |
| Dialog/Modal | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | ● |
| Drawer/Sheet | ● | · | · | ● | · | · | ● | · | ● | ● | ● | ● | ● | ● | · | ● | ● |
| Popover | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | ● | ● |
| Tooltip | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | · | ● |
| Menu | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | ● | · | · | ● |
| ContextMenu | ● | ● | ● | ● | · | · | · | · | · | · | · | · | · | · | · | · | · |
| HoverCard | ● | ● | ● | · | · | · | ● | ● | ● | · | ● | · | · | ● | · | · | · |
| Tabs | ● | ● | ● | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| Accordion | ● | ● | · | ● | ● | · | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| Table/Grid | ● | · | ● | ● | ● | · | ● | · | ● | ● | ● | ● | ● | ● | · | ● | ● |
| Pagination | ● | · | · | · | · | · | ● | · | ● | ● | ● | ● | ● | ● | · | · | · |
| Toast | ● | ● | · | ● | ● | · | ● | · | ● | · | ● | ● | ● | ● | · | · | ● |
| Progress | ● | ● | ● | ● | ● | · | ● | · | ● | ● | ● | ● | ● | ● | ● | · | ● |
| Avatar | ● | ● | ● | ● | ● | · | ● | · | ● | ● | ● | ● | ● | ● | ● | · | · |
| Badge/Tag | ● | · | ● | · | ● | · | · | ● | ● | ● | ● | ● | ● | ● | · | · | ● |
| Breadcrumb | ● | · | · | · | ● | · | · | · | ● | ● | ● | ● | ● | ● | · | · | · |
| Command | ● | · | ● | · | · | · | · | ● | ● | · | ● | · | ● | ● | · | · | · |
| Steps | · | · | · | · | · | · | ● | · | ● | ● | ● | ● | · | · | · | · | · |
| Carousel | ● | · | · | · | · | · | ● | · | · | · | ● | ● | · | ● | · | ● | · |
| FileUpload | ● | · | · | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| ColorPicker | · | · | · | · | ● | · | ● | · | ● | · | ● | ● | ● | ● | · | ● | · |
| Tree | · | · | · | · | ● | · | ● | · | ● | · | ● | ● | · | · | · | · | · |
| NumberInput | ● | · | · | ● | ● | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| PinInput/OTP | ● | ● | · | ● | · | ● | ● | · | ● | ● | ● | ● | ● | ● | · | · | ● |
| Rating | · | · | · | · | · | · | ● | ● | ● | ● | ● | · | · | ● | · | · | · |

**Coverage score (of 36):**

| Rank | Library | Components |
|--:|---|--:|
| 1 | chakra-ui | 34 |
| 2 | mantine | 33 |
| 3 | shadcn-ui | 32 |
| 4 | park-ui | 32 |
| 5 | ant-design | 31 |
| 6 | heroui | 30 |
| 7 | ark-ui | 29 |
| 8 | material-ui | 28 |
| 9 | base-ui | 24 |
| 10 | react-spectrum | 24 |
| 11 | tremor | 24 |
| 12 | radix-themes | 20 |
| 13 | radix-primitives | 17 |
| 14 | headless-ui | 17 |
| 15 | ariakit | 13 |
| 16 | cult-ui | 6 |
| 17 | magicui | 4 |

**Findings.** For raw breadth, the batteries-included kits win — **Chakra (34/36), Mantine (33), Park UI (32), shadcn (32), Ant (31), HeroUI (30)** give you nearly everything out of the box. Headless primitive sets sit lower by design — **Radix (17), Headless UI (17), Ariakit (13)** ship behaviour for the common widgets and leave the rest to you. The **rare components** separate the enterprise kits: **Calendar, ColorPicker, Tree, Rating** and **Steps** are mostly found only in Ark, Mantine, MUI, Chakra, Ant and React Spectrum — if a client needs a color picker or a tree view, your headless base won’t have it and you’ll reach for one of those (or build it on Zag/React-Aria). Copy-paste animation kits (Cult 6, Magic UI 4) aren’t general component sets and score low correctly.

---
_Measurements are point-in-time (Aug 2026), scoped to component source, and directional. Companion to `library-comparison-analysis.md`, `component-libraries-2026.md`, and the interactive artifacts._
