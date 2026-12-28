---
name: nextjs-blog-design
description: Apply the full Next.js / Vercel Geist Design System (monochrome light/dark surfaces, P3-ready 10-step color scales, solid vs gray-alpha rules, 1px hairline bento/guide grids, Geist Sans/Mono/Serif/Pixel typeface family, materials/shadow-borders, terminal/snippet patterns, Geist component vocabulary, featured + feed blog index, sticky TOC article layout, and technical prose styling) to a Next.js App Router blog using Tailwind CSS v4.
---

# Next.js & Geist Design System (`nextjs.org/blog` + `vercel.com/geist/introduction`)

Use this skill when designing, refactoring, or auditing a developer blog's architecture, visual grid, typography, colors, theme switching, cards, markdown prose, code blocks, terminal snippets, header, sidebar, or footer.

## 1. Core Design Philosophy

1. **Precision, clarity, and functionality.** Built for developers and designers—every pixel serves scannability, hierarchy, or interaction.
2. **Monochrome first, color as signal.** Pages live on neutral white/off-white (light) or near-black/pure-black (dark) surfaces. Reserve chromatic color strictly for links, focus rings, semantic notes/status dots, and minimal accents.
3. **Draw each border once.** Separate sections, bento tiles, and layout cells with crisp 1px hairlines (`--ds-gray-400` or `--ds-gray-alpha-400`). Never overlap alpha borders where intersections darken unexpectedly.
4. **Keep material shadows translucent.** Avoid opaque drop shadows that leave gray halos around cards or floating menus.
5. **Typography carries hierarchy.** Rely on Geist font pairings, tight negative letter-spacing, weight contrast (`400`, `500`, `600`), and generous vertical whitespace—not oversized stock cover images, gradients, or decorative blobs.
6. **Dual-theme parity.** Every surface, hairline, guide line, material shadow, note callout, terminal snippet, and syntax-highlighted code block must stay legible in both light and dark modes (`system`, `light`, `dark`).
7. **Preserve target content language.** Do not translate the host site's existing navigation labels, headings, dates, or copy. Apply the visual structure, tokens, spacing, and typography while keeping the project's native language and locale formatting (e.g., `tr-TR` if Turkish).

---

## 2. Color System & Step Architecture (Tailwind CSS v4)

The Geist color system consists of **10 color scales** (`Gray`, `Gray alpha`, `Blue`, `Red`, `Amber`, `Green`, `Teal`, `Purple`, `Pink`, plus `Backgrounds`), using **P3 wide-gamut colors** on supported displays with sRGB/HSL fallbacks.

### Semantic Step Roles (Strictly Follow)

| Step                                     | Purpose                                            | Rule                                                                                                                                                       |
| ---------------------------------------- | -------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Background 1** (`--ds-background-100`) | Default element/card/content background            | Use most often—especially when color sits on top of the surface                                                                                            |
| **Background 2** (`--ds-background-200`) | Subtle page canvas / secondary contrast background | Use sparingly for gentle separation between page shell and elevated cards                                                                                  |
| **Colors 1–3**                           | UI component backgrounds                           | `1`: default, `2`: hover, `3`: active. If resting surface is Background 1, shift hover to `1` and active to `2`. Small badges/pills may rest on `2` or `3` |
| **Colors 4–6**                           | Borders & hairlines                                | `4`: default, `5`: hover, `6`: active. Prefer solid `gray` by default; use matching `gray-alpha` only when the edge must blend over its surface            |
| **Colors 7–8**                           | High-contrast backgrounds                          | `7`: high-contrast fill (primary buttons/toggles), `8`: hover                                                                                              |
| **Colors 9–10**                          | Accessible text & icons                            | `9`: secondary text & icons, `10`: primary text & icons                                                                                                    |

### Solid Gray vs. Gray-Alpha

- **Use solid `gray`** for text, icons, solid fills, borders, and dividers by default.
- **Use `gray-alpha`** only when the background must show through (shadows, frosted overlays, sticky blurred headers, blending hairlines).

