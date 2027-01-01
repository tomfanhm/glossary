---
title: "Visual Hierarchy & Layout"
domain: ui-ux
topic: visual-hierarchy-and-layout
lang: en
tags:
  - ui-ux
  - visual-hierarchy-and-layout
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ui-ux/visual-hierarchy-and-layout.md) | [日本語](../../ja/ui-ux/visual-hierarchy-and-layout.md)

# Visual Hierarchy & Layout

> **UI / UX** — Technology-agnostic visual composition, typographic rhythm, and spatial layout principles that turn generic screens into clear, scannable interfaces.

## Terms on This Page

- [Visual Hierarchy](#visual-hierarchy)
- [F-Pattern & Z-Pattern Scanning](#f-pattern-z-pattern-scanning)
- [Above the Fold](#above-the-fold)
- [Optical Alignment](#optical-alignment)
- [Modular Type Scale](#modular-type-scale)
- [Vertical Rhythm](#vertical-rhythm)
- [Negative Space](#negative-space)
- [Information Density](#information-density)
- [Focal Point](#focal-point)
- [Elevation Hierarchy](#elevation-hierarchy)
- [Squint Test](#squint-test)
- [Figure-Ground Separation](#figure-ground-separation)
- [Semantic Color System](#semantic-color-system)
- [Tabular Numerals](#tabular-numerals)
- [Optimal Line Length (Measure)](#optimal-line-length-measure)
- [Bento Grid](#bento-grid)
- [Asymmetric Balance](#asymmetric-balance)
- [UI Chrome Minimization](#ui-chrome-minimization)
- [Content Priority Reflow](#content-priority-reflow)
- [Tonal Elevation & Surface Container Roles](#tonal-elevation-surface-container-roles)
- [Safe Area Insets](#safe-area-insets)
- [Dynamic Type & Reflow Scaling](#dynamic-type-reflow-scaling)
- [Translucent Materials & Vibrancy](#translucent-materials-vibrancy)
- [Supporting Pane Canonical Layout](#supporting-pane-canonical-layout)

---

## Visual Hierarchy

Deliberately ranking elements by size, contrast, weight, and placement so the user's eye naturally reads the primary message, secondary details, and tertiary metadata in order.

**Prompt Example:**

```text
Establish a stronger visual hierarchy on the pricing card: make the monthly price the dominant element, mute the billing cadence label, and style the primary CTA with higher contrast than secondary links.
```

**Tags:** `visual-design` `layout` `typography`

**Related Terms:** [Focal Point](./visual-hierarchy-and-layout.md#focal-point) · [Squint Test](./visual-hierarchy-and-layout.md#squint-test) · [Modular Type Scale](./visual-hierarchy-and-layout.md#modular-type-scale)

---

## F-Pattern & Z-Pattern Scanning

Designing content-heavy pages for F-shaped left-aligned scanning (strong headings and leading keywords) and sparse landing pages for Z-shaped diagonal flow ending at the primary CTA.

**Prompt Example:**

```text
Restructure the SaaS hero section around a Z-pattern scanning flow: place the brand mark top-left, login/CTA top-right, value headline across the middle, and the primary signup button at the bottom-right anchor.
```

**Tags:** `visual-design` `layout` `reading-behavior`

**Related Terms:** [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Above the Fold](./visual-hierarchy-and-layout.md#above-the-fold) · [Focal Point](./visual-hierarchy-and-layout.md#focal-point)

---

## Above the Fold

The content visible in the initial viewport before scrolling; it must communicate what the product does and offer a clear next step without cramming every feature into the first screen.

**Prompt Example:**

```text
Tighten the hero spacing so the headline, concise subcopy, primary CTA, and product preview all sit comfortably above the fold on a 1280x720 desktop viewport.
```

**Tags:** `visual-design` `layout` `conversion`

**Related Terms:** [F-Pattern & Z-Pattern Scanning](./visual-hierarchy-and-layout.md#f-pattern-z-pattern-scanning) · [Focal Point](./visual-hierarchy-and-layout.md#focal-point) · [UI Chrome Minimization](./visual-hierarchy-and-layout.md#ui-chrome-minimization) · [Responsive & Priority Image Loading](../frontend/performance.md#responsive-priority-image-loading) · [LCP Sub-Parts Breakdown](../frontend/performance.md#lcp-sub-parts-breakdown) · [Critical Rendering Path & Render-Blocking Control](../frontend/rendering-and-architecture.md#critical-rendering-path-render-blocking-control)

---

## Optical Alignment

Adjusting element coordinates slightly away from mathematical centering so asymmetric shapes—like triangular play icons, rounded letters, or pill badges—appear genuinely balanced to the human eye.

**Prompt Example:**

```text
Apply optical alignment to the circular video play button by nudging the right-pointing triangle 2px to the right so it looks visually centered inside the circle.
```

**Tags:** `visual-design` `precision` `iconography`

**Related Terms:** [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Vertical Rhythm](./visual-hierarchy-and-layout.md#vertical-rhythm)

---

## Modular Type Scale

A harmonious set of font sizes derived from a consistent mathematical ratio (such as 1.25 Major Third) rather than arbitrary pixel picks, ensuring predictable contrast between heading levels.

**Prompt Example:**

```text
Replace the ad-hoc heading font sizes with a 1.25 modular type scale anchored at a 16px body size, and pair each step with tight display line-heights for headings and relaxed line-height for body copy.
```

**Tags:** `typography` `visual-design` `design-system`

**Related Terms:** [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Vertical Rhythm](./visual-hierarchy-and-layout.md#vertical-rhythm) · [Optimal Line Length (Measure)](./visual-hierarchy-and-layout.md#optimal-line-length-measure)

---

## Vertical Rhythm

Aligning line heights, element heights, and vertical margins to multiples of a single base spacing unit (commonly 4px or 8px) so pages feel calm, structured, and intentional.

**Prompt Example:**

```text
Enforce an 8px vertical rhythm across the settings page: snap all section gaps, form field spacing, and card paddings to 4px/8px increments so vertical spacing feels cohesive.
```

**Tags:** `layout` `typography` `spacing`

**Related Terms:** [Modular Type Scale](./visual-hierarchy-and-layout.md#modular-type-scale) · [Negative Space](./visual-hierarchy-and-layout.md#negative-space) · [Optical Alignment](./visual-hierarchy-and-layout.md#optical-alignment)

---

## Negative Space

Intentional empty space around and between elements that establishes grouping, directs attention, and eliminates the need for heavy divider lines and nested boxes.

**Prompt Example:**

```text
Remove the redundant gray borders between dashboard cards and use generous negative space—24px internal padding and 32px section gaps—to separate groups cleanly.
```

**Tags:** `visual-design` `layout` `spacing`

**Related Terms:** [Vertical Rhythm](./visual-hierarchy-and-layout.md#vertical-rhythm) · [Information Density](./visual-hierarchy-and-layout.md#information-density) · [UI Chrome Minimization](./visual-hierarchy-and-layout.md#ui-chrome-minimization)

---

## Information Density

Calibrating the ratio of data to whitespace to match user intent—keeping operational dashboards compact and scannable while keeping marketing and reading views airy and relaxed.

**Prompt Example:**

```text
Increase information density on the order management table for operations staff: tighten row height to 36px, inline status badges, and surface key metrics without requiring horizontal scrolling.
```

**Tags:** `layout` `dashboards` `usability`

**Related Terms:** [Negative Space](./visual-hierarchy-and-layout.md#negative-space) · [Tabular Numerals](./visual-hierarchy-and-layout.md#tabular-numerals) · [Bento Grid](./visual-hierarchy-and-layout.md#bento-grid)

---

## Focal Point

Designating one unmistakable visual anchor per view or component so competing buttons, banners, and badges never fight for the user's primary attention.

**Prompt Example:**

```text
Give the checkout summary a single focal point: demote 'Apply Coupon' and 'Continue Shopping' to ghost/text styles so only the 'Complete Order' button carries solid accent weight.
```

**Tags:** `visual-design` `hierarchy` `conversion`

**Related Terms:** [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Squint Test](./visual-hierarchy-and-layout.md#squint-test) · [Above the Fold](./visual-hierarchy-and-layout.md#above-the-fold)

---

## Elevation Hierarchy

Using consistent layered depth cues—surface luminance shifts, subtle borders, and directional shadows—to distinguish base canvas, cards, sticky bars, dropdowns, and modals.

**Prompt Example:**

```text
Define a 4-tier elevation hierarchy for both light and dark modes: flat canvas at level 0, subtle border cards at level 1, floating popovers at level 2, and modal dialogs with backdrop scrims at level 3.
```

**Tags:** `visual-design` `depth` `surfaces`

**Related Terms:** [Figure-Ground Separation](./visual-hierarchy-and-layout.md#figure-ground-separation) · [Semantic Color System](./visual-hierarchy-and-layout.md#semantic-color-system) · [Affordance](./interaction-patterns.md#affordance) · [Stacking Context Isolation](../frontend/rendering-and-architecture.md#stacking-context-isolation) · [Native Popover & `<dialog>` Top Layer](../frontend/accessibility-engineering.md#native-popover-dialog-top-layer)

---

## Squint Test

Evaluating a layout as if blurred so fine text disappears, verifying whether the primary CTA, section boundaries, and visual grouping remain immediately readable at a glance.

**Prompt Example:**

```text
Audit this dashboard layout against the squint test: strengthen section headings, unify card background contrast against the canvas, and ensure the primary action still stands out when fine details are ignored.
```

**Tags:** `visual-design` `critique` `hierarchy`

**Related Terms:** [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Focal Point](./visual-hierarchy-and-layout.md#focal-point) · [Figure-Ground Separation](./visual-hierarchy-and-layout.md#figure-ground-separation)

---

## Figure-Ground Separation

Creating clear tonal or contrast separation between the background canvas (ground) and foreground interactive cards, dialogs, or content blocks (figure) so users never lose spatial orientation.

**Prompt Example:**

```text
Improve figure-ground separation in the workspace UI by shifting the page canvas to a soft neutral tint while keeping interactive cards pure surface white with a crisp 1px hairline border.
```

**Tags:** `visual-design` `gestalt` `contrast`

**Related Terms:** [Elevation Hierarchy](./visual-hierarchy-and-layout.md#elevation-hierarchy) · [Semantic Color System](./visual-hierarchy-and-layout.md#semantic-color-system) · [Squint Test](./visual-hierarchy-and-layout.md#squint-test)

---

## Semantic Color System

Naming and assigning colors by functional role—such as surface, text-muted, accent, success, warning, and destructive—rather than raw palette hues so themes stay consistent and accessible.

**Prompt Example:**

```text
Refactor the hardcoded hex colors into a semantic color system with tokens for canvas, surface, border-subtle, text-primary, text-muted, accent, and destructive so dark mode switches cleanly.
```

**Tags:** `visual-design` `color` `design-system`

**Related Terms:** [Elevation Hierarchy](./visual-hierarchy-and-layout.md#elevation-hierarchy) · [Figure-Ground Separation](./visual-hierarchy-and-layout.md#figure-ground-separation) · [Forced Colors & High Contrast Support](../frontend/accessibility-engineering.md#forced-colors-high-contrast-support)

---

## Tabular Numerals

Rendering digits with uniform equal widths so columns of prices, timestamps, and live counters align cleanly vertically and never jitter horizontally as values update.

**Prompt Example:**

```text
Apply tabular numerals to all numeric columns, KPI counters, and countdown timers in the financial dashboard so decimals align vertically and live updates do not cause layout jitter.
```

**Tags:** `typography` `data-visualization` `tables`

**Related Terms:** [Information Density](./visual-hierarchy-and-layout.md#information-density) · [Modular Type Scale](./visual-hierarchy-and-layout.md#modular-type-scale)

---

## Optimal Line Length (Measure)

Constraining continuous prose blocks to roughly 45–75 characters per line (or ~30–40 CJK characters) so readers do not lose their place when scanning from the end of one line to the next.

**Prompt Example:**

```text
Constrain the documentation article body to an optimal line length of 65ch while allowing wide code blocks and data tables to break out cleanly to the full content column.
```

**Tags:** `typography` `readability` `layout`

**Related Terms:** [Modular Type Scale](./visual-hierarchy-and-layout.md#modular-type-scale) · [Vertical Rhythm](./visual-hierarchy-and-layout.md#vertical-rhythm) · [Negative Space](./visual-hierarchy-and-layout.md#negative-space)

---

## Bento Grid

A modular, asymmetrical grid of rounded, self-contained compartments inspired by Japanese bento boxes that organizes heterogeneous features, stats, and visuals into an effortlessly scannable overview.

**Prompt Example:**

```text
Redesign the product overview section as a responsive bento grid: feature a 2x2 hero capability card on the left paired with compact metric, integration, and live-status tiles on the right.
```

**Tags:** `layout` `visual-design` `dashboards`

**Related Terms:** [Information Density](./visual-hierarchy-and-layout.md#information-density) · [Asymmetric Balance](./visual-hierarchy-and-layout.md#asymmetric-balance) · [Negative Space](./visual-hierarchy-and-layout.md#negative-space) · [Container Queries](../frontend/rendering-and-architecture.md#container-queries)

---

## Asymmetric Balance

Achieving visual equilibrium without rigid mirror symmetry by counterbalancing a heavy element (like a bold headline or media frame) with purposeful whitespace and lighter structured content.

**Prompt Example:**

```text
Use asymmetric balance for the case-study header: place an editorial headline and metadata in a 4-column left rail balanced against an oversized 8-column visual showcase on the right.
```

**Tags:** `visual-design` `layout` `composition`

**Related Terms:** [Bento Grid](./visual-hierarchy-and-layout.md#bento-grid) · [Negative Space](./visual-hierarchy-and-layout.md#negative-space) · [Focal Point](./visual-hierarchy-and-layout.md#focal-point)

---

## UI Chrome Minimization

Stripping away redundant toolbars, decorative borders, heavy drop shadows, and wrapper panels so the user's actual content and data occupy the maximum visual real estate.

**Prompt Example:**

```text
Apply UI chrome minimization to the note-taking canvas: collapse secondary formatting controls into a slash menu, remove nested card borders, and let the document fill the viewport cleanly.
```

**Tags:** `visual-design` `layout` `clarity`

**Related Terms:** [Negative Space](./visual-hierarchy-and-layout.md#negative-space) · [Above the Fold](./visual-hierarchy-and-layout.md#above-the-fold) · [Contextual Toolbar](./interaction-patterns.md#contextual-toolbar)

---

## Content Priority Reflow

Explicitly specifying which columns, metadata, or controls stack, collapse into drawers, or hide first as viewport width shrinks instead of blindly shrinking desktop layouts.

**Prompt Example:**

```text
Design a content priority reflow strategy for the analytics table: keep item name and primary KPI pinned on mobile, move secondary trend columns into an expandable row detail, and shift filters into a bottom sheet.
```

**Tags:** `layout` `responsive-design` `mobile`

**Related Terms:** [Information Density](./visual-hierarchy-and-layout.md#information-density) · [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Above the Fold](./visual-hierarchy-and-layout.md#above-the-fold) · [Container Queries](../frontend/rendering-and-architecture.md#container-queries)

---

## Tonal Elevation & Surface Container Roles

Communicating depth and containment through stepped surface tone tokens (lowest to highest container levels) rather than relying solely on drop shadows—essential in dark themes where shadows vanish against dark backgrounds.

**Prompt Example:**

```text
Refactor the dark-mode dashboard cards to use tonal elevation and surface container roles: map the page canvas to surfaceContainerLowest, cards to surfaceContainer, and active drawers to surfaceContainerHigh instead of stacking heavy drop shadows.
```

**Tags:** `visual-design` `color` `design-system`

**Related Terms:** [Elevation Hierarchy](./visual-hierarchy-and-layout.md#elevation-hierarchy) · [Semantic Color System](./visual-hierarchy-and-layout.md#semantic-color-system) · [Design Tokens](./information-architecture-and-systems.md#design-tokens) · [Figure-Ground Separation](./visual-hierarchy-and-layout.md#figure-ground-separation) · [Stacking Context Isolation](../frontend/rendering-and-architecture.md#stacking-context-isolation) · [Forced Colors & High Contrast Support](../frontend/accessibility-engineering.md#forced-colors-high-contrast-support)

---

## Safe Area Insets

Reserving protective margins around display cutouts, rounded corners, and OS home indicators so interactive controls remain unobstructed while full-bleed backgrounds and scrolling lists still extend edge-to-edge.

**Prompt Example:**

```text
Audit the mobile checkout sticky footer and top app bar for safe area insets: let the footer background extend edge-to-edge while padding its CTA button with env(safe-area-inset-bottom) so the iOS home indicator never overlaps the tap target.
```

**Tags:** `layout` `mobile` `ergonomics`

**Related Terms:** [Thumb Zone Ergonomics](./information-architecture-and-systems.md#thumb-zone-ergonomics) · [Sticky & Fixed Chrome Obstruction](./failure-modes-and-anti-patterns.md#sticky-fixed-chrome-obstruction) · [Mobile Viewport Height Trap (`100vh` vs `100dvh`)](../frontend/failure-modes-and-anti-patterns.md#mobile-viewport-height-trap-100vh-vs-100dvh)

---

## Dynamic Type & Reflow Scaling

Designing text styles and containers to scale fluidly with user-preferred OS or browser font sizes—automatically reflowing horizontal label-value rows into stacked vertical layouts instead of clipping or overlapping at 200% text size.

**Prompt Example:**

```text
Make the account settings rows support Dynamic Type scaling: use rem-based text roles with unitless line-heights, allow multi-line wrapping, and switch horizontal key-value rows to a vertical stack when user font scaling exceeds 150%.
```

**Tags:** `typography` `accessibility` `responsive-design`

**Related Terms:** [Modular Type Scale](./visual-hierarchy-and-layout.md#modular-type-scale) · [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [Edge-Case UI Stress Testing](./information-architecture-and-systems.md#edge-case-ui-stress-testing) · [Optimal Line Length (Measure)](./visual-hierarchy-and-layout.md#optimal-line-length-measure) · [Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case)](../frontend/failure-modes-and-anti-patterns.md#physical-css-text-expansion-breakage-i18nrtl-edge-case) · [Container Queries](../frontend/rendering-and-architecture.md#container-queries)

---

## Translucent Materials & Vibrancy

Using blurred, translucent chrome surfaces paired with contrast-adaptive foreground tints over scrolling content to preserve spatial context and depth, with solid-surface fallbacks when users enable Reduced Transparency.

**Prompt Example:**

```text
Style the floating media toolbar with translucent materials and vibrancy: apply a frosted backdrop blur with high-contrast vibrant text/icon tokens, and automatically fall back to an opaque surface when prefers-reduced-transparency is enabled.
```

**Tags:** `visual-design` `depth` `accessibility`

**Related Terms:** [Figure-Ground Separation](./visual-hierarchy-and-layout.md#figure-ground-separation) · [Elevation Hierarchy](./visual-hierarchy-and-layout.md#elevation-hierarchy) · [UI Chrome Minimization](./visual-hierarchy-and-layout.md#ui-chrome-minimization) · [Forced Colors & High Contrast Support](../frontend/accessibility-engineering.md#forced-colors-high-contrast-support)

---

## Supporting Pane Canonical Layout

A canonical multi-pane layout that allocates roughly two-thirds of a wide viewport to the primary workspace and one-third to a contextual supporting pane (comments, inspector, outline), collapsing the pane into a dismissible sheet on compact screens.

**Prompt Example:**

```text
Structure the document editor with a supporting pane layout: give the canvas 70% width and the comment/inspector pane 30% width on expanded screens, and collapse the supporting pane into a toggleable bottom sheet below 840px.
```

**Tags:** `layout` `responsive-design` `information-architecture`

**Related Terms:** [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [Information Density](./visual-hierarchy-and-layout.md#information-density) · [Container Queries](../frontend/rendering-and-architecture.md#container-queries) · [Semantic Landmark Regions](../frontend/accessibility-engineering.md#semantic-landmark-regions)
