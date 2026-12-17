# Pipedream Ventures — Design System & Craft Guide

**Canonical Figma (`Pipedream Design System`):** [Overview](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=56-2) · [Foundations](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=18-2) · [Components](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=18-18) · [Flows & Growth](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=21-2) · [Inspo](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=14-2)

Scope: Baseline design standard for Pipedream Ventures products and new prototypes. When an existing product has its own `DESIGN.md` and tokens, that product's system wins; flag conflicts instead of silently overriding them.

---

## 1. The Bar

Start every screen with one sentence: **who is the user, what is the main object, and what is the next action?**

- **One screen, one task (Nick Babich):** Give every screen one clear primary job and strip away chrome so the content itself is the interface ("Invisible UI").
- **Polish bar:** Airbnb and Luma for polish, Linear for focused product UI, Apple for platform feel, Wabi and [untitled] for neutral canvases where content carries the color.
- **Hierarchy before decoration:** Solve type roles, spacing, alignment, and contrast before adding borders, cards, or color.
- **One hero, one left edge, one primary color per screen.**
- **Every element earns its place:** Skip filler titles, redundant subtitles, tracked all-caps eyebrows, one-sided accent bars, border rings, and yellow washes.
- **Real content:** Real photos, real data, real copy. Let great art run full bleed, including behind the status bar and Dynamic Island on iPhone.

---

## 2. Color & Surfaces (Baseline Defaults)

Keep the palette calm and neutral so artwork, photography, and user content do the work of making the screen feel alive.