### CSS Variables (`app/globals.css`)

Define tokens once in `app/globals.css`. Avoid hardcoded hex values inside components.

```css
@import 'tailwindcss';

/* Enable class-based dark mode alongside system preference if toggled */
@custom-variant dark (&:where(.dark, .dark *));

:root {
  color-scheme: light;

  /* Surfaces (Geist Light) */
  --ds-background-100: hsl(0 0% 100%); /* #ffffff - default element / card surface */
  --ds-background-200: hsl(0 0% 98%); /* #fafafa - root page canvas */

  /* Solid Gray Scale */
  --ds-gray-100: hsl(0 0% 95%); /* #f2f2f2 - component bg default */
  --ds-gray-200: hsl(0 0% 92%); /* #ebebeb - component bg hover / pill */
  --ds-gray-300: hsl(0 0% 90%); /* #e6e6e6 - component bg active / divider */
  --ds-gray-400: hsl(0 0% 92%); /* #ebebeb - default border */
  --ds-gray-500: hsl(0 0% 79%); /* #c9c9c9 - hover border */
  --ds-gray-600: hsl(0 0% 66%); /* #a8a8a8 - active border */
  --ds-gray-700: hsl(0 0% 56%); /* #8f8f8f - muted icon / disabled text */
  --ds-gray-800: hsl(0 0% 49%); /* #7d7d7d - subtle metadata */
  --ds-gray-900: hsl(0 0% 40%); /* #666666 - secondary text & icons */
  --ds-gray-1000: hsl(0 0% 9%); /* #171717 - primary text, icons & high-contrast fill */

  /* Alpha Gray Scale (shadows, overlays, blended edges) */
  --ds-gray-alpha-100: hsla(0, 0%, 0%, 0.05);
  --ds-gray-alpha-200: hsla(0, 0%, 0%, 0.08);
  --ds-gray-alpha-300: hsla(0, 0%, 0%, 0.1);
  --ds-gray-alpha-400: hsla(0, 0%, 0%, 0.08);
  --ds-gray-alpha-500: hsla(0, 0%, 0%, 0.21);
  --ds-gray-alpha-600: hsla(0, 0%, 0%, 0.34);
  --ds-gray-alpha-900: hsla(0, 0%, 0%, 0.61);
  --ds-gray-alpha-1000: hsla(0, 0%, 0%, 0.91);

  /* Signal Accents (use sparingly) */
  --ds-blue-100: hsl(212 100% 97%);
  --ds-blue-200: hsl(210 100% 96%);
  --ds-blue-700: hsl(212 100% 48%); /* #0072f5 - primary accent / focus */
  --ds-blue-900: hsl(211 100% 42%); /* #0068d6 - accessible link text */
  --ds-amber-200: hsl(44 100% 92%);
  --ds-amber-900: hsl(30 100% 32%);
  --ds-red-200: hsl(0 100% 96%);
  --ds-red-900: hsl(358 66% 48%);
  --ds-green-200: hsl(120 60% 95%);
  --ds-green-900: hsl(133 50% 32%);
  --ds-teal-200: hsl(167 70% 94%);
  --ds-teal-900: hsl(174 91% 25%);
  --ds-purple-200: hsl(277 87% 97%);
  --ds-purple-900: hsl(274 71% 43%);
  --ds-pink-200: hsl(340 90% 96%);
  --ds-pink-900: hsl(336 65% 45%);

  /* Secondary reading ink override observed on nextjs.org */
  --ds-copy-secondary: #4d4d4d;

  /* Geist Materials / Translucent Shadow-Borders */
  --ds-shadow-border: 0 0 0 1px var(--ds-gray-alpha-400);
  --ds-shadow-small: 0px 2px 2px rgba(0, 0, 0, 0.04);
  --ds-shadow-border-small: var(--ds-shadow-border), var(--ds-shadow-small);
  --ds-shadow-medium: 0px 2px 2px rgba(0, 0, 0, 0.04), 0px 8px 8px -8px rgba(0, 0, 0, 0.04);
  --ds-shadow-border-medium: var(--ds-shadow-border), var(--ds-shadow-medium);
  --ds-shadow-large: 0px 2px 2px rgba(0, 0, 0, 0.04), 0px 8px 16px -4px rgba(0, 0, 0, 0.04);
  --ds-shadow-border-large: var(--ds-shadow-border), var(--ds-shadow-large);
  --ds-shadow-tooltip:
    var(--ds-shadow-border), 0px 1px 1px rgba(0, 0, 0, 0.02), 0px 4px 8px rgba(0, 0, 0, 0.04);
  --ds-shadow-menu:
    var(--ds-shadow-border), 0px 1px 1px rgba(0, 0, 0, 0.02), 0px 4px 8px -4px rgba(0, 0, 0, 0.04),
    0px 16px 24px -8px rgba(0, 0, 0, 0.06);
  --ds-shadow-modal:
    var(--ds-shadow-border), 0px 1px 1px rgba(0, 0, 0, 0.02), 0px 8px 16px -4px rgba(0, 0, 0, 0.04),
    0px 24px 32px -8px rgba(0, 0, 0, 0.06);
  --ds-focus-ring: 0 0 0 2px var(--ds-background-100), 0 0 0 4px var(--ds-blue-700);
}

.dark {
  color-scheme: dark;

  /* Surfaces (Geist Dark) */
  --ds-background-100: hsl(0 0% 4%); /* #0a0a0a - default element / card surface */
  --ds-background-200: hsl(0 0% 0%); /* #000000 - root page canvas */

  /* Solid Gray Scale */
  --ds-gray-100: hsl(0 0% 10%); /* #1a1a1a */
  --ds-gray-200: hsl(0 0% 12%); /* #1f1f1f */
  --ds-gray-300: hsl(0 0% 16%); /* #292929 */
  --ds-gray-400: hsl(0 0% 18%); /* #2e2e2e */
  --ds-gray-500: hsl(0 0% 27%); /* #454545 */
  --ds-gray-600: hsl(0 0% 53%); /* #878787 */
  --ds-gray-700: hsl(0 0% 56%); /* #8f8f8f */
  --ds-gray-800: hsl(0 0% 49%); /* #7d7d7d */
  --ds-gray-900: hsl(0 0% 63%); /* #a1a1a1 */
  --ds-gray-1000: hsl(0 0% 93%); /* #ededed */

  /* Alpha Gray Scale */
  --ds-gray-alpha-100: hsla(0, 0%, 100%, 0.06);
  --ds-gray-alpha-200: hsla(0, 0%, 100%, 0.09);
  --ds-gray-alpha-300: hsla(0, 0%, 100%, 0.13);
  --ds-gray-alpha-400: hsla(0, 0%, 100%, 0.14);
  --ds-gray-alpha-500: hsla(0, 0%, 100%, 0.24);
  --ds-gray-alpha-600: hsla(0, 0%, 100%, 0.51);
  --ds-gray-alpha-900: hsla(0, 0%, 100%, 0.61);
  --ds-gray-alpha-1000: hsla(0, 0%, 100%, 0.92);

  /* Signal Accents (Dark-tuned contrast) */
  --ds-blue-100: hsl(216 50% 12%);
  --ds-blue-200: hsl(214 59% 15%);
  --ds-blue-700: hsl(212 100% 48%);
  --ds-blue-900: hsl(210 100% 66%);
  --ds-amber-200: hsl(32 100% 10%);
  --ds-amber-900: hsl(35 100% 52%);
  --ds-red-200: hsl(357 46% 16%);
  --ds-red-900: hsl(358 100% 69%);
  --ds-green-200: hsl(137 50% 12%);
  --ds-green-900: hsl(131 43% 57%);
  --ds-teal-200: hsl(170 74% 9%);
  --ds-teal-900: hsl(174 90% 41%);
  --ds-purple-200: hsl(281 38% 16%);
  --ds-purple-900: hsl(275 80% 71%);
  --ds-pink-200: hsl(335 43% 16%);
  --ds-pink-900: hsl(341 90% 67%);

  --ds-copy-secondary: #a1a1a1;

  --ds-shadow-small: 0px 1px 2px rgba(0, 0, 0, 0.16);
  --ds-shadow-medium: 0px 2px 2px rgba(0, 0, 0, 0.32), 0px 8px 8px -8px rgba(0, 0, 0, 0.16);
}

/* Optional wide-gamut enhancement: progressively override primary accents with oklch()/color(display-p3 ...) inside @supports (color: color(display-p3 1 1 1)) if desired. */

@theme inline {
  --font-sans: var(--font-geist-sans), 'Geist', system-ui, -apple-system, sans-serif;
  --font-mono: var(--font-geist-mono), 'Geist Mono', ui-monospace, SFMono-Regular, monospace;
  /* Optional display accents — load only when actually used via geist npm package */
  --font-serif: var(--font-geist-serif), 'Geist Serif', Georgia, serif;
  --font-pixel: var(--font-geist-pixel), 'Geist Pixel', ui-monospace, monospace;

  --color-background-100: var(--ds-background-100);
  --color-background-200: var(--ds-background-200);
  --color-gray-100: var(--ds-gray-100);
  --color-gray-200: var(--ds-gray-200);
  --color-gray-300: var(--ds-gray-300);
  --color-gray-400: var(--ds-gray-400);
  --color-gray-500: var(--ds-gray-500);
  --color-gray-600: var(--ds-gray-600);
  --color-gray-700: var(--ds-gray-700);
  --color-gray-800: var(--ds-gray-800);
  --color-gray-900: var(--ds-gray-900);
  --color-gray-1000: var(--ds-gray-1000);
  --color-accent-blue: var(--ds-blue-700);
  --color-link: var(--ds-blue-900);
  --color-copy-secondary: var(--ds-copy-secondary);
}
```

