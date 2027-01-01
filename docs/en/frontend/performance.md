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

---

## Optimistic UI

Update the interface immediately when the user takes an action, assuming the server request will succeed, and roll back cleanly if it fails.

**Prompt Example:**

```text
Implement optimistic UI for the comment like button: increment the count and fill the heart immediately on click, then revert and show a toast error if the API request fails.
```

**Tags:** `frontend` `state-management` `perceived-performance`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Micro-interaction](../ui-ux/interaction-patterns.md#micro-interaction) · [Idempotency](../backend/api-design.md#idempotency)

---

## Debounce

Delay invoking a function until a burst of rapid events—such as typing or window resizing—pauses for a specified wait time.

**Prompt Example:**

```text
Debounce the search input handler by 300ms so the autocomplete API is only called after the user stops typing, and cancel any in-flight request on unmount.
```

**Tags:** `frontend` `events` `network`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [Virtual Scrolling](./performance.md#virtual-scrolling)

---

## Virtual Scrolling

Render only the items currently visible inside the scroll viewport (plus a small overscan buffer) instead of mounting thousands of DOM nodes at once.

**Prompt Example:**

```text
Refactor the 10,000-row audit log table to use virtual scrolling with fixed 44px row heights and a 10-row overscan buffer so scrolling stays at 60fps.
```

**Tags:** `frontend` `rendering` `lists`

**Related Terms:** [Cursor Pagination](../backend/api-design.md#cursor-pagination) · [Memoization](./performance.md#memoization)

---

## Code Splitting

Split a JavaScript bundle into smaller chunks loaded on demand per route or heavy component so the initial page load stays fast.

**Prompt Example:**

```text
Apply route-level code splitting to the admin analytics dashboard and lazy-load the charting library only when the user navigates to `/analytics`.
```

**Tags:** `frontend` `bundling` `loading`

**Related Terms:** [Skeleton Screen](../ui-ux/interaction-patterns.md#skeleton-screen) · [Memoization](./performance.md#memoization)

---

## Memoization

Cache the result of an expensive computation or component render and reuse it when inputs have not changed.

**Prompt Example:**

```text
Memoize the filtered and sorted dataset selector so toggling unrelated UI state does not recompute the 5,000-item list on every render.
```

**Tags:** `frontend` `rendering` `caching`

**Related Terms:** [Virtual Scrolling](./performance.md#virtual-scrolling) · [Code Splitting](./performance.md#code-splitting)
