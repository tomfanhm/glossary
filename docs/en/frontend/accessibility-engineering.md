---
title: "Accessibility Engineering"
domain: frontend
topic: accessibility-engineering
lang: en
tags:
  - frontend
  - accessibility-engineering
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/frontend/accessibility-engineering.md) | [日本語](../../ja/frontend/accessibility-engineering.md)

# Accessibility Engineering

> **Frontend** — Concrete DOM semantics, keyboard navigation mechanics, focus management, and ARIA implementation patterns for accessible production web interfaces.

## Terms on This Page

- [Focus Trap](#focus-trap)
- [Roving tabindex](#roving-tabindex)
- [`aria-activedescendant` Virtual Focus](#aria-activedescendant-virtual-focus)
- [ARIA Live Regions](#aria-live-regions)
- [Skip Navigation Link](#skip-navigation-link)
- [`:focus-visible` Focus Ring Styling](#focus-visible-focus-ring-styling)
- [HTML `inert` Attribute](#html-inert-attribute)
- [Semantic Landmark Regions](#semantic-landmark-regions)
- [Accessible Name Computation](#accessible-name-computation)
- [Disclosure & Accordion Semantics](#disclosure-accordion-semantics)
- [Programmatic Error Association](#programmatic-error-association)
- [Reduced Motion Adaptation](#reduced-motion-adaptation)
- [Forced Colors & High Contrast Support](#forced-colors-high-contrast-support)
- [Visually Hidden (`sr-only`) Utility](#visually-hidden-sr-only-utility)
- [Native Popover & `<dialog>` Top Layer](#native-popover-dialog-top-layer)
- [Programmatic Focus Restoration](#programmatic-focus-restoration)
- [Scoped Keyboard Shortcuts](#scoped-keyboard-shortcuts)
- [Accessible Data Table Semantics](#accessible-data-table-semantics)
- [Accessible Combobox Pattern](#accessible-combobox-pattern)
- [Tabs: Automatic vs. Manual Activation](#tabs-automatic-vs-manual-activation)
- [Accessible Tree View & Treegrid Pattern](#accessible-tree-view-treegrid-pattern)
- [Accessible Menu Button & Menubar Pattern](#accessible-menu-button-menubar-pattern)
- [Alert Dialog vs. Standard Modal Dialog](#alert-dialog-vs-standard-modal-dialog)
- [Accessible Infinite Feed Pattern (`role="feed"`)](#accessible-infinite-feed-pattern-rolefeed)
- [Keyboard Type-Ahead Selection](#keyboard-type-ahead-selection)
- [Accessible Slider & Multi-Thumb Range Pattern](#accessible-slider-multi-thumb-range-pattern)
- [SPA Route-Change Focus & Announcement](#spa-route-change-focus-announcement)
- [Current Item Indication (`aria-current`)](#current-item-indication-aria-current)

---

## Focus Trap

Constrain `Tab` and `Shift+Tab` keyboard focus inside an active modal dialog or drawer so keyboard and screen-reader users cannot accidentally tab into background page elements.

**Prompt Example:**

```text
Implement a focus trap inside `<ConfirmDialog>` that moves initial focus to the dialog heading or cancel button, loops `Tab`/`Shift+Tab` across focusable descendants, and closes on `Escape`.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [HTML `inert` Attribute](./accessibility-engineering.md#html-inert-attribute) · [Programmatic Focus Restoration](./accessibility-engineering.md#programmatic-focus-restoration) · [Native Popover & `<dialog>` Top Layer](./accessibility-engineering.md#native-popover-dialog-top-layer) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing) · [Sheet Detents (Resizable Bottom Sheets)](../ui-ux/interaction-patterns.md#sheet-detents-resizable-bottom-sheets)

---

## Roving tabindex

A keyboard pattern for composite widgets (toolbars, tab lists, radio groups) where only the active item has `tabindex="0"` and siblings have `tabindex="-1"`, letting Arrow keys move focus while Tab exits the widget in one stop.

**Prompt Example:**

```text
Implement roving tabindex on the `<TabList>` component so `Tab` enters and exits the tab bar in a single stop while `ArrowLeft`, `ArrowRight`, `Home`, and `End` move focus across tabs.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [`aria-activedescendant` Virtual Focus](./accessibility-engineering.md#aria-activedescendant-virtual-focus) · [Headless Component Pattern](./rendering-and-architecture.md#headless-component-pattern)

---

## `aria-activedescendant` Virtual Focus

Keep actual DOM focus on a text input or listbox container while updating `aria-activedescendant` with the highlighted option's ID so screen readers announce the active option without interrupting typing.

**Prompt Example:**

```text
Use `aria-activedescendant` on the command palette search input so users can keep typing while `ArrowDown`/`ArrowUp` updates the highlighted option ID and scrolls it into view.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Roving tabindex](./accessibility-engineering.md#roving-tabindex) · [Headless Component Pattern](./rendering-and-architecture.md#headless-component-pattern) · [Command Palette](../ui-ux/interaction-patterns.md#command-palette)

---

## ARIA Live Regions

Mount a persistent container with `aria-live="polite"` (or `role="status"` / `role="alert"`) so dynamic UI changes—like toast notifications, search result counts, or async errors—are announced by screen readers.

**Prompt Example:**

```text
Add a persistently mounted `aria-live="polite"` status region that announces debounced search result counts (e.g., '14 results found') and uses `role="alert"` only for critical form submission failures.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Visually Hidden (`sr-only`) Utility](./accessibility-engineering.md#visually-hidden-sr-only-utility) · [Optimistic UI](./performance.md#optimistic-ui) · [Actionable Error State](../ui-ux/interaction-patterns.md#actionable-error-state)

---

## Skip Navigation Link

Place an anchor (`<a href="#main-content">Skip to main content</a>`) as the very first focusable element on the page—visually hidden until focused—so keyboard users can bypass repetitive header navigation.

**Prompt Example:**

```text
Add a 'Skip to main content' link as the first element inside `<body>` that becomes visible on `:focus-visible` and moves keyboard focus directly to `<main id="main-content" tabindex="-1">`.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [Semantic Landmark Regions](./accessibility-engineering.md#semantic-landmark-regions) · [`:focus-visible` Focus Ring Styling](./accessibility-engineering.md#focus-visible-focus-ring-styling)

---

## `:focus-visible` Focus Ring Styling

Style keyboard focus indicators with `:focus-visible` (using high-contrast `outline` and `outline-offset`) instead of removing outlines with `outline: none`, preserving clean mouse clicks while keeping keyboard navigation unmistakable.

**Prompt Example:**

```text
Replace all `outline: none` resets with a global `:focus-visible` ring (`outline: 2px solid var(--focus-ring); outline-offset: 2px;`) that meets 3:1 contrast against both light and dark surfaces.
```

**Tags:** `frontend` `accessibility` `css`

**Related Terms:** [Skip Navigation Link](./accessibility-engineering.md#skip-navigation-link) · [Forced Colors & High Contrast Support](./accessibility-engineering.md#forced-colors-high-contrast-support) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [State Layer Overlays](../ui-ux/information-architecture-and-systems.md#state-layer-overlays)

---

## HTML `inert` Attribute

Apply the native `inert` boolean attribute to background subtrees (or collapsed drawers) to simultaneously block pointer events, keyboard focus, text selection, and screen-reader tree exposure.

**Prompt Example:**

```text
Toggle the `inert` attribute on the `#app-shell` container while the full-screen navigation drawer is open so background links are unreachable by mouse, Tab, and assistive technologies.
```

**Tags:** `frontend` `accessibility` `dom`

**Related Terms:** [Focus Trap](./accessibility-engineering.md#focus-trap) · [Native Popover & `<dialog>` Top Layer](./accessibility-engineering.md#native-popover-dialog-top-layer) · [Unjustified Modality (Overusing Blocking Dialogs)](../ui-ux/failure-modes-and-anti-patterns.md#unjustified-modality-overusing-blocking-dialogs)

---

## Semantic Landmark Regions

Structure page layouts with native landmark elements (`<header>`, `<nav>`, `<main>`, `<aside>`, `<footer>`) and give duplicate landmarks unique `aria-label` names so screen-reader users can jump directly between sections.

**Prompt Example:**

```text
Replace the generic layout `<div>`s with semantic landmarks (`<header>`, `<main>`, `<footer>`, and two `<nav>` regions distinguished by `aria-label="Primary"` and `aria-label="Breadcrumb"`).
```

**Tags:** `frontend` `accessibility` `html`

**Related Terms:** [Skip Navigation Link](./accessibility-engineering.md#skip-navigation-link) · [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing) · [Adaptive Navigation Rail](../ui-ux/information-architecture-and-systems.md#adaptive-navigation-rail) · [Supporting Pane Canonical Layout](../ui-ux/visual-hierarchy-and-layout.md#supporting-pane-canonical-layout)

---

## Accessible Name Computation

Ensure every interactive control—especially icon-only buttons, inputs, and dialogs—exposes a concise, meaningful accessible name via visible `<label>`, `aria-labelledby`, or `aria-label` (with decorative SVGs marked `aria-hidden="true"`).

**Prompt Example:**

```text
Audit all icon-only toolbar buttons to ensure each has a concise `aria-label` (e.g., 'Delete row'), marks its inner `<svg>` as `aria-hidden="true"`, and links every modal `<dialog>` to its heading via `aria-labelledby`.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Semantic Landmark Regions](./accessibility-engineering.md#semantic-landmark-regions) · [Visually Hidden (`sr-only`) Utility](./accessibility-engineering.md#visually-hidden-sr-only-utility) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing) · [Page Object Model (POM)](../testing/test-architecture.md#page-object-model-pom) · [Mystery Meat Navigation (Icon-Only Ambiguity)](../ui-ux/failure-modes-and-anti-patterns.md#mystery-meat-navigation-icon-only-ambiguity)

---

## Disclosure & Accordion Semantics

Use a native `<button type="button">` with dynamic `aria-expanded` and `aria-controls` pointing to the collapsible panel's ID (or native `<details>`/`<summary>`) instead of clickable `<div>` elements.

**Prompt Example:**

```text
Refactor the FAQ accordion trigger from a clickable `<div>` to a native `<button type="button">` inside an `<h3>`, wiring `aria-expanded={isOpen}` and `aria-controls={panelId}` to the collapsible region.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Compound Components](./rendering-and-architecture.md#compound-components) · [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [Progressive Disclosure](../ui-ux/interaction-patterns.md#progressive-disclosure)

---

## Programmatic Error Association

Link form inputs to their hint text and validation error messages via `aria-describedby` and toggle `aria-invalid="true"` on failure so screen readers announce the exact error when the field receives focus.

**Prompt Example:**

```text
Update `<FormField>` so invalid inputs set `aria-invalid="true"`, append the error paragraph's ID to `aria-describedby` alongside any helper text ID, and move focus to the first invalid field on failed submit.
```

**Tags:** `frontend` `accessibility` `forms`

**Related Terms:** [Schema-Driven Form Validation](./state-and-data-fetching.md#schema-driven-form-validation) · [ARIA Live Regions](./accessibility-engineering.md#aria-live-regions) · [Inline Validation](../ui-ux/interaction-patterns.md#inline-validation)

---

## Reduced Motion Adaptation

Honor the user's OS vestibular preference via `@media (prefers-reduced-motion: reduce)` and `window.matchMedia` by disabling parallax, auto-playing carousels, and large spatial transitions in favor of subtle opacity fades.

**Prompt Example:**

```text
Add `@media (prefers-reduced-motion: reduce)` rules that replace slide/bounce transforms with quick opacity fades, and check `matchMedia('(prefers-reduced-motion: reduce)')` to disable smooth-scroll animations in JS.
```

**Tags:** `frontend` `accessibility` `animation`

**Related Terms:** [GPU-Composited Animations](./performance.md#gpu-composited-animations) · [View Transitions API](./rendering-and-architecture.md#view-transitions-api) · [Motion Choreography](../ui-ux/information-architecture-and-systems.md#motion-choreography)

---

## Forced Colors & High Contrast Support

Ensure UI controls remain legible in Windows High Contrast / Forced Colors Mode (`@media (forced-colors: active)`) by using `currentColor` for SVG icons and transparent borders (`border: 1px solid transparent`) instead of box-shadow-only boundaries.

**Prompt Example:**

```text
Make the custom toggle switch and button variants resilient to Forced Colors Mode by adding `border: 1px solid transparent`, using `currentColor` on icon strokes, and testing selected states under `@media (forced-colors: active)`.
```

**Tags:** `frontend` `accessibility` `css`

**Related Terms:** [`:focus-visible` Focus Ring Styling](./accessibility-engineering.md#focus-visible-focus-ring-styling) · [Color-Independent Signifiers](../ui-ux/information-architecture-and-systems.md#color-independent-signifiers) · [Semantic Color System](../ui-ux/visual-hierarchy-and-layout.md#semantic-color-system) · [State Layer Overlays](../ui-ux/information-architecture-and-systems.md#state-layer-overlays) · [Dynamic Color & Tonal Palettes](../ui-ux/information-architecture-and-systems.md#dynamic-color-tonal-palettes) · [Tonal Elevation & Surface Container Roles](../ui-ux/visual-hierarchy-and-layout.md#tonal-elevation-surface-container-roles)

---

## Visually Hidden (`sr-only`) Utility

Hide supplemental screen-reader text visually using modern clip-path (`clip-path: inset(50%)`, 1px box, `overflow: hidden`, `white-space: nowrap`) without `display: none` or `visibility: hidden`, which would strip it from the accessibility tree.

**Prompt Example:**

```text
Create a `.sr-only` utility class using `position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;` and use it to provide screen-reader context for currency badges.
```

**Tags:** `frontend` `accessibility` `css`

**Related Terms:** [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [ARIA Live Regions](./accessibility-engineering.md#aria-live-regions)

---

## Native Popover & `<dialog>` Top Layer

Use the browser's built-in `<dialog>.showModal()` and Popover API (`popover="auto"`) to promote overlays into the browser Top Layer—gaining automatic backdrop, `Escape` dismissal, z-index immunity, and focus restoration.

**Prompt Example:**

```text
Migrate the custom confirmation modal to native `<dialog>` invoked with `showModal()`, styling `::backdrop` in CSS and relying on its built-in Top Layer placement and `cancel` event handling.
```

**Tags:** `frontend` `accessibility` `html`

**Related Terms:** [Focus Trap](./accessibility-engineering.md#focus-trap) · [HTML `inert` Attribute](./accessibility-engineering.md#html-inert-attribute) · [Stacking Context Isolation](./rendering-and-architecture.md#stacking-context-isolation) · [Modal Stacking (Modal-on-Modal)](../ui-ux/failure-modes-and-anti-patterns.md#modal-stacking-modal-on-modal) · [Sheet Detents (Resizable Bottom Sheets)](../ui-ux/interaction-patterns.md#sheet-detents-resizable-bottom-sheets) · [Clickjacking & DoubleClickjacking Defense](../security/web-and-api-defense.md#clickjacking-doubleclickjacking-defense)

---

## Programmatic Focus Restoration

Return keyboard focus to the triggering control when a modal or menu closes—or to the next logical list item when a row is deleted—so keyboard users never lose their place and drop back to `document.body`.

**Prompt Example:**

```text
When a user deletes an item from the notification list, move focus programmatically to the next item's delete button (or the previous item, or the empty-state heading if none remain) so focus never resets to `<body>`.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [Focus Trap](./accessibility-engineering.md#focus-trap) · [Native Popover & `<dialog>` Top Layer](./accessibility-engineering.md#native-popover-dialog-top-layer) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility)

---

## Scoped Keyboard Shortcuts

Guard global single-key shortcuts (`j`/`k`, `/`, `?`) so they ignore events originating inside `<input>`, `<textarea>`, `<select>`, or `contenteditable` elements, avoid overriding OS/screen-reader keys, and offer a disable/remap toggle.

**Prompt Example:**

```text
Implement global keyboard shortcuts (`/` to focus search, `c` to compose) that bail out whenever `event.target` is an editable element or modifier keys are held, and expose a user setting to disable single-key shortcuts.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [Roving tabindex](./accessibility-engineering.md#roving-tabindex) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Command Palette](../ui-ux/interaction-patterns.md#command-palette)

---

## Accessible Data Table Semantics

Build data tables with semantic `<table>`, `<caption>`, `<thead>`/`<tbody>`, `<th scope="col|row">`, and `aria-sort` on sortable column buttons so screen readers announce column headers alongside every cell value.

**Prompt Example:**

```text
Refactor the div-based billing grid into a semantic `<table>` with a visually hidden `<caption>`, `<th scope="col">` headers, native `<button>` sort controls updating `aria-sort="ascending|descending|none"`, and `<th scope="row">` invoice IDs.
```

**Tags:** `frontend` `accessibility` `html`

**Related Terms:** [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [Roving tabindex](./accessibility-engineering.md#roving-tabindex)

---

## Accessible Combobox Pattern

Implement editable or select-only autocomplete widgets with `role="combobox"`, `aria-expanded`, `aria-controls` pointing to a `listbox` or `grid` popup, `aria-autocomplete`, and `aria-activedescendant` plus full `ArrowDown`/`ArrowUp`/`Enter`/`Escape`/`Alt+ArrowDown` keyboard support.

**Prompt Example:**

```text
Build the assignee picker following the WAI-ARIA APG Combobox pattern: bind `role="combobox"`, `aria-expanded`, `aria-controls`, `aria-autocomplete="list"`, and `aria-activedescendant` on the input, supporting Arrow navigation, `Enter` selection, and `Escape` dismissal.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [`aria-activedescendant` Virtual Focus](./accessibility-engineering.md#aria-activedescendant-virtual-focus) · [Keyboard Type-Ahead Selection](./accessibility-engineering.md#keyboard-type-ahead-selection) · [Headless Component Pattern](./rendering-and-architecture.md#headless-component-pattern) · [IME Composition Edge Case (`isComposing`)](./failure-modes-and-anti-patterns.md#ime-composition-edge-case-iscomposing) · [Faceted Search](../ui-ux/interaction-patterns.md#faceted-search) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing)

---

## Tabs: Automatic vs. Manual Activation

Choose between automatic tab activation (arrow keys immediately switch the visible `tabpanel` for instant local content) and manual activation (arrow keys move focus only; `Enter`/`Space` switches panels when tab content triggers network fetches or heavy renders).

**Prompt Example:**

```text
Implement the analytics `<Tabs>` widget with manual activation per WAI-ARIA APG because each tab queries a heavy chart endpoint: Arrow keys move roving focus across `role="tab"` triggers, and `Enter` or `Space` commits `aria-selected="true"`.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [Roving tabindex](./accessibility-engineering.md#roving-tabindex) · [Compound Components](./rendering-and-architecture.md#compound-components) · [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [Progressive Disclosure](../ui-ux/interaction-patterns.md#progressive-disclosure)

---

## Accessible Tree View & Treegrid Pattern

Structure hierarchical navigators and expandable grids with `role="tree"`/`treeitem`/`treegrid`, `aria-expanded`, `aria-level`, `aria-posinset`, and `aria-setsize`, pairing `ArrowRight` to expand or enter children and `ArrowLeft` to collapse or jump to the parent node.

**Prompt Example:**

```text
Refactor the file explorer sidebar to the WAI-ARIA APG Tree View pattern: wire `role="tree"`, `role="treeitem"`, `aria-expanded`, and `aria-level`, with `ArrowRight` expanding or descending into children and `ArrowLeft` collapsing or focusing the parent.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Roving tabindex](./accessibility-engineering.md#roving-tabindex) · [Disclosure & Accordion Semantics](./accessibility-engineering.md#disclosure-accordion-semantics) · [Keyboard Type-Ahead Selection](./accessibility-engineering.md#keyboard-type-ahead-selection) · [Accessible Data Table Semantics](./accessibility-engineering.md#accessible-data-table-semantics) · [Information Architecture](../ui-ux/information-architecture-and-systems.md#information-architecture) · [Progressive Disclosure](../ui-ux/interaction-patterns.md#progressive-disclosure)

---

## Accessible Menu Button & Menubar Pattern

Reserve `role="menu"` and `role="menuitem"` strictly for desktop-style application action menus triggered by a button with `aria-haspopup="menu"` (using arrow keys and `Escape`), rather than applying menu roles to website navigation link bars.

**Prompt Example:**

```text
Implement the row actions dropdown using the WAI-ARIA APG Menu Button pattern (`aria-haspopup="menu"`, `aria-expanded`, `role="menu"`, `role="menuitem"`, Up/Down/Home/End navigation, and `Escape` restoring focus), while keeping the top navbar as plain `<nav>` links.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Roving tabindex](./accessibility-engineering.md#roving-tabindex) · [Programmatic Focus Restoration](./accessibility-engineering.md#programmatic-focus-restoration) · [Keyboard Type-Ahead Selection](./accessibility-engineering.md#keyboard-type-ahead-selection) · [Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation)](./failure-modes-and-anti-patterns.md#div-soup-aria-over-engineering-first-rule-of-aria-violation) · [Contextual Toolbar](../ui-ux/interaction-patterns.md#contextual-toolbar) · [Cascading Popover Trap](../ui-ux/failure-modes-and-anti-patterns.md#cascading-popover-trap)

---

## Alert Dialog vs. Standard Modal Dialog

Use `role="alertdialog"` with both `aria-labelledby` and `aria-describedby` strictly for urgent interruptions requiring immediate confirmation (such as destructive deletions), placing initial focus on the safest non-destructive control like Cancel.

**Prompt Example:**

```text
Change the permanent workspace deletion modal to `role="alertdialog"` with `aria-modal="true"`, wire `aria-labelledby` to the title and `aria-describedby` to the warning copy, and place initial keyboard focus on the 'Cancel' button.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Focus Trap](./accessibility-engineering.md#focus-trap) · [Programmatic Focus Restoration](./accessibility-engineering.md#programmatic-focus-restoration) · [Native Popover & `<dialog>` Top Layer](./accessibility-engineering.md#native-popover-dialog-top-layer) · [Destructive Confirmation](../ui-ux/interaction-patterns.md#destructive-confirmation) · [Unjustified Modality (Overusing Blocking Dialogs)](../ui-ux/failure-modes-and-anti-patterns.md#unjustified-modality-overusing-blocking-dialogs)

---

## Accessible Infinite Feed Pattern (`role="feed"`)

Make dynamically appended infinite-scroll streams navigable for assistive technologies using `role="feed"`, toggling `aria-busy="true"` while fetching, marking each card `role="article"` with `aria-posinset`/`aria-setsize`, and supporting `PageUp`/`PageDown` article jumping.

**Prompt Example:**

```text
Upgrade the activity timeline to the WAI-ARIA APG Feed pattern: wrap items in `role="feed"` with `aria-busy={isFetching}`, give each focusable `<article>` an `aria-labelledby`, `aria-posinset`, and `aria-setsize`, and support `PageDown`/`PageUp` navigation.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [ARIA Live Regions](./accessibility-engineering.md#aria-live-regions) · [Virtual Scrolling](./performance.md#virtual-scrolling) · [Scoped Keyboard Shortcuts](./accessibility-engineering.md#scoped-keyboard-shortcuts) · [Pogo-Sticking](../ui-ux/failure-modes-and-anti-patterns.md#pogo-sticking) · [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen)

---

## Keyboard Type-Ahead Selection

Buffer printable character keystrokes (clearing after ~500ms of inactivity) inside listboxes, menus, trees, and select-only comboboxes so keyboard users can jump directly to matching options without pressing arrow keys dozens of times.

**Prompt Example:**

```text
Add keyboard type-ahead to the custom `<Select>` listbox: accumulate printable keys within a 500ms debounce window to match option labels case-insensitively, cycling through matches when the same first letter is pressed repeatedly.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [Roving tabindex](./accessibility-engineering.md#roving-tabindex) · [Accessible Combobox Pattern](./accessibility-engineering.md#accessible-combobox-pattern) · [Accessible Menu Button & Menubar Pattern](./accessibility-engineering.md#accessible-menu-button-menubar-pattern) · [Accessible Tree View & Treegrid Pattern](./accessibility-engineering.md#accessible-tree-view-treegrid-pattern) · [Recognition Over Recall](../ui-ux/ux-psychology.md#recognition-over-recall) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility)

---

## Accessible Slider & Multi-Thumb Range Pattern

Build custom single- or multi-thumb range sliders with `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, human-readable `aria-valuetext` (e.g., `"$50"`), and `Arrow`/`PageUp`/`PageDown`/`Home`/`End` keyboard steps (preferring native `<input type="range">` for single thumbs).

**Prompt Example:**

```text
Implement the dual-thumb price filter following the WAI-ARIA APG Multi-Thumb Slider pattern: give each thumb `role="slider"`, dynamic min/max bounds so thumbs cannot cross, `aria-valuetext` formatted as currency, and 10x step jumps on `PageUp`/`PageDown`.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [`:focus-visible` Focus Ring Styling](./accessibility-engineering.md#focus-visible-focus-ring-styling) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [Direct Manipulation](../ui-ux/interaction-patterns.md#direct-manipulation) · [Touch Target Sizing](../ui-ux/information-architecture-and-systems.md#touch-target-sizing)

---

## SPA Route-Change Focus & Announcement

Because client-side router transitions do not trigger full browser page reloads, explicitly update `document.title` and either move focus programmatically to the new route's `<h1>` / `<main tabindex="-1">` or announce the destination in a live region.

**Prompt Example:**

```text
Add a router navigation effect that updates `document.title` on every client-side route change, moves focus to the new page's `<main tabindex="-1">` (or `<h1>`) without showing a mouse focus ring, and announces the page title via a polite live region.
```

**Tags:** `frontend` `accessibility` `keyboard`

**Related Terms:** [Programmatic Focus Restoration](./accessibility-engineering.md#programmatic-focus-restoration) · [ARIA Live Regions](./accessibility-engineering.md#aria-live-regions) · [Skip Navigation Link](./accessibility-engineering.md#skip-navigation-link) · [Semantic Landmark Regions](./accessibility-engineering.md#semantic-landmark-regions) · [Wayfinding](../ui-ux/information-architecture-and-systems.md#wayfinding) · [Keyboard Flow & Focus Visibility](../ui-ux/information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing)

---

## Current Item Indication (`aria-current`)

Convey the active item in navigation menus, breadcrumbs, pagination, calendars, or multi-step wizards programmatically with `aria-current="page"`, `"step"`, or `"date"` rather than relying solely on visual active CSS classes.

**Prompt Example:**

```text
Update the sidebar navigation, breadcrumb trail, and checkout stepper to apply `aria-current="page"` on the active route link and `aria-current="step"` on the active wizard step instead of styling an `.is-active` class alone.
```

**Tags:** `frontend` `accessibility` `aria`

**Related Terms:** [Semantic Landmark Regions](./accessibility-engineering.md#semantic-landmark-regions) · [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [Wayfinding](../ui-ux/information-architecture-and-systems.md#wayfinding) · [Adaptive Navigation Rail](../ui-ux/information-architecture-and-systems.md#adaptive-navigation-rail)