---

## 3. Geist Typeface Family (4 Typefaces) & Typography Scale

The official Geist family (`npm i geist` or `next/font/google` for Sans/Mono/Pixel) contains **four distinct typefaces**. Load **only** the scoped entry points you actually render so bundles stay small.

| Typeface        | Role & Personality                                                                                                                             | Scoped Import (`geist` package)                                                                        | Usage Guardrail                                                                                                                              |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------- |
| **Geist Sans**  | Core UI, navigation, headings, article prose. Modern Swiss geometric grotesque                                                                 | `geist/font/sans` (or `next/font/google` `Geist`)                                                      | Default everywhere; weights `400`, `500`, `600` only                                                                                         |
| **Geist Mono**  | Code blocks, inline code, `⌘K` keycaps, terminal snippets, numeric badges, technical eyebrows                                                  | `geist/font/mono` (or `next/font/google` `Geist_Mono`)                                                 | Pair `13px` mono with `14px` sans labels (`text-label-13-mono`)                                                                              |
| **Geist Serif** | High-contrast display serif with fine saw-toothed serifs & sharp hairlines (`ELSH` axis: `0` Regular, `25` Square, `50` Triangle, `100` Heart) | `geist/font/serif/regular`, `/square`, or `/variable` _(not on Google Fonts yet—load via `geist` npm)_ | **Optional** — strictly for rare editorial headlines, pull quotes, or magazine essays. Never use for dense UI, nav, or body prose            |
| **Geist Pixel** | Decorative pixel display face (`Square`, `Grid`, `Circle`, `Triangle`, `Line` variants via `ELSH` axis)                                        | `geist/font/pixel/grid`, `/square`, `/circle`, `/triangle`, `/line`, or `/variable`                    | **Optional** — strictly for occasional hero display words, launch badges, or retro technical accents. Never use for body text or long titles |

