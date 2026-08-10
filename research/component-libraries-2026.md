# The React / JS Component-Library Landscape — 2026

> **Deep-research report.** An exhaustive survey of **82 component libraries** (from an initial sweep of 86 candidates), analysing each on features, dependencies, bundle size, styling approach, and architectural patterns — plus a cross-cutting analysis of the trends and trade-offs that connect them.

_Figures gathered from official docs, GitHub, npm and Bundlephobia/bundlejs, current as of **August 2026**. Every numeric figure carries a confidence rating in the per-library appendix; where a number could not be verified it is marked as an estimate rather than invented._

**How this was produced:** a multi-agent research workflow — four parallel discovery sweeps (mainstream · headless/modern · enterprise design systems · niche/newcomers), deduplicated into a canonical list, then 18 parallel deep-research batches, then a synthesis pass. 23 agents, ~1.05M tokens, 519 tool calls.

---

## Contents

1. [The one-paragraph version](#the-one-paragraph-version)
2. [Landscape overview](#landscape-overview)
3. [Taxonomy — the eight archetypes](#taxonomy--the-eight-archetypes)
4. [Master comparison table (all 82)](#master-comparison-table)
5. [Styling: the great retreat from runtime CSS-in-JS](#styling-the-great-retreat-from-runtime-css-in-js)
6. [Bundle size: the tree-shaking trap](#bundle-size-the-tree-shaking-trap)
7. [Dependencies: the shared kernel](#dependencies-the-shared-kernel)
8. [Architectural patterns & frameworks](#architectural-patterns--frameworks)
9. [What's hot / what's fading in 2026](#whats-hot--whats-fading-in-2026)
10. [Recommendations by use case](#recommendations-by-use-case)
11. [Appendix — full per-library profiles](#appendix--full-per-library-profiles)

---

## The one-paragraph version

The component library is no longer a monolith — it's a **layered supply chain**. A thin behaviour/accessibility primitive (Radix, Base UI, Ark UI/Zag, React Aria) sits at the bottom; a styled/token layer sits on top; a blocks/templates layer increasingly sits on top of that. The industry is in a systematic **retreat from runtime CSS-in-JS** (Emotion/styled-components) toward zero-runtime extraction and Tailwind + CSS-variable tokens, driven almost entirely by **React Server Components** and performance. The **copy-paste / "own your code"** model that shadcn/ui pioneered has become the default for new apps and spawned a whole registry economy. Almost the entire ecosystem shares a **small kernel of dependencies** — `@floating-ui` for positioning, `@radix-ui` / React Aria / Zag for behaviour, `motion` (ex-framer-motion) for animation — so "82 libraries" is far less diverse under the hood than it looks.

---

## Landscape overview

By 2026 the React component-library landscape has resolved into a **layered supply chain** rather than a field of monolithic kits. The defining structural fact is that almost nothing ships behavior and pixels as one indivisible blob anymore: a thin **behavior/accessibility primitive layer** (Radix, Base UI, Ark UI/Zag.js, React Aria, Headless UI, Ariakit, Downshift, TanStack Table) sits at the bottom, a **styled/token layer** sits on top of it, and increasingly a **blocks/templates layer** sits on top of that. You can see the same spine everywhere once you look: shadcn/ui and Radix Themes on Radix; Chakra v3 on Ark UI on Zag; React-Bootstrap on @restart/ui; Ant Design on @rc-component; HeroUI and gluestack on Adobe React Aria; Park UI and Skeleton on Ark/Zag; Fumadocs and Tailark on shadcn on Radix/Base UI. The interesting question about any 2026 library is no longer "what does it give me" but "what layer is it, and what is underneath it."

The second seismic shift is **the retreat from runtime CSS-in-JS**. The 2014–2020 generation was overwhelmingly Emotion/styled-components/Styletron at runtime (MUI, Chakra, Grommet, Base Web, Theme UI, Rebass, EUI, Grafana UI, Twilio Paste, Workday Canvas). The 2021–2026 cohort is systematically dismantling that: Mantine ripped Emotion out in v7 (2023) for CSS Modules + CSS variables; Primer React deleted styled-components and the `sx` prop in v38 for CSS Modules; MUI added the zero-runtime Pigment CSS path; Atlaskit is migrating Emotion → Compiled; Fluent uses atomic build-extractable Griffel; Braid ships vanilla-extract; Tamagui ships an optimizing compiler. The proximate cause is **React Server Components** — runtime style engines force a `'use client'` boundary and an SSR cache dance, and libraries that couldn't adapt (Theme UI, Rebass) have gone dormant precisely because of it.

The third movement is the **copy-paste / "own your code" model** that shadcn/ui pioneered in 2023 and that has since become the dominant new-app pattern. Instead of an npm runtime dependency, a CLI copies editable source into your repo over a headless primitive. By 2026 this spawned an entire registry economy — Park UI, Tailark, Cult UI, Magic UI, Aceternity, Motion Primitives, Animata, neobrutalism, Catalyst, and cross-platform variants (React Native Reusables, gluestack v3) — plus MCP servers so AI agents can install components. shadcn itself joined Vercel; Radix was acquired by WorkOS; Base UI (from Radix/Floating UI/MUI alumni) hit 1.0 in Dec 2025 and became shadcn's default primitive in July 2026.

Underneath both trends is **near-universal convergence on CSS-variable design tokens** as the theming substrate, whether the surface API is Tailwind classes (shadcn, HeroUI, Skeleton), compiled CSS (Radix Themes, Mantine, Cloudscape), or Sass (Carbon, Blueprint, USWDS). Tokens-as-CSS-custom-properties is the one thing a Carbon, a Radix Themes, and a shadcn theme all agree on.

Finally, 2026 shows real **consolidation and attrition at the edges**. Web components are staging a comeback for enterprise/multi-brand design systems (Shopify publicly abandoned Polaris React for framework-agnostic web components; SAP UI5, Porsche, Nord, and Shoelace→Web Awesome all wrap Lit/Stencil elements). Meanwhile a cluster of once-prominent React kits are effectively frozen or at-risk: Backpack's repo was archived Aug 2026, Semantic UI React and Evergreen are stale, SLDS React breaks under React 19, and Reactstrap/Base Web/Headless UI have visibly slowed.

---

## Taxonomy — the eight archetypes

The 86 libraries sort into a handful of clear archetypes. Many libraries deliberately straddle two — noted where relevant.

**1. Batteries-included styled design systems (opinionated, ship visuals + behavior).** MUI, Ant Design, Chakra UI, Mantine, PrimeReact, HeroUI, Grommet, Evergreen, Radix Themes, React Spectrum, Base Web. These are the "install one package, get a whole app UI" kits. Sub-cluster: **enterprise/data-dense** house systems — Fluent UI (Microsoft), Carbon (IBM), Cloudscape (AWS), Blueprint (Palantir), rsuite, EUI (Elastic), Atlaskit (Atlassian), Polaris (Shopify), SLDS React (Salesforce), Gestalt (Pinterest), Braid (SEEK), Workday Canvas, Twilio Paste, Grafana UI, Backpack (Skyscanner), Nord (Nordhealth) — opinionated, brand-locked, tokened, often company-internal-first.

**2. Headless behavior/accessibility primitives (zero styles).** React ecosystem: Radix Primitives, Base UI, React Aria Components, React Aria hooks, Headless UI, Ark UI, Zag.js, Ariakit, Downshift, TanStack Table/Virtual. Other-framework peers built the same way: Reka UI (Vue, ex-Radix Vue), Kobalte + Corvu (Solid), Melt UI + Bits UI (Svelte). Zag.js and React Aria hooks are the deepest layer of all — pure behavior engines that other headless libraries (Ark UI) wrap.

**3. Copy-paste / registry ("own your code") kits.** shadcn/ui (the archetype), Park UI, Tailark, Cult UI, Magic UI, Aceternity, Motion Primitives, Animata, RetroUI/neobrutalism, neobrutalism-components, Catalyst (paid), React Native Reusables, gluestack-ui v3. Not npm runtime deps — CLI/registry distributes editable source over a headless base.

**4. CSS-only / Tailwind-plugin frameworks (no React component model).** DaisyUI, Preline, Franken UI, NES.css — you write the markup, they supply classes/tokens (and sometimes vanilla-JS behavior).

**5. Web-component-backed kits (framework-agnostic core + React wrapper).** Shoelace/Web Awesome, SAP UI5 Web Components for React, Porsche Design System, Nord, Ionic React, Onsen UI, Franken UI (Lit). Shopify Polaris is mid-pivot into this category.

**6. Styling engines / token primitives (not widget kits).** Theme UI, Rebass, NativeWind, and Tamagui's `@tamagui/core` — infrastructure that component libraries layer on.

**7. React Native / universal (RN + web).** Tamagui, React Native Paper, gluestack-ui, React Native Reusables, NativeWind, Ionic, Framework7, Onsen UI.

**8. Novelty/aesthetic niches.** Pixel/retro (pixel-retroui, NES.css, Arcade UI, RetroUI/neobrutalism); animation-first marketing effects (Aceternity, Magic UI, Motion Primitives, Cult UI, Animata); docs-specific (Fumadocs UI).

**This report groups the 82 libraries into these buckets:**

- **Styled design systems & component kits (batteries-included)** — 36 libraries
- **Headless / behaviour & accessibility primitives** — 15 libraries
- **Copy-paste / registry kits ("own your code")** — 4 libraries
- **CSS-only & Tailwind-plugin frameworks** — 3 libraries
- **Web-component-backed kits (framework-agnostic core)** — 4 libraries
- **React Native / universal (native + web)** — 8 libraries
- **Styling engines & token primitives** — 2 libraries
- **Novelty / aesthetic niches** — 10 libraries

---

## Master comparison table

_One row per library. **Bundle (gzip)** is the whole-barrel figure from Bundlephobia unless noted — read the [tree-shaking caveat](#bundle-size-the-tree-shaking-trap) before comparing these; for tree-shakeable libraries the real per-component cost is a small fraction. "Headless" = ships behaviour only, no visual styles. Full figures, representative single-component sizes, and sources are in the [appendix](#appendix--full-per-library-profiles)._

| # | Library | npm | Archetype | Styling | Headless | Bundle (gzip, barrel) | Key dependencies |
|---|---------|-----|-----------|---------|----------|-----------------------|------------------|
| 1 | Material UI (MUI) | `@mui/material` | Styled | CSS-in-JS (runtime) | No | ~153 KB | @mui/system, @emotion/react + @emotion/styled (peer, defaul… |
| 2 | Ant Design | `antd` | Styled | CSS-in-JS (runtime) | No | ~447 KB | @rc-component/* headless primitives (form, table, menu, dia… |
| 3 | Chakra UI | `@chakra-ui/react` | Styled | CSS-in-JS (runtime) | No | ~300 KB | @ark-ui/react (headless components powered by Zag.js statec… |
| 4 | Mantine | `@mantine/core` | Styled | Zero-runtime CSS | No | ~161 KB | @mantine/hooks (peer), @floating-ui/react, react-remove-scr… |
| 5 | React-Bootstrap | `react-bootstrap` | Styled | Plain CSS/Sass | No | ~38.5 KB | @restart/ui (headless behavior primitives), @restart/hooks,… |
| 6 | PrimeReact 🏢 | `primereact` | Styled | Plain CSS/Sass | Partial | ≈ 308 KB | v11 main package depends on @primereact/core and @primereac… |
| 7 | Fluent UI React (v9) 🏢 | `@fluentui/react-components` | Styled | Zero-runtime CSS | No | ~316 KB | @griffel/react (atomic CSS-in-JS), @fluentui/react-tabster… |
| 8 | Semantic UI React | `semantic-ui-react` | Styled | Plain CSS/Sass | No | ~253 KB | lodash + lodash-es (heavy), react-popper + @popperjs/core (… |
| 9 | HeroUI (formerly NextUI) | `@heroui/react` | Styled | Tailwind | Partial | ≈ 13.1 KB | React Aria / react-aria-components + @react-stately/@react-… |
| 10 | Grommet | `grommet` | Styled | CSS-in-JS (runtime) | No | ~178 KB | styled-components (peer, ^5.1\|\|^6), grommet-icons, @emoti… |
| 11 | Evergreen | `evergreen-ui` | Styled | CSS-in-JS (runtime) | No | ~251 KB | ui-box (style-prop primitive), downshift (autocomplete/comb… |
| 12 | Palantir Blueprint 🏢 | `@blueprintjs/core` | Styled | Plain CSS/Sass | No | ~91 KB | @floating-ui/react AND react-popper/@popperjs/core (positio… |
| 13 | Carbon Design System (@carbon/rea… 🏢 | `@carbon/react` | Styled | Plain CSS/Sass | No | ~198 KB | @carbon/styles (Sass tokens/styles), @carbon/icons-react, @… |
| 14 | React Suite (rsuite) 🏢 | `rsuite` | Styled | Plain CSS/Sass | No | ~187 KB | rsuite-table (data grid), schema-typed (form validation sch… |
| 15 | Tremor | `@tremor/react` | Styled | Tailwind | No | ~222 KB | recharts ^2.13 (charts), @headlessui/react 2.2 (interactive… |
| 16 | Flowbite React | `flowbite-react` | Styled | Tailwind | No | ~78 KB | @floating-ui/react (positioning), tailwind-merge (v2 and v3… |
| 17 | Reactstrap | `reactstrap` | Styled | Plain CSS/Sass | No | ~43.7 KB | @popperjs/core + react-popper (positioning for Dropdown/Too… |
| 18 | Gestalt 🏢 | `gestalt` | Styled | Zero-runtime CSS | No | ~185.8 KB | @floating-ui/react (Popover/Tooltip/Dropdown positioning),… |
| 19 | Radix Themes | `@radix-ui/themes` | Styled | Zero-runtime CSS | No | ~63 KB | radix-ui (the unstyled Radix Primitives — behavior/accessib… |
| 20 | React Spectrum 🏢 | `@adobe/react-spectrum` | Styled | Zero-runtime CSS | No | ~108 KB | react-aria, react-stately, react-aria-components (its primi… |
| 21 | Atlassian Design System (Atlaskit) 🏢 | `@atlaskit/*` | Styled | Zero-runtime CSS | No | 45 KB | @compiled/react (Compiled CSS-in-JS), @atlaskit/tokens (des… |
| 22 | Shopify Polaris (React) 🏢 | `@shopify/polaris` | Styled | Zero-runtime CSS | No | ~116 KB | @shopify/polaris-tokens (design tokens), @shopify/polaris-i… |
| 23 | Salesforce Lightning Design Syste… 🏢 | `@salesforce/design-system-react` | Styled | Plain CSS/Sass | No | ~176 KB | classnames (BEM class composition), popper.js ^1 (legacy Po… |
| 24 | Elastic EUI (Elastic UI Framework) 🏢 | `@elastic/eui` | Styled | CSS-in-JS (runtime) | No | ~931 KB | @emotion/react + @emotion/css (styling), @elastic/eui-theme… |
| 25 | GitHub Primer React 🏢 | `@primer/react` | Styled | Zero-runtime CSS | No | ~38 KB | @primer/primitives (design tokens), @primer/behaviors (beha… |
| 26 | Base Web (Uber) 🏢 | `baseui` | Styled | CSS-in-JS (runtime) | No | ~28 KB | styletron-standard/styletron-react (styling, peer), react-f… |
| 27 | Backpack (Skyscanner) 🏢 | `@skyscanner/backpack-web` | Styled | CSS-in-JS (runtime) | No | unverified | @emotion/react + @emotion/cache (styling), @skyscanner/bpk-… |
| 28 | Cloudscape (AWS) 🏢 | `@cloudscape-design/components` | Styled | Zero-runtime CSS | No | ~219 KB | @dnd-kit/core + sortable + utilities (drag-drop reordering)… |
| 29 | Workday Canvas Kit (React) 🏢 | `@workday/canvas-kit-react` | Styled | CSS-in-JS (runtime) | No | ~151 KB | @emotion/react, @emotion/styled (CSS-in-JS runtime), @workd… |
| 30 | Twilio Paste 🏢 | `@twilio-paste/core` | Styled | CSS-in-JS (runtime) | No | ~371 KB | Aggregates ~90+ @twilio-paste/* packages (box, button, moda… |
| 31 | react-uswds (US Web Design System) 🏢 | `@trussworks/react-uswds` | Styled | Plain CSS/Sass | No | ~53 KB | Effectively zero runtime npm deps in the shipped bundle; re… |
| 32 | Grafana UI 🏢 | `@grafana/ui` | Styled | CSS-in-JS (runtime) | No | ~1 MB | @emotion/css, @emotion/react, @emotion/serialize; @grafana/… |
| 33 | Braid Design System (SEEK) 🏢 | `braid-design-system` | Styled | Zero-runtime CSS | No | ~145 KB | @vanilla-extract/css + sprinkles + dynamic + css-utils (sty… |
| 34 | Once UI | `@once-ui-system/core` | Styled | Zero-runtime CSS | No | 300 KB | recharts ^3 (data viz), react-icons ^5, prismjs ^1.30 (code… |
| 35 | Skeleton (React package) | `@skeletonlabs/skeleton-react` | Styled | Tailwind | No | 25 KB | ~31 @zag-js/* state-machine packages (@zag-js/react core +… |
| 36 | Fumadocs UI | `fumadocs-ui` | Styled | Unstyled | No | 200 KB | Many @radix-ui/react-* primitives (dialog, popover, tabs, a… |
| 37 | Radix UI Primitives | `radix-ui` | Headless | Unstyled | Yes | ≈ 71.7 KB | @floating-ui/react-dom (positioning, via react-popper), rea… |
| 38 | Base UI | `@base-ui/react` | Headless | Unstyled | Yes | ~145 KB | @floating-ui/react-dom + @floating-ui/utils (positioning),… |
| 39 | React Aria Components | `react-aria-components` | Headless | Unstyled | Yes | ≈ 271.5 KB | react-aria (hooks), react-stately (state), @internationaliz… |
| 40 | Headless UI | `@headlessui/react` | Headless | Unstyled | Yes | ≈ 63 KB | @react-aria/focus + @react-aria/interactions (Adobe focus/i… |
| 41 | Ark UI | `@ark-ui/react` | Headless | Unstyled | Yes | ≈ 280 KB | @zag-js/* — one finite-state-machine package per component… |
| 42 | React Aria (hooks) | `react-aria` | Headless | Unstyled | Yes | ~177 KB | react-stately (state layer), @react-types/shared, @internat… |
| 43 | Zag.js | `@zag-js/react` | Headless | Unstyled | Yes | ~4.2 KB | @zag-js/core, @zag-js/store, @zag-js/types, @zag-js/utils.… |
| 44 | Ariakit (formerly Reakit) | `@ariakit/react` | Headless | Unstyled | Yes | ~61 KB | @ariakit/react-core (the behavior/logic core); very lean ru… |
| 45 | Downshift | `downshift` | Headless | Unstyled | Yes | ~15.2 KB | @babel/runtime, compute-scroll-into-view (scroll active ite… |
| 46 | TanStack Table (headless family:… | `@tanstack/react-table` | Headless | Unstyled | Yes | ~31.7 KB | react-table: @tanstack/table-core + @tanstack/react-store (… |
| 47 | Reka UI (formerly Radix Vue) | `reka-ui` | Headless | Unstyled | Yes | ≈171KB | @floating-ui/dom + @floating-ui/vue (positioning), @vueuse/… |
| 48 | Kobalte | `@kobalte/core` | Headless | Unstyled | Yes | ≈67.6KB | @floating-ui/dom (positioning), @kobalte/utils, several @so… |
| 49 | Corvu | `corvu` | Headless | Unstyled | Yes | ≈6.0KB | Small focused SolidJS deps: solid-dismissible, solid-focus-… |
| 50 | Melt UI | `@melt-ui/svelte` | Headless | Unstyled | Yes | ~68 KB | @floating-ui/dom, @floating-ui/core (positioning), focus-tr… |
| 51 | Bits UI | `bits-ui` | Headless | Unstyled | Yes | ~15 KB | runed (Svelte 5 utilities), svelte-toolbelt, @floating-ui/d… |
| 52 | shadcn/ui | `shadcn` | Copy-paste | Tailwind | No | 5 KB | Added to YOUR package.json by the generated code: @base-ui-… |
| 53 | Park UI | `@park-ui/cli` | Copy-paste | Zero-runtime CSS | No | ~273.5 KB | @ark-ui/react (headless behavior, Zag.js state machines) +… |
| 54 | Tailark | `—` | Copy-paste | Tailwind | No | ~12.6 KB | A shadcn/ui project (Base UI default, or Radix), Tailwind C… |
| 55 | Catalyst (Tailwind Plus) | `—` | Copy-paste | Tailwind | No | ~61.5 KB | @headlessui/react (v2+, all interactive behavior/a11y), mot… |
| 56 | DaisyUI | `daisyui` | CSS framework | Tailwind | No | ~50 KB | none (zero runtime dependencies) — self-contained Tailwind… |
| 57 | Preline UI | `preline` | CSS framework | Tailwind | No | ~86 KB | @floating-ui/dom (positioning) plus optional integration de… |
| 58 | Franken UI | `franken-ui` | CSS framework | Plain CSS/Sass | No | ~26.5 KB | UIkit 3 (component foundation + behaviors), LitElement / li… |
| 59 | Shoelace / Web Awesome | `@shoelace-style/shoelace` | Web components | Web components | No | ~107 KB | lit (^3) as the web-components base, @lit/react (React wrap… |
| 60 | Nord Design System (Nordhealth) | `@nordhealth/react` | Web components | Web components | No | ~180 KB | @lit/react ^1.0.5 (React wrapper factory), @nordhealth/comp… |
| 61 | Porsche Design System (React) | `@porsche-design-system/componen…` | Web components | Web components | No | ~8 KB | @porsche-design-system/components-js@4.5.0 (the Stencil web… |
| 62 | SAP UI5 Web Components for React | `@ui5/webcomponents-react` | Web components | Web components | No | ~117 KB | Direct: @ui5/webcomponents-react-base, @tanstack/react-virt… |
| 63 | Onsen UI (React) | `react-onsenui` | RN/Universal | Plain CSS/Sass | No | ~7.8 KB | prop-types (direct). Hard runtime dependency on the `onsenu… |
| 64 | gluestack-ui (v3) | `Copy-paste via CLI; runtime beh…` | RN/Universal | Tailwind | No | 30 KB | @gluestack-ui/core (wraps Adobe React Aria: @react-aria/* +… |
| 65 | Tamagui | `tamagui` | RN/Universal | Zero-runtime CSS | No | ≈ 139 KB | Split into ~60 @tamagui/* internal packages (core, static c… |
| 66 | React Native Paper | `react-native-paper` | RN/Universal | Plain CSS/Sass | No | unverified | Runtime deps are tiny: color, use-latest-callback, @callsta… |
| 67 | React Native Reusables | `@react-native-reusables/cli` | RN/Universal | Tailwind | Partial | n/a (copy-paste) | NativeWind v4, @rn-primitives/* (native accessibility/behav… |
| 68 | Ionic React | `@ionic/react` | RN/Universal | Web components | No | ≈ 230 KB | @ionic/core (Stencil web-component library), ionicons (^8),… |
| 69 | Framework7 React | `framework7-react` | RN/Universal | Plain CSS/Sass | No | ≈ 34 KB | framework7-react has empty runtime deps/peers in its manife… |
| 70 | NativeWind | `nativewind` | RN/Universal | Tailwind | No | unverified | react-native-css-interop@0.2.6 (the actual build-time compi… |
| 71 | Theme UI | `theme-ui` | Styling engine | CSS-in-JS (runtime) | Partial | ~8.8 KB | @emotion/react (runtime CSS-in-JS engine) and Theme UI's ow… |
| 72 | Rebass | `rebass` | Styling engine | CSS-in-JS (runtime) | No | ~14.3 KB | reflexbox (its own Box/Flex layout primitives, emotion-base… |
| 73 | Cult UI | `—` | Novelty | Tailwind | No | ~44 KB | framer-motion / motion (animation), Tailwind CSS, clsx + ta… |
| 74 | Magic UI | `—` | Novelty | Tailwind | No | ~45KB | React, Tailwind CSS, Motion (framer-motion), clsx + tailwin… |
| 75 | Aceternity UI | `—` | Novelty | Tailwind | No | ~44 KB | motion / framer-motion (core animation), Tailwind CSS, clsx… |
| 76 | Motion Primitives | `—` | Novelty | Tailwind | No | ~44 KB | motion / framer-motion (core), Tailwind CSS, clsx + tailwin… |
| 77 | Animata | `—` | Novelty | Tailwind | No | ~0.5KB | motion ^12 (Motion, successor to framer-motion; optional pe… |
| 78 | RetroUI / NeoBrutalism (retroui.d… | `—` | Novelty | Tailwind | Partial | ~2KB | Choice of headless backend: @radix-ui/* OR @base-ui-compone… |
| 79 | neobrutalism-components (ekmas, n… | `—` | Novelty | Tailwind | No | ~2KB | Radix UI primitives (@radix-ui/react-*), class-variance-aut… |
| 80 | Retro UI (pixel) — pixel-retroui | `pixel-retroui` | Novelty | Zero-runtime CSS | No | 16.75KB | Runtime is essentially dependency-free beyond React: tslib… |
| 81 | NES.css (+ nes-react / nes-ui-rea… | `nes.css` | Novelty | Plain CSS/Sass | No | ~282KB | nes.css: ZERO dependencies (CSS only); you must add a pixel… |
| 82 | Arcade UI (arcadeui) | `arcadeui` | Novelty | Tailwind | No | ~24 KB | recharts (Chart), date-fns (Calendar), react-router-dom v7… |

🏢 = enterprise / company-backed design system.

---

## Styling: the great retreat from runtime CSS-in-JS

The single clearest arc in the whole dataset is **runtime CSS-in-JS → zero-runtime extraction → CSS variables / Tailwind / headless**, and it is driven by performance and React Server Components, not fashion.

**Generation 1 — runtime CSS-in-JS (the legacy tax).** The older styled kits generate CSS in the browser via Emotion, styled-components, or Styletron: MUI (Emotion `styled()`/`sx`), Grommet and (old) Primer (styled-components), Base Web (Styletron), Theme UI and Rebass (Emotion + styled-system), EUI, Grafana UI, Twilio Paste, Workday Canvas, Evergreen (ui-box). Every one of these pays a shared style-runtime cost on first component and forces a client boundary under Next's app router. Tellingly, the two purest expressions of this era — **Theme UI and Rebass — are now dormant**, explicitly because the ecosystem moved past runtime CSS-in-JS and RSC.

**Generation 2 — zero-runtime / build-time extraction.** The same authors are retrofitting or replacing the runtime: **Mantine removed Emotion in v7 (2023)** for CSS Modules + native CSS variables; **Primer React deleted styled-components + `sx` in v38** for CSS Modules; **MUI shipped Pigment CSS** as an optional build-time path; **Atlaskit is migrating Emotion → Compiled** (atomic, build-time); **Fluent uses Griffel** (atomic, SSR-extractable); **Braid ships vanilla-extract + sprinkles**; **Tamagui's `@tamagui/static` compiler** flattens to atomic CSS. A crucial nuance the data flags: **Chakra v3 markets a "Panda CSS + Ark" story but still ships Emotion at runtime** — it borrowed Panda's recipe/token model, not (yet) Panda's extraction. Don't assume "recipes" means zero-runtime.

**Generation 3 — Tailwind / utility-first + CSS variables.** The newest cohort skips style-runtime JS entirely. shadcn, HeroUI (Tailwind v4 + OKLCH tokens), Tremor, Flowbite, Catalyst, Skeleton (Tailwind v4), gluestack (NativeWind) and every copy-paste kit style with build-time Tailwind classes plus `cva`/`tailwind-variants` and a `cn()` (clsx + tailwind-merge) merge helper — a stack so standardized it's now a de-facto convention. DaisyUI and Franken UI push this to pure-CSS Tailwind plugins with **zero JS**.

**Cross-cutting substrate — CSS custom properties as the token layer.** Whatever the surface (Tailwind classes, compiled CSS, Sass), theming has converged on CSS variables: Radix Themes + Radix Colors, Mantine, Carbon/Blueprint/USWDS (Sass→CSS vars), rsuite, Cloudscape, Primer/@primer/primitives, shadcn `--background/--foreground`. The plain-CSS/Sass camp (React-Bootstrap, Reactstrap, Blueprint, Carbon, Polaris, USWDS, SLDS) never had a runtime tax and is now, ironically, well-positioned for RSC precisely because of it.

---

## Bundle size: the tree-shaking trap

**The headline caveat: almost every whole-barrel gzip number in this dataset is misleading, and in different directions.** They are only meaningful for libraries that are genuinely not tree-shakeable or that you import wholesale.

**The tree-shaking trap (barrel ≫ real usage).** The heaviest barrels belong to the most tree-shakeable libraries. EUI reports ~931 KB, Ark UI ~280 KB, React Aria Components ~271 KB, Ionic ~230 KB, Cloudscape ~219 KB, Fluent ~316 KB, PrimeReact ~308 KB, Chakra ~300 KB — yet a single Ark component pulls only its own Zag machine (~10–30 KB), a Radix Dialog is ~12.6 KB, a Fluent Button ~20.5 KB, a Twilio Paste Button ~4.6 KB against a ~371 KB core barrel. **Ark UI is the poster child**: its ~280 KB barrel references every Zag state machine, but real per-component cost is a small fraction. Quoting these barrels as "the cost" is simply wrong for any ESM/`sideEffects:false` package.

**The counter-example that breaks the rule — React Aria.** React Aria Components (~271 KB barrel) tree-shakes *poorly per component* because even one component drags in react-stately + `@internationalized/*` collections/i18n machinery (~30–60 KB for a representative component vs. ~10 KB for a Radix-class primitive). If you don't need Adobe's deep i18n/collections, you overpay. This is the honest asymmetry: tree-shaking rescues Ark/Radix/Base UI but only partially rescues React Aria.

**Lightest genuinely-small options.** pixel-retroui (~8 KB for the *entire* library incl. CSS), Downshift (~15 KB, one focused package), Zag adapter (~4.2 KB + per-machine), theme-ui core (~8.8 KB — but that *excludes* the mandatory ~7–8 KB Emotion runtime, a recurring footnote). React-Bootstrap (~38 KB barrel, ~5–7 KB single Button) and Primer v38 (~38 KB, down from its styled-components era) are lean.

**Headless-vs-styled cost structure.** A headless primitive adds a few KB of behavior; the styling is your Tailwind (build-time, purged) — so a shadcn Button is "a few KB of JS." A styled design system instead charges a **first-component tax**: the first MUI import (~25 KB) drags in @mui/system + Emotion; the first Ant import (~35–45 KB) drags in the cssinjs runtime + shared @rc-component graph; thereafter each component adds only ~2–5 KB. So headless is cheaper at small N; styled amortizes better at large N but never sheds its style-runtime floor.

**The CSS-in-JS runtime floor is invisible in JS gzip.** Emotion/Styletron/ui-box libraries carry a style engine that must ship regardless (MUI, Chakra, Grommet, Base Web, EUI, Grafana). Zero-runtime libraries (Mantine CSS Modules, Radix Themes/Cloudscape compiled CSS, all Tailwind kits) have **no per-component style-runtime tax** — but many then ship a **separate, largely all-or-nothing stylesheet** (Polaris `styles.css`, Blueprint `blueprint.css` ~30 KB, Carbon's compiled Sass, USWDS CSS at hundreds of KB) that JS-gzip figures omit entirely.

**Copy-paste kits: no library number exists; the animation lib dominates.** For shadcn-family kits the meaningful cost is per-component + shared deps. For the animation-heavy ones (Aceternity, Magic UI, Cult UI, Motion Primitives, Animata, Catalyst) the dominant shared runtime is **Motion ~44 KB / framer-motion ~61 KB gzip**, amortized once — and specific effects can explode it (an Aceternity/Magic UI 3D globe pulls three.js at 120–160 KB+). Web-component kits (Ionic, Porsche) lazy-load component chunks at runtime, so their tiny wrapper gzip (Porsche ~8 KB) wildly understates delivered payload.

### Lightest vs. heaviest, at a glance

_Barrel gzip, ranked. **Remember the caveat above** — the heaviest barrels (EUI, Ark, React Aria, Fluent) are often the most tree-shakeable, so these numbers penalise exactly the libraries designed to be imported per-component._

| Library | Bundle (gzip, barrel) | Styling | Notes |
|---------|----------------------|---------|-------|
| Animata | ~0.5KB | Tailwind | No barrel import exists. A static component pulls only clsx (~0.5KB gz) + tai… |
| RetroUI / NeoBrutalism (retroui.d… | ~2KB | Tailwind | Per-component: a Button is just CVA + Tailwind classes, a few KB gz (CVA ~2KB… |
| neobrutalism-components (ekmas, n… | ~2KB | Tailwind | Same profile as shadcn/ui: a Button ≈ CVA (~2KB gz) + tailwind-merge (~7KB gz… |
| Zag.js | ~4.2 KB | Unstyled | 2 KB gzip; real cost depends on which machines you import — a representative… |
| shadcn/ui | 5 KB | Tailwind | Runtime cost = only the components you copy + their headless primitive (Base… |
| Corvu | ≈6.0KB | Unstyled | ' subpath isn't in exports), so measure per-primitive: @corvu/dialog ≈6.0KB g… |
| Onsen UI (React) | ~7.8 KB | Plain CSS/Sass | 8 kB gzip (35 kB min) per Bundlephobia. But it is non-functional without the… |
| Porsche Design System (React) | ~8 KB | Web components | MISLEADING as a total: the real UI implementation lives in @porsche-design-sy… |
| Theme UI | ~8.8 KB | CSS-in-JS (runtime) | 8 KB gzipped for the core `theme-ui` entry. SCOPE CAVEAT: this excludes the r… |
| Tailark | ~12.6 KB | Tailwind | Cost = the shadcn/ui primitives each added block uses (Base UI or Radix, ~12.… |
| HeroUI (formerly NextUI) | ≈ 13.1 KB | Tailwind | Representative single component: @heroui/button (v2 modular) ≈ 13.1 KB gzip (… |
| Rebass | ~14.3 KB | CSS-in-JS (runtime) | 3 kB gzip (40.1 kB minified) for the whole `rebass` barrel import per Bundlep… |
| Bits UI | ~15 KB | Unstyled | SCOPE/ESTIMATE: distributed as compiled-by-consumer components and fully tree… |
| Downshift | ~15.2 KB | Unstyled | 2 KB gzip (whole package — the realistic single-import cost since it is one s… |
| Retro UI (pixel) — pixel-retroui | 16.75KB | Zero-runtime CSS | 1.0: index.js 16.75KB min / ~4.07KB gz + index.css 20.9KB min / ~4.42KB gz →… |
| Arcade UI (arcadeui) | ~24 KB | Tailwind | REAL footprint is far larger: the Chart component pulls recharts (~100 KB+ gz… |
| Skeleton (React package) | 25 KB | Tailwind | ESTIMATE — a single component ≈ its Zag machine + shared @zag-js/react core ≈… |
| Franken UI | ~26.5 KB | Plain CSS/Sass | 5 KB gzip (measured from CDN); the Tailwind-style utilities CSS is ~92 KB gzi… |
| Base Web (Uber) | ~28 KB | CSS-in-JS (runtime) | 2) for the measured entry. Base Web is tree-shakeable, so per-component cost… |
| gluestack-ui (v3) | 30 KB | Tailwind | Runtime cost = only the components you add. SCOPE reference: each component p… |
| TanStack Table (headless family:… | ~31.7 KB | Unstyled | 7 KB gzip — SCOPE: the whole table engine, which is a single package (feature… |
| Framework7 React | ≈ 34 KB | Plain CSS/Sass | The real footprint requires the companion `framework7` core ≈ 69 KB gzip (inc… |
| GitHub Primer React | ~38 KB | Zero-runtime CSS | 35) for the measured entry — notably lower than the older styled-components-e… |
| React-Bootstrap | ~38.5 KB | Plain CSS/Sass | 5 KB gzip (Bundlephobia react-bootstrap@2.10.10: 38,479 B gzip). It is tree-s… |
| Reactstrap | ~43.7 KB | Plain CSS/Sass | 7 kB gzip (246 kB min) per Bundlephobia (6 deps). This is misleading for real… |
| Cult UI | ~44 KB | Tailwind | Shared cost is Framer Motion / motion ~44 KB gzip barrel (tree-shakeable; les… |
| Aceternity UI | ~44 KB | Tailwind | Weight is per-component and dominated by shared deps: motion (framer-motion)… |
| Motion Primitives | ~44 KB | Tailwind | Shared cost is motion (framer-motion) ~44 KB gzip barrel (tree-shakeable; les… |
| Magic UI | ~45KB | Tailwind | Dominant shared runtime is Motion ~45KB gzip (framer-motion ~61KB gzip); Tail… |
| Atlassian Design System (Atlaskit) | 45 KB | Zero-runtime CSS | Measured: @atlaskit/primitives ~628 B gzip (Box etc., peers excluded), @atlas… |
| DaisyUI | ~50 KB | Tailwind | bundlephobia shows ~50 KB gzip for the plugin JS (build-time only). What actu… |
| react-uswds (US Web Design System) | ~53 KB | Plain CSS/Sass | IMPORTANT caveat: this is JS only; the USWDS compiled CSS is imported separat… |
| Ariakit (formerly Reakit) | ~61 KB | Unstyled | g. Button, Combobox) is a small fraction of that after bundling |
| Catalyst (Tailwind Plus) | ~61.5 KB | Tailwind | Real runtime weight = its three deps: @headlessui/react ~61.5 KB gzip (only p… |
| Headless UI | ≈ 63 KB | Unstyled | Full barrel ≈ 63 KB gzip (209 KB min, v2.2.10, bundlephobia). Tree-shakeable… |
| Radix Themes | ~63 KB | Zero-runtime CSS | 3.0, 4 deps). Tree-shakeable per component, so importing e.g. only Button+Car… |
| Kobalte | ≈67.6KB | Unstyled | 6KB gzip (256.7KB min) at v0.13.13 per Bundlephobia — this is the FULL barrel… |
| Melt UI | ~68 KB | Unstyled | SCOPE CAVEAT: Melt is fully tree-shakeable — you import individual builders (… |
| Radix UI Primitives | ≈ 71.7 KB | Unstyled | Full barrel import of `radix-ui` ≈ 71.7 KB gzip. Representative SINGLE compon… |
| Flowbite React | ~78 KB | Tailwind | SCOPE CAVEAT: package is side-effect-free (sideEffects:false) and ESM, so rea… |
| Preline UI | ~86 KB | Tailwind | net, dropzone, nouislider, vanilla-calendar-pro). The core preline.js interac… |
| Palantir Blueprint | ~91 KB | Plain CSS/Sass | 18.0). Add the CSS (blueprint.css ~30 KB gzip) and, if used, the sizeable @bl… |
| Shoelace / Web Awesome | ~107 KB | Web components | SCOPE CAVEAT: web components are individually importable — a single element (… |
| React Spectrum | ~108 KB | Zero-runtime CSS | the 1.65 MB minified figure is an implausible ~15:1 ratio (typical JS is ~3-4… |
| Shopify Polaris (React) | ~116 KB | Zero-runtime CSS | SCOPE CAVEAT: ESM and tree-shakeable, so importing a single component (e.g. B… |
| SAP UI5 Web Components for React | ~117 KB | Web components | 25.0). Representative single component is far smaller since imports are per-c… |
| Tamagui | ≈ 139 KB | Zero-runtime CSS | Representative single component @tamagui/button ≈ 29 KB gzip. @tamagui/core s… |
| Base UI | ~145 KB | Unstyled | Because it's ESM with sideEffects:false, real usage is per-component: a singl… |
| Braid Design System (SEEK) | ~145 KB | Zero-runtime CSS | SCOPE: this is the full component surface; because styling is extracted to st… |
| Workday Canvas Kit (React) | ~151 KB | CSS-in-JS (runtime) | Tree-shakeable (hasSideEffects:false), so a single component (e.g. Button) co… |
| Material UI (MUI) | ~153 KB | CSS-in-JS (runtime) | 3.1). Representative SINGLE component: `import Button from '@mui/material/But… |
| Mantine | ~161 KB | Zero-runtime CSS | 5.1). Representative SINGLE Button est. ~15-20 KB gzip the first time (pulls… |
| Reka UI (formerly Radix Vue) | ≈171KB | Unstyled | 9KB min) at v2.10.1 per Bundlephobia — MISLEADING as a per-use figure: the pa… |
| Salesforce Lightning Design Syste… | ~176 KB | Plain CSS/Sass | SCOPE CAVEAT: importing a single component pulls less, but tree-shaking is li… |
| React Aria (hooks) | ~177 KB | Unstyled | shared React Aria/Stately runtime) is ~10.3 KB gzip. The higher-level react-a… |
| Grommet | ~178 KB | CSS-in-JS (runtime) | 56.0). Tree-shakeable ESM (es6/index.js), so real apps import far less; a sin… |
| Nord Design System (Nordhealth) | ~180 KB | Web components | Caveat: the React layer is thin @lit/react wrappers; nearly all weight is the… |
| Gestalt | ~185.8 KB | Zero-runtime CSS | 8 kB gzip (704 kB min) per Bundlephobia (v177) — very large as a single impor… |
| React Suite (rsuite) | ~187 KB | Plain CSS/Sass | 2.2) — JS only; the CSS (rsuite.min.css) is separate. Tree-shakeable ESM (esm… |
| Carbon Design System (@carbon/rea… | ~198 KB | Plain CSS/Sass | 113.0) — JS ONLY; the compiled Carbon Sass/CSS is substantial and separate (t… |
| Fumadocs UI | 200 KB | Unstyled | ESTIMATE — a typical docs page's client bundle is on the order of ~100–200 KB… |
| Cloudscape (AWS) | ~219 KB | Zero-runtime CSS | 0.1342). SCOPE: full-library figure; because styling is zero-runtime CSS Modu… |
| Tremor | ~222 KB | Tailwind | SCOPE CAVEAT: this is the entire package incl. Recharts charting engine; repr… |
| Ionic React | ≈ 230 KB | Web components | This OVERSTATES real cost because @ionic/core web components are lazy-loaded… |
| Evergreen | ~251 KB | CSS-in-JS (runtime) | 1.9). Tree-shakeable ESM (esm/index.js, no side effects) so per-component imp… |
| Semantic UI React | ~253 KB | Plain CSS/Sass | Tree-shaking is limited by its lodash/lodash-es usage. The separate Semantic… |
| React Aria Components | ≈ 271.5 KB | Unstyled | Full barrel ≈ 271.5 KB gzip (966 KB min, v1.20, bundlephobia); a large share… |
| Park UI | ~273.5 KB | Zero-runtime CSS | Runtime cost = only the Ark UI components you generate. SCOPE reference: the… |
| Ark UI | ≈ 280 KB | Unstyled | Full @ark-ui/react ≈ 280 KB gzip (1.02 MB min, v5.38, bundlephobia). BUT it i… |
| NES.css (+ nes-react / nes-ui-rea… | ~282KB | Plain CSS/Sass | min.css@2.3.0): ~282KB minified / ~34KB gzipped. It is a single CSS file (not… |
| Chakra UI | ~300 KB | CSS-in-JS (runtime) | 36.1). Representative SINGLE component est. ~30-40 KB gzip the first time (pu… |
| Once UI | 300 KB | Zero-runtime CSS | SCOPE: partially tree-shakeable ESM, so real cost depends heavily on whether… |
| PrimeReact | ≈ 308 KB | Plain CSS/Sass | 9.3 ≈ 308 KB gzip (1.24 MB min) for the full barrel — but it is tree-shakeabl… |
| Fluent UI React (v9) | ~316 KB | Zero-runtime CSS | 24 MB min — but it is tree-shakeable and you normally import per component. R… |
| Twilio Paste | ~371 KB | CSS-in-JS (runtime) | 6 KB gzip for a single Button (@twilio-paste/button). Tree-shakeable (hasSide… |
| Ant Design | ~447 KB | CSS-in-JS (runtime) | 5.4). Representative SINGLE Button est. ~35-45 KB gzip the first time (pulls… |
| Elastic EUI (Elastic UI Framework) | ~931 KB | CSS-in-JS (runtime) | SCOPE: full-library figure. A representative single component (EuiButton) is… |
| Grafana UI | ~1 MB | CSS-in-JS (runtime) | Best estimate: the full barrel import is well into the hundreds of KB to ~1 M… |

_Libraries distributed as copy-paste source (shadcn, Aceternity, Magic UI, Park UI, Catalyst, …) have **no single bundle number** — you ship only the components you paste plus shared deps (Tailwind at build-time, Radix/Base UI primitives, and `motion` ~44 KB for the animation kits)._

---

## Dependencies: the shared kernel

A striking amount of the ecosystem is built on a **shared kernel of a few behavior/positioning packages**, which is why "86 libraries" is less diverse under the hood than it looks.

**@floating-ui — the universal positioning primitive.** It appears under Radix, Base UI, React Aria, Headless UI, Ark UI (via Zag), Ariakit, Mantine, Blueprint, Flowbite, Gestalt, Grafana, Once UI, Preline, Shoelace, Braid, and the Vue/Solid/Svelte primitives (Reka, Kobalte, Corvu, Melt, Bits). Virtually every popover/tooltip/menu/select in 2026 is positioned by Floating UI. It has effectively won.

**@radix-ui — the default behavior substrate for the copy-paste economy.** shadcn (until Base UI became default), Tailark, Cult UI, Magic UI (interactive parts), neobrutalism, Fumadocs, Tremor Raw, and Radix Themes all sit on Radix. Consolidated into a single `radix-ui` package in Feb 2026 to cut node_modules duplication.

**framer-motion / "motion" — the animation monoculture.** The framer-motion→motion rename shows up as the shared animation runtime for Cult UI, Magic UI, Aceternity, Motion Primitives, Animata, Catalyst, HeroUI v2, Fumadocs, Once UI, and Carbon (the `motion` successor package). Animation is now almost synonymous with this one library.

**Adobe React Aria / React Stately — behavior-under-the-hood for polished styled kits.** Directly under HeroUI and gluestack v3; internally under Headless UI (@react-aria/focus + interactions), RetroUI (as a selectable backend), and Grafana (partial). Adobe's a11y engine quietly powers a lot of non-Adobe UIs.

**@zag-js — the state-machine engine.** Powers Ark UI, and through it Chakra v3, Park UI, and Skeleton (React + Svelte from one Zag core). A finite-state-machine behavior core shared across four frameworks.

**@internationalized/date (+number/string) — the i18n calendar/number substrate.** Reused by React Aria, Ark, Base UI, Melt, Reka, Kobalte, Skeleton, and gluestack. Date/calendar correctness has been commoditized into this one Adobe package.

**The `cn()` styling stack.** class-variance-authority + tailwind-merge + clsx is the shared variant/merge convention across the entire shadcn-derived world (shadcn, Cult, Magic, Aceternity, Animata, neobrutalism, Catalyst, RN Reusables). lucide-react is the near-default icon set alongside it.

**Older shared deps still lurking.** downshift (combobox a11y) under Evergreen, Carbon, Grafana, Backpack; react-transition-group under MUI, Reactstrap, React-Bootstrap, Polaris, Cloudscape, Carbon; heavy legacy lodash under Semantic UI, rsuite, SLDS (a tree-shaking and modernization drag flagged repeatedly).

**The "primitive layering" trend, stated plainly.** The dominant architecture of 2026 is: *headless behavior primitive → styled/token layer → optional blocks layer*. Nearly every actively-developed styled library is now a thin styled skin over a behavior engine it does not own — Radix Themes/shadcn on Radix, Chakra v3 on Ark on Zag, React-Bootstrap on @restart/ui, Ant on @rc-component, HeroUI/gluestack on React Aria, Park UI/Skeleton on Ark/Zag, Backpack even wrapping Ark + Radix + Chakra + downshift simultaneously. The hand-rolled, self-contained styled kit (Grommet, Evergreen, Semantic UI) is the fading exception, and those are exactly the stale ones.

---

## Architectural patterns & frameworks

Several component-API idioms recur across the set, and the *divergences* between them are as informative as the commonalities.

**Compound components (dot-notation parts).** The near-universal composition idiom: `Dialog.Root/Trigger/Portal/Content` (Radix, Base UI, Bits UI), `Form.Item`/`Menu.Item`/`Table.Column` (Ant), `Card.Body`/`Modal.Header` (React-Bootstrap, Reactstrap), `Accordion.Panel` (Flowbite). It has essentially displaced the monolithic prop-bag component — with a notable holdout in **Semantic UI React's prop-driven "semantic" API** (`<Button primary loading />`), which reads well but is exactly the pattern the modern set moved away from.

**Polymorphism — the one place the ecosystem splits three ways.** (1) **`asChild` + Slot** (merge behavior onto your element): Radix, Radix Themes, shadcn, Ark UI, Reka, and the Svelte `child` snippet analogue. (2) **`render` prop / element replacement**: Base UI and Ariakit deliberately chose this over `asChild`; React Aria uses render-prop state exposure. (3) **polymorphic `as`/`component`**: Headless UI, MUI, Mantine, Chakra, Bootstrap, Fluent, Twilio Paste, Primer. This `asChild` vs `render` vs `as` split is the clearest API-philosophy fault line in the data.

**The copy-paste / registry model.** shadcn's "own your code" via CLI + registry is the defining structural innovation of 2023–2026, now replicated by Park UI, Tailark, Cult UI, Magic UI, Aceternity, Motion Primitives, neobrutalism, Catalyst, RN Reusables, and gluestack v3 — with `components.json`, custom/third-party registries, and `migrate` commands. It trades "get updates via npm" for "full ownership + free restyling."

**Primitives + themes split.** Libraries increasingly ship a headless package and a styled package as siblings: MUI spun out Base UI; Radix ships Primitives *and* Themes; Chakra rebuilt onto Ark; PrimeReact v11 split `@primereact/headless` from `@primereact/styles`. Behavior and presentation are becoming separately versioned products.

**Design tokens as CSS variables — a truly universal pattern.** From `createTheme` (MUI) to ConfigProvider algorithms (Ant) to Radix Colors scales to Carbon/USWDS Sass tokens to shadcn `--background` — every serious system exposes a token layer, overwhelmingly as CSS custom properties.

**Prop-getter / hooks-first headless.** Downshift, React Aria hooks, and Zag's `connect()` return spreadable DOM prop objects (`getInputProps`, `getItemProps`). Melt UI's Svelte **builder pattern** (`createDialog` returns stores + actions) is the same idea in idiomatic Svelte. These are the "behavior without markup" APIs the styled layers consume.

**State machines and models.** Zag/Ark expose explicit inspectable FSMs; Workday Canvas and Fluent expose a **models/behaviors + state-hooks** decomposition (`createModelHook`, `useButton_unstable`) that separates state from presentation for deep recomposition.

**RSC-first as a design goal (new).** Fumadocs is purpose-built for the app router (peer-deps Next 16 / React 19.2); shadcn, Radix Themes, and post-v38 Primer advertise clean RSC stories; the runtime-CSS-in-JS kits (Theme UI, Grafana, EUI, Base Web) explicitly cannot, and say so.

**Style-props APIs** (Chakra `bg="blue.500"`, Twilio Paste/Evergreen Box, Braid `atoms`, Theme UI `sx`, Rebass `variant`) persist as an ergonomic layer, but the zero-runtime versions (Braid's compiled sprinkles) are ascendant while the Emotion-runtime versions (Theme UI, Rebass) are fading.

---

## What's hot / what's fading in 2026

**What's hot / new in 2024–2026:**

- **Base UI's arrival as a first-class primitive.** From Radix/Floating UI/MUI alumni, 1.0 in Dec 2025, renamed `@base-ui/react`, and **adopted as shadcn's default primitive in July 2026** (with Radix still supported and a `shadcn migrate radix` path). Its `render`-prop composition is a deliberate alternative to Radix's `asChild`.
- **Consolidation of the primitive layer.** Radix acquired by WorkOS and revived after its 2023–24 slowdown; the `@radix-ui/react-*` graph collapsed into a single `radix-ui` package (Feb 2026). shadcn joined Vercel and turned into a registry/distribution platform with **MCP support**.
- **AI/MCP codegen harnesses shipping *inside* libraries.** shadcn, SAP UI5 (`@ui5/webcomponents-react-mcp`), Aceternity, RetroUI/neobrutalism, and Cult UI ship MCP servers; Once UI ships an `ai/` context pack; this "let an agent search/preview/install our components" pattern is brand-new and spreading fast.
- **Zero-runtime CSS-in-JS maturity.** Pigment CSS (MUI), Compiled (Atlaskit), Panda/vanilla-extract (Park UI, Braid), Griffel (Fluent), and Tamagui's compiler make build-time extraction the default expectation.
- **Tailwind v4 + the `cn()` convention** as the assumed styling substrate for new kits (HeroUI, Skeleton, Catalyst, the whole copy-paste economy).
- **The framer-motion → "motion" rebrand** as the animation monoculture, and an explosion of **animation-first marketing kits** (Aceternity, Magic UI, Cult UI, Motion Primitives, Animata).
- **Universal RN + web from one codebase.** Tamagui, gluestack v3 (NativeWind + React Aria), React Native Reusables ("shadcn for RN"), with NativeWind as the shared styling engine.
- **Web components resurgent for enterprise/multi-brand systems** — and, dramatically, **Shopify publicly abandoned Polaris React** for framework-agnostic web components (stabilized Oct 2025), joining SAP UI5, Porsche, Nord, and Shoelace→Web Awesome.
- **HeroUI (ex-NextUI) v3** and **Chakra v3** both ground-up rewrites onto headless engines (React Aria; Ark/Zag).

**What's fading or at-risk (be honest about maintenance):**

- **Runtime CSS-in-JS as a default** — Theme UI and Rebass are dormant; styled-components is being actively removed (Mantine v7, Primer v38, Atlaskit).
- **Stale/frozen React kits:** Semantic UI React (no React 19, last release ~2022), Evergreen (no release since 2023, "Inactive"), Onsen UI React (~3 yrs quiet), Reactstrap (slowing), Base Web and Headless UI (velocity dropped).
- **Actively deprecated/broken:** Shopify Polaris React (frozen at 13.9.x), SLDS React (uses `findDOMNode`, breaks on React 19), neobrutalism-components (explicit "no longer maintained" banner), Arcade UI (abandoned), @melt-ui/svelte (superseded by the `melt` runes rewrite).
- **Archived/sunset in 2026:** **Skyscanner Backpack's repo was archived Aug 5 2026** (one day after its last publish — treat as high-risk); **Shoelace is archived** and continues as Web Awesome; **Franken UI is being superseded by "0build."**
- **Fading label, evolving reality:** Tremor pivoted from the batteries-included npm lib to copy-paste "Tremor Raw"; PrimeReact archived its classic repo for the v11 PrimeUI monorepo.

---

## Recommendations by use case

Match the archetype to the job rather than chasing a single "best" library.

**Building your own design system (you want to own tokens + look).** Start from a headless primitive and add your styling: **Base UI** (modern, LTS-committed, `render`-prop composition) or **Radix Primitives** (mature, huge ecosystem) or **Ark UI/Zag** (cross-framework, broadest catalog). Style with **Panda CSS or vanilla-extract** (zero-runtime) or Tailwind. Park UI is the ready-made "styled shadcn with real design tokens" if you want a head start. Avoid runtime-CSS-in-JS foundations here — RSC and perf will fight you.

**Ship fast, keep ownership (the modern default).** **shadcn/ui** (Base UI default, or Radix) — editable source, CSS-variable tokens, first-class app-router story, a registry of blocks/themes. This is the safe center of gravity for a new Next.js app.

**Ship fast, don't want to own code (batteries-included).** **Mantine** (zero-runtime CSS Modules, huge feature set, clean SSR) is the strongest all-rounder for RSC-era apps; **MUI** (with Pigment CSS if you can) or **Chakra v3** if you prefer their ecosystems; **Ant Design** if the app is form/table-heavy. Be aware Chakra v3 still ships Emotion at runtime despite the "Panda" framing.

**Minimal bundle.** Per-primitive headless (**Radix**, **Headless UI**, **Zag/Ark single components**, **Downshift**) + Tailwind/CSS Modules. Import per-component, never the barrel. **Avoid React Aria if you don't need its i18n/collections** — it tree-shakes worst of the headless set. Avoid whole-barrel styled kits with a CSS-in-JS runtime floor (EUI, Base Web, Grafana).

**Enterprise / data-dense internal tools.** **Fluent UI** (Microsoft shops), **Carbon** (IBM), **Cloudscape** (AWS-console feel, Apache-2.0), **Blueprint** (dense desktop tables/trees), **PrimeReact** or **Ant** (breadth + DataTable), **MUI X** for premium grid/pickers/charts. All actively maintained and token-driven; pick by ecosystem fit.

**RSC / Next.js app router.** Favor zero-runtime: **shadcn**, **Radix Themes**, **Mantine**, **Primer v38**, and **Fumadocs UI** for docs sites. Explicitly avoid runtime-CSS-in-JS libraries (**Theme UI**, **Grafana UI**, **EUI**, **Base Web**, classic MUI/Emotion) unless you accept client boundaries + SSR caches.

**Deepest accessibility + internationalization.** **React Aria / React Aria Components** (or the full **React Spectrum** if Adobe's look is fine) — localized dates/numbers, RTL, adaptive interactions, drag-and-drop. Worth the heavier per-component weight when a11y/i18n is the requirement.

**Maximum customization inside a styled kit.** **Base Web** (Overrides API), **Mantine** (`styles`/`classNames`/`unstyled`), or **PrimeReact** (PassThrough) let you restyle/replace any internal part without forking.

**Universal React Native + web.** **Tamagui** (compiler, best web perf), **gluestack v3** or **React Native Reusables** (copy-paste + NativeWind), with **NativeWind** as the styling engine; **React Native Paper** for straight Material Design on native.

**Cross-framework via web components.** **Shoelace/Web Awesome**, **SAP UI5**, or **Porsche** when the same design system must serve React, Vue, and plain HTML.

**Marketing / landing-page animation.** **Aceternity** and **Magic UI** for maximum-impact effects, **Motion Primitives** for restrained micro-animation, **Cult UI** for app/AI-pattern flourishes — budget for the shared Motion runtime and watch for three.js-heavy effects.

**Avoid for greenfield (maintenance risk).** Semantic UI React, Evergreen, Onsen UI, SLDS React (React 19 breakage), Shopify Polaris React (pivoted to web components), **Skyscanner Backpack (repo archived Aug 2026)**, neobrutalism-components (unmaintained), Arcade UI, and Rebass/Theme UI (dormant). Fine for maintaining existing apps; not for new bets.

---

## Appendix — full per-library profiles

_Every library, grouped by archetype. Fields left blank were not applicable or not verifiable._

### Styled design systems & component kits (batteries-included) (36)

#### Material UI (MUI)

*The default-choice, most-adopted React library: 100+ polished Material Design components, an industry-standard theming engine, and paid MUI X data layers for enterprise needs. Main tradeoff is weight and an Emotion CSS-in-JS runtime (mitigated by the new Pigment CSS zero-runtime option) plus the opinionated Material aesthetic. Best fit: teams wanting a batteries-included, well-supported design system.*

- **First released:** 2014 (as material-ui)
- **Latest version:** 9.3.1 (registry 'latest', Aug 2026). NOTE: MUI advanced fast through majors in 2025-26; the package now peers on @mui/material-pigment-css ^9.3.0 and react-is ^19.2.8.
- **Maintenance:** Very active — commercially backed (MUI org), repo pushed within the last few days (Aug 2026), ~1,500 open issues at high volume
- **Weekly downloads:** ~10.1M (npm API, week ending 2026-08-08) — the most-downloaded of the batch
- **GitHub stars:** ~98,700 (GitHub API, mui/material-ui)
- **License:** MIT (Core is free forever; MUI X Data Grid/Date Pickers/Charts have paid Pro/Premium tiers)
- **Component count:** 100+ Material Design components (plus Joy UI alt design system, and MUI X layers: Data Grid, Date/Time Pickers, Charts, Tree View)
- **Styling approach:** CSS-in-JS via Emotion at runtime by default (styled() + sx prop). styled-components also supported. NEW: optional zero-runtime path via Pigment CSS (@mui/material-pigment-css peer dep) that extracts styles at build time. Powerful design-token theming engine (createTheme).
- **Headless?:** No — fully styled Material Design. (The old @mui/base headless layer was spun out into the separate Base UI project.)
- **RSC / app-router:** Partial — interactive components are client components ('use client'); works in the Next.js app router but needs a client boundary and an Emotion SSR cache setup. Pigment CSS improves static/RSC extraction.
- **Bundle (min):** ~531 KB minified for the WHOLE @mui/material barrel (v9.3.1, bundlephobia). Single-component scope is far smaller.
- **Bundle (gzip):** ~153 KB gzip WHOLE-BARREL (bundlephobia v9.3.1). Representative SINGLE component: `import Button from '@mui/material/Button'` is est. ~25 KB gzip the first time (it drags in the shared @mui/system + Emotion runtime); each additional component then adds only ~2-5 KB. Single-component figure is a low-confidence estimate — bundlephobia 404s on the subpath.
- **Tree-shakeable:** Yes — ESM, per-path imports (`@mui/material/Button`) recommended for dev-server speed and bundle size
- **Key dependencies:** @mui/system, @emotion/react + @emotion/styled (peer, default engine), @popperjs/core, react-transition-group, clsx, @mui/utils; optional @mui/material-pigment-css for zero-runtime
- **Peer deps:** react & react-dom ^17 || ^18 || ^19; @emotion/react & @emotion/styled optional; @mui/material-pigment-css optional; @types/react optional
- **Accessibility:** Good — WAI-ARIA-compliant components, keyboard and focus management across interactive widgets
- **TypeScript:** First-class; types shipped in-package
- **Notable features:** Theming engine + design tokens, dark mode, sx/system props, slots/slotProps override API, Joy UI, MUI X data-grid/pickers/charts, ready-made templates, Figma kit, i18n via localization providers
- **Architectural patterns:** Styled design-system (not a headless kit). sx prop + system style props; theme/design-token system; polymorphic `component` prop; slots/slotProps composition API; styled() utility on Emotion runtime OR Pigment CSS zero-runtime; pairs with the spun-out headless Base UI. Not compound-component-heavy.
- **Build tooling:** Ships dual ESM + CJS; Pigment CSS is a Vite/Next build plugin for compile-time style extraction
- **Confidence:** high — stars, downloads, license, deps and whole-barrel size are directly verified; the single-Button gzip figure is a low-confidence estimate and the aggressive major-version number is per registry 'latest'

#### Ant Design

*The go-to for data-dense enterprise dashboards and admin panels: best-in-class Table/Form primitives and 50+ locales out of the box. Tradeoffs are its large bundle, a distinctive enterprise aesthetic, and a cssinjs runtime that complicates SSR/RSC. Best fit: internal tools and B2B admin apps with heavy forms and tables.*

- **First released:** ~2015 (open-sourced out of Ant Group/Alibaba; React antd 1.0 ~2016)
- **Latest version:** 6.5.4 (registry 'latest', Aug 2026)
- **Maintenance:** Very active — Alibaba/Ant Group backed, repo pushed within the last day (Aug 2026)
- **Weekly downloads:** ~3.6M (npm API, week ending 2026-08-08)
- **GitHub stars:** ~99,000 (GitHub API, ant-design/ant-design) — narrowly the most-starred styled library in the batch
- **License:** MIT
- **Component count:** 70+ components, strongest in data-display (Table), Form, and complex inputs; ProComponents (ProTable/ProForm) ship separately
- **Styling approach:** CSS-in-JS via @ant-design/cssinjs with an algorithm-based design-token engine (since v5): swappable default/dark/compact algorithms, runtime theme tokens through ConfigProvider
- **Headless?:** No — fully styled enterprise design system (layered on @rc-component headless primitives internally)
- **RSC / app-router:** Limited — client-rendered ('use client'); usable in Next app router but needs a cssinjs SSR extraction registry; not RSC-native
- **Bundle (min):** ~1.42 MB minified WHOLE-BARREL (v6.5.4, bundlephobia) — the heaviest of the batch; unpacked install ~49 MB
- **Bundle (gzip):** ~447 KB gzip WHOLE-BARREL (bundlephobia v6.5.4). Representative SINGLE Button est. ~35-45 KB gzip the first time (pulls the cssinjs runtime + shared @rc-component utils); low-confidence estimate. Tree-shaking helps but the interdependent @rc-component graph limits how small a single component gets.
- **Tree-shakeable:** Partial — ESM modules tree-shake, but heavy cross-component dependencies and the cssinjs runtime keep the floor high; historically leaned on babel-plugin-import
- **Key dependencies:** @rc-component/* headless primitives (form, table, menu, dialog, drawer, tree-select, cascader, color-picker…), @ant-design/icons, @ant-design/cssinjs, @ant-design/colors, dayjs, clsx, scroll-into-view-if-needed, throttle-debounce
- **Peer deps:** react >= 18, react-dom >= 18
- **Accessibility:** Moderate — improving, but historically weaker ARIA/keyboard coverage than Radix/Ark-based libraries
- **TypeScript:** Yes — types shipped
- **Notable features:** Enterprise/data-heavy focus, powerful Table & Form (Form.useForm), i18n with 50+ built-in locales, ConfigProvider theming + design tokens, dark/compact algorithms, ProComponents, Figma UI kit
- **Architectural patterns:** Styled enterprise design system; ConfigProvider React context for theme/i18n/tokens; primitive-layering (headless @rc-component under styled antd); algorithmic design-token system via cssinjs; compound components (Form.Item, Menu.Item, Table.Column, Select.Option); form via context + hooks
- **Build tooling:** dumi-based docs; ships ESM + CJS + UMD builds
- **Confidence:** high — version, license, stars, downloads, deps and whole-barrel size verified; single-component gzip is a low-confidence estimate

#### Chakra UI

*A developer-experience- and accessibility-first styled library whose style-props API and token system make composition fast; v3's rewrite onto headless Ark UI/Zag.js gives it excellent a11y. Tradeoff: it still carries an Emotion CSS-in-JS runtime (despite the Panda framing) and a non-trivial base bundle. Best fit: product teams that value ergonomic styling and accessible primitives.*

- **First released:** 2019
- **Latest version:** 3.36.1 (registry 'latest', Aug 2026)
- **Maintenance:** Active — repo pushed within the last few days (Aug 2026), notably low open-issue count
- **Weekly downloads:** ~1.75M (npm API, week ending 2026-08-08)
- **GitHub stars:** ~40,500 (GitHub API, chakra-ui/chakra-ui)
- **License:** MIT
- **Component count:** 50+ components (v3 expanded the set via Ark UI); many composed pieces are added through the Chakra CLI 'snippets'
- **Styling approach:** CSS-in-JS on the Emotion runtime (peer dep @emotion/react >=11 is definitive) with a Panda-CSS-INSPIRED 'recipes'/'slot recipes' + design-token/semantic-token system; the style engine is initialized outside the React tree for faster resolution. IMPORTANT nuance: v3 is frequently described as 'Panda CSS + Ark', but v3.x still ships Emotion as its runtime — it borrows Panda's recipe/token model, not (yet) Panda's zero-runtime extraction.
- **Headless?:** No — styled — but built on top of the fully headless Ark UI primitives
- **RSC / app-router:** Partial — Emotion runtime means interactive components need a client boundary; Chakra documents a Next.js app-router provider setup
- **Bundle (min):** ~1.12 MB minified WHOLE-BARREL (v3.36.1, bundlephobia)
- **Bundle (gzip):** ~300 KB gzip WHOLE-BARREL (bundlephobia v3.36.1). Representative SINGLE component est. ~30-40 KB gzip the first time (pulls Ark UI behavior + Emotion runtime + prop-validation); low-confidence estimate.
- **Tree-shakeable:** Yes — ESM
- **Key dependencies:** @ark-ui/react (headless components powered by Zag.js statecharts), @emotion/react, @emotion/serialize, @emotion/is-prop-valid, @pandacss/is-valid-prop, csstype
- **Peer deps:** react >=18, react-dom >=18, @emotion/react >=11
- **Accessibility:** Excellent — behavior comes from Ark UI / Zag.js state machines with thorough WAI-ARIA, keyboard and focus handling
- **TypeScript:** First-class; strongly typed tokens, recipes and style props
- **Notable features:** Signature style-props API (bg="blue.500", p={4}), color-mode/dark mode, design + semantic tokens, recipes & slot recipes, CLI snippets for composed components, theming
- **Architectural patterns:** Style-props API; compound components; primitive-layering (Ark UI headless behavior + Chakra styled layer); recipe/slot-recipe token system (Panda-inspired); polymorphic `as`; asChild composition via Ark; CLI-distributed composed 'snippets'. v3 was a ground-up rewrite onto Ark UI.
- **Build tooling:** Ships ESM + CJS; token/recipe generation tooling; provides a CLI
- **Confidence:** high on version/license/stars/downloads/deps/whole-barrel size; the Emotion-vs-Panda framing is clarified from the peer-dep evidence, and the single-component gzip is a low-confidence estimate

#### Mantine

*A TypeScript-first, batteries-included kit: 120+ components plus hooks, forms, notifications, dates, and charts, all styled with zero-runtime CSS Modules so there is no CSS-in-JS tax. Tradeoffs are a smaller ecosystem/community than MUI and a v9 hard requirement on React 19. Best fit: modern greenfield apps wanting breadth and performance without a runtime styling engine.*

- **First released:** 2021
- **Latest version:** 9.5.1 (registry 'latest', Aug 2026)
- **Maintenance:** Very active — repo pushed within the last few days (Aug 2026)
- **Weekly downloads:** ~2.32M (npm API, week ending 2026-08-08) — has grown to roughly ~2x Chakra's volume despite far fewer stars
- **GitHub stars:** ~31,500 (GitHub API, mantinedev/mantine)
- **License:** MIT
- **Component count:** 120+ components across the monorepo, plus 50+ hooks (@mantine/hooks) and satellite packages: form, notifications, modals manager, spotlight, dates, charts, dropzone, carousel, tiptap rich-text-editor, code-highlight
- **Styling approach:** Zero-runtime CSS Modules + native CSS variables (Emotion/CSS-in-JS was REMOVED in v7, 2023). Theme object compiles to CSS variables; granular overrides via `styles`/`classNames`/`unstyled` props; postcss-preset-mantine for mixins. CSS ships separately (import '@mantine/core/styles.css').
- **Headless?:** No — styled — but exposes an unstyled mode and a fine-grained `styles`/`classNames` override API that approaches headless flexibility
- **RSC / app-router:** Partial — components are client ('use client'), but the zero-runtime CSS-Modules approach makes SSR/RSC integration cleaner than CSS-in-JS peers; documented Next.js app-router setup
- **Bundle (min):** ~547 KB minified WHOLE @mantine/core barrel (v9.5.1, bundlephobia) — JS only; CSS is a separate ~sizeable stylesheet
- **Bundle (gzip):** ~161 KB gzip WHOLE @mantine/core barrel (bundlephobia v9.5.1). Representative SINGLE Button est. ~15-20 KB gzip the first time (pulls @mantine/hooks + @floating-ui/react); low-confidence estimate. Because styling is CSS Modules, there is no per-component CSS-in-JS runtime tax.
- **Tree-shakeable:** Yes — ESM
- **Key dependencies:** @mantine/hooks (peer), @floating-ui/react, react-remove-scroll, react-number-format, clsx, type-fest — NO CSS-in-JS runtime dependency
- **Peer deps:** react ^19.2.0, react-dom ^19.2.0, @mantine/hooks 9.5.1 — NOTE v9 targets React 19
- **Accessibility:** Good — @floating-ui positioning, focus/scroll management, WAI-ARIA across interactive components
- **TypeScript:** TypeScript-first; excellent inference
- **Notable features:** All-in-one ecosystem: form management, notifications, modals manager, spotlight, dates, charts (Recharts-based), dropzone, carousel, tiptap editor, code-highlight; 50+ hooks; dark mode; theming via CSS variables
- **Architectural patterns:** Styled component kit with `styles`/`classNames`/`unstyled` override props for per-element control; polymorphic `component`/`renderRoot`; compound components; design-token theme compiled to CSS variables (zero-runtime); strongly hooks-first ecosystem
- **Build tooling:** Ships ESM + CJS; CSS Modules compiled at build; postcss-preset-mantine plugin
- **Confidence:** high — version, license, stars, downloads, deps and whole-barrel size verified; single-component gzip is a low-confidence estimate

#### React-Bootstrap

*The long-standing, safe mainstream choice: true React components for the Bootstrap design system with zero jQuery, layered on the headless @restart/ui primitives. Best fit when you want Bootstrap's familiar look, a gentle learning curve, and maximum stability/ecosystem. Main tradeoffs: it looks like Bootstrap (dated to some), you must ship Bootstrap's CSS yourself, and styling flexibility is lower than Tailwind/CSS-in-JS libraries.*

- **First released:** 2014 (repo created Dec 2013)
- **Latest version:** 2.10.10 (v2 line targets Bootstrap 5, aligned with Bootstrap 5.3)
- **Maintenance:** Active — repo last pushed Aug 2026; long-standing stable mainstream project. Release cadence is measured (v2 has been stable for a while) rather than rapid.
- **Weekly downloads:** ~1.5M (npm downloads API 1,530,360 for Aug 2-8 2026; npmtrends ~1.59M) — by far the most-downloaded lib in this batch
- **GitHub stars:** ~22,600 (repo not archived, actively maintained)
- **License:** MIT
- **Component count:** ~30-35 (the Bootstrap component set: Accordion, Modal, Nav/Navbar, Dropdown, Toast, Carousel, Forms, Table, etc.)
- **Styling approach:** Plain CSS via Bootstrap's stylesheet — NO CSS-in-JS runtime and the library does NOT ship CSS. You install/import `bootstrap` CSS (or a themed build) separately. Theming through Bootstrap's Sass variables and CSS custom properties; a `ThemeProvider` exists mainly for class-prefixing/breakpoint config.
- **Headless?:** no — styled via Bootstrap classes (but note it is layered on top of the headless @restart/ui primitives)
- **RSC / app-router:** Components are client-side (interactive, use context/refs) — need a Client Component boundary (`"use client"`) in Next.js App Router; they are not RSC-native. Works fine in Next once wrapped. No CSS-in-JS SSR concerns since styling is static CSS.
- **Bundle (min):** Whole barrel ~114 KB min (116,731 B). Representative single component (Button) est. ~15-20 KB min including shared deps. Full install/node_modules is small relative to enterprise libs.
- **Bundle (gzip):** Whole barrel import ~38.5 KB gzip (Bundlephobia react-bootstrap@2.10.10: 38,479 B gzip). It is tree-shakeable (ESM), so a single Button/Modal import is far smaller — a single Button is roughly ~5-7 KB gzip (estimate) plus shared @restart/ui + react-transition-group internals. Bootstrap's own CSS (~25-30 KB gzip) is an additional, separate cost not counted here.
- **Tree-shakeable:** yes — ships ESM (`esm/`) with sideEffects handling; per-component imports supported
- **Key dependencies:** @restart/ui (headless behavior primitives), @restart/hooks, react-transition-group (animations), uncontrollable (controlled/uncontrolled state), classnames, dom-helpers, prop-types, @babel/runtime, warning/invariant. No jQuery.
- **Peer deps:** react >=16.14.0, react-dom >=16.14.0, @types/react >=16.14.8 (optional). Broad React 16.14→19 support.
- **Accessibility:** Inherits WAI-ARIA roles/keyboard handling from @restart/ui primitives (focus management, roving tabindex, aria attributes for menus/modals/tabs). Generally solid, though not as exhaustively audited as React Aria-based libraries.
- **TypeScript:** First-class; bundled `.d.ts` type definitions (no separate @types package needed). Widely typed props incl. polymorphic `as`.
- **Notable features:** Dark mode via Bootstrap 5.3 color modes; RTL via Bootstrap; SSR-friendly (static CSS); huge ecosystem/theme marketplace (Bootswatch, Bootstrap themes); very low learning curve for anyone who knows Bootstrap. No jQuery.
- **Architectural patterns:** Primitive-layering: styled Bootstrap components built ON TOP of the headless @restart/ui library (behavior/a11y) — a two-tier design. Polymorphic `as` prop across components. Compound components for structured widgets (Card.Body, Nav.Item, Accordion.Item/Header/Body, Dropdown.Toggle/Menu, Modal.Header/Body/Footer). Controlled/uncontrolled duality via `uncontrollable`. Design tokens = Bootstrap Sass/CSS variables. No render props as primary API; hooks exposed via @restart/ui.
- **Build tooling:** Authored with Babel; ships dual CJS + ESM (`cjs/` and `esm/` folders) with bundled TS declarations.
- **Confidence:** high

#### PrimeReact 🏢

*The 'kitchen-sink' enterprise choice — the broadest component set here (advanced data tables, charts, org charts) with commercial support and theme tooling. v11 (2026) is a significant re-architecture into a headless-core + styled-preset model under the new PrimeUI umbrella, and now requires React 19. Best fit for data-heavy enterprise apps; tradeoffs are the ongoing v10→v11 migration churn, a large full-barrel size (mitigated by per-component imports), and licensing/versioning that needs a closer read post-archive.*

- **First released:** 2016-2017 (repo created Dec 2016) — by PrimeTek, part of the PrimeFaces ecosystem
- **Latest version:** 11.1.0 (v11 — a ground-up headless rearchitecture, released 2026). The mature v10.x line was the classic monolith.
- **Maintenance:** Active but mid-transition: the original repo was archived Jun 2026 and work moved to the new PrimeUI monorepo with v11. Commercial backing (PrimeTek), professional support, templates. Enterprise adoption cited (Mercedes, VW, Intel, eBay).
- **Weekly downloads:** ~334K (npm downloads API 334,037 for Aug 2-8 2026)
- **GitHub stars:** ~8,320 on the original primefaces/primereact repo — which was ARCHIVED (read-only) on 28 Jun 2026; development moved to the new PrimeUI monorepo, so the star count understates real reach.
- **License:** MIT for v10 (classic). v11's published package declares "SEE LICENSE IN LICENSE.md" (still an open-source PrimeUI license) — worth verifying for procurement.
- **Component count:** 90+ — the largest set in this batch. Includes advanced DataTable, TreeTable, DataView, Charts (Chart.js), OrgChart, Galleria, Timeline, Tree, plus full form/overlay/menu suites.
- **Styling approach:** v10: theme CSS files + design-token themes (Aura, Lara, Material, Bootstrap, Tailwind presets), optional PrimeFlex utility CSS, and a PassThrough (PT) API + `unstyled` mode for granular/Tailwind styling. v11: split into @primereact/styles (class-name modules) consumed via a headless core, moving toward an unstyled-first + styled-preset model with a design-token theming engine.
- **Headless?:** partial/evolving — v10 is styled (with an opt-in unstyled mode + PT API); v11 explicitly separates behavior (@primereact/headless) from styles (@primereact/styles), i.e. a headless core with styled presets on top.
- **RSC / app-router:** Interactive components require a Client Component boundary in Next.js App Router; not RSC-native.
- **Bundle (min):** Full classic barrel ~1.24 MB min (1,236,740 B, v10.9.3). Per-component imports are the intended usage and are a fraction of this. (Scope caveat: this is the v10 monolith, not the v11 modular packages.)
- **Bundle (gzip):** Whole classic monolith is large: primereact@10.9.3 ≈ 308 KB gzip (1.24 MB min) for the full barrel — but it is tree-shakeable per component (`primereact/button`, `primereact/datatable`), so real cost is per-import. A single Button is roughly ~15-25 KB gzip (estimate); DataTable is much heavier. v11's modular @primereact/* packages are not yet on Bundlephobia. Theme CSS is a separate cost.
- **Tree-shakeable:** yes — import individual components from subpaths (`primereact/button`); v11 further modularizes into scoped @primereact/* packages.
- **Key dependencies:** v11 main package depends on @primereact/core and @primereact/headless (a thin bridge: headless hook = behavior/a11y, style module = class names, core Component wrapper ties them). v10 additionally used Chart.js (charts), and integrates PrimeIcons + optional PrimeFlex. Historically near-zero heavy runtime deps.
- **Peer deps:** v11: react >=19.0.0, react-dom >=19.0.0 (React 19+ only). v10 supported React 17/18.
- **Accessibility:** Strong focus on WCAG/ARIA and keyboard navigation across the large component set; v11's headless hooks centralize a11y behavior.
- **TypeScript:** First-class; full bundled type definitions across all components.
- **Notable features:** Breadth is the headline (90+ components incl. advanced DataTable/charts/OrgChart), theme presets + Theme Designer, PrimeFlex utilities, PrimeIcons, premium templates, professional support tier, PassThrough styling, unstyled/Tailwind mode.
- **Architectural patterns:** v11 = headless behavior hooks (@primereact/headless) + style modules (@primereact/styles) composed by a core Component wrapper — an explicit primitive-layering/headless model, part of the cross-framework PrimeUI umbrella (React/Vue/Angular sharing design tokens). v10 = styled components with a PassThrough (PT) prop API for deep DOM/class overrides, an `unstyled` mode, and a design-token theme system (Aura). Enterprise data patterns (virtual scroll, lazy/server-side DataTable). Templates + paid Theme Designer.
- **Build tooling:** Monorepo (packages/* + apps/showcase); ships ESM/CJS with bundled types. v11 splits into scoped @primereact/* packages.
- **Confidence:** medium

#### Fluent UI React (v9) 🏢

*Microsoft's flagship enterprise design system (Fluent 2), ideal when you want visual/behavioral consistency with Microsoft 365 and rock-solid accessibility. Styling is powered by Griffel atomic CSS-in-JS with design tokens and a powerful slots + state-hooks composition model. Tradeoffs: opinionated Microsoft aesthetic, a large full-suite size (mitigated by per-component imports), and CSS-in-JS SSR setup to get right.*

- **First released:** v9 GA in 2022; lineage from Office UI Fabric React (2016). Microsoft/fluentui monorepo created 2016.
- **Latest version:** 9.74.5 (Fluent UI v9 'converged' — the current generation; supersedes v8 @fluentui/react / office-ui-fabric-react and Northstar)
- **Maintenance:** Very active (repo pushed daily; frequent 9.74.x releases). Backed by Microsoft.
- **Weekly downloads:** ~417K (npm downloads API 417,328 for Aug 2-8 2026) for the v9 suite package
- **GitHub stars:** ~20,200 (microsoft/fluentui monorepo, covers v8+v9+web-components; actively maintained)
- **License:** MIT (npm package). Repo reports NOASSERTION at root due to mixed monorepo files, but the published packages are MIT.
- **Component count:** ~60+ converged v9 components (each also published as its own @fluentui/react-* package), from Button/Input/Dialog/Menu/Table to DataGrid, Tree, Combobox, Toast, TagPicker, ColorPicker, TeachingPopover.
- **Styling approach:** Griffel (@griffel/react) — Microsoft's atomic CSS-in-JS engine: `makeStyles`/`mergeClasses`, atomic class generation, with build-time extraction AND SSR support (a runtime-capable but optimizable engine, not fully zero-runtime by default). Theming via design tokens exposed as CSS variables (webLightTheme, webDarkTheme, teamsLightTheme, etc.).
- **Headless?:** no — styled (Fluent 2 design language), though it exposes a strong slots/`as` API and state hooks for customization.
- **RSC / app-router:** Griffel supports SSR; components are interactive Client Components and need a client boundary in Next.js App Router. Not RSC-native, but SSR/hydration is well-supported.
- **Bundle (min):** Whole suite ~1.24 MB min (1,272,593 B) — misleading; single Button ~102 KB min (@fluentui/react-button). Use per-component imports.
- **Bundle (gzip):** Whole suite barrel is very large: ~316 KB gzip (323,425 B) / 1.24 MB min — but it is tree-shakeable and you normally import per component. Representative single component @fluentui/react-button ≈ 20.5 KB gzip (104.6 KB min), which includes its Griffel styles + react-tabster focus handling.
- **Tree-shakeable:** yes — ESM; import from the suite or directly from scoped @fluentui/react-* packages
- **Key dependencies:** @griffel/react (atomic CSS-in-JS), @fluentui/react-tabster (focus/keyboard mgmt), @fluentui/react-positioning (Floating-UI-based positioning), @fluentui/react-portal, react-aria utilities, and ~40 scoped @fluentui/react-* component packages under the suite. @swc/helpers.
- **Peer deps:** react >=16.14.0 <20.0.0, react-dom >=16.14.0 <20.0.0, @types/react and @types/react-dom in the same range. Broad React 16.14→19 support.
- **Accessibility:** Very strong — Microsoft-grade a11y, WAI-ARIA patterns, robust keyboard/focus management via react-tabster; used across Microsoft 365.
- **TypeScript:** First-class — the library is authored in TypeScript; excellent types, slot typing, and token typing.
- **Notable features:** Fluent 2 design language, first-class dark/light/Teams/high-contrast themes via tokens, RTL, SSR, strong DataGrid, tight consistency with Microsoft 365 products, per-component packages, matching Fluent web-components project.
- **Architectural patterns:** Slots architecture (each component exposes named slots you can override/replace) + polymorphic `as`. Hooks-first internal pattern: `useButton_unstable` state hooks + `useButtonStyles` + `renderButton` render functions, enabling deep composition/recomposition of any component. Design-token system surfaced as CSS variables via FluentProvider/themes. Atomic CSS-in-JS (Griffel) with build-time extraction. react-tabster for consistent keyboard/focus.
- **Build tooling:** TypeScript monorepo; Griffel atomic CSS with optional build-time extraction (Babel/SWC/webpack plugins); dual ESM/CJS with bundled types.
- **Confidence:** high

#### Semantic UI React

*Once a popular, very readable prop-driven library (jQuery-free React integration for Semantic UI). In 2026 it is essentially in maintenance mode: last release ~2022, no React 19 support, heavy lodash footprint, and dependence on the largely-unmaintained Semantic UI CSS. Reasonable for keeping existing apps alive; not advisable for new projects — HeroUI/Fluent/PrimeReact are better-supported alternatives.*

- **First released:** 2016 (repo created 2015) — official React integration for Semantic UI
- **Latest version:** 2.1.5 (last published ~2022)
- **Maintenance:** Effectively STALE — last npm release 2.1.5 (~2022), repo last pushed Nov 2024 with minimal activity, no React 19 support. Fine for maintaining existing apps; not recommended for greenfield.
- **Weekly downloads:** ~360K (npm downloads API 359,926 for Aug 2-8 2026) — still heavily used despite stalled development, largely legacy apps
- **GitHub stars:** ~13,200 (not archived, but low recent activity)
- **License:** MIT
- **Component count:** ~50+ (Button, Menu, Dropdown, Modal, Form, Table, Card, Grid, Message, Label, Popup, Accordion, etc.)
- **Styling approach:** Plain CSS from the separate Semantic UI (or community Fomantic-UI) CSS framework — the React package does NOT ship styles; you must include `semantic-ui-css`/Fomantic CSS. No CSS-in-JS. Theming via Semantic UI's LESS theme system.
- **Headless?:** no — styled via the Semantic UI CSS framework classes
- **RSC / app-router:** Not RSC-friendly — older patterns, lodash, and interactivity mean components need client boundaries; no React 19/app-router-native support.
- **Bundle (min):** ~253 KB min (259,184 B) for the JS. Plus mandatory external Semantic/Fomantic CSS (~600 KB min) — a heavy combined footprint.
- **Bundle (gzip):** Whole package ~253 KB min; gzip approx ~78-80 KB (ESTIMATE — Bundlephobia returns an anomalous 20 B gzip for this package, so treat as unverified). Tree-shaking is limited by its lodash/lodash-es usage. The separate Semantic UI CSS (~600 KB min / ~150 KB gzip) is an additional required cost.
- **Tree-shakeable:** partial — provides lodash-es and ESM, but heavy lodash usage and a broad shared core limit effective tree-shaking
- **Key dependencies:** lodash + lodash-es (heavy), react-popper + @popperjs/core (positioning), prop-types, clsx, keyboard-key, shallowequal, @semantic-ui-react/event-stack, and two small legacy @fluentui/react-component-ref / event-listener utilities.
- **Peer deps:** react ^16.8.0 || ^17 || ^18, react-dom ^16.8.0 || ^17 || ^18 — NOTE: no official React 19 support (a real blocker for new apps).
- **Accessibility:** Basic ARIA in places but not a focus of the project; weaker than React Aria/Fluent-based libraries and not actively improved.
- **TypeScript:** Ships bundled type definitions (first-class TS consumption), though written primarily in JS.
- **Notable features:** Very readable declarative API, broad component set, large historical ecosystem/themes. But tied to the largely-unmaintained Semantic UI CSS (community moved to Fomantic-UI).
- **Architectural patterns:** Prop-driven 'semantic' API — human-readable boolean/enum props (`<Button primary loading />`) instead of composition. Shorthand props (pass objects/arrays that expand into subcomponents). Augmentation via the `as` prop (polymorphic). Auto-controlled-state pattern for controlled/uncontrolled inputs. Some subcomponent composition (Menu.Item, Card.Content). jQuery-free reimplementation of Semantic UI behaviors. Not hooks-first (older class/HOC-era patterns).
- **Build tooling:** Babel-built; ships CJS + ES (lodash-es) builds with bundled types. Predates modern zero-runtime tooling.
- **Confidence:** medium

#### HeroUI (formerly NextUI)

*The modern, visually polished pick: HeroUI (the rebrand of NextUI) layers a Tailwind CSS v4 styled system over Adobe's React Aria for best-in-class accessibility, with OKLCH design tokens and a fresh v3 rewrite that also spans React Native. Best fit for new Tailwind-based apps wanting great looks + a11y with minimal effort. Tradeoffs: it mandates React 19 + Tailwind v4, requires client boundaries under RSC, and the recent NextUI→HeroUI rename plus v3 rewrite means migration work and some ecosystem churn (plus an MIT-vs-Apache-2.0 license label discrepancy to confirm).*

- **First released:** 2021 as NextUI; rebranded to HeroUI in 2024; v3 rewrite in 2026
- **Latest version:** 3.2.4 (HeroUI v3 — a ground-up rewrite for React and React Native on Tailwind CSS v4)
- **Maintenance:** Very active — v3 ground-up rewrite landed 2026; repo pushed Aug 2026. Rebrand from NextUI complete; old @nextui-org/* packages deprecated (migrate to @heroui/*).
- **Weekly downloads:** ~505K for @heroui/react (npm downloads API 504,966, Aug 2-8 2026). The deprecated old @nextui-org/react still pulls ~62K/week (legacy).
- **GitHub stars:** ~30,300 (heroui-inc/heroui, actively maintained; repo created 2021 as NextUI)
- **License:** MIT (published @heroui/react package). NOTE: the GitHub repo currently reports Apache-2.0 — a discrepancy worth confirming for procurement (likely a v3 relicensing in progress).
- **Component count:** v3 ships 75+ web components (21 new in v3); a separate new heroui-native (React Native) library adds ~37 components.
- **Styling approach:** Tailwind CSS v4 (utility-first) — styling is delivered as Tailwind classes, not shipped JS/CSS-in-JS. Variants via tailwind-variants + tailwind-merge. Design tokens exposed as CSS variables using OKLCH colors and BEM-style modifiers; dark mode and theming via the HeroUI Tailwind plugin.
- **Headless?:** partial — behavior/accessibility is headless (React Aria Components underneath); HeroUI adds the Tailwind-based styled layer on top. You can restyle heavily via Tailwind.
- **RSC / app-router:** React Aria components are interactive Client Components — need `"use client"` boundaries in Next.js App Router; not RSC-native, but works with Next when wrapped. SSR supported via @react-aria/ssr.
- **Bundle (min):** Single Button ~39 KB min (@heroui/button, v2). v2 meta barrel ~240 KB min. Real cost is per-component + shared React Aria/Stately runtime; Tailwind CSS weight is separate and purge-dependent.
- **Bundle (gzip):** Because styles are Tailwind utility classes, the JS-per-component is modest and the visual CSS cost is whatever Tailwind emits after purge (not a fixed shipped stylesheet). Representative single component: @heroui/button (v2 modular) ≈ 13.1 KB gzip (39.1 KB min). Older v2 meta @heroui/react barrel ≈ 65 KB gzip / 240 KB min (Bundlephobia; scope = v2 meta package). v3's consolidated @heroui/react + peer react-aria-components is not yet cleanly on Bundlephobia — treat whole-lib gzip as unmeasured.
- **Tree-shakeable:** yes — ESM, per-component architecture (historically scoped @heroui/* packages); import only what you use
- **Key dependencies:** React Aria / react-aria-components + @react-stately/@react-types (Adobe — behavior & a11y), tailwind-variants, tailwind-merge, @heroui/styles, @radix-ui/react-avatar, input-otp. (v2 additionally used Framer Motion for animation; v3 leans on Tailwind v4.)
- **Peer deps:** react >=19.0.0, react-dom >=19.0.0, tailwindcss >=4.0.0, react-aria ^3.51.0, react-aria-components ^1.20.0, @react-aria/ssr, @react-aria/i18n, @react-aria/utils. React 19 + Tailwind v4 are REQUIRED for v3.
- **Accessibility:** Excellent — built on Adobe React Aria, which provides thorough WAI-ARIA patterns, keyboard interaction, focus management, and i18n/RTL out of the box.
- **TypeScript:** First-class — authored in TypeScript with full types.
- **Notable features:** Modern, polished default aesthetic; built-in dark mode + theming via Tailwind plugin; OKLCH color tokens; RTL/i18n via React Aria; new React Native library (heroui-native); CLI scaffolding; Framer-Motion-powered animation (v2). Requires committing to Tailwind.
- **Architectural patterns:** Primitive-layering: Adobe React Aria Components (unstyled behavior + a11y) at the base, HeroUI's Tailwind-v4 styled layer on top — the modern 'behavior lib + styled lib' pattern. tailwind-variants for slot-based variant styling; compound components + slots; design tokens as CSS variables (OKLCH) with BEM modifiers for overrides. Polymorphic composition via React Aria. CLI (heroui-cli) for scaffolding. Copy-paste is NOT the model — it's an installed npm library.
- **Build tooling:** TypeScript, ESM-first modular packages; Tailwind v4 plugin for tokens/themes; v3 is a monorepo rewrite spanning web + native.
- **Confidence:** medium

#### Grommet

*A mature, accessibility- and responsiveness-first enterprise design system built on runtime styled-components with a powerful theme-token system. Best fit when you want a cohesive, themeable, a11y-strong design language (especially HPE-adjacent shops) and are comfortable with styled-components. Main tradeoff: runtime CSS-in-JS means client-only components and a heavier runtime than zero-runtime/Tailwind approaches, and it's less trendy than Radix/shadcn-style stacks.*

- **First released:** 2015 (npm created 2015-06-02; Grommet v1). The current v2 line landed in 2018 as a full rewrite on styled-components.
- **Latest version:** 2.56.0 (published 2026-07-29)
- **Maintenance:** active — repo pushed 2026-08-07, regular minor releases (v2.56.0 in July 2026), ~437 open issues. Backed by HPE.
- **Weekly downloads:** ~38.6k (npm, week ending 2026-08-08)
- **GitHub stars:** ~8.4k (grommet/grommet)
- **License:** Apache-2.0
- **Component count:** ~60 components (layout: Box/Grid/Stack/Layer; controls, inputs, data table, charts/visualizations, media). Approximate.
- **Styling approach:** Runtime CSS-in-JS via styled-components (required peer dep). Deep theme-object design-token system; ships fully-styled components.
- **Headless?:** no — ships opinionated styles driven by a theme object.
- **RSC / app-router:** Client-only in practice — styled-components is a runtime CSS-in-JS lib requiring 'use client'; works inside Next.js app-router with a styled-components registry but components are not React Server Components.
- **Bundle (min):** ~671 KB minified for the full barrel import (whole lib, bundlephobia v2.56.0). Scope: entire library, not a single component.
- **Bundle (gzip):** ~178 KB gzip for full barrel import (whole lib, verified bundlephobia v2.56.0). Tree-shakeable ESM (es6/index.js), so real apps import far less; a single Button pulls the styled-components runtime + ThemeContext, est. ~30-45 KB gzip (low confidence). grommet-icons is a separate install.
- **Tree-shakeable:** yes — ships ESM (es6/) with mostly no side effects (only ThemeContext flagged), plus CJS.
- **Key dependencies:** styled-components (peer, ^5.1||^6), grommet-icons, @emotion/is-prop-valid, markdown-to-jsx, prop-types.
- **Peer deps:** react & react-dom ^16.6.1 || ^17 || ^18 || ^19; styled-components ^5.1.0 || ^6.0.0.
- **Accessibility:** Accessibility-first is a core selling point: WAI-ARIA roles, keyboard navigation, focus management, screen-reader support baked into components; responsive/mobile-first. Used heavily by HPE.
- **TypeScript:** First-class; bundled type declarations (./index.d.ts). Source is JS with shipped .d.ts.
- **Notable features:** Deep theming (named themes like hpe/grommet/dark), responsive grid + Box layout system, dark mode, RTL support, data visualization/chart components, form + validation, accessibility focus. Enterprise adoption (HPE).
- **Architectural patterns:** Theme-driven design-system model: a large nested theme object provides design tokens consumed via React context. Layout primitives (Box/Grid/Stack) with prop-based responsive styling (responsive breakpoints array/object props). Some compound components (e.g. Menu, Select, DataTable). No asChild/polymorphic-as pattern like Radix; styling extension is done by extending the theme or wrapping with styled-components.
- **Build tooling:** Rollup build shipping dual ESM (es6/) + CJS (dist/) with bundled .d.ts.
- **Confidence:** high on version/downloads/license/deps/stars/dates/bundle (all from registry, downloads API, GitHub API, bundlephobia); medium on component count; low on single-component gzip estimate.

#### Evergreen

*A polished, ergonomic React UI set from Segment built on the ui-box style-prop primitive with a clean theming system. Great developer ergonomics (style-props + sensible defaults) for internal tools and product UIs. Main tradeoff in 2026: it is effectively unmaintained — the last npm release predates React 19 — so it's a risky choice for new, long-lived projects.*

- **First released:** 2018 (npm created 2018-02-06) by Segment.
- **Latest version:** 7.1.9 — NOTE: published 2023-06-21 (no new npm release in ~3 years as of 2026-08).
- **Maintenance:** stale/slowing — repo still receives occasional commits (pushed 2026-06-25) but NO new npm release since v7.1.9 in June 2023; Snyk/libraries.io flag it 'Inactive'. Segment (now Twilio) has effectively stopped feature development. Risk factor for new projects; no React 19 support.
- **Weekly downloads:** ~13.2k (npm, week ending 2026-08-08)
- **GitHub stars:** ~12.4k (segmentio/evergreen)
- **License:** MIT
- **Component count:** ~35 components (buttons, form inputs, Combobox/Autocomplete, Table, Dialog/SideSheet, Toaster/notifications, menus, Pane/layout).
- **Styling approach:** Runtime CSS-in-JS via ui-box (Segment's Box primitive that maps style props to generated atomic classes; historically glamor-based). Design-token theme system with a ThemeProvider (v6 introduced a new theming API).
- **Headless?:** no — ships styled components, though the ui-box <Pane>/<Box> primitive gives near-headless low-level style-prop control.
- **RSC / app-router:** Client-only — ui-box runtime CSS-in-JS requires 'use client'; not RSC-native. App-router usage needs client boundaries.
- **Bundle (min):** ~910 KB minified for the full barrel import (whole lib, bundlephobia v7.1.9). Scope: entire library.
- **Bundle (gzip):** ~251 KB gzip for full barrel import (whole lib, verified bundlephobia v7.1.9). Tree-shakeable ESM (esm/index.js, no side effects) so per-component imports are much smaller; a single Button + ui-box runtime est. ~40-60 KB gzip (low confidence). Bundles several lodash.* micro-packages and downshift.
- **Tree-shakeable:** yes — ESM (esm/) with sideEffects:false, plus CJS.
- **Key dependencies:** ui-box (style-prop primitive), downshift (autocomplete/combobox a11y), react-transition-group, fuzzaldrin-plus (fuzzy match), multiple lodash.* micro-modules, @babel/runtime.
- **Peer deps:** react, react-dom, react-is ^16.8 || ^17 || ^18. NOTE: no React 19 in the peer range — a signal it is behind current React.
- **Accessibility:** Reasonable a11y (leverages downshift for combobox/menu ARIA + keyboard), but not marketed as aggressively a11y-first as Grommet/Carbon, and lagging maintenance means limited recent a11y updates.
- **TypeScript:** Types shipped (index.d.ts). Codebase is largely JS with bundled declarations.
- **Notable features:** Polished, flexible visual defaults; style-prop ergonomics via ui-box; theming; Table, Combobox, SideSheet/Dialog, Toaster. Originally the design system behind Segment's product.
- **Architectural patterns:** Primitive-layering: everything builds on the ui-box <Box>/<Pane> primitive exposing Tailwind-like style props (margin/padding/background as props). Theme-token system consumed via ThemeProvider/context. Uses downshift for accessible combobox/select behavior (behavior-lib layering). Imperative Toaster API for notifications. No asChild/polymorphic-as slot pattern.
- **Build tooling:** Rollup/Babel build shipping ESM (esm/) + CJS with .d.ts.
- **Confidence:** high on version/downloads/license/deps/stars/bundle/dates (registry + APIs) and on the stalled-maintenance conclusion; medium on component count.

#### Palantir Blueprint 🏢

*A battle-tested, TypeScript-first UI toolkit for dense, desktop-style data applications (admin consoles, analytics tools), styled via importable CSS rather than CSS-in-JS. Best fit for information-dense internal/enterprise tools that need a strong Table, overlays, and form controls. Main tradeoffs: an opinionated, somewhat utilitarian desktop aesthetic, a multi-package footprint (core + icons + table…), and v6 now requires React 18/19.*

- **First released:** 2016 (npm created 2016-11-11) by Palantir.
- **Latest version:** 6.18.0 (published 2026-07-28)
- **Maintenance:** active — repo pushed 2026-08-08, frequent releases (v6.18.0 late July 2026), large but actively-triaged issue backlog (~960 open). Backed by Palantir.
- **Weekly downloads:** ~482k for @blueprintjs/core (npm, week ending 2026-08-08)
- **GitHub stars:** ~22.0k (palantir/blueprint — monorepo covering all @blueprintjs packages)
- **License:** Apache-2.0
- **Component count:** ~40 components in @blueprintjs/core; the wider suite adds more via separate packages: @blueprintjs/datetime2, /select, /table, /icons (icons are a separate large package). Approximate.
- **Styling approach:** Plain CSS compiled from Sass — NOT CSS-in-JS. You import a stylesheet (@blueprintjs/core/lib/css/blueprint.css) and components apply BEM-like namespaced classes. Namespace changed to bp6- in v6 (was bp5- in v5). Design tokens via Sass/CSS variables (@blueprintjs/colors).
- **Headless?:** no — ships CSS + fully-styled, opinionated dense components. (Behavior is coupled to the provided styles.)
- **RSC / app-router:** Client-only components ('use client' needed); the CSS is static and RSC-safe, but interactive components must be client components in Next.js app-router.
- **Bundle (min):** ~283 KB minified for @blueprintjs/core JS (whole core package, bundlephobia v6.18.0). Scope: core package only, excludes icons/table/select/datetime and the CSS.
- **Bundle (gzip):** ~91 KB gzip for @blueprintjs/core JS barrel (whole core package, verified bundlephobia v6.18.0). Add the CSS (blueprint.css ~30 KB gzip) and, if used, the sizeable @blueprintjs/icons package. Tree-shakeable ESM (lib/esm) means a single Button pulls only a slice, est. ~15-25 KB gzip JS (low confidence).
- **Tree-shakeable:** yes — ships lib/esm ESM (also lib/cjs, lib/esnext); side effects limited to CSS + a context-menu singleton.
- **Key dependencies:** @floating-ui/react AND react-popper/@popperjs/core (positioning), react-transition-group, classnames, normalize.css, tslib, @blueprintjs/icons, @blueprintjs/colors.
- **Peer deps:** react 18 || 19, react-dom 18 || 19, @types/react 18 || 19. v6 DROPPED React 16/17 support.
- **Accessibility:** Solid keyboard/focus handling for a desktop toolkit (menus, dialogs, overlays), though its focus is dense desktop ergonomics rather than a formal WCAG-certification story like Carbon.
- **TypeScript:** First-class — written in TypeScript, ships declarations (lib/esm/index.d.ts). Each package exports a Classes constants object for the CSS class names.
- **Notable features:** Optimized for complex, data-dense DESKTOP interfaces: high-quality Table (@blueprintjs/table), Tree, Popover/Tooltip, Dialog, numeric/date controls, Omnibar/Select. Dark theme (bp6-dark class). Very large install base (~482k weekly).
- **Architectural patterns:** Class-based CSS design system (import stylesheet + apply namespaced classes; exported Classes constants let you compose classnames). Popover/tooltip positioning layered on @floating-ui and react-popper (behavior-lib layering). Some compound components (Menu/MenuItem, Tabs). Portal-based overlays/dialogs. No Radix-style asChild; extension is via className + the CSS namespace. Multi-package monorepo (core + icons + select + table + datetime).
- **Build tooling:** TypeScript compilation shipping lib/cjs + lib/esm + lib/esnext plus prebuilt CSS from Sass; monorepo tooling.
- **Confidence:** high on version/downloads/license/deps/stars/dates/bundle (registry + APIs + bundlephobia). Note bundle scope is CORE package only. Medium on exact component count.

#### Carbon Design System (@carbon/react) 🏢

*IBM's comprehensive, token-driven enterprise design system with a rigorous accessibility program and a full component suite. Best fit for large enterprise products that want IBM-grade consistency, theming and tested a11y, and are willing to adopt a Sass build pipeline (sass is a required peer dep). Main tradeoffs: heavier setup (Sass toolchain), a large JS+CSS footprint, a strongly opinionated IBM aesthetic, and a bundled IBM telemetry dependency.*

- **First released:** Carbon/React implementation dates to ~2018 as carbon-components-react; the consolidated @carbon/react package was created 2021-07-30 and is the current entry point.
- **Latest version:** 1.113.0 (published 2026-07-30)
- **Maintenance:** very active — repo pushed 2026-08-09, frequent 1.x minors (v1.113.0 end of July 2026), large issue volume (~1074 open) reflecting scale. Backed by IBM.
- **Weekly downloads:** ~151.5k (npm, week ending 2026-08-08)
- **GitHub stars:** ~9.3k (carbon-design-system/carbon monorepo)
- **License:** Apache-2.0
- **Component count:** ~50+ components (full enterprise set: forms/inputs, DataTable, Modal, Notifications, Tabs, Tiles, UIShell/header, Pagination, DatePicker, ComboBox, etc.). Approximate.
- **Styling approach:** Sass-based, token-driven — styling comes from @carbon/styles (Sass). NOT runtime CSS-in-JS: you compile Carbon's Sass (design tokens for color/spacing/type/motion). sass is a required peer dependency. Class-based component styling.
- **Headless?:** no — ships fully-styled components governed by the Carbon design language + Sass tokens.
- **RSC / app-router:** Components are client components (marked 'use client'); Sass compiles at build time (RSC-safe). IBM documents Next.js app-router usage with client boundaries; not RSC-native for interactive components.
- **Bundle (min):** ~706 KB minified for the full JS barrel import (whole lib, bundlephobia v1.113.0). Scope: entire library JS; excludes the compiled CSS.
- **Bundle (gzip):** ~198 KB gzip for full JS barrel (whole lib, verified bundlephobia v1.113.0) — JS ONLY; the compiled Carbon Sass/CSS is substantial and separate (tens of KB gzip depending on components used). Tree-shakeable ESM (es/index.js), so importing a few components is far smaller; single Button est. ~10-20 KB gzip JS (low confidence).
- **Tree-shakeable:** yes — ships ESM (es/) + CJS (lib/); side effects mostly the index/feature-flags and scss files.
- **Key dependencies:** @carbon/styles (Sass tokens/styles), @carbon/icons-react, @carbon/layout, @carbon/motion, motion (animation, Framer-Motion successor pkg), downshift (combobox/dropdown a11y), flatpickr (date picker), @floating-ui/react, es-toolkit, @ibm/telemetry-js.
- **Peer deps:** sass ^1.33.0 (required); react/react-dom ^16.8.6 || ^17 || ^18 || ^19; react-is.
- **Accessibility:** Strong, formal accessibility program — IBM runs Accessibility Verification Testing (AVT) and targets WCAG/IBM a11y checklist compliance; keyboard + screen-reader support is a first-class, tested concern.
- **TypeScript:** Types shipped (lib/index.d.ts); increasingly strong TS support though historically a JS codebase.
- **Notable features:** IBM's enterprise design system: comprehensive DataTable, UIShell, full form suite, design tokens, theming (white/g10/g90/g100 themes) + dark mode, motion tokens, extensive Sass token API, rigorous a11y. Used across IBM products.
- **Architectural patterns:** Enterprise design-token system: color/spacing/type/motion tokens delivered via @carbon/styles Sass, consumed by class-based components. Behavior layered on downshift (comboboxes), @floating-ui (positioning), motion (animation), flatpickr (dates) — a clear behavior-lib layering approach. UIShell compound components for app chrome. Grid system (@carbon/layout). Ships an embedded IBM telemetry dependency (@ibm/telemetry-js) — worth noting for privacy-sensitive teams.
- **Build tooling:** Monorepo; ships ESM (es/) + CJS (lib/) JS plus Sass source in @carbon/styles compiled by the consumer (requires a Sass toolchain).
- **Confidence:** high on version/downloads/license/deps/stars/dates/bundle (registry + APIs + bundlephobia). Note the gzip figure is JS-only and excludes Carbon's separate Sass/CSS. Medium on component count.

#### React Suite (rsuite) 🏢

*A large, TypeScript-first enterprise component suite (Ant-Design-inspired) with especially strong data pickers, forms with typed validation, and a virtualized table, themed via CSS variables. Best fit for data- and form-heavy enterprise admin/dashboard apps that want a big batteries-included set without a Sass/CSS-in-JS toolchain. Main tradeoffs: a fairly opinionated look, bundles heavyweight deps (full lodash + date-fns), and a11y is less formally certified than Carbon.*

- **First released:** 2016 (npm created 2016-06-30) by HYPERS; matured through v4/v5, current v6 line.
- **Latest version:** 6.2.2 (published 2026-07-15)
- **Maintenance:** active — repo pushed 2026-08-09, frequent releases (v6.2.2 mid-July 2026), ~317 open issues. Backed by HYPERS + community.
- **Weekly downloads:** ~194k (npm, week ending 2026-08-08)
- **GitHub stars:** ~8.7k (rsuite/rsuite)
- **License:** MIT
- **Component count:** ~90+ components (large enterprise set: rich form controls, Table via rsuite-table, DatePicker/DateRangePicker, Cascader/TreePicker/CheckPicker pickers, Modal/Drawer, navigation). Approximate.
- **Styling approach:** Prebuilt CSS compiled from Less, with CSS custom properties (CSS variables) driving theming. NOT runtime CSS-in-JS — you import rsuite/dist/rsuite.min.css (or the Less source). Supports light/dark/high-contrast themes via CSS variables.
- **Headless?:** no — ships styled components + a stylesheet.
- **RSC / app-router:** Client-only components (need 'use client'); rsuite documents SSR/Next.js usage but interactive components are not RSC-native; CSS import is static/RSC-safe.
- **Bundle (min):** ~604 KB minified for the full JS barrel import (whole lib, bundlephobia v6.2.2). Scope: entire library JS; excludes the CSS.
- **Bundle (gzip):** ~187 KB gzip for full JS barrel (whole lib, verified bundlephobia v6.2.2) — JS only; the CSS (rsuite.min.css) is separate. Tree-shakeable ESM (esm/index.js), so per-component imports are much smaller; single Button est. ~20-40 KB gzip incl. shared deps (low confidence). Bundles full lodash + date-fns.
- **Tree-shakeable:** yes — ships ESM (esm/) + CJS (cjs/); side effects limited to the styles/CSS/SCSS files.
- **Key dependencies:** rsuite-table (data grid), schema-typed (form validation schemas), @rsuite/icons, date-fns, lodash, dom-lib, react-window (virtualization), react-textarea-autosize, @juggle/resize-observer.
- **Peer deps:** react >=18, react-dom >=18 (v6 requires React 18+).
- **Accessibility:** Reasonable keyboard/ARIA support across interactive components, but a11y is not marketed as rigorously certified as Carbon/Grommet.
- **TypeScript:** First-class — written in TS, ships declarations (esm/index.d.ts). Includes schema-typed for typed form validation.
- **Notable features:** Broad enterprise/data-focused set: powerful pickers (Tree/Cascader/Check pickers), full form system + typed validation, virtualized Table, DateRangePicker, dark mode + high-contrast + CSS-variable theming, RTL, i18n/localization. Popular in enterprise (esp. strong in the Chinese enterprise ecosystem).
- **Architectural patterns:** Enterprise component suite (Ant-Design-inspired) with CSS-variable-based theming/design tokens. Compound components for the many pickers (Cascader/TreePicker/CheckTreePicker) and forms (Form/Form.Group/Form.Control). Form validation via a dedicated schema layer (schema-typed) — a distinctive typed-schema pattern. Data grid layered on rsuite-table with react-window virtualization (behavior/perf-lib layering). No asChild/polymorphic-as slot system.
- **Build tooling:** Ships ESM (esm/) + CJS (cjs/) JS plus prebuilt CSS compiled from Less; distributable dist/ bundle also provided.
- **Confidence:** high on version/downloads/license/deps/stars/dates/bundle (registry + APIs + bundlephobia). Note gzip is JS-only, excludes CSS. Medium on the ~90+ component count.

#### Tremor

*A Tailwind-based React kit purpose-built for dashboards and analytics — charts, KPI cards and data-viz primitives — layered on Headless UI and Recharts. Best fit: quickly standing up an internal analytics dashboard in a Tailwind app. Main tradeoffs: the whole-barrel bundle is heavy because of Recharts, and the project is steering users toward a copy-paste 'Tremor Raw' (Radix-based) model, so the classic @tremor/react library is now more of a stable-but-slowing option.*

- **First released:** 2022 (Tremor 1.0); dashboard-focused React kit
- **Latest version:** 3.18.7
- **Maintenance:** Classic @tremor/react is in maintenance/slowing (v3.18.x; last repo push ~Oct 2025) while active development shifted to the copy-paste 'Tremor Raw' successor. Company (Tremor Labs) still active.
- **Weekly downloads:** ~379k/week (npm API, week of 2026-08-02). npmtrends/socket vary 100k-280k depending on method
- **GitHub stars:** ~3.5k (tremorlabs/tremor org repo, which now hosts the copy-paste 'Tremor Raw' successor)
- **License:** Apache-2.0
- **Component count:** ~35+ components incl. charts (Area/Bar/Line/Donut), KPI cards, BarList, Tracker, Table, Select, DatePicker
- **Styling approach:** Tailwind CSS utility classes + tailwind-merge; design controlled via a Tailwind preset/config and CSS variables. No CSS-in-JS runtime. Requires Tailwind in the host app.
- **Headless?:** no — ships fully styled Tailwind components (styling is baked as Tailwind classes, overridable via className/tailwind-merge)
- **RSC / app-router:** Client components — most Tremor components are interactive and need 'use client' in Next.js App Router. Charts are client-only. Not designed as server components.
- **Bundle (min):** ~820 KB minified for the FULL barrel import of @tremor/react (dominated by recharts + date-fns + Headless UI). A single primitive (e.g. Button/Card) is a tiny fraction; anything using charts pulls recharts (~well over 100 KB min).
- **Bundle (gzip):** ~222 KB gzipped for the whole-library barrel (bundlephobia). SCOPE CAVEAT: this is the entire package incl. Recharts charting engine; representative non-chart component (Button/Card) is only a few KB gzip, while any chart import realistically adds ~90-110 KB gzip via recharts.
- **Tree-shakeable:** partial — ships an ESM build but the published package sets sideEffects:true, so the barrel import (`@tremor/react`) does not fully tree-shake; recharts is a heavy transitive dep regardless. The newer copy-paste 'Tremor Raw' model sidesteps this by importing only the files you copy.
- **Key dependencies:** recharts ^2.13 (charts), @headlessui/react 2.2 (interactive primitives), @floating-ui/react (positioning), date-fns + react-day-picker (date picker), tailwind-merge, react-transition-state
- **Peer deps:** react ^18.0.0, react-dom >=16.6.0 (no React 19 peer declared on 3.18.x)
- **Accessibility:** Good at the primitive level via Headless UI (focus management, ARIA, keyboard nav for Select/Tabs/Dialog). Charts rely on recharts' SVG output, which has limited screen-reader semantics.
- **TypeScript:** yes — first-class, written in TS, types shipped
- **Notable features:** Dashboard/analytics specialization: charts, KPI/metric cards, sparklines, deltas, sparkbars; light/dark mode via Tailwind; frequently paired with shadcn/ui. Note the strategic pivot from the batteries-included NPM lib toward copy-paste 'Tremor Raw' blocks.
- **Architectural patterns:** Two coexisting models: (1) the classic @tremor/react NPM LIBRARY — styled Tailwind components layered on Headless UI (behavior) + Recharts (data-viz) + Floating UI (positioning), using compound components (e.g. <Tabs>/<Tab>, <Select>/<SelectItem>) and a Tailwind design-token/preset system; (2) the newer 'Tremor Raw' COPY-PASTE-SOURCE model on tremorlabs/tremor (built on Radix UI + Tailwind + Recharts, shadcn-style) which the team is steering toward as Tremor's future. Not headless; not asChild-based in the classic lib.
- **Build tooling:** tsup/Rollup-based ESM+CJS dual output; distributed with a Tailwind preset
- **Confidence:** high on version/license/downloads/deps; medium on per-component bundle scope (barrel figure is exact, single-component estimate is inferred) and on the maintenance/pivot characterization

#### Flowbite React

*React bindings for the Flowbite/Tailwind design system: a broad set of styled, tree-shakeable Tailwind components with a powerful per-component theme-override system and a build-time CLI/Tailwind-plugin pipeline. Best fit: Tailwind teams wanting a large, ready-made component set with matching marketing/app blocks. Main tradeoffs: still pre-1.0 API churn and accessibility that is good-but-not-Radix-grade.*

- **First released:** 2022 (React bindings for the Flowbite/Tailwind design system, which began 2021)
- **Latest version:** 0.12.17 (still pre-1.0)
- **Maintenance:** Actively maintained (repo pushed mid-2026), though still pre-1.0 (0.12.x) with a sizeable open-issue count (~180+); last npm publish a few months before the report date
- **Weekly downloads:** ~162k/week (npm API, week of 2026-08-02)
- **GitHub stars:** ~2.1k (themesberg/flowbite-react); the core Flowbite CSS repo has ~40k+ separately
- **License:** MIT
- **Component count:** ~30-40 components (docs cite 'over 32': buttons, modals, dropdowns, datepicker, drawer, navbar, tables, etc.), plus many marketing/application blocks/templates
- **Styling approach:** Tailwind CSS utility classes generated at build time. No runtime CSS-in-JS. As of v0.12 uses a CLI + Tailwind plugin that scans usage and writes .flowbite-react/class-list.json so Tailwind (v3 or v4) emits exactly the classes used; theming via tailwind-merge/variant maps.
- **Headless?:** no — styled components out of the box, but styling is fully overridable through the `theme` prop (per-component class maps) and className
- **RSC / app-router:** Interactive components are client components (need 'use client' in Next.js App Router); provides Next.js setup guides. Styling is build-time so it works with SSR/SSG.
- **Bundle (min):** ~298 KB minified for the full package barrel (bundlephobia); individual components are much smaller and tree-shake out
- **Bundle (gzip):** ~78 KB gzipped for the whole-library barrel. SCOPE CAVEAT: package is side-effect-free (sideEffects:false) and ESM, so real apps only pay for imported components — a single Button is only a few KB gzip. Actual CSS weight comes from Tailwind (purged) not the JS.
- **Tree-shakeable:** yes — sideEffects:false, ESM, per-component imports
- **Key dependencies:** @floating-ui/react (positioning), tailwind-merge (v2 and v3 both aliased), klona/deepmerge-ts (theme merging); plus build/CLI-time deps (chokidar, oxc-parser, magic-string, package-manager-detector) used by the flowbite-react CLI/Tailwind plugin
- **Peer deps:** react ^18 || ^19, react-dom ^18 || ^19, tailwindcss ^3 || ^4 (React 19 and Tailwind v4 supported)
- **Accessibility:** Reasonable — interactive components (modal, dropdown, tabs, tooltip) manage focus/ARIA; built on Floating UI for popovers. Not as rigorously audited as Radix/React Aria primitives.
- **TypeScript:** yes — first-class TS, types shipped
- **Notable features:** Large Tailwind component set with dark mode, a strong theming/token override system, official blocks & templates (Pro), CLI scaffolding, React 19 + Tailwind v4 support. Shares design language with the widely used Flowbite CSS library.
- **Architectural patterns:** Compound components (e.g. <Accordion>/<Accordion.Panel>/<Accordion.Title>, <Dropdown>/<Dropdown.Item>); a deep design-token/theme system where every component exposes a nested class-map `theme` object you can override globally (createTheme/ThemeProvider) or per-instance; build-time Tailwind-plugin + CLI architecture (class-list generation) rather than runtime styling; no polymorphic asChild.
- **Build tooling:** Monorepo (packages/ui) built to ESM/CJS; ships a Tailwind plugin + CLI (init/create) for project scaffolding and class generation
- **Confidence:** high on version/license/downloads/deps/peers; medium on exact component count and per-component size estimate

#### Reactstrap

*The stateless, jQuery-free React binding for Bootstrap 5 — ~75 components that emit Bootstrap classes and lean on Popper/transition-group for interactive widgets, with the huge advantage of working against any Bootstrap CSS theme you already have. Best fit for teams standardized on Bootstrap who want idiomatic React ergonomics; main tradeoffs are cooling maintenance, no styling/theming of its own (you ship Bootstrap CSS), and client-only components that need a 'use client' boundary in RSC apps.*

- **First released:** 2016
- **Latest version:** 9.2.3
- **Maintenance:** Slowing but alive. Still by far the most-used binding here (~0.5M weekly), but last repo push was Sept 2024 and there are ~325 open issues; development cadence has clearly cooled. v9 targets Bootstrap 5.
- **Weekly downloads:** ~521,000 (npm, Aug 2026)
- **GitHub stars:** ~10,500 (reactstrap/reactstrap)
- **License:** MIT
- **Component count:** ~75 components covering the Bootstrap surface (Button, Alert, Modal, Dropdown, Nav/Navbar, Card, Form controls, Table, Tooltip/Popover, Toast, Offcanvas, Accordion, Pagination, Progress, Spinner, Carousel, etc.)
- **Styling approach:** None of its own — relies entirely on external Bootstrap 5 CSS (class-based). Components just emit the correct Bootstrap classNames; you bring bootstrap.css (or a themed build).
- **Headless?:** no
- **RSC / app-router:** Limited. Components are client-side (stateful widgets use hooks/refs, Popper for overlays); usable in Next.js app router only behind a 'use client' boundary. No first-class Server Component support.
- **Bundle (min):** ~246 kB min for the full barrel (Bundlephobia v9.2.3); a single-component import is a small fraction of that.
- **Bundle (gzip):** Whole `reactstrap` barrel: ~43.7 kB gzip (246 kB min) per Bundlephobia (6 deps). This is misleading for real apps because it is tree-shakeable — a single component import (e.g. Button) is only a few kB gzip. SEPARATELY you must ship Bootstrap 5 CSS (~25 kB gzip) which is not counted here.
- **Tree-shakeable:** Yes (partial). Ships ESM and supports per-component/deep imports so a single Button pulls only a few kB; the ~44 kB gzip figure is the whole barrel import.
- **Key dependencies:** @popperjs/core + react-popper (positioning for Dropdown/Tooltip/Popover), react-transition-group (Modal/Fade/Collapse animations), classnames, prop-types, @babel/runtime.
- **Peer deps:** react >=16.8.0, react-dom >=16.8.0. Bootstrap CSS is required but intentionally NOT a dependency — you install/import Bootstrap 5 CSS yourself.
- **Accessibility:** Inherits Bootstrap's ARIA patterns and adds focus/keyboard handling for interactive widgets (Modal focus trap, Dropdown keyboard nav via Popper). Decent but tied to Bootstrap's a11y quality rather than a bespoke standard.
- **TypeScript:** First-class in v9 — ships bundled TypeScript declarations (the old separate @types/reactstrap is no longer needed).
- **Notable features:** Idiomatic React bindings for Bootstrap 5 (no jQuery), stateless/controllable components, Popper-powered Dropdown/Tooltip/Popover/Modal, works with any Bootstrap theme/CSS since styling is external, broad component coverage.
- **Architectural patterns:** Compound components (Dropdown/DropdownToggle/DropdownMenu/DropdownItem; Modal/ModalHeader/ModalBody/ModalFooter; Card/CardBody…); controllable state (isOpen/toggle props) with optional uncontrolled use; render-prop-ish children; primitive-layering on Popper for overlays. No hooks-first API, no asChild/polymorphism token system; styling delegated wholly to Bootstrap.
- **Build tooling:** Rollup/Babel build shipping CJS + ESM with bundled TS types; peer-styled by external Bootstrap CSS (no CSS shipped).
- **Confidence:** high

#### Gestalt 🏢

*Pinterest's opinionated open-source design system: ~60+ accessibility-first, TypeScript, token-driven components (including its signature virtualized Masonry grid) styled via a zero-runtime precompiled stylesheet. Best fit when you want Pinterest-grade a11y/i18n/RTL guarantees and are happy to adopt its house visual language wholesale; main tradeoffs are heavy bundle/global CSS, deliberately constrained (non-customizable) styling APIs, rapid SemVer churn, and a React-19-only, company-driven roadmap.*

- **First released:** 2018 (open-sourced by Pinterest; internal use earlier)
- **Latest version:** 177.0.12
- **Maintenance:** Active but company-driven. Frequent releases (very high major version = calendar/rapid SemVer churn) and recent commits (pushed Aug 2026), low open-issue count (~8). Development is Pinterest-internal-first: excellent for Pinterest's needs, but it is an opinionated house design system rather than a general-purpose community toolkit.
- **Weekly downloads:** ~27,000 (npm, Aug 2026)
- **GitHub stars:** ~4,400 (pinterest/gestalt)
- **License:** Apache-2.0
- **Component count:** ~60+ components incl. distinctive layout/visual ones (Masonry — Pinterest's virtualized masonry grid — Box, Flex, Text, Heading, Button, IconButton, Avatar, Pog, Tooltip, Popover, Modal/Sheet, Toast, ComboBox, SelectList, Datapoint, Table, Tabs, etc.).
- **Styling approach:** Build-time CSS: internally CSS Modules compiled into a single precompiled stylesheet (`gestalt/dist/gestalt.css`) that you import once. Zero-runtime (no CSS-in-JS); styling is class-based and token-driven.
- **Headless?:** no
- **RSC / app-router:** Limited/client-first. Interactive components rely on client hooks, refs and @floating-ui; intended to run client-side. No dedicated Server Component support advertised — use behind a client boundary.
- **Bundle (min):** ~704 kB min for the full barrel (Bundlephobia v177.0.12); per-component imports are a small fraction, but the CSS is loaded globally regardless.
- **Bundle (gzip):** Whole `gestalt` barrel: ~185.8 kB gzip (704 kB min) per Bundlephobia (v177) — very large as a single import, but it is a full design system and partially tree-shakeable via per-component imports, so a few components cost far less JS. NOTE: additionally requires the global gestalt.css stylesheet (tens of kB) which is not in this figure.
- **Tree-shakeable:** Partial. Ships ESM and per-component modules, but the single precompiled gestalt.css stylesheet is global/monolithic, so CSS is loaded wholesale even if you import few components.
- **Key dependencies:** @floating-ui/react (Popover/Tooltip/Dropdown positioning), classnames, gestalt-design-tokens (design-token package). No CSS-in-JS runtime.
- **Peer deps:** react ^19.0.0, react-dom ^19.0.0 (current major requires React 19).
- **Accessibility:** A core selling point. Components enforce Pinterest's accessibility standards out of the box — ARIA, keyboard nav, focus management, RTL support and i18n-aware components are built in and hard to misuse due to constrained APIs.
- **TypeScript:** First-class TypeScript. Migrated off Flow; ships TS declarations. Strongly typed, constrained prop APIs (allowlisted values rather than free-form styling).
- **Notable features:** Enforces Pinterest's visual language via a design-token system (separate gestalt-design-tokens package), Masonry/virtualized layout, dark mode + light mode via ColorSchemeProvider, RTL, i18n (DefaultLabelProvider), strong a11y guarantees, constrained/allowlisted style props (e.g. Box color/padding tokens) instead of arbitrary CSS.
- **Architectural patterns:** Design-token system (gestalt-design-tokens) with constrained, allowlisted style props (Box-style token props rather than free CSS); compound components; provider pattern (ColorSchemeProvider, DefaultLabelProvider for i18n); build-time CSS-Modules (zero-runtime); virtualized Masonry layout primitive. Not headless, no asChild polymorphism, not a copy-paste model.
- **Build tooling:** Rollup build compiling CSS Modules → single gestalt.css; ships ESM + TS types; zero-runtime styling.
- **Confidence:** high

#### Radix Themes

*Radix's batteries-included, pre-styled counterpart to its unstyled Primitives: ~35 accessible, themeable components styled with zero-runtime plain CSS and CSS-variable tokens (accent/gray/radius/scaling/appearance via Radix Colors), inheriting Primitives' WAI-ARIA behavior and `asChild` polymorphism. Best fit for teams wanting a fast, accessible, SSR/RSC-friendly design system with a coherent token theme out of the box; main tradeoff is that its look is fairly opinionated and deep visual customization is less flexible than utility-CSS/copy-paste approaches like Tailwind+shadcn.*

- **First released:** 2023 (v1 launched Nov 2023)
- **Latest version:** 3.3.0
- **Maintenance:** Active and heavily used (~1M weekly downloads). Backed by WorkOS (which now stewards Radix). Recent commits (pushed Apr 2026, repo updated Aug 2026); v3.x line current. ~161 open issues reflects broad adoption rather than neglect.
- **Weekly downloads:** ~977,000 (npm, Aug 2026)
- **GitHub stars:** ~8,600 (radix-ui/themes; the unstyled Primitives repo is separate and much larger)
- **License:** MIT
- **Component count:** ~35 styled components (Button, Card, Callout, Badge, Dialog, AlertDialog, DropdownMenu, ContextMenu, Popover, HoverCard, Tooltip, Tabs, Table, Select, TextField, TextArea, Checkbox, RadioGroup, Switch, Slider, Progress, Avatar, plus layout primitives Box/Flex/Grid/Container/Section and typography Text/Heading/Code/Blockquote).
- **Styling approach:** Zero-runtime, plain compiled CSS driven by CSS variables (Radix Colors token scales). No CSS-in-JS, no sx/style props, no runtime breakpoint evaluation. You import one global stylesheet and configure tokens via the <Theme> component / CSS variables.
- **Headless?:** no
- **RSC / app-router:** Good. Styling is plain compiled CSS with CSS variables and no runtime style evaluation, so components render on the server; only genuinely interactive primitives need a client boundary. Officially documented Next.js app-router setup. Much better RSC story than CSS-in-JS libraries here.
- **Bundle (min):** ~234 kB min for the full barrel (Bundlephobia v3.3.0); single-component imports are a fraction, though the global styles.css is loaded regardless.
- **Bundle (gzip):** Whole `@radix-ui/themes` barrel JS: ~63 kB gzip (234 kB min) per Bundlephobia (v3.3.0, 4 deps). Tree-shakeable per component, so importing e.g. only Button+Card costs far less JS. SEPARATELY you import the global styles.css (~tens of kB, not in this figure). It also pulls in Radix Primitives (radix-ui) under the hood.
- **Tree-shakeable:** Partial. Ships ESM with per-component imports (JS tree-shakes well), but the design relies on a single global styles.css (`@radix-ui/themes/styles.css`) that is imported wholesale, so CSS is not tree-shaken per component.
- **Key dependencies:** radix-ui (the unstyled Radix Primitives — behavior/accessibility layer), @radix-ui/colors (token color scales), classnames, react-remove-scroll-bar. No CSS-in-JS runtime.
- **Peer deps:** react 16.8 || ^17 || ^18 || ^19 (incl. 19 RC), react-dom same range; @types/react[-dom] optional. Broad React support including React 19.
- **Accessibility:** Excellent — inherits the accessibility of Radix Primitives underneath (WAI-ARIA-compliant interactions, focus management, keyboard nav, typeahead, dismiss/focus-scope) for all interactive components.
- **TypeScript:** First-class TypeScript, ships types. Strongly typed variant/size/color props.
- **Notable features:** Batteries-included themeable design system layered on Radix Primitives; Theme provider with tokens for accentColor, grayColor, radius, scaling and appearance (light/dark) via Radix Colors; ThemePanel for live tuning; responsive prop values; `asChild` polymorphism inherited from primitives; zero-runtime CSS with CSS-variable theming that custom components can reuse.
- **Architectural patterns:** Primitive-layering — pre-styled components built ON TOP of the unstyled, accessible Radix Primitives (behavior lib + styled lib model); design-token system via CSS variables + Radix Colors (accent/gray/radius/scaling/appearance); compound components (Dialog.Root/Trigger/Content, DropdownMenu.*); `asChild` polymorphism inherited from primitives; provider pattern (<Theme>); zero-runtime CSS. Not headless (that's the separate Primitives), not copy-paste (that's shadcn/ui).
- **Build tooling:** Ships ESM + TS types plus a single precompiled global stylesheet (styles.css). Zero-runtime CSS (CSS variables), no runtime style engine — enabling SSR/RSC.
- **Confidence:** high

#### React Spectrum 🏢

*Adobe's fully-styled, batteries-included implementation of the Spectrum design system, built on top of React Aria (behavior) and React Stately (state). Best fit for teams that want Adobe's exact look-and-feel and top-tier accessibility with no styling work. Main tradeoff: it is heavy and highly opinionated — you get Spectrum's visual language and constrained style props, not a neutral/themeable-to-anything toolkit.*

- **First released:** 2019 (public announcement / beta of the rewritten library); v3 GA ~2020
- **Latest version:** 3.47.3
- **Maintenance:** Active — same Adobe team and monorepo as React Aria, last push Aug 2026
- **Weekly downloads:** ~1.0M
- **GitHub stars:** ~15.8K (same adobe/react-spectrum monorepo as React Aria/Stately)
- **License:** Apache-2.0
- **Component count:** ~60+ fully-styled components (Button, TextField, ComboBox, Table, DatePicker, Menu, Dialog, Tabs, etc.)
- **Styling approach:** Fully styled implementation of Adobe's Spectrum design system. Styles ship as Spectrum CSS delivered through CSS Modules (build-time / zero-runtime, NOT runtime CSS-in-JS). Design-token system exposed as CSS custom properties; theming via a required <Provider> (light/dark themes, medium vs large platform scale for desktop/touch).
- **Headless?:** no
- **RSC / app-router:** Client components — declares a client-only dependency that throws if imported into a Server Component; must live behind a 'use client' boundary in Next.js app router. SSR supported.
- **Bundle (min):** Whole-barrel import ~1.65 MB min (bundlephobia) — this is the full design system; it tree-shakes per component but the Provider + theme + icons baseline is large
- **Bundle (gzip):** Bundlephobia reports ~108 KB gzip for the barrel, but that vs. the 1.65 MB minified figure is an implausible ~15:1 ratio (typical JS is ~3-4:1), so the reported gzip is almost certainly stale/understated — realistic whole-library JS gzip is several hundred KB PLUS separate Spectrum CSS. A single component still pulls in Provider + theme + icons. Treat the precise gzip number as unverified.
- **Tree-shakeable:** Partial — individual components tree-shake, but the mandatory Provider + Spectrum CSS + icon assets make the baseline heavy; not suited to ultra-lean bundles
- **Key dependencies:** react-aria, react-stately, react-aria-components (its primitive layer), @spectrum-icons/ui + @spectrum-icons/workflow, @internationalized/date, react-transition-group, client-only, clsx
- **Peer deps:** react & react-dom: ^16.8 || ^17 || ^18 || ^19
- **Accessibility:** Exceptional — inherits React Aria's WAI-ARIA implementation and screen-reader testing
- **TypeScript:** First-class — written in TypeScript, full types shipped
- **Notable features:** Complete opinionated design system, theming (dark mode + platform scales), i18n/RTL inherited from React Aria, Provider-based global configuration, adaptive/responsive props
- **Architectural patterns:** Styled layer built via primitive-layering (React Aria behavior + React Stately state + react-aria-components). Provider/context theming, design-token system, compound components, and collection components (Item/Section) that accept render props. Consumers style via a constrained style-prop system rather than arbitrary CSS.
- **Build tooling:** Same Adobe Parcel-based monorepo; CSS Modules for styling, dual ESM + CJS output
- **Confidence:** medium

#### Atlassian Design System (Atlaskit) 🏢

*Atlaskit is Atlassian's enterprise React design system that powers Jira/Confluence/Trello, shipped not as one bundle but as 100+ independently-versioned @atlaskit/* packages layered over a design-token foundation and (increasingly) Compiled build-time CSS-in-JS, migrating away from runtime Emotion. Best fit: teams building on or matching Atlassian's product surface, or those who want its excellent standalone pieces (tokens, pragmatic-drag-and-drop, primitives). Main tradeoffs: heavy, opinionated Atlassian branding; a sprawling package graph with no single install; and development happens in a private monorepo with only a read-only public mirror.*

- **First released:** 2017 (e.g. @atlaskit/button npm package created 2017-01-29); design system publicly branded 'Atlaskit' since ~2017.
- **Latest version:** Per-package & independently versioned. Representative (Aug 2026): @atlaskit/button 25.0.3 (pub 2026-08-06), @atlaskit/tokens 16.5.0, @atlaskit/primitives 22.2.1, @atlaskit/css 1.0.2.
- **Maintenance:** Very active — foundational packages published within days of Aug 2026 (button 2026-08-06); continuously maintained as the backbone of Atlassian's shipping products, though roadmap is Atlassian-internal and community PRs aren't accepted (mirror is read-only).
- **Weekly downloads:** Per-package (Aug 2026): @atlaskit/tokens ~2.40M, @atlaskit/pragmatic-drag-and-drop ~1.20M, @atlaskit/primitives ~603K, @atlaskit/css ~418K, @atlaskit/button ~218K. No aggregate 'whole library' number exists.
- **GitHub stars:** No official public star count — Atlaskit lives in Atlassian's private atlassian-frontend monorepo; source is exposed only via read-only community mirrors (e.g. pioug/atlassian-frontend-mirror) and the docs site atlassian.design / atlaskit.atlassian.com.
- **License:** Apache-2.0 (per-package).
- **Component count:** ~80–90 documented components across ~14 categories (forms/inputs, overlays, navigation, messaging, layout/primitives, data display, etc.), each shipped as its own @atlaskit/* package; the full scope contains 100+ packages counting tokens/tooling/utilities.
- **Styling approach:** Compiled CSS-in-JS (@compiled/react) — build-time, near-zero-runtime atomic CSS — layered over a design-token system (@atlaskit/tokens, CSS-custom-property based). @atlaskit/css exposes token-backed styling. Migrating OFF Emotion: many packages still carry an @emotion/react peer/dep during the transition, but the direction is Compiled + tokens.
- **Headless?:** no — fully styled, opinionated Atlassian-branded components (though @atlaskit/primitives offers low-level token-backed layout primitives like Box/Inline/Stack).
- **RSC / app-router:** Primarily client components (Compiled + interactive/analytics). Works in Next.js app-router as client components; not marketed as RSC-first. React 18/19 supported on foundational packages.
- **Bundle (min):** Per-package only. @atlaskit/primitives ~3.9 KB min (excludes peers); @atlaskit/css ~2.0 KB min. @atlaskit/button not measurable (bundlephobia rate-limited/complex) — pulls a large @atlaskit dependency tree (icon, tokens, spinner, tooltip, primitives, theme, analytics-next).
- **Bundle (gzip):** SCOPE: no whole-library figure is meaningful — it's a granular per-package system. Measured: @atlaskit/primitives ~628 B gzip (Box etc., peers excluded), @atlaskit/css ~792 B gzip. A real component like @atlaskit/button couldn't be measured on bundlephobia (429/build complexity); realistically a single button plus its shared @atlaskit deps is roughly ~15–45 KB gzip on first use, with heavy sharing/amortization across the many components since they reuse tokens/primitives/icon/analytics — ESTIMATE, confidence low.
- **Tree-shakeable:** Effectively yes at the package granularity — you install only the specific @atlaskit/* packages you use; shared foundations (tokens, primitives, icon, analytics-next) are deduped across them.
- **Key dependencies:** @compiled/react (Compiled CSS-in-JS), @atlaskit/tokens (design tokens), @atlaskit/primitives, @atlaskit/icon, @atlaskit/analytics-next, @emotion/react (legacy/transitional), @babel/runtime, tiny-invariant. Standalone star product: @atlaskit/pragmatic-drag-and-drop (framework-agnostic DnD, ~1.2M downloads/wk).
- **Peer deps:** react ^18.2 (some foundational packages like @atlaskit/tokens/primitives allow ^18.2 || ^19). @compiled/react and (transitionally) @emotion/react are pulled as deps/peers.
- **Accessibility:** Strong/enterprise-grade — WCAG-oriented, keyboard + screen-reader support, focus-ring package, high-contrast theming via tokens; battle-tested in Jira/Confluence/Trello.
- **TypeScript:** First-class. TS throughout, ships types per package.
- **Notable features:** Design tokens with theming/dark-mode/high-contrast, Compiled zero-runtime-ish CSS-in-JS, analytics-next instrumentation, pragmatic-drag-and-drop (hugely popular standalone), granular per-package versioning, enterprise a11y. Powers Jira, Confluence, Trello, Bitbucket.
- **Architectural patterns:** React design system distributed as many independently-versioned packages. Design-token system (@atlaskit/tokens) as the single source of truth with light/dark/high-contrast themes via CSS variables. Zero-runtime-leaning CSS-in-JS via Compiled (atomic, build-time extraction) replacing runtime Emotion. Polymorphic/token-driven layout primitives (Box with `as` and `xcss` style props; Inline/Stack/Grid). Built-in analytics instrumentation (analytics-next) wrapping interactive components. Framework-agnostic behavior packages (pragmatic-drag-and-drop) usable outside Atlaskit. Feature-flag/react-compiler gating packages ship alongside.
- **Build tooling:** Built in Atlassian's internal monorepo; Compiled for CSS extraction, Babel runtime; per-package ESM/CJS dist.
- **Confidence:** high on package metadata/versions/downloads/license/styling direction; low on a representative component's bundle gzip (bundlephobia couldn't build @atlaskit/button; only tiny foundation packages measured).

#### Shopify Polaris (React) 🏢

*Shopify Polaris (React) is the mature, opinionated design system behind the Shopify admin — conventional React components styled with token-driven CSS Modules (not CSS-in-JS) and gated behind a mandatory AppProvider. As of the October 2025 (2025-10) release it is officially deprecated in favor of framework-agnostic Polaris Web Components, and the React package is frozen at v13.9.x. Best fit today: maintaining existing Shopify apps built on it. Main tradeoff: you're adopting a deprecated library on a maintenance track, with a heavy global stylesheet and Shopify-specific branding that isn't meant to be re-themed.*

- **First released:** 2017 (npm package created 2017-04-20)
- **Latest version:** 13.9.5 (published 2025-03-26) — effectively the final/frozen React line. LEGACY: as of the Oct 2025 (API 2025-10) release, Polaris React is officially deprecated in favor of framework-agnostic Polaris Web Components.
- **Maintenance:** Deprecated/legacy. React package frozen at 13.9.x since ~March 2025; the GitHub repo still sees maintenance commits but new feature work has moved to Polaris Web Components (stabilized Oct 2025). New apps are steered to web components; existing React apps are in maintenance mode.
- **Weekly downloads:** ~243,000/week (Aug 2026) — still high due to the large installed base of existing Shopify apps, despite deprecation.
- **GitHub stars:** ~6,170 (Shopify/polaris; repo now described 'React implementation (Deprecated)', ~1,250 forks).
- **License:** Custom Shopify license (SEE LICENSE IN LICENSE.md; GitHub reports NOASSERTION) — MIT-style with Shopify trademark/usage restrictions.
- **Component count:** ~50 components (Button, Card, Page, DataTable/IndexTable, Form controls, Modal, Banner, Frame/Navigation, etc.).
- **Styling approach:** Plain CSS / CSS Modules compiled to a shipped stylesheet, driven by design tokens (@shopify/polaris-tokens exposed as CSS custom properties). NOT CSS-in-JS. Consumers must import the global stylesheet (@shopify/polaris/build/esm/styles.css) and wrap the app in <AppProvider>.
- **Headless?:** no — fully styled, opinionated Shopify-admin look; not intended for re-theming beyond token overrides.
- **RSC / app-router:** Client components (AppProvider context + transitions). Usable in Next.js app-router as client components, not RSC-first.
- **Bundle (min):** Whole-library barrel ~484 KB minified (bundlephobia, v13.9.5) — plus a separate global CSS file.
- **Bundle (gzip):** Whole-library barrel ~116 KB gzip JS (bundlephobia). SCOPE CAVEAT: ESM and tree-shakeable, so importing a single component (e.g. Button) pulls far less JS (low single-digit KB for the component logic + shared framework/AppProvider context). BUT the CSS is largely all-or-nothing — the imported styles.css is a global sheet (~tens of KB) regardless of how many components you use. So real cost = small per-component JS + one fixed global stylesheet.
- **Tree-shakeable:** Partial — JS is ESM/tree-shakeable per component; the CSS stylesheet is monolithic/global (not per-component).
- **Key dependencies:** @shopify/polaris-tokens (design tokens), @shopify/polaris-icons, react-transition-group (animations), react-fast-compare. Lean runtime (7 deps).
- **Peer deps:** react ^18, react-dom ^18.
- **Accessibility:** Strong — mature WCAG-conscious component set with keyboard/focus/ARIA support, i18n via AppProvider; refined over years in the Shopify admin.
- **TypeScript:** First-class. Written in TS, ships types. (Unusually, it lists @types/react and @types/react-dom as direct dependencies.)
- **Notable features:** Design tokens, dark-mode-capable tokens, i18n via AppProvider, admin-grade data components (IndexTable/DataTable), polished a11y. Now historically significant as the design system Shopify publicly pivoted away from (React → framework-agnostic web components).
- **Architectural patterns:** Conventional React component library: compound components (e.g. Card sections, Form/FormLayout, IndexTable rows), context-provider architecture (AppProvider supplies i18n/theme/features and is mandatory), design-token system via CSS custom properties, some polymorphic/as-style props. No headless/behavior split — styling and behavior are coupled. Successor architecture (Polaris Web Components) abandons React for framework-agnostic custom elements loaded via a script tag (s-button, etc.).
- **Build tooling:** Rollup-based build, ESM + CJS dist, separate compiled CSS bundle, TS types.
- **Confidence:** high — version, downloads, deprecation status, deps, and whole-library bundle size are all directly verified; only the per-component split is characterized rather than precisely measured.

#### Salesforce Lightning Design System for React (SLDS React) 🏢

*SLDS React is Salesforce's official but aging React binding over the Lightning Design System: class-component/prop-types code that emits SLDS BEM class names and depends on the separately-installed SLDS CSS framework (a required peer) for all styling — no CSS-in-JS, no TypeScript types, no design-tokens-in-JS. Best fit: teams building Salesforce-platform or Salesforce-styled internal apps who need blueprint fidelity. Main tradeoffs: it's frozen in pre-hooks React patterns, carries dated/heavy dependencies (Popper v1, create-react-class, many lodash.* packages), breaks on React 19 (findDOMNode), and hasn't adopted SLDS 2 — so it reads as a maintenance-mode legacy library.*

- **First released:** Open-sourced ~2017–2018 (npm package created 2018-01-11).
- **Latest version:** 0.10.65 (published 2026-01-09). Still a 0.x line despite ~8 years of releases.
- **Maintenance:** Slowing / lagging. Still receives occasional releases (v0.10.65 in Jan 2026) but is stuck on React 16/17-era APIs (findDOMNode) that break under React 19, does not yet use SLDS 2 styling hooks (--slds-c-* tokens), remains 0.x, and depends on deprecated libraries (Popper v1, create-react-class). Salesforce's forward direction (SLDS 2 / linter / web-components) is not reflected here.
- **Weekly downloads:** ~9,500/week (Aug 2026) — comparatively low; mostly Salesforce-platform/internal-tool developers.
- **GitHub stars:** ~980 (salesforce/design-system-react).
- **License:** BSD-3-Clause
- **Component count:** ~50 components (Button, DataTable, Combobox, Modal, Popover, Tooltip, Dropdown, Tabs, Form controls, etc.) mirroring SLDS blueprints.
- **Styling approach:** External CSS framework, NOT self-contained styling and NOT CSS-in-JS. Components render SLDS BEM class names (via `classnames`) and rely on the separately-installed @salesforce-ux/design-system stylesheet (a required peer dependency) for all visuals. You bring the SLDS CSS; the React package provides markup + behavior.
- **Headless?:** no — but styling is decoupled to an external BEM stylesheet rather than shipped with the JS (a 'bring-your-own-CSS-framework' model, not a headless behavior model).
- **RSC / app-router:** No — legacy client class components; relies on React 16/17 APIs (e.g. findDOMNode) that are removed in React 19, breaking components like Modal/Tooltip/Popover/Dropdown. Not RSC/app-router friendly.
- **Bundle (min):** Whole-library barrel ~936 KB minified (bundlephobia, v0.10.65) — bloated by many legacy deps.
- **Bundle (gzip):** Whole-library barrel ~176 KB gzip JS (bundlephobia). SCOPE CAVEAT: importing a single component pulls less, but tree-shaking is limited by the older build style (create-react-class, many individual lodash.* packages, CommonJS-ish patterns). Separately, the required @salesforce-ux/design-system SLDS CSS is itself large (hundreds of KB). So real cost = sizeable component JS with weak tree-shaking + a big external SLDS stylesheet.
- **Tree-shakeable:** Partial/weak — legacy module patterns and create-react-class hurt dead-code elimination compared to modern ESM libraries.
- **Key dependencies:** classnames (BEM class composition), popper.js ^1 (legacy Popper v1 for overlays), react-modal, react-onclickoutside, react-contenteditable, react-text-truncate, memoize-one, prop-types, create-react-class, warning, nanoid, and many granular lodash.* micro-packages. ~23 runtime deps, several dated.
- **Peer deps:** react >=16.8, react-dom >=16.8, and @salesforce-ux/design-system 2.25.0-alpha.2 (the SLDS CSS framework — mandatory for styling).
- **Accessibility:** Reasonable — follows SLDS/ARIA blueprints with keyboard and screen-reader support inherited from the design system, but implemented in older patterns.
- **TypeScript:** No first-class TypeScript. Components use runtime prop-types (and legacy create-react-class), not TS; the package ships no official type definitions (a long-standing open request exists to generate types from prop-types). Consumers rely on community/DefinitelyTyped types if any.
- **Notable features:** Official Salesforce-supported React implementation of SLDS, BSD-3 licensed, mirrors SLDS component blueprints for building Salesforce-platform and internal apps. Value is fidelity to the Salesforce look-and-feel rather than modern DX.
- **Architectural patterns:** Classic React component library predating hooks: React class components (many via create-react-class), runtime prop-types validation, controlled-component patterns, some render-prop/children-function APIs, and BEM class-name composition against an external SLDS stylesheet. Popper v1 for positioning; react-onclickoutside for dismissal. No design-token-in-JS system, no polymorphic `as`, no compound-component dot-notation, no CSS-in-JS. It is essentially a React binding layer over the CSS-first SLDS blueprints.
- **Build tooling:** Legacy Babel/CommonJS-oriented build (custom @salesforce/babel-preset-design-system-react); no modern dual-ESM/zero-runtime pipeline.
- **Confidence:** high on metadata/deps/versions/license/whole-library bundle size and on the legacy-status/React-19 caveats; medium on exact per-component footprint and SLDS-CSS size (characterized, not precisely re-measured).

#### Elastic EUI (Elastic UI Framework) 🏢

*Elastic's enterprise design system that powers Kibana; ~70+ components with unusually deep support for dense analytics UIs and data grids (charts/data-viz come from the separate @elastic/charts package). It uses Emotion runtime CSS-in-JS with a useEuiTheme() token system. Best-fit is internal analytics/observability dashboards; the main tradeoffs are a heavy full-barrel footprint, runtime CSS-in-JS, a restrictive ELv2/SSPL dual license (not true OSS), and peer deps still pinned to React 17/18.*

- **First released:** ~2018
- **Latest version:** 118.0.0
- **Maintenance:** Active — daily commits (repo pushed 2026-08-10); developed in lockstep with Kibana, so ongoing but Elastic-centric.
- **Weekly downloads:** ~432,000/week (npm, week of 2026-08-02) — high, but heavily driven by Kibana/Elastic internal usage rather than broad third-party adoption
- **GitHub stars:** ~6,300 (elastic/eui)
- **License:** Dual-licensed Elastic License 2.0 (ELv2) OR SSPL — relicensed away from Apache-2.0 in 2021 to match Kibana; npm reports 'SEE LICENSE IN LICENSE.txt', GitHub reports NOASSERTION. NOT an OSI open-source license.
- **Component count:** ~70+ React components (form controls, EuiDataGrid/EuiBasicTable data grids, flyouts, layout, plus a rich date/time and search stack). Charts/data-viz live in the SEPARATE @elastic/charts package, not in @elastic/eui itself.
- **Styling approach:** CSS-in-JS via Emotion (runtime). Styles applied through the `css` prop and a JS design-token system exposed via the useEuiTheme() hook; ships fully-styled components (Borealis/Amsterdam themes).
- **Headless?:** no — ships complete Emotion-based styles and themes
- **RSC / app-router:** Limited — runtime Emotion CSS-in-JS plus context providers make components effectively client components ('use client'); SSR works via Emotion's server extraction but it is not React-Server-Components-native, and the React 17/18 peer range trails React 19.
- **Bundle (min):** Whole-barrel import ~4.5 MB minified (bundlephobia, v118). Misleading for real apps — EUI is tree-shakeable, so a single component (e.g. EuiButton) is a small fraction of this plus the shared Emotion runtime.
- **Bundle (gzip):** Whole-barrel ~931 KB gzipped (bundlephobia, v118). SCOPE: full-library figure. A representative single component (EuiButton) is only tens of KB gzipped once the Emotion runtime is amortized — exact single-component figure not independently verified (estimate).
- **Tree-shakeable:** yes — ESM entry points, per-component imports supported; Emotion generates only used styles
- **Key dependencies:** @emotion/react + @emotion/css (styling), @elastic/eui-theme-common/@elastic/eui-theme-borealis (tokens), chroma-js (color), react-window (virtualization), react-dropzone, @hello-pangea/dnd (drag-drop), remark/rehype (markdown), moment (dates)
- **Peer deps:** react & react-dom 17.0 || 18.0 (NOTE: React 19 is NOT yet in the peer range as of v118), @emotion/react & @emotion/css 11.x, typescript, moment >=2.13, @elastic/datemath, @elastic/eui-theme-borealis 8.x
- **Accessibility:** Strong, mature a11y program — WAI-ARIA roles, keyboard support, focus management, and screen-reader testing are core to the project (EUI publishes accessibility guidance per component); accessibility is a first-class review gate because it feeds Kibana.
- **TypeScript:** First-class — authored in TypeScript, full typings shipped; TS is a declared peer dependency (4.5.3 or 5.x)
- **Notable features:** Dense analytics/data UIs (EuiDataGrid, virtualized tables), light/dark theming via design tokens, extensive charting story through the companion @elastic/charts, i18n via EuiI18n, RTL support, SSR support via Emotion, huge icon set and pre-built templates.
- **Architectural patterns:** Hooks-first theming (useEuiTheme() design-token system), EuiProvider context at the root, Emotion runtime CSS-in-JS with the `css` prop, a handful of compound components (EuiForm/EuiTabs/EuiSteps), and render-prop/context patterns for things like EuiResizeObserver. JS design-token system (not CSS-variable-first).
- **Build tooling:** TypeScript + Babel/Emotion pipeline producing ESM + CJS with per-component entry points; tokens generated from @elastic/eui-theme-* packages (build details not fully verified — estimate).
- **Confidence:** medium — version, downloads, license, GitHub stars and bundlephobia whole-barrel sizes are verified; single-component gzip size and exact component count are estimates

#### GitHub Primer React 🏢

*GitHub's official design system, used across github.com; ~75 components. In v37–v38 it removed styled-components and the sx/styled-system Box model, moving to CSS Modules + CSS variables (tokens from @primer/primitives) and even adopting the React Compiler. Best-fit is GitHub-flavored product UIs wanting a mature, highly accessible, React-19-ready system; the main tradeoff is the recent breaking migration off sx/styled-system plus a look strongly tied to GitHub's brand.*

- **First released:** ~2017 (originally 'primer-react' / @primer/components; renamed to @primer/react in 2021)
- **Latest version:** 38.35.0
- **Maintenance:** Very active — repo pushed 2026-08-09, frequent releases; it is GitHub's official system and dogfooded on github.com.
- **Weekly downloads:** ~51,000/week (npm, week of 2026-08-02)
- **GitHub stars:** ~3,900 (primer/react)
- **License:** MIT
- **Component count:** ~75 components (ActionBar through UnderlinePanels), including DataTable, Dialog, ActionMenu, TreeView, and GitHub-specific patterns
- **Styling approach:** CSS Modules + CSS custom properties (design tokens from @primer/primitives). As of v37→v38 the library REMOVED styled-components, the `sx` prop, and styled-system props — styling is now className + CSS Modules with CSS-variable theming (zero-runtime).
- **Headless?:** no — ships GitHub-branded styles and tokens
- **RSC / app-router:** Improved — v38's move to CSS Modules + CSS variables (no runtime CSS-in-JS) and React 19 support make it far more SSR/RSC-friendly than before, but interactive components still require 'use client' in the Next.js app router.
- **Bundle (min):** ~348 KB minified for the package entry (bundlephobia, v38.35). SCOPE caveat: this is the tree-shakeable ESM barrel measure; real apps import a subset via named imports.
- **Bundle (gzip):** ~38 KB gzipped (bundlephobia, v38.35) for the measured entry — notably lower than the older styled-components-era barrel because v38 dropped styled-components and moved styles to CSS Modules (CSS is shipped separately from the JS). Treat as tree-shaken/representative rather than 'every component included'.
- **Tree-shakeable:** yes — ESM, named per-component imports; CSS shipped as modules
- **Key dependencies:** @primer/primitives (design tokens), @primer/behaviors (behavior primitives/hooks), @primer/octicons-react (icons), @tanstack/react-virtual (virtualization), react-compiler-runtime (uses the React Compiler), clsx, color2k/hsluv (color), @oddbird/popover-polyfill, @lit-labs/react, @github/relative-time-element
- **Peer deps:** react & react-dom 18.x || 19.x, react-is 18.x || 19.x (React 19 supported); @types/react, @types/react-dom, @types/react-is optional
- **Accessibility:** Excellent — accessibility is a core mandate (it ships github.com); WAI-ARIA, keyboard interaction, focus management, and a live-region element (@primer/live-region-element) are built in, with dedicated a11y review.
- **TypeScript:** First-class — authored in TS, typings shipped; @types/react are optional peers
- **Notable features:** Design tokens via @primer/primitives, dark mode + colorblind themes, Octicons icon set, React Compiler adoption, DataTable, strong a11y/live-region support, SSR-friendly zero-runtime styling after v38.
- **Architectural patterns:** Compound components (ActionMenu, ActionList, TreeView), polymorphic `as` prop, hooks-first behaviors via @primer/behaviors, a CSS-variable design-token system via @primer/primitives, and adoption of the React Compiler (ships react-compiler-runtime). Historical patterns being retired: the `sx` prop and styled-system `Box` (deprecated/removed through v37–v38).
- **Build tooling:** Modern build shipping ESM + CJS with CSS Modules emitted alongside JS; consumes @primer/primitives tokens (exact bundler not verified — estimate).
- **Confidence:** medium — version, license, downloads, stars, deps and the v38 styling migration are verified; bundlephobia gzip figure should be read as a tree-shaken/representative measure, and component count is approximate

#### Base Web (Uber) 🏢

*Uber's design system built on Styletron atomic CSS-in-JS, famous for its Overrides API that lets you restyle or fully replace any nested subcomponent, plus fully configurable theme objects; ~50+ components and the highest GitHub star count in this batch. Best-fit is products needing surgical, deep customization of a styled system; tradeoffs are verbose Overrides ergonomics, a hard dependency on Styletron/providers (poor RSC fit), and a maintenance pace that has slowed to stable/mature.*

- **First released:** 2018 (introduced by Uber)
- **Latest version:** 18.2.0
- **Maintenance:** Slowing / mature — last repo push ~2026-07-07 (roughly a month stale at time of writing); the system is stable and widely used at Uber but feature velocity has clearly decreased versus its peak. Treat as low-risk-but-low-momentum.
- **Weekly downloads:** ~64,000/week (npm, week of 2026-08-02)
- **GitHub stars:** ~9,000 (uber/baseweb) — the most-starred library in this batch
- **License:** MIT
- **Component count:** ~50+ components (rich set incl. Datepicker, Select/typeahead, DataTable, Menu, plus form/layout primitives)
- **Styling approach:** CSS-in-JS via Styletron — an atomic/near-zero-runtime CSS engine (Styletron is a required peer dependency). Styling through the styled() function and the useStyletron() hook, both theme-aware.
- **Headless?:** no — components are styled; however the Overrides API gives near-headless levels of customization
- **RSC / app-router:** Limited — Styletron runtime CSS-in-JS plus the required StyletronProvider/BaseProvider context force components to be client components ('use client'); SSR is supported via Styletron server rendering but it is not RSC-native.
- **Bundle (min):** ~133 KB minified for the measured package entry (bundlephobia, v18.2). SCOPE: this reflects the tree-shakeable ESM entry, not literally every component bundled; Styletron atomic CSS also dedupes across components at runtime.
- **Bundle (gzip):** ~28 KB gzipped (bundlephobia, v18.2) for the measured entry. Base Web is tree-shakeable, so per-component cost is what matters; heavy components (Datepicker pulls date libs, DataTable pulls virtualization) are much larger than simple ones. Whole-install footprint (node_modules) is large due to many optional feature deps.
- **Tree-shakeable:** yes — ESM, named imports; Styletron generates atomic classes only for used styles
- **Key dependencies:** styletron-standard/styletron-react (styling, peer), react-focus-lock, popper.js (positioning), react-window + react-virtualized + react-virtualized-auto-sizer (virtualization), react-range/react-movable, react-dropzone, card-validator, date-fns + moment + @date-io (dates), d3, react-map-gl (map component), react-input-mask, react-hook-form
- **Peer deps:** react >=18, react-dom >=18, styletron-react >=6 (Styletron is mandatory — you must wrap the app in StyletronProvider + BaseProvider)
- **Accessibility:** Good — components ship with ARIA wiring, keyboard support and focus management (react-focus-lock used internally); accessibility is a stated design principle, and axe-core is a dev dependency.
- **TypeScript:** First-class — authored in TypeScript, typings shipped (csstype in deps)
- **Notable features:** Extreme customization via Overrides API, fully configurable/replaceable themes (light + dark), atomic Styletron CSS, rich complex components (Datepicker, DataTable, Select, Map), form integration; very customizable but verbose.
- **Architectural patterns:** The signature Overrides API — every component exposes an `overrides` prop that lets you restyle OR fully replace any nested subcomponent (including Nested Overrides for deeply composed components). Configurable theme objects (createTheme, light/dark) form a design-token system; styled()/useStyletron() provide theme-aware CSS-in-JS. Provider-based architecture (StyletronProvider inside BaseProvider).
- **Build tooling:** Rollup/Babel-based build shipping dual ESM + CJS; relies on the external Styletron engine rather than a bundled runtime (exact tooling not fully verified — estimate).
- **Confidence:** medium — version, license, downloads, stars and deps verified; bundlephobia entry-size figures are a tree-shaken measure (scope caveat), and the 'slowing maintenance' read is inferred from commit recency

#### Backpack (Skyscanner) 🏢

*Skyscanner's design system, shipped as granular bpk-component-* modules with a tokens/SVG foundation and CSS-custom-property theming; increasingly it wraps third-party primitives (Ark UI, Radix, Chakra, downshift, Floating UI) under the hood. IMPORTANT: the public GitHub repo was archived on 2026-08-05, one day after the last npm publish, signaling Skyscanner has likely ended public OSS maintenance — so external adoption is now high-risk. Best-fit was travel/booking product UIs; download volume is the lowest in this batch (~6.4k/week).*

- **First released:** ~2016 (original bpk-component-* packages); consolidated @skyscanner/backpack-web package created 2022-02
- **Latest version:** 43.19.0 (published 2026-08-04)
- **Maintenance:** AT RISK — the public GitHub repo Skyscanner/backpack was ARCHIVED on 2026-08-05, one day after the last npm publish (v43.19.0 on 2026-08-04). This strongly signals Skyscanner has ended public open-source maintenance (likely moving Backpack internal or sunsetting the public project). External adoption should be considered high-risk going forward.
- **Weekly downloads:** ~6,400/week (npm, week of 2026-08-02) — the lowest in this batch
- **GitHub stars:** ~540 (Skyscanner/backpack) — low, and the repo is now archived
- **License:** Apache-2.0
- **Component count:** ~60+ components exposed as bpk-component-* modules (buttons, cards, calendar/datepicker, autosuggest, slider, tables, maps, etc.)
- **Styling approach:** Hybrid SCSS/CSS-modules + Emotion, with a CSS-custom-property design-token system sourced from @skyscanner/bpk-foundations-web and SVG/icon tokens from @skyscanner/bpk-svgs; theming via BpkThemeProvider.
- **Headless?:** no — ships Skyscanner-branded styles and tokens
- **RSC / app-router:** Client-side — Emotion runtime plus BpkThemeProvider context mean components need 'use client'; SSR is workable but it is not RSC-native.
- **Bundle (min):** Not resolvable on bundlephobia (API returned HTTP 422 for the scoped package). Estimate: individual bpk-component-* modules are small, but the full install is heavy because of large transitive UI deps (Chakra UI, Ark UI, Radix slider, Floating UI, react-table, d3).
- **Bundle (gzip):** UNVERIFIED — bundlephobia could not build @skyscanner/backpack-web. Because Backpack ships as granular per-component packages, a single component (e.g. bpk-component-button) is only a few KB gzipped, while pulling many components drags in Emotion + the third-party primitives above. Treat all size figures as low-confidence estimates.
- **Tree-shakeable:** yes — best-in-class granularity via separate bpk-component-* import paths
- **Key dependencies:** @emotion/react + @emotion/cache (styling), @skyscanner/bpk-foundations-web + @skyscanner/bpk-svgs (tokens/icons), and notably a growing set of wrapped third-party primitives: @ark-ui/react, @chakra-ui/react, @radix-ui/react-slider + react-compose-refs, @floating-ui/react, downshift, react-autosuggest, react-table, react-window, d3-scale/d3-path, @react-google-maps/api
- **Peer deps:** react, react-dom, date-fns, react-transition-group; sass and sass-embedded are optional peers (for consumers compiling the SCSS)
- **Accessibility:** Good historically — Skyscanner emphasized accessibility, and the underlying primitives (Ark UI, Radix, downshift, Floating UI) are accessibility-focused; however with the repo archived, ongoing a11y maintenance is uncertain.
- **TypeScript:** First-class — largely authored in TypeScript with typings shipped
- **Notable features:** Granular per-component packages, design tokens + theming (bpk-foundations/bpk-svgs), travel/booking-oriented components (calendar, price/flight UIs, maps); but see maintenance flag below.
- **Architectural patterns:** Modular per-component packages (bpk-component-*) with one import path per component; CSS-custom-property design-token system (bpk-foundations-web) and BpkThemeProvider theming; increasingly a primitive-layering/wrapper model — Backpack composes behavior from Ark UI, Radix, Chakra, downshift and Floating UI under the hood rather than hand-rolling every behavior.
- **Build tooling:** Per-package builds (Babel/Rollup) with compiled SCSS and Emotion; tokens generated from bpk-foundations-web/bpk-svgs (exact tooling not fully verified — estimate).
- **Confidence:** low — the archived-repo status, license, version, downloads and dependency list are verified, but bundle sizes could not be measured (bundlephobia 422) and are estimates, and the exact component count is approximate

#### Cloudscape (AWS) 🏢

*Amazon's open-source system for building AWS-console-style apps; ~60-70 tested, accessible, responsive components including heavy data/table and AppLayout components and newer generative-AI chat parts. It uses zero-runtime CSS Modules plus a design-token system with visual contexts and a theming-runtime for custom/dark themes. Best-fit is AWS-console-like enterprise tooling; the main tradeoff is a very opinionated AWS aesthetic and a large full-barrel size, though it is tree-shakeable, Apache-2.0 licensed, and has an unusually wide React >=16.8 peer floor.*

- **First released:** Created internally at Amazon in 2016; open-sourced July 2022
- **Latest version:** 3.0.1342
- **Maintenance:** Very active — repo pushed 2026-08-08 with an extremely high release cadence (patch version in the thousands, v3.0.1342); actively maintained by AWS.
- **Weekly downloads:** ~116,000/week (npm, week of 2026-08-02)
- **GitHub stars:** ~2,600 (cloudscape-design/components)
- **License:** Apache-2.0
- **Component count:** ~60-70 core React components (App layout, Table, Cards, Form controls, Flashbar/Alert, Wizard, plus newer generative-AI chat components like Prompt input and Chat bubble). Some docs group sub-parts, inflating naive counts toward ~150.
- **Styling approach:** Zero-runtime CSS Modules (compiled CSS shipped per component) plus a design-token system (@cloudscape-design/design-tokens) with 'visual contexts' and a @cloudscape-design/theming-runtime for custom themes and dark mode. A separate global-styles package supplies typography/Open Sans.
- **Headless?:** no — highly opinionated AWS-console look and feel
- **RSC / app-router:** Client-side in practice — zero-runtime CSS Modules help SSR/first-load, but the components are richly interactive and rely on browser APIs, so they need 'use client' in the Next.js app router; there are community guides for Cloudscape + Next.js.
- **Bundle (min):** Whole-barrel ~4.8 MB minified (bundlephobia, v3.0.1342). Misleading in practice — Cloudscape is tree-shakeable with per-component CSS Modules, so a real app pays for only the components it imports.
- **Bundle (gzip):** Whole-barrel ~219 KB gzipped (bundlephobia, v3.0.1342). SCOPE: full-library figure; because styling is zero-runtime CSS Modules, per-component gzip cost (JS + its CSS) is a small slice of this, plus shared deps (@dnd-kit, date-fns, and ace-builds only when the code editor is used). Exact single-component figure not independently verified.
- **Tree-shakeable:** yes — ESM, per-component imports with per-component CSS Modules
- **Key dependencies:** @dnd-kit/core + sortable + utilities (drag-drop reordering), d3-shape (charts), date-fns + mnth + weekstart (dates/calendar), ace-builds (code editor component), react-transition-group (animation), intl-messageformat (i18n), and the sibling packages @cloudscape-design/{theming-runtime, collection-hooks, component-toolkit, test-utils-core}
- **Peer deps:** react >=16.8.0 (and react-dom, effectively) — an unusually wide/older peer floor; React 19 is not specifically pinned, and the >=16.8 hooks baseline is the only hard requirement
- **Accessibility:** Strong — a stated pillar ('all components are tested, responsive, and accessible'); WAI-ARIA, keyboard navigation and focus management are built in and validated, since it underpins the AWS Console.
- **TypeScript:** First-class — authored in TypeScript, full typings shipped (tslib in deps)
- **Notable features:** AWS-console aesthetic out of the box, dark mode + visual-context theming, heavy data/table + AppLayout components, newer generative-AI chat components, built-in i18n (intl-messageformat) and shipped test-utils; permissive Apache-2.0 license.
- **Architectural patterns:** Design-token system with visual contexts (@cloudscape-design/design-tokens + theming-runtime for build-time/runtime theming), zero-runtime CSS Modules, slot-based layout composition (AppLayout with navigation/tools/content slots), collection-hooks for table filtering/sorting/pagination, and shipped test-utils (@cloudscape-design/test-utils-core) as a first-class testing pattern. Not a headless/behavior-only library.
- **Build tooling:** TypeScript compiled to ESM + CJS with per-component CSS Modules emitted; theming produced via @cloudscape-design/theming-runtime and the design-tokens package (exact bundler not fully verified — estimate).
- **Confidence:** medium — version, license, downloads, stars, deps and bundlephobia whole-barrel sizes are verified; single-component gzip size and exact component count are approximate

#### Workday Canvas Kit (React) 🏢

*Workday's enterprise design system for HR/finance apps: a broad (100+), tree-shakeable, TypeScript-first React library with a sophisticated models/behaviors + hooks architecture and design-token theming. Historically Emotion CSS-in-JS with an active migration to build-time (zero-runtime) styling. Best fit for large enterprise React apps wanting depth and a11y; main tradeoff is a steeper learning curve from its non-standard component/model API and Emotion runtime weight until you adopt the static-styling path.*

- **First released:** ~2019 (repo created May 2019)
- **Latest version:** 16.0.5
- **Maintenance:** Active — pushed 2026-08-07, v16 line, ~165 open issues; steadily maintained by Workday.
- **Weekly downloads:** ~12,260/week (npm API, week of 2026-08-02)
- **GitHub stars:** ~356 (Workday/canvas-kit, the monorepo covering all Canvas Kit modules)
- **License:** Apache-2.0
- **Component count:** 100+ across three maturity tiers (Main / Preview / Labs)
- **Styling approach:** CSS-in-JS via Emotion (createStyles wraps @emotion/css) driven by design tokens (@workday/canvas-tokens-web CSS variables). Offers a near-zero-runtime path: @workday/canvas-kit-styling + @workday/canvas-kit-styling-transform pre-compile style objects to static CSS at build time.
- **Headless?:** no — styled to the Workday Canvas brand, but heavily themeable via tokens; behavior/model layer is separable.
- **RSC / app-router:** Limited — Emotion runtime and hook-based models require Client Components; the newer build-time canvas-kit-styling reduces runtime but components still need client rendering.
- **Bundle (min):** ~591 KB minified for the full barrel import (scope: whole @workday/canvas-kit-react).
- **Bundle (gzip):** ~151 KB gzip whole barrel (bundlephobia). Tree-shakeable (hasSideEffects:false), so a single component (e.g. Button) costs a small fraction; realistic per-component cost is far lower plus shared Emotion/tokens runtime.
- **Tree-shakeable:** yes — hasSideEffects:false, ESM provided; import individual components or use per-component subpath entries.
- **Key dependencies:** @emotion/react, @emotion/styled (CSS-in-JS runtime), @workday/canvas-tokens-web & canvas-colors-web (design tokens), @tanstack/react-virtual (virtualization), @popperjs/core (positioning), chroma-js (color), screenfull. ~16-18 direct deps. Peer: react >=17.
- **Peer deps:** react >=17.0 (react-dom expected alongside)
- **Accessibility:** Strong — WAI-ARIA compliant, keyboard support, focus management; accessibility is a core Canvas principle with dedicated a11y utilities and behaviors.
- **TypeScript:** First-class — written in TS, full types shipped; strongly-typed models/hooks.
- **Notable features:** Enterprise HR/finance breadth, robust theming via tokens, virtualization, i18n/RTL support, a11y-first, tiered component maturity, build-time styling option.
- **Architectural patterns:** Compound components + a distinctive models/behaviors + hooks-first API (createComponent, createModelHook, createElemPropsHook) that separates state/behavior from presentation. Polymorphic `as`. Design-token system (canvas-tokens-web). CSS-in-JS runtime (Emotion) migrating toward zero-runtime static compilation (canvas-kit-styling-transform). Three-tier maturity model (Main/Preview/Labs).
- **Build tooling:** Monorepo (modules/react); ESM+CJS output; Emotion runtime plus optional Babel/compile-time styling transform for static CSS.
- **Confidence:** high — version, license, deps, downloads and GitHub stars verified via registry/npm API/gh; bundle numbers bundlephobia-verified (whole-barrel scope noted); component count is a documented approximation.

#### Twilio Paste 🏢

*Twilio's mature, MIT-licensed enterprise design system: 80+ accessible components built on a styled-system Box primitive with Emotion CSS-in-JS and a strong design-token/theming layer. Tree-shakeable per-component packages make it far lighter than the ~371 KB gzip barrel suggests (a Button is ~4.6 KB gzip). Best fit for accessible, brand-themeable React product UIs; main tradeoffs are Emotion runtime cost and the July 2026 retirement of the docs site (library itself continues on GitHub).*

- **First released:** ~2020 (repo twilio-labs/paste created 2019; core stabilized 2020)
- **Latest version:** 21.5.0
- **Maintenance:** Active but transitioning — code pushed 2026-08-01, MIT, ~55 open issues; library maintained on GitHub even as the dedicated docs website sunsets mid-2026.
- **Weekly downloads:** ~25,335/week (npm API, week of 2026-08-02, @twilio-paste/core)
- **GitHub stars:** ~477 (twilio-labs/paste)
- **License:** MIT
- **Component count:** 80+ accessible components (core aggregates ~90+ @twilio-paste/* packages)
- **Styling approach:** CSS-in-JS via Emotion (@emotion/styled) + styled-system style props, layered on a Box primitive and driven by design tokens (@twilio-paste/design-tokens). Theming/branding via ThemeProvider + CustomizationProvider.
- **Headless?:** no — styled to Twilio's brand out of the box, but strongly customizable via tokens, CustomizationProvider, and style props.
- **RSC / app-router:** Limited — Emotion runtime + context providers require Client Components; no dedicated RSC entrypoint.
- **Bundle (min):** ~1.5 MB minified for the full @twilio-paste/core barrel; a single component e.g. @twilio-paste/button is ~21 KB minified. Scope matters hugely here.
- **Bundle (gzip):** ~371 KB gzip for the whole core barrel, but ~4.6 KB gzip for a single Button (@twilio-paste/button). Tree-shakeable (hasSideEffects:false) — import per-component subpaths/packages rather than the barrel.
- **Tree-shakeable:** yes — hasSideEffects:false and ESM; per-component packages available so you pay only for what you import (plus shared Box/Emotion/tokens runtime).
- **Key dependencies:** Aggregates ~90+ @twilio-paste/* packages (box, button, modal, table, theme, etc.); underlying runtime is @emotion/styled + styled-system + @twilio-paste/design-tokens. Peer: @twilio-paste/icons ^13, react/react-dom 17|18|19.
- **Peer deps:** react ^17.0.2 || ^18 || ^19, react-dom (same), @types/react, @types/react-dom, @twilio-paste/icons ^13.0.0
- **Accessibility:** Strong — WAI-ARIA compliant, keyboard and focus management are a headline feature ('accessible' is core to Paste's mandate); many components built on accessible primitives (Reakit/Ariakit lineage).
- **TypeScript:** First-class — authored in TS, full types shipped.
- **Notable features:** 80+ components, style-props/Box primitive, robust theming + CustomizationProvider, dark mode themes, patterns & page templates, strong a11y. NOTE: the paste.twilio.design docs site is scheduled to retire July 31, 2026; the library remains open-source and maintained on GitHub with docs moving there.
- **Architectural patterns:** Primitive-layering around a Box primitive (styled-system style props) as the foundation for all components; compound components; polymorphic `as`; design-token system (@twilio-paste/design-tokens); theming via ThemeProvider + runtime overrides via CustomizationProvider (element data attributes). CSS-in-JS runtime (Emotion). Per-component package publishing.
- **Build tooling:** Monorepo of individually-versioned packages; ESM+CJS; Emotion runtime styling.
- **Confidence:** high — version, license, deps, downloads, stars and both whole-barrel and single-Button bundle sizes verified via registry/npm API/bundlephobia/gh; docs-retirement date confirmed from Twilio; component count is the stated 80+.

#### react-uswds (US Web Design System) 🏢

*A TypeScript React implementation of the US Web Design System 3.0 for federal/government sites, maintained by Truss. Uniquely among this batch it uses plain USWDS CSS/SCSS (no CSS-in-JS), giving a tiny ~53 KB gzip JS footprint but requiring you to import the (large) USWDS stylesheet separately. Best fit for Section-508/WCAG-compliant .gov products; main tradeoff is that you are locked into the USWDS government aesthetic and its SCSS token/theming workflow rather than a JS-driven theme system.*

- **First released:** ~2019-2020 (repo created Sept 2019)
- **Latest version:** 11.2.0
- **Maintenance:** Very active — pushed 2026-08-09, v11 line tracking USWDS 3.13, ~67 open issues; steadily maintained by Truss for the gov community.
- **Weekly downloads:** ~13,264/week (npm API, week of 2026-08-02)
- **GitHub stars:** ~228 (trussworks/react-uswds)
- **License:** Apache-2.0
- **Component count:** ~40 components implementing USWDS 3 patterns (Button, Alert, Accordion, Form controls, DatePicker, Modal, Table, Header/Footer, etc.)
- **Styling approach:** Plain USWDS CSS/SCSS — NO CSS-in-JS. You import compiled CSS (@trussworks/react-uswds/lib/index.css) or compile USWDS SCSS yourself (@use uswds-core) with USWDS design tokens/settings. Components render USWDS class-based markup.
- **Headless?:** no — the US Web Design System government look-and-feel is baked into the markup/classes; theming is via USWDS SCSS token overrides, not a JS theme prop.
- **RSC / app-router:** Better than CSS-in-JS libraries (styling is static CSS, no runtime style engine), but interactive components use hooks/state so they render as Client Components; no dedicated RSC entrypoint. Presentational components can work in Server Components.
- **Bundle (min):** ~194 KB minified (JS only, full barrel). Scope: JavaScript only — excludes the separately-imported USWDS CSS.
- **Bundle (gzip):** ~53 KB gzip for the JS barrel (bundlephobia). IMPORTANT caveat: this is JS only; the USWDS compiled CSS is imported separately and is substantial (hundreds of KB uncompressed). Package flagged hasSideEffects:true.
- **Tree-shakeable:** partial — bundlephobia reports hasSideEffects:true (not cleanly tree-shakeable); named ESM imports work but the JS footprint is modest to begin with. The real payload driver is the USWDS CSS, not JS.
- **Key dependencies:** Effectively zero runtime npm deps in the shipped bundle; relies on peers. focus-trap-react (modals) and internal class composition. Peer: uswds 3.13.0+ (provides the CSS/SCSS), react/react-dom 16-19, focus-trap-react 11+.
- **Peer deps:** react & react-dom 16 || 17 || 18 || 19, @types/react (matching), uswds ^3.13.0, focus-trap-react ^11.0.4
- **Accessibility:** Strong — USWDS is Section 508 / WCAG-oriented by mandate; components follow USWDS accessible patterns, with focus-trap for dialogs.
- **TypeScript:** First-class — authored in TypeScript, types shipped.
- **Notable features:** Federal/government compliance (USWDS 3.0, Section 508/WCAG), maintained by Truss, zero-runtime styling, broad React version support (16-19), minimal JS footprint.
- **Architectural patterns:** Thin presentational React components mapping 1:1 to USWDS 3 patterns; deliberate separation-of-concerns (UI/markup only, no app logic/state coupling); plain-CSS/SCSS design-token system supplied by USWDS (not JS tokens). Not compound-heavy, not hooks-model-based; a straightforward props-driven component set. Mirrors USWDS markup semantics rather than a bespoke abstraction.
- **Build tooling:** Built/tested with Vite + Storybook (v11 line); ships ESM/CJS + a prebuilt index.css.
- **Confidence:** high — version, license, deps, downloads, stars and JS bundle size verified via registry/npm API/bundlephobia/gh; the CSS-scope caveat and no-CSS-in-JS architecture confirmed from official docs; component count is a documented approximation.

#### Grafana UI 🏢

*Grafana Labs' internal-turned-public component library that powers Grafana dashboards and its plugin SDK, styled with Emotion and the GrafanaTheme2 token system. Best fit: building Grafana panels/plugins or observability tools that should match Grafana's look. Main tradeoff: enormous, opinionated dependency graph (Monaco, OpenLayers, Slate, CodeMirror) and React-18-only peers make it a poor choice for a generic, lightweight app design system.*

- **First released:** 2019 (first npm publish 2019-02-21)
- **Latest version:** 13.1.3 (Aug 2026)
- **Maintenance:** Active — developed continuously as part of Grafana core (daily commits, versioned in lockstep with Grafana releases; 7,800+ published versions).
- **Weekly downloads:** ~64,000 (64,402 for week of 2026-08-02, npm API)
- **GitHub stars:** No standalone repo — lives inside the grafana/grafana monorepo (~76,000 stars for Grafana overall). The component library itself is not separately starred.
- **License:** Apache-2.0
- **Component count:** ~100+ components (forms, overlays, tables/DataGrid, code editors, color pickers, layout, plus data-viz building blocks).
- **Styling approach:** CSS-in-JS via Emotion (@emotion/css + @emotion/react). Theming through the GrafanaTheme2 token object consumed with the useStyles2 / useTheme2 hooks. Runtime CSS-in-JS (not zero-runtime). Ships styles tied to the Grafana theme.
- **Headless?:** no — styled and tightly coupled to the Grafana design system/theme; intended to look like Grafana, not to be re-skinned freely.
- **RSC / app-router:** Effectively none for RSC — runtime Emotion CSS-in-JS, client-only editors/maps, and a design meant for the Grafana SPA. Works in client React apps, not as server components.
- **Bundle (min):** Very large; bundlephobia cannot build it (too many deps). Install footprint is heavy: ~60 runtime deps including monaco-editor, OpenLayers (ol), Slate, CodeMirror, react-select, @hello-pangea/dnd, uplot. Full barrel minified is multi-MB.
- **Bundle (gzip):** Not reliably measurable via bundlephobia (build fails on the dependency graph). Best estimate: the full barrel import is well into the hundreds of KB to ~1 MB+ gzip once heavy deps (Monaco, OpenLayers, CodeMirror, Slate) are pulled in; a single simple component (e.g. Button) is small but still drags in the Emotion runtime + theme. SCOPE: designed for tree-shaking inside the Grafana app, not for lean standalone use. Confidence low on exact figure.
- **Tree-shakeable:** Partial — ESM builds (Rollup, dual CJS/ESM + d.ts), but several very heavy shared deps blunt tree-shaking benefits for real-world imports.
- **Key dependencies:** @emotion/css, @emotion/react, @emotion/serialize; @grafana/data + @grafana/i18n + @grafana/schema; @floating-ui/react; @react-aria/{focus,dialog,overlays}; @rc-component/{tooltip,slider,drawer,cascader}; react-select, downshift, react-hook-form; monaco-editor + @monaco-editor/react, CodeMirror (@uiw/react-codemirror); Slate + slate-react; uplot (charts); ol (OpenLayers maps); @grafana/react-data-grid.
- **Peer deps:** react ^18.0.0, react-dom ^18.0.0 (no React 19 in the peer range as of 13.1.3).
- **Accessibility:** Reasonable — leans on @react-aria primitives (focus, dialog, overlays) and rc-component parts for a11y-sensitive widgets, though it is optimized for the Grafana product rather than as a general a11y-first kit.
- **TypeScript:** First-class; TS-authored, ships ./dist/types. Versioned alongside @grafana/data and @grafana/schema.
- **Notable features:** Observability/data-viz oriented: uplot-based time-series, DataGrid, Monaco + CodeMirror code editors, OpenLayers maps, Slate rich-text query editors, color pickers. Light/dark theming via GrafanaTheme2. Primary audience is Grafana plugin/panel developers.
- **Architectural patterns:** Hooks-first (useStyles2, useTheme2) with a design-token system (GrafanaTheme2). Runtime CSS-in-JS (Emotion). Heavy primitive-layering: composes react-aria + floating-ui + rc-component + downshift under styled Grafana components. Not compound-component/asChild-oriented.
- **Build tooling:** Rollup, producing CommonJS + ESM + type declarations; part of the Grafana Nx/monorepo build. Independently versioned package.
- **Confidence:** medium — version/downloads/deps/license verified; bundle-size figure is low confidence because bundlephobia can't build the package and the real cost depends heavily on which sub-features you import.

#### Braid Design System (SEEK) 🏢

*SEEK's mature, accessibility-first, strictly-themeable design system built on zero-runtime vanilla-extract atomic CSS. Best fit: teams wanting a highly-constrained, multi-brand, token-driven system where design guardrails and a11y are enforced by the API and static CSS extraction. Main tradeoff: the constraint model and SEEK-flavored theming/build (sku, vanilla-extract) make it opinionated and less of a drop-in for teams that want free-form styling.*

- **First released:** 2018 (first npm publish 2018-10-01; project predates that internally)
- **Latest version:** 34.6.1 (Aug 2026)
- **Maintenance:** Active — maintained by SEEK (notably Mark Dalgleish, co-creator of vanilla-extract/CSS Modules); frequent commits, very low open-issue count (~3), mature v34.x line.
- **Weekly downloads:** ~15,000 (14,887 for week of 2026-08-02, npm API) — mostly SEEK-internal + ecosystem consumers.
- **GitHub stars:** ~1,571 (seek-oss/braid-design-system)
- **License:** MIT
- **Component count:** ~120+ components spanning layout (Box, Stack, Columns, Tiles, Inline), typography/content, forms, and interactive/overlay components.
- **Styling approach:** Zero-runtime CSS-in-TS via vanilla-extract + @vanilla-extract/sprinkles (the 'atoms' function). Styles are statically extracted at build time into atomic classes — no runtime style injection. Strict: components largely disallow arbitrary inline styles, enforcing design-token constraints.
- **Headless?:** no — Braid ships a full visual style, but it is strongly themeable via explicit theming contracts (multiple SEEK brand themes + wireframe/docs themes). It's a constrained, opinionated styled system rather than behavior-only.
- **RSC / app-router:** Limited — vanilla-extract is build-time/SSR-friendly, but many Braid components are interactive client components; it's used primarily in SEEK's sku-based (client-hydrated) apps rather than an RSC-first setup.
- **Bundle (min):** Full barrel ~485 KB minified (bundlephobia, v34.6.1, 20 deps). Styling is zero-runtime (CSS extracted to .css at build), so runtime JS is components + a11y helpers rather than a style engine.
- **Bundle (gzip):** ~145 KB gzip for the whole-library barrel import (bundlephobia). SCOPE: this is the full component surface; because styling is extracted to static CSS, per-component JS is comparatively light and the library is partially tree-shakeable, so a real app importing a handful of components pulls far less than the barrel figure.
- **Tree-shakeable:** Partial — ESM (dist/index.mjs) with per-component imports; vanilla-extract CSS is emitted at build time. sideEffects flagged for provider/reset/*.css.
- **Key dependencies:** @vanilla-extract/css + sprinkles + dynamic + css-utils (styling engine); @capsizecss/core + @capsizecss/vanilla-extract (typography metrics/Capsize); react-focus-lock, react-remove-scroll (overlay UX); @floating-ui/react-dom (positioning); polished, clsx, assert (runtime invariant checks, stripped in prod), autosuggest-highlight, is-mobile.
- **Peer deps:** react ^18 || ^19, react-dom ^18 || ^19.
- **Accessibility:** Accessibility-first is an explicit core principle: strong focus management (react-focus-lock/remove-scroll), ARIA, keyboard support, and runtime precondition/invariant assertions to catch misuse in development.
- **TypeScript:** First-class; authored in TypeScript, ships declaration files. Type-safe token/prop APIs (e.g. responsive prop tuples) are central to the design.
- **Notable features:** Multi-brand theming (SEEK, JobStreet, JobsDB, APAC, wireframe) via strict typed contracts; Playroom live prototyping; Capsize-based typography for precise vertical metrics; accessibility-first; opinionated constraint-driven API that reduces custom CSS.
- **Architectural patterns:** Atomic design-token system (the 'atoms'/sprinkles function exposing token-constrained utility props) layered under a polymorphic Box primitive (component/as prop). Strict theming contracts (each theme must satisfy a typed token contract). Composition via layout primitives + components rather than asChild/compound parts. Runtime invariant assertions (assert, unassert-stripped). Ships with Playroom for live prototyping. Zero-runtime CSS-in-TS.
- **Build tooling:** Built with SEEK's 'sku' toolkit + vanilla-extract; historically migrated from 'treat' to vanilla-extract (documented). Emits ESM/CJS + static CSS + type declarations.
- **Confidence:** high — version, downloads, deps, license, styling model, and bundle figures all verified; only the exact per-component tree-shaken size is an estimate.

#### Once UI

*An open-source, 'AI-native', pre-styled design system aimed at indie makers shipping Next.js apps and landing pages fast, with an LLM codegen harness as its standout feature. Best fit: solo devs/small teams building Next.js sites who want polished components out of the box and AI-assisted scaffolding. Main tradeoff: young and small-scale (low downloads/stars, less-proven accessibility), hard-coupled to Next.js + Sass, and carries heavy deps like Recharts — not a neutral or enterprise-hardened choice.*

- **First released:** 2025 (core package first published 2025-06-05 on npm; templates/starters date to 2024)
- **Latest version:** 1.8.2 (Aug 2026)
- **Maintenance:** Active — small team / indie project with frequent releases (130+ versions, current 1.8.x), but a bus-factor and battle-testing well below the enterprise entries.
- **Weekly downloads:** ~6,300 (6,284 for week of 2026-08-02, npm API) — small/indie-scale adoption.
- **GitHub stars:** ~240 on the once-ui-system/core repo; the ecosystem is fragmented across repos — the nextjs-starter (~830) and Magic Portfolio template (several thousand) carry more, so org-wide interest is higher than the core repo alone suggests. No single authoritative star figure. Low confidence.
- **License:** MIT
- **Component count:** 100+ pre-styled components (buttons, inputs, tables, cards, layout primitives, and data-viz built on Recharts).
- **Styling approach:** SCSS Modules (*.module.scss) + CSS custom properties / design tokens, with prop-based layout via Flex/Grid primitives (padding/gap/align props) and data-attribute-driven theming. Requires Sass as a peer. Opinionated, pre-styled look.
- **Headless?:** no — pre-styled, opinionated design system (positions itself as 'Tailwind flexibility + Radix-style accessibility, pre-composed').
- **RSC / app-router:** Next.js App-Router oriented (requires next >=15.5); interactive components are client ("use client") while it slots into the app-router/SSR model. Effectively RSC-aware but Next-coupled rather than RSC-pure.
- **Bundle (min):** Not reliably measurable via bundlephobia (build times out on the dependency graph, incl. Recharts). Heaviest contributors: recharts (data-viz), prismjs, react-icons (tree-shakeable), date-fns, compressorjs.
- **Bundle (gzip):** Best estimate ~150-300 KB gzip for a broad/barrel import, dominated by Recharts when charts are used; a simple component (Button/Flex) is much lighter. SCOPE: partially tree-shakeable ESM, so real cost depends heavily on whether you import the chart components. Confidence low — bundlephobia could not build it.
- **Tree-shakeable:** Partial — ESM dist with named exports, but the SCSS-module styling plus heavy deps (Recharts) limit how lean a real import gets.
- **Key dependencies:** recharts ^3 (data viz), react-icons ^5, prismjs ^1.30 (code highlighting), date-fns ^4, compressorjs (client image compression), @floating-ui/react-dom ^2.1 (positioning), clsx.
- **Peer deps:** next >=15.5, react >=18, react-dom >=18, sass ^1.77.6, sharp ^0.33 || ^0.34 || ^0.35 (image handling). Notably Next.js is a hard peer — this is a Next-first library, not framework-neutral.
- **Accessibility:** Claims Radix-inspired accessibility, but far less battle-tested/audited than Base UI, Radix, or the enterprise systems here — treat a11y as 'reasonable but unproven at scale'.
- **TypeScript:** First-class; ships ./dist/index.d.ts.
- **Notable features:** AI-native agent/codegen harness (its headline differentiator); Next.js-first; 100+ pre-styled components; Recharts-based data viz; theming/dark mode; ready-made templates (Magic Portfolio, starters); marketed as 'write ~70% less than shadcn + Tailwind'.
- **Architectural patterns:** Design-token + prop-based system with layout primitives (Flex/Grid) as the composition backbone; SCSS-module styling; data-attribute theming. 'AI-native' angle: ships an agent/codegen harness (under ai/ — system prompts/context packs for LLMs) plus a CLI so tools like Claude/ChatGPT can scaffold Once UI code with minimal context. Not compound-component/asChild/render-prop oriented; leans on forwardRef + hooks + prop spreading.
- **Build tooling:** Ships compiled ESM + SCSS; requires consumer Sass + Next.js build. Companion CLI (once-ui-system/cli) for scaffolding.
- **Confidence:** medium — version, downloads, deps, license, peers, and styling model verified; bundle size and GitHub-star figures are low confidence (bundlephobia couldn't build it and star counts are split across repos).

#### Skeleton (React package)

*A mature Tailwind-based adaptive design system that now ships both Svelte and React components on a shared Zag.js behavior layer (React package at v5.0.0 as of 2026 — the brief's 'v3' was when React support first landed). Best fit for Tailwind teams wanting an accessible, themeable design system with zero-runtime styling. Tradeoff: you're committing to Tailwind v4 and the Skeleton token system, and React support is younger/less battle-tested than its Svelte lineage.*

- **First released:** 2022 (originally Svelte-only); React support added 2025 in Skeleton v3; skeleton-react npm created May 2024
- **Latest version:** 5.0.0 (both skeleton-react and skeleton core, published 2026-07-17). NOTE: the batch brief said 'v3' — React support first shipped in Skeleton v3 (2025); the framework is now at v4/v5 with the React package at 5.0.0.
- **Maintenance:** Very active — repo pushed 2026-08-10, rapid v3→v4→v5 cadence, ~6k stars, healthy downloads; well-funded OSS project (Skeleton Labs)
- **Weekly downloads:** @skeletonlabs/skeleton-react ~5.2k/week; @skeletonlabs/skeleton (Tailwind core) ~77k/week
- **GitHub stars:** ~6,039 (skeletonlabs/skeleton, monorepo covering Svelte + React)
- **License:** MIT
- **Component count:** ~30 interactive components mapped to Zag.js machines (accordion, avatar, carousel, combobox, date-picker, dialog, file-upload, listbox, menu, pagination, popover, progress, radio-group, rating-group, slider, steps, switch, tabs, tags-input, toast, toggle-group, tooltip, tree-view, etc.) plus the Tailwind design-system layer (utility presets, tokens, typography)
- **Styling approach:** Tailwind CSS v4 utility classes + a design-token theme system (CSS custom properties, swappable themes, presets). Zero-runtime — all styling is build-time CSS, no CSS-in-JS.
- **Headless?:** No (ships styled Tailwind components) but built ON headless Zag.js primitives — behavior/state is headless, presentation is Tailwind
- **RSC / app-router:** Partial — SSR-safe (Zag is SSR-friendly); interactive components are client components ('use client'), not RSC-first
- **Bundle (min):** npm unpacked size 263 KB (all dist + types). No reliable single min figure captured (bundlephobia/bundlejs failed on the scoped pkg).
- **Bundle (gzip):** Could not verify an exact barrel gzip (bundlephobia rate-limited, bundlejs failed on scoped pkg). ESTIMATE — a single component ≈ its Zag machine + shared @zag-js/react core ≈ ~12–25 KB gzip; importing many components scales roughly linearly. CRITICAL SCOPE NOTE: styling adds ZERO runtime JS — visuals come from Tailwind v4 classes, so the JS bundle is purely the Zag behavior layer.
- **Tree-shakeable:** Yes — per-component ESM imports; you pull only the Zag machines you use
- **Key dependencies:** ~31 @zag-js/* state-machine packages (@zag-js/react core + one per component), @internationalized/date (date-picker), @skeletonlabs/skeleton-common; Tailwind CSS v4 for styling (peer/runtime-free)
- **Peer deps:** react ^18.0.0 || ^19.0.0, react-dom ^18 || ^19 (Tailwind v4 required for the design system)
- **Accessibility:** Strong — Zag.js provides WAI-ARIA roles, full keyboard navigation, and focus management for every interactive component
- **TypeScript:** Yes — first-class TS, types shipped
- **Notable features:** Dual Svelte + React from one codebase, robust theming/design-token system, dark mode, Tailwind v4 container queries, adaptive design system; large community
- **Architectural patterns:** Primitive-layering (Zag.js finite-state machines for behavior + Tailwind utility classes for presentation); compound components exposing Zag 'parts'; design-token theme system via CSS variables; utility-class composition; single Zag foundation shared across Svelte and React to keep parity; zero-runtime styling.
- **Build tooling:** Vite-based monorepo, ESM; ships Svelte and React packages from a shared Zag foundation; Tailwind v4 preset
- **Confidence:** high on version/license/stars/downloads/deps (npm+GitHub verified); low on the exact gzip bundle number (could not measure the scoped package; figure is an estimate) and on precise component count

#### Fumadocs UI

*Not a general-purpose UI kit but a Radix-based documentation-site framework for Next.js (App Router / RSC), split into headless fumadocs-core + styled fumadocs-ui. It is the dominant modern docs framework by adoption (~1.14M weekly downloads, 12.8k stars) with excellent MDX, search, Shiki code, and Twoslash tooling. Tradeoff: it's specialized for docs sites and tightly coupled to Next.js 16 + React 19.2, so it's the wrong pick if you need standalone app components.*

- **First released:** 2023 (originally 'next-docs'; renamed Fumadocs)
- **Latest version:** 16.14.3 (published 2026-08-09; Fumadocs 16.x line)
- **Maintenance:** Extremely active — daily commits (pushed 2026-08-09), 12.8k stars, ~1.14M weekly downloads; the de-facto modern Next.js docs framework
- **Weekly downloads:** ~1.14 million/week (fumadocs-ui) — by far the highest-traffic library in this batch
- **GitHub stars:** ~12,842 (fuma-nama/fumadocs)
- **License:** MIT
- **Component count:** ~20–30 docs-oriented pieces: layouts (DocsLayout, HomeLayout, NotebookLayout) + MDX/UI components (Tabs, Accordion, Cards, Callout/Banner, Steps, Files/Folder tree, code blocks with Shiki, TOC, search dialog, Twoslash type hovers)
- **Styling approach:** Tailwind CSS via the @fumadocs/tailwind preset + CSS variables for theming; Radix unstyled primitives styled with Tailwind and class-variance-authority variants
- **Headless?:** No — ships fully styled, opinionated documentation layouts/components (the headless/logic split lives in fumadocs-core)
- **RSC / app-router:** Full — purpose-built for the Next.js App Router / React Server Components (peer-depends on Next 16 and React 19.2); also has adapters for Tanstack Start / React Router
- **Bundle (min):** npm unpacked 623 KB. No verified single min figure (bundlephobia rate-limited; bundlejs failed to build it). Deps are heavy (Shiki, motion, many Radix packages, lucide-react).
- **Bundle (gzip):** Could not verify precisely (tools rate-limited/failed). ESTIMATE — a typical docs page's client bundle is on the order of ~100–200 KB gzip because it composes many Radix primitives + motion (animations) + lucide icons; Shiki syntax highlighting is large but usually runs at build/server time. SCOPE: this is a whole docs-framework UI layer, not a tree-shaken single component, and it is code-split per route in Next.js.
- **Tree-shakeable:** Partial — you import whole layouts that pull many primitives; ESM + Next.js route code-splitting mitigate it, but it's not a lean per-component lib
- **Key dependencies:** Many @radix-ui/react-* primitives (dialog, popover, tabs, accordion, collapsible, scroll-area, navigation-menu, slot, direction, presence), shiki (code highlighting), motion (Framer Motion successor), lucide-react (icons), next-themes, class-variance-authority, react-remove-scroll, @fumadocs/tailwind, fumadocs-core
- **Peer deps:** next 16.x.x, react ^19.2.0, react-dom ^19.2.0, fumadocs-core (matched version); optional @types/mdx, takumi-js
- **Accessibility:** Good — built on Radix UI primitives (ARIA roles, keyboard, focus management) for interactive parts (dialog, tabs, navigation menu, accordion)
- **TypeScript:** Yes — first-class TS; notable Twoslash/TypeScript type visualization in code blocks
- **Notable features:** Complete docs framework: MDX processing, auto page-tree/nav generation, full-text/search dialog, OpenAPI rendering, Twoslash TS hovers, tabbed code groups, multiple layouts, i18n, dark mode via next-themes
- **Architectural patterns:** Framework-adapter architecture: headless content/logic in fumadocs-core + presentational fumadocs-ui on top. Radix primitive-layering with Slot/`asChild` polymorphism; compound components; slot-based layout composition (DocsLayout/HomeLayout/NotebookLayout accept nav/sidebar/toc slots); class-variance-authority variant system; MDX component mapping; next-themes theming.
- **Build tooling:** ESM, tuned for Next.js App Router; MDX pipeline (rehype/remark, Shiki, Twoslash); split into fumadocs-core (headless) + fumadocs-ui (presentation)
- **Confidence:** high on version/license/stars/downloads/deps/RSC posture (npm+GitHub verified); low on the exact bundle-size numbers (bundlephobia/bundlejs both failed; gzip figure is an estimate)

---

### Headless / behaviour & accessibility primitives (15)

#### Radix UI Primitives

*The de-facto headless accessible primitive layer for React and the substrate under shadcn/ui. Best fit when you want full styling control with battle-tested a11y behavior and are happy to bring your own CSS. Main tradeoffs: coverage is primitive-level (no comboboxes/date pickers historically), and the barrel import is misleadingly heavy — always import per-primitive.*

- **First released:** 2020 (repo created Jun 2020)
- **Latest version:** 1.6.7 (radix-ui barrel, Jul 2026). Individual primitives are versioned independently, e.g. @radix-ui/react-dialog 1.1.23, react-dropdown-menu 2.1.24
- **Maintenance:** Active. Maintained by WorkOS, which acquired Radix; revived after a 2023–2024 slowdown. Last push Aug 2026, 314 open issues.
- **Weekly downloads:** ≈ 12.05M/week for the `radix-ui` barrel package (npm API, Aug 2026). The individual @radix-ui/react-* primitives, pulled transitively by shadcn/ui, collectively rank among the most-downloaded UI packages on npm (tens of millions/week combined).
- **GitHub stars:** ≈ 19,150 (radix-ui/primitives)
- **License:** MIT
- **Component count:** ~30 primitives (Accordion, AlertDialog, AspectRatio, Avatar, Checkbox, Collapsible, ContextMenu, Dialog, DropdownMenu, Form, HoverCard, Label, Menubar, NavigationMenu, Popover, Progress, RadioGroup, ScrollArea, Select, Separator, Slider, Switch, Tabs, Toast, Toggle, ToggleGroup, Toolbar, Tooltip, plus utilities like Slot, Portal, VisuallyHidden, OneTimePasswordField).
- **Styling approach:** Unstyled / zero-runtime. Bring your own CSS (Tailwind, CSS Modules, CSS-in-JS, plain CSS); style off data-state / data-* attributes and CSS custom props. Ships essentially no CSS.
- **Headless?:** yes
- **RSC / app-router:** Client components — must be marked 'use client'. Fully compatible with Next.js app router (this is how shadcn/ui ships).
- **Bundle (min):** ≈ 249 KB minified for the full barrel; single Dialog ≈ 37.9 KB min, DropdownMenu ≈ 89 KB min. Full install (barrel + all ~55 sub-packages) unpacked is large but you only ship what you import.
- **Bundle (gzip):** SCOPE MATTERS. Full barrel import of `radix-ui` ≈ 71.7 KB gzip. Representative SINGLE component: Dialog ≈ 12.6 KB gzip, DropdownMenu ≈ 29.4 KB gzip. Because it is tree-shakeable ESM, real-world cost is per-primitive, not the barrel number. (bundlephobia, v1.6.7 / dialog 1.1.23)
- **Tree-shakeable:** Yes — ESM, sideEffects:false. Import per-primitive (or per sub-package) to avoid the barrel weight.
- **Key dependencies:** @floating-ui/react-dom (positioning, via react-popper), react-remove-scroll, aria-hidden, @radix-ui/react-slot (asChild). No CSS-in-JS runtime.
- **Peer deps:** react & react-dom ^16.8 || ^17 || ^18 || ^19 (incl. 19 RC); @types/react optional.
- **Accessibility:** WAI-ARIA compliant across all primitives: full keyboard nav, focus trapping/roving focus, typeahead, focus-guards, RTL/direction support. Very strong, though Adobe React Aria is generally regarded as the more exhaustively screen-reader-tested option.
- **TypeScript:** First-class; types shipped with every package.
- **Notable features:** The de-facto unstyled accessible primitive layer and the foundation under shadcn/ui; incremental adoption (use one primitive at a time); SSR-friendly; direction/RTL; theme/dark-mode agnostic. Single `radix-ui` package added to reduce node_modules duplication.
- **Architectural patterns:** Compound components (Dialog.Root/Trigger/Portal/Content); polymorphism via `asChild` + Slot (merges props onto your element); controlled/uncontrolled state; primitive-layering foundation — shadcn/ui, and historically Radix Themes, are styled layers on top. Zero-runtime; data-* state attributes drive styling.
- **Build tooling:** Monorepo; each primitive is its own published package; the `radix-ui` package re-exports them. Dual ESM/CJS.
- **Confidence:** high

#### Base UI

*The 2026 1.0 flagship of unstyled, accessible React primitives from the Radix/Floating UI/MUI creators — effectively the modern successor to Radix Primitives. Best fit: teams building their own design system or shadcn-style component layer who want rock-solid behavior/a11y and total styling freedom with a tiny, tree-shakeable footprint. Main tradeoff: it's behavior-only, so you write all the CSS yourself — no ready-made look — and it's young (1.x), though very actively maintained.*

- **First released:** Public alpha late 2024 (@base-ui-components/react first published 2024-12-17); 1.0 shipped in 2026 with the rename to @base-ui/react. Project development began ~2023.
- **Latest version:** 1.7.0 (Aug 2026)
- **Maintenance:** Very active — backed by a dedicated ~7-person team (Colm Tuite, Marija Najdova, Michał Dudak, Flavien Delangle, Jenna Smith, James Nelson, Aarón García) drawn from Radix, Floating UI and MUI, with a stated 1.x long-term-maintenance commitment.
- **Weekly downloads:** ~9.4M on the new @base-ui/react name + ~430K still on the legacy @base-ui-components/react ≈ ~9.8M/week combined (week of 2026-08-02, npm API). The very high figure reflects adoption as a foundational dependency (incl. by MUI's own stack), not just direct app installs.
- **GitHub stars:** ~10,585 (mui/base-ui)
- **License:** MIT
- **Component count:** 40+ components at v1.7 (35 at the 1.0 milestone) — dialogs, popovers, selects, menus, tabs, tooltips, toasts, form controls, plus date/time components.
- **Styling approach:** Unstyled — ships no CSS at all. Bring-your-own styling: Tailwind, CSS Modules, plain CSS, or any CSS-in-JS. State is exposed via data-attributes for styling hooks.
- **Headless?:** yes — behavior/accessibility-only primitives with zero visual opinion.
- **RSC / app-router:** Good client-component story for Next.js app-router — interactive parts are client ("use client") but compose cleanly across server/client boundaries; SSR-safe. (Being interactive primitives, they are inherently client-rendered.)
- **Bundle (min):** Full barrel ~450 KB minified (bundlephobia, v1.7.0, 5 deps) — but this is the whole component surface and misleading, since the package is fully tree-shakeable (ESM, sideEffects:false).
- **Bundle (gzip):** ~145 KB gzip for the whole-library barrel (bundlephobia) — NOT the number that matters. Because it's ESM with sideEffects:false, real usage is per-component: a single primitive (e.g. a Dialog or Popover, sharing Floating UI) is roughly ~5-20 KB gzip. Representative single-component cost is the meaningful figure; the barrel number should not be used.
- **Tree-shakeable:** yes — ESM, sideEffects:false, per-part imports. Best-in-class for shipping only what you use.
- **Key dependencies:** @floating-ui/react-dom + @floating-ui/utils (positioning), @base-ui/utils, @babel/runtime, use-sync-external-store. Deliberately tiny dependency footprint.
- **Peer deps:** react ^17 || ^18 || ^19, react-dom (same range), @types/react; optional date-fns ^4 + @date-fns/tz ^1.2 for the date/time components. Notably still supports React 17.
- **Accessibility:** A core selling point — built to WAI-ARIA authoring patterns and extensively tested across browsers, screen readers and assistive tech; the spiritual successor to Radix's a11y rigor.
- **TypeScript:** First-class; TS-authored with full type definitions (./index.d.ts).
- **Notable features:** From the creators of Radix/Floating UI/MUI; framework-agnostic styling; date/time primitives; React 17-19 support; 1.x LTS commitment; data-attribute-driven state styling; the `render` prop composition model.
- **Architectural patterns:** Compound components (Root/Trigger/Portal/Popup/Positioner parts) + hooks. Polymorphism/merging via a `render` prop (accepting a React element or a function) — Base UI's chosen alternative to Radix's `asChild`. Controlled/uncontrolled state, portals, data-attribute state hooks, primitive-layering over Floating UI. No styling engine — pure behavior.
- **Build tooling:** Modern ESM-first build (dual output + types), sideEffects:false for maximal tree-shaking.
- **Confidence:** high on version, downloads, deps, license, and architecture; medium only on the representative single-component gzip figure (estimated from the tree-shakeable barrel, since bundlephobia reports the whole-package number).

#### React Aria Components

*Adobe's accessibility-first headless library — the most rigorously AT-tested and internationalized primitives available, exposed as both hooks and components. Best fit for products with serious a11y/i18n requirements or global audiences. Main tradeoff: the highest bundle floor in this batch and a larger API surface, since real i18n/collection infrastructure comes along for the ride.*

- **First released:** react-aria hooks ~2020; react-aria-components reached v1.0 in Jan 2024.
- **Latest version:** 1.20.0 (2026)
- **Maintenance:** Very active, Adobe-funded (last push Aug 2026).
- **Weekly downloads:** ≈ 3.59M/week (react-aria-components, npm API Aug 2026). The underlying react-aria / react-stately hook packages have their own additional large download volumes.
- **GitHub stars:** ≈ 15,780 (adobe/react-spectrum monorepo — shared across react-aria, react-stately, and Spectrum).
- **License:** Apache-2.0 (note: not MIT, unlike the others in this batch).
- **Component count:** 50+ components with built-in behavior (incl. Table, ListBox, GridList, ComboBox, Calendar/DatePicker/DateRangePicker, Menu, Select, drag-and-drop, virtualized collections).
- **Styling approach:** Unstyled / headless. Style via className and data-* render-prop state (or className-as-function); ships optional starter CSS and a Tailwind plugin. Marks *.css as a side effect but ships no mandatory visual styles.
- **Headless?:** yes
- **RSC / app-router:** Client components (ships a client-only guard); compatible with Next.js app router when marked 'use client'.
- **Bundle (min):** ≈ 966 KB minified for the full barrel (v1.20). Per-component is a fraction via tree-shaking but starts from a higher floor than Radix/Headless UI due to i18n.
- **Bundle (gzip):** SCOPE MATTERS — the heaviest of this batch. Full barrel ≈ 271.5 KB gzip (966 KB min, v1.20, bundlephobia); a large share is internationalization/collections machinery pulled via react-stately + @internationalized/*. Tree-shakeable, but even a single component drags in i18n/state infra, so per-component cost is higher than peers — estimated ~30–60 KB gzip for a representative component (estimate).
- **Tree-shakeable:** Partial/yes — ESM available, but i18n and collection infrastructure raise the per-component floor.
- **Key dependencies:** react-aria (hooks), react-stately (state), @internationalized/date + @internationalized/string (i18n/calendar/number systems), @react-types/shared, client-only, @swc/helpers.
- **Peer deps:** react & react-dom ^16.8 || ^17 || ^18 || ^19 (incl. RC ranges).
- **Accessibility:** Best-in-class in the ecosystem. Tested against real assistive tech (VoiceOver, NVDA, JAWS, TalkBack), touch + desktop adaptive interactions, 30+ locales, full RTL, and internationalized dates/numbers/collation.
- **TypeScript:** First-class; types shipped.
- **Notable features:** Deepest a11y + i18n story (RTL, localized dates/numbers, calendars), adaptive touch/mouse/keyboard interactions, drag-and-drop, virtualization, and the react-aria hooks layer for fully custom rendering. Backbone of Adobe Spectrum.
- **Architectural patterns:** Two-layer design: low-level react-aria hooks + higher-level react-aria-components. Render props expose component state; named slots; declarative Collection API for list/table data; controlled/uncontrolled; polymorphism. Primitive-layering foundation (Adobe Spectrum, and third-party kits, build on it).
- **Build tooling:** Parcel-based Adobe monorepo; dual ESM/CJS.
- **Confidence:** high

#### Headless UI

*Tailwind Labs' small, polished set of unstyled accessible widgets purpose-built to pair with Tailwind. Best fit for Tailwind apps needing a handful of interactive components (menus, comboboxes, dialogs) without adopting a large primitive system. Main tradeoffs: narrow component coverage and noticeably slower maintenance than Radix, Base UI, Ark UI, and React Aria in 2026.*

- **First released:** 2020
- **Latest version:** 2.2.10 (2026)
- **Maintenance:** Slowing. Widely used and v2 is stable, but the repo's last push was ~April 2026 (roughly 4 months quiet as of Aug 2026) and Tailwind Labs' focus has shifted; only ~106 open issues. Not abandoned, but low velocity vs Radix/Base UI/Ark/React Aria.
- **Weekly downloads:** ≈ 7.11M/week (npm API, Aug 2026).
- **GitHub stars:** ≈ 28,700 (tailwindlabs/headlessui) — the highest star count in this batch.
- **License:** MIT
- **Component count:** ~12–15 (Menu, Listbox, Combobox, Dialog, Disclosure, Popover, RadioGroup, Switch, Tabs, Transition, plus v2 form parts: Checkbox, Fieldset, Select, Input, Button, Textarea). Much narrower scope than Radix/Base UI/Ark.
- **Styling approach:** Completely unstyled, designed to pair with Tailwind CSS. v2 exposes data-* state attributes (data-open, data-active, data-disabled…) for Tailwind variant styling. No bundled CSS.
- **Headless?:** yes
- **RSC / app-router:** Client components ('use client'); compatible with Next.js app router.
- **Bundle (min):** ≈ 209 KB minified for the full barrel; per-component considerably less via tree-shaking.
- **Bundle (gzip):** SCOPE MATTERS. Full barrel ≈ 63 KB gzip (209 KB min, v2.2.10, bundlephobia). Tree-shakeable — a single component (e.g. Menu or Dialog) is estimated ~15–25 KB gzip (estimate). One of the lighter headless options.
- **Tree-shakeable:** Yes — ESM (headlessui.esm.js) + CJS, sideEffects-friendly.
- **Key dependencies:** @react-aria/focus + @react-aria/interactions (Adobe focus/interaction primitives used internally), @floating-ui/react (anchoring/positioning), @tanstack/react-virtual (virtualized Combobox/Listbox), use-sync-external-store.
- **Peer deps:** react & react-dom ^18 || ^19 (dropped React 16/17 in v2).
- **Accessibility:** Solid WAI-ARIA support for its component set; leans on Adobe's @react-aria focus/interactions internally for focus management and pointer/keyboard behavior.
- **TypeScript:** First-class; types shipped.
- **Notable features:** Tightest Tailwind CSS pairing; v2 added a Floating-UI-based anchor/positioning API, built-in transitions (Transition merged into components), and data-attribute state styling. Deliberately small, focused component set.
- **Architectural patterns:** Compound components; render props (function-as-children exposing state); polymorphic `as` prop for element swapping; data-* state attributes (v2); hooks used internally; zero-runtime. No asChild — uses `as`.
- **Build tooling:** Dual ESM/CJS bundle (headlessui.esm.js).
- **Confidence:** high

#### Ark UI

*The Chakra team's headless library that drives every component from a shared Zag.js state-machine engine, giving identical behavior across React, Vue, Solid, and Svelte. Best fit for teams building a multi-framework design system or needing advanced components (color/date pickers, tours, file upload) that Radix/Headless UI lack. Main tradeoffs: a heavy full-barrel number (import per-component), a data-part/data-scope styling model that's unfamiliar at first, and smaller mindshare than Radix.*

- **First released:** 2022 (repo Oct 2022); reached 1.0 in 2024, now on v5.
- **Latest version:** 5.38.1 (2026)
- **Maintenance:** Very active — maintained by the Chakra UI team (Segun Adebayo, Christian Schröter et al.); last push Aug 2026, frequent releases.
- **Weekly downloads:** ≈ 0.94M/week (@ark-ui/react, npm API Aug 2026); the underlying @zag-js/* packages add substantial additional volume.
- **GitHub stars:** ≈ 5,333 (chakra-ui/ark); the Zag.js engine (chakra-ui/zag) adds ≈ 5,182.
- **License:** MIT
- **Component count:** 45+ components, including complex ones rare elsewhere: ColorPicker, DatePicker, SignaturePad, QRCode, Tour, FileUpload, TagsInput, PinInput, TreeView, Carousel, Splitter, FloatingPanel, ImageCropper.
- **Styling approach:** Unstyled / headless. Styling hangs off data-scope + data-part attributes (and data-* state), making it framework- and token-agnostic; pairs naturally with Panda CSS (the Park UI design system builds styled components on it). No bundled CSS.
- **Headless?:** yes
- **RSC / app-router:** Client components — 'use client' required (especially for the render-prop Context API); compatible with Next.js app router.
- **Bundle (min):** ≈ 1.02 MB minified for the full barrel; per-component is a small fraction (only its Zag state machine is bundled).
- **Bundle (gzip):** SCOPE MATTERS — the full barrel is the heaviest here because it references every Zag machine. Full @ark-ui/react ≈ 280 KB gzip (1.02 MB min, v5.38, bundlephobia). BUT it is extremely tree-shakeable: a single component pulls only its own @zag-js/<component> machine, estimated ~10–30 KB gzip (estimate). The barrel number is highly misleading for real usage.
- **Tree-shakeable:** Yes — strongly. Each component maps to its own Zag machine package, so you only bundle what you import.
- **Key dependencies:** @zag-js/* — one finite-state-machine package per component (menu, dialog, combobox, date-picker, color-picker, etc.), plus @zag-js/core, @zag-js/react (framework bindings), and @internationalized/date.
- **Peer deps:** react & react-dom >=18.
- **Accessibility:** WAI-ARIA behavior encoded in the shared Zag.js state machines: keyboard nav, focus management, typeahead; tested and reused across all four frameworks for parity.
- **TypeScript:** First-class; types shipped.
- **Notable features:** Cross-framework parity (React/Vue/Solid/Svelte from one logic core); powers Chakra UI v3 and Park UI; design-system-builder focus; unusually broad and advanced component catalog (color/date pickers, tour, signature pad, QR, file upload).
- **Architectural patterns:** Framework-agnostic finite-state-machine core (Zag.js) + thin React bindings; compound components; `asChild` for polymorphism; render-prop Context (Component.Context) for inline state access; controlled/uncontrolled; primitive-layering (Chakra UI v3 and Park UI are styled layers on top); data-part / data-scope attribute system for design tokens.
- **Build tooling:** Monorepo; dual ESM/CJS; component logic generated from shared Zag.js state machines and emitted to React/Vue/Solid/Svelte bindings for cross-framework parity.
- **Confidence:** high

#### React Aria (hooks)

*Adobe's lower-level headless hooks that supply accessibility and interaction behavior for custom components while imposing zero DOM structure or styling — the gold standard for a11y in the React ecosystem. Best fit when you are building your own design system and want world-class WAI-ARIA + i18n handling under the hood. Main tradeoff: you write all the markup and CSS yourself, and the barrel bundle looks huge unless you import per-hook.*

- **First released:** 2020 (React Aria v3 GA; the adobe/react-spectrum monorepo was created 2019)
- **Latest version:** 3.51.0
- **Maintenance:** Active — near-daily commits, last push Aug 2026; backed by Adobe engineering team
- **Weekly downloads:** ~8.1M for the react-aria meta-package (individual @react-aria/* scoped packages add substantially more)
- **GitHub stars:** ~15.8K (shared adobe/react-spectrum monorepo, which also houses React Spectrum + React Stately)
- **License:** Apache-2.0
- **Component count:** ~50+ behavior/a11y hooks (useButton, useSelect, useComboBox, useTable, useDatePicker, useOverlay, etc.). The higher-level react-aria-components layer adds ~50 render-agnostic components.
- **Styling approach:** Unstyled / zero styles. Hooks return plain DOM prop objects (event handlers, ARIA attributes) that you spread onto your own elements; you bring 100% of the CSS.
- **Headless?:** yes
- **RSC / app-router:** Client-only (hooks require 'use client' in Next.js app router). SSR fully supported via deterministic id generation / SSRProvider; renders fine as client components inside RSC trees.
- **Bundle (min):** Barrel import (whole react-aria) ~641 KB min — MISLEADING; a representative single hook via @react-aria/button is ~30 KB min including shared runtime
- **Bundle (gzip):** Barrel (all hooks) ~177 KB gzip — misleading because it is tree-shakeable; a representative single component (@react-aria/button, incl. shared React Aria/Stately runtime) is ~10.3 KB gzip. The higher-level react-aria-components barrel is ~265 KB gzip but tree-shakes per component.
- **Tree-shakeable:** yes — designed for per-hook imports; the react-aria barrel gzip figure is misleading, real apps import single hooks or individual @react-aria/* packages. ESM + CJS.
- **Key dependencies:** react-stately (state layer), @react-types/shared, @internationalized/date + @internationalized/number + @internationalized/string (i18n), clsx, aria-hidden, use-sync-external-store, @swc/helpers
- **Peer deps:** react & react-dom: ^16.8 || ^17 || ^18 || ^19
- **Accessibility:** Exceptional — the reference implementation many other libs benchmark against; screen-reader tested across macOS/iOS/Windows/Android, implements WAI-ARIA APG patterns
- **TypeScript:** First-class — written in TypeScript, full types shipped (one of the best-typed libraries in the ecosystem)
- **Notable features:** Best-in-class accessibility (implements the WAI-ARIA Authoring Practices), built-in internationalization for 30+ locales, RTL, internationalized date/number/string handling, unified touch/keyboard/pointer interaction handling, drag-and-drop, SSR
- **Architectural patterns:** Hooks-first with the prop-getter pattern (hooks return DOM props to spread). Strict behavior/state separation: React Aria = behavior + accessibility, React Stately = state management. The optional react-aria-components layer sits on top and adds compound components, render props, slots, and asChild-style polymorphism plus collection components.
- **Build tooling:** Adobe's Parcel-based monorepo tooling; ships dual ESM + CJS with per-package entry points
- **Confidence:** high

#### Zag.js

*A framework-agnostic finite-state-machine engine that models component behavior as explicit state machines, consumed in React via the thin @zag-js/react adapter. It powers Ark UI and Chakra UI v3 but is usable directly to build fully custom, unstyled components. Best fit when you want rigorously-modeled, portable behavior across frameworks; main tradeoff is the lower-level state-machine mental model and having to assemble/style everything yourself.*

- **First released:** Repo created 2021; first public releases 2022; reached v1.0 stable in late 2024
- **Latest version:** 1.43.0
- **Maintenance:** Active — Chakra team, last push Aug 2026; core engine of the Chakra ecosystem
- **Weekly downloads:** ~1.06M for the @zag-js/react adapter (each per-component machine package, e.g. @zag-js/combobox, has its own separate download count on top)
- **GitHub stars:** ~5.2K (chakra-ui/zag)
- **License:** MIT
- **Component count:** ~45 finite-state machines (menu, combobox, select, dialog, popover, tabs, accordion, slider, range-slider, toast, tooltip, date-picker, pin-input, rating-group, etc.)
- **Styling approach:** Unstyled — zero styles shipped. Each machine's connect() returns prop-getter objects (getRootProps, getTriggerProps, ...) that you spread onto your own DOM/elements; all styling is yours.
- **Headless?:** yes
- **RSC / app-router:** Client-only (uses useMachine / hooks, needs 'use client'). SSR-friendly with deterministic ids.
- **Bundle (min):** The @zag-js/react adapter is ~11 KB min; each machine adds its own size (a full component like combobox pulls the machine + core, roughly tens of KB min)
- **Bundle (gzip):** Adapter ~4.2 KB gzip; real cost depends on which machines you import — a representative component (e.g. combobox = @zag-js/combobox + @zag-js/react + core) is roughly ~15-30 KB gzip combined
- **Tree-shakeable:** yes — you install only the machine packages you actually use; the @zag-js/react adapter itself is tiny (~4.2 KB gzip). ESM + CJS.
- **Key dependencies:** @zag-js/core, @zag-js/store, @zag-js/types, @zag-js/utils. Per-component behavior lives in separate @zag-js/<machine> packages you install individually.
- **Peer deps:** react >=18, react-dom >=18
- **Accessibility:** Strong — each machine encodes the relevant WAI-ARIA pattern (focus management, keyboard nav, ARIA wiring) as part of the state machine
- **TypeScript:** First-class — authored in TypeScript, full types shipped
- **Notable features:** Framework-agnostic FSM engine with adapters for React, Vue, Solid, and Svelte; it is the behavior engine that powers Ark UI and Chakra UI v3; explicit, inspectable state-machine model; strong built-in accessibility
- **Architectural patterns:** Finite-state-machine engine as the core abstraction. Hooks-first (useMachine) plus a connect() prop-getter API. It is a pure behavior primitive layer intended to be wrapped/styled — Ark UI layers styled-agnostic components on top of it. Framework-adapter pattern decouples the machine from the renderer.
- **Build tooling:** tsup-based monorepo publishing many small per-machine packages; dual ESM + CJS
- **Confidence:** high

#### Ariakit (formerly Reakit)

*A lower-level, accessible primitive toolkit (the successor to Reakit) offering highly composable, unstyled components plus store hooks for building your own design system. Best fit when you want more ready-made component behavior than raw React Aria hooks but still full styling control, with a distinctive `render`-prop polymorphism model. Main tradeoff: still a 0.x package with a smaller maintainer team, so API stability and bus factor are weaker than Adobe/Chakra options.*

- **First released:** Originally released as Reakit ~2017-2018 (repo created 2017); rebranded to Ariakit in 2022 (@ariakit/react is the current package). NOTE: same project — Reakit → Ariakit rename, not two libraries.
- **Latest version:** 0.4.37
- **Maintenance:** Active but still pre-1.0 (0.4.x releases, API stabilizing toward v2); primarily maintained by creator Diego Haz plus sponsors — smaller bus factor than Adobe/Chakra
- **Weekly downloads:** ~1.27M (@ariakit/react)
- **GitHub stars:** ~8.6K (ariakit/ariakit)
- **License:** MIT
- **Component count:** ~35+ components (Combobox, Menu, Dialog, Select, Tab, Tooltip, Popover, Disclosure, Form, Checkbox, Radio, etc.) each paired with store hooks
- **Styling approach:** Unstyled by default — ships accessible behavior with essentially no default styles; you bring your own CSS/Tailwind. Components accept className/style; official docs examples are provided in both Tailwind and vanilla CSS.
- **Headless?:** yes
- **RSC / app-router:** Client components ('use client' required). SSR supported.
- **Bundle (min):** Whole @ariakit/react barrel ~194 KB min — tree-shakes per component
- **Bundle (gzip):** Whole @ariakit/react barrel ~61 KB gzip — MISLEADING; it is tree-shakeable, so a single primitive (e.g. Button, Combobox) is a small fraction of that after bundling
- **Tree-shakeable:** yes — ESM with per-component imports; the ~61 KB gzip barrel figure is misleading since a single primitive tree-shakes to a small fraction
- **Key dependencies:** @ariakit/react-core (the behavior/logic core); very lean runtime dependency footprint
- **Peer deps:** react & react-dom: ^17 || ^18 || ^19
- **Accessibility:** Excellent — WAI-ARIA-compliant primitives with robust focus and keyboard management
- **TypeScript:** First-class — written in TypeScript, full types shipped
- **Notable features:** Composable low-level primitives, store-based state (useComboboxStore, useMenuStore, ...) that can be shared across components, polymorphic composition, large searchable examples gallery, strong accessibility
- **Architectural patterns:** Lower-level primitive/toolkit model. Polymorphic composition via a `render` prop (merges Ariakit's props onto an arbitrary element/component — an alternative to Radix's asChild). Store-hook pattern (create a store with useXStore, pass it to components) for decoupled state sharing. Component + hook duality; primitives are meant to be layered into your own design system.
- **Build tooling:** Monorepo, dual ESM + CJS output (rollup/tsup-based)
- **Confidence:** high

#### Downshift

*A minimal, battle-tested headless library for building WAI-ARIA-compliant autocomplete, combobox, select, and dropdown components via render props or hooks, with zero styles. Best fit when you specifically need a rock-solid, well-understood combobox/select primitive and full control over rendering and state (via stateReducer). Main tradeoff: narrow scope — it only covers the selection/combobox domain, so it is not a general-purpose component toolkit.*

- **First released:** 2017 (created by Kent C. Dodds; now community/maintainer-led, primarily Silviu-Alexandru Avram)
- **Latest version:** 9.4.0
- **Maintenance:** Active but mature/low-cadence — stable, battle-tested, last commit ~mid 2026; little churn because the API is settled
- **Weekly downloads:** ~4.17M
- **GitHub stars:** ~12.3K (downshift-js/downshift)
- **License:** MIT
- **Component count:** Narrowly focused: 3 hooks (useSelect, useCombobox, useMultipleSelection) + 1 legacy render-prop <Downshift> component — it does one problem domain (autocomplete/combobox/select/dropdown) very well
- **Styling approach:** Unstyled — zero styles. You render every element; Downshift supplies prop getters (getInputProps, getItemProps, getMenuProps, ...) and manages ARIA + interaction state.
- **Headless?:** yes
- **RSC / app-router:** Client-only (hooks / render props need 'use client'). SSR works.
- **Bundle (min):** ~53.8 KB min (whole package)
- **Bundle (gzip):** ~15.2 KB gzip (whole package — the realistic single-import cost since it is one small focused package)
- **Tree-shakeable:** Partial — it is a single small package; ESM build is provided, but it is imported as a unit rather than tree-shaken piece-by-piece
- **Key dependencies:** @babel/runtime, compute-scroll-into-view (scroll active item into view), prop-types, react-is, tslib
- **Peer deps:** react >=16.12 (no react-dom peer)
- **Accessibility:** Strong — faithfully implements the WAI-ARIA combobox/listbox interaction and keyboard patterns
- **TypeScript:** Types shipped (bundled TypeScript definitions; strong TS support even though the library was historically authored largely in JS)
- **Notable features:** Battle-tested WAI-ARIA combobox/listbox patterns, prop-getter API, and a powerful stateReducer for complete control over state transitions; controlled/uncontrolled usage; the de-facto headless combobox before newer entrants
- **Architectural patterns:** Two-generation API: original render-props (<Downshift>{...}</Downshift>) plus the now-preferred hooks (useSelect / useCombobox / useMultipleSelection). Prop-getter pattern throughout. Controllability via the stateReducer / state-reducer pattern (intercept and override every internal state change) and controlled props.
- **Build tooling:** kcd-scripts (Rollup-based); ships ESM, CJS, and UMD builds
- **Confidence:** high

#### TanStack Table (headless family: Table / Virtual / Form)

*The reference headless-UI library for the hardest data surfaces: tables/datagrids, virtualization and forms. You get a fully typed state engine and own every pixel of markup and styling. Best fit when you need a bespoke, design-system-native datagrid; main tradeoff is that you build (and must accessibility-test) all the DOM yourself.*

- **First released:** 2016 as react-table (Tanner Linsley); rebranded TanStack Table v8 in 2022; v9 line in 2026
- **Latest version:** react-table 9.1.2; react-virtual 3.14.9 (as of Aug 2026)
- **Maintenance:** Very active — repo pushed 2026-08-09; core of the large, well-funded TanStack ecosystem.
- **Weekly downloads:** ~17.9M/week for @tanstack/react-table; ~21M/week for @tanstack/react-virtual (npm API, week of 2026-08-02). Note: older npmtrends snapshots cited ~7-8M; figure is CI-inflated but genuinely one of the most-downloaded React packages.
- **GitHub stars:** ~28.3k (TanStack/table monorepo; TanStack Virtual is a separate ~5k-star repo)
- **License:** MIT
- **Component count:** N/A — headless engines/hooks, not visual components. The 'family' spans Table, Virtual, Form (+ sibling libs Query, Router, Ranger, Pacer).
- **Styling approach:** None / bring-your-own. Ships zero CSS — you render all markup and supply styling however you like.
- **Headless?:** yes (behavior-only; the canonical headless library)
- **RSC / app-router:** Client-side (stateful hooks) — needs 'use client' in the Next.js app router; the pure data pipeline can also run server-side/SSR for pre-computed rows.
- **Bundle (min):** react-table v9 ~121 KB min (whole engine incl. bundled @tanstack/table-core); react-virtual ~24 KB min
- **Bundle (gzip):** react-table v9 ~31.7 KB gzip — SCOPE: the whole table engine, which is a single package (feature logic tree-shakes only partially within it). table-core alone ~28 KB gzip. react-virtual ~7.3 KB gzip. v8 (still very widely used, 8.21.x) was smaller (~13-15 KB gzip range).
- **Tree-shakeable:** Partial — pure ESM with per-feature imports, but the table engine is one cohesive package so most of it loads together; virtualization is a separate opt-in package.
- **Key dependencies:** react-table: @tanstack/table-core + @tanstack/react-store (new store-based reactivity introduced in v9). react-virtual: @tanstack/virtual-core. No UI or styling dependencies.
- **Peer deps:** react >=18 (react-table v9); react-virtual accepts react 16.8 / 17 / 18 / 19 + react-dom
- **Accessibility:** N/A by default — since you render the DOM, ARIA roles, keyboard nav and focus are your responsibility; docs provide guidance but ship no a11y layer.
- **TypeScript:** First-class — authored in TypeScript with heavy generics; type inference over column/row shapes is a headline feature.
- **Notable features:** Sorting, filtering, global/column filtering, grouping, aggregation, pagination, row selection/expansion, column ordering/pinning/resizing/visibility; pairs with TanStack Virtual for 100k+ row datagrids; DevTools; broad framework adapter matrix.
- **Architectural patterns:** Headless-first, hooks-driven (useReactTable / useVirtualizer). Framework-agnostic TS core + thin adapters (React, Vue, Solid, Svelte, Angular, Lit, Qwik, Preact). Feature/plugin composition (enable sorting/filtering/grouping/pinning as options). You own 100% of markup & styles. v9 moved internal reactivity to the @tanstack/store model.
- **Build tooling:** Vite/Rollup builds, pnpm monorepo, dual ESM/CJS output, Vitest + Playwright testing.
- **Confidence:** high

#### Reka UI (formerly Radix Vue)

*The Vue port of Radix primitives (renamed from Radix Vue in late 2024): unstyled, accessible, tree-shakeable headless components that are the foundation for shadcn-vue and Nuxt UI. Best fit: Vue 3 design systems that want Radix-grade a11y and the `asChild`/`as` composition model. Main tradeoff: you supply all styling, and the ~171KB gzip barrel number only applies if you import everything (real usage is far smaller). Note the rename: install `reka-ui`, not the deprecated `radix-vue`.*

- **First released:** 2023 (as Radix Vue); renamed to Reka UI in late 2024.
- **Latest version:** 2.10.1
- **Maintenance:** Very active — repo last pushed 2026-08-10; maintained by the unovue org.
- **Weekly downloads:** ~1.6M/week (1,601,782 for the week ending 2026-08-08) — very high, driven by being the base for shadcn-vue and Nuxt UI.
- **GitHub stars:** ~6.7k (unovue/reka-ui, 6,711 as of 2026-08).
- **License:** MIT
- **Component count:** 40+ primitive components (55+ counting sub-components).
- **Styling approach:** Unstyled / headless — ships NO styles. Bring your own via Tailwind, CSS, or any approach. Exposes data-reka-* state attributes and a --reka- CSS-variable prefix for hooking styles.
- **Headless?:** yes — fully headless accessible primitives (Vue port of Radix UI primitives).
- **RSC / app-router:** N/A for React RSC (it is Vue). SSR is supported, including a dedicated Nuxt module / Nuxt config support.
- **Bundle (min):** ~766.9KB min for the full barrel (v2.10.1); per-primitive is far smaller due to tree-shaking.
- **Bundle (gzip):** Whole-barrel import ≈171KB gzip (766.9KB min) at v2.10.1 per Bundlephobia — MISLEADING as a per-use figure: the package is tree-shakeable ESM (sideEffects:false), so a real app importing only the primitives it uses (e.g. a single Dialog + Popover) ships a small fraction of that. Per-primitive gzip is roughly single-digit to low-double-digit KB (not separately measured on Bundlephobia).
- **Tree-shakeable:** Yes — ESM, sideEffects:false; import only the primitives you use.
- **Key dependencies:** @floating-ui/dom + @floating-ui/vue (positioning), @vueuse/core + @vueuse/shared, @internationalized/date + @internationalized/number (date/calendar), @tanstack/vue-virtual (virtualization), aria-hidden, defu, ohash.
- **Peer deps:** vue >= 3.4.0
- **Accessibility:** Strong — WAI-ARIA compliant, keyboard navigation, focus management, screen-reader support out of the box (Radix parity).
- **TypeScript:** Yes — first-class TypeScript, full types shipped.
- **Notable features:** Serves as the base for shadcn-vue and underpins Nuxt UI v3; SSR/Nuxt-ready; date & calendar primitives via @internationalized; list virtualization via TanStack; RTL support.
- **Architectural patterns:** Headless primitives faithfully ported from Radix. Polymorphic rendering via a `Primitive` component with an `as` prop plus the Radix-style `asChild` pattern (merge behavior onto a child element). Compound components with provide/inject context; composables (hooks) for logic. Design-token-agnostic (unstyled) with data-attribute state hooks.
- **Build tooling:** Built/shipped as ESM (module type), unbuild/Vite-based build; hosted on npm as reka-ui.
- **Confidence:** high — version, downloads, deps, peer, stars and barrel bundle size all verified via npm registry, Bundlephobia and GitHub; only the single-component gzip is an estimate.

#### Kobalte

*SolidJS's flagship headless primitive library, Radix/React-Aria-inspired and WAI-ARIA APG compliant, serving as the base for Solid design systems and shadcn-solid. Best fit: teams building an accessible SolidJS design system who want a mature primitive set with Tailwind/vanilla-extract styling hooks. Main tradeoff: still 0.x (API can shift) and, like all barrel numbers, the ~68KB gzip full import overstates real per-component cost thanks to tree-shaking.*

- **First released:** Late 2022 / 2023.
- **Latest version:** 0.13.13 (still pre-1.0 / long-lived 0.x).
- **Maintenance:** Active — repo last pushed 2026-08-10 — though still 0.x after years (effectively a long-lived beta API).
- **Weekly downloads:** ~345k/week (344,543 for the week ending 2026-08-08).
- **GitHub stars:** ~1.8k (kobaltedev/kobalte, 1,822 as of 2026-08).
- **License:** MIT
- **Component count:** ~40 components/primitives.
- **Styling approach:** Unstyled / headless — logic only, you bring the CSS. Style via data-* state attributes; official TailwindCSS plugin adds ui-expanded:* / ui-selected:* style modifiers, and a vanilla-extract plugin is provided for zero-runtime styling.
- **Headless?:** yes — headless, unstyled accessible primitives for SolidJS.
- **RSC / app-router:** N/A (SolidJS, not React). SSR is supported (dedicated SSR docs).
- **Bundle (min):** ~256.7KB min for the full barrel (v0.13.13); per-primitive far smaller with tree-shaking.
- **Bundle (gzip):** Whole-barrel import ≈67.6KB gzip (256.7KB min) at v0.13.13 per Bundlephobia — this is the FULL barrel; it is tree-shakeable ESM (sideEffects:false), so importing a single primitive (e.g. a Dialog or Select) ships only a small fraction of that. Per-component gzip is roughly a few KB (not individually measured).
- **Tree-shakeable:** Yes — ESM, sideEffects:false.
- **Key dependencies:** @floating-ui/dom (positioning), @kobalte/utils, several @solid-primitives/* (props, resize-observer, etc.), solid-presence, solid-prevent-scroll, @internationalized/number (i18n/number formatting).
- **Peer deps:** solid-js ^1.9.8
- **Accessibility:** Strong — WAI-ARIA APG compliant out of the box (aria wiring, keyboard, focus management).
- **TypeScript:** Yes — first-class TypeScript, types shipped.
- **Notable features:** Base layer for Solid design systems / shadcn-solid; official Tailwind and vanilla-extract styling plugins; i18n via @internationalized; broad primitive set (Select, Combobox, Dialog, Popover, DatePicker-style, etc.).
- **Architectural patterns:** Headless primitives inspired by Radix UI and React Aria (Adobe). Compound components with SolidJS createContext; polymorphic `as` prop; logic exposed as Solid primitives/hooks. WAI-ARIA APG compliant; i18n-aware. Foundation for Solid design systems (e.g. shadcn-solid / SolidUI).
- **Build tooling:** Shipped as ESM (module type index.js); Rollup/tsup-style build, published to npm under the @kobalte scope.
- **Confidence:** high — version, downloads, deps, peer, stars and barrel bundle size verified via npm/Bundlephobia/GitHub; single-component gzip is an estimate.

#### Corvu

*A newer, lean set of unstyled accessible SolidJS primitives (dialog, drawer, popover, resizable, OTP, calendar) distributed as independently installable @corvu/* packages with a customization-first API. Best fit: SolidJS apps that want a small footprint and a highly customizable Vaul-style drawer or resizable panels without adopting a whole system. Main tradeoff: smaller scope (~9 primitives), 0.x versions, and a solo/small-team cadence versus the broader Kobalte.*

- **First released:** November 2023.
- **Latest version:** corvu 0.7.2 (meta); individual @corvu/* primitives are ~0.2.x.
- **Maintenance:** Active but slower-cadence / small team — repo last pushed 2026-07-31; primitives still 0.x.
- **Weekly downloads:** The `corvu` meta-package is low (~2.1k/week), but most usage is via individual primitives: @corvu/dialog ~33k/week, @corvu/drawer ~32.5k/week, @corvu/resizable ~12.6k/week (week ending 2026-08-08) — so real adoption is materially higher than the meta figure suggests.
- **GitHub stars:** ~717 (corvudev/corvu as of 2026-08) — small but well-regarded.
- **License:** MIT
- **Component count:** ~9-10 primitives: Accordion, Calendar, Dialog, Disclosure, Drawer, OTP Field, Popover, Tooltip, Resizable.
- **Styling approach:** Unstyled / headless — no styles shipped; bring your own via Tailwind, CSS-in-JS or plain CSS. Style off data-* state attributes; official TailwindCSS and UnoCSS plugins add state-based style variants.
- **Headless?:** yes — unstyled, accessible, highly customizable SolidJS primitives.
- **RSC / app-router:** N/A (SolidJS, not React). SSR is supported.
- **Bundle (min):** Per-primitive: @corvu/dialog ~22.3KB min; @corvu/drawer ~36.7KB min. (No meaningful single 'whole-library' min size because it is split into per-primitive packages.)
- **Bundle (gzip):** The `corvu` meta-package does not build on Bundlephobia (its '.' subpath isn't in exports), so measure per-primitive: @corvu/dialog ≈6.0KB gzip (22.3KB min), @corvu/drawer ≈8.4KB gzip (36.7KB min). Primitives are small and independently installable, so you pay only for what you use. Confidence high on these per-primitive numbers.
- **Tree-shakeable:** Yes — inherently, via independent per-primitive packages plus ESM.
- **Key dependencies:** Small focused SolidJS deps: solid-dismissible, solid-focus-trap, solid-presence, solid-prevent-scroll, @corvu/utils, plus a few @solid-primitives/* (memo, scheduled, utils). Positioning deps only where relevant (popover/tooltip).
- **Peer deps:** solid-js ^1.8
- **Accessibility:** Strong — adheres to WAI-ARIA guidelines with aria wiring, focus management and keyboard interactions handled for you.
- **TypeScript:** Yes — first-class TypeScript, types shipped.
- **Notable features:** Vaul-style Drawer with rich customization, Resizable panels, OTP Field, Calendar; TailwindCSS and UnoCSS styling plugins; per-primitive packages for minimal footprint; used within the Solid/shadcn-solid ecosystem.
- **Architectural patterns:** Headless primitives with a granular per-primitive package model (install just @corvu/drawer, etc.). Compound components; context accessed via child/render-callback (children-as-function) plus createXxxContext hooks; polymorphic `as`. Strong emphasis on deep customization (e.g. drawer drag physics, resizable panels).
- **Build tooling:** Published as ESM per-primitive packages under @corvu/* (with a `corvu` umbrella meta-package); tsup/Rollup-style build.
- **Confidence:** high — stars, license, deps, peer, per-primitive bundle sizes and per-package downloads verified via npm/Bundlephobia/GitHub; the meta-package barrel size is intentionally not applicable.

#### Melt UI

*Svelte's leading headless/behavior-only primitive library, distinctive for its 'builder' architecture — factory functions returning stores + `use:melt` actions instead of components, giving total markup/styling control with accessibility handled for you. Best fit: Svelte teams building a bespoke design system who want zero opinions on styling. Main tradeoff: the store-based builder API is being superseded by the runes-based `melt` rewrite, so @melt-ui/svelte is now effectively in maintenance and the ecosystem's component-style consumers have largely moved to Bits UI.*

- **First released:** 2023 (npm package created 2023-05-29)
- **Latest version:** 0.86.6 (published 2025-03-28). NOTE: active development has moved to a new, separate package named `melt` (v0.44.x, Svelte 5 runes/attachment-based); @melt-ui/svelte is the stable/legacy line.
- **Maintenance:** Slowing on this package. @melt-ui/svelte last published 2025-03-28 and repo last pushed ~2025-09-30 (~11 months stale as of Aug 2026); energy has shifted to the ground-up Svelte-5 `melt` rewrite (which lacks full feature parity). Still widely depended-upon.
- **Weekly downloads:** ~194,000/week (Aug 2026)
- **GitHub stars:** ~4,180 (melt-ui/melt-ui)
- **License:** MIT
- **Component count:** ~30 builders (dialog, select, combobox, popover, menu, tabs, accordion, slider, calendar/date-picker, toast, pagination, tree, etc.)
- **Styling approach:** Unstyled / zero styles. Ships no CSS at all — you provide 100% of styling. Behavior-only.
- **Headless?:** yes
- **RSC / app-router:** N/A — Svelte, not React. SvelteKit SSR compatible.
- **Bundle (min):** Whole-library barrel: ~231 KB minified (bundlephobia, v0.86.6). This is misleading — the barrel pulls in every builder + floating-ui + focus-trap.
- **Bundle (gzip):** Whole-library barrel ~68 KB gzip (bundlephobia). SCOPE CAVEAT: Melt is fully tree-shakeable — you import individual builders (e.g. createSwitch, createDialog), so realistic per-primitive cost is far smaller (roughly ~2–10 KB gzip for a single builder, more for ones dragging in @floating-ui/@internationalized). The 68 KB figure = entire builder set and is not representative of real usage.
- **Tree-shakeable:** yes — ESM, per-builder imports, sideEffects-friendly.
- **Key dependencies:** @floating-ui/dom, @floating-ui/core (positioning), focus-trap, @internationalized/date (calendar/date builders), dequal, nanoid. 6 runtime deps.
- **Peer deps:** svelte ^3 || ^4 || ^5 (works across Svelte 3/4/5 via stores).
- **Accessibility:** Strong: WAI-ARIA patterns, full keyboard navigation, focus management/focus-trap, typeahead, RTL awareness built into builders — the core selling point.
- **TypeScript:** First-class. Written in TypeScript, ships full type definitions; strong generics on builder options/returns.
- **Notable features:** Headless behavior builders, SSR-safe, RTL, i18n dates via @internationalized/date, framework-idiomatic Svelte stores/actions. Was the de-facto headless primitive layer for Svelte and the original engine under early Bits UI / shadcn-svelte.
- **Architectural patterns:** Builder pattern (its defining trait): factory functions (createDialog, createSelect, …) return Svelte stores + `use:melt` actions rather than components. Behavior is 'uncoupled' — you spread returned attribute stores onto any element/component you own. Hooks-analogous but store-based. No compound-component wrappers, no polymorphic `as` (you own the markup entirely). Successor `melt` package moves to Svelte 5 runes + an attachment API. Accessibility (ARIA/keyboard/focus) is baked into the builders.
- **Build tooling:** SvelteKit package build (svelte-package), ESM output, TS types generated.
- **Confidence:** high on metadata/stars/downloads/license; medium on per-component bundle size (only whole-barrel is measurable on bundlephobia; single-builder figures are estimates).

#### Bits UI

*Bits UI is Svelte's Radix-equivalent: component-style, fully headless accessible primitives exposed as compound components (Dialog.Root/Trigger/Content…) with `child`-snippet render delegation and runes-based bindable state. It is the primitive layer under shadcn-svelte, which drives its ~940K weekly downloads. Best fit: Svelte 5 teams who want ready-made accessible component APIs without styling opinions. Main tradeoffs: requires Svelte 5, and its bundle footprint isn't measurable on standard tooling because it ships compile-time Svelte source (fully tree-shakeable, but no clean gzip number). Note the v2 rewrite made it standalone — it no longer depends on Melt UI at runtime.*

- **First released:** 2023 (npm package created 2023-08-17)
- **Latest version:** 2.18.1 (published 2026-05-03); mature v2 line.
- **Maintenance:** Active — repo last pushed 2026-07-05, regular v2.x releases; central to the Svelte ecosystem via shadcn-svelte.
- **Weekly downloads:** ~942,000/week (Aug 2026) — driven heavily by being shadcn-svelte's primitive layer.
- **GitHub stars:** ~3,470 (huntabyte/bits-ui)
- **License:** MIT
- **Component count:** ~45 primitives (Accordion, AlertDialog, Calendar, Combobox, Command, DateField/DatePicker/RangePicker, Dialog, DropdownMenu, Menubar, NavigationMenu, Popover, Select, Slider, Switch, Tabs, Toggle, Tooltip, etc.)
- **Styling approach:** Unstyled / headless. Ships no visual styles; renders semantic DOM with data-* attributes and ARIA that you style yourself (Tailwind in shadcn-svelte, or anything).
- **Headless?:** yes
- **RSC / app-router:** N/A — Svelte. SvelteKit SSR compatible.
- **Bundle (min):** Not measurable on bundlephobia (it ships .svelte source that the consumer's compiler builds — bundlephobia returns a BuildError). No reliable minified barrel figure.
- **Bundle (gzip):** NOT AVAILABLE via bundlephobia/bundlejs (Svelte source packages fail their build step). SCOPE/ESTIMATE: distributed as compiled-by-consumer components and fully tree-shakeable per-primitive; a single primitive (e.g. Dialog or Switch) typically lands in the low-single-digit-to-~15 KB gzip range after the app's compile, with shared cost from @floating-ui for positioned primitives. Treat any single number as an estimate — confidence low.
- **Tree-shakeable:** yes — per-component subpath/named imports; you pay only for primitives you use.
- **Key dependencies:** runed (Svelte 5 utilities), svelte-toolbelt, @floating-ui/dom + @floating-ui/core (positioning), tabbable (focus), esm-env. NOTE: v2 no longer lists @melt-ui/svelte as a dependency — see architecture.
- **Peer deps:** svelte ^5.33 (Svelte 5 runes required), @internationalized/date ^3.8 (for date primitives).
- **Accessibility:** Strong: WAI-ARIA compliant, keyboard interaction, focus management (tabbable/focus-trap behaviors), typeahead, portal/dismissable-layer handling.
- **TypeScript:** First-class. Authored in TS/Svelte with full types; strong typing on props and bindable state.
- **Notable features:** Radix-for-Svelte DX, Svelte 5 runes, portals, dismissable layers, controlled/uncontrolled bindable state, data-attribute-driven styling hooks, powers shadcn-svelte. Very high download count relative to stars because of that downstream usage.
- **Architectural patterns:** Component-style headless primitives using compound components with dot-notation parts (e.g. Dialog.Root / Dialog.Trigger / Dialog.Portal / Dialog.Content / Dialog.Close). Radix-UI-like ergonomics for Svelte. Supports render delegation via a `child` snippet (Svelte's analogue to Radix `asChild`) so you can merge behavior onto your own element. Bindable state via Svelte 5 `$bindable` runes (controlled/uncontrolled). Historically (v0.x) it was a thin component wrapper built ON TOP OF Melt UI's builders; v2 was rewritten on Svelte 5 runes and dropped the @melt-ui/svelte runtime dependency, becoming a standalone primitive layer. It is the primitive/behavior layer beneath shadcn-svelte.
- **Build tooling:** svelte-package build; ships Svelte source + types, compiled by the consuming app (Vite/SvelteKit).
- **Confidence:** high on metadata/downloads/deps/license; low on bundle-size numbers (Svelte source packages can't be measured on bundlephobia/bundlejs — figures are estimates).

---

### Copy-paste / registry kits ("own your code") (4)

#### shadcn/ui

*Not a dependency but a CLI + registry that copies styled Tailwind component SOURCE into your repo, built on headless primitives (Base UI is the new default; Radix still supported). You own and can freely edit every component, there's no version lock-in, and the runtime footprint is only what you copy. Tradeoffs: no automatic upgrades, you maintain the code, and it presupposes a Tailwind stack. Best fit: Next.js + Tailwind teams that want full control and minimal shipped JS.*

- **First released:** 2023
- **Latest version:** shadcn CLI 4.16.2 (registry 'latest', Aug 2026). There is no versioned component runtime — you own the copied code.
- **Maintenance:** Very active — Vercel-affiliated (shadcn joined Vercel), repo pushed within the last few days (Aug 2026)
- **Weekly downloads:** ~7.75M (npm API for the `shadcn` CLI, week ending 2026-08-08). SCOPE CAVEAT: this counts CLI installs/scaffolding invocations, NOT runtime imports — it is not comparable apples-to-apples with the styled libraries' import downloads, but signals enormous adoption.
- **GitHub stars:** ~120,900 (GitHub API, shadcn-ui/ui) — the most-starred project in the batch and one of the most-starred React UI projects overall
- **License:** MIT
- **Component count:** ~50+ components plus blocks/charts/templates, all copied on demand via the CLI/registry
- **Styling approach:** Tailwind CSS utility classes + CSS variables for theming; class-variance-authority (cva) for variants; tailwind-merge + clsx via the `cn()` helper. No CSS-in-JS; styles are build-time (Tailwind purge).
- **Headless?:** N/A / partial — shadcn itself ships STYLED Tailwind components, but they are built ON headless primitives: Base UI is the DEFAULT primitive as of July 2026 (Radix UI remains fully supported, consolidated into a single `radix-ui` package since Feb 2026, with a `shadcn migrate radix` command).
- **RSC / app-router:** Good — the canonical Next.js app-router stack; components are Tailwind + primitives with interactive ones marked 'use client'; no CSS-in-JS runtime to fight
- **Bundle (min):** N/A as a package (copy-paste model — no single npm install). For reference, the underlying Base UI barrel is ~401 KB minified, but you only copy the primitives you use.
- **Bundle (gzip):** N/A by design — there is NO shipped component bundle. Runtime cost = only the components you copy + their headless primitive (Base UI or Radix, per-primitive ~1-5 KB gzip) + cva + clsx + tailwind-merge (a few KB shared) + per-icon lucide-react. The underlying Base UI whole barrel is ~124 KB gzip (v1.x) but is tree-shaken per primitive; Tailwind CSS is build-time and purged. Net: a copied Button adds only a few KB of JS.
- **Tree-shakeable:** N/A / inherently minimal — you include only the components you copy; underlying Base UI/Radix primitives are themselves tree-shakeable
- **Key dependencies:** Added to YOUR package.json by the generated code: @base-ui-components/react (default since Jul 2026) OR radix-ui (single consolidated package), class-variance-authority, tailwind-merge, clsx, tailwindcss, lucide-react. The `shadcn` CLI drives generation and the registry.
- **Peer deps:** N/A (CLI). Generated components target React 18/19 + Tailwind in the consumer project.
- **Accessibility:** Excellent — inherits WAI-ARIA behavior, keyboard and focus management from the Base UI / Radix primitives underneath
- **TypeScript:** Yes — the CLI generates TSX
- **Notable features:** CLI copies source into your repo (full ownership + customization), registry system (official + custom/third-party registries, MCP support), blocks/charts/themes, Base-UI-or-Radix choice with a `migrate` command, framework-agnostic registry
- **Architectural patterns:** The defining copy-paste-source / 'own your code' model (not an npm runtime dependency); primitive-layering (headless Base UI/Radix + Tailwind styling on top); cva variant + CSS-variable design-token system; `asChild` slot composition from the primitives; registry/CLI distribution
- **Build tooling:** CLI + registry schema for distribution; generated components compile through the consumer's Tailwind/PostCSS build
- **Confidence:** high on stars, CLI version, license and the architecture/primitive-default facts; the weekly-downloads figure is CLI-scoped (not runtime imports) and bundle size is N/A by design — both flagged inline

#### Park UI

*A design-system starter, not a fixed component package: a CLI copies Ark UI-based, Panda-CSS-styled (or Tailwind) component source into your repo so you own and theme it. Best for teams wanting an accessible, token-driven, cross-framework (React/Vue/Solid) foundation with zero-runtime styling. Main tradeoffs: you must adopt Panda CSS (or its Tailwind path) and manage generated source yourself, and the project is mid-transition (now under the Chakra org, preset publishing has lagged the CLI).*

- **First released:** 2023 (repo Aug 2023; Panda preset Oct 2023)
- **Latest version:** @park-ui/cli 1.0.1 (2025-11-20); @park-ui/panda-preset 0.43.1 (last published 2024-11-22); Tailwind path also supported
- **Maintenance:** Moderately active and now institutionally backed (joined Chakra UI org); repo pushed Apr 2026. Caveat: the Panda preset hasn't been re-published since Nov 2024 while the CLI (Nov 2025) and Tailwind path are newer — the project is mid-transition.
- **Weekly downloads:** @park-ui/panda-preset ~13.9k/week; @park-ui/cli ~4.0k/week (component code is copied into your repo, so downloads understate usage)
- **GitHub stars:** ~2,346 (cschroeter/park-ui); now part of the Chakra UI organization ('Park UI × Chakra — it's official')
- **License:** MIT
- **Component count:** ~40+ (styles essentially the full Ark UI surface — accordion, combobox, date-picker, dialog, menu, select, slider, tabs, toast, tree-view, etc.)
- **Styling approach:** Primary: Panda CSS — zero-runtime, type-safe CSS-in-JS compiled to static CSS with a design-token + recipe system. Also officially supports Tailwind CSS output. Themeable via Panda presets/tokens.
- **Headless?:** No (ships styled recipes) but layered ON TOP of headless Ark UI — you get styled, editable source over accessible primitives
- **RSC / app-router:** Good — Panda's zero-runtime CSS is RSC/App-Router friendly; Ark UI interactive parts are client components (standard 'use client' boundary)
- **Bundle (min):** N/A as a package — copy-paste/CLI model. Underlying @ark-ui/react full barrel ~994.8 KB min (v5.38.1, 67 deps) but tree-shakeable per component.
- **Bundle (gzip):** No single install size (CLI copies component source into your project). Runtime cost = only the Ark UI components you generate. SCOPE reference: the whole @ark-ui/react barrel is ~273.5 KB gzip, but a single component (e.g. Accordion = Ark part + its Zag machine) is ~10–30 KB gzip. Styling adds ZERO runtime JS — Panda CSS compiles to static CSS at build time (Tailwind path is also static).
- **Tree-shakeable:** Effectively N/A — copy-paste/CLI means you only ever include the components you generate; Ark UI itself is ESM + tree-shakeable
- **Key dependencies:** @ark-ui/react (headless behavior, Zag.js state machines) + Panda CSS (zero-runtime styling) OR Tailwind CSS; @park-ui/panda-preset (recipes/tokens), effect; @park-ui/cli (ts-morph, clack, commander, zod)
- **Peer deps:** React 18/19 (also Solid, Vue via Ark UI); @pandacss/dev peer for the preset
- **Accessibility:** Strong — inherits WAI-ARIA roles, full keyboard support, and focus management from Ark UI / Zag.js state machines
- **TypeScript:** Yes — first-class TS throughout (CLI uses ts-morph; recipes are typed)
- **Notable features:** Cross-framework (React, Solid, Vue), 'build your own design system' philosophy, design tokens/recipes, dark mode, CLI scaffolding, now backed by the Chakra UI org
- **Architectural patterns:** Primitive-layering (headless Ark UI behavior + Panda/Tailwind styling recipes on top); copy-paste-source model via CLI (components are generated into YOUR repo — you own the code); design-token + recipe system (Panda presets); compound components and `asChild` polymorphism inherited from Ark UI/Zag; framework-agnostic (React/Vue/Solid) from the same Zag foundation; zero-runtime CSS.
- **Build tooling:** Panda CSS codegen; monorepo built with Bun + Biome; distributed as a Panda preset + a component-generating CLI
- **Confidence:** high on stars/license/model/Ark-UI barrel size (measured 273.5 KB gzip) and Chakra affiliation; medium on component count; low on any single 'install size' since it is copy-paste

#### Tailark

*A shadcn-registry pack of pre-built, responsive marketing blocks (hero, pricing, features, testimonials, footers) added straight into a shadcn/Tailwind project via the CLI. Best fit for quickly shipping an on-brand marketing site on top of an existing shadcn setup; tradeoffs are that it requires a shadcn project, is scoped to marketing/landing UI rather than app components, and the fuller block/page catalog sits behind paid tiers.*

- **First released:** ~2024
- **Latest version:** Rolling registry (no versioned npm package)
- **Maintenance:** Active (repo push 2026-07-29); part of the shadcn registry ecosystem with a commercial Pro offering.
- **Weekly downloads:** N/A — registry copy-paste, not an npm dependency
- **GitHub stars:** ~2.3k (tailark/blocks)
- **License:** MIT (OSS blocks); commercial Pro tiers for the rest
- **Component count:** 300+ responsive marketing blocks (~468 registry items): heroes, features, pricing, testimonials, FAQ, CTAs, footers, stats, plus full Grid-2 pages
- **Styling approach:** Tailwind CSS + shadcn CSS-variable design tokens; four cohesive full-page themes (Quartz, Dusk, Mist, Veil).
- **Headless?:** no — fully styled, ready-to-ship marketing sections
- **RSC / app-router:** Yes — Next.js app-router oriented; interactive/animated blocks carry 'use client', static sections render as server components.
- **Bundle (min):** N/A — copy-paste blocks; runtime cost is only the shadcn primitives each block pulls in plus any animation lib.
- **Bundle (gzip):** N/A (copy-paste). Cost = the shadcn/ui primitives each added block uses (Base UI or Radix, ~12.6 KB gzip for a Radix dialog-type primitive) + Tailwind + any motion/animation library a given block imports. You only ship the blocks you add.
- **Tree-shakeable:** N/A — source lives in your repo; only the blocks you add are bundled.
- **Key dependencies:** A shadcn/ui project (Base UI default, or Radix), Tailwind CSS, Next.js/TypeScript; some animated blocks use motion. Installed through the shadcn CLI.
- **Peer deps:** Requires a configured shadcn/ui project (components.json), React 18/19 and Tailwind CSS v4.
- **Accessibility:** Inherits shadcn/Radix/Base UI accessibility for interactive parts (menus, dialogs); the marketing sections themselves are largely static semantic markup.
- **TypeScript:** Yes — TSX blocks.
- **Notable features:** 300+ responsive marketing blocks, full-page templates, four on-brand themes, Base UI + Radix bases; free OSS tier (@tailark-oss: Mist/Dusk/Veil, no API key) plus paid Essentials/Complete/Team tiers adding illustrations and full pages.
- **Architectural patterns:** Copy-paste source distributed via the shadcn registry — a blocks/templates layer sitting on top of shadcn's primitive-layering (Radix/Base UI behavior + Tailwind). Page-section composition model with themeable CSS-variable tokens; not a component API, you edit the copied JSX directly.
- **Build tooling:** No build — the shadcn registry distributes source JSX; your app's bundler compiles it.
- **Confidence:** medium

#### Catalyst (Tailwind Plus)

*The Tailwind team's paid, source-you-own React application UI kit: ~23 polished, accessible app components (styled with Tailwind, behavior from Headless UI) that you copy into your project and customize freely. Best fit: teams already buying Tailwind Plus who want a first-party, production-ready application shell (dashboards, admin, forms) without adopting a runtime dependency. Main tradeoffs: it costs money and has no npm/versioning/update channel — once pasted, you maintain the copy yourself — and coverage is intentionally small (application UI, not a giant component zoo).*

- **First released:** 2023 (dev preview); reached stable in 2024 alongside Headless UI v2 for React
- **Latest version:** N/A (versioned as a Tailwind Plus asset drop, not semver on npm); current drop targets Tailwind CSS v4
- **Maintenance:** Actively maintained by Tailwind Labs; kept in lockstep with Tailwind CSS + Headless UI major versions (moved to Tailwind v4 and Headless UI v2).
- **Weekly downloads:** N/A (no npm package)
- **GitHub stars:** N/A — no public official repo (paid, closed source). Community re-uploads exist but are unofficial.
- **License:** Commercial — Tailwind Plus license (Personal or Team). Source you can edit/ship in your product, but you cannot redistribute the kit itself. Not open source.
- **Component count:** 23 components: ~20 application-UI components (Button, Input, Dialog, Dropdown, Table, Listbox/Combobox, Switch, Checkbox, Radio, Badge, Avatar, Pagination, Navbar, etc.) + 3 layout scaffolds (Sidebar, Stacked, Auth).
- **Styling approach:** Tailwind CSS utility classes baked directly into the JSX (zero-runtime styling — no CSS-in-JS). Class composition via clsx. Uses `motion` for a few animated transitions. Built for Tailwind CSS v4.
- **Headless?:** No — Catalyst is the STYLED layer. It is built on top of the headless behavior library (@headlessui/react), so it's a styled kit sitting on headless primitives, not itself headless.
- **RSC / app-router:** Interactive components are client components ('use client' — they use Headless UI + motion hooks). They compose fine inside a Next.js app-router tree as client leaves; purely presentational pieces can render on the server.
- **Bundle (min):** Representative: clsx ~0.5 KB min; @headlessui/react ~204 KB min; motion ~132 KB min (barrel). Per-component your bundler strips everything unused, so a simple form pays only for the primitives it touches.
- **Bundle (gzip):** No single bundle number exists (it's source you paste in, and it's fully tree-shaken by your own app's bundler). Real runtime weight = its three deps: @headlessui/react ~61.5 KB gzip (only pulled by components that use it — Dialog, Dropdown, Listbox, Combobox, Switch, etc.), motion (framer-motion) ~44 KB gzip (tree-shakeable; much less with LazyMotion), clsx <0.5 KB gzip. A plain <Button> pulls essentially only clsx + a Headless UI Button, so it's tiny; a Combobox/Dialog drags in the full Headless UI.
- **Tree-shakeable:** Yes — it's raw ESM/TSX source compiled by your app; unused components never enter your bundle. Underlying deps (Headless UI, motion) are ESM and tree-shakeable.
- **Key dependencies:** @headlessui/react (v2+, all interactive behavior/a11y), motion / framer-motion (transitions), clsx (class merging), Tailwind CSS v4 (styling).
- **Peer deps:** Effectively React 18/19 + your app's Tailwind v4 setup. Required npm installs: @headlessui/react, motion, clsx.
- **Accessibility:** Strong — accessibility (focus management, ARIA, keyboard nav) is inherited from Headless UI v2, which is a11y-first.
- **TypeScript:** First-class — the zip ships parallel `typescript/` and `javascript/` folders; TS components are fully typed.
- **Notable features:** Made by the Tailwind CSS team (Tailwind Labs); dark mode built in; app-shell layouts (sidebar/stacked/auth); framework-neutral React (Next.js, Remix, Inertia). Bundled with Tailwind Plus All-Access alongside the Tailwind UI marketing/marketing-block library.
- **Architectural patterns:** Source-you-own model (copy files into your repo — like shadcn but paid and curated by Tailwind Labs). Primitive-layering: Headless UI supplies behavior + accessibility, Catalyst supplies the Tailwind-styled shell. Compound components (e.g. Dropdown/DropdownButton/DropdownMenu/DropdownItem, Table/TableHead/TableRow/TableCell) following Headless UI patterns. Polymorphic rendering — e.g. <Button> renders a real <button> or an anchor/Link when given href. Zero-runtime Tailwind styling with clsx composition (no CSS-in-JS).
- **Build tooling:** No build/publish step of its own — plain TSX/JSX source that compiles in the consumer's toolchain; assumes a Tailwind v4 pipeline.
- **Confidence:** medium — distribution model, dependency set, component count, TS support and licensing are confirmed from the official docs; there is no public bundle/star/download telemetry because it is closed and paid, so those are N/A rather than estimated.

---

### CSS-only & Tailwind-plugin frameworks (3)

#### DaisyUI

*A CSS-only Tailwind plugin that adds semantic component classes and a rich CSS-variable theme system — framework-agnostic and shipping zero JavaScript. Best fit: teams who want fast, themeable Tailwind styling and will bring their own interactivity (often pairing daisyUI classes with headless React components). Main tradeoff: it provides no behavior or accessibility wiring, so all interactive logic and ARIA is on you; bundle-size figures on npm/bundlephobia are the build-time plugin, not what ships to users.*

- **First released:** 2020 (Tailwind CSS component plugin)
- **Latest version:** 5.7.16
- **Maintenance:** Very actively maintained (repo pushed within a day of the report date; frequent releases; low open-issue count relative to size)
- **Weekly downloads:** ~923k/week (npm API, week of 2026-08-02); ~22M downloads in 2025 per the project's own recap
- **GitHub stars:** ~42k (saadeghi/daisyui) — one of the most-starred Tailwind projects
- **License:** MIT
- **Component count:** ~35 component class-sets (btn, card, modal, dropdown, tabs, table, alert, etc.) plus ~35 built-in themes in v5
- **Styling approach:** Pure CSS via a Tailwind CSS plugin — adds semantic component classes (e.g. `btn btn-primary`, `card`, `modal`) and a CSS-variable-based theme system. v5 targets Tailwind v4 (CSS-first `@plugin`). No JavaScript runtime, no components.
- **Headless?:** no in the styling sense (it ships opinionated CSS/themes), but it ships ZERO behavior/JS — you write your own markup/JS and apply its classes, so interactivity is entirely yours
- **RSC / app-router:** Fully compatible — it's just CSS classes, so it works in Server Components, SSR/SSG, and any framework with no client JS.
- **Bundle (min):** N/A to the browser — daisyUI is a BUILD-TIME Tailwind plugin. bundlephobia reports ~303 KB min for the plugin's JS, but that code never ships to the client.
- **Bundle (gzip):** MISLEADING to quote a single number. bundlephobia shows ~50 KB gzip for the plugin JS (build-time only). What actually reaches the browser is CSS: Tailwind emits only the daisyUI classes you use (utilities are purged), so real shipped CSS is typically a few KB to low tens of KB depending on components/themes included; a single theme + a handful of components is very small.
- **Tree-shakeable:** yes, effectively — unused component classes and themes are dropped by Tailwind's purge/JIT; you opt into themes explicitly
- **Key dependencies:** none (zero runtime dependencies) — self-contained Tailwind plugin
- **Peer deps:** none declared; used alongside Tailwind CSS (v4 for daisyUI 5). Framework-agnostic.
- **Accessibility:** Provides sensible base styles and some ARIA-friendly patterns via CSS, but because it ships no behavior, keyboard interaction, focus management and ARIA wiring are the developer's responsibility.
- **TypeScript:** N/A — it's a CSS plugin, not a JS/TS API (ships a small JS/type surface for config only)
- **Notable features:** Huge theme library (~35 themes) with a theme generator, semantic color tokens, dark mode, RTL support, framework-agnostic (React/Vue/Svelte/plain HTML), zero JS, tiny shipped footprint. Extremely popular in React apps as the styling layer paired with your own or headless components.
- **Architectural patterns:** CSS design-token/theme system built on CSS custom properties (semantic color roles like primary/secondary/accent/base) with many prebuilt themes and runtime theme switching via `data-theme`. Semantic utility-class layer on top of Tailwind. NOT a React component model at all — no compound components, no hooks, no slots; you supply the DOM.
- **Build tooling:** Distributed as a Tailwind CSS plugin (CSS-first in v5 for Tailwind v4); no bundler runtime output
- **Confidence:** high on version/license/downloads/stars/architecture; the browser-payload size is inherently variable (correctly characterized rather than a single figure)

#### Preline UI

*An HTML-first, Tailwind-based component library: styled markup snippets plus a vanilla-JS plugin for interactivity, usable in any framework rather than being React-specific. Best fit for multi-stack teams or server-rendered apps (Rails/Laravel/Astro) wanting a large ready-made Tailwind kit; the tradeoff is no idiomatic React component API and a headline bundle number bloated by optional chart/table integrations.*

- **First released:** ~2023
- **Latest version:** 4.2.0
- **Maintenance:** Maintained but cadence has slowed (last repo push 2026-05-10); stable v4 line.
- **Weekly downloads:** ~60.4k/week (npm API, week of 2026-08-02)
- **GitHub stars:** ~6.4k (htmlstreamofficial/preline)
- **License:** MIT + Preline UI Fair Use License (GitHub reports the combined license as NOASSERTION)
- **Component count:** 640+ components, 220+ examples, plus blocks, 5 templates and a Figma system
- **Styling approach:** Tailwind CSS utility classes applied directly in HTML markup (HTML-first), driven by data-attributes; ships a vanilla-JS interactivity plugin. Not a React component API.
- **Headless?:** no — it ships fully styled Tailwind markup plus a JS behavior layer
- **RSC / app-router:** Framework-agnostic rather than RSC-native; in React/Next you initialize the plugin client-side (useEffect / 'use client'), so interactive pieces are client components.
- **Bundle (min):** Whole npm package ~383 KB min
- **Bundle (gzip):** Whole npm package ~86 KB gzip — CAVEAT: heavily inflated by bundled optional integrations (apexcharts, datatables.net, dropzone, nouislider, vanilla-calendar-pro). The core preline.js interactivity plugin most users load is far smaller (tens of KB), and Tailwind supplies the CSS.
- **Tree-shakeable:** Partial — ESM; you can import only the specific plugins you use and skip the heavy chart/datatable/dropzone deps.
- **Key dependencies:** @floating-ui/dom (positioning) plus optional integration deps pulled into the package: apexcharts, datatables.net-dt, dropzone, nouislider, vanilla-calendar-pro, culori.
- **Peer deps:** None declared; expects Tailwind CSS to be configured in the host project.
- **Accessibility:** ARIA attributes are baked into the recommended markup; keyboard support for overlays/dropdowns/modals/tabs, though coverage varies by component and depends on you copying the markup correctly.
- **TypeScript:** Yes — authored in TypeScript and ships type definitions.
- **Notable features:** 640+ components, blocks, templates, Figma design system, dark mode, RTL, and rich integrations (charts, datatables, file upload, calendar, range sliders).
- **Architectural patterns:** HTML-first / framework-agnostic: a data-attribute-driven vanilla-JS plugin that works in React, Vue, Rails, Laravel, Astro or plain HTML. Tailwind config supplies design tokens. No React component model, no compound components, no render props — you author the markup and Preline wires up behavior.
- **Build tooling:** Bundled JS plugin (ESM/CJS) plus a Tailwind CSS plugin.
- **Confidence:** medium

#### Franken UI

*An HTML-first, framework-agnostic re-skin of UIkit 3 that gives you shadcn's look without React lock-in, using CSS classes plus LitElement Web Components for interactivity. Best fit: adding a polished shadcn-style design system to non-React or mixed/multi-framework stacks (Astro, Laravel, Rails, plain HTML). Main tradeoffs: no idiomatic typed React component API, whole-file CSS delivery rather than per-component JS tree-shaking, and — most importantly — the maintainer is rebranding it as '0build', so adopt with awareness of that transition.*

- **First released:** 2024 (npm first publish 2024-03-20; repo created 2024-03-16)
- **Latest version:** 2.1.2 (published ~Jan 2026)
- **Maintenance:** Repo still receives commits (last push mid-2026) but the effort is pivoting to '0build' (0build.dev). Low npm downloads (~1.2k/week). Signal: active codebase but a rename/successor is underway, so long-term the franken-ui package name may be frozen.
- **Weekly downloads:** ~1,200/week (measured 2026-08; low and likely declining as project rebrands to 0build)
- **GitHub stars:** ~2.6k (franken-ui/ui)
- **License:** MIT
- **Component count:** ~40-50 styled components (inherits the UIkit 3 component set, re-skinned shadcn-style)
- **Styling approach:** Styled CSS framework: UIkit 3 CSS re-themed with shadcn-style design tokens (CSS custom properties), authored/purged via a PostCSS + Tailwind pipeline. HTML-first, class-based (like Tailwind/UIkit) — NOT CSS-in-JS. Zero JS runtime for pure-CSS components.
- **Headless?:** No — it ships full styles (it IS the styled layer). Interactive behavior comes from UIkit 3 + LitElement web components, not a headless behavior API.
- **RSC / app-router:** Static CSS classes are fully RSC/SSR-safe. The interactive LitElement Web Components are client-side custom elements (need browser JS to upgrade), so in Next.js app-router they behave as client-rendered enhancements, not React Server Components.
- **Bundle (min):** core CSS min (uncompressed) roughly 3-4x the gzip; the meaningful figures are the gzip ones above. No single-component npm import exists (delivered as CSS files / web-component modules).
- **Bundle (gzip):** Whole-library scope (it's a CSS framework, no JS tree-shaking model): core theme CSS ~26.5 KB gzip (measured from CDN); the Tailwind-style utilities CSS is ~92 KB gzip PRE-purge (drops dramatically after content purge in production); the all-web-components JS bundle (core.iife.js, LitElement) ~77 KB gzip if you load every interactive component. You include only the CSS/JS modules you use.
- **Tree-shakeable:** Partial/N-A — CSS is delivered as separate files you opt into; JS web components can be imported individually, but there is no ES-module dead-code-elimination story like a React lib.
- **Key dependencies:** UIkit 3 (component foundation + behaviors), LitElement / lit (web components for interactive parts), PostCSS + Tailwind toolchain (theming/utilities generation).
- **Peer deps:** tailwindcss ^3.4.9 || ^4.0.0, postcss ^8, postcss-js, postcss-sort-media-queries, postcss-combine-duplicated-selectors, lodash. NOTE: no React (or any UI-framework) peer dependency — it is framework-agnostic.
- **Accessibility:** Inherits UIkit 3's ARIA roles/keyboard handling on its interactive widgets; standard semantic HTML for the CSS-only components.
- **TypeScript:** Source is TypeScript (Vite + LitElement). But the CONSUMER API is HTML classes + custom elements, so there is no typed React prop surface to benefit from.
- **Notable features:** shadcn-style theming with light/dark mode and swappable palettes; framework-agnostic (React/Vue/Svelte/Astro/plain HTML) via CDN or PostCSS; free/MIT. IMPORTANT PROJECT STATUS: the repo README now states 'Franken is now 0build' and points to 0build.dev — the maintainer is rebranding/superseding Franken UI with a new project (0build: 50+ components, CSS + JS runtime, CDN-first). Treat franken-ui as effectively in maintenance/transition.
- **Architectural patterns:** HTML-first / class-based markup (author with utility + component classes, like UIkit/Tailwind). Primitive-layering: UIkit 3 behavior + LitElement custom elements for JS-driven pieces (calendars, comboboxes, etc.), so JS interactivity ships as framework-agnostic Web Components usable in React/Vue/Svelte/Astro. Design-token system: shadcn-inspired palette exposed as CSS custom properties for theming + dark mode. No React compound-components/render-props/asChild model — that paradigm doesn't apply to an HTML-first kit.
- **Build tooling:** Vite + TypeScript for the library; PostCSS plugin generates the themed CSS/utilities; LitElement compiled to IIFE + ESM JS bundles; distributed via npm and jsDelivr CDN.
- **Confidence:** medium — version, license, stars, downloads, deps and CSS/JS gzip sizes are directly measured; component count and the exact scope of the 0build transition are approximate.

---

### Web-component-backed kits (framework-agnostic core) (4)

#### Shoelace / Web Awesome

*A framework-agnostic, accessible component library built on native Web Components (Lit), themeable via CSS custom properties and ::part(), with official React wrappers. Shoelace has been sunset and reborn as Web Awesome from the Font Awesome team (open-source core + paid Pro). Best fit: multi-framework or long-lived design systems that want standards-based components not tied to React. Main tradeoffs: Shadow DOM styling/ARIA quirks and a migration in progress from the @shoelace-style package to @awesome.me/webawesome.*

- **First released:** Shoelace ~2020 (project origins 2017, v2 rewrite on Lit stable 2023); Web Awesome launched 2025
- **Latest version:** Shoelace 2.20.1 (archived/final); Web Awesome 3.11.0 (active successor)
- **Maintenance:** Shoelace repo is ARCHIVED (final 2.20.1); active development and new components are on Web Awesome (@awesome.me/webawesome, v3.x, repo pushed within days of the report date, backed commercially by Font Awesome)
- **Weekly downloads:** @shoelace-style/shoelace ~134k/week; @awesome.me/webawesome ~446k/week (npm API, week of 2026-08-02) — usage is migrating to Web Awesome
- **GitHub stars:** ~13.9k (shoelace-style/shoelace, now archived) + ~1.3k (shoelace-style/webawesome, the active repo)
- **License:** MIT (both Shoelace and the open-source Web Awesome core; Web Awesome also has a paid Pro tier)
- **Component count:** Shoelace 40+ components; Web Awesome ~50+ and growing
- **Styling approach:** Encapsulated Shadow DOM styling with extensive CSS Custom Properties (design tokens) for theming plus ::part() for deep styling. Ships its own theme (light/dark). Not Tailwind-based; framework-agnostic CSS-variable design system.
- **Headless?:** no — styled, self-contained web components; but heavily customizable via CSS variables and CSS ::part(), so appearance is very tunable without forking
- **RSC / app-router:** As web components they render on the client; Web Awesome adds @lit-labs/ssr for declarative shadow DOM SSR. In React 19 they can be used as native custom elements in Server/Client trees, but interactive hydration is client-side.
- **Bundle (min):** ~470 KB minified for the entire Shoelace component set (all elements) per bundlephobia; individual components are far smaller and can be cherry-picked
- **Bundle (gzip):** ~107 KB gzipped for the FULL Shoelace bundle (every component). SCOPE CAVEAT: web components are individually importable — a single element (e.g. sl-button) plus the shared Lit runtime is only a few KB gzip; the ~107 KB figure is the everything-included barrel. Lit runtime (~5-6 KB gzip) is shared across all components.
- **Tree-shakeable:** yes for the browser payload via cherry-pick imports (import only the components you register); the npm package itself is marked sideEffects:true, so rely on per-component imports/CDN autoloading rather than a barrel import
- **Key dependencies:** lit (^3) as the web-components base, @lit/react (React wrappers), @floating-ui/dom (positioning), @ctrl/tinycolor, @shoelace-style/localize, @shoelace-style/animations; Web Awesome adds @lit-labs/ssr for server rendering
- **Peer deps:** none — self-contained; React wrappers (@lit/react) are bundled. React 19 can consume the custom elements natively; React 18 and below use the provided React wrappers.
- **Accessibility:** Strong focus — components bake in labels, ARIA attributes and keyboard interaction (form controls include labels/help text natively); WAI-ARIA-oriented. Shadow DOM adds some ARIA cross-boundary caveats that the team addresses per-component.
- **TypeScript:** yes — authored in TypeScript on Lit; ships types and a Custom Elements Manifest for editor/IDE integration
- **Notable features:** Framework-agnostic (React/Vue/Svelte/Angular/plain HTML), first-class React wrappers, CSS-variable theming with light/dark, localization, SSR (Web Awesome), and a Pro tier from the Font Awesome team. IMPORTANT RENAME: Shoelace is officially sunset/archived and continues as Web Awesome (@awesome.me/webawesome) — treat them as one lineage.
- **Architectural patterns:** Standards-based Web Components (Custom Elements + Shadow DOM) built with Lit — framework-agnostic primitives consumed as HTML elements. Slot-based composition (native <slot>), CSS-part theming, and CSS-variable design tokens. Official framework wrappers (incl. React) generated via @lit/react. This is a 'primitives as real DOM elements' model rather than React-specific compound components.
- **Build tooling:** Lit-based custom elements compiled with a custom build; distributes ESM, a CDN autoloader, per-component entry points, and a Custom Elements Manifest
- **Confidence:** high on versions/license/downloads/deps and the rename; medium on exact component counts and per-component size estimates

#### Nord Design System (Nordhealth)

*A healthcare-focused enterprise design system of Lit web components with thin auto-generated React wrappers (@lit/react). Best fit only if you are building for Nordhealth — the license restricts general use, and its weight (~180 KB gzip whole-library, side-effectful) reflects a full styled component set rather than a tree-shakeable toolkit. Main tradeoff: robust theming/a11y and framework-agnostic web components, but proprietary licensing and web-component/shadow-DOM friction (SSR/RSC, styling overrides) versus a native React library.*

- **First released:** ~2021 (design system's 'first year' stats posted March 2022; React wrapper package somewhat later)
- **Latest version:** 4.12.40 (React wrappers); underlying @nordhealth/components 5.2.4
- **Maintenance:** Active — frequent releases (components v5.2.4, react v4.12.40 in 2026), but development happens in a private repo so external visibility/contribution is limited.
- **Weekly downloads:** ~1,270/week (npm API, week of 2026-08-02, @nordhealth/react)
- **GitHub stars:** N/A — main monorepo (nordhealth/design-system) is private/404. Only example repos (e.g. nordhealth/react-example-project) are public.
- **License:** Proprietary / restricted (SEE LICENSE IN LICENSE.md). Source-available but 'solely meant for building digital products for Nordhealth' — not a general-purpose open library.
- **Component count:** ~57 web components + ~300 icons (per official docs sidebar)
- **Styling approach:** Design tokens + CSS custom properties, with styles encapsulated in each Lit web component's shadow DOM. NOT CSS-in-JS. Theming via Nord themes (brand, color mode/dark, high-contrast variant).
- **Headless?:** no — ships fully styled to the Nordhealth healthcare brand; not intended for re-theming outside Nordhealth.
- **RSC / app-router:** Limited. @lit/react wrappers and custom-element registration are client-side; components must render in Client Components. No first-class RSC/streaming story.
- **Bundle (min):** ~767 KB minified for the whole @nordhealth/react barrel (includes the bundled @nordhealth/components Lit library). Scope: full package, not per-component.
- **Bundle (gzip):** ~180 KB gzip for the whole barrel (bundlephobia). Caveat: the React layer is thin @lit/react wrappers; nearly all weight is the Lit web-component library. Marked hasSideEffects:true, so bundlephobia treats it as not tree-shakeable.
- **Tree-shakeable:** partial/no — package flagged hasSideEffects:true; web-component registration has side effects. Per-component imports possible but the components library ships as one unit.
- **Key dependencies:** @lit/react ^1.0.5 (React wrapper factory), @nordhealth/components ^5.2.4 (Lit web components). Peer: react >=17.0.2.
- **Peer deps:** react >=17.0.2 (no react-dom pin listed)
- **Accessibility:** Accessibility is a documented first-class concern (WAI-ARIA roles, keyboard support, focus, high-contrast theme variant) — healthcare/clinical software focus.
- **TypeScript:** Yes — TypeScript types shipped for the wrappers and components.
- **Notable features:** Themes (multi-brand, dark mode, high-contrast), 300+ icons, framework-agnostic (also Vue/Angular/plain HTML), healthcare/clinical-domain components, design tokens. Restricted to Nordhealth use.
- **Architectural patterns:** Primitive-layering / web-components-under-a-wrapper: framework-agnostic Lit custom elements + auto-generated React bindings via @lit/react. Design-token system with themes (brand/color-mode/high-contrast). Not compound-components or hooks-first in the React sense; you compose custom elements. Shadow-DOM style encapsulation.
- **Build tooling:** Lit-based web components compiled and distributed; React bindings generated with @lit/react.
- **Confidence:** medium — npm version/deps/downloads are high confidence (registry + npm API); bundle size is bundlephobia-verified but whole-barrel scope; GitHub stars unavailable (private repo); component count and first-release year are doc-derived estimates.

#### Porsche Design System (React)

*Porsche's brand design system: framework-agnostic Stencil web components with generated React bindings, an SSR 'partials' system, runtime-lazy-loaded component chunks, and (in v4) React 19 + optional Tailwind integration. The ~8 KB gzip bundlephobia figure covers only the thin React wrappers and badly understates real payload since the web-component implementations load separately. Best fit is Porsche-branded digital products; main tradeoffs are the restricted brand license, web-component/shadow-DOM friction (styling overrides, SSR/RSC hydration), and a hard React 19 requirement.*

- **First released:** components-react ~2021 (design-system repo created Dec 2018)
- **Latest version:** 4.5.0
- **Maintenance:** Active — pushed 2026-08-07, current v4 line, ~197 open issues, healthy star count; actively maintained by Porsche.
- **Weekly downloads:** ~22,821/week (npm API, week of 2026-08-02)
- **GitHub stars:** ~643 (porsche-design-system/porsche-design-system)
- **License:** Proprietary/custom (GitHub reports NOASSERTION; SEE LICENSE) — source is public but usage is restricted to software/services distributed by Dr. Ing. h.c. F. Porsche AG.
- **Component count:** ~40 components (plus utilities/partials, icons, and v4 Tailwind/styles integration)
- **Styling approach:** Framework-agnostic web components (Stencil) with encapsulated shadow-DOM styles + CSS custom properties / Porsche brand tokens. v4 adds a Tailwind CSS integration (optional tailwindcss v4 peer) and a styles package. Brand fonts/critical CSS delivered via 'partials' injected into the document head.
- **Headless?:** no — the Porsche brand design is baked into the web components; not meant for re-skinning outside Porsche.
- **RSC / app-router:** v4 targets React 19 and provides an SSR entrypoint (@porsche-design-system/components-react/ssr) plus head 'partials' for server rendering / Next.js app router; web components still require client hydration, so it's SSR-aware but components run client-side.
- **Bundle (min):** ~38 KB minified for the @porsche-design-system/components-react barrel (the React bindings only). Scope: React wrapper layer, NOT the actual component implementations.
- **Bundle (gzip):** ~8 KB gzip for the React bindings (bundlephobia). MISLEADING as a total: the real UI implementation lives in @porsche-design-system/components-js and is loaded as lazily-fetched runtime chunks, with brand fonts/CSS served via CDN partials — so actual delivered payload is much larger than 8 KB. Package flagged hasSideEffects:true.
- **Tree-shakeable:** partial/no — hasSideEffects:true and Stencil React output targets historically tree-shake poorly; however the heavy component code is runtime-lazy-loaded rather than statically bundled, which offsets this differently than a normal JS library.
- **Key dependencies:** @porsche-design-system/components-js@4.5.0 (the Stencil web-component core the React package wraps). Optional peers: tailwindcss v4, ag-grid-react/community/enterprise v36 (for grid/table). Peer: react/react-dom >=19 <20.
- **Peer deps:** react >=19.0.0 <20, react-dom >=19.0.0 <20; optional: tailwindcss >=4 <5, ag-grid-react/community/enterprise >=36 <37
- **Accessibility:** Strong — WAI-ARIA roles, keyboard support and focus handling built into the branded components; accessibility is part of the Porsche UXI guidelines.
- **TypeScript:** First-class — full TypeScript types shipped for the React bindings.
- **Notable features:** Multi-framework (React/Angular/Vue/Vanilla) from one web-component core, SSR support + partials, runtime lazy-loading, version prefixing, v4 Tailwind integration + React 19 requirement, ag-grid integration, Porsche brand tokens/fonts.
- **Architectural patterns:** Primitive-layering: framework-agnostic Stencil web components (@porsche-design-system/components-js) wrapped with generated React bindings (Stencil React output target). Design-token system (Porsche brand). 'Partials' pattern for injecting fonts/critical CSS/meta for SSR & performance. Version-prefixing to allow multiple DS versions on a page. Runtime lazy-loading of component chunks. v4 optional Tailwind preset. Not compound-components/hooks-first in the React sense — you compose custom elements.
- **Build tooling:** Stencil-compiled web components; React bindings generated via Stencil's React output target; assets/fonts distributed via CDN and injected through partials.
- **Confidence:** high on version/license/deps/downloads/stars (registry/npm API/gh) and the SSR + Stencil + React-19 architecture; medium on bundle interpretation (bundlephobia only measures the wrapper, real runtime payload not directly measured) and on the ~40 component count (documented approximation).

#### SAP UI5 Web Components for React

*SAP's official React binding for the Fiori design system, implemented as thin React wrappers over standards-based UI5 Web Components. Best fit: large SAP/enterprise business apps that must match Fiori exactly and want long-term vendor backing. Main tradeoff: heavy, opinionated, and tightly coupled to SAP's design language and the underlying custom-element runtime — not a lightweight or neutral choice, and web-component SSR/RSC ergonomics lag React-native libraries.*

- **First released:** 2019 (GitHub repo Apr 2019; npm shortly after)
- **Latest version:** 2.25.0 (Aug 2026)
- **Maintenance:** Active — SAP-backed, daily commits, on a ~2-4 week release cadence (v2.25.x current). Enterprise-grade longevity.
- **Weekly downloads:** ~70,000 (70,394 for week of 2026-08-02, npm API)
- **GitHub stars:** ~535 (React wrapper repo UI5/webcomponents-react). Note: the underlying custom-element repo SAP/ui5-webcomponents that does the real rendering has ~4k+ stars, so the wrapper star count understates the ecosystem.
- **License:** Apache-2.0
- **Component count:** ~90+ React wrappers over the Fiori component set (inputs, tables incl. AnalyticalTable, layouts, dialogs; charts via companion @ui5/webcomponents-react-charts).
- **Styling approach:** SAP Fiori design system delivered via the underlying UI5 Web Components (Shadow DOM), themed through CSS custom properties / design tokens and a ThemeProvider. Not CSS-in-JS for the visual layer; theming = token overrides. Ships styles (opinionated Fiori look).
- **Headless?:** no — fully styled to the SAP Fiori design language; you adopt the theme, not just behavior.
- **RSC / app-router:** Partial. Components are client-side custom elements (require hydration / "use client"); SSR and Next.js app-router support exists but web components inherently render client-side, so RSC benefits are limited.
- **Bundle (min):** React wrapper barrel ~517 KB minified (bundlephobia, 3 direct deps). SCOPE CAVEAT: this is only the thin React wrapper; the actual DOM/styling payload lives in the PEER deps @ui5/webcomponents + -fiori + -icons + -base (the custom elements), which are substantially larger and loaded separately.
- **Bundle (gzip):** ~117 KB gzip for the React-wrapper barrel import (bundlephobia, v2.25.0). Representative single component is far smaller since imports are per-component/tree-shakeable — but the true cost is dominated by the peer @ui5/webcomponents runtime, not this wrapper. Whole-lib number here is misleading in isolation.
- **Tree-shakeable:** yes — ESM, per-component named imports; sideEffects limited to Assets/CSS/json-imports.
- **Key dependencies:** Direct: @ui5/webcomponents-react-base, @tanstack/react-virtual (table virtualization), clsx. The heavy lifting is delegated to the peer UI5 Web Components (standards-based custom elements, Lit-adjacent internals).
- **Peer deps:** react ^18 || ^19, react-dom ^18 || ^19, plus @ui5/webcomponents ~2.25, @ui5/webcomponents-base ~2.25, @ui5/webcomponents-fiori ~2.25, @ui5/webcomponents-icons ~2.25 (the actual web components), @types/react/*.
- **Accessibility:** Strong — WAI-ARIA, keyboard nav, screen-reader and high-contrast support are baked into the underlying Fiori web components and audited to SAP enterprise accessibility standards.
- **TypeScript:** First-class; authored in TS and ships dist/index.d.ts. Strong typings are a selling point for enterprise.
- **Notable features:** SAP Fiori design language; multiple themes (Morning Horizon light, Horizon dark, high-contrast); i18n + RTL; enterprise components (AnalyticalTable, charts, dynamic pages); MCP-based AI codegen; standards-based (Web Components) so the design system is reusable outside React.
- **Architectural patterns:** Primitive-layering / thin-wrapper: React components are generated wrappers over standards-based Web Components (custom elements). Uses SLOTS (React children mapped to named web-component slots) rather than asChild/compound-part APIs; design-token theming via ThemeProvider + CSS custom properties. Ships an MCP server (@ui5/webcomponents-react-mcp) as an AI-codegen harness. Not render-prop or Radix-style compound.
- **Build tooling:** Built on top of the UI5 Web Components toolchain; wrappers generated from the custom-element metadata. Ships ESM with type declarations; framework-neutral core underneath.
- **Confidence:** high on version/downloads/deps/license; medium on the effective bundle size because the real payload sits in peer web-component packages that bundlephobia doesn't roll into the wrapper figure.

---

### React Native / universal (native + web) (8)

#### Onsen UI (React)

*Official React bindings over Onsen UI's Web-Components core, purpose-built for hybrid Cordova/Capacitor mobile apps with automatic iOS-vs-Material theming and native-like navigation/gestures. Strong niche fit for cross-platform hybrid mobile, but the React binding is effectively stale (no fresh release in ~3 years, React 19 only in beta), client-only, and carries a heavy imperative Web-Components runtime plus mandatory CSS themes — a poor choice for modern SSR/RSC web apps.*

- **First released:** 2016 (react-onsenui bindings; Onsen UI core dates to ~2013–2015)
- **Latest version:** 1.13.3 (stable; a 1.13.4-beta exists but is unpublished as stable)
- **Maintenance:** Slowing / largely stale for React specifically. The OnsenUI core monorepo still sees occasional commits (pushed mid-2026), but the stable react-onsenui binding hasn't had a real release in ~3 years; official peer is still React ^18 and React 19 support exists only as an unreleased beta/guide. Low momentum overall.
- **Weekly downloads:** ~2,700 (npm, Aug 2026)
- **GitHub stars:** ~8,900 (OnsenUI/OnsenUI monorepo; React bindings live inside it)
- **License:** Apache-2.0
- **Component count:** ~40+ mobile-oriented components (Page, Toolbar, Navigator, Tabbar, Tab, List/ListItem, SplitView, Dialog, ActionSheet, Carousel, PullHook, Fab, Button, Switch, Segment, Ripple, etc.)
- **Styling approach:** Precompiled CSS themes shipped by the `onsenui` core (onsenui.css + platform theme CSS, e.g. onsen-css-components) which must be imported separately. Not CSS-in-JS; styling is class-based on Web Components.
- **Headless?:** no
- **RSC / app-router:** None. Built on browser custom elements / Web Components with imperative lifecycle; strictly client-side, no Server Component story.
- **Bundle (min):** ~35 kB min (binding) + ~83.5 kB min (onsenui core JS) ≈ ~118 kB minified before CSS themes.
- **Bundle (gzip):** React binding `react-onsenui` alone: ~7.8 kB gzip (35 kB min) per Bundlephobia. But it is non-functional without the `onsenui` core (~25.2 kB gzip / 83.5 kB min JS) which is a peer dependency — realistic JS floor is ~33 kB gzip, and that still EXCLUDES the required onsenui CSS theme files (tens of kB more). Whole-app scope, not per-component.
- **Tree-shakeable:** Poor. The onsenui core is a monolithic Web Components runtime loaded wholesale; the React binding wraps those custom elements, so per-component tree-shaking of the actual UI is not meaningful.
- **Key dependencies:** prop-types (direct). Hard runtime dependency on the `onsenui` core Web Components package (peer). No CSS-in-JS or floating-ui.
- **Peer deps:** react ^18.0.0, react-dom ^18.0.0, onsenui ~2.12.8. (React 19 not officially supported in the stable line.)
- **Accessibility:** Limited. Focused on native-like mobile UX (iOS/Material) rather than WCAG; touch/gesture-driven components have partial ARIA at best.
- **TypeScript:** Not first-class in the React binding (JS + prop-types). Types available via DefinitelyTyped (@types/react-onsenui); the core `onsenui` package ships its own d.ts.
- **Notable features:** Hybrid-mobile focus (Cordova/PhoneGap/Capacitor-friendly), automatic iOS (Cupertino) vs Material Design theming per platform, native-like page navigation/gestures (Navigator, swipe, pull-to-refresh), CSS component themes, framework-agnostic core with official React/Vue/Angular/AngularJS bindings.
- **Architectural patterns:** Web-Components-core + framework-binding wrapper pattern (React components thinly wrap custom elements); imperative component instances/refs (e.g. Navigator.pushPage); prop-driven config. Not hooks-first, no compound/render-props/asChild patterns; platform-adaptive theming acts as its token system.
- **Build tooling:** Core built as distributable Web Components (onsenui) with CSS themes; React bindings shipped as a separate npm wrapper package (CJS/ESM).
- **Confidence:** high

#### gluestack-ui (v3)

*The universal (React Native + Expo + Next.js + web) successor to NativeBase: v3 is a copy-paste/CLI model where accessible behavior comes from Adobe React Aria (@gluestack-ui/core) and styling from Tailwind-via-NativeWind, so you own the component source with no lock-in. Best fit for teams shipping one component codebase to mobile and web. Tradeoffs: you buy into the React Native/NativeWind toolchain, there's no single tidy install size, and package naming is confusing (legacy @gluestack-ui/themed CSS-in-JS vs current @gluestack-ui/core, with a v5 alpha already underway).*

- **First released:** gluestack-ui 2023 (v1); lineage traces to NativeBase (~2020) which it succeeds; v3 copy-paste + NativeWind model ~2024–2025
- **Latest version:** v3 copy-paste model current; @gluestack-ui/core 5.0.15 (2026-06-25), @gluestack-ui/utils 5.0.6; a 'gluestack-ui v5 alpha' is in progress. Legacy @gluestack-ui/themed 1.1.73 (2025-04, deprecated path).
- **Maintenance:** Active — repo pushed 2026-08-06, ~5.2k stars, healthy downloads; company-backed (GeekyAnts), actively iterating (v5 alpha). Some fragmentation across v1/v2 (themed) vs v3 (core) packages to be aware of.
- **Weekly downloads:** @gluestack-ui/core ~87k/week; legacy @gluestack-ui/themed ~35k/week (copy-paste model means downloads understate v3 component usage)
- **GitHub stars:** ~5,243 (gluestack/gluestack-ui)
- **License:** MIT (@gluestack-ui/core, repo packages); legacy @gluestack-ui/themed is ISC
- **Component count:** ~30–40 universal components (Forms: Button, Input, Checkbox, Radio, Select, Switch, Slider, Textarea, FormControl…; Overlays: Modal, Actionsheet, AlertDialog, Popover, Tooltip, Toast; Nav: Tabs, Pagination, Fab; plus Avatar, Badge, Card, Accordion, Progress, Spinner, Divider…)
- **Styling approach:** Tailwind CSS via NativeWind (universal utility classes that compile for both web and React Native); tailwind-variants-style variant handling. This REPLACES the old v1/v2 approach (@gluestack-style/react, a CSS-in-JS runtime).
- **Headless?:** No (ships styled copy-paste components) but the behavior/accessibility layer (@gluestack-ui/core via React Aria) is headless
- **RSC / app-router:** Marketed as RSC-compatible for the Next.js web target; interactive components remain client components
- **Bundle (min):** N/A as an install — copy-paste. Reference: @gluestack-ui/core npm unpacked 1.43 MB (the behavior layer you import from).
- **Bundle (gzip):** No single install size — components are copied into your project (CLI). Runtime cost = only the components you add. SCOPE reference: each component pulls its matching React Aria/React Stately hooks (e.g. @react-aria/button, @react-aria/checkbox) plus NativeWind styling — roughly ~10–30 KB gzip per component on web; NativeWind adds a small style runtime (heavier on native than web). No meaningful whole-library gzip figure exists.
- **Tree-shakeable:** Effectively N/A — copy-paste/CLI means only the components you add are included; underlying React Aria modules are granular ESM
- **Key dependencies:** @gluestack-ui/core (wraps Adobe React Aria: @react-aria/* + @react-stately/* + @react-types/*, date-fns), @gluestack-ui/utils; NativeWind (Tailwind for RN) for styling; RN ecosystem (react-native, react-native-web, react-native-svg, react-native-safe-area-context)
- **Peer deps:** @gluestack-ui/core: react >=16.8, react-native >=0.64, react-native-web >=0.19, react-native-svg >=12, react-native-safe-area-context >=4 (universal RN + web)
- **Accessibility:** Strong — behavior built on Adobe React Aria / React Stately, giving robust WAI-ARIA, keyboard, and focus management across web and native
- **TypeScript:** Yes — first-class TS across core, utils, and generated components
- **Notable features:** Truly universal (one codebase for React web, React Native, Expo, Next.js), copy-paste ownership with zero vendor lock-in, NativeWind theming/dark mode, NativeBase successor; v5 alpha in the pipeline
- **Architectural patterns:** Copy-paste-source ownership model (CLI writes component source into your repo); primitive-layering (headless Adobe React Aria/React Stately behavior via @gluestack-ui/core + NativeWind styling on top); universal cross-platform rendering (React Native primitives bridged to web via react-native-web); compound components; className/tva variant system. Deliberate departure from its own past: replaces the @gluestack-style CSS-in-JS runtime (v1/v2) and NativeBase with NativeWind + React Aria.
- **Build tooling:** CLI adds component source to your repo; core ships for RN + web (react-native-web); ESM/CJS for the RN toolchain; NativeWind/Metro + Next.js compatible
- **Confidence:** high on stars/license/downloads/deps and the React-Aria + NativeWind architecture (npm+GitHub verified); medium on component count; low on per-component gzip (copy-paste, no measurable install size — figures are estimates)

#### Tamagui

*Tamagui is the most ambitious 'write once, run on iOS/Android/web' style-first UI kit, pairing a typed CSS-in-JS engine (@tamagui/core) with an optimizing compiler that flattens to atomic CSS on web for near-zero-runtime performance. Best fit for teams that genuinely need one universal codebase across native and web with a strong token/theme system. Main tradeoffs: steep learning curve, heavy build-time setup, the React 19-only requirement in v2, and a large barrel size that only pays off once the compiler and per-component imports are configured correctly.*

- **First released:** 2022 public; repo created Oct 2020; v1.0 Sept 2023; v2.0 in 2025
- **Latest version:** 2.7.4 (Aug 2026)
- **Maintenance:** Active. Pushed 2026-08-10, ~90 open issues, primarily driven by Nate Wienert (nwienert). Rapid release cadence (2.7.x published within days).
- **Weekly downloads:** ~238,000/week for the `tamagui` package (Aug 2026)
- **GitHub stars:** ~14,100 (tamagui/tamagui)
- **License:** MIT (repo LICENSE is MIT; the `tamagui` package.json omits the license field, but the org and @tamagui/core are MIT)
- **Component count:** ~40-50 UI components (Button, Card, Dialog, Sheet, Select, Popover, Tabs, Accordion, Slider, Switch, Toast, etc.), delivered as ~60 individual @tamagui/* packages
- **Styling approach:** Style-first CSS-in-JS with an optional zero-runtime optimizing compiler. styled() API over a typed superset of the RN style API; on web the @tamagui/static compiler extracts to atomic CSS + flattens the tree (near zero-runtime), on native it hoists style objects. Themes/tokens compile to CSS variables to avoid re-renders.
- **Headless?:** No — ships styled components. However @tamagui/core (the style engine) can be used headless/standalone to build your own system.
- **RSC / app-router:** Partial — Tamagui added RSC/Next.js app-router support and documents SSR + a Next.js plugin; server components work but most interactive components remain client ('use client'). Medium maturity.
- **Bundle (min):** Whole `tamagui` barrel ≈ 434 KB minified (bundlephobia, entire UI kit). Single representative component @tamagui/button ≈ 80 KB minified (includes the core runtime it pulls in). npm unpacked: `tamagui` ≈ 2.77 MB, @tamagui/core ≈ 1.09 MB, @tamagui/button ≈ 0.17 MB.
- **Bundle (gzip):** SCOPE MATTERS: full `tamagui` barrel ≈ 139 KB gzip (bundlephobia, whole kit, misleading). Representative single component @tamagui/button ≈ 29 KB gzip. @tamagui/core style engine alone ≈ 24-25 KB gzip. It is tree-shakeable via per-component imports, and the compiler strips much of this at build time on web, so real shipped size is typically far below the barrel figure.
- **Tree-shakeable:** Yes — ESM, sideEffects scoped, per-component sub-packages, plus compile-time dead-code elimination via @tamagui/static.
- **Key dependencies:** Split into ~60 @tamagui/* internal packages (core, static compiler, animation drivers, floating/popper via @floating-ui on web). Peer: react >=19 (Tamagui 2 requires React 19). Universal via react-native-web on web; optional animation drivers (CSS, react-native, Reanimated, Moti).
- **Peer deps:** react >=19 (React 19 required in v2). react-native / react-native-web for native+web targets; react-dom on web.
- **Accessibility:** Inherits ARIA/focus/keyboard behavior on interactive primitives (Dialog, Popover, Select, Sheet, etc.), several modeled on Radix patterns; visually-hidden helper; solid but a11y is per-component rather than a library-wide guarantee.
- **TypeScript:** First-class. Written in TS, ships types; strongly-typed tokens/themes/variants and typed style props are a headline feature.
- **Notable features:** True universal RN+web from one codebase; optimizing compiler for near-native web perf; sub-theme/token system with light/dark and nested themes; animation drivers (CSS/Reanimated/Moti); Sheet, Toast, Select, headless core; Takeout/Tamagui starter kits.
- **Architectural patterns:** Style-first universal (RN + web) design system; optimizing compiler (@tamagui/static) doing atomic-CSS extraction + tree flattening = hybrid runtime/zero-runtime CSS-in-JS; styled() with a variants system; design-token + multi-theme system compiling to CSS variables; useMedia/useTheme hooks; compound components and asChild-style composition (Radix-inspired) on primitives like Dialog/Popover/Select/Sheet; per-component packages for tree-shaking.
- **Build tooling:** Custom `tamagui-build` (esbuild-based) producing dual ESM/CJS + native builds; @tamagui/static is the Babel/bundler compiler plugin (Vite, Next, Metro, Webpack integrations).
- **Confidence:** high on version/stars/downloads/full-barrel bundle and single-component gzip (bundlephobia-verified); medium on the ~24-25 KB core-gzip figure and RSC maturity.

#### React Native Paper

*React Native Paper is the de-facto Material Design component kit for React Native, backed by Callstack, with the largest download base in this batch and best-in-class built-in accessibility (roles, labels, touch targets). Best fit for RN/Expo apps that want a batteries-included, well-maintained Material UI without wiring styling themselves. Main tradeoff: it is Material-opinionated and RN-only, so it is a poor fit if you need heavy visual customization away from Material or true web parity.*

- **First released:** 2016 (callstack/react-native-paper); v5 (Material Design 3) released 2022
- **Latest version:** 5.15.3 (published ~mid-2026)
- **Maintenance:** Active, maintained by Callstack. Pushed 2026-08-07; ~440 open issues (large user base). Steady rather than fast-moving; v5.15.x is incremental.
- **Weekly downloads:** ~445,000/week (Aug 2026) — the highest of this batch
- **GitHub stars:** ~14,400 (callstack/react-native-paper)
- **License:** MIT
- **Component count:** ~40 components (Appbar, Button, Card, Chip, Dialog, DataTable, FAB, Snackbar, TextInput, Menu, Modal, Banner, SegmentedButtons, etc.)
- **Styling approach:** Plain React Native StyleSheet under the hood with a runtime theme context (design-token theme object). No CSS-in-JS library; theming via a JS theme object (colors, roundness, fonts, elevation) provided through PaperProvider. Supports Material Design 3 (MD3) and legacy MD2 plus light/dark.
- **Headless?:** No — opinionated, fully-styled Material Design components.
- **RSC / app-router:** N/A — React Native library, not a web/RSC target.
- **Bundle (min):** Not measurable on bundlephobia (build fails on react-native native deps). RN-only, so a web minified figure is not meaningful. npm unpacked package ≈ 3.77 MB (CJS+ESM+TS builds, not shipped size).
- **Bundle (gzip):** SCOPE CAVEAT: bundlephobia cannot build it (requires the react-native peer/native modules), so no reliable web gzip figure exists. It is RN-only; the relevant metric is native app footprint, not a web gzip. Package is tree-shakeable via ESM module builds (per-component imports), so only used components ship.
- **Tree-shakeable:** Yes/partial — ships CJS + ESM (module) builds with sideEffects:false, enabling per-component tree-shaking with a Metro/bundler that respects ESM.
- **Key dependencies:** Runtime deps are tiny: color, use-latest-callback, @callstack/react-theme-provider. Icons via react-native-vector-icons / @expo/vector-icons (peer/optional). Peers: react and react-native (RN-only).
- **Peer deps:** react, react-native (RN-only; no react-dom). Icon font peer typically react-native-vector-icons or Expo's vector-icons.
- **Accessibility:** A core strength: components ship correct accessibilityRole/label, screen-reader support (TalkBack/VoiceOver), and Material-spec minimum touch-target sizes out of the box; documented a11y guidance. This is the library's headline differentiator in this batch.
- **TypeScript:** First-class; written in TS, ships type declarations; typed theme.
- **Notable features:** Material Design 3 (with MD2 fallback), built-in dark theme, dynamic theming, strong accessibility, works with Expo, cross-platform Android/iOS (+ RN-web experimentally).
- **Architectural patterns:** Props-driven component API (not compound-heavy); centralized design-token theme via PaperProvider + React context (@callstack/react-theme-provider); useTheme / withTheme hooks and HOC; Material Design 3 token system with light/dark and custom themes; some compound-ish pieces (Card.Title/Card.Content, Appbar.Header/Appbar.Action, DataTable.Row/Cell).
- **Build tooling:** react-native-builder-bob (dual CJS/ESM/TS output).
- **Confidence:** high on version/stars/downloads/license/deps (registry + GitHub verified); bundle gzip intentionally left as N/A (bundlephobia cannot build RN packages) rather than inventing a number.

#### React Native Reusables

*React Native Reusables ports the shadcn/ui philosophy to React Native: instead of installing a component library, a CLI copies TypeScript source (styled with NativeWind v4, layered on headless @rn-primitives) directly into your repo so you own and fully customize it. Best fit for teams already using NativeWind/Tailwind who want universal iOS/Android/web components without a black-box dependency. Main tradeoffs: no versioned upgrade path (you maintain the copied code), it requires the NativeWind/Tailwind toolchain, and the project is younger and community-run — plus note the recent maintainer transfer to the founded-labs org.*

- **First released:** 2023 (Dec 2023, originally by Zach Nugent / mrzachnugent)
- **Latest version:** CLI v0.7.1 (Aug 2026); the project had a major v1.0 rewrite/relaunch under the founded-labs org
- **Maintenance:** Active. Pushed 2026-07-02; ~17 open issues; recently relaunched under founded-labs with a v1.0 and registry-driven CLI. Community-driven (Zach Nugent + founded-labs).
- **Weekly downloads:** N/A as a component library (copy-paste). The @react-native-reusables/cli helper sees ~8,000/week; underlying styling engine NativeWind sees ~1.58M/week (Aug 2026).
- **GitHub stars:** ~8,600 (founded-labs/react-native-reusables). NOTE: repo was transferred from mrzachnugent → founded-labs org (same repo/star count; the mrzachnugent URL now redirects).
- **License:** MIT
- **Component count:** ~55+ universal components/blocks and growing (Accordion, Alert Dialog, Avatar, Button, Card, Checkbox, Dialog, Dropdown Menu, Popover, Select, Tabs, Toggle, Tooltip, etc.), tracking the shadcn/ui set.
- **Styling approach:** NativeWind v4 (Tailwind CSS for React Native) — utility classes compiled to RN styles; CSS-variable-style design tokens via a Tailwind theme with light/dark. Zero runtime style library beyond NativeWind; you own the component source.
- **Headless?:** Partial — components come pre-styled with NativeWind, but are layered on unstyled headless behavior primitives (@rn-primitives on native, Radix on web), and since you copy the source you can strip/replace styles freely.
- **RSC / app-router:** N/A on native; on web the components are client-side (NativeWind + interactive primitives require client rendering), so not RSC-oriented.
- **Bundle (min):** No single install to measure — copy-paste model. Bundle impact = only the components you copy + shared deps. The @react-native-reusables/cli dev tool unpacks to ~1.96 MB but is a scaffolder, not shipped.
- **Bundle (gzip):** N/A as a package — SCOPE: this is a shadcn-style copy-paste-source model, so there is no npm barrel to size. Effective size is per-component (each is a small source file) plus underlying deps: NativeWind (Tailwind runtime for RN), individual @rn-primitives/* packages (small, behavior-only), class-variance-authority, tailwind-merge, clsx, and Lucide icons. Because code lives in your repo and is tree-shaken by your own bundler, incremental cost per component is small.
- **Tree-shakeable:** Inherently — you only include the component files you copy; underlying primitive packages are per-component ESM.
- **Key dependencies:** NativeWind v4, @rn-primitives/* (native accessibility/behavior primitives; Radix UI on web), class-variance-authority, tailwind-merge, clsx, lucide-react-native icons, tailwindcss. Peers: react, react-native, and react-native-web for web. Universal (iOS/Android/web).
- **Peer deps:** react, react-native, react-native-web (web), nativewind, tailwindcss (project-level).
- **Accessibility:** Built on @rn-primitives / Radix which provide roles, focus and keyboard/screen-reader behavior; a11y is inherited from those headless primitives.
- **TypeScript:** First-class — all components are TypeScript source you own.
- **Notable features:** The RN answer to shadcn/ui: you own the code, full customization, universal iOS/Android/web, NativeWind theming/dark mode, CLI `npx @react-native-reusables/cli@latest add <component>`, registry system, starter templates.
- **Architectural patterns:** Copy-paste-source model (shadcn/ui for React Native) delivered via a CLI + component registry (metadata: deps, files, type); primitive-layering (unstyled behavior primitive + NativeWind styling on top); polymorphic asChild composition (from Radix/@rn-primitives); class-variance-authority variants; Tailwind design-token theme with dark mode; universal RN+web.
- **Build tooling:** No build/publish of components — CLI (tsup-built) fetches source from a registry into your project; styling compiled by NativeWind's Babel/Metro plugin.
- **Confidence:** high on GitHub stars/license/CLI version and the copy-paste model; medium on exact component count (registry grows); downloads deliberately reported as N/A/CLI-only since the copy-paste model makes npm downloads unrepresentative.

#### Ionic React

*Ionic React is a mature, web-component-based hybrid mobile UI framework (React bindings over the Stencil-built @ionic/core) whose components adapt their look to iOS or Material at runtime, styled entirely through CSS variables. Best fit for hybrid/PWA apps (typically with Capacitor) targeting both platforms with one web codebase. Main tradeoffs: it is a web/DOM approach (not true native rendering like RN), the barrel gzip looks large though components lazy-load, and the web-component model is client-only and not RSC-friendly.*

- **First released:** 2019 (Ionic React GA with Ionic v4/v5); Ionic Framework itself 2013
- **Latest version:** 8.8.17 (Aug 2026)
- **Maintenance:** Active, backed by Ionic (OutSystems). Pushed 2026-08-10; ~627 open issues across the monorepo. Mature, steady v8.8.x line.
- **Weekly downloads:** ~125,000/week for @ionic/react (Aug 2026)
- **GitHub stars:** ~52,600 (ionic-team/ionic-framework — the whole multi-framework repo; highest in this batch)
- **License:** MIT
- **Component count:** ~100 components (IonButton, IonCard, IonList, IonModal, IonTabs, IonSegment, IonInput, IonDatetime, IonRefresher, IonReorder, etc.)
- **Styling approach:** CSS + CSS custom properties (design tokens); NO CSS-in-JS. Components are Stencil-built web components styled with Shadow DOM + CSS variables; adaptive iOS vs Material Design look chosen at runtime via `mode`. Theming is entirely CSS-variable driven.
- **Headless?:** No — fully styled, platform-adaptive (iOS/Material) components.
- **RSC / app-router:** Weak/No — components are web components requiring the DOM and are client-only ('use client'); not designed for React Server Components or SSR streaming. Works inside Next.js but only client-rendered.
- **Bundle (min):** Full @ionic/react barrel ≈ 1.15 MB minified (bundlephobia; pulls in @ionic/core web components + ionicons). @ionic/react wrapper npm unpacked ≈ 0.98 MB (bulk is @ionic/core).
- **Bundle (gzip):** SCOPE MATTERS: full @ionic/react barrel ≈ 230 KB gzip (bundlephobia, entire component set + @ionic/core). This OVERSTATES real cost because @ionic/core web components are lazy-loaded at runtime — only the components you actually render are fetched/defined, so a typical app ships far less. There is no simple per-component npm import to size (the wrapper re-exports all of @ionic/core); the practical figure is 'a few KB per lazily-loaded component' on top of the framework core.
- **Tree-shakeable:** Partial — the React wrapper imports the full component set, but @ionic/core custom elements are lazy-loaded on demand at runtime, achieving a similar effect to tree-shaking for shipped JS.
- **Key dependencies:** @ionic/core (Stencil web-component library), ionicons (^8), tslib. Peers: react >=16.8.6, react-dom >=16.8.6. Routing via @ionic/react-router (React Router). Pairs with Capacitor for native.
- **Peer deps:** react >=16.8.6, react-dom >=16.8.6 (works with React 18/19).
- **Accessibility:** Components follow WAI-ARIA patterns with roles/keyboard support baked into @ionic/core; generally solid, platform-adaptive a11y.
- **TypeScript:** First-class; types shipped; Stencil generates typed React bindings.
- **Notable features:** Adaptive iOS/Material styling from one codebase, ~100 components, Capacitor native runtime, PWA support, life-cycle events, gesture/animation utilities, framework-agnostic core shared with Angular/Vue.
- **Architectural patterns:** Web-component-based (behavior/UI implemented in @ionic/core via Stencil) with thin generated React wrapper components (primitive-layering: framework-agnostic WC core + per-framework bindings); adaptive `mode` styling (iOS vs md) = a runtime design-variant system; CSS-variable design tokens (no CSS-in-JS); web-component slots for composition; hooks for imperative UI (useIonModal, useIonToast, useIonAlert, useIonRouter); lazy-loaded custom elements.
- **Build tooling:** @ionic/core built with Stencil (compiles to lazy-loaded web components + generated framework bindings); @ionic/react ships as the React binding layer.
- **Confidence:** high on version/stars/downloads/deps/bundle (registry, GitHub, and bundlephobia all verified); medium on the 'real shipped size' framing since lazy-loading makes the single number approximate.

#### Framework7 React

*Framework7 React combines React with the mature Framework7 mobile framework to build app-like hybrid/PWA experiences, offering an exceptionally broad iOS + Material (+ Aurora desktop) themed widget set and a built-in router/navigation system out of the box. Best fit for hybrid/PWA apps that want a complete app framework (not just components) with an authentic native look. Main tradeoffs: it is the most niche here (~5.5k weekly downloads), the core framework runtime is always-on so it is less tree-shakeable, the React bindings need the separate framework7 core install, and it is a web/DOM approach rather than native rendering.*

- **First released:** 2017 (framework7-react bindings); Framework7 core 2014
- **Latest version:** 9.1.2 (Aug 2026)
- **Maintenance:** Active but small-team (primarily Vladimir Kharlampidi). Pushed 2026-07-28; ~242 open issues. Steady v9.x line.
- **Weekly downloads:** ~5,500/week for framework7-react (much smaller/niche than the others in this batch)
- **GitHub stars:** ~18,700 (framework7io/framework7 — the whole framework, all bindings)
- **License:** MIT
- **Component count:** ~150+ components/widgets (very broad: List, Card, Sheet, Popup, Popover, Actions, Calendar, Picker, Swiper, VirtualList, Messages, Photo Browser, Tabs, Panel, etc.)
- **Styling approach:** Plain CSS with CSS custom properties (design tokens); NO CSS-in-JS. Ships full iOS, Material (md), and Aurora (desktop) theme stylesheets; theme chosen at init. Styling is framework-owned CSS you customize via CSS variables/SCSS.
- **Headless?:** No — a full, heavily-styled mobile UI framework with three built-in visual themes.
- **RSC / app-router:** No — a client-side DOM framework with its own router/runtime; not RSC/SSR-streaming oriented (targets SPA/PWA/hybrid).
- **Bundle (min):** framework7-react React bindings ≈ 132 KB minified (bundlephobia). The framework7 core it depends on ≈ 255 KB minified. framework7-react npm unpacked ≈ 0.38 MB (core is the larger companion install).
- **Bundle (gzip):** SCOPE MATTERS: framework7-react bindings alone ≈ 34 KB gzip (bundlephobia, 0 npm deps because it treats `framework7` as external). The real footprint requires the companion `framework7` core ≈ 69 KB gzip (includes Swiper, dom7, etc.). Combined baseline ≈ ~100 KB+ gzip, plus the theme CSS. It is framework-style (import the app + components as a whole) rather than finely tree-shakeable per widget, though components can be imported individually.
- **Tree-shakeable:** Partial — components are individually importable, but the framework core (router, event system, Swiper) is effectively always-on, limiting shake-ability versus a pure component lib.
- **Key dependencies:** framework7-react has empty runtime deps/peers in its manifest and expects the companion `framework7` core installed alongside it. framework7 core deps: swiper, dom7, htm, ssr-window, path-to-regexp, skeleton-elements. Pairs with Cordova/Capacitor for native packaging.
- **Peer deps:** None declared in the manifest; in practice requires react, react-dom, and framework7 (the core) as companion installs.
- **Accessibility:** Basic ARIA/roles on interactive widgets; a11y is less of an explicit selling point than react-native-paper or the headless-primitive libraries.
- **TypeScript:** Ships TypeScript type definitions; TS-friendly though the core is authored in JS.
- **Notable features:** Three platform themes (iOS, Material, Aurora desktop), built-in router/navigation, huge widget set, Swiper integration, PWA + Cordova/Capacitor packaging; also offers Vue/Svelte/vanilla bindings from the same core.
- **Architectural patterns:** Full mobile app framework (not just components): React bindings wrap the framework7 DOM core; multi-theme design-variant system (iOS / Material / Aurora) via CSS + tokens; built-in router and page/navigation system; component props API (limited compound patterns) plus imperative APIs (f7.dialog, f7.sheet); CSS-variable design tokens; PWA/hybrid-first.
- **Build tooling:** Rollup-based builds; ships ESM/CJS + theme CSS; official CLI/starter templates for app scaffolding.
- **Confidence:** high on version/stars/downloads/license and bundlephobia sizes for both the bindings and core; medium on the combined 'real footprint' figure since it depends on which theme/components are shipped.

#### NativeWind

*NativeWind is the de-facto way to use Tailwind CSS utility classes in React Native, and crucially it is a STYLING ENGINE, not a component set — it ships zero components. It compiles Tailwind AOT (real Tailwind compiler + lightningcss via react-native-css-interop) into RN StyleSheet on native and CSS on web, keeping only a minimal reactive runtime, which makes it fast and truly cross-platform. Best fit: teams that want Tailwind's utility workflow across iOS/Android/web from one codebase, or as the styling backbone under kits like gluestack v3 and RN Reusables; main tradeoffs are the extra Babel/Metro build wiring, dependence on react-native-reanimated for animations, and that v4.2.6 is still pinned to Tailwind v3 (Tailwind v4 support lives in the not-yet-production v5 preview).*

- **First released:** 2022 (repo created April 2022; grew out of the earlier tailwind-react-native-classnames / 'tailwindcss-react-native' work by Mark Lawlor)
- **Latest version:** 4.2.6 (stable, targets Tailwind CSS v3). v5 is in public preview and targets Tailwind CSS v4 with CSS-first @theme config; v5 is pre-release, not recommended for production as of 2026.
- **Maintenance:** Active. Last commit 2026-07-17; maintained by Ronin Software (Mark Lawlor / Dan Stepanov). v5 preview in active development. ~64 open issues. Not archived.
- **Weekly downloads:** ~1.58 million/week (npm, week ending 2026-08-08); ~6.26M in the trailing 30 days
- **GitHub stars:** ~8,050 (8.1k), plus ~401 forks
- **License:** MIT
- **Component count:** 0 — N/A. NativeWind is explicitly NOT a component library; it ships no UI components. It is the styling engine that component kits (gluestack v3, React Native Reusables, NativeWindUI) build on top of.
- **Styling approach:** Tailwind CSS utility classes via a `className` prop, compiled AHEAD-OF-TIME. Uses the real Tailwind CSS compiler + lightningcss (through react-native-css-interop) at build/Metro time to turn utilities into the best style primitive per platform — RN StyleSheet.create on native, CSS StyleSheet on web (React Native Web). Effectively zero-runtime for the static styles; only a minimal runtime remains to apply reactive/dynamic styles (dark mode, media/container queries, orientation, pseudo states, CSS variables).
- **Headless?:** N/A — it is a styling engine, not a component library. It ships neither components nor any opinionated visual design; styling is fully driven by your tailwind.config.js / @theme tokens.
- **RSC / app-router:** N/A in the React Native context (no React Server Components on native). On web it targets React Native Web via Metro/Expo rather than a Next.js app-router/RSC pipeline; it is not designed as a Next.js RSC styling solution.
- **Bundle (min):** No representative single-component number exists (no components shipped). Install/unpacked footprint (npm registry unpackedSize, NOT gzipped bundle): nativewind ~419 KB unpacked (146 files); its core dependency react-native-css-interop ~996 KB unpacked (bundles lightningcss binaries + Babel tooling used at build time). These are on-disk install sizes, not what ships in the app binary.
- **Bundle (gzip):** Not meaningfully expressible as a browser gzip figure — this is a React Native build tool, not a web bundle, and bundlephobia returns 429/cannot build it (native lightningcss + Babel deps). SCOPE CAVEAT: most of the package runs at BUILD time (Tailwind compiler + lightningcss), so it does not ship to the app. The runtime added to the app bundle is the 'minimal runtime' inside react-native-css-interop — on the order of a few KB to low-tens-of-KB gzipped, and there is no 'single component' import to measure because it exports no components. Confidence low on any precise gzip number.
- **Tree-shakeable:** package.json sets sideEffects:false, but tree-shaking is largely moot: styling is resolved at build time by the Tailwind compiler (which purges unused utilities), and only a small runtime ships. Distributed as CommonJS (main: dist/index.js).
- **Key dependencies:** react-native-css-interop@0.2.6 (the actual build-time compiler + minimal runtime core — pulls in lightningcss ~1.27, @babel/traverse, @babel/types, @babel/helper-module-imports, semver), plus debug and comment-json. The Tailwind CSS compiler itself is a peer dependency. Animations/transitions delegate to react-native-reanimated (peer).
- **Peer deps:** tailwindcss >3.3.0 (nativewind's own peer). Via react-native-css-interop the effective peers are: react >=18, react-native * , tailwindcss ~3, and react-native-reanimated >=3.6.2 (required for animations/transitions). Node >=16. Works with Expo (SDK 54 era for v4.1 quickstart) and bare RN.
- **Accessibility:** N/A — as a styling engine it adds no components and therefore no a11y semantics; accessibility comes from whatever RN components you apply classes to. It does surface interaction-state variants (hover/focus/active) and parent-state `group` modifiers, but these are style hooks, not ARIA/focus management.
- **TypeScript:** First-class TypeScript. Ships type declarations (dist/index.d.ts). Auto-generates a nativewind-env.d.ts to add the `className` prop to RN component types; generation can be disabled via withNativeWind(config, { disableTypeScriptGeneration: true }).
- **Notable features:** Cross-platform (iOS, Android, web via RN Web, plus Windows/macOS RN targets) with per-platform style backend; dark mode; CSS variables/custom properties; media queries; container queries (container-type & style-based container queries not supported); animations & transitions (via Reanimated); pseudo classes (hover/focus/active) on compatible components; parent-state `group`/`group/<name>` modifiers and children styles; rem units; Tailwind theme() functions and nested functions; React 18 Suspense; arbitrary values/classes; custom CSS. Serves as the styling backbone under gluestack v3 and React Native Reusables.
- **Architectural patterns:** AOT-compiled utility styling via a Metro transformer + Babel preset. Uses jsxImportSource: 'nativewind' so JSX is auto-wired to remap `className` -> `style`. Core interop API: cssInterop() and remapProps() to teach the engine how to map className/utility props onto style (and other props) of custom or third-party components — the extensibility primitive. Design-token system driven by tailwind.config.js (v4) / @theme + CSS variables. Primitive-layering model: NativeWind is the behavior/styling primitive that higher-level component libraries (gluestack v3, RN Reusables, NativeWindUI) layer styled components on top of. Minimal-runtime reactive layer (not pure zero-runtime) applies dark mode, media queries, container queries, orientation, rem units, pseudo/parent-state (`group`) styles at runtime. No compound-component or render-prop API of its own — it is infrastructure, not components.
- **Build tooling:** Built with TypeScript (tsc) and shipped as CommonJS. Consumer-side it plugs into the RN/Expo build: a Babel preset (jsxImportSource + className transform) plus a Metro config wrapper (withNativeWind) that runs the Tailwind CSS compiler and lightningcss to produce platform-native styles at build time.
- **Confidence:** high on version, license, stars, downloads, dependencies, maintenance and architecture (verified via npm registry, GitHub API and README); low on any precise bundle-size gzip figure — bundlephobia is rate-limited/unable to build the package and gzip size is not a meaningful metric for a build-time React Native tool (sizes given are npm unpacked install sizes, clearly scoped).

---

### Styling engines & token primitives (2)

#### Theme UI

*A constraint-based, token-driven theming library using the `sx` prop and Emotion runtime CSS-in-JS — the spiritual successor to styled-system/Rebass for building your own themeable design system with first-class color modes. Best fit: React apps (often Gatsby/MDX) that want a small, flexible token+sx styling layer. Main tradeoffs: runtime CSS-in-JS overhead and weak React Server Components compatibility, plus declining momentum versus zero-runtime alternatives.*

- **First released:** 2019 (spiritual successor to Rebass/styled-system)
- **Latest version:** 0.17.4
- **Maintenance:** Maintained but slow/mature cadence (v0.17.x; last repo push mid-2026, releases every few months). Mindshare has cooled as the ecosystem moves toward zero-runtime styling and RSC-friendly approaches (Tailwind, vanilla-extract, Panda).
- **Weekly downloads:** ~71k/week (npm API, week of 2026-08-02)
- **GitHub stars:** ~5.4k (system-ui/theme-ui)
- **License:** MIT
- **Component count:** ~30 layout/primitive components in @theme-ui/components (Box, Flex, Grid, Button, Card, Input, etc.), though usage is sx-prop-first rather than component-first
- **Styling approach:** Runtime CSS-in-JS built on Emotion, driven by the `sx` prop and a constraint-based `theme` object (design tokens/scales). Values in sx reference theme scales (space, colors, fonts, etc.). Not zero-runtime.
- **Headless?:** partial/other — it's a styling primitive + theming system rather than a set of finished UI widgets; the small component set is minimal and unopinionated
- **RSC / app-router:** Poor fit for React Server Components — Emotion runtime CSS-in-JS requires client rendering ('use client'); no first-class RSC/streaming story. This is a notable limitation in modern Next.js App Router setups.
- **Bundle (min):** ~27 KB minified for the core `theme-ui` package (bundlephobia); adding @theme-ui/components and Emotion increases the real footprint
- **Bundle (gzip):** ~8.8 KB gzipped for the core `theme-ui` entry. SCOPE CAVEAT: this excludes the required Emotion runtime peer (@emotion/react, ~7-8 KB gzip) and @theme-ui/components; a realistic app pays theme-ui core + Emotion runtime (CSS-in-JS is generated at runtime).
- **Tree-shakeable:** yes — ESM, sideEffects:false; sub-packages (@theme-ui/core, /components, /color-modes) are separately importable
- **Key dependencies:** @emotion/react (runtime CSS-in-JS engine) and Theme UI's own scoped packages: @theme-ui/core, @theme-ui/css, @theme-ui/components, @theme-ui/color-modes, @theme-ui/global, @theme-ui/theme-provider
- **Peer deps:** react >=18, @emotion/react >=11.1.1 (Emotion is a required peer)
- **Accessibility:** Neutral — it's a styling/token layer, so it doesn't add ARIA/keyboard behavior; accessibility depends on the markup/components you build. Color-mode support helps with theming but not semantics.
- **TypeScript:** yes — types shipped; Theme type describes the token spec
- **Notable features:** sx prop, theme-spec design tokens/scales, built-in color modes (dark mode) with useColorMode, variants system, MDX theming, ThemeProvider. Framework for building your own themeable design system rather than a ready-made widget kit.
- **Architectural patterns:** Constraint-based DESIGN-TOKEN system implementing the System UI 'Theme Spec': a single `theme` object of scales consumed through the `sx` prop (values are indices/keys into scales) via a custom JSX pragma. Runtime CSS-in-JS (Emotion). ThemeProvider context; first-class color modes (light/dark/custom) with useColorMode hook; polymorphic-ish styling of any element via sx; deep MDX integration for styling markdown. Successor in spirit to styled-system + Rebass (same author lineage).
- **Build tooling:** Monorepo of scoped ESM/CJS packages (historically microbundle); ships ESM with sideEffects:false
- **Confidence:** high on version/license/downloads/deps/peers and architecture; medium on the exact real-world bundle footprint (core figure is exact but excludes Emotion + components)

#### Rebass

*A minimal, highly-composable set of themeable React style primitives (Box/Flex/Text/Button…) built on styled-system and emotion; historically important as the seed of the styled-system/Theme UI/early-Chakra token lineage. Best fit only for legacy styled-system codebases or nostalgic minimalists — for new work it is effectively deprecated, provides zero accessibility/behavior, and its runtime CSS-in-JS model is out of step with the RSC/zero-runtime era.*

- **First released:** 2015
- **Latest version:** 4.0.7
- **Maintenance:** Stale / effectively legacy. Last repo push was July 2023; v4.0.7 is years old. No React 18/19 modernization. The whole styled-system / Theme UI lineage it seeded is itself dormant (author Brent Jackson moved on). Still installed as a transitive/legacy dep, hence non-trivial downloads.
- **Weekly downloads:** ~25,000 (npm, Aug 2026)
- **GitHub stars:** ~7,900 (rebassjs/rebass)
- **License:** MIT
- **Component count:** ~30 (Box, Flex, Text, Heading, Button, Card, Link, Image, Badge, etc.; layout primitives Box/Flex come from its reflexbox dependency; form controls live in the separate @rebass/forms package)
- **Styling approach:** Runtime CSS-in-JS via styled-system on top of emotion (@emotion/styled) — styles are generated at runtime from a theme object and style props. Zero shipped stylesheet; everything is JS-driven.
- **Headless?:** no
- **RSC / app-router:** None. Runtime CSS-in-JS (emotion/styled) means components are client-only; not usable as React Server Components without a client boundary.
- **Bundle (min):** ~40.1 kB minified (whole-library barrel, Bundlephobia v4.0.7). Single-component scope is much smaller but the styled-system core is shared and unavoidable.
- **Bundle (gzip):** ~14.3 kB gzip (40.1 kB minified) for the whole `rebass` barrel import per Bundlephobia (v4.0.7, 1 dependency: reflexbox). A single component (e.g. Button) is a few kB, but the shared styled-system/emotion machinery dominates and is pulled in regardless. NOTE: this excludes the emotion runtime the host app must also ship.
- **Tree-shakeable:** Partial. Ships ESM (module field) so bundlers can tree-shake, but it is a small monolithic set of primitives built on a shared styled-system core, so savings are limited.
- **Key dependencies:** reflexbox (its own Box/Flex layout primitives, emotion-based) is the only direct dependency; relies on @emotion/react + @emotion/styled and styled-system at runtime (peer/implicit).
- **Peer deps:** Historically expects React and a CSS-in-JS engine (emotion or styled-components) in the host app; the published peerDependencies are loose/unspecified. Practically React 16.8+.
- **Accessibility:** Minimal/none by design. Rebass is a thin styling primitive layer — it renders plain HTML elements and adds no ARIA, focus management, or interaction behavior. Accessibility is entirely the consumer's responsibility.
- **TypeScript:** Not first-class. Ships as JS; community types via DefinitelyTyped (@types/rebass). Types are partial and unmaintained.
- **Notable features:** Theme-object driven design tokens (space/color/fontSizes scales), responsive array syntax for props (e.g. width={[1, 1/2, 1/4]}), `variant` prop resolving named styles from theme.variants, polymorphic `as` prop, full Theme UI theme-spec compatibility. Foundational to the styled-system → Theme UI → early-Chakra design-token lineage.
- **Architectural patterns:** Styling primitives / design-token system; theme-spec object; responsive-array props; `variant` prop pattern (named style lookups from theme); polymorphic `as` prop; primitive-layering (styled-system behavior atop emotion). No compound components, no render props, no hooks, no headless behavior.
- **Build tooling:** Classic microbundle/Rollup-style build shipping CJS + ESM. Runtime CSS-in-JS (not zero-runtime).
- **Confidence:** high

---

### Novelty / aesthetic niches (10)

#### Cult UI

*A free, MIT, shadcn-compatible registry of ~20+ polished Framer-Motion + Tailwind components with a strong texture/visual-effect signature (Dynamic Island, Texture Cards, animated buttons) plus AI-pattern pieces, installed by copy-paste or the shadcn CLI. Best fit: teams already on shadcn/Tailwind who want higher-craft, animated 'design-engineer' components that inherit their existing theme. Main tradeoffs: it's a copy-paste kit (no versioned package/updates, you own each copy), the free set is small, and the fuller catalog (more components + marketing blocks) sits behind paid Cult Pro.*

- **First released:** 2024 (repo nolly-studio/cult-ui created 2024-05-28)
- **Latest version:** N/A (rolling registry, no semver package)
- **Maintenance:** Actively maintained by nolly-studio (Jordan Gilliam) — recent commits into mid-2026 (~July 2026 push), growing star count (~6.0k), added agent/skills tooling.
- **Weekly downloads:** N/A (no npm package)
- **GitHub stars:** ~6.0k (nolly-studio/cult-ui)
- **License:** MIT (free tier); Cult Pro is a separate commercial product
- **Component count:** ~21-24 free components (21st.dev lists ~20-21) — e.g. Dynamic Island, Texture Card, Shift Card, Bg Animate Button, Animated Number, Texture Overlay, Toolbar. Cult Pro (paid) adds 58+ components and 129+ marketing blocks/templates.
- **Styling approach:** Tailwind CSS utility classes + Framer Motion (Motion) for animation; shadcn-compatible so it consumes YOUR CSS-variable design tokens/theme. cn() (clsx + tailwind-merge) for class merging. Zero-runtime styling, JS-runtime animation.
- **Headless?:** No — richly styled, texture/effect-heavy components; but because it's shadcn-compatible it inherits your theme tokens rather than hard-coding a palette.
- **RSC / app-router:** Animated/interactive components are client components ('use client', Motion + Radix) used at a client boundary in the Next.js app router; not Server Components.
- **Bundle (min):** Representative component ≈ small JSX + shared motion (~132 KB min barrel, tree-shaken) + any Radix primitive it wraps. Texture/number components add little beyond Motion.
- **Bundle (gzip):** No single library bundle (copy-paste). Shared cost is Framer Motion / motion ~44 KB gzip barrel (tree-shakeable; less with LazyMotion) plus cn util (clsx + tailwind-merge) ~9 KB gzip; components that build on shadcn/Radix primitives additionally pull the relevant @radix-ui package(s). Per-component source is small; you ship only what you add.
- **Tree-shakeable:** Yes by construction — per-component copy-paste; motion and any Radix deps are ESM/tree-shakeable.
- **Key dependencies:** framer-motion / motion (animation), Tailwind CSS, clsx + tailwind-merge, shadcn/ui + @radix-ui primitives (for interactive components); some effects use canvas/WebGL.
- **Peer deps:** React 18/19, Tailwind CSS, framer-motion/motion, and (for some) shadcn/Radix primitives + clsx/tailwind-merge. Installed as your own deps, not npm peers.
- **Accessibility:** Moderate — interactive pieces built on shadcn/Radix inherit solid a11y; purely decorative/texture effects carry little a11y surface.
- **TypeScript:** Yes — TypeScript source (repo primary language TS); typed components come with the pasted source.
- **Notable features:** Design-engineer-focused, texture- and visual-effect-heavy (Texture Card/Overlay, Dynamic Island, Shift Card, Bg Animate Button), plus AI-pattern components; drop-in shadcn compatibility so components adopt your existing theme. Free/MIT with a paid Cult Pro (extra components + marketing blocks/templates).
- **Architectural patterns:** Copy-paste-source / shadcn-CLI registry model. Framer-Motion-driven animation (spring physics, layout animations, AnimatePresence). shadcn/Radix-compatible: consumes the design-token (CSS-variable) system of your shadcn theme — so it layers styled+animated components on top of Radix behavior where applicable (primitive-layering). Client components ('use client'). Compound-component and cn() token-merge patterns consistent with shadcn conventions.
- **Build tooling:** No consumer build/publish step — TSX source compiled in your app; repo serves a shadcn-compatible registry (and even ships AI/agent 'skills' for generating components).
- **Confidence:** medium — stars, license, repo age/last-push, shadcn compatibility and dependency stack are verified; the free-vs-Pro component counts are approximate and per-component sizes are derived from dependencies rather than a published bundle.

#### Magic UI

*The canonical free animated-effects layer for shadcn/ui (150+ components built on React, Tailwind and Motion), aimed at giving landing pages 'wow' factor via copy-paste. Best fit: marketing/landing surfaces and product hero sections. Main tradeoff: decorative rather than accessible primitives, and each animated piece adds Motion (and sometimes heavier deps) to your bundle as client components.*

- **First released:** 2023
- **Latest version:** N/A — rolling registry (unversioned). Repo last pushed 2026-08-09.
- **Maintenance:** Very active — repo last pushed 2026-08-09; large community, frequent additions.
- **Weekly downloads:** N/A — no npm package (copy-paste distribution).
- **GitHub stars:** ~21.8k (magicuidesign/magicui, 21,847 as of 2026-08) — the most-starred animation layer in the shadcn ecosystem.
- **License:** MIT for the open-source core; Magic UI Pro (50+ landing blocks/templates) is a paid one-time tier (~$199).
- **Component count:** 150+ animated components and effects.
- **Styling approach:** Tailwind CSS + shadcn CSS-variable tokens for styling; Motion (formerly Framer Motion) for animation. Some effects use raw canvas/DOM/SVG. Zero-runtime styling (Tailwind); animation is the JS runtime cost.
- **Headless?:** no — ships fully styled, animated components/effects. You own and can edit the source, but they are decorative components, not headless behavior primitives.
- **RSC / app-router:** Next.js app-router compatible; animated components are Client Components ('use client') due to Motion. Purely CSS/SVG effects can be server-rendered.
- **Bundle (min):** N/A (copy-paste). Reference: Motion ~136KB min / framer-motion ~184KB min before tree-shaking.
- **Bundle (gzip):** N/A as a package — per-component you paste. Dominant shared runtime is Motion ~45KB gzip (framer-motion ~61KB gzip); Tailwind ~0 runtime. Some effects pull extra deps (e.g. a globe uses cobe/three, which is much heavier ~100KB+ gzip) so cost is very component-dependent.
- **Tree-shakeable:** N/A (copy-paste) — only pasted components are bundled.
- **Key dependencies:** React, Tailwind CSS, Motion (framer-motion), clsx + tailwind-merge, class-variance-authority, lucide-react; individual effects may add deps like cobe (globe) or canvas-confetti.
- **Peer deps:** React 18/19 (client components), Tailwind CSS. No fixed peer manifest — it is source you own.
- **Accessibility:** Limited by design — these are decorative/marketing effects (marquees, beams, particles, kinetic text). Accessibility is not the focus, unlike Radix/Reka/Kobalte primitive libraries.
- **TypeScript:** Yes — components ship as TypeScript (.tsx) source.
- **Notable features:** Marquee, bento grid, animated beam, border beam, particles, ripple, meteors, terminal animation, kinetic/animated & number-ticker text, dock, animated globe; Pro tier adds landing-page blocks and full templates.
- **Architectural patterns:** Copy-paste-source / you-own-the-code via shadcn registry + CLI. Animation-first 'effects' library rather than primitive/headless behavior lib. Uses shadcn design tokens (CSS variables). Little compound-component/context machinery — most items are self-contained animated components.
- **Build tooling:** Distributed as a shadcn JSON registry consumed by the shadcn CLI; Next.js docs/marketing site. No consumer-facing bundle.
- **Confidence:** medium — stars, license, repo activity and 150+ count are verified; bundle figures are estimates inherent to copy-paste (upstream Motion size verified).

#### Aceternity UI

*A copy-paste, animation-forward Tailwind + Motion collection built for dramatic marketing surfaces — hero sections, landing pages, portfolios — with signature effects like aurora backgrounds, spotlights and 3D cards. Best fit: shipping a high-impact landing page fast via the shadcn CLI. Main tradeoffs: it's presentation/animation-first (thin accessibility, heavy Motion/occasionally three.js weight per effect), there's no versioned package or update channel (you own each pasted copy), and the richest templates are paid.*

- **First released:** ~2023 (creator says he has built it over roughly 4 years; site matured 2023-2024)
- **Latest version:** N/A (rolling registry, no semver package). A stub `aceternity-ui@0.1.0` exists on npm but is not the real distribution.
- **Maintenance:** Actively developed by Manu Arora (manuarora700); frequent new components and templates; commercial Pro tier funds it. Distribution is site/registry-driven rather than a GitHub-release cadence.
- **Weekly downloads:** N/A (no npm package)
- **GitHub stars:** N/A / unverified — there is no single canonical high-star OSS repo (the github.com/aceternity org has only ~2 repos; the library lives on the website registry). Third-party mirrors exist. Popularity is better shown by traffic (~200k unique visitors/month per the creator) than by stars.
- **License:** Free components are open/MIT-style to use and own; premium templates/blocks are commercial (Aceternity Pro / All-Access, one-time payment).
- **Component count:** ~70-85 free components (21st.dev lists ~85), plus 200+ items total when counting Pro templates, blocks and landing-page sections.
- **Styling approach:** Tailwind CSS utility classes + Motion (Framer Motion) for animation. Class merging via cn() = clsx + tailwind-merge. Zero-runtime styling (Tailwind), animation is JS-runtime via Motion.
- **Headless?:** No — highly styled, opinionated, animation-forward components (aurora backgrounds, spotlights, 3D cards, background beams).
- **RSC / app-router:** Components are client components ('use client', they rely on Motion/browser APIs); they slot into the Next.js app router at a client boundary rather than rendering as Server Components.
- **Bundle (min):** Representative single component ≈ its own small JSX + shared motion (~132 KB min barrel, tree-shaken by your bundler). A basic animated Button adds little beyond motion + tailwind-merge; a WebGL globe/3D card adds three.js-scale weight.
- **Bundle (gzip):** No single library bundle (copy-paste). Weight is per-component and dominated by shared deps: motion (framer-motion) ~44 KB gzip barrel (tree-shakeable; ~18-30 KB with LazyMotion) is the common cost; cn util (clsx + tailwind-merge) ~9 KB gzip. Heavy 3D/canvas effects additionally pull three.js + @react-three/fiber (~120-160 KB+ gzip). You ship ONLY the components you paste in.
- **Tree-shakeable:** Yes by construction — you only include components you copy; underlying motion/three are ESM.
- **Key dependencies:** motion / framer-motion (core animation), Tailwind CSS, clsx + tailwind-merge (cn util); optionally three.js + @react-three/fiber/drei for 3D effects.
- **Peer deps:** React 18/19, Tailwind CSS, motion (framer-motion); some components need three, @react-three/fiber, @react-three/drei, or @tabler/icons-react. Installed as your own deps, not npm peers.
- **Accessibility:** Weak-to-moderate — the focus is dramatic visual impact, not ARIA/keyboard semantics; many effects are decorative. Expect to add a11y yourself for interactive uses.
- **TypeScript:** Yes — components are authored in TypeScript (Next.js/React + TS), types come with the pasted source.
- **Notable features:** Maximum-impact marketing effects: aurora/beams backgrounds, spotlight, sparkles, 3D/rotating cards, bento grids, timelines, scroll reveals, WebGL globe. shadcn-CLI + MCP-server installable. Freemium: free components + paid Pro templates/blocks (All-Access one-time).
- **Architectural patterns:** Copy-paste-source model delivered through the shadcn CLI registry (registry JSON per component). Hooks-first React with heavy Framer Motion (useScroll, useTransform, useMotionValue, AnimatePresence). Client components ('use client'). Tailwind styling + cn() token merging. Not built on a headless primitive layer — these are self-contained visual/animation components aimed at marketing pages and hero sections rather than accessible app widgets.
- **Build tooling:** No build/publish pipeline for consumers — TSX source compiled in your app; the site serves a shadcn-compatible registry.
- **Confidence:** low — distribution model, tech stack and component families are well confirmed, but there is no authoritative npm/star/download telemetry for the library, so counts and any size figures are estimates keyed to its dependencies.

#### Motion Primitives

*A free, MIT, shadcn-style registry of ~40 tasteful Framer-Motion + Tailwind micro-animation primitives — text reveals, animated numbers, docks, spotlights, morphing dialogs — that you copy into a React/Next.js app. Best fit: adding refined, restrained motion accents to an existing shadcn/Tailwind project without hand-rolling Motion. Main tradeoffs: it's a copy-paste kit (no versioned package/updates, you own each copy), coverage is animation snippets rather than a full component system, marketing '110+/155+' counts overstate the official ~40, and 2026 maintenance cadence has slowed.*

- **First released:** 2024 (repo created 2024-07-03); described as beta
- **Latest version:** N/A (rolling registry, no semver package)
- **Maintenance:** Popular (~5.9k stars) but cadence has slowed — last repo push ~March 2026 (several months stale by mid-2026); still usable and unarchived.
- **Weekly downloads:** N/A (no npm package)
- **GitHub stars:** ~5.9k (ibelick/motion-primitives)
- **License:** MIT
- **Component count:** ~40 official components in the ibelick registry (21st.dev lists ~34; docs list ~40: Text Effect/Loop/Morph/Roll/Scramble/Shimmer, Animated Number, Sliding Number, Dock, Spotlight, Glow Effect, Border Trail, Tilt, Magnetic, Morphing Dialog/Popover, Carousel, Infinite Slider, Scroll Progress, In View, Transition Panel, Progressive Blur, Cursor, etc.). CAVEAT: '110+' / '155+' claims come from a third-party fork/website (itsjwill/motion-primitives-website), not the official ibelick registry.
- **Styling approach:** Tailwind CSS utility classes + Motion (Framer Motion) for animation; cn() (clsx + tailwind-merge) for class merging. Zero-runtime styling, JS-runtime animation.
- **Headless?:** No — these are pre-styled animated components (though visually restrained/minimal, meant to be themed with your Tailwind tokens).
- **RSC / app-router:** Client components ('use client', Motion-based) — used at a client boundary within the Next.js app router, not as Server Components.
- **Bundle (min):** Representative component ≈ small JSX + shared motion (~132 KB min barrel, tree-shaken by your bundler). Text-effect/number components add negligible weight beyond Motion.
- **Bundle (gzip):** No single library bundle (copy-paste). Shared cost is motion (framer-motion) ~44 KB gzip barrel (tree-shakeable; less with LazyMotion), plus cn util (clsx + tailwind-merge) ~9 KB gzip. Each component's own source is small on top of that; you ship only what you add.
- **Tree-shakeable:** Yes by construction — per-component copy-paste; motion is ESM and tree-shakeable.
- **Key dependencies:** motion / framer-motion (core), Tailwind CSS, clsx + tailwind-merge.
- **Peer deps:** React 18/19, Tailwind CSS, motion (framer-motion). Installed as your own deps, not npm peers.
- **Accessibility:** Moderate — mostly decorative/text animation, low a11y surface; the interactive ones (dialog/popover) provide basic handling but verify for production.
- **TypeScript:** Yes — TypeScript source (repo primary language TS); types come with pasted components.
- **Notable features:** Curated, tasteful motion primitives (text reveals/scramble/shimmer, animated/sliding numbers, dock, spotlight, magnetic, morphing dialog/popover, progressive blur, scroll progress). By ibelick (Julien Thibeaut). Free/MIT, shadcn-CLI installable, live previews + copy button in docs.
- **Architectural patterns:** Copy-paste-source / shadcn-style registry model. Hooks-first with Framer Motion (AnimatePresence, useInView, useScroll, motion values). Client components ('use client'). Tailwind + cn() token merging. Emphasis on composable text/number/scroll micro-animation primitives rather than full application widgets; not layered on a separate headless behavior lib.
- **Build tooling:** No consumer build/publish step — TSX source compiled in your app; repo ships a small CLI + registry.
- **Confidence:** medium — stars, license, repo age/last-push and dependency stack are directly verified; the exact official component count is approximate and the inflated third-party counts are flagged.

#### Animata

*Animata is a free, MIT-licensed, shadcn-style copy-paste collection of Tailwind + Motion animation/effect components — you paste source into your own repo rather than install a package. Best fit when you want a handful of eye-catching animated widgets without adopting a whole design system; main tradeoff is that there is no versioning, no tree-shaken package size guarantee, minimal accessibility, and animated components drag in the ~35-45KB gz Motion runtime.*

- **First released:** 2024 (repo codse/animata created 2024-06-10)
- **Latest version:** N/A — versionless copy-paste library (no npm release).
- **Maintenance:** active — last pushed 2026-08-05, low open-issue count.
- **Weekly downloads:** N/A (no npm package for the real library).
- **GitHub stars:** ~2.8k (2,772)
- **License:** MIT
- **Component count:** ~60+ hand-crafted animations/effects across categories (cards, text effects, backgrounds, bento grids, widgets, cursors). Exact count not authoritatively published.
- **Styling approach:** Tailwind CSS utility classes (zero-runtime); no CSS-in-JS. Class composition via clsx + tailwind-merge; dark-mode-aware via Tailwind.
- **Headless?:** no — ships fully-styled, opinionated animated visual components/effects, not behavior-only primitives.
- **RSC / app-router:** Animation components are client-side (rely on motion/effects), so they behave as client components ('use client') under the Next.js App Router; the surrounding page can still be RSC.
- **Bundle (min):** Not meaningful as a whole-library figure (copy-paste). Per-component source files are small (often <5KB); real weight comes from `motion` when used.
- **Bundle (gzip):** N/A as a package (copy-paste, per-component). No barrel import exists. A static component pulls only clsx (~0.5KB gz) + tailwind-merge (~7KB gz). Animated components additionally import `motion` (Motion/Framer Motion v12), roughly ~35-45KB gz for the animation runtime, shared once across all animated components. So a single simple effect can be ~1-2KB of your own JS; anything using motion is dominated by that shared runtime. Scope caveat: you only ship what you copy.
- **Tree-shakeable:** N/A — copy-paste means you include only the components you take; no bundler tree-shaking of a package involved.
- **Key dependencies:** motion ^12 (Motion, successor to framer-motion; optional per component), clsx ^2, tailwind-merge ^3, tailwindcss-animate, lucide-react, @radix-ui/react-icons (icons). Most components need only clsx + tailwind-merge; motion is pulled in only by animated ones.
- **Peer deps:** React (Next.js/React project assumed) + Tailwind CSS in the host project; no formal peer manifest since it is not an npm package.
- **Accessibility:** Not a focus. These are decorative motion/visual components; no notable WAI-ARIA/keyboard/focus story is advertised — a11y is the integrator's responsibility.
- **TypeScript:** Yes — first-class TypeScript source (.tsx).
- **Notable features:** MIT, Next.js-ready, dark-mode aware, broad catalog of hand-crafted animations/interactions organized by category; positioned as a shadcn-style reference you copy from.
- **Architectural patterns:** Copy-paste-source model (shadcn/ui-style: you copy the code and own it); hooks-first React function components; Tailwind utility styling with clsx/tailwind-merge; standalone visual/effect components (bento grids, animated cards/text/backgrounds/widgets) rather than compound-component or primitive-layering systems. No central CLI/registry — integration is manual copy-paste.
- **Build tooling:** N/A for distribution (copy-paste). The docs site itself is a Next.js app.
- **Confidence:** medium — GitHub/license/deps verified from repo; per-component bundle numbers are inherently variable and the motion-runtime figure is an estimate; exact component count is approximate.

#### RetroUI / NeoBrutalism (retroui.dev → neobrutalism.com)

*The project formerly called RetroUI (retroui.dev) rebranded to NeoBrutalism at neobrutalism.com: a shadcn-registry, copy-paste neobrutalist design system (hard shadows, thick borders, high contrast) that layers styling over a choice of Radix UI / Base UI / React Aria primitives, with a theme builder, Figma kit, MCP server and a paid Pro tier of blocks/templates. Best fit for teams wanting a bold branded look with real accessibility from proven primitives; main tradeoffs are the copy-paste (no npm/versioning) workflow and paywalled higher-level blocks. NOT the same as ekmas' neobrutalism.dev.*

- **First released:** ~2023-2024 as RetroUI; rebranded to NeoBrutalism (neobrutalism.com) by 2025-2026.
- **Latest version:** N/A — versionless registry/copy-paste model.
- **Maintenance:** active — recently pushed, actively developed with a commercial Pro offering.
- **Weekly downloads:** N/A (no npm package; distributed via shadcn registry).
- **GitHub stars:** ~1.6k (1,568) on neobrutalism/neobrutalism
- **License:** MIT (open-source component tier; Pro blocks/templates are commercial).
- **Component count:** 60+ components (accordion, alert, avatar, button, card, checkbox, dialog, dropdown, input, pagination, select, tabs, textarea, etc.), plus Pro blocks and full templates.
- **Styling approach:** Tailwind CSS with a design-token layer (CSS variables for the hard shadows / thick borders / high-contrast palette); shadcn conventions via class-variance-authority + tailwind-merge + clsx. Zero-runtime (no CSS-in-JS).
- **Headless?:** partial — the visible styling is opinionated neobrutalist, but behavior is delegated to headless primitives; you pick one of three backends (Radix UI, Base UI, or React Aria), so it is a styled layer over a headless engine.
- **RSC / app-router:** Follows the shadcn model: works under the Next.js App Router; interactive components are client components while layout/static parts stay RSC.
- **Bundle (min):** Not applicable as a whole-library figure; per-copied-component source is small, dominated by whichever primitive backend package a given component needs.
- **Bundle (gzip):** N/A as a single package (copy-paste via shadcn registry). Per-component: a Button is just CVA + Tailwind classes, a few KB gz (CVA ~2KB gz + tailwind-merge ~7KB gz shared). Interactive components pull the relevant primitive package for the chosen backend (e.g. a Radix dialog/dropdown, each small and tree-shakeable). No misleading whole-library number exists because nothing is installed as a barrel.
- **Tree-shakeable:** Effectively per-component by construction (you only copy the components you use); underlying primitive packages are themselves ESM/tree-shakeable.
- **Key dependencies:** Choice of headless backend: @radix-ui/* OR @base-ui-components/react OR react-aria-components; plus class-variance-authority, tailwind-merge, clsx, and lucide-react for icons. Tailwind CSS required in the host app.
- **Peer deps:** React (18/19) + Tailwind CSS in the host project; primitives declare their own React peers. No single package manifest (registry/copy-paste model).
- **Accessibility:** Strong baseline — inherits WAI-ARIA roles, keyboard interaction and focus management from the chosen headless backend (Radix UI / React Aria are accessibility-focused). Quality tracks whichever backend you select.
- **TypeScript:** Yes — TypeScript source throughout.
- **Notable features:** Theme builder / 'theme lab' with shareable presets, Figma kit, three swappable primitive backends, hosted MCP server for AI agents, and a paid Pro tier (page-section 'blocks' and full Next.js templates) on top of the free component atoms; 60+ components.
- **Architectural patterns:** Copy-paste-source via shadcn registry (the CLI copies source into your repo — you own it); primitive-layering with a selectable behavior backend (Radix / Base UI / React Aria) under a styled neobrutalist layer; asChild/slots and compound components inherited from those primitives; CVA variant system; design-token system (CSS variables driving shadow/border/color); ships an MCP server so AI agents can search/preview/install components.
- **Build tooling:** Registry-based distribution (registry.json + shadcn CLI). Docs/site built with Next.js, Bun, Velite, deployed on Cloudflare Workers.
- **Confidence:** medium — repo stars/license and install model verified; component count and Pro details from the docs site; per-component bundle sizes are estimates because there is no installable barrel.

#### neobrutalism-components (ekmas, neobrutalism.dev)

*ekmas' neobrutalism-components (neobrutalism.dev) is the original and most-starred (~5.3k) neobrutalist take on shadcn/ui: MIT, copy-paste, Radix-backed styled components with dark mode, ideal for quickly giving a shadcn project a bold high-contrast look. Main tradeoff is that it is explicitly marked no longer maintained, so it lags shadcn/Tailwind evolution (e.g. uncertain Tailwind v4 story) — for new work the actively-developed retroui.dev→neobrutalism.com project is the moving alternative.*

- **First released:** 2023 (repo created 2023-07-25).
- **Latest version:** N/A — versionless copy-paste library.
- **Maintenance:** NO LONGER MAINTAINED — the README carries an explicit 'no longer maintained' banner; effectively frozen (the repo/docs still see occasional minor/dependency updates, last push 2026-08, but the component set is not actively developed).
- **Weekly downloads:** N/A (no npm package).
- **GitHub stars:** ~5.3k (5,306) — the most-starred of the neobrutalism projects.
- **License:** MIT
- **Component count:** ~40+ (the shadcn/ui component set restyled: button, card, dialog, dropdown, accordion, inputs, etc.). Exact count not authoritatively published.
- **Styling approach:** Tailwind CSS on the shadcn/ui foundation, with a design-token layer (CSS variables) for the bold borders / hard shadows / vibrant palette; class-variance-authority + tailwind-merge + clsx. Zero-runtime.
- **Headless?:** no — delivers styled neobrutalist components, but they are built on Radix UI headless primitives via shadcn, so behavior is primitive-backed while styling is opinionated.
- **RSC / app-router:** shadcn-style: works under Next.js App Router; interactive components render as client components.
- **Bundle (min):** Not applicable as a whole-library figure; per-copied component is small, dominated by the wrapped Radix primitive.
- **Bundle (gzip):** N/A as a package (copy-paste). Same profile as shadcn/ui: a Button ≈ CVA (~2KB gz) + tailwind-merge (~7KB gz, shared); interactive components pull the specific @radix-ui/react-* package they wrap (each small and tree-shakeable). No whole-library number applies.
- **Tree-shakeable:** By construction you include only copied components; Radix primitives underneath are ESM/tree-shakeable.
- **Key dependencies:** Radix UI primitives (@radix-ui/react-*), class-variance-authority, tailwind-merge, clsx — the standard shadcn/ui stack; Tailwind CSS required in the host app.
- **Peer deps:** React 18+ and Tailwind CSS in the host project; Radix primitives carry their own React peers. No package manifest (copy-paste).
- **Accessibility:** Good baseline — inherits ARIA roles, keyboard support and focus management from Radix UI primitives (same a11y foundation as shadcn/ui).
- **TypeScript:** Yes — TypeScript throughout.
- **Notable features:** Dark mode, shadcn-compatible so it drops into existing shadcn projects, vibrant neobrutalist tokens; ~543 commits, 182 forks. Tailwind v3 assumed; v4 support not clearly confirmed.
- **Architectural patterns:** Copy-paste-source (shadcn model — copy the component into your repo); primitive-layering over Radix UI; asChild/slots and compound components from Radix; CVA variant system; design tokens via CSS variables; dark-mode support.
- **Build tooling:** Copy-paste distribution; docs site is a Next.js app.
- **Confidence:** medium — stars/license/created-date and maintenance banner verified from the repo; component count and dependency specifics inferred from its stated shadcn/ui foundation rather than a per-file audit.

#### Retro UI (pixel) — pixel-retroui

*pixel-retroui is a small (~8KB gz whole-library), BSD-3 licensed, TypeScript pixel/8-bit React component library installed the normal npm way, using zero-runtime CSS Modules and bundling its own pixel fonts, with a handy `npx pixel-retroui` setup CLI and React 17-19 + Next.js App Router support. Best fit for a lightweight retro-game aesthetic in an ordinary React app; main tradeoffs are a small component set (~9), minimal accessibility story, and slowing maintenance (last release Apr 2025).*

- **First released:** 2024 (repo 2024-06-26; first npm publish 2024-07).
- **Latest version:** 2.1.0 (published 2025-04-07)
- **Maintenance:** slowing — last npm publish 2025-04-07, last repo push 2025-05-11; small but real project, no 2026 releases yet.
- **Weekly downloads:** ~295/week (npm, early Aug 2026).
- **GitHub stars:** ~467 (Dksie09/RetroUI)
- **License:** BSD-3-Clause
- **Component count:** ~9 components (Accordion, Bubble, Button, Card, Dropdown, Input, Popup, ProgressBar, TextArea).
- **Styling approach:** CSS Modules — each component has its own .module.css, shipped as a single bundled dist/index.css (zero-runtime, no CSS-in-JS). Pixel-art borders/corners via CSS; ships pixel fonts (Minecraft/Press-Start style). Also composable with Tailwind/utility classes and props.
- **Headless?:** no — fully-styled, ready-to-render pixel components plus their CSS.
- **RSC / app-router:** Components are marked 'use client', so they work under the Next.js App Router as client components (documented Next.js support).
- **Bundle (min):** ~16.75KB JS + ~20.9KB CSS minified for the whole library (dist/index.js + dist/index.css).
- **Bundle (gzip):** Whole-library barrel (React externalized), measured from dist@2.1.0: index.js 16.75KB min / ~4.07KB gz + index.css 20.9KB min / ~4.42KB gz → combined ~8.0KB gz for the ENTIRE library. A single component (e.g. Button) is a fraction of that. (Unpacked install is ~193KB because it also bundles fonts, the CLI installer, and raw source.)
- **Tree-shakeable:** Partial — ESM dist with per-component imports possible, but styles ship as one combined CSS file (not per-component split); the whole library is only ~8KB gz anyway.
- **Key dependencies:** Runtime is essentially dependency-free beyond React: tslib only; react/react-dom are peers (^17 || ^18 || ^19). chalk + inquirer are listed but power the `npx pixel-retroui` CLI installer, NOT the runtime bundle. No Radix / Framer Motion.
- **Peer deps:** react ^17||^18||^19, react-dom ^17||^18||^19.
- **Accessibility:** Not a stated focus — standard interactive elements (button/input/dropdown/accordion) with basic semantics; no advertised WAI-ARIA/focus-management guarantees.
- **TypeScript:** Yes — written in TypeScript, type declarations shipped.
- **Notable features:** Bundled retro pixel fonts, CLI installer, Tailwind compatibility, customizable colors/borders via props, tiny footprint. Components: Accordion, Bubble, Button, Card, Dropdown, Input, Popup, ProgressBar, TextArea.
- **Architectural patterns:** Conventional installed npm component library (not copy-paste, not headless): React function components using forwardRef + React Context + hooks (dist marked 'use client'); CSS-Modules zero-runtime styling; an optional CLI (`npx pixel-retroui`) to set up fonts/config. No primitive-layering, no polymorphic `as`.
- **Build tooling:** Bundled to dual dist (ESM index.js + index.css) with tslib helpers; ships src/ and a bin/install.js CLI.
- **Confidence:** high — bundle sizes measured directly from the published dist, and version/license/deps/downloads pulled from the npm registry and GitHub APIs.

#### NES.css (+ nes-react / nes-ui-react wrappers)

*NES.css is a hugely popular (~21.8k stars), MIT, dependency-free 8-bit CSS framework — you apply classes to your own HTML and it has no JavaScript, so it drops cleanly into React (RSC-safe) or any stack, at ~34KB gz for the whole single-file stylesheet. Best fit for quick nostalgic pixel styling; main tradeoffs are that it is essentially frozen since 2019, not tree-shakeable, ships no behavior/accessibility, and the official React wrapper (nes-react) is legacy React 15/16 — reach for nes-ui-react if you want modern React components.*

- **First released:** 2018 (repo 2018-09; first npm publish 2018-11).
- **Latest version:** nes.css 2.3.0 (published 2019-12; repo last touched 2024-01). nes-react 1.0.2 (2019).
- **Maintenance:** stale — nes.css has had no new release since 2019 (only minor repo housekeeping through 2024); the nes-react wrapper is effectively unmaintained (last publish 2019, targets React 15/16). nes-ui-react is a more modern community alternative.
- **Weekly downloads:** nes.css ~1,615/week (early Aug 2026); nes-react far lower.
- **GitHub stars:** ~21.8k (21,802) for nostalgic-css/NES.css; the nes-react wrapper itself is tiny (~4 stars).
- **License:** MIT (nes.css and nes-react).
- **Component count:** Dozens of styled elements/classes (buttons, containers, inputs, textareas, dialogs, lists, tables, badges, progress bars, radios/checkboxes, balloons) plus a set of pixel sprite icons.
- **Styling approach:** Plain CSS framework compiled from SCSS — you add classes (e.g. `.nes-btn`, `.nes-container`) to your own markup. CSS-only, zero JavaScript, zero runtime. Requires importing a pixel font (Press Start 2P) yourself.
- **Headless?:** no (and the inverse of headless) — it is pure presentation with NO behavior at all: only styles/classes, no interactive logic.
- **RSC / app-router:** Fully compatible with React Server Components and any framework — it is just a stylesheet with no JS. (The nes-react wrapper, however, is built for React 15/16 and is effectively legacy.)
- **Bundle (min):** ~282KB minified for the full nes.min.css (whole framework, single file).
- **Bundle (gzip):** Whole framework, measured (nes.min.css@2.3.0): ~282KB minified / ~34KB gzipped. It is a single CSS file (not tree-shakeable) and the large uncompressed size comes from embedded 8-bit sprite/icon assets. The nes-react wrapper adds a trivial amount of JS (classnames + prop-types) on top; nes-ui-react is a larger React component set.
- **Tree-shakeable:** No — distributed as a single monolithic CSS file (you can import individual SCSS partials only if you build from source). No per-component CSS splitting in the published build.
- **Key dependencies:** nes.css: ZERO dependencies (CSS only); you must add a pixel webfont (Press Start 2P) separately. nes-react wrapper: classnames + @types/classnames (build: node-sass), with prop-types + React 15/16 as peers.
- **Peer deps:** nes.css: none (just a stylesheet). nes-react: react/react-dom ^15||^16 + prop-types (old React range). nes-ui-react targets modern React.
- **Accessibility:** Not a focus — purely visual pixel styling layered on whatever semantic HTML you supply; no ARIA/keyboard/focus tooling. Note the low-res pixel font and high-contrast retro palette can hurt readability/contrast.
- **TypeScript:** N/A for the core (it is CSS). nes-react ships as JS (bundles @types/classnames but is not a TS-first API); nes-ui-react offers TS typings.
- **Notable features:** Iconic 8-bit sprites (Mario, Kirby, Pokéball, etc.), speech balloons, styled containers/buttons/inputs/dialogs/lists/tables/progress/radio/checkbox, CDN availability, and cross-framework wrappers (React/Vue/Angular). Extremely popular (~21.8k stars).
- **Architectural patterns:** CSS class/utility framework — you apply classes to semantic HTML you write; there is no component-as-code model in the core. React usage is via thin wrapper components (nes-react) that merely map props to the CSS classes; no hooks, compound components, slots, primitives, or design-token/CSS-variable system in the classic version.
- **Build tooling:** Authored in SCSS, compiled to CSS (nes.css / nes.min.css); shipped via npm and CDN.
- **Confidence:** high — CSS bundle size measured directly from the published nes.min.css, and versions/license/downloads/stars pulled from npm and GitHub APIs; the only soft spots are which React wrapper a team should pick.

#### Arcade UI (arcadeui)

*A hobby retro/pixel-art React 19 + Tailwind v4 component set (~15 components) published as a normal npm package. Fine for a quick 8-bit-styled side project, but it is essentially unmaintained (4 stars, ~1 weekly download, no updates since early 2025) and its 'heavy' components just wrap recharts/date-fns, so real bundle cost is much higher than its ~24 KB-gzip own code suggests. Not production-grade; no accessibility guarantees.*

- **First released:** 2025
- **Latest version:** 1.0.1 (published 2025-03-02; no release since)
- **Maintenance:** Stale / effectively abandoned — last commit May 2025, 4 stars, ~1 download/week, single author
- **Weekly downloads:** ~1/week (essentially unused)
- **GitHub stars:** ~4 (rizqipratamar/arcadeui)
- **License:** MIT (package.json); repo has no LICENSE file / GitHub shows no license
- **Component count:** ~15 (Button, Badge, Card, Avatar, Input, Select, Calendar, Alert, Modal, Accordion, Breadcrumbs, Carousel, Chat Bubble, Chart, Table)
- **Styling approach:** Tailwind CSS v4 utility classes plus a hand-rolled pixel/retro design system (borders, hard shadows, pixel fonts). Styles ship with the components.
- **Headless?:** No — ships fully styled retro/pixel components
- **RSC / app-router:** No — client-oriented (bundles react-router-dom); not designed for React Server Components
- **Bundle (min):** ~74.8 KB minified for the package's OWN code (bundlejs, external deps not counted). Full npm unpacked size 1.3 MB.
- **Bundle (gzip):** ~24 KB gzip for arcadeui's own component code (bundlejs, SCOPE: whole barrel, external deps not counted). REAL footprint is far larger: the Chart component pulls recharts (~100 KB+ gzip), Calendar pulls date-fns, and it peer/depends on react-router-dom. Not a per-component tree-shakeable number.
- **Tree-shakeable:** Partial/poor — single ESM barrel; importing the barrel can drag in recharts/date-fns/react-router even for unrelated components
- **Key dependencies:** recharts (Chart), date-fns (Calendar), react-router-dom v7 (deps); Tailwind CSS v4 for styling; React 19 target
- **Peer deps:** react >=16.8, react-dom >=16.8, vite >=4.0 (unusually declares Vite as a peer dep)
- **Accessibility:** Minimal / unverified — hobby project with no documented a11y story (no headless primitive underneath)
- **TypeScript:** Yes — written in TS, types shipped, Vite + TS build
- **Notable features:** 8-bit/16-bit arcade aesthetic, pixel-perfect design tokens, dark mode via Tailwind; niche novelty use (retro games, portfolios)
- **Architectural patterns:** Conventional prop-driven styled React components published as a normal npm barrel package (despite the 'copy-paste' label it is a real dependency you `npm install`). No compound-component/headless/render-prop architecture; complex widgets are thin wrappers over recharts (Chart) and date-fns (Calendar). Tailwind for styling, Vite-built.
- **Build tooling:** Vite 4 + TypeScript 5.7; plain library build, single package
- **Confidence:** high on version/downloads/stars/deps (npm+GitHub verified); medium on the ~24 KB gzip own-code figure (bundlejs, deps externalized); low on component count and a11y

---

_Report generated from a 86-library structured dataset. Company-backed/enterprise systems marked 🏢. Bundle figures are point-in-time and approximate; treat whole-barrel gzip as an upper bound for tree-shakeable ESM packages._
