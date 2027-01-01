---
title: "Frontend Failure Modes, Edge Cases & Anti-Patterns"
domain: frontend
topic: failure-modes-and-anti-patterns
lang: en
tags:
  - frontend
  - failure-modes-and-anti-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/frontend/failure-modes-and-anti-patterns.md) | [日本語](../../ja/frontend/failure-modes-and-anti-patterns.md)

# Frontend Failure Modes, Edge Cases & Anti-Patterns

> **Frontend** — Subtle runtime failure modes, browser quirks, concurrency traps, and architectural anti-patterns that break production web applications when left unguarded.

## Terms on This Page

- [Stale Closure](#stale-closure)
- [Concurrent UI Tearing](#concurrent-ui-tearing)
- [Effect Cascade (Render-Effect Waterfall)](#effect-cascade-render-effect-waterfall)
- [Inline Component Definition Anti-Pattern](#inline-component-definition-anti-pattern)
- [Context Re-Render Blast Radius](#context-re-render-blast-radius)
- [Zombie Child Problem](#zombie-child-problem)
- [Optimistic Update Rollback Desync](#optimistic-update-rollback-desync)
- [Double-Submit & Duplicate Mutation Race](#double-submit-duplicate-mutation-race)
- [Stale Deployment Chunk Load Error](#stale-deployment-chunk-load-error)
- [Back/Forward Cache (bfcache) Invalidation](#backforward-cache-bfcache-invalidation)
- [Detached DOM Tree Memory Leak](#detached-dom-tree-memory-leak)
- [Scroll-Blocking Non-Passive Listeners](#scroll-blocking-non-passive-listeners)
- [IME Composition Edge Case (`isComposing`)](#ime-composition-edge-case-iscomposing)
- [Mobile Viewport Height Trap (`100vh` vs `100dvh`)](#mobile-viewport-height-trap-100vh-vs-100dvh)
- [Scroll Chaining & Background Scroll Bleed](#scroll-chaining-background-scroll-bleed)
- [Theme & Auth Flicker (Client-Only Hydration Flash)](#theme-auth-flicker-client-only-hydration-flash)
- [Synthetic Event Bubbling Across Portals](#synthetic-event-bubbling-across-portals)
- [Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation)](#div-soup-aria-over-engineering-first-rule-of-aria-violation)
- [Third-Party Script Main-Thread Hijacking & Frontend SPOF](#third-party-script-main-thread-hijacking-frontend-spof)
- [Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case)](#physical-css-text-expansion-breakage-i18nrtl-edge-case)

---

## Stale Closure

A bug where an event listener, timer, WebSocket callback, or effect captures an outdated lexical binding of state or props from an earlier render and silently executes against stale values.

**Prompt Example:**

```text
Audit `useAutoSave` for stale closures: replace the `setInterval` callback's direct read of `draftContent` with a synced ref or functional state updater so autosave never overwrites newer edits with an initial-render snapshot.
```

**Tags:** `frontend` `state-management` `failure-mode`

**Related Terms:** [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Request Cancellation (AbortController)](./state-and-data-fetching.md#request-cancellation-abortcontroller) · [Effect Cascade (Render-Effect Waterfall)](./failure-modes-and-anti-patterns.md#effect-cascade-render-effect-waterfall)

---

## Concurrent UI Tearing

A visual inconsistency in concurrent rendering where an external mutable store changes mid-render, causing different components in the same committed frame to display mismatched versions of the same state.

**Prompt Example:**

```text
Eliminate concurrent UI tearing in our custom store hook by migrating manual `subscribe` + `useState` wiring to `useSyncExternalStore` with a cached immutable snapshot and a deterministic `getServerSnapshot`.
```

**Tags:** `frontend` `concurrency` `failure-mode`

**Related Terms:** [Selective Hydration](./rendering-and-architecture.md#selective-hydration) · [Selector-Based Subscriptions](./state-and-data-fetching.md#selector-based-subscriptions) · [Atomic State Management](./state-and-data-fetching.md#atomic-state-management)

---

## Effect Cascade (Render-Effect Waterfall)

An anti-pattern where reactive effects synchronize derived values or chain `setState` calls across multiple commit cycles, triggering redundant renders, intermediate inconsistent frames, and infinite update loops.

**Prompt Example:**

```text
Refactor `CheckoutForm` to eliminate the effect cascade: remove the three chained `useEffect` hooks that sync `subtotal`, `tax`, and `isEligible`, and compute them synchronously as derived state during render.
```

**Tags:** `frontend` `rendering` `anti-pattern`

**Related Terms:** [Derived State](./state-and-data-fetching.md#derived-state) · [Stale Closure](./failure-modes-and-anti-patterns.md#stale-closure) · [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization)

---

## Inline Component Definition Anti-Pattern

Defining a child component function inside a parent component's render body so its reference changes on every render, forcing full unmount/remount cycles that destroy DOM state, input focus, and CSS transitions.

**Prompt Example:**

```text
Fix the input focus loss in `SettingsModal` by hoisting the inline `FieldRow` component definition out to module scope and passing callbacks via props so reconciliation preserves DOM node identity across renders.
```

**Tags:** `frontend` `rendering` `anti-pattern`

**Related Terms:** [Reconciliation & Keyed Diffing](./rendering-and-architecture.md#reconciliation-keyed-diffing) · [Programmatic Focus Restoration](./accessibility-engineering.md#programmatic-focus-restoration) · [Memoization](./performance.md#memoization)

---

## Context Re-Render Blast Radius

Packing unrelated or high-frequency state (such as hover coordinates, form drafts, and auth user) into a single unsplit Context provider, forcing every consuming subtree to re-render whenever any field changes.

**Prompt Example:**

```text
Shrink the context re-render blast radius in `AppProvider`: split static dispatch/actions from volatile state into separate providers, memoize provider values, or migrate hot fields like `activeTab` to a selector-based store.
```

**Tags:** `frontend` `state-management` `anti-pattern`

**Related Terms:** [Selector-Based Subscriptions](./state-and-data-fetching.md#selector-based-subscriptions) · [Atomic State Management](./state-and-data-fetching.md#atomic-state-management) · [Memoization](./performance.md#memoization)

---

## Zombie Child Problem

A state-subscription race where a child component's store listener runs before its parent re-renders to unmount it after an entity is deleted, causing selectors to throw on missing records referenced by stale props.

**Prompt Example:**

```text
Guard `TaskCard`'s store selector against the zombie child problem: return `null` safely when `state.tasksById[props.taskId]` is missing during deletion commits instead of dereferencing `task.title` directly.
```

**Tags:** `frontend` `state-management` `failure-mode`

**Related Terms:** [Normalized State Shape](./state-and-data-fetching.md#normalized-state-shape) · [Selector-Based Subscriptions](./state-and-data-fetching.md#selector-based-subscriptions) · [Concurrent UI Tearing](./failure-modes-and-anti-patterns.md#concurrent-ui-tearing)

---

## Optimistic Update Rollback Desync

A failure mode where overlapping concurrent optimistic mutations restore an outdated whole-state snapshot on error, clobbering newer valid mutations or leaving orphaned temporary IDs behind.

**Prompt Example:**

```text
Fix the optimistic rollback desync in `useToggleBookmark`: track mutations per item ID and apply targeted inverse patches or invalidate the query on settle instead of restoring a stale full-list snapshot that overwrites concurrent edits.
```

**Tags:** `frontend` `state-management` `failure-mode`

**Related Terms:** [Optimistic UI](./performance.md#optimistic-ui) · [Double-Submit & Duplicate Mutation Race](./failure-modes-and-anti-patterns.md#double-submit-duplicate-mutation-race) · [Idempotency](../backend/api-design.md#idempotency) · [Optimistic Rollback Disorientation](../ui-ux/failure-modes-and-anti-patterns.md#optimistic-rollback-disorientation) · [Optimistic Locking](../backend/database-modeling.md#optimistic-locking)

---

## Double-Submit & Duplicate Mutation Race

A race condition where rapid double-clicks, held Enter keys, or flaky retries fire duplicate non-idempotent requests before async UI state disables the trigger, creating duplicate orders or charges.

**Prompt Example:**

```text
Prevent double-submit races on the checkout button by adding a synchronous ref lock before awaiting `submitOrder`, attaching a stable client-generated `Idempotency-Key` header per attempt, and setting `aria-disabled="true"` so keyboard focus is preserved.
```

**Tags:** `frontend` `concurrency` `failure-mode`

**Related Terms:** [Idempotency](../backend/api-design.md#idempotency) · [Optimistic Update Rollback Desync](./failure-modes-and-anti-patterns.md#optimistic-update-rollback-desync) · [UI State Machine](./state-and-data-fetching.md#ui-state-machine) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing) · [Disabled Control Without Explanation](../ui-ux/failure-modes-and-anti-patterns.md#disabled-control-without-explanation)

---

## Stale Deployment Chunk Load Error

A production SPA failure where an already-open tab dynamically imports an old content-hashed JS chunk deleted by a newer deployment, causing 404 or HTML-MIME errors that crash route navigation.

**Prompt Example:**

```text
Add a bounded recovery handler for stale deployment chunk load errors: catch `ChunkLoadError` / dynamic import failures in the router error boundary, reload the page at most once per session via `sessionStorage`, and show a manual refresh fallback if it still fails.
```

**Tags:** `frontend` `bundling` `failure-mode`

**Related Terms:** [Code Splitting](./performance.md#code-splitting) · [Error Boundary](./rendering-and-architecture.md#error-boundary) · [Suspense Boundary](./rendering-and-architecture.md#suspense-boundary) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment) · [Non-Backward-Compatible Rollback (Schema & Version Skew)](../devops/failure-modes-and-anti-patterns.md#non-backward-compatible-rollback-schema-version-skew)

---

## Back/Forward Cache (bfcache) Invalidation

A browser navigation edge case where `unload` listeners, open WebSockets/IndexedDB transactions, or `Cache-Control: no-store` block instant back/forward restoration—or where restoring from bfcache revives stale auth/timer state without firing `load`.

**Prompt Example:**

```text
Make the dashboard bfcache-compatible: replace `unload` with `pagehide`, close open WebSockets on `pagehide`, and listen for `pageshow` with `event.persisted` to revalidate session state and reconnect cleanly.
```

**Tags:** `frontend` `browser` `edge-case`

**Related Terms:** [Resilient WebSocket Client](./state-and-data-fetching.md#resilient-websocket-client) · [IndexedDB Local Persistence](./state-and-data-fetching.md#indexeddb-local-persistence) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Predictive Back Navigation](../ui-ux/interaction-patterns.md#predictive-back-navigation) · [Cross-Site Leaks (XS-Leaks)](../security/failure-modes-and-anti-patterns.md#cross-site-leaks-xs-leaks)

---

## Detached DOM Tree Memory Leak

A memory leak where DOM nodes removed from the document remain pinned in heap memory by JavaScript references—such as global maps, closures, or undisposed chart/editor widgets—preventing garbage collection of entire subtrees.

**Prompt Example:**

```text
Eliminate the detached DOM tree memory leak in `ChartWidget`: replace the module-level `Map<HTMLElement, Chart>` cache with a `WeakMap` and call `chart.dispose()` during cleanup so unmounted canvas nodes are garbage-collected.
```

**Tags:** `frontend` `memory` `failure-mode`

**Related Terms:** [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Memory & Resource Leak Testing](../testing/reliability-and-test-quality.md#memory-resource-leak-testing) · [Unawaited Async & Open-Handle Leak](../testing/failure-modes-and-anti-patterns.md#unawaited-async-open-handle-leak)

---

## Scroll-Blocking Non-Passive Listeners

Attaching `touchstart`, `touchmove`, or `wheel` event listeners without `{ passive: true }` forces the browser compositor thread to wait for the main thread before scrolling in case `preventDefault()` is called, causing visible scroll jank.

**Prompt Example:**

```text
Audit all `wheel` and `touchstart` listeners in `InfiniteCarousel`: pass `{ passive: true }` wherever `preventDefault()` is not needed, and use CSS `touch-action: pan-y` instead of blocking touch events in JavaScript.
```

**Tags:** `frontend` `events` `failure-mode`

**Related Terms:** [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Layout Thrashing](./performance.md#layout-thrashing) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Scroll-Jacking & Scroll-Trapping](../ui-ux/failure-modes-and-anti-patterns.md#scroll-jacking-scroll-trapping)

---

## IME Composition Edge Case (`isComposing`)

Handling `Enter` or `Backspace` on `keydown` without checking `event.isComposing` (and Safari's `keyCode === 229` quirk) prematurely submits forms, sends chat messages, or deletes tags while CJK users are confirming IME candidates.

**Prompt Example:**

```text
Fix the IME composition bug in `ChatComposer`: guard the `Enter`-to-send `keydown` handler with `if (event.nativeEvent.isComposing || event.keyCode === 229) return;` so confirming Japanese or Chinese IME candidates never sends a half-typed message.
```

**Tags:** `frontend` `i18n` `edge-case`

**Related Terms:** [Scoped Keyboard Shortcuts](./accessibility-engineering.md#scoped-keyboard-shortcuts) · [Controlled vs. Uncontrolled Inputs](./state-and-data-fetching.md#controlled-vs-uncontrolled-inputs) · [Edge-Case UI Stress Testing](../ui-ux/information-architecture-and-systems.md#edge-case-ui-stress-testing) · [Unicode & Locale Edge-Case Testing](../testing/failure-modes-and-anti-patterns.md#unicode-locale-edge-case-testing)

---

## Mobile Viewport Height Trap (`100vh` vs `100dvh`)

Using `100vh` on mobile browsers ignores collapsing address bars, bottom toolbars, and on-screen keyboards, clipping sticky bottom CTAs and chat inputs; mitigated with `100dvh`/`100svh`, `env(safe-area-inset-bottom)`, and the `visualViewport` API.

**Prompt Example:**

```text
Fix the clipped bottom CTA on iOS Safari by replacing `height: 100vh` on the full-screen drawer with `min-height: 100dvh`, adding `padding-bottom: env(safe-area-inset-bottom)`, and avoiding layout jumps when the URL bar collapses.
```

**Tags:** `frontend` `layout` `edge-case`

**Related Terms:** [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention) · [Scroll Chaining & Background Scroll Bleed](./failure-modes-and-anti-patterns.md#scroll-chaining-background-scroll-bleed) · [Edge-Case UI Stress Testing](../ui-ux/information-architecture-and-systems.md#edge-case-ui-stress-testing) · [Sticky & Fixed Chrome Obstruction](../ui-ux/failure-modes-and-anti-patterns.md#sticky-fixed-chrome-obstruction) · [Safe Area Insets](../ui-ux/visual-hierarchy-and-layout.md#safe-area-insets)

---

## Scroll Chaining & Background Scroll Bleed

An overlay UX failure where reaching the top or bottom of a scrollable modal, drawer, or dropdown propagates scroll momentum to the underlying page—often paired with horizontal layout shift when hiding the body scrollbar.

**Prompt Example:**

```text
Stop scroll chaining and background scroll bleed in `FilterDrawer`: apply `overscroll-behavior: contain` to the scrollable body, lock background scroll without jumping the page by setting `scrollbar-gutter: stable`, and verify rubber-band scrolling on iOS.
```

**Tags:** `frontend` `layout` `edge-case`

**Related Terms:** [Native Popover & `<dialog>` Top Layer](./accessibility-engineering.md#native-popover-dialog-top-layer) · [Mobile Viewport Height Trap (`100vh` vs `100dvh`)](./failure-modes-and-anti-patterns.md#mobile-viewport-height-trap-100vh-vs-100dvh) · [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention) · [Modal Stacking (Modal-on-Modal)](../ui-ux/failure-modes-and-anti-patterns.md#modal-stacking-modal-on-modal) · [Sheet Detents (Resizable Bottom Sheets)](../ui-ux/interaction-patterns.md#sheet-detents-resizable-bottom-sheets)

---

## Theme & Auth Flicker (Client-Only Hydration Flash)

A jarring first-paint flash where dark-mode preferences from `localStorage` or client-side auth redirects execute only after initial render, momentarily exposing the wrong theme or protected UI chrome.

**Prompt Example:**

```text
Eliminate the dark-mode theme flicker and auth flash: inject a tiny blocking `<head>` script that sets `data-theme` and `color-scheme` before first paint using a cookie/storage read, and enforce auth redirects in server middleware instead of a client `useEffect`.
```

**Tags:** `frontend` `ssr` `failure-mode`

**Related Terms:** [Hydration](./rendering-and-architecture.md#hydration) · [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Loading State Flicker (Flash of Spinner)](../ui-ux/failure-modes-and-anti-patterns.md#loading-state-flicker-flash-of-spinner) · [Dynamic Color & Tonal Palettes](../ui-ux/information-architecture-and-systems.md#dynamic-color-tonal-palettes) · [Cookie Prefixes (`__Host-` & `__Secure-`)](../security/web-and-api-defense.md#cookie-prefixes-host--secure-)

---

## Synthetic Event Bubbling Across Portals

A framework edge case where clicks inside a modal or popover portaled to `document.body` still bubble up the virtual component tree, unexpectedly triggering ancestor `onClick` handlers such as clickable cards or dismiss backdrops.

**Prompt Example:**

```text
Fix the bug where clicking inside the portaled `ConfirmDeleteDialog` navigates the parent `ProjectCard`: stop synthetic event propagation at the dialog root or hoist the portal trigger out of the card's `onClick` container.
```

**Tags:** `frontend` `events` `edge-case`

**Related Terms:** [Portal Rendering](./rendering-and-architecture.md#portal-rendering) · [Stacking Context Isolation](./rendering-and-architecture.md#stacking-context-isolation) · [Native Popover & `<dialog>` Top Layer](./accessibility-engineering.md#native-popover-dialog-top-layer) · [Cascading Popover Trap](../ui-ux/failure-modes-and-anti-patterns.md#cascading-popover-trap)

---

## Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation)

Reimplementing native controls with `<div onClick>` plus hand-rolled `role`, `tabIndex`, and incomplete keyboard/form semantics—or misusing `role="application"`—which breaks screen readers, keyboard navigation, and mobile touch behavior.

**Prompt Example:**

```text
Refactor `ActionMenu` to eliminate div soup and ARIA over-engineering: replace every `<div role="button" onClick>` with a native `<button type="button">` or `<a href>`, remove redundant `tabIndex={0}` attributes, and keep ARIA only for state like `aria-expanded`.
```

**Tags:** `frontend` `accessibility` `anti-pattern`

**Related Terms:** [Accessible Name Computation](./accessibility-engineering.md#accessible-name-computation) · [Disclosure & Accordion Semantics](./accessibility-engineering.md#disclosure-accordion-semantics) · [Automated Accessibility Testing](../testing/boundary-and-contract-testing.md#automated-accessibility-testing) · [False Affordance](../ui-ux/failure-modes-and-anti-patterns.md#false-affordance)

---

## Third-Party Script Main-Thread Hijacking & Frontend SPOF

A production failure mode where synchronous or un-isolated third-party tags (analytics, chat widgets, A/B scripts) block parsing, stall page load during vendor outages, monopolize the main thread, or mutate DOM nodes and break hydration.

**Prompt Example:**

```text
Eliminate the frontend SPOF from our support chat and analytics tags: load them asynchronously after hydration or behind an interactive facade, isolate heavy trackers in a Web Worker where possible, and lock down script origins with CSP and SRI.
```

**Tags:** `frontend` `performance` `failure-mode`

**Related Terms:** [Web Worker Offloading](./performance.md#web-worker-offloading) · [Content Security Policy (CSP) with Nonces](../security/web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Subresource Integrity (SRI)](../security/web-and-api-defense.md#subresource-integrity-sri) · [DOM Clobbering](../security/failure-modes-and-anti-patterns.md#dom-clobbering)

---

## Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case)

Layout and typography defects caused by hardcoded directional properties (`margin-left`, `text-align: right`) and fixed-width controls that mirror incorrectly in RTL scripts or overflow/clip when translated strings expand by 30–50%.

**Prompt Example:**

```text
Harden `PricingCard` against i18n and RTL breakage: replace physical `margin-left`/`padding-right`/`border-left` rules with CSS Logical Properties (`margin-inline-start`, `padding-inline-end`), remove fixed pixel button widths, and verify with pseudo-localization and `dir="rtl"`.
```

**Tags:** `frontend` `i18n` `edge-case`

**Related Terms:** [CSS Cascade Layers](./rendering-and-architecture.md#css-cascade-layers) · [CSS Containment](./rendering-and-architecture.md#css-containment) · [Edge-Case UI Stress Testing](../ui-ux/information-architecture-and-systems.md#edge-case-ui-stress-testing) · [RTL & Bidirectional (BiDi) Layout Breakage](../ui-ux/failure-modes-and-anti-patterns.md#rtl-bidirectional-bidi-layout-breakage) · [Unicode & Locale Edge-Case Testing](../testing/failure-modes-and-anti-patterns.md#unicode-locale-edge-case-testing) · [Dynamic Type & Reflow Scaling](../ui-ux/visual-hierarchy-and-layout.md#dynamic-type-reflow-scaling)