### Scale & Typesetting Rules

Use **3 weights only** for UI/blog text: `400` (copy), `500` (UI/buttons/labels/links), `600` (headings & strong). Never apply `700`/`800` on large Geist Sans headlines.

| Geist Class Role            | Size / Line-Height                               | Tracking              | Weight | Usage                                                   |
| --------------------------- | ------------------------------------------------ | --------------------- | ------ | ------------------------------------------------------- |
| `heading-72`–`heading-48`   | `48px / 56px` (index hero; mobile `32px / 40px`) | `-0.06em`             | `600`  | Page hero title (`h1`)                                  |
| `heading-40`                | `40px / 1.1`                                     | `-0.045em`            | `600`  | Blog detail title (`h1`)                                |
| `heading-32` / `heading-24` | `24px–32px / 1.25`                               | `-0.04em` / `-0.03em` | `600`  | Section headings (`h2`), featured titles                |
| `heading-20` / `heading-16` | `16px–20px / 1.35`                               | `-0.02em`             | `600`  | Feed card titles (`h3`), subheads                       |
| `copy-16`                   | `16px / 1.65`                                    | `0`                   | `400`  | Article body prose (`65ch–72ch`)                        |
| `copy-14`                   | `14px / 1.5`                                     | `0`                   | `400`  | Card excerpts, default UI prose (`--ds-copy-secondary`) |
| `copy-13` / `copy-13-mono`  | `13px / 1.5`                                     | `0`                   | `400`  | Secondary metadata & inline code mentions               |
| `label-14` / `button-14`    | `14px / 20px`                                    | `0`                   | `500`  | Nav items, menu items, default buttons                  |
| `label-13` (`tabular-nums`) | `13px / 1.4`                                     | `0`                   | `400`  | Dates, counters, benchmark numbers                      |
| `label-12` (caps)           | `12px / 1.3`                                     | `+0.04em`             | `500`  | Tertiary category headers, calendar/TOC eyebrows        |

