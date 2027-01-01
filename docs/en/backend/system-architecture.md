---
title: "System Architecture & Distributed Messaging"
domain: backend
topic: system-architecture
lang: en
tags:
  - backend
  - system-architecture
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/backend/system-architecture.md) | [日本語](../../ja/backend/system-architecture.md)

# System Architecture & Distributed Messaging

> **Backend** — Production architecture patterns for reliable event-driven messaging, caching, modular boundaries, and incremental system evolution.

## Terms on This Page

- [Transactional Outbox Pattern](#transactional-outbox-pattern)
- [Transactional Inbox Pattern](#transactional-inbox-pattern)
- [Saga Pattern (Orchestration & Choreography)](#saga-pattern-orchestration-choreography)
- [CQRS (Command Query Responsibility Segregation)](#cqrs-command-query-responsibility-segregation)
- [Event Sourcing](#event-sourcing)
- [Dead-Letter Queue (DLQ)](#dead-letter-queue-dlq)
- [Change Data Capture (CDC)](#change-data-capture-cdc)
- [Hexagonal Architecture (Ports & Adapters)](#hexagonal-architecture-ports-adapters)
- [DDD Aggregate Root & Invariant Boundary](#ddd-aggregate-root-invariant-boundary)
- [Strangler Fig Pattern](#strangler-fig-pattern)
- [Cache-Aside (Lazy Loading)](#cache-aside-lazy-loading)
- [Write-Through & Write-Behind Caching](#write-through-write-behind-caching)
- [Cache Stampede Prevention](#cache-stampede-prevention)
- [Modular Monolith](#modular-monolith)
- [Event-Driven Fan-Out (Pub/Sub)](#event-driven-fan-out-pubsub)
- [Competing Consumers Pattern](#competing-consumers-pattern)
- [At-Least-Once Delivery & Idempotent Consumer](#at-least-once-delivery-idempotent-consumer)
- [Anti-Corruption Layer (ACL)](#anti-corruption-layer-acl)
- [Dual-Write Inconsistency Anti-Pattern](#dual-write-inconsistency-anti-pattern)
- [Distributed Monolith Anti-Pattern](#distributed-monolith-anti-pattern)
- [Cache Penetration & Cache Avalanche](#cache-penetration-cache-avalanche)
- [Out-of-Order Event Delivery & Stale Overwrite](#out-of-order-event-delivery-stale-overwrite)

---

## Transactional Outbox Pattern

Persist domain state changes and outbound domain events in an `outbox_events` table within the same local database transaction, then relay them asynchronously to a message broker to eliminate dual-write inconsistency.

**Prompt Example:**

```text
Implement the transactional outbox pattern for order placement: insert the order and an `outbox_events` row in the same SQL transaction, and add a background relay worker using `FOR UPDATE SKIP LOCKED` to publish to Kafka.
```

**Tags:** `backend` `architecture` `event-driven` `reliability`

**Related Terms:** [Transactional Inbox Pattern](./system-architecture.md#transactional-inbox-pattern) · [Change Data Capture (CDC)](./system-architecture.md#change-data-capture-cdc) · [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked)

---

## Transactional Inbox Pattern

Record incoming message IDs in a `processed_messages` table with a unique constraint inside the same database transaction as the handler's state update, guaranteeing exactly-once side effects over at-least-once queues.

**Prompt Example:**

```text
Add a transactional inbox to the billing event consumer: insert `(message_id, consumer_name)` into `inbox_messages` using `ON CONFLICT DO NOTHING` inside the same transaction as the invoice update, skipping duplicates cleanly.
```

**Tags:** `backend` `architecture` `event-driven` `reliability`

**Related Terms:** [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Idempotency](./api-design.md#idempotency) · [Atomic Upsert (ON CONFLICT / MERGE)](./database-modeling.md#atomic-upsert-on-conflict-merge) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing)

---

## Saga Pattern (Orchestration & Choreography)

Coordinate multi-service business workflows as a sequence of local transactions where each step defines an explicit compensating action to undo prior effects if a downstream step fails.

**Prompt Example:**

```text
Implement an orchestrated Checkout Saga with persisted state transitions (`RESERVE_INVENTORY` -> `CAPTURE_PAYMENT` -> `CREATE_SHIPMENT`) and idempotent compensating actions (`RELEASE_INVENTORY`, `REFUND_PAYMENT`) on failure.
```

**Tags:** `backend` `architecture` `distributed-systems`

**Related Terms:** [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [Idempotency](./api-design.md#idempotency) · [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [Durable Agent Execution](../ai-engineering/agent-workflows.md#durable-agent-execution)

---

## CQRS (Command Query Responsibility Segregation)

Separate write models (commands enforcing business invariants on normalized tables) from read models (denormalized projections optimized for specific queries), allowing independent scaling and schema design.

**Prompt Example:**

```text
Refactor the order service using CQRS: keep normalized write repositories for `PlaceOrder` and `CancelOrder` commands, and project order events into a denormalized `order_search_views` read model for dashboard queries.
```

**Tags:** `backend` `architecture` `scalability`

**Related Terms:** [Event Sourcing](./system-architecture.md#event-sourcing) · [Materialized View](./database-modeling.md#materialized-view) · [Read Replica Routing & Lag Handling](./database-modeling.md#read-replica-routing-lag-handling)

---

## Event Sourcing

Persist every state transition as an immutable sequence of domain events in an append-only event stream, deriving current state by replaying events (with periodic snapshots) and using expected stream versions for concurrency control.

**Prompt Example:**

```text
Implement an event-sourced `Subscription` aggregate backed by an `event_store(stream_id, version, event_type, payload, occurred_at)` table with a unique `(stream_id, version)` constraint for optimistic concurrency and snapshot support every 100 events.
```

**Tags:** `backend` `architecture` `event-driven`

**Related Terms:** [CQRS (Command Query Responsibility Segregation)](./system-architecture.md#cqrs-command-query-responsibility-segregation) · [Append-Only Audit Log](./database-modeling.md#append-only-audit-log) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Command Pattern for Input & Replays](../game-dev/mechanics.md#command-pattern-for-input-replays)

---

## Dead-Letter Queue (DLQ)

A secondary queue where messages that repeatedly fail processing or exceed retry limits are routed with error metadata, preventing poison messages from blocking healthy traffic while enabling inspection and replay.

**Prompt Example:**

```text
Configure the `order-events` consumer to route messages to `order-events.dlq` after 5 failed attempts with failure headers (`x-error-reason`, `x-original-topic`, `x-attempt-count`), and add a CLI replay command for inspected DLQ messages.
```

**Tags:** `backend` `architecture` `messaging` `resilience`

**Related Terms:** [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Saga Pattern (Orchestration & Choreography)](./system-architecture.md#saga-pattern-orchestration-choreography)

---

## Change Data Capture (CDC)

Stream committed row-level inserts, updates, and deletes directly from the database write-ahead log (WAL/binlog) via connectors like Debezium into search indexes, caches, or analytics pipelines without polling queries.

**Prompt Example:**

```text
Design a Debezium PostgreSQL CDC pipeline that tails our `outbox_events` table via logical replication (`pgoutput`), transforms payloads with the Outbox Event Router SMT, and publishes schema-validated events to Kafka.
```

**Tags:** `backend` `architecture` `database` `event-driven`

**Related Terms:** [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [CQRS (Command Query Responsibility Segregation)](./system-architecture.md#cqrs-command-query-responsibility-segregation) · [Event-Driven Fan-Out (Pub/Sub)](./system-architecture.md#event-driven-fan-out-pubsub)

---

## Hexagonal Architecture (Ports & Adapters)

Isolate core business logic from frameworks, databases, and external APIs by defining technology-agnostic Port interfaces in the domain layer and implementing swappable Adapters at the edges.

**Prompt Example:**

```text
Structure the billing module with Hexagonal Architecture: keep pure domain logic and `PaymentGatewayPort` / `InvoiceRepositoryPort` interfaces inside `domain/`, and place HTTP controllers, Postgres repositories, and Stripe clients in `adapters/`.
```

**Tags:** `backend` `architecture` `maintainability`

**Related Terms:** [Modular Monolith](./system-architecture.md#modular-monolith) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Anti-Corruption Layer (ACL)](./system-architecture.md#anti-corruption-layer-acl) · [Test Seam](../testing/test-doubles-and-isolation.md#test-seam)

---

## DDD Aggregate Root & Invariant Boundary

Group closely related domain entities under a single Aggregate Root that owns all state mutations and enforces business invariants atomically within one transaction boundary, referencing other aggregates by ID only.

**Prompt Example:**

```text
Model `Order` as a DDD Aggregate Root that encapsulates `OrderLine` mutations, enforces invariants (non-empty lines, immutable after shipment, positive totals), and references `CustomerId` and `ProductId` by ID rather than object graphs.
```

**Tags:** `backend` `architecture` `domain-modeling`

**Related Terms:** [Hexagonal Architecture (Ports & Adapters)](./system-architecture.md#hexagonal-architecture-ports-adapters) · [Event Sourcing](./system-architecture.md#event-sourcing) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Sociable Unit Test](../testing/test-architecture.md#sociable-unit-test)

---

## Strangler Fig Pattern

Incrementally replace a legacy monolith by placing a routing facade in front of it and migrating individual routes or capabilities to new services one slice at a time—often validated with shadow traffic—until the old system can be retired.

**Prompt Example:**

```text
Set up a Strangler Fig reverse-proxy router in front of the legacy PHP monolith that routes `/v2/pricing/*` to the new Node service behind a percentage feature flag while shadowing read requests to compare responses.
```

**Tags:** `backend` `architecture` `migration`

**Related Terms:** [Anti-Corruption Layer (ACL)](./system-architecture.md#anti-corruption-layer-acl) · [Modular Monolith](./system-architecture.md#modular-monolith) · [Expand-and-Contract Migration](./database-modeling.md#expand-and-contract-migration) · [Traffic Shadowing](../devops/deployment-and-release.md#traffic-shadowing) · [Canary Release](../devops/deployment-and-release.md#canary-release)

---

## Cache-Aside (Lazy Loading)

Application code checks the cache first, falls back to the database on a miss, populates the cache with a bounded TTL, and explicitly invalidates the cache key after database writes.

**Prompt Example:**

```text
Implement cache-aside for `getProductById(id)` using Redis with a 5-minute TTL plus 10% jitter, explicit cache key invalidation on `updateProduct`, and graceful fallback to Postgres if Redis is unreachable.
```

**Tags:** `backend` `architecture` `caching` `performance`

**Related Terms:** [Write-Through & Write-Behind Caching](./system-architecture.md#write-through-write-behind-caching) · [Cache Stampede Prevention](./system-architecture.md#cache-stampede-prevention) · [Request Coalescing (Singleflight)](./api-design.md#request-coalescing-singleflight) · [Stale-While-Revalidate (SWR)](../frontend/state-and-data-fetching.md#stale-while-revalidate-swr) · [Semantic Caching](../ai-engineering/llm-integration.md#semantic-caching) · [Web Cache Poisoning & Cache Deception](../security/failure-modes-and-anti-patterns.md#web-cache-poisoning-cache-deception)

---

## Write-Through & Write-Behind Caching

Two write-side caching strategies—Write-Through updates cache and database synchronously for immediate read consistency, while Write-Behind buffers hot writes in cache/memory and flushes batched updates asynchronously for high write throughput.

**Prompt Example:**

```text
Implement write-behind buffering for high-frequency `view_count` increments using Redis counters that flush batched `INSERT ... ON CONFLICT DO UPDATE` deltas to PostgreSQL every 10 seconds with crash-safe key swapping.
```

**Tags:** `backend` `architecture` `caching` `performance`

**Related Terms:** [Cache-Aside (Lazy Loading)](./system-architecture.md#cache-aside-lazy-loading) · [Cache Stampede Prevention](./system-architecture.md#cache-stampede-prevention) · [Atomic Upsert (ON CONFLICT / MERGE)](./database-modeling.md#atomic-upsert-on-conflict-merge)

---

## Cache Stampede Prevention

Prevent thousands of concurrent requests from hitting the database simultaneously when a hot cache key expires, using TTL jitter, singleflight coalescing, or probabilistic early recomputation (XFetch).

**Prompt Example:**

```text
Harden our Redis cache wrapper against cache stampedes by adding +/-15% TTL jitter, in-process singleflight deduplication, and stale-while-revalidate background refresh for hot keys.
```

**Tags:** `backend` `architecture` `caching` `resilience`

**Related Terms:** [Cache-Aside (Lazy Loading)](./system-architecture.md#cache-aside-lazy-loading) · [Request Coalescing (Singleflight)](./api-design.md#request-coalescing-singleflight) · [Rate Limiting](./api-design.md#rate-limiting) · [Autoscaler Thundering Herd & Cold-Start Oscillation](../devops/failure-modes-and-anti-patterns.md#autoscaler-thundering-herd-cold-start-oscillation)

---

## Modular Monolith

Structure a single deployable backend into strictly isolated business modules with explicit public facades, private internal tables/types, and lint-enforced import boundaries—getting clean decoupling without distributed-system overhead.

**Prompt Example:**

```text
Organize `src/modules/{billing,inventory,orders}` as a modular monolith where cross-module imports may only reference each module's `index.ts` public API and add an ESLint/dependency-cruiser rule blocking deep internal imports.
```

**Tags:** `backend` `architecture` `maintainability`

**Related Terms:** [Hexagonal Architecture (Ports & Adapters)](./system-architecture.md#hexagonal-architecture-ports-adapters) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Strangler Fig Pattern](./system-architecture.md#strangler-fig-pattern) · [Sociable Unit Test](../testing/test-architecture.md#sociable-unit-test)

---

## Event-Driven Fan-Out (Pub/Sub)

Publish a domain event once to a topic so multiple independent subscribers (email, analytics, search indexing, webhooks) each receive their own isolated copy in parallel without coupling the producer to downstream consumers.

**Prompt Example:**

```text
Decouple `OrderPaid` side effects using pub/sub fan-out: publish one versioned `order.paid.v1` event from the checkout service and bind separate queues for receipt emails, loyalty points, and warehouse fulfillment.
```

**Tags:** `backend` `architecture` `event-driven` `messaging`

**Related Terms:** [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [Webhook](./api-design.md#webhook) · [Unbounded Agentic Fan-Out (Token & Cost Explosion)](../ai-engineering/failure-modes-and-anti-patterns.md#unbounded-agentic-fan-out-token-cost-explosion)

---

## Competing Consumers Pattern

Run multiple stateless worker instances reading concurrently from the same queue or consumer group partition set so message throughput scales horizontally while each message is processed by only one worker at a time.

**Prompt Example:**

```text
Refactor the PDF-generation worker for the competing consumers pattern with configurable prefetch count, visibility timeout extension for long jobs, and partition-key ordering per `account_id`.
```

**Tags:** `backend` `architecture` `messaging` `scalability`

**Related Terms:** [Event-Driven Fan-Out (Pub/Sub)](./system-architecture.md#event-driven-fan-out-pubsub) · [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Multi-Tenant Isolation](../security/authentication-and-access-control.md#multi-tenant-isolation) · [Horizontal Pod Autoscaler (HPA)](../devops/containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Batch Inference API](../ai-engineering/llm-integration.md#batch-inference-api)

---

## At-Least-Once Delivery & Idempotent Consumer

Design message consumers assuming brokers will redeliver messages after network glitches or crashes—acknowledge messages only after durable persistence and make every handler safe to execute multiple times.

**Prompt Example:**

```text
Audit our SQS/Kafka consumers for at-least-once delivery safety: move message acknowledgement strictly after DB commit, enforce idempotent state transitions, and add a unit test that replays the same message twice.
```

**Tags:** `backend` `architecture` `messaging` `reliability`

**Related Terms:** [Transactional Inbox Pattern](./system-architecture.md#transactional-inbox-pattern) · [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [Idempotency](./api-design.md#idempotency) · [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing)

---

## Anti-Corruption Layer (ACL)

A dedicated translation boundary that maps messy external APIs, webhook payloads, or legacy database schemas into your clean internal domain types so third-party quirks never leak across the codebase.

**Prompt Example:**

```text
Create an Anti-Corruption Layer in `integrations/erp/acl.ts` that validates and translates the legacy ERP's XML status codes and flat payloads into our strongly typed `FulfillmentStatus` domain model.
```

**Tags:** `backend` `architecture` `domain-modeling`

**Related Terms:** [Hexagonal Architecture (Ports & Adapters)](./system-architecture.md#hexagonal-architecture-ports-adapters) · [Strangler Fig Pattern](./system-architecture.md#strangler-fig-pattern) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary)

---

## Dual-Write Inconsistency Anti-Pattern

Writing sequentially to two independent stateful systems (such as PostgreSQL + Kafka or DB + Elasticsearch) in application code without atomic coordination, so a crash or transient network failure between writes leaves the two stores permanently diverged.

**Prompt Example:**

```text
Audit `CheckoutService` for the dual-write inconsistency anti-pattern: remove the direct `kafka.publish()` call after `db.commit()` and replace it with a transactional outbox table or Debezium CDC stream.
```

**Tags:** `backend` `architecture` `distributed-systems` `anti-pattern`

**Related Terms:** [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [Change Data Capture (CDC)](./system-architecture.md#change-data-capture-cdc) · [Cache-Aside (Lazy Loading)](./system-architecture.md#cache-aside-lazy-loading) · [Saga Pattern (Orchestration & Choreography)](./system-architecture.md#saga-pattern-orchestration-choreography)

---

## Distributed Monolith Anti-Pattern

Splitting a system into network-separated microservices that remain tightly coupled through synchronous RPC call chains, shared database tables, or lockstep releases—paying full distributed-systems latency and failure costs without independent deployability.

**Prompt Example:**

```text
Refactor our `orders`, `pricing`, and `inventory` services to eliminate distributed monolith coupling: stop cross-service SQL joins against shared tables, replace synchronous RPC fan-out with domain events, or consolidate tightly coupled modules into a modular monolith.
```

**Tags:** `backend` `architecture` `microservices` `anti-pattern`

**Related Terms:** [Modular Monolith](./system-architecture.md#modular-monolith) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Anti-Corruption Layer (ACL)](./system-architecture.md#anti-corruption-layer-acl) · [Strangler Fig Pattern](./system-architecture.md#strangler-fig-pattern)

---

## Cache Penetration & Cache Avalanche

Two cache failure modes beyond single-key stampedes: Cache Penetration occurs when repeated lookups for non-existent keys bypass the cache and hammer the database (fixed with negative caching or Bloom filters), while Cache Avalanche occurs when huge batches of keys share an identical TTL and expire simultaneously (fixed with TTL jitter).

**Prompt Example:**

```text
Harden our Redis product cache against cache penetration and cache avalanche: store short-lived negative tombstones (`NOT_FOUND`, 60s TTL) for missing SKUs and add ±15% random jitter to every cache entry's TTL.
```

**Tags:** `backend` `caching` `resilience` `failure-mode`

**Related Terms:** [Cache Stampede Prevention](./system-architecture.md#cache-stampede-prevention) · [Cache-Aside (Lazy Loading)](./system-architecture.md#cache-aside-lazy-loading) · [Exponential Backoff with Jitter](./concurrency-resilience.md#exponential-backoff-with-jitter) · [Rate Limiting](./api-design.md#rate-limiting) · [Autoscaler Thundering Herd & Cold-Start Oscillation](../devops/failure-modes-and-anti-patterns.md#autoscaler-thundering-herd-cold-start-oscillation) · [Semantic Cache False Hit](../ai-engineering/failure-modes-and-anti-patterns.md#semantic-cache-false-hit)

---

## Out-of-Order Event Delivery & Stale Overwrite

A messaging edge case where retries, network jitter, or parallel consumers deliver an older state-change event after a newer one—causing naive consumers to overwrite fresh state with stale data unless guarded by monotonic version checks (`WHERE version < :event_version`).

**Prompt Example:**

```text
Protect our order projection consumer from out-of-order event delivery and stale overwrites: include a monotonic `aggregate_version` on every event and make the SQL update conditional on `WHERE last_applied_version < $event_version`.
```

**Tags:** `backend` `event-driven` `distributed-systems` `edge-case`

**Related Terms:** [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Transactional Inbox Pattern](./system-architecture.md#transactional-inbox-pattern) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Event-Driven Fan-Out (Pub/Sub)](./system-architecture.md#event-driven-fan-out-pubsub) · [Simulation Desync (Non-Determinism Drift)](../game-dev/failure-modes.md#simulation-desync-non-determinism-drift)
