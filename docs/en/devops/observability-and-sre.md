---
title: "Observability & Site Reliability Engineering"
domain: devops
topic: observability-and-sre
lang: en
tags:
  - devops
  - observability-and-sre
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/devops/observability-and-sre.md) | [日本語](../../ja/devops/observability-and-sre.md)

# Observability & Site Reliability Engineering

> **DevOps** — Telemetry instrumentation, distributed tracing, SLO error budgets, burn-rate alerting, and resilience practices for operating production systems at scale.

## Terms on This Page

- [Structured Logging](#structured-logging)
- [Distributed Tracing](#distributed-tracing)
- [Correlation ID Propagation](#correlation-id-propagation)
- [RED Method (Rate, Errors, Duration)](#red-method-rate-errors-duration)
- [USE Method (Utilization, Saturation, Errors)](#use-method-utilization-saturation-errors)
- [Four Golden Signals](#four-golden-signals)
- [Latency Histogram Percentiles (p50/p95/p99)](#latency-histogram-percentiles-p50p95p99)
- [High-Cardinality Metric Guardrails](#high-cardinality-metric-guardrails)
- [Synthetic Monitoring](#synthetic-monitoring)
- [Dead Man's Switch (Watchdog Alert)](#dead-mans-switch-watchdog-alert)
- [Symptom-Based Alerting (Black-Box vs. White-Box)](#symptom-based-alerting-black-box-vs-white-box)
- [Automated Backup Restore Verification (Data Integrity Drill)](#automated-backup-restore-verification-data-integrity-drill)
- [Log-Stream Decoupling (Unbuffered `stdout`/`stderr`)](#log-stream-decoupling-unbuffered-stdoutstderr)

---

## Structured Logging

Emit machine-parseable JSON log records with consistent top-level fields (`timestamp`, `level`, `service`, `trace_id`, `duration_ms`) instead of free-form strings so log aggregators can index, filter, and alert reliably.

**Prompt Example:**

```text
Replace `console.log` calls with Pino structured logging in JSON format, automatically injecting `trace_id`, `span_id`, `request_id`, and `user_id` via AsyncLocalStorage while redacting `authorization` and `password` fields.
```

**Tags:** `devops` `observability` `logging` `telemetry`

**Related Terms:** [Correlation ID Propagation](./observability-and-sre.md#correlation-id-propagation) · [Distributed Tracing](./observability-and-sre.md#distributed-tracing) · [Problem Details (RFC 9457)](../backend/api-design.md#problem-details-rfc-9457) · [Structured PII & Secret Redaction in Logs](../security/cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs)

---

## Distributed Tracing

Track a single user request as a tree of timed spans across API gateways, microservices, message queues, and databases using W3C `traceparent` headers to pinpoint cross-service latency bottlenecks.

```mermaid
flowchart LR
  GW["API Gateway (TraceID: t1, Span 1)"] --> Auth["Auth Service (Span 2)"]
  GW --> Order["Order Service (Span 3)"]
  Order --> DB["Database Query (Span 4)"]
```

**Prompt Example:**

```text
Instrument our HTTP handlers, Kafka producers/consumers, and PostgreSQL queries with distributed tracing using W3C Trace Context propagation so a single trace visualizes end-to-end checkout latency.
```

**Tags:** `devops` `observability` `tracing` `microservices`

**Related Terms:** [Correlation ID Propagation](./observability-and-sre.md#correlation-id-propagation) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation) · [LLM Tracing & Span Observability](../ai-engineering/evaluation-and-guardrails.md#llm-tracing-span-observability) · [Trajectory Evaluation](../ai-engineering/evaluation-and-guardrails.md#trajectory-evaluation) · [Production-Trace Eval Flywheel](../ai-engineering/evaluation-and-guardrails.md#production-trace-eval-flywheel)

---

## Correlation ID Propagation

Generate or accept an immutable request identifier (`X-Request-ID` / `traceparent`) at the edge and forward it across every outbound HTTP call, async job payload, and log line to stitch multi-hop debugging together.

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Worker
  Client->>API: Request (X-Correlation-ID: req-99)
  API->>Worker: Job Payload (correlationId: req-99)
  Note over API,Worker: All logs tagged with req-99
```

**Prompt Example:**

```text
Add Express middleware for correlation ID propagation: accept incoming `X-Request-ID` or generate a UUIDv7, echo it in the response header, bind it to AsyncLocalStorage for all logs, and forward it on outgoing `fetch` and BullMQ jobs.
```

**Tags:** `devops` `observability` `logging` `tracing`

**Related Terms:** [Structured Logging](./observability-and-sre.md#structured-logging) · [Distributed Tracing](./observability-and-sre.md#distributed-tracing) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation) · [Problem Details (RFC 9457)](../backend/api-design.md#problem-details-rfc-9457) · [LLM Tracing & Span Observability](../ai-engineering/evaluation-and-guardrails.md#llm-tracing-span-observability)

---

## RED Method (Rate, Errors, Duration)

A request-driven instrumentation framework for every microservice endpoint that tracks three core metrics: Request Rate, Error Rate, and Request Duration (latency histogram).

**Prompt Example:**

```text
Instrument our Go gRPC server with Prometheus RED metrics middleware exporting `grpc_server_requests_total` (by method and status) and `grpc_server_request_duration_seconds` histogram buckets.
```

**Tags:** `devops` `observability` `metrics` `microservices`

**Related Terms:** [USE Method (Utilization, Saturation, Errors)](./observability-and-sre.md#use-method-utilization-saturation-errors) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [Latency Histogram Percentiles (p50/p95/p99)](./observability-and-sre.md#latency-histogram-percentiles-p50p95p99)

---

## USE Method (Utilization, Saturation, Errors)

A resource-centric infrastructure triage checklist that measures Utilization (% busy), Saturation (queued work waiting), and Errors for every hardware or pool resource (CPU, memory, disk I/O, DB connections).

**Prompt Example:**

```text
Build a Grafana infrastructure dashboard following the USE method for our PostgreSQL and Kubernetes nodes, charting CPU run-queue saturation, memory working-set utilization, disk I/O wait, and connection-pool wait errors.
```

**Tags:** `devops` `observability` `metrics` `infrastructure`

**Related Terms:** [RED Method (Rate, Errors, Duration)](./observability-and-sre.md#red-method-rate-errors-duration) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Backpressure](../backend/concurrency-resilience.md#backpressure) · [Stress & Breakpoint Testing](../testing/reliability-and-test-quality.md#stress-breakpoint-testing)

---

## Four Golden Signals

The four foundational Google SRE telemetry dimensions—Latency, Traffic, Errors, and Saturation—providing minimal yet comprehensive visibility into any user-facing distributed system.

**Prompt Example:**

```text
Create a unified Grafana overview dashboard for our API displaying the Four Golden Signals: p50/p95/p99 latency (splitting success vs. error), RPS traffic, 5xx error ratio, and DB pool/CPU saturation.
```

**Tags:** `devops` `observability` `sre` `metrics`

**Related Terms:** [RED Method (Rate, Errors, Duration)](./observability-and-sre.md#red-method-rate-errors-duration) · [USE Method (Utilization, Saturation, Errors)](./observability-and-sre.md#use-method-utilization-saturation-errors) · [Load Shedding](../backend/concurrency-resilience.md#load-shedding) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing)

---

## Latency Histogram Percentiles (p50/p95/p99)

Record request latencies in aggregatable Prometheus histograms (or native exponential histograms) instead of averages so tail latencies (p95/p99) can be accurately computed across multiple replicas.

**Prompt Example:**

```text
Replace the average latency gauge with a Prometheus `Histogram` using SLO-aligned buckets (`[0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5]`) and write a `histogram_quantile(0.99, sum by (le, route) (rate(...[5m])))` query.
```

**Tags:** `devops` `observability` `metrics` `performance`

**Related Terms:** [RED Method (Rate, Errors, Duration)](./observability-and-sre.md#red-method-rate-errors-duration) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [High-Cardinality Metric Guardrails](./observability-and-sre.md#high-cardinality-metric-guardrails) · [Soak (Endurance) Testing](../testing/reliability-and-test-quality.md#soak-endurance-testing) · [Time to First Token (TTFT)](../ai-engineering/llm-integration.md#time-to-first-token-ttft) · [Threshold Test](../testing/reliability-and-test-quality.md#threshold-test)

---

## High-Cardinality Metric Guardrails

Prevent Prometheus/TSDB memory explosions by banning unbounded labels (such as `user_id`, raw URLs with IDs, or IP addresses) from metric dimensions and normalizing routes to parameterized templates like `/users/:id`.

**Prompt Example:**

```text
Audit our Prometheus metrics for high-cardinality metric guardrails: normalize Express `route` labels to parameterized patterns (`/orders/:id`), strip `user_id` and `request_id` from metric labels, and move those fields to structured logs and trace attributes.
```

**Tags:** `devops` `observability` `metrics` `performance`

**Related Terms:** [Latency Histogram Percentiles (p50/p95/p99)](./observability-and-sre.md#latency-histogram-percentiles-p50p95p99) · [Unbounded Agentic Fan-Out (Token & Cost Explosion)](../ai-engineering/failure-modes-and-anti-patterns.md#unbounded-agentic-fan-out-token-cost-explosion)

---

## Synthetic Monitoring

Run scheduled headless probes from multiple geographic regions simulating critical user journeys (login, search, checkout) so outages, DNS failures, and expired TLS certs are detected even during zero-traffic hours.

```mermaid
flowchart LR
  Probe["Scheduled Headless Probe"] -->|"Simulate Login & Checkout"| Prod["Production App"]
  Prod --> Assert{"Assertions Pass?"}
  Assert -->|Yes| Ok["Record Uptime"]
  Assert -->|No| Alert["Alert Before Users Notice"]
```

**Prompt Example:**

```text
Add a scheduled Playwright synthetic monitoring probe running every 5 minutes from 2 regions that verifies TLS validity, executes a read-only login + API health journey, and pushes latency/pass metrics to Prometheus Pushgateway.
```

**Tags:** `devops` `observability` `reliability` `testing`

**Related Terms:** [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite) · [Health Endpoint Monitoring Pattern](../backend/api-design.md#health-endpoint-monitoring-pattern) · [Broad-Stack Test](../testing/test-architecture.md#broad-stack-test)

---

## Dead Man's Switch (Watchdog Alert)

An always-firing heartbeat alert sent from Alertmanager to an external dead-man's-switch receiver (e.g., Healthchecks.io or PagerDuty) that pages the team if the heartbeat stops—catching silent monitoring-stack failures.

```mermaid
flowchart LR
  Job["Scheduled Cron / Monitor"] -->|"Periodic Heartbeat"| Watch["Watchdog Service"]
  Watch --> Check{"Heartbeat Received in Window?"}
  Check -->|Yes| Reset["Reset Timer"]
  Check -->|No| Page["Fire Missing-Heartbeat Alert!"]
```

**Prompt Example:**

```text
Configure a Prometheus `Watchdog` dead man's switch alert (`expr: vector(1)`) routed via Alertmanager to a separate external webhook every 5 minutes, plus heartbeat pings at the end of nightly backup CronJobs.
```

**Tags:** `devops` `sre` `alerting` `reliability`

**Related Terms:** [Synthetic Monitoring](./observability-and-sre.md#synthetic-monitoring)

---

## Symptom-Based Alerting (Black-Box vs. White-Box)

Page on-call engineers exclusively on user-visible symptoms (elevated 5xx rates, SLO latency breaches, failing black-box probes) while keeping white-box internal cause metrics (CPU, queue depth, GC pauses) for dashboards and triage.

**Prompt Example:**

```text
Audit our Prometheus alerting rules using symptom-based alerting: convert CPU and disk-I/O paging alerts into non-paging diagnostic panels, and replace them with black-box probe and HTTP 5xx/p99 latency symptom alerts tied to our checkout SLO.
```

**Tags:** `devops` `sre` `alerting` `observability`

**Related Terms:** [Synthetic Monitoring](./observability-and-sre.md#synthetic-monitoring) · [Alert Fatigue & Flapping Alerts (Anti-Pattern)](./failure-modes-and-anti-patterns.md#alert-fatigue-flapping-alerts-anti-pattern) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite)

---

## Automated Backup Restore Verification (Data Integrity Drill)

Continuously prove backup recoverability by restoring production snapshots and WAL archives into isolated ephemeral environments on a schedule, verifying row-count/checksum invariants, and alerting on recovery time (RTO) or data integrity regressions.

```mermaid
flowchart LR
  Backup[("Latest Backup")] --> Ephemeral["Restore to Ephemeral DB"]
  Ephemeral --> Check["Run Row Count & Integrity Queries"]
  Check -->|Pass| Destroy["Tear Down & Log Success"]
  Check -->|Fail| Alert["Alert Ops Immediately"]
```

**Prompt Example:**

```text
Create a weekly Kubernetes `CronJob` for automated backup restore verification: restore the latest PostgreSQL point-in-time snapshot into an isolated namespace, run schema and ledger-checksum invariant queries, emit restore duration metrics (`RTO`), and page on failure.
```

**Tags:** `devops` `sre` `data-integrity` `disaster-recovery`

**Related Terms:** [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Append-Only Audit Log](../backend/database-modeling.md#append-only-audit-log)

---

## Log-Stream Decoupling (Unbuffered `stdout`/`stderr`)

Treat logs as unbuffered event streams written directly to `stdout`/`stderr` rather than local rotating files, decoupling application code from log routing, disk management, and long-term archival handled by the execution platform.

**Prompt Example:**

```text
Remove `winston-daily-rotate-file` and local `/var/log` writes from our Node.js service to enforce twelve-factor log-stream decoupling: stream unbuffered JSON logs to `stdout` and let our Fluent Bit DaemonSet ship them to OpenSearch.
```

**Tags:** `devops` `observability` `twelve-factor` `logging`

**Related Terms:** [Structured Logging](./observability-and-sre.md#structured-logging) · [Structured PII & Secret Redaction in Logs](../security/cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Tamper-Evident Audit Logging](../security/hardening-and-supply-chain.md#tamper-evident-audit-logging)
