---
title: "Edge Cases, Failure Modes & Anti-Patterns"
domain: ui-ux
topic: failure-modes-and-anti-patterns
lang: en
tags:
  - ui-ux
  - failure-modes-and-anti-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ui-ux/failure-modes-and-anti-patterns.md) | [日本語](../../ja/ui-ux/failure-modes-and-anti-patterns.md)

# Edge Cases, Failure Modes & Anti-Patterns

> **UI / UX** — Subtle UX failure modes, interaction anti-patterns, and edge-case traps that quietly degrade usability, trust, and accessibility in production interfaces.

## Terms on This Page

- [Modal Stacking (Modal-on-Modal)](#modal-stacking-modal-on-modal)
- [False Affordance](#false-affordance)
- [Notification & Toast Fatigue](#notification-toast-fatigue)
- [Confirmation Fatigue (Reflexive Dismissal)](#confirmation-fatigue-reflexive-dismissal)
- [Premature Validation (Reward Early, Punish Late)](#premature-validation-reward-early-punish-late)
- [Pogo-Sticking](#pogo-sticking)
- [Mystery Meat Navigation (Icon-Only Ambiguity)](#mystery-meat-navigation-icon-only-ambiguity)
- [Auto-Advancing Carousel Anti-Pattern](#auto-advancing-carousel-anti-pattern)
- [Loading State Flicker (Flash of Spinner)](#loading-state-flicker-flash-of-spinner)
- [Silent Failure](#silent-failure)
- [Partial Failure & Degraded State UI](#partial-failure-degraded-state-ui)
- [Optimistic Rollback Disorientation](#optimistic-rollback-disorientation)
- [Unsaved Changes Loss (Dirty-State Guard)](#unsaved-changes-loss-dirty-state-guard)
- [Scroll-Jacking & Scroll-Trapping](#scroll-jacking-scroll-trapping)
- [Sticky & Fixed Chrome Obstruction](#sticky-fixed-chrome-obstruction)
- [Blind Text Truncation (Unrecoverable Ellipsis)](#blind-text-truncation-unrecoverable-ellipsis)
- [Disabled Control Without Explanation](#disabled-control-without-explanation)
- [RTL & Bidirectional (BiDi) Layout Breakage](#rtl-bidirectional-bidi-layout-breakage)
- [Unjustified Modality (Overusing Blocking Dialogs)](#unjustified-modality-overusing-blocking-dialogs)
- [Premature Permission Wall](#premature-permission-wall)
- [Cascading Popover Trap](#cascading-popover-trap)

---

## Modal Stacking (Modal-on-Modal)

Opening a second modal dialog on top of an existing modal, which breaks Escape-key expectations, compounds backdrop dimming, corrupts focus restoration, and traps mobile users in nested scroll locks.

```mermaid
flowchart LR
  Page["Page"] --> M1["Modal 1"] --> M2["Modal 2"] --> M3["Modal 3 (Lost Context!)"]
```

**Prompt Example:**

```text
Eliminate the modal stacking anti-pattern in the billing settings: instead of opening a confirmation modal on top of the edit-card modal, transition the existing dialog body into an inline confirmation step with a Back button.
```

**Tags:** `anti-pattern` `modals` `interaction`

**Related Terms:** [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Focus Trap](../frontend/accessibility-engineering.md#focus-trap) · [Programmatic Focus Restoration](../frontend/accessibility-engineering.md#programmatic-focus-restoration) · [Native Popover & `<dialog>` Top Layer](../frontend/accessibility-engineering.md#native-popover-dialog-top-layer) · [HTML `inert` Attribute](../frontend/accessibility-engineering.md#html-inert-attribute)

---

## False Affordance

A visual cue that misleads users into thinking a static element is interactive—such as underlined non-links, status badges styled identically to buttons, or non-clickable cards with hover elevation—causing rage-clicks and eroding trust.

**Prompt Example:**

```text
Audit the analytics dashboard for false affordances: visually distinguish read-only status pills from clickable filter chips, remove underlines from non-link headings, and strip pointer cursors from non-interactive KPI cards.
```

**Tags:** `anti-pattern` `usability` `visual-design`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Color-Independent Signifiers](./information-architecture-and-systems.md#color-independent-signifiers) · [Mystery Meat Navigation (Icon-Only Ambiguity)](./failure-modes-and-anti-patterns.md#mystery-meat-navigation-icon-only-ambiguity) · [Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation)](../frontend/failure-modes-and-anti-patterns.md#div-soup-aria-over-engineering-first-rule-of-aria-violation)

---

## Notification & Toast Fatigue

Bombarding users with auto-dismissing toast popups for routine micro-actions or critical errors, which trains users to ignore alerts, obscures bottom-corner controls, and causes important error messages to vanish before they can be read.

**Prompt Example:**

```text
Fix notification fatigue across the workspace: replace routine 'Copied' and 'Saved' toasts with subtle inline button/header feedback, cap visible toasts to one at a time, and render actionable errors inline or in a persistent banner instead of an auto-dismissing toast.
```

**Tags:** `anti-pattern` `feedback` `ux`

**Related Terms:** [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Banner Blindness](./ux-psychology.md#banner-blindness) · [ARIA Live Regions](../frontend/accessibility-engineering.md#aria-live-regions)

---

## Confirmation Fatigue (Reflexive Dismissal)

Overusing 'Are you sure?' dialogs on routine or reversible actions until users develop muscle memory to click 'Confirm' without reading, neutralizing the safety net when a truly irreversible action occurs.

**Prompt Example:**

```text
Eliminate confirmation fatigue in the task board: remove 'Are you sure?' modals from reversible actions like archiving or moving cards and replace them with an instant Undo toast, reserving confirmation dialogs strictly for permanent deletion.
```

**Tags:** `anti-pattern` `error-prevention` `psychology`

**Related Terms:** [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Undoable Action](./interaction-patterns.md#undoable-action) · [Poka-Yoke (Error Prevention)](./ux-psychology.md#poka-yoke-error-prevention) · [Cognitive Load](./ux-psychology.md#cognitive-load)

---

## Premature Validation (Reward Early, Punish Late)

Triggering red error messages on the very first keystroke before the user finishes typing a field, causing visual jitter and frustration; the corrective rule ('reward early, punish late') delays showing new errors until blur or submit while clearing resolved errors immediately on input.

**Prompt Example:**

```text
Fix premature validation in the signup form using the 'reward early, punish late' pattern: wait until field blur or form submit to display a new validation error, then clear that error immediately on the next valid keystroke.
```

**Tags:** `anti-pattern` `forms` `usability`

**Related Terms:** [Inline Validation](./interaction-patterns.md#inline-validation) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [UX Microcopy](./information-architecture-and-systems.md#ux-microcopy) · [Schema-Driven Form Validation](../frontend/state-and-data-fetching.md#schema-driven-form-validation) · [IME Composition Edge Case (`isComposing`)](../frontend/failure-modes-and-anti-patterns.md#ime-composition-edge-case-iscomposing)

---

## Pogo-Sticking

A navigation failure mode where users repeatedly bounce back and forth between a list page and detail pages because list items lack enough decision-making metadata, or because navigating back resets scroll position and active filters.

```mermaid
flowchart LR
  List["Search Results"] -->|"Click Item 1"| D1["Detail 1 (Wrong)"]
  D1 -->|"Back"| List
  List -->|"Click Item 2"| D2["Detail 2 (Wrong)"]
  D2 -->|"Back"| List
```

**Prompt Example:**

```text
Prevent pogo-sticking in the candidate search list: surface key decision attributes (location, seniority, availability) directly on each row, add a quick-peek side drawer, and preserve URL filter params and exact scroll position on Back navigation.
```

**Tags:** `failure-mode` `navigation` `search`

**Related Terms:** [Information Scent](./information-architecture-and-systems.md#information-scent) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Faceted Search](./interaction-patterns.md#faceted-search) · [URL Search Params as State](../frontend/state-and-data-fetching.md#url-search-params-as-state) · [Back/Forward Cache (bfcache) Invalidation](../frontend/failure-modes-and-anti-patterns.md#backforward-cache-bfcache-invalidation) · [Accessible Infinite Feed Pattern (`role="feed"`)](../frontend/accessibility-engineering.md#accessible-infinite-feed-pattern-rolefeed)

---

## Mystery Meat Navigation (Icon-Only Ambiguity)

Using unlabeled abstract icons or cryptic visual triggers whose destination or action can only be guessed or discovered by hovering—which increases cognitive load on desktop and breaks completely on touch devices.

**Prompt Example:**

```text
Audit the editor toolbar and sidebar for mystery meat navigation: pair non-universal icons with concise visible text labels, and reserve icon-only buttons strictly for universally recognized controls (close, search, settings) with accessible labels and tooltips.
```

**Tags:** `anti-pattern` `navigation` `usability`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [False Affordance](./failure-modes-and-anti-patterns.md#false-affordance) · [UX Microcopy](./information-architecture-and-systems.md#ux-microcopy) · [Accessible Name Computation](../frontend/accessibility-engineering.md#accessible-name-computation)

---

## Auto-Advancing Carousel Anti-Pattern

Hiding critical content or CTAs inside an auto-rotating hero carousel, which triggers banner blindness, receives near-zero clicks beyond slide one, interrupts users mid-read, and violates motion accessibility for vestibular-sensitive visitors.

**Prompt Example:**

```text
Replace the auto-advancing hero carousel anti-pattern on the landing page with a single focused hero value proposition paired with a static 3-card feature bento grid below it so all key offerings remain scannable without timed slide switches.
```

**Tags:** `anti-pattern` `layout` `accessibility`

**Related Terms:** [Banner Blindness](./ux-psychology.md#banner-blindness) · [Above the Fold](./visual-hierarchy-and-layout.md#above-the-fold) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Reduced Motion Adaptation](../frontend/accessibility-engineering.md#reduced-motion-adaptation)

---

## Loading State Flicker (Flash of Spinner)

Flashing a spinner or skeleton for 30–80ms on fast responses, which creates jarring visual noise and makes a fast app feel jittery; prevented by delaying the loader display (e.g., 150–250ms) and holding it for a brief minimum duration (~300ms) once shown.

```mermaid
flowchart LR
  Req["Fast Request (60ms)"] --> Delay{"Took > 150ms?"}
  Delay -->|No| Render["Show Content Directly (No Spinner Flash)"]
  Delay -->|Yes| Spinner["Show Spinner (Min 300ms Display)"]
```

**Prompt Example:**

```text
Prevent loading state flicker on the search results panel: only reveal the skeleton screen if the request takes longer than 200ms, and once visible keep it displayed for at least 300ms before fading in the results.
```

**Tags:** `edge-case` `loading` `perceived-performance`

**Related Terms:** [Skeleton Screen](./interaction-patterns.md#skeleton-screen) · [Doherty Threshold](./ux-psychology.md#doherty-threshold) · [Perceived Performance](./ux-psychology.md#perceived-performance) · [Component State Matrix](./information-architecture-and-systems.md#component-state-matrix) · [Theme & Auth Flicker (Client-Only Hydration Flash)](../frontend/failure-modes-and-anti-patterns.md#theme-auth-flicker-client-only-hydration-flash) · [Time to First Token (TTFT)](../ai-engineering/llm-integration.md#time-to-first-token-ttft)

---

## Silent Failure

A severe UX failure mode where a user action fails (network timeout, permission denial, clipboard error, or dropped save) while the interface displays no feedback at all, leaving users assuming the action succeeded or repeatedly clicking in confusion.

**Prompt Example:**

```text
Eliminate silent failures across all mutation buttons and clipboard actions: ensure every rejected request, offline attempt, or permission error surfaces an explicit, actionable failure message with a retry or recovery path.
```

**Tags:** `failure-mode` `feedback` `resilience`

**Related Terms:** [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Optimistic Rollback Disorientation](./failure-modes-and-anti-patterns.md#optimistic-rollback-disorientation) · [Autosave with Status Indicator](./interaction-patterns.md#autosave-with-status-indicator) · [Component State Matrix](./information-architecture-and-systems.md#component-state-matrix)

---

## Partial Failure & Degraded State UI

Designing multi-widget screens and bulk operations so that when one sub-request or a subset of items fails, the healthy parts remain usable while failed sections or items display isolated error states with targeted 'Retry failed' controls.

**Prompt Example:**

```text
Design partial failure UI for the multi-widget dashboard and bulk invite flow: isolate each widget with its own inline retry card so one failed API never blanks the page, and in bulk invites report '18 sent, 2 failed' with a 'Retry 2 failed' action.
```

**Tags:** `edge-case` `resilience` `feedback`

**Related Terms:** [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Bulk Actions](./interaction-patterns.md#bulk-actions) · [Error Boundary](../frontend/rendering-and-architecture.md#error-boundary) · [Silent Failure](./failure-modes-and-anti-patterns.md#silent-failure) · [Partial Failure in Batch APIs](../backend/api-design.md#partial-failure-in-batch-apis)

---

## Optimistic Rollback Disorientation

The jarring UX failure when an optimistic UI update fails seconds later and silently snaps the interface back—often after the user has scrolled away or moved on—erasing their input without explaining what reverted or offering a one-click retry.

**Prompt Example:**

```text
Harden the comment composer and Kanban drag-and-drop against optimistic rollback disorientation: if the server rejects the mutation, preserve the user's draft text or highlight the reverted card with an explicit error banner and a one-click Retry button.
```

**Tags:** `failure-mode` `feedback` `state`

**Related Terms:** [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Silent Failure](./failure-modes-and-anti-patterns.md#silent-failure) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Undoable Action](./interaction-patterns.md#undoable-action) · [Optimistic Update Rollback Desync](../frontend/failure-modes-and-anti-patterns.md#optimistic-update-rollback-desync) · [Double-Submit & Duplicate Mutation Race](../frontend/failure-modes-and-anti-patterns.md#double-submit-duplicate-mutation-race)

---

## Unsaved Changes Loss (Dirty-State Guard)

Losing substantial user edits when an accidental backdrop click, sidebar navigation, or browser refresh closes an explicit-save form without warning—while avoiding the opposite failure mode of prompting when the form is clean or already saved.

```mermaid
flowchart LR
  Dirty["Form Has Unsaved Edits"] --> Nav["User Clicks Leave / Back"]
  Nav --> Guard{"Dirty-State Guard"}
  Guard -->|Stay| Dirty
  Guard -->|Discard| Leave["Navigate Away"]
```

**Prompt Example:**

```text
Add a dirty-state guard to the settings editor and slide-over form to prevent unsaved changes loss: track true field-level dirty state, block accidental backdrop dismissal when dirty, prompt on route leave, and never warn after a successful save or reset.
```

**Tags:** `edge-case` `forms` `error-prevention`

**Related Terms:** [Autosave with Status Indicator](./interaction-patterns.md#autosave-with-status-indicator) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Poka-Yoke (Error Prevention)](./ux-psychology.md#poka-yoke-error-prevention) · [UI State Machine](../frontend/state-and-data-fetching.md#ui-state-machine)

---

## Scroll-Jacking & Scroll-Trapping

Overriding native browser scroll speed/physics or embedding scrollable maps, code blocks, and nested containers that hijack wheel or touch gestures so users get stuck and cannot scroll past the section.

**Prompt Example:**

```text
Remove scroll-jacking and scroll-trapping from the product page: restore native browser scrolling physics, disable map zoom-on-scroll until the user clicks or holds Cmd/Ctrl, and prevent nested panels from trapping page scroll at their boundaries.
```

**Tags:** `anti-pattern` `interaction` `accessibility`

**Related Terms:** [Motion Choreography](./information-architecture-and-systems.md#motion-choreography) · [Reduced Motion Adaptation](../frontend/accessibility-engineering.md#reduced-motion-adaptation) · [Thumb Zone Ergonomics](./information-architecture-and-systems.md#thumb-zone-ergonomics) · [Sticky & Fixed Chrome Obstruction](./failure-modes-and-anti-patterns.md#sticky-fixed-chrome-obstruction) · [Scroll-Blocking Non-Passive Listeners](../frontend/failure-modes-and-anti-patterns.md#scroll-blocking-non-passive-listeners) · [Scroll Chaining & Background Scroll Bleed](../frontend/failure-modes-and-anti-patterns.md#scroll-chaining-background-scroll-bleed)

---

## Sticky & Fixed Chrome Obstruction

Fixed headers, sticky action bars, chat widgets, and cookie banners overlapping anchor-scrolled headings, hiding keyboard-focused elements, or consuming over 35% of small mobile and landscape viewports.

**Prompt Example:**

```text
Fix sticky header obstruction across the docs and checkout pages: apply scroll-margin-top matching the header height to all anchor targets and focusable fields, collapse the sticky bar on small landscape viewports, and ensure floating widgets never cover primary CTAs.
```

**Tags:** `edge-case` `layout` `responsive`

**Related Terms:** [UI Chrome Minimization](./visual-hierarchy-and-layout.md#ui-chrome-minimization) · [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [Keyboard Flow & Focus Visibility](./information-architecture-and-systems.md#keyboard-flow-focus-visibility) · [Cumulative Layout Shift (CLS) Prevention](../frontend/performance.md#cumulative-layout-shift-cls-prevention) · [Mobile Viewport Height Trap (`100vh` vs `100dvh`)](../frontend/failure-modes-and-anti-patterns.md#mobile-viewport-height-trap-100vh-vs-100dvh)

---

## Blind Text Truncation (Unrecoverable Ellipsis)

Applying single-line ellipsis truncation everywhere without a way to read the full value, which hides distinguishing suffixes (like file extensions, environment names, or timestamps) in tables, dropdowns, and breadcrumbs.

**Prompt Example:**

```text
Fix blind text truncation in the deployments table and file picker: allow 2-line wrapping for primary titles, use middle truncation for long filenames so extensions remain visible, and expose the full string via keyboard-accessible tooltip or expandable row.
```

**Tags:** `anti-pattern` `typography` `edge-case`

**Related Terms:** [Edge-Case UI Stress Testing](./information-architecture-and-systems.md#edge-case-ui-stress-testing) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy) · [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [UX Microcopy](./information-architecture-and-systems.md#ux-microcopy)

---

## Disabled Control Without Explanation

Graying out a Submit or Action button using the native disabled attribute with zero explanation, forcing users to hunt through the interface to guess what prerequisite is missing while making the control unfocusable for keyboard and screen-reader users.

**Prompt Example:**

```text
Eliminate the disabled button mystery in the invoice form: keep the 'Send Invoice' button focusable (or use aria-disabled with explicit helper text below it) and on click focus the first incomplete required field with a clear inline explanation.
```

**Tags:** `anti-pattern` `forms` `accessibility`

**Related Terms:** [Inline Validation](./interaction-patterns.md#inline-validation) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Poka-Yoke (Error Prevention)](./ux-psychology.md#poka-yoke-error-prevention) · [Programmatic Error Association](../frontend/accessibility-engineering.md#programmatic-error-association)

---

## RTL & Bidirectional (BiDi) Layout Breakage

Layout and iconography failures when interfaces switch to right-to-left languages (Arabic, Hebrew) or mix LTR tokens (URLs, phone numbers, code) inside RTL text—caused by physical left/right CSS properties, unflipped directional arrows, or mistakenly mirroring non-directional icons like clocks and checkmarks.

**Prompt Example:**

```text
Audit the messaging layout for RTL and bidirectional (BiDi) layout breakage: replace physical left/right margins and borders with CSS logical properties (margin-inline-start, inset-inline-end), mirror directional arrows only (not checkmarks or media play icons), and isolate inline phone numbers and URLs with unicode-bidi.
```

**Tags:** `edge-case` `internationalization` `layout`

**Related Terms:** [Edge-Case UI Stress Testing](./information-architecture-and-systems.md#edge-case-ui-stress-testing) · [Optical Alignment](./visual-hierarchy-and-layout.md#optical-alignment) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Content Priority Reflow](./visual-hierarchy-and-layout.md#content-priority-reflow) · [Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case)](../frontend/failure-modes-and-anti-patterns.md#physical-css-text-expansion-breakage-i18nrtl-edge-case) · [Unicode & Locale Edge-Case Testing](../testing/failure-modes-and-anti-patterns.md#unicode-locale-edge-case-testing)

---

## Unjustified Modality (Overusing Blocking Dialogs)

Interrupting user flow with blocking modal alerts or scrim-covered dialogs for routine, non-critical, or reversible tasks—such as archiving an item or displaying informational notices—instead of using nonmodal sheets, inline feedback, or undoable snackbars.

**Prompt Example:**

```text
Eliminate unjustified modality in the inbox and settings flows: replace the blocking 'Archive Email?' and 'Saved Successfully!' modal alerts with immediate state updates paired with an undoable snackbar, reserving modal alerts strictly for irreversible high-impact actions.
```

**Tags:** `anti-pattern` `interaction` `ux`

**Related Terms:** [Modal Stacking (Modal-on-Modal)](./failure-modes-and-anti-patterns.md#modal-stacking-modal-on-modal) · [Confirmation Fatigue (Reflexive Dismissal)](./failure-modes-and-anti-patterns.md#confirmation-fatigue-reflexive-dismissal) · [Sheet Detents (Resizable Bottom Sheets)](./interaction-patterns.md#sheet-detents-resizable-bottom-sheets) · [Undoable Action](./interaction-patterns.md#undoable-action) · [Alert Dialog vs. Standard Modal Dialog](../frontend/accessibility-engineering.md#alert-dialog-vs-standard-modal-dialog) · [HTML `inert` Attribute](../frontend/accessibility-engineering.md#html-inert-attribute)

---

## Premature Permission Wall

Firing system permission dialogs (notifications, location, camera, contacts) immediately on first launch before the user has experienced any core value or context—causing reflexive denials that are difficult to recover from once blocked at the OS level.

**Prompt Example:**

```text
Remove the premature permission wall on cold app startup: let users browse and complete core tasks without granting notification or location access upfront, and trigger contextual permission priming only when they explicitly tap 'Near Me' or 'Subscribe to Alerts'.
```

**Tags:** `anti-pattern` `onboarding` `mobile`

**Related Terms:** [Contextual Permission Priming](./interaction-patterns.md#contextual-permission-priming) · [Anti-Dark-Pattern Design](./information-architecture-and-systems.md#anti-dark-pattern-design) · [Contextual Onboarding](./interaction-patterns.md#contextual-onboarding) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege)

---

## Cascading Popover Trap

Spawning a second popover or floating menu from inside an already open popover, causing fragile click-outside dismissal, viewport clipping, and broken keyboard focus restoration; instead, transition views in-place within a single popover or escalate to a dedicated sheet.

**Prompt Example:**

```text
Fix the cascading popover trap in the table column header menu: instead of opening a second floating date-picker popover from inside the filter popover, push a nested sub-view inside the same popover container with a back header and clean Escape focus return.
```

**Tags:** `anti-pattern` `interaction` `layout`

**Related Terms:** [Modal Stacking (Modal-on-Modal)](./failure-modes-and-anti-patterns.md#modal-stacking-modal-on-modal) · [Sheet Detents (Resizable Bottom Sheets)](./interaction-patterns.md#sheet-detents-resizable-bottom-sheets) · [Native Popover & `<dialog>` Top Layer](../frontend/accessibility-engineering.md#native-popover-dialog-top-layer) · [Programmatic Focus Restoration](../frontend/accessibility-engineering.md#programmatic-focus-restoration) · [Stacking Context Isolation](../frontend/rendering-and-architecture.md#stacking-context-isolation) · [Accessible Menu Button & Menubar Pattern](../frontend/accessibility-engineering.md#accessible-menu-button-menubar-pattern)
