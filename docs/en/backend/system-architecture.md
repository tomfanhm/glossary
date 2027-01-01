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
- [Ambassador Pattern](#ambassador-pattern)
- [Claim-Check Pattern](#claim-check-pattern)
- [Compensating Transaction Pattern](#compensating-transaction-pattern)
- [Compute Resource Consolidation Pattern](#compute-resource-consolidation-pattern)
- [Deployment Stamps Pattern](#deployment-stamps-pattern)
- [External Configuration Store Pattern](#external-configuration-store-pattern)
- [Geode Pattern](#geode-pattern)
- [Messaging Bridge Pattern](#messaging-bridge-pattern)
- [Pipes and Filters Pattern](#pipes-and-filters-pattern)
- [Quarantine Pattern](#quarantine-pattern)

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

**Related Terms:** [Event Sourcing](./system-architecture.md#event-sourcing) · [Materialized View](./database-modeling.md#materialized-view) · [Read Replica Routing & Lag Handling](./database-modeling.md#read-replica-routing-lag-handling) · [Double-Buffered Simulation State](../game-dev/engine-architecture.md#double-buffered-simulation-state)

---

## Event Sourcing

Persist every state transition as an immutable sequence of domain events in an append-only event stream, deriving current state by replaying events (with periodic snapshots) and using expected stream versions for concurrency control.

**Prompt Example:**

```text
Implement an event-sourced `Subscription` aggregate backed by an `event_store(stream_id, version, event_type, payload, occurred_at)` table with a unique `(stream_id, version)` constraint for optimistic concurrency and snapshot support every 100 events.
```

**Tags:** `backend` `architecture` `event-driven`

**Related Terms:** [CQRS (Command Query Responsibility Segregation)](./system-architecture.md#cqrs-command-query-responsibility-segregation) · [Append-Only Audit Log](./database-modeling.md#append-only-audit-log) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Command Pattern for Input & Replays](../game-dev/mechanics.md#command-pattern-for-input-replays) · [Hybrid State Synchronization (Input + Authoritative Correction)](../game-dev/networking.md#hybrid-state-synchronization-input-authoritative-correction)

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

**Related Terms:** [Modular Monolith](./system-architecture.md#modular-monolith) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Anti-Corruption Layer (ACL)](./system-architecture.md#anti-corruption-layer-acl) · [Test Seam](../testing/test-doubles-and-isolation.md#test-seam) · [Subcutaneous Test](../testing/test-architecture.md#subcutaneous-test) · [Humble Object Pattern](../testing/test-architecture.md#humble-object-pattern) · [Service Locator with Null Service](../game-dev/engine-architecture.md#service-locator-with-null-service)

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

**Related Terms:** [Write-Through & Write-Behind Caching](./system-architecture.md#write-through-write-behind-caching) · [Cache Stampede Prevention](./system-architecture.md#cache-stampede-prevention) · [Request Coalescing (Singleflight)](./api-design.md#request-coalescing-singleflight) · [Stale-While-Revalidate (SWR)](../frontend/state-and-data-fetching.md#stale-while-revalidate-swr) · [Semantic Caching](../ai-engineering/llm-integration.md#semantic-caching) · [Web Cache Poisoning & Cache Deception](../security/failure-modes-and-anti-patterns.md#web-cache-poisoning-cache-deception) · [Stateless Share-Nothing Process Architecture](../devops/containers-and-orchestration.md#stateless-share-nothing-process-architecture) · [Sticky-Session & Local-Disk State Coupling (Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#sticky-session-local-disk-state-coupling-anti-pattern) · [Just-in-Time Context Retrieval](../ai-engineering/rag-and-retrieval.md#just-in-time-context-retrieval) · [Incremental Static Regeneration (ISR)](../frontend/rendering-and-architecture.md#incremental-static-regeneration-isr)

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

**Related Terms:** [Hexagonal Architecture (Ports & Adapters)](./system-architecture.md#hexagonal-architecture-ports-adapters) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Strangler Fig Pattern](./system-architecture.md#strangler-fig-pattern) · [Sociable Unit Test](../testing/test-architecture.md#sociable-unit-test) · [Component Test](../testing/test-architecture.md#component-test)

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

**Related Terms:** [Transactional Inbox Pattern](./system-architecture.md#transactional-inbox-pattern) · [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [Idempotency](./api-design.md#idempotency) · [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing) · [Ack Bitfield & Sequence Wraparound](../game-dev/networking.md#ack-bitfield-sequence-wraparound)

---

## Anti-Corruption Layer (ACL)

A dedicated translation boundary that maps messy external APIs, webhook payloads, or legacy database schemas into your clean internal domain types so third-party quirks never leak across the codebase.

**Prompt Example:**

```text
Create an Anti-Corruption Layer in `integrations/erp/acl.ts` that validates and translates the legacy ERP's XML status codes and flat payloads into our strongly typed `FulfillmentStatus` domain model.
```

**Tags:** `backend` `architecture` `domain-modeling`

**Related Terms:** [Hexagonal Architecture (Ports & Adapters)](./system-architecture.md#hexagonal-architecture-ports-adapters) · [Strangler Fig Pattern](./system-architecture.md#strangler-fig-pattern) · [DDD Aggregate Root & Invariant Boundary](./system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Self-Initializing Fake](../testing/test-doubles-and-isolation.md#self-initializing-fake)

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

**Related Terms:** [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Transactional Inbox Pattern](./system-architecture.md#transactional-inbox-pattern) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Event-Driven Fan-Out (Pub/Sub)](./system-architecture.md#event-driven-fan-out-pubsub) · [Simulation Desync (Non-Determinism Drift)](../game-dev/failure-modes.md#simulation-desync-non-determinism-drift) · [Fixed-Size Packet Sequence Buffer](../game-dev/networking.md#fixed-size-packet-sequence-buffer)

---

## Ambassador Pattern

Offload outbound network concerns—such as retries, circuit breaking, mTLS, service discovery, and telemetry—into a co-located out-of-process proxy helper so legacy or polyglot services gain consistent resilience without language-specific SDKs.

**Prompt Example:**

```text
Add an Envoy ambassador proxy alongside our legacy PHP billing worker so all outbound calls to the payment API automatically get mTLS, exponential backoff retries on 503s, and OpenTelemetry tracing without modifying PHP code.
```

**Tags:** `backend` `architecture` `resilience` `distributed-systems`

**Related Terms:** [Sidecar Pattern](../devops/containers-and-orchestration.md#sidecar-pattern) · [Circuit Breaker](./api-design.md#circuit-breaker) · [Exponential Backoff with Jitter](./concurrency-resilience.md#exponential-backoff-with-jitter) · [Gateway Offloading Pattern](./api-design.md#gateway-offloading-pattern) · [Anti-Corruption Layer (ACL)](./system-architecture.md#anti-corruption-layer-acl) · [Service Mesh (Control Plane & Data Plane)](../devops/containers-and-orchestration.md#service-mesh-control-plane-data-plane)

---

## Claim-Check Pattern

Store oversized message payloads in an external blob or object store and publish only a lightweight reference token (the claim check) through the message broker, preventing broker size-limit failures and consumer memory bloat.

**Prompt Example:**

```text
Apply the claim-check pattern to our PDF invoice pipeline: upload the raw PDF to S3 first, publish only `{ invoiceId, s3Uri, sha256 }` to Kafka, and have downstream workers fetch the blob on demand and delete expired artifacts via lifecycle rules.
```

**Tags:** `backend` `architecture` `event-driven` `performance`

**Related Terms:** [Valet Key Pattern](./api-design.md#valet-key-pattern) · [Event-Driven Fan-Out (Pub/Sub)](./system-architecture.md#event-driven-fan-out-pubsub) · [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Queue-Based Load Leveling Pattern](./concurrency-resilience.md#queue-based-load-leveling-pattern) · [Unbounded Collection & Payload Amplification](./api-design.md#unbounded-collection-payload-amplification) · [Secure File Upload Validation & Sandboxing](../security/web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [Envelope Encryption with KMS](../security/cryptography-and-secrets.md#envelope-encryption-with-kms) · [Artifact Pass-by-Reference](../ai-engineering/agent-workflows.md#artifact-pass-by-reference)

---

## Compensating Transaction Pattern

Undo previously committed steps of an eventually consistent distributed operation by executing explicit, idempotent inverse business actions rather than relying on ACID rollbacks, while preserving an immutable audit trail of both the original and reversal steps.

**Prompt Example:**

```text
Implement idempotent compensating transactions for our flight-and-hotel booking workflow: if hotel confirmation fails after flight ticketing succeeds, record a `REFUND_REVERSAL` ledger entry and call the airline cancellation API with the original `booking_id`.
```

**Tags:** `backend` `architecture` `distributed-systems` `reliability`

**Related Terms:** [Saga Pattern (Orchestration & Choreography)](./system-architecture.md#saga-pattern-orchestration-choreography) · [Scheduler Agent Supervisor Pattern](./concurrency-resilience.md#scheduler-agent-supervisor-pattern) · [Idempotency](./api-design.md#idempotency) · [Append-Only Audit Log](./database-modeling.md#append-only-audit-log) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling)

---

## Compute Resource Consolidation Pattern

Co-locate multiple low-utilization or complementary background tasks within a single compute unit or process to cut idle infrastructure costs, cold-start overhead, and network serialization while isolating failure domains with internal worker pools.

**Prompt Example:**

```text
Apply compute resource consolidation to our five low-volume cron microservices: merge them into a single worker deployment with separate bounded concurrency pools and per-job Prometheus metrics so we cut idle pod overhead without losing fault isolation.
```

**Tags:** `backend` `architecture` `performance`

**Related Terms:** [Modular Monolith](./system-architecture.md#modular-monolith) · [Distributed Monolith Anti-Pattern](./system-architecture.md#distributed-monolith-anti-pattern) · [Bulkhead Isolation Pattern](./concurrency-resilience.md#bulkhead-isolation-pattern) · [Bounded Worker Pool (Semaphore Concurrency)](./concurrency-resilience.md#bounded-worker-pool-semaphore-concurrency) · [Resource Requests and Limits](../devops/containers-and-orchestration.md#resource-requests-and-limits) · [Horizontal Pod Autoscaler (HPA)](../devops/containers-and-orchestration.md#horizontal-pod-autoscaler-hpa)

---

## Deployment Stamps Pattern

Replicate independent, self-contained copies (stamps or cells) of an entire application stack—each serving a bounded subset of tenants or regions—to scale horizontally past single-cluster limits, satisfy data residency, and cap blast radius.

**Prompt Example:**

```text
Design a deployment stamps (cell-based) architecture for our B2B SaaS: provision each stamp with its own API cluster, queue, and Postgres instance capped at 500 tenants, fronted by a global tenant-to-stamp routing table.
```

**Tags:** `backend` `architecture` `scalability` `distributed-systems`

**Related Terms:** [Multi-Tenant Isolation](../security/authentication-and-access-control.md#multi-tenant-isolation) · [Horizontal Sharding Pattern](./database-modeling.md#horizontal-sharding-pattern) · [Geode Pattern](./system-architecture.md#geode-pattern) · [Bulkhead Isolation Pattern](./concurrency-resilience.md#bulkhead-isolation-pattern) · [Gateway Routing Pattern](./api-design.md#gateway-routing-pattern) · [Infrastructure as Code (IaC)](../devops/deployment-and-release.md#infrastructure-as-code-iac) · [Immutable Infrastructure](../devops/deployment-and-release.md#immutable-infrastructure)

---

## External Configuration Store Pattern

Move non-secret runtime configuration out of application deployment packages into a centralized, versioned configuration store with local caching and live reload so settings update across fleets without rebuilding or redeploying binaries.

**Prompt Example:**

```text
Migrate hardcoded timeout and rate-limit thresholds to an external configuration store: load versioned JSON config at startup, watch for push/poll updates every 30s with schema validation, and fall back to the last-known-good local cache if the store is unreachable.
```

**Tags:** `backend` `architecture` `reliability`

**Related Terms:** [Feature Flags](../devops/deployment-and-release.md#feature-flags) · [Runtime Secrets Injection](../security/cryptography-and-secrets.md#runtime-secrets-injection) · [Snowflake Server & Configuration Drift (Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#snowflake-server-configuration-drift-anti-pattern) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment) · [Environment-Injected Configuration (12-Factor Config)](../devops/deployment-and-release.md#environment-injected-configuration-12-factor-config) · [Infrastructure Drift Detection](../devops/deployment-and-release.md#infrastructure-drift-detection) · [Backing Services as Attached Resources](../devops/deployment-and-release.md#backing-services-as-attached-resources)

---

## Geode Pattern

Deploy stateless backend services into geographically distributed active-active nodes (geodes) backed by a globally replicated data store so every user request is served from the nearest region with low latency and zero single-region failover downtime.

**Prompt Example:**

```text
Design an active-active geode architecture across `us-east`, `eu-west`, and `ap-northeast`: route users via Anycast/GeoDNS to the nearest stateless API geode backed by a multi-region replicated database with explicit conflict-resolution rules.
```

**Tags:** `backend` `architecture` `distributed-systems` `scalability`

**Related Terms:** [Deployment Stamps Pattern](./system-architecture.md#deployment-stamps-pattern) · [Horizontal Sharding Pattern](./database-modeling.md#horizontal-sharding-pattern) · [Read Replica Routing & Lag Handling](./database-modeling.md#read-replica-routing-lag-handling) · [Gateway Routing Pattern](./api-design.md#gateway-routing-pattern) · [Dynamic Service Discovery & Endpoint Resolution](../devops/containers-and-orchestration.md#dynamic-service-discovery-endpoint-resolution) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment)

---

## Messaging Bridge Pattern

Connect disparate systems running on incompatible message brokers (such as legacy JMS and cloud Kafka or SQS) using a dedicated bridge component that translates envelopes, schemas, and acknowledgment semantics while preserving idempotency and loop prevention.

**Prompt Example:**

```text
Build a messaging bridge between our legacy RabbitMQ order exchange and Kafka `orders.v2`: translate headers and Avro schemas, commit RabbitMQ acks only after Kafka producer confirmation, and stamp a `x-bridge-origin` header to prevent echo loops.
```

**Tags:** `backend` `architecture` `event-driven` `distributed-systems`

**Related Terms:** [Anti-Corruption Layer (ACL)](./system-architecture.md#anti-corruption-layer-acl) · [Strangler Fig Pattern](./system-architecture.md#strangler-fig-pattern) · [Transactional Outbox Pattern](./system-architecture.md#transactional-outbox-pattern) · [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Event-Driven Fan-Out (Pub/Sub)](./system-architecture.md#event-driven-fan-out-pubsub)

---

## Pipes and Filters Pattern

Decompose a complex multi-stage data processing workflow into independent, stateless filter stages connected by asynchronous pipes (queues or streams) so each stage can be scaled, reordered, retried, or replaced independently.

**Prompt Example:**

```text
Refactor our monolithic media ingestion job into a pipes-and-filters pipeline: split into stateless `validate -> transcode -> watermark -> publish` filter workers linked by durable queues so CPU-heavy transcode workers scale independently.
```

**Tags:** `backend` `architecture` `event-driven` `scalability`

**Related Terms:** [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Queue-Based Load Leveling Pattern](./concurrency-resilience.md#queue-based-load-leveling-pattern) · [Backpressure](./concurrency-resilience.md#backpressure) · [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [Claim-Check Pattern](./system-architecture.md#claim-check-pattern) · [Programmatic Tool Calling](../ai-engineering/agent-workflows.md#programmatic-tool-calling) · [Deterministic Logic Offloading](../ai-engineering/llm-integration.md#deterministic-logic-offloading)

---

## Quarantine Pattern

Route untrusted external artifacts—such as user uploads, third-party datasets, or imported packages—into an isolated staging zone for asynchronous malware scanning, schema verification, and policy checks before promoting vetted items into trusted production stores.

**Prompt Example:**

```text
Implement the quarantine pattern for user document uploads: land pre-signed uploads in an isolated `uploads-quarantine` bucket with zero public read access, run an async antivirus and MIME-sniffer worker, and atomically move only clean files to `uploads-verified`.
```

**Tags:** `backend` `architecture` `security` `reliability`

**Related Terms:** [Secure File Upload Validation & Sandboxing](../security/web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [Sandboxed Untrusted Code Execution](../security/hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Valet Key Pattern](./api-design.md#valet-key-pattern) · [Defense in Depth](../security/hardening-and-supply-chain.md#defense-in-depth) · [Pipes and Filters Pattern](./system-architecture.md#pipes-and-filters-pattern) · [Server-Side Document & Media Renderer Sandboxing](../security/hardening-and-supply-chain.md#server-side-document-media-renderer-sandboxing) · [Zip Slip & Decompression Bombs](../security/failure-modes-and-anti-patterns.md#zip-slip-decompression-bombs) · [Data & Model Poisoning (OWASP LLM04)](../ai-engineering/failure-modes-and-anti-patterns.md#data-model-poisoning-owasp-llm04)
