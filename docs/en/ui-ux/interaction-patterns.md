---
title: "Interaction Patterns"
domain: ui-ux
topic: interaction-patterns
lang: en
tags:
  - ui-ux
  - interaction-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ui-ux/interaction-patterns.md) | [日本語](../../ja/ui-ux/interaction-patterns.md)

# Interaction Patterns

> **UI / UX** — High-leverage UI/UX interaction patterns that make interfaces feel clear, responsive, and intuitive.

## Terms on This Page

- [Progressive Disclosure](#progressive-disclosure)
- [Empty State](#empty-state)
- [Skeleton Screen](#skeleton-screen)
- [Affordance](#affordance)
- [Micro-interaction](#micro-interaction)
- [Command Palette](#command-palette)
- [Inline Editing](#inline-editing)
- [Contextual Toolbar](#contextual-toolbar)
- [Destructive Confirmation](#destructive-confirmation)
- [Undoable Action](#undoable-action)
- [Direct Manipulation](#direct-manipulation)
- [Smart Defaults](#smart-defaults)
- [Faceted Search](#faceted-search)
- [Bulk Actions](#bulk-actions)
- [Contextual Onboarding](#contextual-onboarding)
- [Autosave with Status Indicator](#autosave-with-status-indicator)
- [Master-Detail Pattern](#master-detail-pattern)
- [Inline Validation](#inline-validation)
- [Actionable Error State](#actionable-error-state)
- [Spatial Continuity](#spatial-continuity)
- [Sheet Detents (Resizable Bottom Sheets)](#sheet-detents-resizable-bottom-sheets)
- [Container Transform Transition](#container-transform-transition)
- [Shared Axis Transition](#shared-axis-transition)
- [Predictive Back Navigation](#predictive-back-navigation)
- [Spring-Loaded Navigation Targets](#spring-loaded-navigation-targets)
- [Contextual Permission Priming](#contextual-permission-priming)

---

## Progressive Disclosure

Show only the essential options first and reveal advanced controls or details on demand so users are not overwhelmed.

**Prompt Example:**

```text
Refactor the settings form using progressive disclosure: show only the 3 basic fields by default and place advanced options behind an expandable 'Advanced settings' section.
```

**Tags:** `ux` `information-architecture` `forms`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Empty State](./interaction-patterns.md#empty-state) · [Smart Defaults](./interaction-patterns.md#smart-defaults) · [Disclosure & Accordion Semantics](../frontend/accessibility-engineering.md#disclosure-accordion-semantics) · [Progressive Tool Disclosure](../ai-engineering/agent-workflows.md#progressive-tool-disclosure) · [Tabs: Automatic vs. Manual Activation](../frontend/accessibility-engineering.md#tabs-automatic-vs-manual-activation) · [Accessible Tree View & Treegrid Pattern](../frontend/accessibility-engineering.md#accessible-tree-view-treegrid-pattern) · [Import on Interaction](../frontend/performance.md#import-on-interaction) · [Just-in-Time Context Retrieval](../ai-engineering/rag-and-retrieval.md#just-in-time-context-retrieval)

---

## Empty State

A purposeful placeholder shown when a list, dashboard, or search result has no data yet, guiding the user toward their next action.

**Prompt Example:**

```text
Add an empty state to the projects list when there are no items: display a short explanation, a subtle icon, and a primary 'Create Project' CTA button.
```

**Tags:** `ux` `onboarding` `feedback`

**Related Terms:** [Skeleton Screen](./interaction-patterns.md#skeleton-screen) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Contextual Onboarding](./interaction-patterns.md#contextual-onboarding)

---

## Skeleton Screen

A low-fidelity wireframe placeholder that mimics the final layout while content loads, reducing perceived wait time and layout shift.

**Prompt Example:**

```text
Replace the full-page loading spinner on the user profile page with a skeleton screen that matches the avatar, header, and 3-card grid layout.
```

**Tags:** `ux` `loading` `perceived-performance`

**Related Terms:** [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Empty State](./interaction-patterns.md#empty-state) · [Cumulative Layout Shift (CLS) Prevention](../frontend/performance.md#cumulative-layout-shift-cls-prevention) · [Suspense Boundary](../frontend/rendering-and-architecture.md#suspense-boundary) · [Accessible Infinite Feed Pattern (`role="feed"`)](../frontend/accessibility-engineering.md#accessible-infinite-feed-pattern-rolefeed) · [Third-Party Facade Pattern](../frontend/performance.md#third-party-facade-pattern)

---

## Affordance

Visual or interactive cues on an element that immediately signal how a user can interact with it, such as clickable depth, drag handles, or cursor changes.

**Prompt Example:**

```text
Improve the affordance of the draggable Kanban cards by adding a subtle grip icon, hover elevation, and a grab cursor so users immediately know they can reorder them.
```

**Tags:** `ux` `visual-design` `usability`

**Related Terms:** [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Direct Manipulation](./interaction-patterns.md#direct-manipulation)

---

## Micro-interaction

A small, focused animation or tactile response tied to a single user action—like toggling a switch or copying text—that confirms the system heard the input.

**Prompt Example:**

```text
Add a subtle micro-interaction to the 'Copy API Key' button: briefly morph the copy icon into a checkmark with a 'Copied' tooltip for 1.5 seconds.
```

**Tags:** `ux` `animation` `feedback`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [GPU-Composited Animations](../frontend/performance.md#gpu-composited-animations) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api) · [Hitstop](../game-dev/mechanics.md#hitstop)

---

## Command Palette

A keyboard-triggered universal search and action overlay (typically Cmd+K / Ctrl+K) that lets power users jump to pages or run commands without touching the mouse.

**Prompt Example:**

```text
Design a Cmd+K command palette that supports fuzzy search across navigation routes, recent documents, and quick actions, with arrow-key selection and keyboard shortcut hints.
```

**Tags:** `ux` `keyboard-navigation` `productivity`

**Related Terms:** [Faceted Search](./interaction-patterns.md#faceted-search) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Scoped Keyboard Shortcuts](../frontend/accessibility-engineering.md#scoped-keyboard-shortcuts) · [`aria-activedescendant` Virtual Focus](../frontend/accessibility-engineering.md#aria-activedescendant-virtual-focus)

---

## Inline Editing

Allow users to click and modify content directly in its viewing context instead of opening a separate edit page or modal dialog.

**Prompt Example:**

```text
Enable inline editing for task titles and due dates on the issue detail view: clicking the title turns it into a focused input, Enter commits, and Escape cancels.
```

**Tags:** `ux` `forms` `productivity`

**Related Terms:** [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [Autosave with Status Indicator](./interaction-patterns.md#autosave-with-status-indicator) · [Affordance](./interaction-patterns.md#affordance) · [IME Composition Edge Case (`isComposing`)](../frontend/failure-modes-and-anti-patterns.md#ime-composition-edge-case-iscomposing)

---

## Contextual Toolbar

A floating set of controls that appears adjacent to a user's active selection and disappears when nothing is selected, keeping the workspace uncluttered.

**Prompt Example:**

```text
Add a contextual toolbar above selected text in the rich-text editor offering bold, italic, link, and comment actions, positioned cleanly without clipping the viewport edges.
```

**Tags:** `ux` `editing` `progressive-disclosure`

**Related Terms:** [Bulk Actions](./interaction-patterns.md#bulk-actions) · [Inline Editing](./interaction-patterns.md#inline-editing) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Accessible Menu Button & Menubar Pattern](../frontend/accessibility-engineering.md#accessible-menu-button-menubar-pattern)

---

## Destructive Confirmation

Intentional protective friction—such as typing a resource name or holding a button—reserved strictly for irreversible, high-impact actions so users never trigger them by reflex.

**Prompt Example:**

```text
Implement a destructive confirmation dialog for deleting a workspace: require the user to type the workspace slug before enabling the red 'Delete Workspace' button, and clearly list what data will be permanently lost.
```

**Tags:** `ux` `safety` `friction`

**Related Terms:** [Undoable Action](./interaction-patterns.md#undoable-action) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Step-Up Authentication](../security/authentication-and-access-control.md#step-up-authentication) · [Human-in-the-Loop (HITL) Approval](../ai-engineering/agent-workflows.md#human-in-the-loop-hitl-approval) · [Alert Dialog vs. Standard Modal Dialog](../frontend/accessibility-engineering.md#alert-dialog-vs-standard-modal-dialog)

---

## Undoable Action

Execute reversible operations immediately without an annoying confirmation popup, paired with a non-blocking toast offering a timed Undo trigger.

**Prompt Example:**

```text
Replace the archive confirmation modal with an undoable action: archive the conversation immediately and display a 6-second bottom toast with an 'Undo' button that restores it in place.
```

**Tags:** `ux` `feedback` `safety`

**Related Terms:** [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Command Pattern for Input & Replays](../game-dev/mechanics.md#command-pattern-for-input-replays)

---

## Direct Manipulation

Let users interact with visual representations of objects directly—dragging, resizing, scrubbing, or reordering—with continuous real-time feedback instead of filling out indirect forms.

**Prompt Example:**

```text
Upgrade the calendar scheduler with direct manipulation so users can drag event blocks to reschedule and pull bottom handles to resize duration in 15-minute snaps with live time previews.
```

**Tags:** `ux` `interaction` `usability`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Inline Editing](./interaction-patterns.md#inline-editing) · [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [Accessible Slider & Multi-Thumb Range Pattern](../frontend/accessibility-engineering.md#accessible-slider-multi-thumb-range-pattern)

---

## Smart Defaults

Pre-populate form fields, filters, and settings with the most probable context-aware values so users can finish common tasks with minimal typing.

**Prompt Example:**

```text
Apply smart defaults to the invoice creation form: auto-detect the user's currency and timezone, default the due date to Net 30, and pre-fill the next sequential invoice number.
```

**Tags:** `ux` `forms` `onboarding`

**Related Terms:** [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Inline Validation](./interaction-patterns.md#inline-validation)

---

## Faceted Search

Combine keyword search with multi-dimensional, combinable filters that show live result counts per facet and active filter chips for one-click removal.

**Prompt Example:**

```text
Build a faceted search sidebar for the catalog with multi-select category, price range, and availability facets, displaying live item counts next to each option and removable filter pills above the results.
```

**Tags:** `ux` `search` `filtering`

**Related Terms:** [Command Palette](./interaction-patterns.md#command-palette) · [Empty State](./interaction-patterns.md#empty-state) · [URL Search Params as State](../frontend/state-and-data-fetching.md#url-search-params-as-state) · [Structured Query Filtering & Sorting](../backend/api-design.md#structured-query-filtering-sorting) · [Accessible Combobox Pattern](../frontend/accessibility-engineering.md#accessible-combobox-pattern)

---

## Bulk Actions

Enable multi-row selection (including Shift-click range select) paired with a floating action bar so users can batch-update, tag, or delete many items at once.

**Prompt Example:**

```text
Add bulk actions to the notifications table: support checkbox selection with Shift-click ranges, show a sticky bottom action bar with the selected count, and offer 'Mark Read', 'Assign', and 'Archive' controls.
```

**Tags:** `ux` `tables` `productivity`

**Related Terms:** [Contextual Toolbar](./interaction-patterns.md#contextual-toolbar) · [Undoable Action](./interaction-patterns.md#undoable-action) · [Partial Failure in Batch APIs](../backend/api-design.md#partial-failure-in-batch-apis) · [Accessible Data Table Semantics](../frontend/accessibility-engineering.md#accessible-data-table-semantics)

---

## Contextual Onboarding

Deliver lightweight, just-in-time tips or checklists triggered at the moment a user encounters a feature, instead of forcing them through a front-loaded 8-step modal tour.

**Prompt Example:**

```text
Replace the blocking welcome carousel with contextual onboarding: show a dismissible inline checklist on the dashboard and trigger a one-line coach mark the first time the user opens the automation builder.
```

**Tags:** `ux` `onboarding` `guidance`

**Related Terms:** [Empty State](./interaction-patterns.md#empty-state) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure)

---

## Autosave with Status Indicator

Persist changes continuously in the background while surfacing an unmistakable live status ('Saving...', 'Saved just now', or 'Offline — retrying') so users never worry about losing work.

**Prompt Example:**

```text
Add autosave with a status indicator to the document editor header: save edits after a brief pause, transition smoothly between 'Saving...', 'Saved', and 'Save failed — Retry', and warn before closing only when unsynced edits exist.
```

**Tags:** `ux` `forms` `feedback`

**Related Terms:** [Inline Editing](./interaction-patterns.md#inline-editing) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Debounce](../frontend/performance.md#debounce) · [Offline Mutation Queue](../frontend/state-and-data-fetching.md#offline-mutation-queue)

---

## Master-Detail Pattern

Display a scannable list of items in a persistent side pane alongside the selected item's full detail view, allowing rapid inspection without full-page navigation or losing scroll position.

**Prompt Example:**

```text
Refactor the support ticket inbox into a master-detail layout: keep the filterable ticket list on the left with clear active-row highlighting and render the conversation thread in the right pane, collapsing to a stacked drill-down on mobile.
```

**Tags:** `ux` `navigation` `layout`

**Related Terms:** [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [Bulk Actions](./interaction-patterns.md#bulk-actions) · [URL Search Params as State](../frontend/state-and-data-fetching.md#url-search-params-as-state)

---

## Inline Validation

Validate individual form fields right where the user is typing—following 'reward early, punish late' by showing errors on blur or submit while clearing them immediately once corrected.

**Prompt Example:**

```text
Implement inline validation on the signup form: validate email and password rules on blur (never while typing the first character), show specific fix guidance below the field, and clear the error state the instant the input becomes valid.
```

**Tags:** `ux` `forms` `feedback`

**Related Terms:** [Smart Defaults](./interaction-patterns.md#smart-defaults) · [Actionable Error State](./interaction-patterns.md#actionable-error-state) · [Schema-Driven Form Validation](../frontend/state-and-data-fetching.md#schema-driven-form-validation) · [Programmatic Error Association](../frontend/accessibility-engineering.md#programmatic-error-association)

---

## Actionable Error State

An error presentation that explains what went wrong in plain human language, preserves the user's unsaved input, and provides a direct next step such as Retry, Edit, or Contact Support.

**Prompt Example:**

```text
Replace the generic 'Something went wrong (500)' alert on checkout with an actionable error state that preserves the entered shipping address, explains that the card was not charged, and offers a one-click 'Retry Payment' button.
```

**Tags:** `ux` `feedback` `resilience`

**Related Terms:** [Inline Validation](./interaction-patterns.md#inline-validation) · [Empty State](./interaction-patterns.md#empty-state) · [Autosave with Status Indicator](./interaction-patterns.md#autosave-with-status-indicator) · [Error Boundary](../frontend/rendering-and-architecture.md#error-boundary) · [ARIA Live Regions](../frontend/accessibility-engineering.md#aria-live-regions) · [Problem Details (RFC 9457)](../backend/api-design.md#problem-details-rfc-9457) · [Structured Refusal Handling](../ai-engineering/llm-integration.md#structured-refusal-handling)

---

## Spatial Continuity

Maintain a coherent visual connection—such as morphing a clicked card into its detail header—so users understand where a new view came from and how to return.

**Prompt Example:**

```text
Use spatial continuity when opening a photo gallery item: smoothly expand the thumbnail from its grid position into the lightbox view and collapse it back to the exact slot on close, honoring reduced-motion preferences.
```

**Tags:** `ux` `animation` `navigation`

**Related Terms:** [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Master-Detail Pattern](./interaction-patterns.md#master-detail-pattern) · [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## Sheet Detents (Resizable Bottom Sheets)

Defining discrete resting heights (e.g., peek, medium, full) with a top grabber handle so users can drag a bottom sheet to expand details or collapse it while keeping the background canvas visible and interactive in nonmodal mode.

**Prompt Example:**

```text
Implement sheet detents for the mobile map inspector: open nonmodally at a 40% medium detent so the map remains pannable above it, include a visible drag grabber, and snap smoothly between 20% peek, 45% medium, and 92% full detents.
```

**Tags:** `ux` `mobile` `interaction`

**Related Terms:** [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [Supporting Pane Canonical Layout](./visual-hierarchy-and-layout.md#supporting-pane-canonical-layout) · [Safe Area Insets](./visual-hierarchy-and-layout.md#safe-area-insets) · [Native Popover & `<dialog>` Top Layer](../frontend/accessibility-engineering.md#native-popover-dialog-top-layer) · [Focus Trap](../frontend/accessibility-engineering.md#focus-trap) · [Scroll Chaining & Background Scroll Bleed](../frontend/failure-modes-and-anti-patterns.md#scroll-chaining-background-scroll-bleed)

---

## Container Transform Transition

Morphing a persistent triggering container—such as a card, list item, or floating action button—directly into the destination screen's bounds and layout so users visually track where the opened view originated.

**Prompt Example:**

```text
Use a container transform transition when opening a note card or tapping the 'Compose' FAB: smoothly interpolate the element's bounds, corner radius, and surface elevation into the full editor view, falling back to a quick cross-fade when prefers-reduced-motion is active.
```

**Tags:** `ux` `animation` `navigation`

**Related Terms:** [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [Motion Choreography](./information-architecture-and-systems.md#motion-choreography) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api) · [Reduced Motion Adaptation](../frontend/accessibility-engineering.md#reduced-motion-adaptation) · [GPU-Composited Animations](../frontend/performance.md#gpu-composited-animations)

---

## Shared Axis Transition

Animating related views along a unified X, Y, or Z spatial axis—horizontal slides for sequential wizard steps or peer tabs, and subtle Z-axis scale-fades for parent-child drill-downs—to reinforce navigational direction.

**Prompt Example:**

```text
Apply a shared-axis transition to the multi-step onboarding wizard: slide outgoing and incoming steps together along the X axis with synchronized opacity fades (reversing direction on Back), and keep transitions instant when reduced motion is preferred.
```

**Tags:** `ux` `animation` `navigation`

**Related Terms:** [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [Motion Choreography](./information-architecture-and-systems.md#motion-choreography) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Reduced Motion Adaptation](../frontend/accessibility-engineering.md#reduced-motion-adaptation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## Predictive Back Navigation

Allowing an in-progress edge-swipe back gesture to interactively scale down the current screen and reveal the previous destination underneath before release, letting users verify or cancel the navigation mid-gesture.

**Prompt Example:**

```text
Support predictive back navigation in the mobile detail route: bind the horizontal edge-swipe progress to smoothly scale and translate the active view while revealing the previous list view underneath, committing navigation only past a 35% threshold.
```

**Tags:** `ux` `mobile` `navigation`

**Related Terms:** [Spatial Continuity](./interaction-patterns.md#spatial-continuity) · [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [Wayfinding](./information-architecture-and-systems.md#wayfinding) · [Motion Choreography](./information-architecture-and-systems.md#motion-choreography) · [Back/Forward Cache (bfcache) Invalidation](../frontend/failure-modes-and-anti-patterns.md#backforward-cache-bfcache-invalidation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## Spring-Loaded Navigation Targets

Enabling drag-and-drop targets—such as collapsed folders, sidebar tabs, or segmented calendar periods—to automatically open or activate after a brief hover dwell while holding a dragged item, eliminating awkward drop-navigate-redrag cycles.

**Prompt Example:**

```text
Add spring-loaded navigation targets to the file manager sidebar: when a user drags a document over a collapsed folder or workspace tab and hovers for 600ms, pulse the target and auto-expand it so the user can drop directly inside.
```

**Tags:** `ux` `interaction` `ergonomics`

**Related Terms:** [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [Affordance](./interaction-patterns.md#affordance) · [Micro-interaction](./interaction-patterns.md#micro-interaction)

---

## Contextual Permission Priming

Deferring OS or browser permission prompts (camera, notifications, location) until the exact moment the user invokes a dependent feature, preceded by a brief in-app rationale explaining the benefit and offering a graceful decline path.

**Prompt Example:**

```text
Implement contextual permission priming for push notifications: do not request browser notification access on signup; instead, after the user subscribes to a deployment alert, show a brief inline card explaining why notifications help with 'Enable Alerts' and 'Not Now' actions.
```

**Tags:** `ux` `onboarding` `trust`

**Related Terms:** [Contextual Onboarding](./interaction-patterns.md#contextual-onboarding) · [UX Microcopy](./information-architecture-and-systems.md#ux-microcopy) · [Anti-Dark-Pattern Design](./information-architecture-and-systems.md#anti-dark-pattern-design) · [Step-Up Authentication](../security/authentication-and-access-control.md#step-up-authentication)
