---
title: "Information Architecture & Design Systems"
domain: ui-ux
topic: information-architecture-and-systems
lang: en
tags:
  - ui-ux
  - information-architecture-and-systems
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ui-ux/information-architecture-and-systems.md) | [日本語](../../ja/ui-ux/information-architecture-and-systems.md)

# Information Architecture & Design Systems

> **UI / UX** — Structural, ergonomic, and systems-level UX concepts for organizing navigation, scaling design systems, crafting clear microcopy, and building inclusive interfaces.

## Terms on This Page

- [Information Architecture](#information-architecture)
- [Design Tokens](#design-tokens)
- [Component State Matrix](#component-state-matrix)
- [Wayfinding](#wayfinding)
- [Hub-and-Spoke Navigation](#hub-and-spoke-navigation)
- [Navigation Depth Balance](#navigation-depth-balance)
- [UX Microcopy](#ux-microcopy)
- [Information Scent](#information-scent)
- [Thumb Zone Ergonomics](#thumb-zone-ergonomics)
- [Color-Independent Signifiers](#color-independent-signifiers)
- [Keyboard Flow & Focus Visibility](#keyboard-flow-focus-visibility)
- [Touch Target Sizing](#touch-target-sizing)
- [Motion Choreography](#motion-choreography)
- [Density Modes](#density-modes)
- [Content Choreography](#content-choreography)
- [Atomic Design Hierarchy](#atomic-design-hierarchy)
- [Heuristic Evaluation](#heuristic-evaluation)
- [Edge-Case UI Stress Testing](#edge-case-ui-stress-testing)
- [Anti-Dark-Pattern Design](#anti-dark-pattern-design)
- [Window Size Classes (Adaptive Breakpoints)](#window-size-classes-adaptive-breakpoints)
- [Adaptive Navigation Rail](#adaptive-navigation-rail)
- [State Layer Overlays](#state-layer-overlays)
- [Dynamic Color & Tonal Palettes](#dynamic-color-tonal-palettes)
- [Semantic Haptic Feedback](#semantic-haptic-feedback)

---

## Information Architecture

The deliberate organization, grouping, and labeling of content and features across an application so users can predict where information lives without hunting.

**Prompt Example:**

```text
Restructure the SaaS dashboard's information architecture before writing UI code: propose a clear sitemap grouping 'Workspace', 'Operations', 'Analytics', and 'Settings' with mutually exclusive labels.
```

**Tags:** `information-architecture` `navigation` `structure`

**Related Terms:** [Mental Model Alignment](./ux-psychology.md#mental-model-alignment) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Navigation Depth Balance](./information-architecture-and-systems.md#navigation-depth-balance) · [Accessible Tree View & Treegrid Pattern](../frontend/accessibility-engineering.md#accessible-tree-view-treegrid-pattern)

---

## Design Tokens

Platform-agnostic named variables that store visual decisions—colors, spacing, radii, typography, and motion—as a single source of truth so themes and brand updates propagate consistently everywhere.

**Prompt Example:**

```text
Define a layered set of design tokens (primitive -> semantic -> component) covering color, spacing, border radius, and elevation before styling the component library so light and dark themes stay in sync.
```

**Tags:** `design-system` `consistency` `theming`

**Related Terms:** [Semantic Color System](./visual-hierarchy-and-layout.md#semantic-color-system) · [Modular Type Scale](./visual-hierarchy-and-layout.md#modular-type-scale) · [Vertical Rhythm](./visual-hierarchy-and-layout.md#vertical-rhythm) · [CSS Cascade Layers](../frontend/rendering-and-architecture.md#css-cascade-layers)

---

## Component State Matrix

Systematically designing every interactive and data state of a component—default, hover, focus, active, disabled, loading, empty, and error—so no half-finished transitions leak into production.

**Prompt Example:**

```text
Build the payment submit button and card list against a full component state matrix: explicitly design default, hover, keyboard-focus, loading, disabled, empty, and inline-error states.
```

**Tags:** `design-system` `states` `edge-cases`

**Related Terms:** [Empty State](./interaction-patterns.md#empty-state) · [Skeleton Screen](./interaction-patterns.md#skeleton-screen) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [UI State Machine](../frontend/state-and-data-fetching.md#ui-state-machine) · [Discriminated Union State](../frontend/state-and-data-fetching.md#discriminated-union-state) · [Visual Regression Testing](../testing/boundary-and-contract-testing.md#visual-regression-testing) · [Fragile Test](../testing/failure-modes-and-anti-patterns.md#fragile-test)

---

## Wayfinding

Environmental orientation cues—breadcrumbs, active navigation highlights, clear page titles, and step indicators—that continuously answer 'Where am I?', 'How did I get here?', and 'Where can I go next?'.

**Prompt Example:**

```text
Strengthen wayfinding across the nested project settings: add a clickable breadcrumb trail, highlight both the parent section and active child in the sidebar, and keep the current project switcher visible in the header.
```

**Tags:** `navigation` `information-architecture` `orientation`

**Related Terms:** [Information Architecture](./information-architecture-and-systems.md#information-architecture) · [Information Scent](./information-architecture-and-systems.md#information-scent) · [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Semantic Landmark Regions](../frontend/accessibility-engineering.md#semantic-landmark-regions) · [SPA Route-Change Focus & Announcement](../frontend/accessibility-engineering.md#spa-route-change-focus-announcement) · [Current Item Indication (`aria-current`)](../frontend/accessibility-engineering.md#current-item-indication-aria-current)

---

## Hub-and-Spoke Navigation

Routing users from a central overview screen (hub) into focused, distraction-free task views (spokes) and cleanly back to the hub, ideal when workflows are independent rather than cross-linked.

**Prompt Example:**

```text
Use hub-and-spoke navigation for the mobile banking app: make the home overview the central hub with clear cards for Transfers, Cards, and Statements, where each spoke opens a focused flow with a clear back-to-home return.
```

**Tags:** `navigation` `information-architecture` `mobile`

**Related Terms:** [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Navigation Depth Balance](./information-architecture-and-systems.md#navigation-depth-balance) · [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Pushdown Automaton (State Stack)](../game-dev/engine-architecture.md#pushdown-automaton-state-stack)

---

## Navigation Depth Balance

Balancing top-level menu breadth against nested click depth so primary tasks stay reachable within 2–3 interactions without creating either an overwhelming flat mega-list or a labyrinth of submenus.

**Prompt Example:**

```text
Rebalance navigation depth in the admin console: flatten 5-level nested settings into a 2-level sidebar with tabbed detail pages so every core configuration is at most 2 clicks away.
```

**Tags:** `information-architecture` `navigation` `usability`

**Related Terms:** [Information Architecture](./information-architecture-and-systems.md#information-architecture) · [Hick's Law](./ux-psychology.md#hicks-law) · [Wayfinding](./information-architecture-and-systems.md#wayfinding)

---

## UX Microcopy

Short, concrete interface text—button verbs, helper hints, empty-state lines, and error messages—written in active user language to remove ambiguity and prevent hesitation at decision points.

**Prompt Example:**

```text
Rewrite the dialog's UX microcopy: replace vague 'OK / Cancel' buttons with specific verb-noun labels ('Discard Draft' / 'Keep Editing') and add a one-line helper note explaining that discarded drafts cannot be recovered.
```

**Tags:** `content-design` `ux` `clarity`

**Related Terms:** [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Information Scent](./information-architecture-and-systems.md#information-scent)

---

## Information Scent

Designing links, navigation labels, and card previews with strong predictive cues—accurate titles, metadata snippets, and counts—so users know what awaits behind a click instead of pogo-sticking between pages.

**Prompt Example:**

```text
Improve information scent on the documentation landing cards: replace generic 'Learn More' links with descriptive titles, a 1-sentence outcome summary, and estimated reading time.
```

**Tags:** `information-architecture` `navigation` `content-design`

**Related Terms:** [UX Microcopy](./information-architecture-and-systems.md#ux-microcopy) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Recognition Over Recall](./ux-psychology.md#recognition-over-recall) · [Citation Grounding](../ai-engineering/rag-and-retrieval.md#citation-grounding)

---

## Thumb Zone Ergonomics

Placing frequent mobile actions and primary navigation within natural one-handed bottom-center thumb reach while positioning destructive or rarely used controls in harder-to-reach top corners.

**Prompt Example:**

```text
Redesign the mobile layout for thumb zone ergonomics: move the primary navigation and 'New Post' action to a bottom bar, use bottom sheets instead of top dropdowns, and keep 'Log Out' tucked inside Settings.
```

**Tags:** `mobile` `ergonomics` `layout`

**Related Terms:** [Fitts's Law](./ux-psychology.md#fittss-law) · [Touch Target Sizing](./information-architecture-and-systems.md#touch-target-sizing) · [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow)

---

## Color-Independent Signifiers

Never relying on color hue alone to communicate status, errors, or chart series; always pair color with distinct icons, text labels, shapes, or patterns so color-blind and monochrome users get full meaning.

**Prompt Example:**

```text
Make the status badges and line chart use color-independent signifiers: pair red/amber/green pills with distinct icons and explicit status labels, and differentiate chart lines with dashed/dotted patterns and direct labels.
```

**Tags:** `accessibility` `visual-design` `inclusive-design`

**Related Terms:** [Semantic Color System](./visual-hierarchy-and-layout.md#semantic-color-system) · [Affordance](./interaction-patterns.md#affordance) · [Inline Validation](./interaction-patterns.md#inline-validation) · [Forced Colors & High Contrast Support](../frontend/accessibility-engineering.md#forced-colors-high-contrast-support) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing)

---

## Keyboard Flow & Focus Visibility

Designing a predictable visual tab order, unmistakable high-contrast focus rings, and logical focus return when closing overlays so keyboard-only and power users never lose track of where they are.

**Prompt Example:**

```text
Audit the filter drawer for keyboard flow and focus visibility: ensure every interactive control displays a high-contrast focus ring on keyboard navigation, moves focus into the drawer on open, and returns focus to the trigger button on Escape.
```

**Tags:** `accessibility` `keyboard-navigation` `usability`

**Related Terms:** [Command Palette](./interaction-patterns.md#command-palette) · [Component State Matrix](./information-architecture-and-systems.md#component-state-matrix) · [Affordance](./interaction-patterns.md#affordance) · [`:focus-visible` Focus Ring Styling](../frontend/accessibility-engineering.md#focus-visible-focus-ring-styling) · [Programmatic Focus Restoration](../frontend/accessibility-engineering.md#programmatic-focus-restoration) · [Focus Trap](../frontend/accessibility-engineering.md#focus-trap) · [Accessible Combobox Pattern](../frontend/accessibility-engineering.md#accessible-combobox-pattern) · [Tabs: Automatic vs. Manual Activation](../frontend/accessibility-engineering.md#tabs-automatic-vs-manual-activation) · [Keyboard Type-Ahead Selection](../frontend/accessibility-engineering.md#keyboard-type-ahead-selection) · [SPA Route-Change Focus & Announcement](../frontend/accessibility-engineering.md#spa-route-change-focus-announcement)

---

## Touch Target Sizing

Ensuring every interactive tap area meets ergonomic minimums (at least 44x44pt / 48x48dp) with sufficient spacing between adjacent targets—even when the visible icon itself is smaller—to eliminate mis-taps.

**Prompt Example:**

```text
Fix touch target sizing on the mobile toolbar and table row actions: keep icons crisp at 20px visually, but expand each button's interactive hit area to at least 44x44px with an 8px minimum gap between neighbors.
```

**Tags:** `accessibility` `mobile` `ergonomics`

**Related Terms:** [Thumb Zone Ergonomics](./information-architecture-and-systems.md#thumb-zone-ergonomics) · [Fitts's Law](./ux-psychology.md#fittss-law) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing) · [Accessible Slider & Multi-Thumb Range Pattern](../frontend/accessibility-engineering.md#accessible-slider-multi-thumb-range-pattern)

---

## Motion Choreography

Coordinating entrance, exit, and state transitions with purposeful duration tiers, natural easing curves, directional continuity, and reduced-motion alternatives so animations clarify state changes instead of slowing users down.

**Prompt Example:**

```text
Define a motion choreography spec for the app: use fast 150ms ease-out for micro-interactions, 250ms transitions for drawers and modals, slightly faster exits than entrances, and instant cross-fades when reduced motion is enabled.
```

**Tags:** `animation` `design-system` `ux`

**Related Terms:** [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [Design Tokens](./information-architecture-and-systems.md#design-tokens) · [Reduced Motion Adaptation](../frontend/accessibility-engineering.md#reduced-motion-adaptation) · [GPU-Composited Animations](../frontend/performance.md#gpu-composited-animations) · [Spring-Damper Smoothing](../game-dev/mechanics.md#spring-damper-smoothing) · [Render State Interpolation (Alpha Blending)](../game-dev/physics.md#render-state-interpolation-alpha-blending)

---

## Density Modes

Offering structured spacing presets (such as Compact, Comfortable, and Spacious) driven by spacing tokens so power users can view more rows on desktop while touch users enjoy relaxed breathing room.

**Prompt Example:**

```text
Support Compact and Comfortable density modes in the issue tracker via spacing tokens: switch table row height, cell padding, and font scale cleanly from a single user preference without breaking alignment.
```

**Tags:** `design-system` `layout` `personalization`

**Related Terms:** [Information Density](./visual-hierarchy-and-layout.md#information-density) · [Vertical Rhythm](./visual-hierarchy-and-layout.md#vertical-rhythm) · [Design Tokens](./information-architecture-and-systems.md#design-tokens)

---

## Content Choreography

Intentionally reordering, merging, or transforming content blocks across breakpoints so the narrative and task priority stay optimal on every screen size rather than blindly stacking columns top-to-bottom.

**Prompt Example:**

```text
Apply content choreography to the product detail page: on desktop show the purchase box in the right sticky column, and on mobile place the price and sticky 'Add to Cart' bar above secondary specs rather than burying it below 10 reviews.
```

**Tags:** `responsive-design` `layout` `information-architecture`

**Related Terms:** [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Above the Fold](./visual-hierarchy-and-layout.md#above-the-fold)

---

## Atomic Design Hierarchy

Composing a UI system from five progressive layers—atoms (primitives), molecules (simple groups), organisms (distinct sections), templates (page wireframes), and pages (real-content instances)—for maximum reuse and clarity.

**Prompt Example:**

```text
Structure the new UI kit using an atomic design hierarchy: build primitive Badge and Input atoms first, compose SearchBar molecules, assemble Header and FilterPanel organisms, and verify them inside a Dashboard template with realistic data.
```

**Tags:** `design-system` `architecture` `reusability`

**Related Terms:** [Design Tokens](./information-architecture-and-systems.md#design-tokens) · [Component State Matrix](./information-architecture-and-systems.md#component-state-matrix) · [Compound Components](../frontend/rendering-and-architecture.md#compound-components) · [Headless Component Pattern](../frontend/rendering-and-architecture.md#headless-component-pattern)

---

## Heuristic Evaluation

Systematically auditing an interface against proven usability heuristics—such as system status visibility, user control and freedom, consistency, and error prevention—to uncover high-impact UX flaws early.

**Prompt Example:**

```text
Perform a heuristic evaluation of this checkout flow against Nielsen's 10 usability heuristics: list the top 5 violations by severity, explain the user impact of each, and propose concrete UI fixes.
```

**Tags:** `usability` `critique` `ux`

**Related Terms:** [Recognition Over Recall](./ux-psychology.md#recognition-over-recall) · [Poka-Yoke (Error Prevention)](./ux-psychology.md#poka-yoke-error-prevention) · [Actionable Error State](./interaction-patterns.md#actionable-error-state)

---

## Edge-Case UI Stress Testing

Deliberately testing layouts against extreme real-world data—80-character names, zero/billion counts, missing avatars, slow networks, and long localized strings (German/Japanese)—so designs never shatter outside happy-path mockups.

**Prompt Example:**

```text
Apply edge-case UI stress testing to the team member card: verify graceful truncation with tooltips for 60-character names and emails, crisp initials fallbacks for missing avatars, and zero overflow when translated into verbose German.
```

**Tags:** `resilience` `usability` `design-system`

**Related Terms:** [Component State Matrix](./information-architecture-and-systems.md#component-state-matrix) · [Empty State](./interaction-patterns.md#empty-state) · [Tabular Numerals](./visual-hierarchy-and-layout.md#tabular-numerals) · [Visual Regression Testing](../testing/boundary-and-contract-testing.md#visual-regression-testing) · [Unicode & Locale Edge-Case Testing](../testing/failure-modes-and-anti-patterns.md#unicode-locale-edge-case-testing)

---

## Anti-Dark-Pattern Design

Building transparent, respectful user flows that reject manipulative tactics—like confirmshaming, hidden pre-checked opt-ins, or hard-to-find cancellation links—to earn long-term user trust and regulatory compliance.

**Prompt Example:**

```text
Audit the subscription cancellation and cookie consent modals for anti-dark-pattern design: give 'Accept' and 'Reject' equal visual weight, remove guilt-tripping copy, and allow one-click self-serve cancellation without hidden detours.
```

**Tags:** `ethics` `trust` `ux`

**Related Terms:** [UX Microcopy](./information-architecture-and-systems.md#ux-microcopy) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Aesthetic-Usability Effect](./ux-psychology.md#aesthetic-usability-effect) · [Clickjacking & DoubleClickjacking Defense](../security/web-and-api-defense.md#clickjacking-doubleclickjacking-defense)

---

## Window Size Classes (Adaptive Breakpoints)

Grouping viewport dimensions into opinionated structural buckets (such as Compact <600px, Medium 600–839px, and Expanded 840px+) that drive wholesale navigation and multi-pane architecture swaps rather than arbitrary per-device tweaks.

**Prompt Example:**

```text
Refactor the app shell around Material window size classes: render a bottom navigation bar and single-pane view in Compact (<600px), switch to a navigation rail in Medium (600–839px), and unlock dual-pane list-detail in Expanded (840px+).
```

**Tags:** `responsive-design` `layout` `design-system`

**Related Terms:** [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [Supporting Pane Canonical Layout](./visual-hierarchy-and-layout.md#supporting-pane-canonical-layout) · [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Adaptive Navigation Rail](./information-architecture-and-systems.md#adaptive-navigation-rail) · [Container Queries](../frontend/rendering-and-architecture.md#container-queries) · [Resize Observer](../frontend/rendering-and-architecture.md#resize-observer)

---

## Adaptive Navigation Rail

A slim vertical navigation strip anchored to the leading edge on medium-to-expanded viewports (housing 3–7 top-level destinations and an optional primary FAB) that replaces a mobile bottom bar without consuming full sidebar width.

**Prompt Example:**

```text
Replace the mobile bottom tab bar with an adaptive navigation rail on tablet and desktop viewports (>=600px): pin 5 primary destinations with icon+label vertically on the leading edge and place the 'New Document' FAB at the top of the rail.
```

**Tags:** `navigation` `responsive-design` `layout`

**Related Terms:** [Window Size Classes (Adaptive Breakpoints)](./information-architecture-and-systems.md#window-size-classes-adaptive-breakpoints) · [Navigation Depth Balance](./information-architecture-and-systems.md#navigation-depth-balance) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Thumb Zone Ergonomics](./information-architecture-and-systems.md#thumb-zone-ergonomics) · [Semantic Landmark Regions](../frontend/accessibility-engineering.md#semantic-landmark-regions) · [Current Item Indication (`aria-current`)](../frontend/accessibility-engineering.md#current-item-indication-aria-current)

---

## State Layer Overlays

Communicating interactive component states (hover, focus, pressed, dragged) via standardized semi-transparent overlays tinted with the element's content color (e.g., 8% hover, 10% focus/press), ensuring consistent contrast across any container without multiplying color tokens.

**Prompt Example:**

```text
Implement Material state layer overlays across all interactive buttons, list rows, and chips: apply a currentColor overlay at 8% opacity on hover, 10% on focus-visible and active press, and 16% while dragging instead of hand-picking custom hover hex codes.
```

**Tags:** `design-system` `interaction` `color`

**Related Terms:** [Component State Matrix](./information-architecture-and-systems.md#component-state-matrix) · [Design Tokens](./information-architecture-and-systems.md#design-tokens) · [Tonal Elevation & Surface Container Roles](./visual-hierarchy-and-layout.md#tonal-elevation-surface-container-roles) · [Keyboard Flow & Focus Visibility](./information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [`:focus-visible` Focus Ring Styling](../frontend/accessibility-engineering.md#focus-visible-focus-ring-styling) · [Forced Colors & High Contrast Support](../frontend/accessibility-engineering.md#forced-colors-high-contrast-support)

---

## Dynamic Color & Tonal Palettes

Algorithmically deriving full light and dark semantic color schemes from a single brand or user seed color across calibrated luminance tones (0–100), guaranteeing accessible foreground/container contrast pairs automatically.

**Prompt Example:**

```text
Set up workspace theming with dynamic color tonal palettes: generate 13-step HCT tonal ramps from the tenant's brand seed color and map primary, primaryContainer, and onPrimaryContainer roles so custom themes always meet WCAG AA contrast.
```

**Tags:** `design-system` `color` `accessibility`

**Related Terms:** [Semantic Color System](./visual-hierarchy-and-layout.md#semantic-color-system) · [Design Tokens](./information-architecture-and-systems.md#design-tokens) · [Tonal Elevation & Surface Container Roles](./visual-hierarchy-and-layout.md#tonal-elevation-surface-container-roles) · [Color-Independent Signifiers](./information-architecture-and-systems.md#color-independent-signifiers) · [Forced Colors & High Contrast Support](../frontend/accessibility-engineering.md#forced-colors-high-contrast-support) · [Theme & Auth Flicker (Client-Only Hydration Flash)](../frontend/failure-modes-and-anti-patterns.md#theme-auth-flicker-client-only-hydration-flash)

---

## Semantic Haptic Feedback

Pairing high-value touch events—selection snaps, toggle confirmations, threshold detents, and warning alerts—with distinct, restrained tactile pulses that reinforce physical affordance without fatiguing the user.

**Prompt Example:**

```text
Add semantic haptic feedback to the mobile timer and checkout controls: trigger a light selection tick when scrolling picker detents, a medium impact on pull-to-refresh threshold lock, and a warning pattern on invalid submission.
```

**Tags:** `mobile` `ergonomics` `feedback`

**Related Terms:** [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Touch Target Sizing](./information-architecture-and-systems.md#touch-target-sizing)
