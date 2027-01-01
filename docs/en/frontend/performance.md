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
- [Main-Thread Yielding (`scheduler.yield()`)](#main-thread-yielding-scheduleryield)
- [Long Animation Frames (LoAF) API](#long-animation-frames-loaf-api)
- [103 Early Hints](#103-early-hints)
- [Preload Scanner Discoverability](#preload-scanner-discoverability)
- [LCP Sub-Parts Breakdown](#lcp-sub-parts-breakdown)
- [Third-Party Facade Pattern](#third-party-facade-pattern)
- [Import on Interaction](#import-on-interaction)
- [Import on Visibility](#import-on-visibility)

---

## Optimistic UI

Update the interface immediately when the user takes an action, assuming the server request will succeed, and roll back cleanly if it fails.

```mermaid
sequenceDiagram
  participant User
  participant UI
  participant Server
  User->>UI: Click "Like"
  UI-->>User: Immediately show Liked (Optimistic)
  UI->>Server: POST /like
  alt Success
    Server-->>UI: 200 OK (Confirm state)
  else Failure
    Server-->>UI: 500 Error
    UI-->>User: Rollback UI + Show Error Toast
  end
```

**Prompt Example:**

```text
Implement optimistic UI for the comment like button: increment the count and fill the heart immediately on click, then revert and show a toast error if the API request fails.
```

**Tags:** `frontend` `state-management` `perceived-performance`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Micro-interaction](../ui-ux/interaction-patterns.md#micro-interaction) · [Idempotency](../backend/api-design.md#idempotency) · [Undoable Action](../ui-ux/interaction-patterns.md#undoable-action) · [Optimistic Locking](../backend/database-modeling.md#optimistic-locking) · [Client-Side Prediction](../game-dev/networking.md#client-side-prediction) · [Hybrid State Synchronization (Input + Authoritative Correction)](../game-dev/networking.md#hybrid-state-synchronization-input-authoritative-correction)

---

## Debounce

Delay invoking a function until a burst of rapid events—such as typing or window resizing—pauses for a specified wait time.

```mermaid
flowchart LR
  E1["Keystroke 1"] --> T1["Reset 300ms Timer"]
  E2["Keystroke 2 (100ms later)"] --> T2["Reset 300ms Timer"]
  E3["User Stops Typing"] --> Wait["300ms Quiet Period"]
  Wait --> Fire["Execute Search Once"]
```

**Prompt Example:**

```text
Debounce the search input handler by 300ms so the autocomplete API is only called after the user stops typing, and cancel any in-flight request on unmount.
```

**Tags:** `frontend` `events` `network`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [Throttle](./performance.md#throttle) · [Virtual Scrolling](./performance.md#virtual-scrolling) · [Autosave with Status Indicator](../ui-ux/interaction-patterns.md#autosave-with-status-indicator)

---

## Virtual Scrolling

Render only the items currently visible inside the scroll viewport (plus a small overscan buffer) instead of mounting thousands of DOM nodes at once.

![Virtual Scrolling](../../../assets/diagrams/virtual-scrolling.svg)

**Prompt Example:**

```text
Refactor the 10,000-row audit log table to use virtual scrolling with fixed 44px row heights and a 10-row overscan buffer so scrolling stays at 60fps.
```

**Tags:** `frontend` `rendering` `lists`

**Related Terms:** [Cursor Pagination](../backend/api-design.md#cursor-pagination) · [Memoization](./performance.md#memoization) · [Content Visibility](./performance.md#content-visibility) · [Interest Management & Relevancy](../game-dev/networking.md#interest-management-relevancy)

---

## Code Splitting

Split a JavaScript bundle into smaller chunks loaded on demand per route or heavy component so the initial page load stays fast.

```mermaid
flowchart LR
  Entry["Initial Bundle (Core UI)"] --> RouteA["Lazy Chunk: /dashboard"]
  Entry --> RouteB["Lazy Chunk: /settings"]
  Entry --> Modal["Lazy Chunk: Chart Library"]
```

**Prompt Example:**

```text
Apply route-level code splitting to the admin analytics dashboard and lazy-load the charting library only when the user navigates to `/analytics`.
```

**Tags:** `frontend` `bundling` `loading`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Memoization](./performance.md#memoization) · [Tree Shaking](./performance.md#tree-shaking) · [Asynchronous Asset Streaming](../game-dev/rendering.md#asynchronous-asset-streaming) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers)

---

## Memoization

Cache the result of an expensive computation or component render and reuse it when inputs have not changed.

```mermaid
flowchart LR
  Call["fn(args)"] --> Check{"Args in Cache?"}
  Check -->|Hit| Return["Return Cached Result"]
  Check -->|Miss| Compute["Compute -> Save -> Return"]
```

**Prompt Example:**

```text
Memoize the filtered and sorted dataset selector so toggling unrelated UI state does not recompute the 5,000-item list on every render.
```

**Tags:** `frontend` `rendering` `caching`

**Related Terms:** [Virtual Scrolling](./performance.md#virtual-scrolling) · [Code Splitting](./performance.md#code-splitting) · [Dirty Flag Pattern](../game-dev/rendering.md#dirty-flag-pattern)

---

## Throttle

Limit a function so it executes at most once within every fixed time interval during continuous high-frequency events like scrolling or pointer movement.

```mermaid
flowchart LR
  E1["Scroll Event 0ms"] --> Fire1["Run Immediately"]
  E2["Events 10ms–90ms"] --> Drop["Ignore During Cooldown"]
  E3["Event 100ms"] --> Fire2["Run Again"]
```

**Prompt Example:**

```text
Throttle the scroll progress listener to run at most once every 100ms with trailing execution enabled so the final scroll position is always reflected accurately.
```

**Tags:** `frontend` `events` `performance`

**Related Terms:** [Debounce](./performance.md#debounce) · [requestAnimationFrame Scheduling](./performance.md#requestanimationframe-scheduling)

---

## Layout Thrashing

A performance bottleneck caused by interleaving DOM style writes with layout-reading properties (like `offsetHeight` or `getBoundingClientRect`), forcing repeated synchronous reflows.

```mermaid
flowchart LR
  Loop["For each DOM item"] --> Write["Write Style (Invalidates Layout)"]
  Write --> Read["Read offsetHeight (Forces Reflow)"]
  Read --> Loop
```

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

**Related Terms:** [Resource Hints](./performance.md#resource-hints) · [Code Splitting](./performance.md#code-splitting) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Asynchronous Asset Streaming](../game-dev/rendering.md#asynchronous-asset-streaming) · [Cross-Site Leaks (XS-Leaks)](../security/failure-modes-and-anti-patterns.md#cross-site-leaks-xs-leaks)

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

```mermaid
sequenceDiagram
  participant Main as Main Thread (UI 60fps)
  participant Worker as Web Worker
  Main->>Worker: postMessage(heavyData)
  Note over Main: UI stays smooth & responsive
  Worker->>Worker: Compute / Parse
  Worker-->>Main: postMessage(result)
```

**Prompt Example:**

```text
Offload the 20MB CSV import parser to a dedicated Web Worker and pass the `ArrayBuffer` as a Transferable Object so the upload modal stays responsive while parsing.
```

**Tags:** `frontend` `concurrency` `browser-engine`

**Related Terms:** [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Idle-Time Scheduling](./performance.md#idle-time-scheduling) · [Event Loop Starvation & Blocking Async Threads](../backend/concurrency-resilience.md#event-loop-starvation-blocking-async-threads) · [Cross-Origin Isolation (`COOP`, `COEP`, `CORP`)](../security/web-and-api-defense.md#cross-origin-isolation-coop-coep-corp)

---

## requestAnimationFrame Scheduling

Synchronize JavaScript-driven visual mutations with the browser's display refresh cycle (vsync) so frames are neither skipped nor computed redundantly.

**Prompt Example:**

```text
Wrap the drag-and-drop position updates in a `requestAnimationFrame` scheduler that coalesces multiple pointermove events per frame and cancels pending frames on pointerup.
```

**Tags:** `frontend` `rendering` `animation`

**Related Terms:** [Layout Thrashing](./performance.md#layout-thrashing) · [GPU-Composited Animations](./performance.md#gpu-composited-animations) · [Throttle](./performance.md#throttle) · [Fixed Timestep Accumulator](../game-dev/physics.md#fixed-timestep-accumulator) · [Render State Interpolation (Alpha Blending)](../game-dev/physics.md#render-state-interpolation-alpha-blending)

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

---

## Main-Thread Yielding (`scheduler.yield()`)

Break long JavaScript tasks into smaller chunks with `await scheduler.yield()` (falling back to `setTimeout(0)`) so the browser can process urgent user input and paint frames while keeping the remaining work at prioritized continuation order.

```mermaid
flowchart LR
  T1["Chunk 1 (15ms)"] --> Yield["await scheduler.yield()"]
  Yield --> Paint["Browser Handles Input & Paint"]
  Paint --> T2["Chunk 2 (15ms)"]
```

**Prompt Example:**

```text
Refactor the 120ms table filter pipeline into chunked steps that `await yieldToMain()` (using `scheduler.yield()` with a `setTimeout` fallback) between heavy stages so the active filter chip paints immediately without blocking INP.
```

**Tags:** `frontend` `scheduling` `core-web-vitals`

**Related Terms:** [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Idle-Time Scheduling](./performance.md#idle-time-scheduling) · [Web Worker Offloading](./performance.md#web-worker-offloading) · [Long Animation Frames (LoAF) API](./performance.md#long-animation-frames-loaf-api) · [Doherty Threshold](../ui-ux/ux-psychology.md#doherty-threshold)

---

## Long Animation Frames (LoAF) API

A modern `PerformanceObserver` entry type (`long-animation-frame`) replacing Long Tasks that attributes frames exceeding 50ms across script execution, style/layout recalculation, and exact source URLs for real-user INP diagnostics.

**Prompt Example:**

```text
Add a `PerformanceObserver` subscribing to `long-animation-frame` entries and correlate each entry's `scripts` attribution (source URL, invoker, execution duration) with slow INP events in our RUM telemetry.
```

**Tags:** `frontend` `observability` `core-web-vitals`

**Related Terms:** [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Main-Thread Yielding (`scheduler.yield()`)](./performance.md#main-thread-yielding-scheduleryield) · [Frame Budget & Flamegraph Profiling](../game-dev/rendering.md#frame-budget-flamegraph-profiling) · [Third-Party Script Main-Thread Hijacking & Frontend SPOF](./failure-modes-and-anti-patterns.md#third-party-script-main-thread-hijacking-frontend-spof)

---

## 103 Early Hints

An interim HTTP `103` response sent while the origin server is still generating dynamic HTML, carrying `Link: rel=preload` or `rel=preconnect` headers so the browser starts fetching critical CSS, fonts, or LCP images during server think time.

**Prompt Example:**

```text
Configure our edge proxy to emit an HTTP `103 Early Hints` response with `Link` headers preconnecting to the image CDN and preloading the critical stylesheet while the SSR origin queries the database.
```

**Tags:** `frontend` `network` `loading`

**Related Terms:** [Resource Hints](./performance.md#resource-hints) · [Critical Rendering Path & Render-Blocking Control](./rendering-and-architecture.md#critical-rendering-path-render-blocking-control) · [LCP Sub-Parts Breakdown](./performance.md#lcp-sub-parts-breakdown) · [Cross-Origin Isolation (`COOP`, `COEP`, `CORP`)](../security/web-and-api-defense.md#cross-origin-isolation-coop-coep-corp) · [ETag & Conditional Requests](../backend/api-design.md#etag-conditional-requests)

---

## Preload Scanner Discoverability

Keep critical LCP images, stylesheets, and module scripts statically discoverable in the initial HTML markup instead of hiding them inside CSS `background-image` or client-side JavaScript so the browser's speculative preload scanner starts fetching them immediately.

**Prompt Example:**

```text
Audit the hero banner for preload scanner discoverability: convert the CSS `background-image` hero into a standard `<img>` element in the initial SSR HTML with `fetchpriority="high"` so the browser discovers it without waiting for CSSOM.
```

**Tags:** `frontend` `browser-engine` `loading`

**Related Terms:** [Resource Hints](./performance.md#resource-hints) · [Responsive & Priority Image Loading](./performance.md#responsive-priority-image-loading) · [Critical Rendering Path & Render-Blocking Control](./rendering-and-architecture.md#critical-rendering-path-render-blocking-control) · [LCP Sub-Parts Breakdown](./performance.md#lcp-sub-parts-breakdown)

---

## LCP Sub-Parts Breakdown

Decompose Largest Contentful Paint into four measurable phases—Time to First Byte (TTFB), Resource Load Delay, Resource Load Duration, and Element Render Delay—so performance fixes target the dominant bottleneck rather than blindly compressing images.

**Prompt Example:**

```text
Instrument our web-vitals collector to report all four LCP sub-parts (TTFB, resource load delay, resource load duration, element render delay) and optimize the hero template to eliminate the 600ms resource load delay.
```

**Tags:** `frontend` `core-web-vitals` `observability`

**Related Terms:** [Preload Scanner Discoverability](./performance.md#preload-scanner-discoverability) · [103 Early Hints](./performance.md#103-early-hints) · [Responsive & Priority Image Loading](./performance.md#responsive-priority-image-loading) · [Critical Rendering Path & Render-Blocking Control](./rendering-and-architecture.md#critical-rendering-path-render-blocking-control) · [Above the Fold](../ui-ux/visual-hierarchy-and-layout.md#above-the-fold) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance)

---

## Third-Party Facade Pattern

Render a lightweight, accessible static placeholder (such as a poster image with a native play button) in place of heavy third-party embeds like YouTube players, maps, or chat widgets, hydrating the real vendor SDK only when the user interacts.

**Prompt Example:**

```text
Replace the eager YouTube `<iframe>` embed with a third-party facade component that renders a static thumbnail and accessible `<button>` play overlay, injecting the real player iframe only on click or hover-warmed preconnect.
```

**Tags:** `frontend` `loading` `performance`

**Related Terms:** [Third-Party Script Main-Thread Hijacking & Frontend SPOF](./failure-modes-and-anti-patterns.md#third-party-script-main-thread-hijacking-frontend-spof) · [Import on Interaction](./performance.md#import-on-interaction) · [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen)

---

## Import on Interaction

Defer downloading heavy non-critical first-party feature bundles—such as rich-text editors, emoji pickers, or PDF exporters—via dynamic `import()` until an explicit user intent event (click, focus, or hover) triggers them.

**Prompt Example:**

```text
Apply import on interaction to the comment composer's emoji picker: keep its bundle out of the initial chunk, prefetch on pointer hover/focus, and dynamically `import()` it when the user clicks the emoji trigger button.
```

**Tags:** `frontend` `bundling` `loading`

**Related Terms:** [Code Splitting](./performance.md#code-splitting) · [Third-Party Facade Pattern](./performance.md#third-party-facade-pattern) · [Import on Visibility](./performance.md#import-on-visibility) · [Interaction to Next Paint (INP) Optimization](./performance.md#interaction-to-next-paint-inp-optimization) · [Progressive Disclosure](../ui-ux/interaction-patterns.md#progressive-disclosure)

---

## Import on Visibility

Combine `IntersectionObserver` with dynamic `import()` to defer fetching, parsing, and mounting below-the-fold interactive components until their placeholder container approaches the viewport with a configurable `rootMargin`.

**Prompt Example:**

```text
Wrap the below-the-fold interactive pricing chart in an import-on-visibility boundary using `IntersectionObserver` (`rootMargin: '200px'`) with a fixed-height skeleton fallback so zero chart JS loads until the user scrolls near it.
```

**Tags:** `frontend` `bundling` `loading`

**Related Terms:** [Code Splitting](./performance.md#code-splitting) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [Import on Interaction](./performance.md#import-on-interaction) · [Progressive Hydration](./rendering-and-architecture.md#progressive-hydration) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance)
