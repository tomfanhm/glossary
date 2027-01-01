---
title: "State Management & Data Fetching"
domain: frontend
topic: state-and-data-fetching
lang: en
tags:
  - frontend
  - state-and-data-fetching
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/frontend/state-and-data-fetching.md) | [日本語](../../ja/frontend/state-and-data-fetching.md)

# State Management & Data Fetching

> **Frontend** — Battle-tested client state modeling, server-cache synchronization, concurrency control, form architecture, and real-time/offline resilience patterns.

## Terms on This Page

- [Stale-While-Revalidate (SWR)](#stale-while-revalidate-swr)
- [Request Deduplication](#request-deduplication)
- [Request Cancellation (AbortController)](#request-cancellation-abortcontroller)
- [Normalized State Shape](#normalized-state-shape)
- [Derived State](#derived-state)
- [UI State Machine](#ui-state-machine)
- [Discriminated Union State](#discriminated-union-state)
- [URL Search Params as State](#url-search-params-as-state)
- [Server State vs. Client State Separation](#server-state-vs-client-state-separation)
- [Query Cache Invalidation](#query-cache-invalidation)
- [Request Waterfall Elimination](#request-waterfall-elimination)
- [Controlled vs. Uncontrolled Inputs](#controlled-vs-uncontrolled-inputs)
- [Schema-Driven Form Validation](#schema-driven-form-validation)
- [Atomic State Management](#atomic-state-management)
- [Selector-Based Subscriptions](#selector-based-subscriptions)
- [Cross-Tab State Synchronization](#cross-tab-state-synchronization)
- [IndexedDB Local Persistence](#indexeddb-local-persistence)
- [Offline Mutation Queue](#offline-mutation-queue)
- [Server-Sent Events (SSE) Consumption](#server-sent-events-sse-consumption)
- [Resilient WebSocket Client](#resilient-websocket-client)

---

## Stale-While-Revalidate (SWR)

Serve cached remote data instantaneously on navigation or focus while silently revalidating in the background and seamlessly updating the UI if the payload changed.

```mermaid
sequenceDiagram
  participant UI
  participant Cache
  participant API
  UI->>Cache: Request Data
  Cache-->>UI: Return Stale Data Instantly
  Cache->>API: Background Revalidate
  API-->>Cache: Fresh Data
  Cache-->>UI: Silently Update UI
```

**Prompt Example:**

```text
Configure the workspace notifications query with a stale-while-revalidate policy (`staleTime: 30_000`, `gcTime: 300_000`) so returning to the tab renders cached items immediately and refreshes silently in the background.
```

**Tags:** `frontend` `caching` `data-fetching`

**Related Terms:** [Request Deduplication](./state-and-data-fetching.md#request-deduplication) · [Query Cache Invalidation](./state-and-data-fetching.md#query-cache-invalidation) · [Server State vs. Client State Separation](./state-and-data-fetching.md#server-state-vs-client-state-separation) · [ETag & Conditional Requests](../backend/api-design.md#etag-conditional-requests) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading) · [Network Interception Mocking](../testing/test-doubles-and-isolation.md#network-interception-mocking)

---

## Request Deduplication

Coalesce multiple simultaneous requests for the exact same resource key into a single in-flight network promise shared across all mounted subscribers.

```mermaid
flowchart LR
  C1["Component A: GET /me"] --> Dedup["In-Flight Request Map"]
  C2["Component B: GET /me"] --> Dedup
  Dedup -->|"1 Network Call"| API["Backend API"]
  API -->|"Broadcast Response"| Dedup
```

**Prompt Example:**

```text
Ensure `useCurrentUser()` performs request deduplication by query key so the navbar, sidebar, and permissions gate mounting simultaneously trigger only one `GET /api/me` network call.
```

**Tags:** `frontend` `network` `data-fetching`

**Related Terms:** [Stale-While-Revalidate (SWR)](./state-and-data-fetching.md#stale-while-revalidate-swr) · [Request Waterfall Elimination](./state-and-data-fetching.md#request-waterfall-elimination) · [Request Coalescing (Singleflight)](../backend/api-design.md#request-coalescing-singleflight)

---

## Request Cancellation (AbortController)

Pass an `AbortController.signal` to `fetch` and abort superseded requests when query params change or components unmount to eliminate out-of-order race conditions.

```mermaid
sequenceDiagram
  participant UI
  participant API
  UI->>API: Fetch("re") [Controller #1]
  UI->>UI: User types "react" -> abort(#1)
  UI->>API: Fetch("react") [Controller #2]
  API-->>UI: Return "react" results (No stale overwrite)
```

**Prompt Example:**

```text
Wire an `AbortController` into the search filter effect so changing the filter cancels the previous in-flight `fetch` and ignores `AbortError`, preventing an older slower response from overwriting newer results.
```

**Tags:** `frontend` `network` `concurrency`

**Related Terms:** [Debounce](./performance.md#debounce) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Structured Concurrency](../backend/concurrency-resilience.md#structured-concurrency) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation)

---

## Normalized State Shape

Store relational client entities in flat lookup maps keyed by ID (`byId` + `allIds`) instead of deeply nested arrays so updating an item is O(1) and never leaves stale duplicates across views.

**Prompt Example:**

```text
Refactor the Kanban board store to a normalized state shape (`tasksById`, `columnsById`, `columnOrder`) so renaming a task updates it in one place in O(1) without deep array cloning.
```

**Tags:** `frontend` `state-management` `architecture`

**Related Terms:** [Derived State](./state-and-data-fetching.md#derived-state) · [Selector-Based Subscriptions](./state-and-data-fetching.md#selector-based-subscriptions)

---

## Derived State

Compute dependent values (such as cart totals, filtered lists, or form validity) directly from source-of-truth state during render instead of mirroring them in redundant state variables synced via effects.

**Prompt Example:**

```text
Remove the `filteredItems` state and `useEffect` synchronization; compute `filteredItems` and `selectedTotal` as derived state during render (memoized only if profiling shows cost).
```

**Tags:** `frontend` `state-management` `rendering`

**Related Terms:** [Normalized State Shape](./state-and-data-fetching.md#normalized-state-shape) · [Memoization](./performance.md#memoization) · [Dirty Flag Pattern](../game-dev/rendering.md#dirty-flag-pattern)

---

## UI State Machine

Model multi-step flows (such as checkout, file uploads, or media players) as explicit finite states and guarded event transitions so impossible boolean combinations (`isLoading && isError`) cannot exist.

```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> loading: SUBMIT
  loading --> success: RESOLVE
  loading --> error: REJECT
  error --> loading: RETRY
  success --> idle: RESET
```

**Prompt Example:**

```text
Replace the five boolean flags in the multi-step payment modal with an explicit UI state machine (`idle -> validating -> processing -> requires3DS -> succeeded | failed`) driven by a typed reducer.
```

**Tags:** `frontend` `state-management` `architecture`

**Related Terms:** [Discriminated Union State](./state-and-data-fetching.md#discriminated-union-state) · [Component State Matrix](../ui-ux/information-architecture-and-systems.md#component-state-matrix) · [Model-Based / State Machine Testing](../testing/boundary-and-contract-testing.md#model-based-state-machine-testing) · [State Machine](../game-dev/mechanics.md#state-machine) · [Hierarchical State Machine (HSM)](../game-dev/engine-architecture.md#hierarchical-state-machine-hsm) · [Pushdown Automaton (State Stack)](../game-dev/engine-architecture.md#pushdown-automaton-state-stack)

---

## Discriminated Union State

Represent mutually exclusive async or UI phases as a tagged TypeScript union (`{ status: 'loading' } | { status: 'success'; data: T } | { status: 'error'; error: Error }`) so the compiler enforces exhaustive handling.

**Prompt Example:**

```text
Model the invoice detail hook's return value as a discriminated union keyed on `status` (`idle | loading | success | error`) and use exhaustive `switch` rendering so `data` is guaranteed non-null in the success branch.
```

**Tags:** `frontend` `typescript` `state-management`

**Related Terms:** [UI State Machine](./state-and-data-fetching.md#ui-state-machine) · [Component State Matrix](../ui-ux/information-architecture-and-systems.md#component-state-matrix)

---

## URL Search Params as State

Persist shareable UI state—such as search queries, active filters, sort order, tabs, and pagination—in URL query parameters so links are bookmarkable, refresh-safe, and support browser Back/Forward navigation.

**Prompt Example:**

```text
Sync the catalog filters (`category`, `sort`, `minPrice`, `page`) to URL search params as the single source of truth, using `replaceState` for typing and `pushState` for discrete filter clicks.
```

**Tags:** `frontend` `routing` `state-management`

**Related Terms:** [Derived State](./state-and-data-fetching.md#derived-state) · [Cursor Pagination](../backend/api-design.md#cursor-pagination) · [Faceted Search](../ui-ux/interaction-patterns.md#faceted-search) · [Master-Detail Pattern](../ui-ux/interaction-patterns.md#master-detail-pattern) · [Structured Query Filtering & Sorting](../backend/api-design.md#structured-query-filtering-sorting)

---

## Server State vs. Client State Separation

Manage remote, asynchronously owned data in a dedicated server-cache layer (handling caching, retries, and invalidation) rather than copying API responses into a global client UI store.

**Prompt Example:**

```text
Move all `/api/orders` fetching and caching out of the global client store into a dedicated server-state query layer, keeping only ephemeral UI state like `selectedRowIds` and `isFilterDrawerOpen` in local/client state.
```

**Tags:** `frontend` `architecture` `state-management`

**Related Terms:** [Stale-While-Revalidate (SWR)](./state-and-data-fetching.md#stale-while-revalidate-swr) · [Query Cache Invalidation](./state-and-data-fetching.md#query-cache-invalidation) · [Atomic State Management](./state-and-data-fetching.md#atomic-state-management)

---

## Query Cache Invalidation

Tag or structure query keys hierarchically (`['projects', projectId, 'tasks']`) so a mutation can precisely invalidate affected cached queries—or patch them directly—without refetches across the whole app.

**Prompt Example:**

```text
Structure query keys with a factory (`taskKeys.list(projectId)`, `taskKeys.detail(taskId)`) and invalidate only `taskKeys.list(projectId)` in `onSettled` after creating or archiving a task.
```

**Tags:** `frontend` `caching` `data-fetching`

**Related Terms:** [Stale-While-Revalidate (SWR)](./state-and-data-fetching.md#stale-while-revalidate-swr) · [Optimistic UI](./performance.md#optimistic-ui) · [Server State vs. Client State Separation](./state-and-data-fetching.md#server-state-vs-client-state-separation)

---

## Request Waterfall Elimination

Avoid sequential parent-then-child data fetches by hoisting queries to route loaders, executing independent fetches in parallel (`Promise.all`), or preloading on navigation intent.

```mermaid
flowchart TD
  Bad["Waterfall: Fetch User -> then Fetch Posts -> then Fetch Comments"]
  Good["Parallel: Promise.all([Fetch User, Fetch Posts, Fetch Comments])"]
```

**Prompt Example:**

```text
Eliminate the 3-step request waterfall on `/projects/:id` by hoisting the project metadata, members, and activity queries into a parallel route loader so all three requests start simultaneously before child components mount.
```

**Tags:** `frontend` `performance` `data-fetching`

**Related Terms:** [Request Deduplication](./state-and-data-fetching.md#request-deduplication) · [Speculative Prefetching](./performance.md#speculative-prefetching)

---

## Controlled vs. Uncontrolled Inputs

Choose between framework-controlled inputs (needed for instant cross-field formatting or masking) and uncontrolled DOM/ref-based inputs (avoiding full-form re-renders on every keystroke in large forms).

**Prompt Example:**

```text
Refactor the 60-field tax form to use uncontrolled inputs registered via refs and native `FormData` submission, reserving controlled state only for the live currency-formatted subtotal field.
```

**Tags:** `frontend` `forms` `performance`

**Related Terms:** [Schema-Driven Form Validation](./state-and-data-fetching.md#schema-driven-form-validation) · [Memoization](./performance.md#memoization)

---

## Schema-Driven Form Validation

Validate form payloads against a single declarative schema (e.g., Zod or Valibot) shared with the API contract, surfacing field-level errors on blur/submit and re-validating on change only after first error.

**Prompt Example:**

```text
Implement schema-driven validation for the signup form using a shared Zod schema with cross-field password confirmation, validating on blur first and re-validating on change once a field is dirty with an error.
```

**Tags:** `frontend` `forms` `typescript`

**Related Terms:** [Controlled vs. Uncontrolled Inputs](./state-and-data-fetching.md#controlled-vs-uncontrolled-inputs) · [Inline Validation](../ui-ux/interaction-patterns.md#inline-validation) · [Contract-First API Design](../backend/api-design.md#contract-first-api-design) · [Context-Aware Output Encoding & HTML Sanitization](../security/web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Premature Validation (Reward Early, Punish Late)](../ui-ux/failure-modes-and-anti-patterns.md#premature-validation-reward-early-punish-late) · [Unsaved Changes Loss (Dirty-State Guard)](../ui-ux/failure-modes-and-anti-patterns.md#unsaved-changes-loss-dirty-state-guard) · [Trusted Types API for DOM XSS Prevention](../security/web-and-api-defense.md#trusted-types-api-for-dom-xss-prevention)

---

## Atomic State Management

Decompose shared client state into fine-grained, composable atoms so components subscribe only to the exact atoms they read and unrelated tree branches never re-render.

**Prompt Example:**

```text
Replace the monolithic canvas Context provider with fine-grained atomic state (`selectedNodeIdsAtom`, `zoomLevelAtom`, `hoveredNodeAtom`) so moving the cursor across nodes does not re-render the properties inspector.
```

**Tags:** `frontend` `state-management` `rendering`

**Related Terms:** [Selector-Based Subscriptions](./state-and-data-fetching.md#selector-based-subscriptions) · [Server State vs. Client State Separation](./state-and-data-fetching.md#server-state-vs-client-state-separation)

---

## Selector-Based Subscriptions

Subscribe components to narrow slices of a store using memoized selectors and shallow equality checks so updates to unrelated fields never trigger unnecessary component renders.

**Prompt Example:**

```text
Update `<CartBadge>` to subscribe via a narrow selector `useCartStore((s) => s.totalItemCount)` instead of destructuring the whole store object, and use shallow equality when selecting multiple fields.
```

**Tags:** `frontend` `state-management` `performance`

**Related Terms:** [Atomic State Management](./state-and-data-fetching.md#atomic-state-management) · [Normalized State Shape](./state-and-data-fetching.md#normalized-state-shape) · [Memoization](./performance.md#memoization)

---

## Cross-Tab State Synchronization

Use the `BroadcastChannel` API (or `window` `storage` events) to synchronize authentication logouts, theme changes, or shopping cart updates across all open browser tabs of the same origin.

```mermaid
flowchart LR
  Tab1["Tab 1: User Logs Out"] --> BC["BroadcastChannel('auth')"]
  BC --> Tab2["Tab 2: Clears Session"]
  BC --> Tab3["Tab 3: Clears Session"]
```

**Prompt Example:**

```text
Add cross-tab state synchronization via `BroadcastChannel('auth-sync')` so signing out or switching workspaces in one tab immediately logs out or redirects all other open tabs of the app.
```

**Tags:** `frontend` `browser-api` `state-management`

**Related Terms:** [IndexedDB Local Persistence](./state-and-data-fetching.md#indexeddb-local-persistence) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [PKCE (Proof Key for Code Exchange)](../security/authentication-and-access-control.md#pkce-proof-key-for-code-exchange) · [Insecure `postMessage` Origin Handling](../security/failure-modes-and-anti-patterns.md#insecure-postmessage-origin-handling)

---

## IndexedDB Local Persistence

Store structured datasets, binary blobs, and local drafts asynchronously in IndexedDB—avoiding `localStorage`'s 5MB synchronous main-thread bottleneck—with explicit schema version migrations.

**Prompt Example:**

```text
Persist offline document drafts and image attachments in IndexedDB using an `onupgradeneeded` versioned store instead of `localStorage`, and handle quota-exceeded errors gracefully.
```

**Tags:** `frontend` `storage` `offline`

**Related Terms:** [Offline Mutation Queue](./state-and-data-fetching.md#offline-mutation-queue) · [Cross-Tab State Synchronization](./state-and-data-fetching.md#cross-tab-state-synchronization)

---

## Offline Mutation Queue

Record user write operations with client-generated idempotency keys in persistent storage while offline, apply optimistic UI updates, and replay the queue in FIFO order with backoff once connectivity returns.

```mermaid
flowchart LR
  Action["User Saves Offline"] --> Queue[("IndexedDB Queue")]
  Queue --> Online{"Back Online?"}
  Online -->|Yes| Replay["Replay with Idempotency Keys"]
  Replay --> Server["Backend API"]
```

**Prompt Example:**

```text
Build an offline mutation queue backed by IndexedDB for the field inspection app: attach a UUID idempotency key to each queued edit, reflect changes optimistically, and replay in FIFO order on `online` events.
```

**Tags:** `frontend` `offline` `resilience`

**Related Terms:** [IndexedDB Local Persistence](./state-and-data-fetching.md#indexeddb-local-persistence) · [Optimistic UI](./performance.md#optimistic-ui) · [Idempotency](../backend/api-design.md#idempotency) · [Autosave with Status Indicator](../ui-ux/interaction-patterns.md#autosave-with-status-indicator) · [Network Interception Mocking](../testing/test-doubles-and-isolation.md#network-interception-mocking) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing)

---

## Server-Sent Events (SSE) Consumption

Consume unidirectional server-to-client event streams (`EventSource` or `fetch` `ReadableStream`) with incremental chunk parsing, `Last-Event-ID` resumption, and clean abort on unmount.

**Prompt Example:**

```text
Implement a POST-compatible SSE streaming client using `fetch` + `ReadableStream` and `TextDecoder` that buffers partial `data:` frames across chunks, supports `AbortController` stop, and updates the UI token-by-token.
```

**Tags:** `frontend` `streaming` `network`

**Related Terms:** [Request Cancellation (AbortController)](./state-and-data-fetching.md#request-cancellation-abortcontroller) · [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Server-Sent Events (SSE)](../backend/api-design.md#server-sent-events-sse) · [Token Streaming](../ai-engineering/llm-integration.md#token-streaming)

---

## Resilient WebSocket Client

Wrap raw browser `WebSocket` connections with heartbeat ping/pong liveness detection, jittered exponential backoff reconnection, outbound buffering, and sequence-number gap resync.

```mermaid
stateDiagram-v2
  [*] --> Connecting
  Connecting --> Connected: Open
  Connected --> BackoffWait: Disconnect / Missed Heartbeat
  BackoffWait --> Connecting: Exponential Delay + Jitter
```

**Prompt Example:**

```text
Build a resilient WebSocket client for live order-book updates with 15s heartbeat checks, jittered exponential backoff capped at 30s, automatic snapshot resync on reconnect, and clean teardown on unmount.
```

**Tags:** `frontend` `realtime` `resilience`

**Related Terms:** [Subscription & Listener Cleanup](./performance.md#subscription-listener-cleanup) · [Offline Mutation Queue](./state-and-data-fetching.md#offline-mutation-queue) · [Exponential Backoff with Jitter](../backend/concurrency-resilience.md#exponential-backoff-with-jitter) · [Reliable UDP (Custom Reliability Layer)](../game-dev/networking.md#reliable-udp-custom-reliability-layer) · [Partial Failure & Degraded State UI](../ui-ux/failure-modes-and-anti-patterns.md#partial-failure-degraded-state-ui) · [WebSocket Origin & CSWSH Defense](../security/web-and-api-defense.md#websocket-origin-cswsh-defense)
