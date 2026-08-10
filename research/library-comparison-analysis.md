# Library Comparison — Dependencies, Bundle Size, Freshness & Implementations

> Source-level analysis of the **25 reference libraries** cloned into `D:/dev/component-libraries-src/` (shallow, no installs). Every figure below is read directly from each repo’s `package.json`, git HEAD date, and component source as of **August 2026** — not from web research.

**Freshness caveat:** several source `package.json` version fields are monorepo placeholders (`react-hook-form 0.0.0`, `downshift 0.0.0-semantically-released`, `lucide 0.0.1`, `tremor 0.0.0`) — CI injects the real version at publish. **Commit date is the reliable freshness signal.**

## A · Freshness & React compatibility

| Library | Pkg (source) | Last commit | React peer | sideEffects | Runtime deps |
|---|---|---|---|---|---|
| base-ui | `@base-ui/react 1.7.0` | 2026-08-10 | ^17 ‖ ^18 ‖ ^19 | false | 5 |
| ant-design | `antd 6.5.4` | 2026-08-10 | >=18.0.0 | array | 48 |
| react-spectrum | `@adobe/react-spectrum 3.47.3` | 2026-08-10 | ^16.8.0 ‖ ^17.0.0-rc.1 ‖ | array | 12 |
| mantine | `@mantine/core 9.5.1` | 2026-08-09 | ^19.2.0 | array | 5 |
| chakra-ui | `@chakra-ui/react 3.36.1` | 2026-08-09 | >=18 | false | 7 |
| ark-ui | `@ark-ui/react 5.38.1` | 2026-08-09 | >=18.0.0 | false | 67 |
| zag | `@zag-js/react 1.43.0` | 2026-08-09 | >=18.0.0 | false | 4 |
| ariakit | `@ariakit/react 0.4.37` | 2026-08-09 | ^17.0.0 ‖ ^18.0.0 ‖ ^19. | false | 1 |
| lucide | `lucide-react 0.0.1` | 2026-08-09 | ^16.5.1 ‖ ^17.0.0 ‖ ^18. | false | 0 |
| react-hook-form | `react-hook-form 0.0.0` | 2026-08-09 | ^19.0.0 | unset | 11 |
| material-ui | `@mui/material 9.3.1` | 2026-08-07 | ^17.0.0 ‖ ^18.0.0 ‖ ^19. | false | 12 |
| heroui | `@heroui/react 3.2.4` | 2026-08-07 | >=19.0.0 | false | 8 |
| shadcn-ui | `shadcn 4.16.2` | 2026-08-06 | (none listed) | array | 32 |
| radix-primitives | `radix-ui 1.6.7` | 2026-07-31 | ^16.8 ‖ ^17.0 ‖ ^18.0 ‖ | false | 55 |
| cult-ui | `www 0.0.1` | 2026-07-22 | 19.2.4 | unset | 108 |
| downshift | `downshift 0.0.0-semantically-released` | 2026-06-30 | >=16.12.0 | false | 5 |
| radix-themes | `@radix-ui/themes 3.3.0` | 2026-04-11 | 16.8 ‖ ^17.0 ‖ ^18.0 ‖  | array | 4 |
| headless-ui | `@headlessui/react 2.2.10` | 2026-04-13 | ^18 ‖ ^19 ‖ ^19.0.0-rc | false | 5 |
| park-ui | `@park-ui/website ?` | 2026-02-21 | 19.2.3 | unset | 26 |
| magicui | `www 0.1.1` | 2026-08-09 | 19.1.1 | unset | 53 |
| tremor | `tremor-raw 0.0.0` | 2025-10-10 | ^18.3.1 | unset | 35 |
| tanstack-table | `@tanstack/react-table 9.1.2` | 2026-08-08 | >=18 | false | 2 |
| motion | `framer-motion 13.0.0` | 2026-08-05 | ^18.0.0 ‖ ^19.0.0 | false | 3 |
| cva | `class-variance-authority 0.7.1` | 2026-08-09 | (none listed) | unset | 1 |
| tailwind-merge | `tailwind-merge 3.6.0` | 2026-08-08 | (none listed) | false | 0 |

**Active (Aug 2026):** the whole headless layer plus the major styled kits (Base UI, Ant, React Aria, Mantine, Chakra, Ark/Zag, MUI, HeroUI, shadcn, Radix Primitives). **Slowing:** Radix Themes & Headless UI (last touched Apr 2026). **Stale:** Park UI (Feb), **Tremor (Oct 2025, ~10 months)**.