- Use nested `<strong>` inside `heading-*` or `copy-*` to create subtle vs. strong contrast pairs (`--ds-gray-1000` over `--ds-copy-secondary`).
- Always enable `tabular-nums` for dates, version tables, and before/after benchmark figures.
- Never apply positive letter-spacing to Geist Sans headings or body copy (caps `label-12` is the sole exception).

---

## 4. Materials, Elevation & Architectural Grid System

### Materials (Radii & Elevation)

Don't hand-roll random shadows or stack two materials on one element. Match elevation role to z-index band:

| Surface / Floating Role                 | Geist Material                       | Radius                    | Treatment                                                |
| --------------------------------------- | ------------------------------------ | ------------------------- | -------------------------------------------------------- |
| Resting card / input / button / snippet | `material-base` / `material-small`   | `6px` (`rounded-md`)      | `--ds-shadow-border` / `--ds-shadow-border-small`        |
| Raised card / code block / popover      | `material-medium` / `material-large` | `12px` (`rounded-xl`)     | `--ds-shadow-border-medium` / `--ds-shadow-border-large` |
| Tooltip (only element with stem)        | `material-tooltip`                   | `6px` (`rounded-md`)      | `--ds-shadow-tooltip`                                    |
| Command menu / dropdown                 | `material-menu`                      | `12px` (`rounded-xl`)     | `--ds-shadow-menu`                                       |
| Dialog / Modal                          | `material-modal`                     | `12px` (`rounded-xl`)     | `--ds-shadow-modal`                                      |
| Fullscreen takeover / drawer            | `material-fullscreen`                | `16px` (`rounded-2xl`)    | `--ds-shadow-fullscreen`                                 |
| Avatars, status dots, metadata pills    | —                                    | `9999px` (`rounded-full`) | Minimal or `shadow-border`                               |

### Geist `Grid` (Visible 1px Guide Layouts)

