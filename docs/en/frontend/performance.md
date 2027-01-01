---
title: "Frontend Performance"
domain: frontend
topic: performance
lang: en
tags:
  - frontend
  - performance
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/frontend/performance.md) | [日本語](../../ja/frontend/performance.md)

# Frontend Performance

> **Frontend** — Practical browser and UI engineering techniques to keep web applications fast, responsive, and jank-free.

## Terms on This Page

- [Optimistic UI](#optimistic-ui)
- [Debounce](#debounce)
- [Virtual Scrolling](#virtual-scrolling)
- [Code Splitting](#code-splitting)
- [Memoization](#memoization)
- [Throttle](#throttle)
- [Layout Thrashing](#layout-thrashing)
- [Content Visibility](#content-visibility)
- [Speculative Prefetching](#speculative-prefetching)
- [Tree Shaking](#tree-shaking)
- [Web Worker Offloading](#web-worker-offloading)
- [requestAnimationFrame Scheduling](#requestanimationframe-scheduling)
- [Idle-Time Scheduling](#idle-time-scheduling)
- [Resource Hints](#resource-hints)
- [Cumulative Layout Shift (CLS) Prevention](#cumulative-layout-shift-cls-prevention)
- [Interaction to Next Paint (INP) Optimization](#interaction-to-next-paint-inp-optimization)
- [Responsive & Priority Image Loading](#responsive-priority-image-loading)
- [Font Loading Strategy](#font-loading-strategy)
- [GPU-Composited Animations](#gpu-composited-animations)
- [Subscription & Listener Cleanup](#subscription-listener-cleanup)

---

## Optimistic UI

Update the interface immediately when the user takes an action, assuming the server request will succeed, and roll back cleanly if it fails.

**Prompt Example:**

```text
Implement optimistic UI for the comment like button: increment the count and fill the heart immediately on click, then revert and show a toast error if the API request fails.
```

**Tags:** `frontend` `state-management` `perceived-performance`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Micro-interaction](../ui-ux/interaction-patterns.md#micro-interaction) · [Idempotency](../backend/api-design.md#idempotency) · [Undoable Action](../ui-ux/interaction-patterns.md#undoable-action) · [Optimistic Locking](../backend/database-modeling.md#optimistic-locking) · [Client-Side Prediction](../game-dev/networking.md#client-side-prediction)

---

## Debounce

Delay invoking a function until a burst of rapid events—such as typing or window resizing—pauses for a specified wait time.

**Prompt Example:**

```text
Debounce the search input handler by 300ms so the autocomplete API is only called after the user stops typing, and cancel any in-flight request on unmount.
```

**Tags:** `frontend` `events` `network`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [Throttle](./performance.md#throttle) · [Virtual Scrolling](./performance.md#virtual-scrolling) · [Autosave with Status Indicator](../ui-ux/interaction-patterns.md#autosave-with-status-indicator)

---

## Virtual Scrolling

Render only the items currently visible inside the scroll viewport (plus a small overscan buffer) instead of mounting thousands of DOM nodes at once.

**Prompt Example:**

```text
Refactor the 10,000-row audit log table to use virtual scrolling with fixed 44px row heights and a 10-row overscan buffer so scrolling stays at 60fps.
```

**Tags:** `frontend` `rendering` `lists`

**Related Terms:** [Cursor Pagination](../backend/api-design.md#cursor-pagination) · [Memoization](./performance.md#memoization) · [Content Visibility](./performance.md#content-visibility) · [Interest Management & Relevancy](../game-dev/networking.md#interest-management-relevancy)

---

## Code Splitting

Split a JavaScript bundle into smaller chunks loaded on demand per route or heavy component so the initial page load stays fast.

**Prompt Example:**

```text
Apply route-level code splitting to the admin analytics dashboard and lazy-load the charting library only when the user navigates to `/analytics`.
```

**Tags:** `frontend` `bundling` `loading`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Memoization](./performance.md#memoization) · [Tree Shaking](./performance.md#tree-shaking) · [Asynchronous Asset Streaming](../game-dev/rendering.md#asynchronous-asset-streaming) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers)

---

## Memoization

Cache the result of an expensive computation or component render and reuse it when inputs have not changed.

**Prompt Example:**

```text
Memoize the filtered and sorted dataset selector so toggling unrelated UI state does not recompute the 5,000-item list on every render.
```

**Tags:** `frontend` `rendering` `caching`

**Related Terms:** [Virtual Scrolling](./performance.md#virtual-scrolling) · [Code Splitting](./performance.md#code-splitting) · [Dirty Flag Pattern](../game-dev/rendering.md#dirty-flag-pattern)

---

## Throttle

Limit a function so it executes at most once within every fixed time interval during continuous high-frequency events like scrolling or pointer movement.

**Prompt Example:**

```text
Throttle the scroll progress listener to run at most once every 100ms with trailing execution enabled so the final scroll position is always reflected accurately.
```

**Tags:** `frontend` `events` `performance`

**Related Terms:** [Debounce](./performance.md#debounce) · [requestAnimationFrame Scheduling](./performance.md#requestanimationframe-scheduling)

---

## Layout Thrashing

A performance bottleneck caused by interleaving DOM style writes with layout-reading properties (like `offsetHeight` or `getBoundingClientRect`), forcing repeated synchronous reflows.

**Prompt Example:**

```text
Eliminate layout thrashing in the masonry grid positioning loop by batching all `getBoundingClientRect()` reads before applying any `style.transform` writes.
```

**Tags:** `frontend` `rendering` `browser-engine`

**Related Terms:** [requestAnimationFrame Scheduling](./performance.md#requestanimationframe-scheduling) · [GPU-Composited Animations](./performance.md#gpu-composited-animations)

---

## Content Visibility

A CSS property (`content-visibility: auto`) paired with `contain-intrinsic-size` that lets the browser skip layout and paint work for offscreen sections until they approach the viewport.

**Prompt Example:**

```text
Apply `content-visibility: auto` and an estimated `contain-intrinsic-size: 0 420px` to each long-form article card so offscreen sections do not block initial rendering.
```

**Tags:** `frontend` `rendering` `css`

**Related Terms:** [Virtual Scrolling](./performance.md#virtual-scrolling) · [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention)

---

## Speculative Prefetching

Anticipate a user's next navigation—on link hover, focus, or via the Speculation Rules API—and preload its route data or document before the click completes.

**Prompt Example:**

```text
Add speculative prefetching to navigation links using a 65ms hover/focus intent threshold and respect `navigator.connection.saveData` so we skip prefetching on constrained networks.
```

**Tags:** `frontend` `network` `loading`

**Related Terms:** [Resource Hints](./performance.md#resource-hints) · [Code Splitting](./performance.md#code-splitting) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Asynchronous Asset Streaming](../game-dev/rendering.md#asynchronous-asset-streaming)

---

## Tree Shaking

Static dead-code elimination performed by bundlers on ES modules to strip unused exports from production JavaScript bundles.

**Prompt Example:**

```text
Refactor the icon barrel file and mark pure utility packages with `"sideEffects": false` so our bundler's tree shaking removes unused icons from the production build.
```

**Tags:** `frontend` `bundling` `optimization`

**Related Terms:** [Code Splitting](./performance.md#code-splitting)

---

## Web Worker Offloading

Move CPU-intensive tasks—such as CSV parsing, image compression, or fuzzy search indexing—into a background Web Worker using Transferable Objects to keep the main UI thread responsive.

**Prompt Example:**

```text
Offload the 20MB CSV import parser to a dedicated Web Worker and pass the `ArrayBuffer` as a Transferable Object so the upload modal stays responsive while parsing.
```

**Tags:** `frontend` `concurrency` `browser-engine`

**Related Terms:** [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Idle-Time Scheduling](./performance.md#idle-time-scheduling) · [Event Loop Starvation & Blocking Async Threads](../backend/concurrency-resilience.md#event-loop-starvation-blocking-async-threads)

---

## requestAnimationFrame Scheduling

Synchronize JavaScript-driven visual mutations with the browser's display refresh cycle (vsync) so frames are neither skipped nor computed redundantly.

**Prompt Example:**

```text
Wrap the drag-and-drop position updates in a `requestAnimationFrame` scheduler that coalesces multiple pointermove events per frame and cancels pending frames on pointerup.
```

**Tags:** `frontend` `rendering` `animation`

**Related Terms:** [Layout Thrashing](./performance.md#layout-thrashing) · [GPU-Composited Animations](./performance.md#gpu-composited-animations) · [Throttle](./performance.md#throttle) · [Fixed Timestep Accumulator](../game-dev/physics.md#fixed-timestep-accumulator)

---

## Idle-Time Scheduling

Defer non-critical background work—such as telemetry flushing or warm-up caching—to browser idle periods using `requestIdleCallback` or `scheduler.yield()` so user interactions stay prioritized.

**Prompt Example:**

```text
Move analytics batch serialization into an idle-time scheduler using `requestIdleCallback` with a 2000ms timeout fallback so it never competes with page interactions.
```

**Tags:** `frontend` `scheduling` `performance`

**Related Terms:** [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Web Worker Offloading](./performance.md#web-worker-offloading)

---

## Resource Hints

Declarative HTML `<link>` directives (`preconnect`, `dns-prefetch`, `preload`, `prefetch`) and `fetchpriority` attributes that guide the browser's network scheduler for critical assets.

**Prompt Example:**

```text
Add `preconnect` for our CDN origin and `preload` with `fetchpriority="high"` for the above-the-fold hero image and primary WOFF2 font to cut LCP latency.
```

**Tags:** `frontend` `network` `loading`

**Related Terms:** [Speculative Prefetching](./performance.md#speculative-prefetching) · [Responsive & Priority Image Loading](./performance.md#responsive-priority-image-loading) · [Font Loading Strategy](./performance.md#font-loading-strategy) · [Subresource Integrity (SRI)](../security/web-and-api-defense.md#subresource-integrity-sri)

---

## Cumulative Layout Shift (CLS) Prevention

Reserve explicit geometry for async media, embeds, ads, and web fonts so visible content never jumps unexpectedly while the page loads.

**Prompt Example:**

```text
Audit the product listing page for CLS: add explicit `width`/`height` or CSS `aspect-ratio` boxes to all images and reserve fixed height for the promo banner slot.
```

**Tags:** `frontend` `core-web-vitals` `layout`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Font Loading Strategy](./performance.md#font-loading-strategy) · [Content Visibility](./performance.md#content-visibility) · [Visual Regression Testing](../testing/boundary-and-contract-testing.md#visual-regression-testing)

---

## Interaction to Next Paint (INP) Optimization

Keep the latency from user input (click, tap, keypress) to the next visual frame under 200ms by breaking up long main-thread tasks, yielding before heavy work, and minimizing DOM size.

**Prompt Example:**

```text
Optimize INP on the filter sidebar: update the checkbox visual state immediately, yield to the main thread before recalculating the facet counts, and avoid synchronous re-renders of hidden panels.
```

**Tags:** `frontend` `core-web-vitals` `responsiveness`

**Related Terms:** [Web Worker Offloading](./performance.md#web-worker-offloading) · [Idle-Time Scheduling](./performance.md#idle-time-scheduling) · [Memoization](./performance.md#memoization) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Frame Budget & Flamegraph Profiling](../game-dev/rendering.md#frame-budget-flamegraph-profiling)

---

## Responsive & Priority Image Loading

Combine `srcset`/`sizes`, modern formats (AVIF/WebP), `fetchpriority="high"` for LCP hero images, and `loading="lazy"` + `decoding="async"` for below-the-fold images.

**Prompt Example:**

```text
Update the `<HeroImage>` and `<CardThumbnail>` components: set `fetchpriority="high"` and eager loading on the hero with responsive `srcset`/`sizes`, and `loading="lazy" decoding="async"` on below-the-fold thumbnails.
```

**Tags:** `frontend` `media` `loading`

**Related Terms:** [Resource Hints](./performance.md#resource-hints) · [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention)

---

## Font Loading Strategy

Prevent invisible text (FOIT) and minimize font-swap layout shifts using `font-display: swap` or `optional`, unicode-range subsetting, and metric-matched fallback fonts (`size-adjust`, `ascent-override`).

**Prompt Example:**

```text
Configure `@font-face` with `font-display: swap`, Latin/CJK unicode-range subsetting, and a metric-adjusted system fallback using `size-adjust` so web font swaps cause zero layout shift.
```

**Tags:** `frontend` `typography` `core-web-vitals`

**Related Terms:** [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention) · [Resource Hints](./performance.md#resource-hints)

---

## GPU-Composited Animations

Animate only compositor-friendly properties (`transform`, `opacity`, `clip-path`) instead of layout-triggering properties (`top`, `left`, `width`, `height`), and apply `will-change` sparingly.

**Prompt Example:**

```text
Refactor the slide-over drawer animation from animating `right` and `width` to GPU-composited `transform: translate3d()` and `opacity`, removing permanent `will-change` declarations.
```

**Tags:** `frontend` `animation` `rendering`

**Related Terms:** [Layout Thrashing](./performance.md#layout-thrashing) · [requestAnimationFrame Scheduling](./performance.md#requestanimationframe-scheduling) · [Micro-interaction](../ui-ux/interaction-patterns.md#micro-interaction) · [Motion Choreography](../ui-ux/information-architecture-and-systems.md#motion-choreography) · [Frame Budget & Flamegraph Profiling](../game-dev/rendering.md#frame-budget-flamegraph-profiling)

---

## Subscription & Listener Cleanup

Explicitly tear down event listeners, timers, observers, and external subscriptions on component unmount—using `AbortController` signals or cleanup hooks—to prevent detached DOM trees and memory leaks in SPAs.

**Prompt Example:**

```text
Pass a shared `AbortController.signal` to all `window` and `document` event listeners inside the chart hook and call `controller.abort()` in the cleanup effect to guarantee zero memory leaks.
```

**Tags:** `frontend` `memory` `lifecycle`

**Related Terms:** [Debounce](./performance.md#debounce) · [Memory & Resource Leak Testing](../testing/reliability-and-test-quality.md#memory-resource-leak-testing) · [Object Pooling](../game-dev/mechanics.md#object-pooling)
