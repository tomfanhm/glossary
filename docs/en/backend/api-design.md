---
title: "API Design & Integration"
domain: backend
topic: api-design
lang: en
tags:
  - backend
  - api-design
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/backend/api-design.md) | [日本語](../../ja/backend/api-design.md)

# API Design & Integration

> **Backend** — High-leverage backend patterns for designing reliable, evolvable, and scalable HTTP/RPC APIs and external integrations.

## Terms on This Page

- [Idempotency](#idempotency)
- [Rate Limiting](#rate-limiting)
- [Cursor Pagination](#cursor-pagination)
- [Webhook](#webhook)
- [Circuit Breaker](#circuit-breaker)
- [Problem Details (RFC 9457)](#problem-details-rfc-9457)
- [ETag & Conditional Requests](#etag-conditional-requests)
- [Server-Sent Events (SSE)](#server-sent-events-sse)
- [Asynchronous Request-Reply (HTTP 202)](#asynchronous-request-reply-http-202)
- [Contract-First API Design](#contract-first-api-design)
- [API Versioning & Sunset Headers](#api-versioning-sunset-headers)
- [Sparse Fieldsets](#sparse-fieldsets)
- [Request Coalescing (Singleflight)](#request-coalescing-singleflight)
- [Structured Query Filtering & Sorting](#structured-query-filtering-sorting)
- [Content Negotiation](#content-negotiation)
- [Offset Pagination Drift & Deep-Page Degradation](#offset-pagination-drift-deep-page-degradation)
- [Unbounded Collection & Payload Amplification](#unbounded-collection-payload-amplification)
- [Accidental Breaking Schema Evolution](#accidental-breaking-schema-evolution)
- [Partial Failure in Batch APIs](#partial-failure-in-batch-apis)
- [Valet Key Pattern](#valet-key-pattern)
- [Health Endpoint Monitoring Pattern](#health-endpoint-monitoring-pattern)

---

## Idempotency

Guarantee that repeating the same API request multiple times produces the same server state as executing it once, preventing duplicate side effects on retries.

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Store as Idempotency Store
  Client->>API: POST /charges (Key: abc-123)
  API->>Store: Check Key abc-123 (Miss)
  API->>API: Process Charge
  API->>Store: Save Response for abc-123
  API-->>Client: 200 OK (Charge #1)
  Client->>API: Retry POST /charges (Key: abc-123)
  API->>Store: Check Key abc-123 (Hit)
  API-->>Client: 200 OK (Cached Charge #1, No Re-Charge)
```

**Prompt Example:**

```text
Make `POST /v1/charges` idempotent by requiring an `Idempotency-Key` header, storing the response payload for 24 hours, and returning the cached result on duplicate keys.
```

**Tags:** `backend` `api` `reliability`

**Related Terms:** [Webhook](./api-design.md#webhook) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Asynchronous Request-Reply (HTTP 202)](./api-design.md#asynchronous-request-reply-http-202) · [Offline Mutation Queue](../frontend/state-and-data-fetching.md#offline-mutation-queue) · [Webhook HMAC Signature & Replay Protection](../security/web-and-api-defense.md#webhook-hmac-signature-replay-protection) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing) · [Idempotent Tool Design](../ai-engineering/agent-workflows.md#idempotent-tool-design) · [Double-Submit & Duplicate Mutation Race](../frontend/failure-modes-and-anti-patterns.md#double-submit-duplicate-mutation-race) · [Single-Packet Limit-Overrun Race Condition](../security/failure-modes-and-anti-patterns.md#single-packet-limit-overrun-race-condition)

---

## Rate Limiting

Cap how many requests a client or token can make within a time window to protect backend services from abuse and traffic spikes.

```mermaid
flowchart LR
  Req["Client Request"] --> Limiter{"Tokens Available?"}
  Limiter -->|Yes| Allow["Consume Token -> Forward to API"]
  Limiter -->|No| Deny["Reject 429 + Retry-After"]
```

**Prompt Example:**

```text
Add token-bucket rate limiting middleware to the public API (100 requests per minute per API key) and return HTTP 429 with a `Retry-After` header when exceeded.
```

**Tags:** `backend` `api` `resilience`

**Related Terms:** [Circuit Breaker](./api-design.md#circuit-breaker) · [Debounce](../frontend/performance.md#debounce) · [Problem Details (RFC 9457)](./api-design.md#problem-details-rfc-9457) · [Account Enumeration Defense](../security/web-and-api-defense.md#account-enumeration-defense) · [ReDoS Prevention & Bounded Regex](../security/hardening-and-supply-chain.md#redos-prevention-bounded-regex) · [Scoped API Keys & Prefixing](../security/authentication-and-access-control.md#scoped-api-keys-prefixing) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing) · [Proxy Header Spoofing (`X-Forwarded-For` Trust)](../security/failure-modes-and-anti-patterns.md#proxy-header-spoofing-x-forwarded-for-trust) · [Credential Stuffing & Automated Abuse Defense](../security/hardening-and-supply-chain.md#credential-stuffing-automated-abuse-defense) · [Unbounded Consumption & Denial of Wallet (OWASP LLM10)](../ai-engineering/failure-modes-and-anti-patterns.md#unbounded-consumption-denial-of-wallet-owasp-llm10)

---

## Cursor Pagination

Paginate large, frequently changing datasets using an opaque pointer to the last seen record instead of numeric page offsets, preventing skipped or duplicated items.

**Prompt Example:**

```text
Replace offset pagination on `GET /v1/events` with cursor pagination using an opaque base64 cursor based on `(created_at, id)` and return `next_cursor` and `has_more`.
```

**Tags:** `backend` `api` `database`

**Related Terms:** [Virtual Scrolling](../frontend/performance.md#virtual-scrolling) · [Structured Query Filtering & Sorting](./api-design.md#structured-query-filtering-sorting) · [Sparse Fieldsets](./api-design.md#sparse-fieldsets)

---

## Webhook

An HTTP callback triggered automatically by one system to push real-time event notifications to another system's URL, eliminating constant polling.

```mermaid
sequenceDiagram
  participant Provider
  participant YourAPI
  participant Queue
  Provider->>YourAPI: POST /webhook (Signed Payload)
  YourAPI->>YourAPI: Verify HMAC Signature
  YourAPI->>Queue: Enqueue Event
  YourAPI-->>Provider: 200 OK (Fast Ack)
  Queue->>YourAPI: Async Worker Processes Event
```

**Prompt Example:**

```text
Implement a webhook receiver endpoint at `POST /webhooks/stripe` that verifies the HMAC signature header, processes events idempotently, and returns 200 quickly before async handling.
```

**Tags:** `backend` `api` `event-driven`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Circuit Breaker](./api-design.md#circuit-breaker) · [Asynchronous Request-Reply (HTTP 202)](./api-design.md#asynchronous-request-reply-http-202) · [Webhook HMAC Signature & Replay Protection](../security/web-and-api-defense.md#webhook-hmac-signature-replay-protection) · [DNS Rebinding & Time-of-Check IP Bypass](../security/failure-modes-and-anti-patterns.md#dns-rebinding-time-of-check-ip-bypass)

---

## Circuit Breaker

A fault-tolerance wrapper that temporarily stops calling a failing downstream dependency so the system can fail fast and recover instead of cascading outages.

```mermaid
stateDiagram-v2
  [*] --> Closed
  Closed --> Open: Failure Threshold Exceeded
  Open --> HalfOpen: Cooldown Timer Expires
  HalfOpen --> Closed: Probe Succeeds
  HalfOpen --> Open: Probe Fails
```

**Prompt Example:**

```text
Wrap the external payment gateway client in a circuit breaker that opens after 5 consecutive failures, stays open for 30 seconds, and probes recovery in half-open state.
```

**Tags:** `backend` `resilience` `distributed-systems`

**Related Terms:** [Rate Limiting](./api-design.md#rate-limiting) · [Webhook](./api-design.md#webhook) · [Automated Rollback](../devops/deployment-and-release.md#automated-rollback) · [Fault Injection Double](../testing/test-doubles-and-isolation.md#fault-injection-double) · [LLM Fallback Chain](../ai-engineering/llm-integration.md#llm-fallback-chain)

---

## Problem Details (RFC 9457)

A standardized JSON error format (`application/problem+json`) with structured fields like `type`, `title`, `status`, `detail`, and `instance` so clients can programmatically handle API errors.

**Prompt Example:**

```text
Standardize all API error responses using RFC 9457 Problem Details (`application/problem+json`), including `type`, `title`, `status`, `detail`, `instance`, and a `violations` array for 422 validation errors.
```

**Tags:** `backend` `api` `error-handling`

**Related Terms:** [Contract-First API Design](./api-design.md#contract-first-api-design) · [Rate Limiting](./api-design.md#rate-limiting) · [Structured Logging](../devops/observability-and-sre.md#structured-logging) · [Correlation ID Propagation](../devops/observability-and-sre.md#correlation-id-propagation) · [OpenAPI / Schema Contract Validation](../testing/boundary-and-contract-testing.md#openapi-schema-contract-validation) · [Structured Refusal Handling](../ai-engineering/llm-integration.md#structured-refusal-handling)

---

## ETag & Conditional Requests

Use resource version validators (`ETag`) with `If-None-Match` for bandwidth-saving 304 caching and `If-Match` for preventing lost updates via HTTP optimistic concurrency.

```mermaid
sequenceDiagram
  participant Client
  participant Server
  Client->>Server: GET /items/1
  Server-->>Client: 200 OK + ETag: "v4"
  Client->>Server: GET /items/1 (If-None-Match: "v4")
  Server-->>Client: 304 Not Modified (Empty Body)
```

**Prompt Example:**

```text
Add `ETag` headers to `GET /v1/documents/:id` supporting `If-None-Match` (returning 304 Not Modified), and require `If-Match` on `PATCH /v1/documents/:id` returning 412 Precondition Failed on version mismatch.
```

**Tags:** `backend` `api` `caching` `concurrency`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Request Coalescing (Singleflight)](./api-design.md#request-coalescing-singleflight) · [Stale-While-Revalidate (SWR)](../frontend/state-and-data-fetching.md#stale-while-revalidate-swr) · [Snapshot Delta Compression](../game-dev/networking.md#snapshot-delta-compression) · [103 Early Hints](../frontend/performance.md#103-early-hints) · [Service Worker Caching Strategies](../frontend/rendering-and-architecture.md#service-worker-caching-strategies)

---

## Server-Sent Events (SSE)

A standard unidirectional HTTP streaming protocol (`text/event-stream`) where servers push incremental events over a persistent connection with built-in browser reconnection and `Last-Event-ID` resumption.

```mermaid
sequenceDiagram
  participant Browser
  participant Server
  Browser->>Server: GET /events (Accept: text/event-stream)
  Server-->>Browser: data: event 1
  Server-->>Browser: data: event 2
  Server-->>Browser: data: event 3 (One-way HTTP stream)
```

**Prompt Example:**

```text
Implement `GET /v1/runs/:id/stream` using Server-Sent Events (`text/event-stream`) with periodic heartbeat comments every 15 seconds, event IDs for `Last-Event-ID` replay, and proper disconnect cleanup.
```

**Tags:** `backend` `api` `streaming`

**Related Terms:** [Asynchronous Request-Reply (HTTP 202)](./api-design.md#asynchronous-request-reply-http-202) · [Server-Sent Events (SSE) Consumption](../frontend/state-and-data-fetching.md#server-sent-events-sse-consumption) · [Token Streaming](../ai-engineering/llm-integration.md#token-streaming)

---

## Asynchronous Request-Reply (HTTP 202)

Decouple long-running operations from HTTP timeouts by immediately returning `202 Accepted` with a `Location` header pointing to a pollable job status resource.

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Worker
  Client->>API: POST /reports
  API->>Worker: Enqueue Job #42
  API-->>Client: 202 Accepted (Location: /jobs/42)
  Client->>API: GET /jobs/42
  API-->>Client: 200 OK (status: processing)
  Client->>API: GET /jobs/42
  API-->>Client: 200 OK (status: done, result_url)
```

**Prompt Example:**

```text
Convert `POST /v1/reports/export` to an Asynchronous Request-Reply pattern: enqueue the export job, immediately return `202 Accepted` with `Location: /v1/jobs/{jobId}` and `Retry-After`, and expose `GET /v1/jobs/{jobId}` for status and download URL.
```

**Tags:** `backend` `api` `async`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Webhook](./api-design.md#webhook) · [Server-Sent Events (SSE)](./api-design.md#server-sent-events-sse) · [Batch Inference API](../ai-engineering/llm-integration.md#batch-inference-api)

---

## Contract-First API Design

Define the API interface in a machine-readable schema (OpenAPI or Protobuf) before writing handler code, using it as the single source of truth for request validation, SDK generation, and breaking-change checks.

**Prompt Example:**

```text
Use contract-first API design: author the OpenAPI 3.1 spec in `openapi/orders.yaml` first, generate TypeScript server/client types from it, and wire runtime request/response validation against the spec.
```

**Tags:** `backend` `api` `architecture`

**Related Terms:** [Problem Details (RFC 9457)](./api-design.md#problem-details-rfc-9457) · [API Versioning & Sunset Headers](./api-design.md#api-versioning-sunset-headers) · [Schema-Driven Form Validation](../frontend/state-and-data-fetching.md#schema-driven-form-validation) · [Mass Assignment Protection](../security/web-and-api-defense.md#mass-assignment-protection) · [OpenAPI / Schema Contract Validation](../testing/boundary-and-contract-testing.md#openapi-schema-contract-validation) · [Narrow Integration Test](../testing/test-architecture.md#narrow-integration-test) · [Specification by Example (Tests as Data)](../testing/boundary-and-contract-testing.md#specification-by-example-tests-as-data)

---

## API Versioning & Sunset Headers

Evolve public APIs safely without breaking existing clients by combining explicit version routing with RFC 8594 `Sunset` and `Deprecation` response headers and migration links.

**Prompt Example:**

```text
Deprecate `GET /v1/invoices` gracefully by adding `Deprecation: true`, `Sunset: Wed, 01 Oct 2026 00:00:00 GMT`, and `Link: </v2/invoices>; rel="successor-version"` headers plus telemetry tracking remaining v1 callers.
```

**Tags:** `backend` `api` `lifecycle`

**Related Terms:** [Contract-First API Design](./api-design.md#contract-first-api-design) · [Content Negotiation](./api-design.md#content-negotiation)

---

## Sparse Fieldsets

Allow API clients to request only specific attributes (e.g., `?fields=id,name,status`) so the backend projects only needed columns, cutting payload size and database I/O.

**Prompt Example:**

```text
Support allowlisted sparse fieldsets on `GET /v1/products?fields=id,sku,price` that map requested fields directly to SQL `SELECT` projections and reject unknown fields with 400.
```

**Tags:** `backend` `api` `performance`

**Related Terms:** [Cursor Pagination](./api-design.md#cursor-pagination) · [Structured Query Filtering & Sorting](./api-design.md#structured-query-filtering-sorting) · [Interest Management & Relevancy](../game-dev/networking.md#interest-management-relevancy)

---

## Request Coalescing (Singleflight)

Deduplicate concurrent identical in-flight requests for the same key so only one upstream/database call executes while all other callers share its resolved result.

```mermaid
flowchart LR
  R1["Request 1 (Key X)"] --> SF["Singleflight Group"]
  R2["Request 2 (Key X)"] --> SF
  R3["Request 3 (Key X)"] --> SF
  SF -->|"1 Upstream Call"| DB[("Database")]
  DB -->|"Shared Result"| SF
```

**Prompt Example:**

```text
Wrap the `getExchangeRates(baseCurrency)` cache-miss loader in a singleflight request coalescer so 500 concurrent requests during a cache expiry trigger only one upstream API call.
```

**Tags:** `backend` `api` `concurrency` `caching`

**Related Terms:** [ETag & Conditional Requests](./api-design.md#etag-conditional-requests) · [Request Deduplication](../frontend/state-and-data-fetching.md#request-deduplication)

---

## Structured Query Filtering & Sorting

Expose a strict, allowlisted query DSL for filtering and sorting collection endpoints (e.g., `filter[status]=active&sort=-created_at`) that compiles safely to parameterized queries without exposing raw SQL or unindexed columns.

**Prompt Example:**

```text
Add structured query filtering and sorting to `GET /v1/orders` with an explicit allowlist of filterable fields/operators (`eq`, `gte`, `in`) and indexed sort keys, compiling safely to parameterized SQL.
```

**Tags:** `backend` `api` `database`

**Related Terms:** [Cursor Pagination](./api-design.md#cursor-pagination) · [Sparse Fieldsets](./api-design.md#sparse-fieldsets) · [URL Search Params as State](../frontend/state-and-data-fetching.md#url-search-params-as-state) · [Faceted Search](../ui-ux/interaction-patterns.md#faceted-search) · [Parameterized Queries & SQL Injection Defense](../security/web-and-api-defense.md#parameterized-queries-sql-injection-defense) · [NoSQL & ORM Operator Injection](../security/failure-modes-and-anti-patterns.md#nosql-orm-operator-injection)

---

## Content Negotiation

Serve the most suitable representation of a resource (JSON, CSV, Protobuf, or vendor-versioned media types) based on HTTP `Accept`, `Accept-Encoding`, and `Accept-Language` headers while setting `Vary` properly for caches.

**Prompt Example:**

```text
Implement HTTP content negotiation on `GET /v1/analytics/report` supporting `application/json` and `text/csv` via the `Accept` header, returning `406 Not Acceptable` for unsupported types and setting `Vary: Accept`.
```

**Tags:** `backend` `api` `http`

**Related Terms:** [API Versioning & Sunset Headers](./api-design.md#api-versioning-sunset-headers) · [Problem Details (RFC 9457)](./api-design.md#problem-details-rfc-9457)

---

## Offset Pagination Drift & Deep-Page Degradation

The dual failure mode of `LIMIT ... OFFSET N`: concurrent inserts or deletes shift row positions between requests (causing duplicate or skipped items), while deep offsets force `O(N)` row scans and discards.

**Prompt Example:**

```text
Audit `GET /v1/activity-feed` for offset pagination drift and deep-page degradation: replace `OFFSET` with keyset cursor pagination on `(created_at DESC, id DESC)` and remove the expensive `COUNT(*)` total query.
```

**Tags:** `backend` `api` `database` `anti-pattern`

**Related Terms:** [Cursor Pagination](./api-design.md#cursor-pagination) · [Composite Index (Leftmost Prefix)](./database-modeling.md#composite-index-leftmost-prefix) · [Structured Query Filtering & Sorting](./api-design.md#structured-query-filtering-sorting)

---

## Unbounded Collection & Payload Amplification

Exposing list endpoints or nested `include` expansions without hard page-size caps, depth limits, or streaming, allowing a single growing tenant or malicious query to trigger OOM crashes and JSON serialization stalls.

**Prompt Example:**

```text
Audit all `GET` collection endpoints for unbounded response payloads: enforce a mandatory pagination schema with `default=25` and `max=100`, reject unknown `include` relations, and stream CSV exports instead of buffering rows in memory.
```

**Tags:** `backend` `api` `resilience` `anti-pattern`

**Related Terms:** [Cursor Pagination](./api-design.md#cursor-pagination) · [Sparse Fieldsets](./api-design.md#sparse-fieldsets) · [Constant-Memory Streaming I/O](./concurrency-resilience.md#constant-memory-streaming-io) · [OOMKill (Exit Code 137) & Memory Limit Thrashing](../devops/failure-modes-and-anti-patterns.md#oomkill-exit-code-137-memory-limit-thrashing)

---

## Accidental Breaking Schema Evolution

Introducing subtle wire-incompatible API or event changes—such as renaming fields, narrowing input validation, adding enum variants that break exhaustive client switches, or reusing Protobuf field numbers—that fail during rolling deploys.

**Prompt Example:**

```text
Review this OpenAPI and Protobuf diff for accidental breaking schema evolution: flag any field removals, type narrowings, new required request fields, reused field tags, or non-additive enum changes before merge.
```

**Tags:** `backend` `api` `contracts` `failure-mode`

**Related Terms:** [Contract-First API Design](./api-design.md#contract-first-api-design) · [API Versioning & Sunset Headers](./api-design.md#api-versioning-sunset-headers) · [Rolling Update](../devops/deployment-and-release.md#rolling-update) · [Non-Backward-Compatible Rollback (Schema & Version Skew)](../devops/failure-modes-and-anti-patterns.md#non-backward-compatible-rollback-schema-version-skew) · [OpenAPI / Schema Contract Validation](../testing/boundary-and-contract-testing.md#openapi-schema-contract-validation)

---

## Partial Failure in Batch APIs

The ambiguity edge case when a bulk endpoint succeeds for some items and fails for others—returning `200 OK` silently drops errors while `500` hides committed writes; requires explicit all-or-nothing atomicity or per-item status envelopes (`207 Multi-Status`) with per-item idempotency.

**Prompt Example:**

```text
Design `POST /v1/invoices:batch` with explicit partial-failure batch semantics: return HTTP `207 Multi-Status` containing per-item `{ index, idempotencyKey, status, problem }` results so callers can safely retry only failed items.
```

**Tags:** `backend` `api` `reliability` `edge-case`

**Related Terms:** [Problem Details (RFC 9457)](./api-design.md#problem-details-rfc-9457) · [Idempotency](./api-design.md#idempotency) · [Bulk Actions](../ui-ux/interaction-patterns.md#bulk-actions) · [Asynchronous Request-Reply (HTTP 202)](./api-design.md#asynchronous-request-reply-http-202) · [Partial Failure & Degraded State UI](../ui-ux/failure-modes-and-anti-patterns.md#partial-failure-degraded-state-ui)

---

## Valet Key Pattern

Issue a short-lived, narrowly scoped pre-signed URL or token so clients upload or download large binary objects directly to and from cloud object storage, keeping heavy payload I/O off application servers.

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Storage as Object Storage
  Client->>API: Request Upload Permission
  API-->>Client: Short-Lived Presigned URL
  Client->>Storage: Direct PUT File (Bypasses API)
```

**Prompt Example:**

```text
Refactor `POST /v1/videos/upload` to use the valet key pattern: authenticate the user, return a 5-minute S3 pre-signed PUT URL restricted to `Content-Type: video/mp4` and max 500 MB, and verify completion via an object-created webhook.
```

**Tags:** `backend` `api` `security` `performance`

**Related Terms:** [Secure File Upload Validation & Sandboxing](../security/web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Constant-Memory Streaming I/O](./concurrency-resilience.md#constant-memory-streaming-io) · [Scoped API Keys & Prefixing](../security/authentication-and-access-control.md#scoped-api-keys-prefixing) · [Short-Lived Ephemeral Credentials](../security/authentication-and-access-control.md#short-lived-ephemeral-credentials) · [Artifact Pass-by-Reference](../ai-engineering/agent-workflows.md#artifact-pass-by-reference)

---

## Health Endpoint Monitoring Pattern

Expose lightweight, structured functional health endpoints (such as `/health/live` and `/health/ready`) that verify critical dependencies with strict timeouts and cached probe results so load balancers and monitors detect degraded instances without amplifying load.

**Prompt Example:**

```text
Implement health endpoint monitoring in our API service: separate a zero-dependency `/health/live` endpoint from a `/health/ready` endpoint that checks Postgres and Redis with a 500ms timeout and caches results for 5 seconds to prevent probe storms.
```

**Tags:** `backend` `api` `observability` `reliability`

**Related Terms:** [Synthetic Monitoring](../devops/observability-and-sre.md#synthetic-monitoring) · [Graceful Degradation & Fallback](./concurrency-resilience.md#graceful-degradation-fallback) · [Circuit Breaker](./api-design.md#circuit-breaker) · [Slow Startup & Non-Disposable Process Anti-Pattern](../devops/failure-modes-and-anti-patterns.md#slow-startup-non-disposable-process-anti-pattern)