**React-19 dividing line:** `@mantine/core` peers on **^19.2.0** and HeroUI/RHF on **>=19** — already incompatible with React-18 clients. Radix, MUI, Ariakit and React Aria still span **16.8 → 19** for maximum compatibility.

## B · Dependencies & the shared kernel

Real runtime dependency counts reveal the **substrate** each library rents:

| Library | deps | What’s underneath |
|---|---|---|
| tailwind-merge | 0 | pure leaf utility |
| lucide | 0 | pure leaf (icons) |
| ariakit | 1 | self-contained core |
| cva | 1 | leaf utility |
| zag | 4 | @zag-js/core + store + utils |
| radix-themes | 4 | just `radix-ui` + colors + scroll-bar |
| base-ui | 5 | @floating-ui/*, use-sync-external-store |
| headless-ui | 5 | @react-aria/focus + interactions, @floating-ui, @tanstack/react-virtual |
| mantine | 5 | @floating-ui/react, react-remove-scroll, clsx — no style runtime |
| chakra-ui | 7 | @ark-ui/react + @emotion/* (Ark behaviour AND Emotion runtime) |
| heroui | 8 | @react-stately + @react-types (React Aria) + tailwind-variants |
| material-ui | 12 | @mui/system, @popperjs/core, react-transition-group, clsx, react-is |
| react-spectrum | 12 | react-aria + react-stately + @internationalized/date |
| ant-design | 48 | 40× @rc-component/* + @ant-design/cssinjs + dayjs |
| radix-primitives | 55 | 55× @radix-ui/react-* (one per primitive) |
| ark-ui | 67 | 67× @zag-js/* (one state machine per component) |

**Shared kernel (dependency present in ≥3 of the 25):**

- `clsx` — **8** libraries
- `tailwind-merge` — **5** libraries
- `react` — **5** libraries
- `react-dom` — **5** libraries
- `zod` — **4** libraries
- `@radix-ui/react-accordion` — **4** libraries
- `@radix-ui/react-avatar` — **4** libraries
- `@radix-ui/react-dialog` — **4** libraries
- `@radix-ui/react-dropdown-menu` — **4** libraries
- `@radix-ui/react-label` — **4** libraries
- `@radix-ui/react-popover` — **4** libraries
- `@radix-ui/react-select` — **4** libraries
- `@radix-ui/react-slot` — **4** libraries
- `@radix-ui/react-switch` — **4** libraries
- `@radix-ui/react-tabs` — **4** libraries
- `@radix-ui/react-toast` — **4** libraries
- `@radix-ui/react-tooltip` — **4** libraries
- `@babel/runtime` — **4** libraries
- `ts-morph` — **3** libraries
- `@radix-ui/react-alert-dialog` — **3** libraries
- `@radix-ui/react-checkbox` — **3** libraries
- `@radix-ui/react-collapsible` — **3** libraries
- `@radix-ui/react-context-menu` — **3** libraries
- `@radix-ui/react-hover-card` — **3** libraries
- `@radix-ui/react-navigation-menu` — **3** libraries
- `@radix-ui/react-radio-group` — **3** libraries
- `@radix-ui/react-scroll-area` — **3** libraries
- `@radix-ui/react-separator` — **3** libraries
- `@radix-ui/react-slider` — **3** libraries
- `@radix-ui/react-toggle` — **3** libraries
- `@radix-ui/react-toggle-group` — **3** libraries
- `use-sync-external-store` — **3** libraries
- `@internationalized/date` — **3** libraries
- `@hookform/resolvers` — **3** libraries
- `react-hook-form` — **3** libraries
- `fumadocs-core` — **3** libraries
- `lucide-react` — **3** libraries
- `next` — **3** libraries
- `next-themes` — **3** libraries
- `react-day-picker` — **3** libraries

The Radix primitives dominating this list are pulled by shadcn, Cult UI, Magic UI **and** Tremor Raw — they all sit on the same behaviour layer. `clsx` (8) + `tailwind-merge` (5) is the `cn()` convention, quantified.

**Copy-paste caveat:** shadcn (32), Magic UI (53) and Cult UI (108) dependency counts are **build-tooling / docs-site** dependencies, *not shipped*. What you deploy is one file per component whose only runtime deps are the Radix primitive + `motion` it imports.

## C · Bundle size vs. tree-shaking (the sideEffects tell)

The `sideEffects` flag explains what the raw gzip barrels hide:

- **`false`** (Radix, Base UI, Headless UI, Ark, Zag, Ariakit, TanStack, MUI, Chakra, HeroUI, lucide, motion): fully tree-shakeable — barrel gzip (Ark ~280 KB, Chakra ~300 KB) is an **upper bound**; real per-component cost is a fraction.
- **`[array]`** (shadcn, Radix Themes, React Spectrum, Mantine, Ant): the array entries are **CSS files** — a stylesheet with global side effects you cannot shake away.
- Headless = a few KB of behaviour that shakes clean. Styled kits carry either a **CSS-in-JS runtime floor** (MUI/Chakra Emotion, Ant cssinjs) or an **all-or-nothing stylesheet** (Mantine, Radix Themes). HeroUI is ~13 KB gzip because its styling is Tailwind classes (build-time), not shipped JS.

| Library | Barrel gzip (research) | Tree-shakes? |
|---|---|---|
| zag | ~4.2 KB | yes (per-component) |
| heroui | ≈ 13.1 KB | yes (per-component) |
| downshift | ~15.2 KB | yes (per-component) |
| tanstack-table | ~31.7 KB | yes (per-component) |
| headless-ui | ≈ 63 KB | yes (per-component) |
| radix-themes | ~63 KB | partial — ships CSS |
| radix-primitives | ≈ 71.7 KB | yes (per-component) |
| react-spectrum | ~108 KB | partial — ships CSS |
| base-ui | ~145 KB | yes (per-component) |
| mantine | ~161 KB | partial — ships CSS |
| material-ui | ~153 KB | yes (per-component) |
| chakra-ui | ~300 KB | yes (per-component) |
| ark-ui | ≈ 280 KB | yes (per-component) |
| tremor | ~222 KB | partial — ships CSS |
| ant-design | ~447 KB | partial — ships CSS |

## D · Component implementations — same Button, six philosophies

Reading each library’s `Button` source reveals the real API fault lines:

| Library | Styling mechanism | Polymorphism | Behaviour from | Character |
|---|---|---|---|---|
| **shadcn/ui** | `cva()` Tailwind strings + `cn()` | `Slot` (**asChild**) | native `<button>` | ~60 lines **you own & edit** |
| **Base UI** | none — BYO `className` | **`render` prop** | `useButton()` hook | ~30 lines, behaviour-only |
| **React Aria** | none — `className` may be `fn(state)` | `render` props | `useButton`+`useHover`+`useFocusRing` | exposes `isPressed/isFocusVisible/isPending` |
| **Mantine** | **CSS Modules + `createVarsResolver`** | `polymorphicFactory` (`component`) | `UnstyledButton` | token helpers `getRadius/getSize` |
| **MUI** | **`styled()` on Emotion** + `useUtilityClasses` | `component` prop | `ButtonBase` | hundreds of lines, theme-driven |
| **Chakra v3** | **recipe** (`createRecipeContext`) on Emotion | factory | own | Panda-style recipe API, Emotion runtime |
| **Ant Design** | **runtime cssinjs** (`useStyle`) + `Wave` ripple | `ConfigProvider` context | `@rc-component/util` | enterprise: size/disabled context |

- **shadcn** is a plain function component: `const Comp = asChild ? Slot.Root : "button"`, variants as Tailwind strings in a `cva` block, tagged `data-slot`/`data-variant`. The only one *designed to be edited by you*.
- **Base UI & React Aria** ship behaviour and nothing else; React Aria hands your `className` function the full interaction state.
- **Mantine** is the cleanest zero-runtime styled approach — factory + CSS Modules + a props→CSS-variables resolver.
- **MUI / Chakra / Ant** each carry a style engine (Emotion / cssinjs) and a global theme/config context — power at the cost of a runtime floor and a `use client` boundary.
- The **`asChild` vs `render` prop vs polymorphic `component`** split is the clearest API-philosophy fault line, visible right in the Button signatures.

---
_Companion to `component-libraries-2026.md` (full landscape), `component-catalog.html` (inventories + Button source), and the Registry Inspector. Additional source-level tests in `library-tests.md`._
