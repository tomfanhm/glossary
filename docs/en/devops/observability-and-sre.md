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
- [OpenTelemetry (OTel) Instrumentation](#opentelemetry-otel-instrumentation)
- [Correlation ID Propagation](#correlation-id-propagation)
- [Service Level Indicator (SLI)](#service-level-indicator-sli)
- [Service Level Objective (SLO)](#service-level-objective-slo)
- [Error Budget](#error-budget)
- [Multi-Window Burn-Rate Alerting](#multi-window-burn-rate-alerting)
- [RED Method (Rate, Errors, Duration)](#red-method-rate-errors-duration)
- [USE Method (Utilization, Saturation, Errors)](#use-method-utilization-saturation-errors)
- [Four Golden Signals](#four-golden-signals)
- [Latency Histogram Percentiles (p50/p95/p99)](#latency-histogram-percentiles-p50p95p99)
- [High-Cardinality Metric Guardrails](#high-cardinality-metric-guardrails)
- [Tail-Based & Head-Based Sampling](#tail-based-head-based-sampling)
- [Synthetic Monitoring](#synthetic-monitoring)
- [Dead Man's Switch (Watchdog Alert)](#dead-mans-switch-watchdog-alert)
- [Chaos Engineering](#chaos-engineering)
- [Actionable Runbook Automation](#actionable-runbook-automation)

---

## Structured Logging

Emit machine-parseable JSON log records with consistent top-level fields (`timestamp`, `level`, `service`, `trace_id`, `duration_ms`) instead of free-form strings so log aggregators can index, filter, and alert reliably.

**Prompt Example:**

```text
Replace `console.log` calls with Pino structured logging in JSON format, automatically injecting `trace_id`, `span_id`, `request_id`, and `user_id` via AsyncLocalStorage while redacting `authorization` and `password` fields.
```

**Tags:** `devops` `observability` `logging` `telemetry`

**Related Terms:** [Correlation ID Propagation](./observability-and-sre.md#correlation-id-propagation) · [Distributed Tracing](./observability-and-sre.md#distributed-tracing) · [OpenTelemetry (OTel) Instrumentation](./observability-and-sre.md#opentelemetry-otel-instrumentation) · [Problem Details (RFC 9457)](../backend/api-design.md#problem-details-rfc-9457) · [Structured PII & Secret Redaction in Logs](../security/cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs)

---

## Distributed Tracing

Track a single user request as a tree of timed spans across API gateways, microservices, message queues, and databases using W3C `traceparent` headers to pinpoint cross-service latency bottlenecks.

**Prompt Example:**

```text
Instrument our HTTP handlers, Kafka producers/consumers, and PostgreSQL queries with distributed tracing using W3C Trace Context propagation so a single trace visualizes end-to-end checkout latency.
```

**Tags:** `devops` `observability` `tracing` `microservices`

**Related Terms:** [OpenTelemetry (OTel) Instrumentation](./observability-and-sre.md#opentelemetry-otel-instrumentation) · [Correlation ID Propagation](./observability-and-sre.md#correlation-id-propagation) · [Tail-Based & Head-Based Sampling](./observability-and-sre.md#tail-based-head-based-sampling) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation) · [LLM Tracing & Span Observability](../ai-engineering/evaluation-and-guardrails.md#llm-tracing-span-observability) · [Trajectory Evaluation](../ai-engineering/evaluation-and-guardrails.md#trajectory-evaluation)

---

## OpenTelemetry (OTel) Instrumentation

Adopt the vendor-neutral OpenTelemetry SDK and OTLP exporter to collect correlated traces, metrics, and logs into an OTel Collector, avoiding proprietary observability vendor lock-in.

**Prompt Example:**

```text
Bootstrap OpenTelemetry instrumentation (`@opentelemetry/sdk-node`) before app imports, export traces and metrics via OTLP/gRPC to our OTel Collector sidecar, and attach `service.name`, `service.version`, and `deployment.environment` resource attributes.
```

**Tags:** `devops` `observability` `opentelemetry` `telemetry`

**Related Terms:** [Distributed Tracing](./observability-and-sre.md#distributed-tracing) · [Structured Logging](./observability-and-sre.md#structured-logging) · [Tail-Based & Head-Based Sampling](./observability-and-sre.md#tail-based-head-based-sampling) · [Structured PII & Secret Redaction in Logs](../security/cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs) · [LLM Tracing & Span Observability](../ai-engineering/evaluation-and-guardrails.md#llm-tracing-span-observability)

---

## Correlation ID Propagation

Generate or accept an immutable request identifier (`X-Request-ID` / `traceparent`) at the edge and forward it across every outbound HTTP call, async job payload, and log line to stitch multi-hop debugging together.

**Prompt Example:**

```text
Add Express middleware for correlation ID propagation: accept incoming `X-Request-ID` or generate a UUIDv7, echo it in the response header, bind it to AsyncLocalStorage for all logs, and forward it on outgoing `fetch` and BullMQ jobs.
```

**Tags:** `devops` `observability` `logging` `tracing`

**Related Terms:** [Structured Logging](./observability-and-sre.md#structured-logging) · [Distributed Tracing](./observability-and-sre.md#distributed-tracing) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation) · [Problem Details (RFC 9457)](../backend/api-design.md#problem-details-rfc-9457) · [LLM Tracing & Span Observability](../ai-engineering/evaluation-and-guardrails.md#llm-tracing-span-observability)

---

## Service Level Indicator (SLI)

A quantitative, user-facing ratio measuring good events divided by total valid events (such as non-5xx requests or requests completing under 300ms), forming the objective mathematical input to an SLO.

**Prompt Example:**

```text
Define PromQL Service Level Indicators (SLIs) for our API gateway: an availability SLI (`good_requests / total_requests` excluding 4xx client errors) and a latency SLI (`requests_under_300ms / total_requests`).
```

**Tags:** `devops` `sre` `observability` `metrics`

**Related Terms:** [Service Level Objective (SLO)](./observability-and-sre.md#service-level-objective-slo) · [Error Budget](./observability-and-sre.md#error-budget) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [Time to First Token (TTFT)](../ai-engineering/llm-integration.md#time-to-first-token-ttft)

---

## Service Level Objective (SLO)

A reliability target specifying the required SLI percentage over a rolling compliance window (e.g., 99.9% availability over 30 days), aligning engineering velocity with customer reliability expectations.

**Prompt Example:**

```text
Write a Sloth/OpenSLO specification defining a 99.9% 30-day availability Service Level Objective (SLO) and a 99% p95 < 250ms latency SLO for the checkout service, generating Prometheus recording rules.
```

**Tags:** `devops` `sre` `reliability` `governance`

**Related Terms:** [Service Level Indicator (SLI)](./observability-and-sre.md#service-level-indicator-sli) · [Error Budget](./observability-and-sre.md#error-budget) · [Multi-Window Burn-Rate Alerting](./observability-and-sre.md#multi-window-burn-rate-alerting)

---

## Error Budget

The allowable unreliability margin derived from `100% - SLO` (e.g., 43.2 minutes/month at 99.9%), used as a data-driven policy to decide when to ship risky features versus freeze releases for reliability work.

**Prompt Example:**

```text
Add a Grafana dashboard panel and CI release gate that computes remaining 30-day error budget from our 99.9% SLO and blocks non-hotfix production deploys when remaining error budget drops below 10%.
```

**Tags:** `devops` `sre` `reliability` `release`

**Related Terms:** [Service Level Objective (SLO)](./observability-and-sre.md#service-level-objective-slo) · [Multi-Window Burn-Rate Alerting](./observability-and-sre.md#multi-window-burn-rate-alerting) · [Automated Rollback](./deployment-and-release.md#automated-rollback)

---

## Multi-Window Burn-Rate Alerting

Page on-call engineers only when both a short and long rolling window confirm the error budget is burning dangerously fast (e.g., 14.4x over 5m and 1h), dramatically cutting alert fatigue while catching real outages quickly.

**Prompt Example:**

```text
Write Prometheus alerting rules implementing Google SRE multi-window burn-rate alerting: page P1 if 1h and 5m burn rates both exceed 14.4x (2% budget in 1h), and send a ticket alert if 3d and 6h burn rates exceed 1x.
```

**Tags:** `devops` `sre` `alerting` `observability`

**Related Terms:** [Error Budget](./observability-and-sre.md#error-budget) · [Service Level Objective (SLO)](./observability-and-sre.md#service-level-objective-slo) · [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert)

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

**Related Terms:** [RED Method (Rate, Errors, Duration)](./observability-and-sre.md#red-method-rate-errors-duration) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [Resource Requests and Limits](./containers-and-orchestration.md#resource-requests-and-limits) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Backpressure](../backend/concurrency-resilience.md#backpressure) · [Stress & Breakpoint Testing](../testing/reliability-and-test-quality.md#stress-breakpoint-testing)

---

## Four Golden Signals

The four foundational Google SRE telemetry dimensions—Latency, Traffic, Errors, and Saturation—providing minimal yet comprehensive visibility into any user-facing distributed system.

**Prompt Example:**

```text
Create a unified Grafana overview dashboard for our API displaying the Four Golden Signals: p50/p95/p99 latency (splitting success vs. error), RPS traffic, 5xx error ratio, and DB pool/CPU saturation.
```

**Tags:** `devops` `observability` `sre` `metrics`

**Related Terms:** [RED Method (Rate, Errors, Duration)](./observability-and-sre.md#red-method-rate-errors-duration) · [USE Method (Utilization, Saturation, Errors)](./observability-and-sre.md#use-method-utilization-saturation-errors) · [Service Level Indicator (SLI)](./observability-and-sre.md#service-level-indicator-sli) · [Load Shedding](../backend/concurrency-resilience.md#load-shedding) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing)

---

## Latency Histogram Percentiles (p50/p95/p99)

Record request latencies in aggregatable Prometheus histograms (or native exponential histograms) instead of averages so tail latencies (p95/p99) can be accurately computed across multiple replicas.

**Prompt Example:**

```text
Replace the average latency gauge with a Prometheus `Histogram` using SLO-aligned buckets (`[0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5]`) and write a `histogram_quantile(0.99, sum by (le, route) (rate(...[5m])))` query.
```

**Tags:** `devops` `observability` `metrics` `performance`

**Related Terms:** [RED Method (Rate, Errors, Duration)](./observability-and-sre.md#red-method-rate-errors-duration) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [High-Cardinality Metric Guardrails](./observability-and-sre.md#high-cardinality-metric-guardrails) · [Soak (Endurance) Testing](../testing/reliability-and-test-quality.md#soak-endurance-testing) · [Time to First Token (TTFT)](../ai-engineering/llm-integration.md#time-to-first-token-ttft)

---

## High-Cardinality Metric Guardrails

Prevent Prometheus/TSDB memory explosions by banning unbounded labels (such as `user_id`, raw URLs with IDs, or IP addresses) from metric dimensions and normalizing routes to parameterized templates like `/users/:id`.

**Prompt Example:**

```text
Audit our Prometheus metrics for high-cardinality metric guardrails: normalize Express `route` labels to parameterized patterns (`/orders/:id`), strip `user_id` and `request_id` from metric labels, and move those fields to structured logs and trace attributes.
```

**Tags:** `devops` `observability` `metrics` `performance`

**Related Terms:** [Latency Histogram Percentiles (p50/p95/p99)](./observability-and-sre.md#latency-histogram-percentiles-p50p95p99) · [OpenTelemetry (OTel) Instrumentation](./observability-and-sre.md#opentelemetry-otel-instrumentation) · [Unbounded Agentic Fan-Out (Token & Cost Explosion)](../ai-engineering/failure-modes-and-anti-patterns.md#unbounded-agentic-fan-out-token-cost-explosion)

---

## Tail-Based & Head-Based Sampling

Control observability ingestion costs at scale by sampling normal traces (head-based at entry or tail-based in the OTel Collector) while retaining 100% of error traces and high-latency outliers.

**Prompt Example:**

```text
Configure the OpenTelemetry Collector `tail_sampling` processor to keep 100% of traces with `status_code = ERROR` or latency > 1s, while probabilistically sampling only 5% of healthy fast traces.
```

**Tags:** `devops` `observability` `tracing` `cost-optimization`

**Related Terms:** [Distributed Tracing](./observability-and-sre.md#distributed-tracing) · [OpenTelemetry (OTel) Instrumentation](./observability-and-sre.md#opentelemetry-otel-instrumentation)

---

## Synthetic Monitoring

Run scheduled headless probes from multiple geographic regions simulating critical user journeys (login, search, checkout) so outages, DNS failures, and expired TLS certs are detected even during zero-traffic hours.

**Prompt Example:**

```text
Add a scheduled Playwright synthetic monitoring probe running every 5 minutes from 2 regions that verifies TLS validity, executes a read-only login + API health journey, and pushes latency/pass metrics to Prometheus Pushgateway.
```

**Tags:** `devops` `observability` `reliability` `testing`

**Related Terms:** [Service Level Indicator (SLI)](./observability-and-sre.md#service-level-indicator-sli) · [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite)

---

## Dead Man's Switch (Watchdog Alert)

An always-firing heartbeat alert sent from Alertmanager to an external dead-man's-switch receiver (e.g., Healthchecks.io or PagerDuty) that pages the team if the heartbeat stops—catching silent monitoring-stack failures.

**Prompt Example:**

```text
Configure a Prometheus `Watchdog` dead man's switch alert (`expr: vector(1)`) routed via Alertmanager to a separate external webhook every 5 minutes, plus heartbeat pings at the end of nightly backup CronJobs.
```

**Tags:** `devops` `sre` `alerting` `reliability`

**Related Terms:** [Multi-Window Burn-Rate Alerting](./observability-and-sre.md#multi-window-burn-rate-alerting) · [Synthetic Monitoring](./observability-and-sre.md#synthetic-monitoring)

---

## Chaos Engineering

Run controlled, hypothesis-driven fault-injection experiments (pod kills, network latency, zone blackholes) with strict blast-radius abort conditions to prove resilience mechanisms work before real incidents strike.

**Prompt Example:**

```text
Create a Chaos Mesh `NetworkChaos` and `PodChaos` experiment in staging that injects 250ms latency to Redis and kills 1 API pod while verifying our checkout SLO stays above 99.5% with automatic experiment abort.
```

**Tags:** `devops` `sre` `resilience` `testing`

**Related Terms:** [Pod Disruption Budget (PDB)](./containers-and-orchestration.md#pod-disruption-budget-pdb) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Service Level Objective (SLO)](./observability-and-sre.md#service-level-objective-slo) · [Circuit Breaker](../backend/api-design.md#circuit-breaker) · [Graceful Degradation & Fallback](../backend/concurrency-resilience.md#graceful-degradation-fallback) · [Fault Injection Double](../testing/test-doubles-and-isolation.md#fault-injection-double) · [Soak (Endurance) Testing](../testing/reliability-and-test-quality.md#soak-endurance-testing)

---

## Actionable Runbook Automation

Link every paging alert directly to a version-controlled runbook containing exact diagnostic queries, decision trees, and idempotent remediation scripts so any on-call engineer can mitigate incidents swiftly at 3 AM.

**Prompt Example:**

```text
Enforce a CI lint rule requiring every Prometheus alert rule to include a valid `annotations.runbook_url`, and generate a Markdown runbook with exact `kubectl`/PromQL triage commands and a safe rollback script for `HighCheckout5xxBurnRate`.
```

**Tags:** `devops` `sre` `incident-response` `automation`

**Related Terms:** [Multi-Window Burn-Rate Alerting](./observability-and-sre.md#multi-window-burn-rate-alerting) · [Automated Rollback](./deployment-and-release.md#automated-rollback)
