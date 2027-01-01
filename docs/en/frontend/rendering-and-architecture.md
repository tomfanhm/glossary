---
title: "Rendering & Frontend Architecture"
domain: frontend
topic: rendering-and-architecture
lang: en
tags:
  - frontend
  - rendering-and-architecture
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/frontend/rendering-and-architecture.md) | [日本語](../../ja/frontend/rendering-and-architecture.md)

# Rendering & Frontend Architecture

> **Frontend** — High-leverage browser rendering models, hydration strategies, component composition patterns, and modern CSS/DOM isolation primitives.

## Terms on This Page

- [Hydration](#hydration)
- [Selective Hydration](#selective-hydration)
- [Streaming SSR](#streaming-ssr)
- [Islands Architecture](#islands-architecture)
- [Server Components](#server-components)
- [Reconciliation & Keyed Diffing](#reconciliation-keyed-diffing)
- [Portal Rendering](#portal-rendering)
- [Error Boundary](#error-boundary)
- [Suspense Boundary](#suspense-boundary)
- [Compound Components](#compound-components)
- [Headless Component Pattern](#headless-component-pattern)
- [Shadow DOM Encapsulation](#shadow-dom-encapsulation)
- [Stacking Context Isolation](#stacking-context-isolation)
- [CSS Containment](#css-containment)
- [Container Queries](#container-queries)
- [CSS Cascade Layers](#css-cascade-layers)
- [View Transitions API](#view-transitions-api)
- [Intersection Observer](#intersection-observer)
- [Resize Observer](#resize-observer)
- [Mutation Observer](#mutation-observer)
- [Progressive Hydration](#progressive-hydration)
- [Resumability](#resumability)
- [Incremental Static Regeneration (ISR)](#incremental-static-regeneration-isr)
- [Critical Rendering Path & Render-Blocking Control](#critical-rendering-path-render-blocking-control)
- [Render Props (Inversion of Control)](#render-props-inversion-of-control)
- [Service Worker Caching Strategies](#service-worker-caching-strategies)

---

## Hydration

The client-side process of attaching event listeners and reconciling framework state onto server-rendered HTML without re-creating the DOM nodes or causing markup mismatches.

**Prompt Example:**

```text
Fix the hydration mismatch in `<Timestamp>` by rendering a deterministic ISO date on the server and formatting to the user's local timezone only after mount, without suppressing warnings globally.
```

**Tags:** `frontend` `ssr` `rendering`

**Related Terms:** [Selective Hydration](./rendering-and-architecture.md#selective-hydration) · [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Islands Architecture](./rendering-and-architecture.md#islands-architecture) · [Content Security Policy (CSP) with Nonces](../security/web-and-api-defense.md#content-security-policy-csp-with-nonces)

---

## Selective Hydration

Hydrate independent Suspense-wrapped subtrees non-blockingly and automatically reprioritize whichever subtree the user clicks or interacts with first.

**Prompt Example:**

```text
Wrap the interactive comments drawer and related-articles rail in separate `<Suspense>` boundaries so selective hydration lets users interact with the navbar before heavy widgets finish hydrating.
```

**Tags:** `frontend` `ssr` `concurrency`

**Related Terms:** [Hydration](./rendering-and-architecture.md#hydration) · [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Suspense Boundary](./rendering-and-architecture.md#suspense-boundary)

---

## Streaming SSR

Flush the HTML document shell to the browser immediately over a chunked HTTP response and stream slow data-dependent sections out-of-order as their server promises resolve.

**Prompt Example:**

```text
Convert the product detail route to Streaming SSR: send the header, gallery, and price immediately, and stream the personalized recommendations section inside a `<Suspense>` fallback.
```

**Tags:** `frontend` `ssr` `loading`

**Related Terms:** [Hydration](./rendering-and-architecture.md#hydration) · [Selective Hydration](./rendering-and-architecture.md#selective-hydration) · [Suspense Boundary](./rendering-and-architecture.md#suspense-boundary) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Constant-Memory Streaming I/O](../backend/concurrency-resilience.md#constant-memory-streaming-io)

---

## Islands Architecture

Render the majority of a page as zero-JavaScript static HTML while hydrating only discrete interactive widgets ('islands') on load, idle, or viewport visibility.

**Prompt Example:**

```text
Design the marketing documentation site with islands architecture: keep all prose and layout as static HTML and hydrate only the interactive pricing calculator when it enters the viewport.
```

**Tags:** `frontend` `architecture` `performance`

**Related Terms:** [Hydration](./rendering-and-architecture.md#hydration) · [Code Splitting](./performance.md#code-splitting)

---

## Server Components

Components that execute exclusively on the server—accessing databases or heavy parsers directly—and stream serialized UI trees to the client without shipping their dependencies in the JS bundle.

**Prompt Example:**

```text
Keep the Markdown renderer and syntax highlighter inside a Server Component and push the `'use client'` boundary down to only the copy-to-clipboard button so zero highlighter JS ships to the browser.
```

**Tags:** `frontend` `architecture` `bundling`

**Related Terms:** [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Code Splitting](./performance.md#code-splitting) · [Suspense Boundary](./rendering-and-architecture.md#suspense-boundary) · [Backend for Frontend (BFF)](../backend/api-design.md#backend-for-frontend-bff)

---

## Reconciliation & Keyed Diffing

The virtual DOM diffing algorithm that matches elements across renders using stable `key` props to preserve DOM focus and local component state—or intentionally reset state when a key changes.

**Prompt Example:**

```text
Replace array index keys with stable `item.id` keys in the reorderable checklist so dragging items preserves input focus, and key the edit form by `selectedUserId` to reset draft state cleanly on switch.
```

**Tags:** `frontend` `rendering` `state-management`

**Related Terms:** [Memoization](./performance.md#memoization) · [Virtual Scrolling](./performance.md#virtual-scrolling) · [Structural Snapshot Testing](../testing/boundary-and-contract-testing.md#structural-snapshot-testing)

---

## Portal Rendering

Mount a component's DOM subtree into an external container (such as `document.body`) to escape ancestor `overflow: hidden` clipping or stacking contexts while preserving framework context and event bubbling.

**Prompt Example:**

```text
Render the table row action popover via a Portal into a dedicated `#overlay-root` node so it is never clipped by the scrollable table's `overflow: hidden` container.
```

**Tags:** `frontend` `dom` `layout`

**Related Terms:** [Stacking Context Isolation](./rendering-and-architecture.md#stacking-context-isolation)

---

## Error Boundary

A containment wrapper that catches runtime rendering errors in its child component tree, logs telemetry, and renders a localized fallback UI with a retry action instead of crashing the whole app.

**Prompt Example:**

```text
Isolate each dashboard widget in its own Error Boundary with a compact retry card and structured error reporting so a malformed chart payload never white-screens the entire dashboard.
```

**Tags:** `frontend` `resilience` `architecture`

**Related Terms:** [Suspense Boundary](./rendering-and-architecture.md#suspense-boundary) · [Actionable Error State](../ui-ux/interaction-patterns.md#actionable-error-state) · [Silent Failure](../ui-ux/failure-modes-and-anti-patterns.md#silent-failure) · [Partial Failure & Degraded State UI](../ui-ux/failure-modes-and-anti-patterns.md#partial-failure-degraded-state-ui)

---

## Suspense Boundary

A declarative boundary that coordinates loading fallbacks for async code-split modules or data fetches, preventing fragmented spinner pop-in by revealing coherent UI sections together.

**Prompt Example:**

```text
Group the profile header and bio under one `<Suspense>` boundary with a skeleton fallback, and place the activity feed in a second boundary so the profile appears immediately without waiting for feed queries.
```

**Tags:** `frontend` `async-ui` `rendering`

**Related Terms:** [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Selective Hydration](./rendering-and-architecture.md#selective-hydration) · [Error Boundary](./rendering-and-architecture.md#error-boundary) · [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Loading State Flicker (Flash of Spinner)](../ui-ux/failure-modes-and-anti-patterns.md#loading-state-flicker-flash-of-spinner)

---

## Compound Components

A component composition pattern where a parent container shares implicit state via Context with composable subcomponents (`<Tabs.List>`, `<Tabs.Trigger>`, `<Tabs.Panel>`) instead of prop-drilling giant config objects.

**Prompt Example:**

```text
Refactor the `<Accordion>` API from a `items` config prop into compound components (`<Accordion>`, `<Accordion.Item>`, `<Accordion.Trigger>`, `<Accordion.Content>`) sharing state via Context.
```

**Tags:** `frontend` `component-design` `architecture`

**Related Terms:** [Headless Component Pattern](./rendering-and-architecture.md#headless-component-pattern) · [Fragile Test](../testing/failure-modes-and-anti-patterns.md#fragile-test)

---

## Headless Component Pattern

Decouple complex UI state machines, keyboard navigation, and ARIA attributes into unstyled hooks or primitives so consumers have complete control over markup and visual styling.

**Prompt Example:**

```text
Extract the combobox's filtering, keyboard selection, and ARIA prop getters into a headless `useCombobox` hook so both the search bar and command palette can render completely different markup.
```

**Tags:** `frontend` `component-design` `accessibility`

**Related Terms:** [Compound Components](./rendering-and-architecture.md#compound-components) · [Subcutaneous Test](../testing/test-architecture.md#subcutaneous-test) · [Humble Object Pattern](../testing/test-architecture.md#humble-object-pattern)

---

## Shadow DOM Encapsulation

Attach an isolated shadow tree to a custom element so host page CSS cannot leak in and widget styles cannot collide with the host application.

**Prompt Example:**

```text
Package the embeddable support chat widget as a Web Component using open Shadow DOM encapsulation and adopted stylesheets so host site resets never break its layout.
```

**Tags:** `frontend` `web-components` `isolation`

**Related Terms:** [CSS Cascade Layers](./rendering-and-architecture.md#css-cascade-layers) · [Stacking Context Isolation](./rendering-and-architecture.md#stacking-context-isolation) · [Trusted Types API for DOM XSS Prevention](../security/web-and-api-defense.md#trusted-types-api-for-dom-xss-prevention)

---

## Stacking Context Isolation

Create a clean, predictable z-index boundary using `isolation: isolate` so internal layered elements cannot accidentally bleed above external modals, popovers, or sticky headers.

**Prompt Example:**

```text
Add `isolation: isolate` to the `<Card>` root wrapper so its internal badge (`z-index: 10`) stays scoped inside the card and never overlaps the global sticky navigation bar.
```

**Tags:** `frontend` `css` `layout`

**Related Terms:** [Portal Rendering](./rendering-and-architecture.md#portal-rendering) · [CSS Containment](./rendering-and-architecture.md#css-containment) · [Cascading Popover Trap](../ui-ux/failure-modes-and-anti-patterns.md#cascading-popover-trap) · [Tonal Elevation & Surface Container Roles](../ui-ux/visual-hierarchy-and-layout.md#tonal-elevation-surface-container-roles)

---

## CSS Containment

Use the CSS `contain` property (`layout`, `paint`, `style`, `size`) to guarantee to the browser that changes inside a subtree cannot affect the geometry or styling of the rest of the page.

**Prompt Example:**

```text
Apply `contain: layout paint` to each live stock ticker tile so frequent price text updates only repaint that single tile instead of invalidating the entire grid.
```

**Tags:** `frontend` `css` `browser-engine`

**Related Terms:** [Content Visibility](./performance.md#content-visibility) · [Stacking Context Isolation](./rendering-and-architecture.md#stacking-context-isolation) · [Layout Thrashing](./performance.md#layout-thrashing)

---

## Container Queries

Style a component based on the dimensions of its nearest `container-type: inline-size` ancestor via `@container` rules rather than global viewport media queries, making components truly portable.

**Prompt Example:**

```text
Refactor `<ProductCard>` to use CSS Container Queries (`container-type: inline-size` and `@container (min-width: 360px)`) so it switches between stacked and horizontal layouts whether placed in a sidebar or main grid.
```

**Tags:** `frontend` `css` `responsive-design`

**Related Terms:** [CSS Containment](./rendering-and-architecture.md#css-containment) · [Content Priority Reflow](../ui-ux/visual-hierarchy-and-layout.md#content-priority-reflow) · [Bento Grid](../ui-ux/visual-hierarchy-and-layout.md#bento-grid) · [Window Size Classes (Adaptive Breakpoints)](../ui-ux/information-architecture-and-systems.md#window-size-classes-adaptive-breakpoints) · [Dynamic Type & Reflow Scaling](../ui-ux/visual-hierarchy-and-layout.md#dynamic-type-reflow-scaling) · [Supporting Pane Canonical Layout](../ui-ux/visual-hierarchy-and-layout.md#supporting-pane-canonical-layout)

---

## CSS Cascade Layers

Organize stylesheets into explicit priority tiers with `@layer reset, tokens, base, components, utilities;` so override order is deterministic without resorting to `!important` or selector specificity hacks.

**Prompt Example:**

```text
Structure the global CSS entry point with `@layer reset, third-party, base, components, utilities;` and wrap legacy vendor styles inside `@layer third-party` so design-system utilities always win cleanly.
```

**Tags:** `frontend` `css` `architecture`

**Related Terms:** [Shadow DOM Encapsulation](./rendering-and-architecture.md#shadow-dom-encapsulation) · [Design Tokens](../ui-ux/information-architecture-and-systems.md#design-tokens)

---

## View Transitions API

A native browser API (`document.startViewTransition()`) that captures before/after DOM snapshots and smoothly morphs shared elements across state changes or page navigations.

**Prompt Example:**

```text
Enhance the gallery-to-detail route change with the View Transitions API, assigning a matching `view-transition-name` to the clicked thumbnail and hero image with a graceful fallback when unsupported.
```

**Tags:** `frontend` `animation` `browser-api`

**Related Terms:** [GPU-Composited Animations](./performance.md#gpu-composited-animations) · [Micro-interaction](../ui-ux/interaction-patterns.md#micro-interaction) · [Spatial Continuity](../ui-ux/interaction-patterns.md#spatial-continuity) · [Container Transform Transition](../ui-ux/interaction-patterns.md#container-transform-transition) · [Shared Axis Transition](../ui-ux/interaction-patterns.md#shared-axis-transition) · [Predictive Back Navigation](../ui-ux/interaction-patterns.md#predictive-back-navigation)

---

## Intersection Observer

An asynchronous browser API that notifies your code when an element enters or exits the viewport (or an ancestor scroll container) without main-thread scroll event polling.

**Prompt Example:**

```text
Use an `IntersectionObserver` with `rootMargin: '200px 0px'` on a bottom sentinel element to trigger the next cursor page fetch before the user reaches the end of the feed, and disconnect it on unmount.
```

**Tags:** `frontend` `browser-api` `performance`

**Related Terms:** [Virtual Scrolling](./performance.md#virtual-scrolling) · [Speculative Prefetching](./performance.md#speculative-prefetching) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup)

---

## Resize Observer

A browser API that reports content-box or border-box dimension changes on individual DOM elements—even when triggered by sidebar toggles or dynamic content rather than window resizes.

**Prompt Example:**

```text
Attach a `ResizeObserver` to the canvas wrapper so the chart resizes accurately when the collapsible sidebar toggles, reading `entry.contentRect` instead of calling `getBoundingClientRect()`.
```

**Tags:** `frontend` `browser-api` `layout`

**Related Terms:** [Layout Thrashing](./performance.md#layout-thrashing) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Window Size Classes (Adaptive Breakpoints)](../ui-ux/information-architecture-and-systems.md#window-size-classes-adaptive-breakpoints)

---

## Mutation Observer

A microtask-batched browser API for watching attribute, child-list, or text changes in a DOM subtree—useful when integrating with third-party scripts or rich-text editors you do not directly control.

**Prompt Example:**

```text
Use a scoped `MutationObserver` watching `attributes: true` with `attributeFilter: ['data-theme']` on `document.documentElement` to sync the embedded canvas chart's palette with host theme switches.
```

**Tags:** `frontend` `browser-api` `dom`

**Related Terms:** [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Shadow DOM Encapsulation](./rendering-and-architecture.md#shadow-dom-encapsulation)

---

## Progressive Hydration

Hydrate server-rendered HTML incrementally rather than all at once—activating critical above-the-fold controls first while deferring lower-priority subtrees until they become visible, idle, or interacted with.

**Prompt Example:**

```text
Apply progressive hydration to the product page so the header and add-to-cart controls hydrate immediately while the below-the-fold reviews and Q&A sections defer hydration until they enter the viewport.
```

**Tags:** `frontend` `ssr` `hydration`

**Related Terms:** [Hydration](./rendering-and-architecture.md#hydration) · [Selective Hydration](./rendering-and-architecture.md#selective-hydration) · [Islands Architecture](./rendering-and-architecture.md#islands-architecture) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [Code Splitting](./performance.md#code-splitting) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance) · [Doherty Threshold](../ui-ux/ux-psychology.md#doherty-threshold)

---

## Resumability

A zero-hydration rendering model that serializes application state, component boundaries, and lazy event-handler references directly into server HTML so the client resumes execution on first user interaction without re-running component trees on load.

**Prompt Example:**

```text
Design the storefront shell with resumability principles: serialize initial cart state and listener URLs into HTML attributes so zero component JavaScript downloads or executes until the user clicks an interactive control.
```

**Tags:** `frontend` `ssr` `architecture`

**Related Terms:** [Hydration](./rendering-and-architecture.md#hydration) · [Islands Architecture](./rendering-and-architecture.md#islands-architecture) · [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance)

---

## Incremental Static Regeneration (ISR)

Serve pre-rendered static pages directly from the edge cache while regenerating individual stale pages in the background on a time window or via on-demand webhook revalidation, avoiding full-site rebuilds.

**Prompt Example:**

```text
Configure the catalog product routes with Incremental Static Regeneration: cache static HTML with a 300-second revalidation window and expose a signed webhook endpoint for on-demand cache tag invalidation when inventory changes.
```

**Tags:** `frontend` `ssr` `caching`

**Related Terms:** [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Stale-While-Revalidate (SWR)](./state-and-data-fetching.md#stale-while-revalidate-swr) · [Query Cache Invalidation](./state-and-data-fetching.md#query-cache-invalidation) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment)

---

## Critical Rendering Path & Render-Blocking Control

Minimize the steps from HTML/CSS/JS bytes to first painted pixels by inlining above-the-fold critical CSS, qualifying non-critical stylesheets with `media` attributes, deferring parser-blocking scripts, and using `blocking="render"` only when strictly required.

**Prompt Example:**

```text
Optimize the document `<head>` for the Critical Rendering Path: inline critical above-the-fold CSS, load print/modal styles asynchronously, mark all app scripts `defer` or `type="module"`, and remove render-blocking third-party stylesheets.
```

**Tags:** `frontend` `rendering` `browser-engine`

**Related Terms:** [Resource Hints](./performance.md#resource-hints) · [Cumulative Layout Shift (CLS) Prevention](./performance.md#cumulative-layout-shift-cls-prevention) · [Font Loading Strategy](./performance.md#font-loading-strategy) · [Streaming SSR](./rendering-and-architecture.md#streaming-ssr) · [Above the Fold](../ui-ux/visual-hierarchy-and-layout.md#above-the-fold) · [Perceived Performance](../ui-ux/ux-psychology.md#perceived-performance)

---

## Render Props (Inversion of Control)

Pass a function prop (or function-as-children) to a stateful container component so callers inject custom markup while reusing encapsulated state, keyboard bindings, or measurement logic without HOC prop collisions.

**Prompt Example:**

```text
Expose a render-prop API on `<ComboboxField>` that supplies `{ inputProps, listProps, highlightedIndex, isOpen }` to its child function so design-system consumers can customize option rows without re-implementing ARIA state.
```

**Tags:** `frontend` `component-design` `architecture`

**Related Terms:** [Compound Components](./rendering-and-architecture.md#compound-components) · [Headless Component Pattern](./rendering-and-architecture.md#headless-component-pattern)

---

## Service Worker Caching Strategies

Match each request type to an explicit Cache Storage policy inside a Service Worker—Cache-First for content-hashed static bundles, Network-First with timeout fallback for HTML/APIs, and Stale-While-Revalidate for frequently updated media.

**Prompt Example:**

```text
Configure Service Worker routing strategies: use Cache-First with versioned cache cleanup for hashed `/assets/*` bundles, Network-First with a 3-second fallback for navigation documents, and Stale-While-Revalidate for user avatars.
```

**Tags:** `frontend` `caching` `network`

**Related Terms:** [Stale-While-Revalidate (SWR)](./state-and-data-fetching.md#stale-while-revalidate-swr) · [Offline Mutation Queue](./state-and-data-fetching.md#offline-mutation-queue) · [IndexedDB Local Persistence](./state-and-data-fetching.md#indexeddb-local-persistence) · [ETag & Conditional Requests](../backend/api-design.md#etag-conditional-requests) · [Fetch Metadata Resource Isolation (`Sec-Fetch-*`)](../security/web-and-api-defense.md#fetch-metadata-resource-isolation-sec-fetch-) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment)
