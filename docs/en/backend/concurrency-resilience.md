---
title: "Concurrency, Resilience & Fault Tolerance"
domain: backend
topic: concurrency-resilience
lang: en
tags:
  - backend
  - concurrency-resilience
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/backend/concurrency-resilience.md) | [日本語](../../ja/backend/concurrency-resilience.md)

# Concurrency, Resilience & Fault Tolerance

> **Backend** — High-leverage concurrency, flow-control, failure-isolation, and graceful-recovery patterns for keeping backend services fast and stable under load and partial outages.

## Terms on This Page

- [Bulkhead Isolation Pattern](#bulkhead-isolation-pattern)
- [Exponential Backoff with Jitter](#exponential-backoff-with-jitter)
- [Backpressure](#backpressure)
- [Graceful Shutdown](#graceful-shutdown)
- [Load Shedding](#load-shedding)
- [Distributed Lock & Fencing Tokens](#distributed-lock-fencing-tokens)
- [Structured Concurrency](#structured-concurrency)
- [Timeout & Deadline Propagation](#timeout-deadline-propagation)
- [Retry Budget](#retry-budget)
- [Hedged Requests](#hedged-requests)
- [Bounded Worker Pool (Semaphore Concurrency)](#bounded-worker-pool-semaphore-concurrency)
- [Graceful Degradation & Fallback](#graceful-degradation-fallback)
- [Leader Election](#leader-election)
- [Adaptive Concurrency Limiting](#adaptive-concurrency-limiting)
- [Poison Pill Handling](#poison-pill-handling)
- [Idempotent Background Jobs & Checkpointing](#idempotent-background-jobs-checkpointing)
- [Constant-Memory Streaming I/O](#constant-memory-streaming-io)
- [Deadlock Prevention & Canonical Lock Ordering](#deadlock-prevention-canonical-lock-ordering)
- [Split-Brain & Stale Leader Writes](#split-brain-stale-leader-writes)
- [Head-of-Line (HoL) Blocking](#head-of-line-hol-blocking)
- [Clock Skew & Non-Monotonic Wall-Clock Bugs](#clock-skew-non-monotonic-wall-clock-bugs)
- [Event Loop Starvation & Blocking Async Threads](#event-loop-starvation-blocking-async-threads)
- [Queue-Based Load Leveling Pattern](#queue-based-load-leveling-pattern)
- [Priority Queue Pattern](#priority-queue-pattern)
- [Sequential Convoy Pattern](#sequential-convoy-pattern)
- [Scheduler Agent Supervisor Pattern](#scheduler-agent-supervisor-pattern)

---

## Bulkhead Isolation Pattern

Partition connection pools, thread pools, or concurrency semaphores per downstream dependency so one slow or failing third-party API cannot exhaust shared resources and sink unrelated endpoints.

**Prompt Example:**

```text
Apply the bulkhead pattern to our outbound HTTP clients: give the PDF renderer, Stripe API, and email provider separate connection pools and max-concurrency semaphores so a slow renderer never starves checkout.
```

**Tags:** `backend` `resilience` `concurrency`

**Related Terms:** [Circuit Breaker](./api-design.md#circuit-breaker) · [Bounded Worker Pool (Semaphore Concurrency)](./concurrency-resilience.md#bounded-worker-pool-semaphore-concurrency) · [Connection Pooling](./database-modeling.md#connection-pooling) · [Cascading Overload Failure (Domino Collapse)](../devops/failure-modes-and-anti-patterns.md#cascading-overload-failure-domino-collapse)

---

## Exponential Backoff with Jitter

Space out retries of transient failures by exponentially increasing wait intervals plus random jitter (e.g., full jitter) so recovering downstream services are not hit by synchronized thundering-herd retry waves.

**Prompt Example:**

```text
Implement a retry helper for transient 5xx/network errors using exponential backoff with full jitter (base 200ms, cap 10s, max 4 attempts), respecting `Retry-After` headers and skipping non-retryable 4xx errors.
```

**Tags:** `backend` `resilience` `distributed-systems`

**Related Terms:** [Retry Budget](./concurrency-resilience.md#retry-budget) · [Circuit Breaker](./api-design.md#circuit-breaker) · [Idempotency](./api-design.md#idempotency) · [Resilient WebSocket Client](../frontend/state-and-data-fetching.md#resilient-websocket-client) · [Fault Injection Double](../testing/test-doubles-and-isolation.md#fault-injection-double) · [LLM Fallback Chain](../ai-engineering/llm-integration.md#llm-fallback-chain)

---

## Backpressure

Propagate downstream capacity limits upstream via bounded buffers, pull-based streams, or explicit pause/resume signals so fast producers slow down instead of causing unbounded memory growth and OOM crashes.

**Prompt Example:**

```text
Refactor the webhook ingestion pipeline to enforce backpressure using a bounded in-memory channel (capacity 500) that pauses socket reads or returns HTTP 503 when downstream DB writers fall behind.
```

**Tags:** `backend` `concurrency` `streaming` `resilience`

**Related Terms:** [Constant-Memory Streaming I/O](./concurrency-resilience.md#constant-memory-streaming-io) · [Bounded Worker Pool (Semaphore Concurrency)](./concurrency-resilience.md#bounded-worker-pool-semaphore-concurrency) · [Load Shedding](./concurrency-resilience.md#load-shedding) · [USE Method (Utilization, Saturation, Errors)](../devops/observability-and-sre.md#use-method-utilization-saturation-errors) · [Horizontal Pod Autoscaler (HPA)](../devops/containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing) · [gRPC Transport, Message-Size & Stream Hardening](../security/hardening-and-supply-chain.md#grpc-transport-message-size-stream-hardening) · [Binary Good/Bad Mode UDP Congestion Control](../game-dev/networking.md#binary-goodbad-mode-udp-congestion-control) · [Ring-Buffer Event Queue & Coalescing](../game-dev/engine-architecture.md#ring-buffer-event-queue-coalescing)

---

## Graceful Shutdown

Handle `SIGTERM`/`SIGINT` by flipping readiness probes to unhealthy, stopping new request/job intake, draining in-flight work up to a hard deadline, and cleanly closing database and broker connections before exiting.

**Prompt Example:**

```text
Add graceful shutdown on `SIGTERM` and `SIGINT`: mark `/readyz` unhealthy, stop accepting new HTTP connections and queue jobs, wait up to 25 seconds for active requests to finish, then close Postgres and Redis pools.
```

**Tags:** `backend` `resilience` `lifecycle`

**Related Terms:** [Structured Concurrency](./concurrency-resilience.md#structured-concurrency) · [Connection Pooling](./database-modeling.md#connection-pooling) · [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Readiness Probe](../devops/containers-and-orchestration.md#readiness-probe) · [Pod Disruption Budget (PDB)](../devops/containers-and-orchestration.md#pod-disruption-budget-pdb) · [Rolling Update](../devops/deployment-and-release.md#rolling-update) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment) · [Pod Termination & Endpoint Drain Race Condition](../devops/failure-modes-and-anti-patterns.md#pod-termination-endpoint-drain-race-condition) · [PodDisruptionBudget (PDB) Drain Deadlock](../devops/failure-modes-and-anti-patterns.md#poddisruptionbudget-pdb-drain-deadlock) · [Stateless Share-Nothing Process Architecture](../devops/containers-and-orchestration.md#stateless-share-nothing-process-architecture) · [Slow Startup & Non-Disposable Process Anti-Pattern](../devops/failure-modes-and-anti-patterns.md#slow-startup-non-disposable-process-anti-pattern) · [Automated Teardown](../testing/reliability-and-test-quality.md#automated-teardown)

---

## Load Shedding

Deliberately reject excess or low-priority requests early at the server edge (returning `503 Service Unavailable`) when saturation thresholds are crossed so the system keeps serving critical traffic at healthy latency.

**Prompt Example:**

```text
Add priority-aware load shedding middleware that monitors event-loop lag and active concurrency, rejecting low-priority analytics/search requests with HTTP 503 while preserving capacity for checkout endpoints.
```

**Tags:** `backend` `resilience` `scalability`

**Related Terms:** [Adaptive Concurrency Limiting](./concurrency-resilience.md#adaptive-concurrency-limiting) · [Rate Limiting](./api-design.md#rate-limiting) · [Backpressure](./concurrency-resilience.md#backpressure) · [Horizontal Pod Autoscaler (HPA)](../devops/containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Four Golden Signals](../devops/observability-and-sre.md#four-golden-signals) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing) · [Cascading Overload Failure (Domino Collapse)](../devops/failure-modes-and-anti-patterns.md#cascading-overload-failure-domino-collapse) · [Client-Side Adaptive Throttling](../devops/observability-and-sre.md#client-side-adaptive-throttling) · [Request Criticality Tiers & Priority Shedding](../devops/observability-and-sre.md#request-criticality-tiers-priority-shedding)

---

## Distributed Lock & Fencing Tokens

Coordinate mutually exclusive access across multiple service replicas using a TTL-leased lock paired with a monotonically increasing fencing token checked by the storage layer to block stale lock holders after GC pauses.

**Prompt Example:**

```text
Guard the monthly billing run with a distributed lock (PostgreSQL advisory lock or Redis lease with unique owner token and renewal) and pass a monotonic fencing token to the ledger writer to reject stale holders.
```

**Tags:** `backend` `concurrency` `distributed-systems`

**Related Terms:** [Leader Election](./concurrency-resilience.md#leader-election) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Sticky-Session & Local-Disk State Coupling (Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#sticky-session-local-disk-state-coupling-anti-pattern)

---

## Structured Concurrency

Tie the lifetime of spawned concurrent tasks to an explicit lexical scope (`AbortController`, Go `errgroup`, Java `StructuredTaskScope`) so sibling tasks are automatically cancelled on first failure and no orphaned background work leaks.

**Prompt Example:**

```text
Refactor `hydrateDashboard()` to use structured concurrency: pass a shared `AbortSignal` into all parallel sub-fetches so if any critical call fails or times out, all sibling HTTP/DB requests abort immediately.
```

**Tags:** `backend` `concurrency` `reliability`

**Related Terms:** [Timeout & Deadline Propagation](./concurrency-resilience.md#timeout-deadline-propagation) · [Graceful Shutdown](./concurrency-resilience.md#graceful-shutdown) · [Bounded Worker Pool (Semaphore Concurrency)](./concurrency-resilience.md#bounded-worker-pool-semaphore-concurrency) · [Request Cancellation (AbortController)](../frontend/state-and-data-fetching.md#request-cancellation-abortcontroller) · [Parallel Tool Execution](../ai-engineering/agent-workflows.md#parallel-tool-execution) · [Unawaited Async & Open-Handle Leak](../testing/failure-modes-and-anti-patterns.md#unawaited-async-open-handle-leak)

---

## Timeout & Deadline Propagation

Compute an absolute request deadline at the ingress edge and propagate the remaining time budget across every downstream RPC, HTTP call, and SQL `statement_timeout` so services never waste work after the caller has already timed out.

**Prompt Example:**

```text
Add deadline propagation middleware that attaches an absolute deadline to request context, forwards remaining budget via `grpc-timeout` / `X-Request-Deadline` headers, and sets Postgres `SET LOCAL statement_timeout` per query.
```

**Tags:** `backend` `resilience` `distributed-systems`

**Related Terms:** [Structured Concurrency](./concurrency-resilience.md#structured-concurrency) · [Circuit Breaker](./api-design.md#circuit-breaker) · [Retry Budget](./concurrency-resilience.md#retry-budget) · [Request Cancellation (AbortController)](../frontend/state-and-data-fetching.md#request-cancellation-abortcontroller) · [Distributed Tracing](../devops/observability-and-sre.md#distributed-tracing) · [Correlation ID Propagation](../devops/observability-and-sre.md#correlation-id-propagation) · [gRPC Transport, Message-Size & Stream Hardening](../security/hardening-and-supply-chain.md#grpc-transport-message-size-stream-hardening) · [Agent Effort-Scaling Budget](../ai-engineering/agent-workflows.md#agent-effort-scaling-budget)

---

## Retry Budget

Cap retries globally as a small percentage (e.g., 10–20%) of active traffic over a sliding window instead of blindly multiplying load across every client, preventing retry storms from turning minor degradation into total collapse.

**Prompt Example:**

```text
Add a sliding-window retry budget to our service-to-service HTTP client that allows retries only when retry ratio stays below 15% of recent requests (plus a small minimum allowance for low traffic).
```

**Tags:** `backend` `resilience` `distributed-systems`

**Related Terms:** [Exponential Backoff with Jitter](./concurrency-resilience.md#exponential-backoff-with-jitter) · [Circuit Breaker](./api-design.md#circuit-breaker) · [Load Shedding](./concurrency-resilience.md#load-shedding) · [Metastable Failure & Retry Amplification](../devops/failure-modes-and-anti-patterns.md#metastable-failure-retry-amplification) · [Cascading Overload Failure (Domino Collapse)](../devops/failure-modes-and-anti-patterns.md#cascading-overload-failure-domino-collapse) · [Client-Side Adaptive Throttling](../devops/observability-and-sre.md#client-side-adaptive-throttling)

---

## Hedged Requests

Cut p99 tail latency on idempotent read operations by firing a secondary backup request to another replica if the primary has not responded within the p95 latency threshold, returning whichever finishes first and cancelling the other.

**Prompt Example:**

```text
Implement hedged requests for our read-only search replica client: if the first replica does not answer within 80ms (p95), dispatch a second hedged request to another replica, return the first winner, and cancel the slower call.
```

**Tags:** `backend` `resilience` `performance` `distributed-systems`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Retry Budget](./concurrency-resilience.md#retry-budget) · [Structured Concurrency](./concurrency-resilience.md#structured-concurrency)

---

## Bounded Worker Pool (Semaphore Concurrency)

Limit the maximum number of simultaneous async I/O operations (instead of unbounded `Promise.all` or goroutine fan-out) using a semaphore or fixed worker pool to protect CPU, memory, file descriptors, and downstream rate limits.

**Prompt Example:**

```text
Replace the unbounded `Promise.all(urls.map(fetchMetadata))` in the batch importer with a bounded worker pool capped at concurrency 10 that preserves error reporting and supports `AbortSignal` cancellation.
```

**Tags:** `backend` `concurrency` `performance`

**Related Terms:** [Bulkhead Isolation Pattern](./concurrency-resilience.md#bulkhead-isolation-pattern) · [Backpressure](./concurrency-resilience.md#backpressure) · [Structured Concurrency](./concurrency-resilience.md#structured-concurrency) · [Parallel Tool Execution](../ai-engineering/agent-workflows.md#parallel-tool-execution)

---

## Graceful Degradation & Fallback

Keep core user journeys working during partial dependency outages by serving stale-cached data, static defaults, or omitting non-critical sections instead of failing the entire request with HTTP 500.

**Prompt Example:**

```text
Implement graceful degradation on `GET /v1/product/:id`: if the recommendations or reviews service times out or its circuit is open, return the core product payload with `recommendations: []` and a `degraded_features` metadata field.
```

**Tags:** `backend` `resilience` `architecture`

**Related Terms:** [Circuit Breaker](./api-design.md#circuit-breaker) · [Backend for Frontend (BFF)](./api-design.md#backend-for-frontend-bff) · [Cache-Aside (Lazy Loading)](./system-architecture.md#cache-aside-lazy-loading) · [Feature Flags](../devops/deployment-and-release.md#feature-flags) · [Chaos Engineering](../devops/observability-and-sre.md#chaos-engineering) · [LLM Fallback Chain](../ai-engineering/llm-integration.md#llm-fallback-chain) · [Grey Failure (Partial / Asymmetric Degradation)](../devops/failure-modes-and-anti-patterns.md#grey-failure-partial-asymmetric-degradation) · [Reasoning Effort Tuning](../ai-engineering/llm-integration.md#reasoning-effort-tuning)

---

## Leader Election

Elect a single active coordinator among multiple stateless backend replicas using TTL-renewed leases (via Kubernetes Leases, etcd, Redis, or Postgres) so singleton schedulers or partition assigners never run duplicated work.

**Prompt Example:**

```text
Add leader election to the billing scheduler service using a PostgreSQL lease table with 15-second TTL and 5-second heartbeat renewal so only one replica runs cron jobs and another automatically takes over on crash.
```

**Tags:** `backend` `distributed-systems` `concurrency`

**Related Terms:** [Distributed Lock & Fencing Tokens](./concurrency-resilience.md#distributed-lock-fencing-tokens) · [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Pod Anti-Affinity](../devops/containers-and-orchestration.md#pod-anti-affinity) · [Declarative Reconciliation Loop](../devops/deployment-and-release.md#declarative-reconciliation-loop)

---

## Adaptive Concurrency Limiting

Dynamically adjust the server's in-flight request limit using real-time latency signals (such as AIMD, Vegas, or Gradient algorithms derived from Little's Law) instead of fragile static rate limits that fail when downstream latency shifts.

**Prompt Example:**

```text
Implement an AIMD/Gradient adaptive concurrency limiter middleware that tracks minimum RTT vs current RTT, smoothly scales max in-flight requests up when healthy, and backs off rapidly when queueing latency spikes.
```

**Tags:** `backend` `resilience` `performance`

**Related Terms:** [Load Shedding](./concurrency-resilience.md#load-shedding) · [Rate Limiting](./api-design.md#rate-limiting) · [Backpressure](./concurrency-resilience.md#backpressure) · [Client-Side Adaptive Throttling](../devops/observability-and-sre.md#client-side-adaptive-throttling) · [Binary Good/Bad Mode UDP Congestion Control](../game-dev/networking.md#binary-goodbad-mode-udp-congestion-control)

---

## Poison Pill Handling

Detect malformed, schema-incompatible, or permanently failing queue messages immediately (distinguishing non-retryable deserialization/validation errors from transient faults) and quarantine them to a DLQ without burning retries or halting partition progress.

**Prompt Example:**

```text
Add poison pill handling to the Kafka consumer: wrap deserialization and Zod validation in a non-retryable error class that immediately publishes raw bytes + error diagnostics to the DLQ and commits the offset.
```

**Tags:** `backend` `messaging` `resilience`

**Related Terms:** [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [At-Least-Once Delivery & Idempotent Consumer](./system-architecture.md#at-least-once-delivery-idempotent-consumer) · [Exponential Backoff with Jitter](./concurrency-resilience.md#exponential-backoff-with-jitter) · [Fault Injection Double](../testing/test-doubles-and-isolation.md#fault-injection-double)

---

## Idempotent Background Jobs & Checkpointing

Design background workers with deterministic deduplication keys and persisted step checkpoints so jobs retried after worker crashes resume safely without sending duplicate emails, double-charging, or restarting hours of work from scratch.

**Prompt Example:**

```text
Make the invoice-generation background job idempotent with a unique job key `invoice:{tenantId}:{billingPeriod}` and persist per-step checkpoints (`calculated`, `pdf_uploaded`, `email_sent`) so crash retries resume from the last completed step.
```

**Tags:** `backend` `concurrency` `reliability` `async`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Asynchronous Request-Reply (HTTP 202)](./api-design.md#asynchronous-request-reply-http-202) · [Transactional Inbox Pattern](./system-architecture.md#transactional-inbox-pattern) · [Idempotent Tool Design](../ai-engineering/agent-workflows.md#idempotent-tool-design) · [Durable Agent Execution](../ai-engineering/agent-workflows.md#durable-agent-execution) · [One-Off Admin & Migration Processes](../devops/deployment-and-release.md#one-off-admin-migration-processes) · [Long-Running Agent Harness](../ai-engineering/agent-workflows.md#long-running-agent-harness)

---

## Constant-Memory Streaming I/O

Process large files, database exports, or HTTP uploads chunk-by-chunk via streaming pipelines (`Readable`/`Transform`/`Writable` or DB cursors) so heap usage stays O(1) regardless of payload size.

**Prompt Example:**

```text
Rewrite the CSV export endpoint `GET /v1/exports/transactions.csv` to use constant-memory streaming: pipe a PostgreSQL query cursor through a streaming CSV serializer directly to the HTTP response with proper `pipeline()` error and abort handling.
```

**Tags:** `backend` `performance` `streaming` `concurrency`

**Related Terms:** [Backpressure](./concurrency-resilience.md#backpressure) · [Cursor Pagination](./api-design.md#cursor-pagination) · [Streaming SSR](../frontend/rendering-and-architecture.md#streaming-ssr) · [Secure File Upload Validation & Sandboxing](../security/web-and-api-defense.md#secure-file-upload-validation-sandboxing)

---

## Deadlock Prevention & Canonical Lock Ordering

Prevent circular lock waits across concurrent transactions or mutexes by acquiring locks in a deterministic global order (e.g., sorting account IDs ascending before `SELECT ... FOR UPDATE`), setting `lock_timeout`, and retrying deadlock error `40P01`.

**Prompt Example:**

```text
Fix deadlocks in `transferFunds(fromAccountId, toAccountId)` by sorting the two account IDs lexicographically before locking both rows with `SELECT ... FOR UPDATE`, setting `SET LOCAL lock_timeout = '3s'`, and retrying on Postgres `SQLSTATE 40P01`.
```

**Tags:** `backend` `concurrency` `database` `reliability`

**Related Terms:** [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Transaction Isolation Levels](./database-modeling.md#transaction-isolation-levels) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling) · [Deterministic Concurrency Testing](../testing/reliability-and-test-quality.md#deterministic-concurrency-testing)

---

## Split-Brain & Stale Leader Writes

A distributed failure mode where a network partition or long GC pause causes two nodes to simultaneously believe they hold leadership or an exclusive lease, issuing conflicting writes that silently corrupt shared state unless storage validates monotonic fencing tokens.

**Prompt Example:**

```text
Harden our scheduled billing leader against split-brain and stale leader writes: issue a monotonic fencing epoch from etcd on lease acquisition and reject any DB mutation whose `epoch < current_epoch`.
```

**Tags:** `backend` `distributed-systems` `concurrency` `failure-mode`

**Related Terms:** [Leader Election](./concurrency-resilience.md#leader-election) · [Distributed Lock & Fencing Tokens](./concurrency-resilience.md#distributed-lock-fencing-tokens) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Chaos Engineering](../devops/observability-and-sre.md#chaos-engineering)

---

## Head-of-Line (HoL) Blocking

A queueing bottleneck where a single slow job, oversized tenant payload, or stalled message at the front of a shared FIFO queue or ordered partition blocks unrelated fast work queued behind it.

**Prompt Example:**

```text
Eliminate head-of-line blocking in our webhook delivery worker: separate slow/retrying endpoints into a dedicated retry queue and apply per-tenant fair queuing so one unresponsive customer never stalls deliveries for others.
```

**Tags:** `backend` `concurrency` `performance` `failure-mode`

**Related Terms:** [Bulkhead Isolation Pattern](./concurrency-resilience.md#bulkhead-isolation-pattern) · [Poison Pill Handling](./concurrency-resilience.md#poison-pill-handling) · [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Load Shedding](./concurrency-resilience.md#load-shedding)

---

## Clock Skew & Non-Monotonic Wall-Clock Bugs

Using wall-clock time (`Date.now()`, `System.currentTimeMillis()`) instead of monotonic clocks (`performance.now()`, `time.monotonic()`) for durations, timeouts, or distributed ordering—causing negative elapsed times, premature lease expiry, or stale last-write-wins overwrites when NTP steps the clock.

**Prompt Example:**

```text
Audit our rate limiter and lease manager for clock skew and non-monotonic wall-clock bugs: replace `Date.now()` elapsed-time checks with `process.hrtime.bigint()` / monotonic timers and use logical sequence numbers instead of cross-node timestamps for ordering.
```

**Tags:** `backend` `concurrency` `distributed-systems` `edge-case`

**Related Terms:** [Distributed Lock & Fencing Tokens](./concurrency-resilience.md#distributed-lock-fencing-tokens) · [Timeout & Deadline Propagation](./concurrency-resilience.md#timeout-deadline-propagation) · [Fake Clock / Deterministic Time](../testing/test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Idempotent Background Jobs & Checkpointing](./concurrency-resilience.md#idempotent-background-jobs-checkpointing) · [Clock Skew & Silent Certificate Expiry Cliff](../devops/failure-modes-and-anti-patterns.md#clock-skew-silent-certificate-expiry-cliff) · [Clock & Calendar Boundary Flakiness](../testing/failure-modes-and-anti-patterns.md#clock-calendar-boundary-flakiness)

---

## Event Loop Starvation & Blocking Async Threads

Running synchronous I/O, heavy JSON parsing, catastrophic regexes, or CPU-bound compression/crypto directly on a cooperative async runtime thread (Node.js, Python `asyncio`, Tokio), freezing all concurrent requests, timers, and health probes on that worker.

**Prompt Example:**

```text
Audit our Node.js API for event loop starvation: offload PDF generation, `zlib` compression, and bcrypt hashing to a bounded `worker_threads` pool, and expose `monitorEventLoopDelay` p99 lag as a Prometheus metric.
```

**Tags:** `backend` `concurrency` `performance` `anti-pattern`

**Related Terms:** [Bounded Worker Pool (Semaphore Concurrency)](./concurrency-resilience.md#bounded-worker-pool-semaphore-concurrency) · [Structured Concurrency](./concurrency-resilience.md#structured-concurrency) · [Constant-Memory Streaming I/O](./concurrency-resilience.md#constant-memory-streaming-io) · [ReDoS Prevention & Bounded Regex](../security/hardening-and-supply-chain.md#redos-prevention-bounded-regex) · [CFS CPU Throttling](../devops/failure-modes-and-anti-patterns.md#cfs-cpu-throttling) · [Liveness Probe Death Spiral (Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#liveness-probe-death-spiral-anti-pattern)

---

## Queue-Based Load Leveling Pattern

Place a durable message queue as a shock-absorbing buffer between bursty producers and fixed-capacity backend services so workers consume jobs at a steady, sustainable rate without overwhelming downstream datastores.

**Prompt Example:**

```text
Decouple our webhook ingestion endpoint from the Postgres writer using queue-based load leveling: enqueue validated payloads into SQS and return HTTP 202 immediately, letting a rate-capped consumer pool drain the queue at 200 writes/sec.
```

**Tags:** `backend` `resilience` `event-driven` `scalability`

**Related Terms:** [Backpressure](./concurrency-resilience.md#backpressure) · [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Load Shedding](./concurrency-resilience.md#load-shedding) · [Bulkhead Isolation Pattern](./concurrency-resilience.md#bulkhead-isolation-pattern) · [Priority Queue Pattern](./concurrency-resilience.md#priority-queue-pattern) · [Horizontal Pod Autoscaler (HPA)](../devops/containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Cascading Overload Failure (Domino Collapse)](../devops/failure-modes-and-anti-patterns.md#cascading-overload-failure-domino-collapse) · [Ring-Buffer Event Queue & Coalescing](../game-dev/engine-architecture.md#ring-buffer-event-queue-coalescing)

---

## Priority Queue Pattern

Route latency-sensitive or higher-SLA jobs ahead of low-priority background work using separate priority queues or weighted consumer polling, while enforcing aging or reserved capacity so low-priority tasks do not starve.

**Prompt Example:**

```text
Split our single notification queue using the priority queue pattern: route OTP and fraud alerts to `notifications-high` and marketing digests to `notifications-low`, with weighted worker polling (80/20) to guarantee SLA delivery without starving batch jobs.
```

**Tags:** `backend` `concurrency` `resilience` `event-driven`

**Related Terms:** [Queue-Based Load Leveling Pattern](./concurrency-resilience.md#queue-based-load-leveling-pattern) · [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Head-of-Line (HoL) Blocking](./concurrency-resilience.md#head-of-line-hol-blocking) · [Load Shedding](./concurrency-resilience.md#load-shedding) · [Bulkhead Isolation Pattern](./concurrency-resilience.md#bulkhead-isolation-pattern) · [Request Criticality Tiers & Priority Shedding](../devops/observability-and-sre.md#request-criticality-tiers-priority-shedding) · [Priority Accumulator (Bandwidth-Capped Replication)](../game-dev/networking.md#priority-accumulator-bandwidth-capped-replication)

---

## Sequential Convoy Pattern

Partition queued messages by entity or session key so related events are processed strictly in FIFO order by one consumer at a time, while unrelated keys scale horizontally in parallel across competing consumers.

**Prompt Example:**

```text
Implement the sequential convoy pattern for account ledger events: partition Kafka messages by `account_id` and process each partition sequentially per consumer instance so balance transitions stay ordered per account without blocking other accounts.
```

**Tags:** `backend` `concurrency` `event-driven` `distributed-systems`

**Related Terms:** [Competing Consumers Pattern](./system-architecture.md#competing-consumers-pattern) · [Out-of-Order Event Delivery & Stale Overwrite](./system-architecture.md#out-of-order-event-delivery-stale-overwrite) · [Head-of-Line (HoL) Blocking](./concurrency-resilience.md#head-of-line-hol-blocking) · [Hot Partition (Key Skew) Bottleneck](./database-modeling.md#hot-partition-key-skew-bottleneck) · [Idempotent Background Jobs & Checkpointing](./concurrency-resilience.md#idempotent-background-jobs-checkpointing)

---

## Scheduler Agent Supervisor Pattern

Coordinate multi-step actions across unreliable remote services by separating a stateful Scheduler that dispatches steps, stateless Agents that execute and retry remote calls, and a Supervisor that detects stalled workflows and triggers recovery or compensation.

**Prompt Example:**

```text
Refactor our multi-vendor provisioning workflow with the scheduler-agent-supervisor pattern: persist step states in a Scheduler table, run idempotent worker Agents with bounded retries, and add a Supervisor cron that re-queues timed-out steps or triggers rollback.
```

**Tags:** `backend` `resilience` `distributed-systems` `architecture`

**Related Terms:** [Saga Pattern (Orchestration & Choreography)](./system-architecture.md#saga-pattern-orchestration-choreography) · [Exponential Backoff with Jitter](./concurrency-resilience.md#exponential-backoff-with-jitter) · [Idempotent Background Jobs & Checkpointing](./concurrency-resilience.md#idempotent-background-jobs-checkpointing) · [Dead-Letter Queue (DLQ)](./system-architecture.md#dead-letter-queue-dlq) · [Timeout & Deadline Propagation](./concurrency-resilience.md#timeout-deadline-propagation)