| Role | Token | Value | Usage |
| --- | --- | --- | --- |
| Ground | `--bg` | `#FFFFFF` | True bright white canvas (dark only when the activity calls for it) |
| Surface | `--surface` | `#F5F5F7` | Subtle fills, segmented tracks, inputs, quiet chips |
| Hairline | `--hairline` | `#F0F1F3` / `rgba(15,17,21,0.06)` | Very, very faint internal dividers only where spacing alone cannot separate |
| Border | `--border` | `#D4D8E0` | Crisp 1px card and control edges |
| Primary Ink | `--ink` | `#0F1115` | Titles, primary copy, active icons |
| Secondary Ink | `--ink-2` | `#525866` | Supporting copy, secondary labels |
| Muted Ink | `--ink-3` | `#6E7687` | Timestamps, metadata, hints |
| Primary Accent | `--accent` | `#2563EB` | Sole action color per product (replace with the product's brand accent) |
| Frosted Glass | `--glass` | `rgba(255,255,255,0.84)` | Floating nav and controls only (`blur(20px) saturate(180%)`) |

Rules:
- One primary accent color per product. Never assign per-feature accent colors.
- No tinted pill washes on repeated list values (quantities, tags, inline numbers). Use crisp ink weight contrast (`600` next to `400`) and subtle underline or hover feedback instead.
- No decorative gradients, neon glows, or muddy gray-on-gray contrast.
- Show selection with a clear mark, weight, or crisp border rather than graying out everything else.

---

## 3. Typography

- **System fonts** at default tracking unless the product's `DESIGN.md` specifies otherwise (SF Pro on iOS/macOS, Geist or clean sans on web).
- **Three clear roles per screen:** Screen Title, Primary Content / Values, Quiet Metadata.
- **Weights a step apart:** Pair Regular (`400`) next to Semibold (`600`). Two semibolds side by side compete.
- **Tabular numerals:** Always apply `font-variant-numeric: tabular-nums` to live counters, prices, timers, and measurements so digits never jitter. Format numbers for humans (clean fractions, sensible rounding), never raw floats.
- **Sentence case everywhere.** Never oversize body copy, prompts, captions, or CTAs.
- **Consistency:** Same kind of thing gets the same style everywhere (all list rows, all chips, all section headers).

---

## 4. Spacing, Grid & Optical Alignment

If a screen feels off, check **spacing first, then weight**.

### 4/8 Spacing Scale (Measured by Visible Baseline)

| Token | Value | Where to use |
| --- | --- | --- |
| `--space-1` | `4px` | Label to the value directly underneath (tight group) |
| `--space-3` | `12px` | Sibling rows and side-by-side controls |
| `--space-4` | `16px` | Screen edge inset, inside cards, title to content |
| `--space-6` | `24px` | Between sections, sheet/modal title to content, bottom safe area / above keyboard |

### Canonical Post / Recipe Detail Vertical Spacing
- **Hero image → Title:** `16px`
- **Title → Metadata row (author, time, tags):** `8px`
- **Metadata → Action / segmented bar:** `16px`
- **Between major sections:** `24px` (with an ultra-faint inset divider only when spacing alone isn't enough)
- **Section header → First row & sibling rows:** `12px` (`4px` label-to-value inside one group)
- **Last item → Bottom safe area:** `24–32px`

Rules:
- **Measure visible gaps, not code padding.** A 44pt tap target or avatar box adds hidden slack; verify the actual distance between baselines in the screenshot.
- **Proximity:** Gap between groups must be at least 2× the gap inside a group. When unsure, go up one token step.
- **One left edge:** Every section shares the same left and right inset. Never center a block over left-aligned content.
- **Optical alignment:** Center glyphs, icons, and labels on both axes inside buttons and rows (verify on a 4× crop). Nudge asymmetric glyphs like play triangles ~1/10 right. Icons never touch their container edge. Close `X` sits top-right in line with the title.

---

## 5. Geometry, Controls & Platform Feel

- **Matched & concentric shapes:** Use capsules (`999px`) for true pills, circles for round icon buttons, and a consistent rounded-rect scale (`6px` chips/badges, `8px` buttons/inputs, `12px` cards/sheets). Nested corners follow `outerRadius = innerRadius + padding` so cards and inner controls look concentric instead of pinched.
- **Touch, pointer & inputs:** Every interactive target is at least `44×44 pt` (use invisible hit-area expansion on compact inline controls). Mobile inputs are at least `16px` font size so iOS Safari never auto-zooms on focus. Gate hover effects to `@media (hover: hover) and (pointer: fine)`. On desktop web, every clickable element shows `cursor: pointer`.
- **Responsive composition:** Prefer clean single-column responsive layouts for reading, docs, and reference pages instead of rigid multi-column card grids or fixed side rails. Verify both `320×568` and `390×844` on mobile with zero clipping or horizontal overflow.
- **Dividers and edges:** Use proximity and hierarchy before adding boxes. Favor crisp `1px` low-contrast borders or tight micro-shadows over muddy drop shadows. Horizontal dividers must be **very, very faint** (`rgba(15,17,21,0.06)` / `#F0F1F3` inset hairline, aligned to content) — never strong or dark gray rules.
- **Apple platform references:** Study live SwiftUI patterns in [Food Truck (Spacing & Large Text)](https://developer.apple.com/documentation/swiftui/food-truck-building-a-swiftui-multiplatform-app), [Backyard Birds (Tabs & Sidebars)](https://developer.apple.com/documentation/swiftui/backyard-birds-sample), and [Landmarks (Menus & Motion)](https://developer.apple.com/documentation/swiftui/landmarks-building-a-swiftui-multiplatform-app).

### Native Platforms & Web Foundations (iOS · Android · Web)
- **Lean on real primitives first:**
  - **iOS:** Native SwiftUI / UIKit (Apple HIG) — native navigation, tab bars, sheets, alerts, and pickers. Respect native iOS minimum heights on controls and segmented controls (`44pt` minimum touch target).
  - **Android:** Native Jetpack Compose / Material 3 — edge-to-edge system bars, predictive system back gesture (never trap Back inside custom modals), and native touch ripples instead of faking iOS chrome.
  - **Web:** Lean on **shadcn/ui** (Radix / Base UI primitives + Tailwind) for accessible dialogs, popovers, menus, sheets, focus traps, and keyboard support — styled with the product's own tokens rather than hand-rolling custom primitives.
- **Navigation & views (Home · Gallery · List · Detail):** Use a native tab bar (3–5 destinations) for top-level views and native push navigation (`‹` back) for detail screens. Pick **Cards / Home** for browsing rich items (photo + title + quiet meta), **Gallery / Grid** when artwork leads (2–3 columns, minimal chrome), **List** for fast scanning of dense items (thumbnail + title + subtitle, ultra-faint `4%` inset hairlines), and **Detail** for full-bleed hero + actions + structured sections.
- **No grabber handles on sheets:** Never show grabber pills on sheets; simple modal sheets that dismiss by tapping outside, swiping, or tapping `✕` are enough. Keep one consistent `✕` button size (`32pt` visual circle, `44pt` hit target) and consistent sheet padding (`16px` edge, `24px` title-to-content) across every screen.
- **No vertical scroll bars:** Always hide vertical scroll indicators on scroll views (`.scrollIndicators(.hidden)` / `showsIndicators: false` in SwiftUI; hide scrollbars on mobile web).
- **Modal `✕` button placement (Apple HIG):** Titleless compact half-sheets (like Create pickers) omit the empty nav bar and floating `✕` so content sits tight to the top edge (tap the dimmed scrim or swipe down to dismiss). Titled and full-height sheets put `✕` **top-right** when dismiss-only, or **top-left** (or `Cancel`) whenever a primary confirm action (`✓` / `Save` / `Done`) owns top-right.
- **Errors — native alerts or full-screen states (no inline errors):** Avoid inline field errors and validate-as-you-type red text. Use a native centered alert (`UIAlertController` style) to explain simple errors clearly, and a calm full-screen error state with explanation and Retry for bigger failures.
- **Confirm destructive or important actions:** Use a native alert or centered alert modal that names the action (e.g., `"Delete this song?"` with `Cancel` and `Delete`).
- **Content vs. Liquid Glass (iOS 26+):** Keep content solid and quiet; reserve Liquid Glass strictly for floating navigation and controls above content (tab bars, toolbars, action pills). Never put glass on content cards or stack glass on glass.
- **Semantic colors & Dark Mode:** Bind to semantic system roles (`primary`/`secondary`/`tertiary` labels, `systemBackground`, `groupedBackground`) rather than hardcoded hex so Dark Mode and elevated sheets adapt cleanly.
- **Dynamic Type & accessibility:** Reflow horizontal rows into vertical stacks at larger text sizes instead of truncating inside fixed-height boxes; verify VoiceOver order and `Reduce Transparency` fallbacks.
- **Safe areas, keyboard & floating-bar clearance:** Never let the Dynamic Island, home indicator, or soft keyboard clip a control; keep primary CTAs reachable above the keyboard while typing (`keyboardLayoutGuide` / `imePadding`) and add bottom scroll padding so the last row clears floating tab bars.
- **Async & long-running jobs:** For AI renders, uploads, or exports, keep the user unblocked, show clear status, survive app backgrounding, and never lose the draft or double-submit.
- **Subtle haptics:** Pair native controls with subtle system haptics on meaningful state changes.

---

## 6. Domain Model, First Use & Motion

### Domain Model First (Before UI)
Before laying out a screen, write down the 3–5 non-negotiable invariants of the job:
1. What messy, real-world inputs will people actually paste, upload, or enter?
2. What values must transform together, and what values must **never** be transformed blindly (temperatures, times, labels, IDs, setup steps)?
3. What stays invariant under reordering, undo, reload, or screen-size changes?
4. **Single source of truth:** Live preview, saved state, and exported output must derive from the exact same data model and math.

### First Use & Direct Manipulation
- **Open on something worth touching:** Give a beginner a realistic starting point they can manipulate immediately — no empty form wall, no setup wizard unless the answer changes the result.
- **Separate demo from user work:** Keep the starter example cleanly separate so the user's first paste, upload, or edit never mixes into the demo.
- **Edit the result directly:** Let people tap or drag the artifact itself and watch dependent values update live (see [Opal](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=40-2) and [\[untitled\]](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=37-2)).
- **Save automatically:** Every change persists immediately; reopening restores exact state, selection, and progress.

### Motion & Interaction Craft
- **Native platform motion first:** On iOS and Android, default to native platform motion (navigation, sheets, transitions) — add custom animation only when it earns its keep.
- **Physical press feedback:** Scale buttons and interactive cards slightly on press (`scale(0.97)`) so taps feel immediate; keep button widths fixed during loading or state swaps so nothing shifts horizontally.
- **Anchored entrances:** Popovers, sheets, and menus enter from `scale(0.95)` + `opacity: 0` (never `scale(0)`) with `transform-origin` anchored to the trigger.
- **Real easing & speed:** Track drags directly under the finger; use a strong custom ease-out (`cubic-bezier(0.23, 1, 0.32, 1)`, ~200ms) for entrances/exits — never default CSS `ease` or `linear`. High-frequency actions (keyboard nav, rapid toggles, tab switches) stay instant or ≤100ms.
- **GPU-only & interruptible:** Animate only `transform` and `opacity` (never `height`/`width`/`top`/`left`), stay interruptible mid-flight, respect `prefers-reduced-motion`, and skip redundant confirmation banners when the updated UI already proves the action worked.
- Primary actions respond immediately and prevent duplicate effects.

---

## 7. Onboarding, Paywalls & Sharing

### Onboarding & Paywalls
- **Canonical flow:** `Landing / Splash → Auth → Quiz → Paywall with trial → App`.
- **Quiz questions must earn their place:** Ask only questions whose answers actually personalize or improve the experience; skip filler explainers.
- **One primary offer & CTA:** Show clear price hierarchy, honest trial copy, one primary action, and quiet secondary links (Restore, Terms). Never copy weekly-only dark patterns.

### Sharing & Growth
Follow the full Value Path from creator to recipient ([Flows & Growth in Figma](https://www.figma.com/design/KHC6qoVP2ejd5zN1JKst0Q?node-id=21-2)):
- **Distinguish Save, Share, and Sent:** Downloading a file or copying a link is never "Sent".
- **Self-contained exports:** An exported file, image, or text note must let someone finish their job without the app.
- **Recipient flow:** Check the link preview (`og`), the signed-out landing screen, and the recipient's first action.

---

## 8. Pre-Ship Verification (Look Before You Show)

Run these four checks before showing any screen or build:
1. **Unseen real-world input:** Feed in messy content you did not write for your parser (headers, fractions, ranges, edge dates, rotated photos). Predict the exact right answer first and verify every line.
2. **State, undo, and reload:** Make two edits, undo the second, edit an earlier item while active/paused, reload, and verify nothing drifted. Handle failed storage cleanly without claiming "Saved".
3. **Export fidelity:** Verify the downloaded, copied, or shared output matches the live screen 1:1 after an edit. Invalidate stale exports immediately on change.
4. **Two-width visual & 4× crop check:** Screenshot first use, mid-interaction, and result at `320×568` and `390×844` (touch + keyboard). Crop in on icon buttons and tight rows to verify optical centering, 44pt targets, focus traps, and clean wrapping.