For landing sections, bento showcases (like `vercel.com/geist/introduction`), and featured blog bands:

- **Use visible hairline guides** (`gap-px bg-[var(--ds-gray-400)]` wrapper with `bg-[var(--ds-background-100)]` cells, OR explicit single-sided borders) where rule lines are part of the visual architecture.
- **Solid cell occlusion:** Give spanning/featured cells an opaque `bg-[var(--ds-background-100)]` so grid guides clip cleanly behind them instead of bleeding through.
- **Nesting limit:** Never nest guide Grids more than 1 level deep—overlapping guides add noise and break cell rhythm.
- **Plain content fallback:** Use ordinary Tailwind `grid grid-cols-* gap-6` when guide lines aren't meant to be visible.
- **Responsive breakpoints:** Explicitly define column/row reflow across mobile (`1 col`), tablet (`2 col`), and desktop (`3–12 col`).
- **Accessibility:** Mark decorative guide lines and optional `+` crosshair markers `aria-hidden="true"`. Keep tab order matching reading order. Ensure interactive cells receive their own `--ds-focus-ring`.
- Optional subtle dashed guides (`border-dashed`) or corner `+` crosshair accents may be used sparingly on hero or showcase dividers.

---

## 5. Geist Component & Pattern Vocabulary (Blog Mapping)

Prefer these canonical Geist component patterns when building or refactoring blog UI:

| UI Need                     | Geist Component Pattern                          | Implementation Details                                                                                                                                                                          |
| --------------------------- | ------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Top command search          | **Search Input + Command Menu + Keyboard Input** | `h-8`, `rounded-md`, `bg-[var(--ds-gray-100)]`, shadow-border, right-aligned `<kbd>` (`⌘K` / `CtrlK`) in Geist Mono                                                                             |
| CLI install / quick command | **Snippet**                                      | Single-line terminal box (`rounded-md`, `font-mono text-[13px]`, `$ ` prompt muted in `--ds-gray-700`, right-aligned **Copy Button** with checkmark feedback). E.g. `$ npx create-next-app`     |
| Article code examples       | **Code Block + Copy Button**                     | `rounded-xl`, optional filename header bar, Shiki dual themes (`--shiki-light` / `--shiki-dark`), scrollable `<pre>`                                                                            |
| Inline code tokens          | **Code**                                         | `font-mono text-[0.875em] px-1.5 py-0.5 rounded-[5px] bg-[var(--ds-gray-100)] shadow-[var(--ds-shadow-border)]`                                                                                 |
| Callouts / migration alerts | **Note**                                         | `rounded-xl p-4`, subtle tinted background (`--ds-blue-200`, `--ds-amber-200`, `--ds-red-200`, `--ds-green-200`) + 1px shadow-border                                                            |
| Author chips / metadata     | **Avatar + Entity / Relative Time Card**         | Overlapping `24px` circular avatars with `2px` surface ring + `+N` overflow badge; hoverable timestamp tooltip if desired                                                                       |
| Tags / release labels       | **Badge / Pill / Status Dot**                    | Compact `12px`, `rounded-full` or `rounded-md`, `gray-200` neutral fill by default; colored `Status Dot` (`6px–8px`) for live/beta/security states                                              |
| Theme toggle                | **Theme Switcher**                               | 3-way segmented pill (`system`, `light`, `dark`), `rounded-full p-0.5 shadow-[var(--ds-shadow-border)]`, active state `bg-[var(--ds-gray-200)] text-[var(--ds-gray-1000)]`, `role="radiogroup"` |
| Post navigation & layout    | **Breadcrumbs + Separator + Pagination + Tabs**  | Hairline-separated top breadcrumbs, bottom Prev/Next cards, `Show more` button for long archives                                                                                                |
| Loading / fallback states   | **Skeleton / Empty State / Error Card**          | Monochrome Geist styling matching card geometry                                                                                                                                                 |

### Terminal & Code Theme Alignment

