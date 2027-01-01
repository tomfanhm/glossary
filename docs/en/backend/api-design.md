---
title: "API Design & Resilience"
domain: backend
topic: api-design
lang: en
tags:
  - backend
  - api-design
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/backend/api-design.md) | [日本語](../../ja/backend/api-design.md)

# API Design & Resilience

> **Backend** — Essential backend patterns for building reliable, scalable, and fault-tolerant HTTP APIs and integrations.

## Terms on This Page

- [Idempotency](#idempotency)
- [Rate Limiting](#rate-limiting)
- [Cursor Pagination](#cursor-pagination)
- [Webhook](#webhook)
- [Circuit Breaker](#circuit-breaker)

---

## Idempotency

Guarantee that repeating the same API request multiple times produces the same server state as executing it once, preventing duplicate side effects on retries.

**Prompt Example:**

```text
Make `POST /v1/charges` idempotent by requiring an `Idempotency-Key` header, storing the response payload for 24 hours, and returning the cached result on duplicate keys.
```

**Tags:** `backend` `api` `reliability`

**Related Terms:** [Webhook](./api-design.md#webhook) · [Optimistic UI](../frontend/performance.md#optimistic-ui)

---

## Rate Limiting

Cap how many requests a client or token can make within a time window to protect backend services from abuse and traffic spikes.

**Prompt Example:**

```text
Add token-bucket rate limiting middleware to the public API (100 requests per minute per API key) and return HTTP 429 with a `Retry-After` header when exceeded.
```

**Tags:** `backend` `api` `resilience`

**Related Terms:** [Circuit Breaker](./api-design.md#circuit-breaker) · [Debounce](../frontend/performance.md#debounce)

---

## Cursor Pagination

Paginate large, frequently changing datasets using an opaque pointer to the last seen record instead of numeric page offsets, preventing skipped or duplicated items.

**Prompt Example:**

```text
Replace offset pagination on `GET /v1/events` with cursor pagination using an opaque base64 cursor based on `(created_at, id)` and return `next_cursor` and `has_more`.
```

**Tags:** `backend` `api` `database`

**Related Terms:** [Virtual Scrolling](../frontend/performance.md#virtual-scrolling) · [Idempotency](./api-design.md#idempotency)

---

## Webhook

An HTTP callback triggered automatically by one system to push real-time event notifications to another system's URL, eliminating constant polling.

**Prompt Example:**

```text
Implement a webhook receiver endpoint at `POST /webhooks/stripe` that verifies the HMAC signature header, processes events idempotently, and returns 200 quickly before async handling.
```

**Tags:** `backend` `api` `event-driven`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Circuit Breaker](./api-design.md#circuit-breaker)

---

## Circuit Breaker

A fault-tolerance wrapper that temporarily stops calling a failing downstream dependency so the system can fail fast and recover instead of cascading outages.

**Prompt Example:**

```text
Wrap the external payment gateway client in a circuit breaker that opens after 5 consecutive failures, stays open for 30 seconds, and probes recovery in half-open state.
```

**Tags:** `backend` `resilience` `distributed-systems`

**Related Terms:** [Rate Limiting](./api-design.md#rate-limiting) · [Webhook](./api-design.md#webhook)