- Style embedded terminal snippets and CLI output strictly from Geist tokens: neutral canvas (`--ds-background-100`), muted prompts (`--ds-gray-700`), crisp primary command ink (`--ds-gray-1000`), and semantic syntax colors from the 10 Geist scales (Blue/Teal/Green/Amber/Red/Purple) so terminal blocks harmonize with the page in both light and dark themes.

### Brand Assets & Iconography Discipline

- Use **uniform thin-stroke monochrome icons** (e.g., `1.5px` stroke, Lucide / Geist-style geometric icons) tailored for developer tools.
- Keep brand marks monochrome in navigation and footers. Only show bare brand symbols (instead of full logotypes) in constrained spaces or multi-brand icon rows.
- In plain-text contexts, the Vercel symbol may be rendered as `▲` (`U+25B2`). Respect exact brand casing conventions (e.g., `eve` strictly lowercase if ever referenced).

---

## 6. Layout Blueprints

### A. Sticky Header (`height: 64px`)

- `sticky top-0 z-40 border-b border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)]/80 backdrop-blur-md`.
- Left: Brand mark + 4–6 concise `14px` nav links (`--ds-gray-900` → active/hover `--ds-gray-1000`).
- Right: `Search… ⌘K` trigger + compact primary button (`--ds-gray-1000` bg, `--ds-background-100` ink; auto-inverts in dark mode).
- Mobile: Collapse links into a crisp menu drawer without horizontal overflow.

### B. Blog Index (`/blog`)

1. **Compact Hero Band:** Single `h1` (`48px` desktop / `32px` mobile, `-0.06em`, weight `600`), optional 1-line subtitle (`16px`, `--ds-copy-secondary`), generous whitespace above the top hairline divider.
2. **Featured + Secondary Updates Band (Bento Hairline Grid):**
   - Optional 2-column or 12-column hairline grid (`lg:col-span-8` Featured Articles + `lg:col-span-4` Security/Release/Notes list).
   - Featured cards: date (`tabular-nums`), bold `h3` (`20px–24px`), concise 2-line excerpt, bottom-pinned avatar stack (`+N`) + author/team names.
   - Side updates column: label + hairline-separated date/title rows + `"View all ... →"` link.
3. **All Posts Feed:**
   - Section heading + hairline-divided responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`) **or** clean hairline-separated editorial rows.
   - **Text-first card anatomy** (zero required cover images): Date (`13px tabular-nums`) → Title (`18px–20px font-semibold -0.02em`) → Summary (`14px copy-secondary line-clamp-3`) → Author line pinned to bottom (`flex flex-col` + `mt-auto pt-4`).
   - Entire card clickable with subtle hover fill (`hover:bg-[var(--ds-gray-100)]`) and visible `--ds-focus-ring`.

### C. Blog Post Detail (`/blog/[slug]`)

1. **Top Meta & Breadcrumb Row:** Date (`tabular-nums`), dot separator, back link (`Blog`), optional `Copy` / share button (`h-7 px-2.5 text-[13px] rounded-md shadow-border`).
2. **Article Header:** `h1` (`40px–48px font-semibold tracking-[-0.045em] leading-[1.1]`), author row (avatars + names + reading time), bottom hairline divider.
3. **Body + Sticky TOC Grid (Desktop):** Main prose column (`min-w-0 max-w-[72ch]`) + right-side sticky **`On this page`** TOC (`hidden lg:block w-[220px] xl:w-[240px] sticky top-24`, `13px`, active link in `--ds-gray-1000 font-medium`, indented by heading level).
4. **Technical Prose (`.markdown-body`):**
   - Paragraphs: `16px / 1.65`, `margin-block: 1.25em`.
   - Headings (`h2`–`h4`): `scroll-mt-24`, negative tracking, subtle hover `#` anchor link.
   - Inline links: `--ds-blue-900` (or underlined `--ds-gray-1000` shifting to `--ds-blue-900`), `underline-offset-[3px]`.
   - Code Blocks (Shiki dual-theme), `Snippet` blocks, `Note` callouts, hairline-only responsive tables (`overflow-x-auto rounded-xl shadow-[var(--ds-shadow-border)]`), and optional 2-column `Before / After` (`Cold / Cached`) benchmark metric cards in `tabular-nums`.
   - Bottom Prev / Next hairline-separated post navigation.

### D. Optional Docs-Style Left Sidebar (for multi-section knowledge/wiki blogs)

If the project organizes content into hierarchies (like `vercel.com/geist/introduction`):

- Fixed/sticky left sidebar (`w-[240px]`, right hairline border `border-r border-[var(--ds-gray-alpha-400)]`) with grouped `13px–14px` section headers (`Foundations`, categories, etc.).
- Active item highlighted with a subtle `bg-[var(--ds-gray-100)] text-[var(--ds-gray-1000)] rounded-md` pill.

### E. Footer

- `border-t border-[var(--ds-gray-alpha-400)] bg-[var(--ds-background-200)]`.
- 4 structured link columns + optional compact newsletter input & submit button.
- Bottom bar: copyright + **3-way Theme Switcher** (`system`, `light`, `dark`).

---

## 7. Accessibility, Performance & Motion

- Minimum **4.5:1** contrast for all text/links/dates, and **3:1** for interactive borders/guide lines in BOTH light and dark themes.
- Keyboard accessible `:focus-visible` ring (`--ds-focus-ring`) on all interactive controls, cards, TOC links, snippets, and theme toggles.
- `aria-label` on icon-only buttons, `aria-hidden="true"` on decorative grid guides/crosshairs, `role="radiogroup"` on the Theme Switcher.
- Respect `prefers-reduced-motion: reduce` for transitions and smooth scroll.
- Load only the font sub-packages you use; never preload Geist Serif or Geist Pixel unless rendered above the fold.
- Keep `not-found.tsx` and `error.tsx` inside the same monochrome Geist layout (`tabular-nums` code, hairline container, single high-contrast recovery button).

---

## 8. Do's & Don'ts (Strict Guardrails)

- **DO** separate regions with whitespace, Geist negative tracking, and single 1px hairlines.
- **DO** use `--ds-shadow-border` and translucent material shadows.
- **DO** distinguish solid `gray` (default) from `gray-alpha` (overlays/shadows/blended hairlines).
- **DO** test every page, `.markdown-body` block, table, snippet, and Shiki code theme in both light and dark modes.
- **DON'T** add purple/blue SaaS gradients, glassmorphism glow blobs, animated orbs, or busy stock thumbnails on blog cards.
- **DON'T** double-up borders on adjacent grid cells or nest guide Grids more than 1 level deep.
- **DON'T** use opaque shadows (avoid gray halos) or positive tracking on Geist Sans headings/body.
- **DON'T** overuse Geist Serif or Geist Pixel—Geist Sans + Geist Mono carry 95%+ of a developer blog.
- **DON'T** break existing Markdown sanitization (`rehype-raw`), SEO metadata, `sitemap`, `robots`, or routing logic when applying visual changes.

---

## 9. Verification Checklist

Before completing work, confirm:

1. `Geist` and `Geist Mono` load cleanly via CSS variables with `antialiased` (and optional Serif/Pixel only if explicitly requested).
2. Zero raw hex leaks remain in new UI components outside `app/globals.css`.
3. Light and dark modes switch cleanly across Background 1/2, solid/alpha borders, translucent shadows, snippets, notes, tables, and Shiki code blocks.
4. No double borders or nested guide Grids exist; decorative guides carry `aria-hidden="true"`.
5. `/blog` renders cleanly with aligned card footers; `/blog/[slug]` renders `65ch–72ch` prose, `scroll-mt-24` anchors, sticky `On this page` TOC, copyable code/snippets, and overflow-safe tables.
6. Build, typecheck, and existing unit tests pass with zero regressions.
