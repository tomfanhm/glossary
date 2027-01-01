---
title: "DevOps Failure Modes, Edge Cases & Anti-Patterns"
domain: devops
topic: failure-modes-and-anti-patterns
lang: en
tags:
  - devops
  - failure-modes-and-anti-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/devops/failure-modes-and-anti-patterns.md) | [日本語](../../ja/devops/failure-modes-and-anti-patterns.md)

# DevOps Failure Modes, Edge Cases & Anti-Patterns

> **DevOps** — Subtle production failure modes, Kubernetes runtime gotchas, infrastructure anti-patterns, and CI/CD edge cases that cause outages when left unaddressed.

## Terms on This Page

- [CFS CPU Throttling](#cfs-cpu-throttling)
- [OOMKill (Exit Code 137) & Memory Limit Thrashing](#oomkill-exit-code-137-memory-limit-thrashing)
- [PID 1 Signal Handling & Zombie Process Reaping](#pid-1-signal-handling-zombie-process-reaping)
- [Pod Termination & Endpoint Drain Race Condition](#pod-termination-endpoint-drain-race-condition)
- [Liveness Probe Death Spiral (Anti-Pattern)](#liveness-probe-death-spiral-anti-pattern)
- [Conntrack Exhaustion & `ndots:5` DNS Amplification](#conntrack-exhaustion-ndots5-dns-amplification)
- [Metastable Failure & Retry Amplification](#metastable-failure-retry-amplification)
- [Grey Failure (Partial / Asymmetric Degradation)](#grey-failure-partial-asymmetric-degradation)
- [Alert Fatigue & Flapping Alerts (Anti-Pattern)](#alert-fatigue-flapping-alerts-anti-pattern)
- [Autoscaler Thundering Herd & Cold-Start Oscillation](#autoscaler-thundering-herd-cold-start-oscillation)
- [PodDisruptionBudget (PDB) Drain Deadlock](#poddisruptionbudget-pdb-drain-deadlock)
- [Snowflake Server & Configuration Drift (Anti-Pattern)](#snowflake-server-configuration-drift-anti-pattern)
- [Monolithic IaC State Blast Radius (Anti-Pattern)](#monolithic-iac-state-blast-radius-anti-pattern)
- [Feature Flag Debt & Combinatorial Explosion (Anti-Pattern)](#feature-flag-debt-combinatorial-explosion-anti-pattern)
- [Non-Backward-Compatible Rollback (Schema & Version Skew)](#non-backward-compatible-rollback-schema-version-skew)
- [Mutable Tag Drift (`:latest` Anti-Pattern)](#mutable-tag-drift-latest-anti-pattern)
- [CI Build Cache Poisoning & Cross-Branch Contamination](#ci-build-cache-poisoning-cross-branch-contamination)
- [Clock Skew & Silent Certificate Expiry Cliff](#clock-skew-silent-certificate-expiry-cliff)
- [Cascading Overload Failure (Domino Collapse)](#cascading-overload-failure-domino-collapse)
- [Sticky-Session & Local-Disk State Coupling (Anti-Pattern)](#sticky-session-local-disk-state-coupling-anti-pattern)
- [Slow Startup & Non-Disposable Process Anti-Pattern](#slow-startup-non-disposable-process-anti-pattern)
- [Full-Mesh Connection Explosion (`M × N` Scaling Wall)](#full-mesh-connection-explosion-m-n-scaling-wall)

---

## CFS CPU Throttling

When a container's Kubernetes `limits.cpu` is set too tight, the Linux Completely Fair Scheduler (CFS) suspends all threads for the rest of a 100ms quota period even when the host node has idle CPU, triggering severe p99 tail-latency spikes.

**Prompt Example:**

```text
Audit our Kubernetes Deployments for CFS CPU throttling: remove artificial `limits.cpu` on latency-sensitive Node.js and Go services while keeping accurate `requests.cpu`, and add a Prometheus alert when `rate(container_cpu_cfs_throttled_periods_total[5m]) / rate(container_cpu_cfs_periods_total[5m]) > 0.25`.
```

**Tags:** `devops` `kubernetes` `containers` `performance` `failure-mode`

**Related Terms:** [Resource Requests and Limits](./containers-and-orchestration.md#resource-requests-and-limits) · [Latency Histogram Percentiles (p50/p95/p99)](./observability-and-sre.md#latency-histogram-percentiles-p50p95p99) · [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [USE Method (Utilization, Saturation, Errors)](./observability-and-sre.md#use-method-utilization-saturation-errors) · [Event Loop Starvation & Blocking Async Threads](../backend/concurrency-resilience.md#event-loop-starvation-blocking-async-threads) · [Stress & Breakpoint Testing](../testing/reliability-and-test-quality.md#stress-breakpoint-testing)

---

## OOMKill (Exit Code 137) & Memory Limit Thrashing

The Linux kernel abruptly terminates a container with `SIGKILL` (exit 137) when cgroup memory usage—including runtime heaps unaware of container limits—exceeds `limits.memory`, bypassing graceful shutdown and dropping in-flight traffic.

**Prompt Example:**

```text
Eliminate OOMKill (exit code 137) loops in our Go and Node.js pods: set `GOMEMLIMIT` to 80% of `limits.memory` via the Kubernetes Downward API, pass `--max-old-space-size` for Node.js, and alert on `kube_pod_container_status_last_terminated_reason{reason="OOMKilled"}`.
```

**Tags:** `devops` `kubernetes` `containers` `reliability` `failure-mode`

**Related Terms:** [Resource Requests and Limits](./containers-and-orchestration.md#resource-requests-and-limits) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Liveness Probe](./containers-and-orchestration.md#liveness-probe) · [Memory & Resource Leak Testing](../testing/reliability-and-test-quality.md#memory-resource-leak-testing) · [Unbounded Collection & Payload Amplification](../backend/api-design.md#unbounded-collection-payload-amplification)

---

## PID 1 Signal Handling & Zombie Process Reaping

Running an application or shell wrapper directly as container PID 1 causes `SIGTERM` to be silently ignored—forcing a 30-second `SIGKILL` timeout—and leaves orphaned child processes unreaped until the host PID table is exhausted.

**Prompt Example:**

```text
Fix PID 1 signal handling and zombie process reaping in our Dockerfile: switch from shell-form `CMD npm start` to exec-form `ENTRYPOINT ["/sbin/tini", "--", "node", "dist/server.js"]` so `SIGTERM` reaches Node.js immediately and child processes are reaped.
```

**Tags:** `devops` `containers` `docker` `linux` `failure-mode`

**Related Terms:** [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Multi-Stage Docker Build](./containers-and-orchestration.md#multi-stage-docker-build) · [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user)

---

## Pod Termination & Endpoint Drain Race Condition

During Kubernetes pod termination, `SIGTERM` is sent to the container in parallel with asynchronous `EndpointSlice`, kube-proxy, and ingress updates, causing in-flight requests to hit a closed port and fail with 502/503 unless a `preStop` delay buffers the drain.

**Prompt Example:**

```text
Eliminate 502 errors during rolling updates by fixing the pod termination and endpoint drain race condition: add a `lifecycle.preStop` hook that sleeps 10 seconds before `SIGTERM` is delivered, set `terminationGracePeriodSeconds: 45`, and stop accepting new connections only after the `preStop` window.
```

**Tags:** `devops` `kubernetes` `deployment` `zero-downtime` `failure-mode`

**Related Terms:** [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Rolling Update](./deployment-and-release.md#rolling-update)

---

## Liveness Probe Death Spiral (Anti-Pattern)

Wiring a Kubernetes `livenessProbe` to check downstream dependencies such as PostgreSQL or Redis causes a brief dependency blip to restart every healthy application pod at once, escalating a partial hiccup into a full cascading outage.

**Prompt Example:**

```text
Refactor our health endpoints to prevent a liveness probe death spiral: make `/healthz` (liveness) a cheap in-process event-loop check with zero external I/O, and move database and Redis connectivity checks strictly to `/readyz` (readiness) with short timeouts.
```

**Tags:** `devops` `kubernetes` `reliability` `anti-pattern`

**Related Terms:** [Liveness Probe](./containers-and-orchestration.md#liveness-probe) · [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Graceful Degradation & Fallback](../backend/concurrency-resilience.md#graceful-degradation-fallback) · [Connection Pool Exhaustion & Nested Checkout Deadlock](../backend/database-modeling.md#connection-pool-exhaustion-nested-checkout-deadlock)

---

## Conntrack Exhaustion & `ndots:5` DNS Amplification

Kubernetes' default `/etc/resolv.conf` `ndots:5` setting multiplies every external hostname lookup into four or more search-domain UDP queries, flooding CoreDNS and exhausting Linux `nf_conntrack` entries with intermittent 5-second DNS timeouts.

**Prompt Example:**

```text
Mitigate conntrack exhaustion and `ndots:5` DNS amplification in our high-QPS API Deployment: configure `dnsConfig.options` with `ndots:2` and `single-request-reopen`, document trailing-dot FQDNs for external APIs, and add a `node_nf_conntrack_entries` saturation alert.
```

**Tags:** `devops` `kubernetes` `networking` `performance` `failure-mode`

**Related Terms:** [Kubernetes NetworkPolicy](./containers-and-orchestration.md#kubernetes-networkpolicy) · [Latency Histogram Percentiles (p50/p95/p99)](./observability-and-sre.md#latency-histogram-percentiles-p50p95p99) · [USE Method (Utilization, Saturation, Errors)](./observability-and-sre.md#use-method-utilization-saturation-errors) · [Four Golden Signals](./observability-and-sre.md#four-golden-signals) · [Head-of-Line (HoL) Blocking](../backend/concurrency-resilience.md#head-of-line-hol-blocking)

---

## Metastable Failure & Retry Amplification

A self-sustaining degraded state where a transient trigger—such as a cache flush or brief latency spike—ignites retry storms, queue buildup, or thread-pool exhaustion that keep the system overloaded long after the original trigger disappears.

**Prompt Example:**

```text
Design our checkout gateway to resist metastable failure and retry amplification: cap client retries with a 10% retry budget, disable automatic retries on non-idempotent POSTs, add adaptive load shedding when p99 latency exceeds 500ms, and document the emergency traffic-shed runbook to break the sustaining loop.
```

**Tags:** `devops` `sre` `resilience` `distributed-systems` `failure-mode`

**Related Terms:** [Retry Budget](../backend/concurrency-resilience.md#retry-budget) · [Exponential Backoff with Jitter](../backend/concurrency-resilience.md#exponential-backoff-with-jitter) · [Circuit Breaker](../backend/api-design.md#circuit-breaker) · [Load Shedding](../backend/concurrency-resilience.md#load-shedding) · [Chaos Engineering](./observability-and-sre.md#chaos-engineering) · [Connection Pool Exhaustion & Nested Checkout Deadlock](../backend/database-modeling.md#connection-pool-exhaustion-nested-checkout-deadlock) · [Unbounded Agentic Fan-Out (Token & Cost Explosion)](../ai-engineering/failure-modes-and-anti-patterns.md#unbounded-agentic-fan-out-token-cost-explosion)

---

## Grey Failure (Partial / Asymmetric Degradation)

Subtle, asymmetric degradation—such as a single flaky availability zone, packet drops on one NIC, or a slow disk—where control-plane health checks remain green while a subset of real users suffer errors or timeouts.

**Prompt Example:**

```text
Add grey failure detection for our multi-AZ service: slice availability and p99 latency SLIs by `availability_zone` and `node_name`, add an alert when one AZ's error rate deviates by >3x from sibling AZs, and create a runbook for single-AZ traffic evacuation.
```

**Tags:** `devops` `sre` `observability` `resilience` `failure-mode`

**Related Terms:** [Synthetic Monitoring](./observability-and-sre.md#synthetic-monitoring) · [Service Level Indicator (SLI)](./observability-and-sre.md#service-level-indicator-sli) · [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Chaos Engineering](./observability-and-sre.md#chaos-engineering) · [Split-Brain & Stale Leader Writes](../backend/concurrency-resilience.md#split-brain-stale-leader-writes)

---

## Alert Fatigue & Flapping Alerts (Anti-Pattern)

Paging engineers on noisy, cause-based thresholds (like transient CPU spikes) without `for` durations or hysteresis causes alerts to rapidly fire and resolve, desensitizing on-call responders so critical outages get ignored.

**Prompt Example:**

```text
Audit our Prometheus Alertmanager rules to eliminate alert fatigue and flapping alerts: convert noisy CPU/memory pages into symptom-based SLO burn-rate alerts, add `for: 5m` durations and `keep_firing_for: 10m` hysteresis, and configure inhibition rules to suppress downstream symptom pages during an upstream outage.
```

**Tags:** `devops` `sre` `observability` `alerting` `anti-pattern`

**Related Terms:** [Multi-Window Burn-Rate Alerting](./observability-and-sre.md#multi-window-burn-rate-alerting) · [Service Level Objective (SLO)](./observability-and-sre.md#service-level-objective-slo) · [Actionable Runbook Automation](./observability-and-sre.md#actionable-runbook-automation) · [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Notification & Toast Fatigue](../ui-ux/failure-modes-and-anti-patterns.md#notification-toast-fatigue)

---

## Autoscaler Thundering Herd & Cold-Start Oscillation

Rapid scale-up/scale-down flapping or synchronized cold starts after a deploy or traffic burst cause dozens of newly booted pods to hammer shared databases and caches simultaneously, degrading latency and triggering yet another scaling wave.

**Prompt Example:**

```text
Prevent autoscaler thundering herd and cold-start oscillation in our HPA manifest: set `behavior.scaleDown.stabilizationWindowSeconds: 300`, cap `scaleUp` to 25% per minute, enable Envoy/NGINX slow-start traffic ramping for 30s, and jitter initial cache warm-up.
```

**Tags:** `devops` `kubernetes` `scaling` `performance` `failure-mode`

**Related Terms:** [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Cache Stampede Prevention](../backend/system-architecture.md#cache-stampede-prevention) · [Cache Penetration & Cache Avalanche](../backend/system-architecture.md#cache-penetration-cache-avalanche) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing)

---

## PodDisruptionBudget (PDB) Drain Deadlock

Configuring a Kubernetes `PodDisruptionBudget` with `maxUnavailable: 0` or `minAvailable: 1` on a single-replica Deployment permanently blocks voluntary evictions, stalling `kubectl drain`, node OS patching, and Cluster Autoscaler scale-downs indefinitely.

**Prompt Example:**

```text
Audit all `PodDisruptionBudget` manifests for PDB drain deadlocks: reject any PDB with `maxUnavailable: 0` or `minAvailable >= replicas`, enforce `replicas >= 2` whenever a PDB is attached, and add a Prometheus alert when `kube_poddisruptionbudget_status_pod_disruptions_allowed == 0` persists for over 15 minutes.
```

**Tags:** `devops` `kubernetes` `reliability` `anti-pattern` `failure-mode`

**Related Terms:** [Pod Disruption Budget (PDB)](./containers-and-orchestration.md#pod-disruption-budget-pdb) · [Pod Anti-Affinity](./containers-and-orchestration.md#pod-anti-affinity) · [Rolling Update](./deployment-and-release.md#rolling-update) · [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa)

---

## Snowflake Server & Configuration Drift (Anti-Pattern)

Long-lived servers or clusters mutated ad hoc via SSH or cloud console clicks accumulate undocumented tweaks until no one can reproduce them cleanly during an incident or region failover.

**Prompt Example:**

```text
Eliminate snowflake servers in our staging and production environments: disable SSH ingress in security groups, codify all manual NGINX and sysctl tweaks into a Packer AMI + Terraform module, and enforce read-only console roles for day-to-day engineering access.
```

**Tags:** `devops` `infrastructure` `iac` `anti-pattern`

**Related Terms:** [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [GitOps](./deployment-and-release.md#gitops) · [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac)

---

## Monolithic IaC State Blast Radius (Anti-Pattern)

Putting an entire organization's VPC networking, databases, IAM, and application workloads into one giant Terraform/OpenTofu state file causes slow plans, constant lock contention, and catastrophic blast radius from a single bad apply.

**Prompt Example:**

```text
Refactor our monolithic Terraform repo to reduce IaC state blast radius: split the single state file into independent state roots by lifecycle and environment (`network`, `data-stores`, `compute-prod`, `compute-staging`) linked via explicit data sources, and protect stateful resources with `lifecycle { prevent_destroy = true }`.
```

**Tags:** `devops` `iac` `terraform` `architecture` `anti-pattern`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Remote State Locking](./deployment-and-release.md#remote-state-locking) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [GitOps](./deployment-and-release.md#gitops)

---

## Feature Flag Debt & Combinatorial Explosion (Anti-Pattern)

Leaving temporary release flags in production indefinitely multiplies untested flag combinations (`2^N` code paths), bloats evaluation payloads, and causes surprise outages when an ancient flag is accidentally toggled.

**Prompt Example:**

```text
Add governance against feature flag debt and combinatorial explosion: require an `owner`, `type` (`release` vs `ops`), and `expires_at` date in our flag registry schema, and add a CI check that fails builds when any `release` flag stays at 100% rollout past its expiry date.
```

**Tags:** `devops` `release-engineering` `maintainability` `anti-pattern`

**Related Terms:** [Feature Flags](./deployment-and-release.md#feature-flags) · [Progressive Delivery](./deployment-and-release.md#progressive-delivery) · [Canary Release](./deployment-and-release.md#canary-release) · [Regression Test Guard](../testing/reliability-and-test-quality.md#regression-test-guard)

---

## Non-Backward-Compatible Rollback (Schema & Version Skew)

A deployment rollback crashes the previous release because the failed version already executed a destructive database migration or wrote cache/queue payloads in a new format that version N-1 cannot parse.

**Prompt Example:**

```text
Prevent non-backward-compatible rollbacks due to schema and version skew: enforce an automated CI check that blocks `DROP COLUMN` or column renames in the same PR as application code, version all Redis cache keys by payload schema version, and run an N-1 compatibility test against the migrated database.
```

**Tags:** `devops` `deployment` `database` `release-engineering` `failure-mode`

**Related Terms:** [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Canary Release](./deployment-and-release.md#canary-release) · [Accidental Breaking Schema Evolution](../backend/api-design.md#accidental-breaking-schema-evolution) · [Consumer-Driven Contract Testing (CDCT)](../testing/boundary-and-contract-testing.md#consumer-driven-contract-testing-cdct)

---

## Mutable Tag Drift (`:latest` Anti-Pattern)

Referencing floating container tags (`:latest`, `:22-alpine`) or unpinned CI action branches (`@main`) allows identical commits to silently pull breaking upstream changes or compromised binaries across builds and pod restarts.

**Prompt Example:**

```text
Eliminate mutable tag drift across the repository: pin every Dockerfile `FROM` image and Helm chart value to an immutable `@sha256:...` digest, pin GitHub Actions to full 40-char commit SHAs, and add a CI linter that rejects `:latest` or unpinned major-only tags.
```

**Tags:** `devops` `containers` `ci-cd` `supply-chain` `anti-pattern`

**Related Terms:** [Image Digest Pinning](./containers-and-orchestration.md#image-digest-pinning) · [Reproducible Build](./ci-cd-pipelines.md#reproducible-build) · [CI/CD Action SHA Pinning & OIDC Federation](../security/hardening-and-supply-chain.md#cicd-action-sha-pinning-oidc-federation) · [Strict Lockfile & Hash Pinning](../security/hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [Silent Model Drift (Unpinned Snapshot Mutation)](../ai-engineering/failure-modes-and-anti-patterns.md#silent-model-drift-unpinned-snapshot-mutation)

---

## CI Build Cache Poisoning & Cross-Branch Contamination

Sharing writable build or dependency caches between untrusted pull requests and protected release branches lets corrupted artifacts, stale lockfile resolutions, or malicious code from a PR silently contaminate production builds.

**Prompt Example:**

```text
Harden our GitHub Actions and Turborepo remote cache against CI build cache poisoning: give pull-request workflows read-only cache tokens, scope cache keys by branch trust tier and lockfile SHA, and allow cache writes exclusively from protected `main` and release tag builds.
```

**Tags:** `devops` `ci-cd` `security` `caching` `failure-mode`

**Related Terms:** [Pipeline Artifact & Dependency Caching](./ci-cd-pipelines.md#pipeline-artifact-dependency-caching) · [Remote Build Cache](./ci-cd-pipelines.md#remote-build-cache) · [Hermetic Build](./ci-cd-pipelines.md#hermetic-build) · [Ephemeral CI Runner](./ci-cd-pipelines.md#ephemeral-ci-runner) · [Dependency Confusion Defense](../security/hardening-and-supply-chain.md#dependency-confusion-defense) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers)

---

## Clock Skew & Silent Certificate Expiry Cliff

Unsynchronized host clocks or unmonitored TLS/mTLS certificate expirations trigger abrupt fleet-wide outages—rejecting valid JWT/OIDC tokens (`nbf`/`exp`) or breaking TLS handshakes simultaneously across every node.

**Prompt Example:**

```text
Eliminate clock skew and silent certificate expiry cliffs: verify chrony/NTP sync with a Prometheus alert when `abs(node_timex_offset_seconds) > 0.1`, automate TLS/mTLS rotation via cert-manager with a 30-day renewal window, and page if any certificate has fewer than 14 days remaining.
```

**Tags:** `devops` `sre` `security` `tls` `failure-mode`

**Related Terms:** [Mutual TLS (mTLS)](../security/authentication-and-access-control.md#mutual-tls-mtls) · [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation) · [OIDC Workload Identity Federation](./ci-cd-pipelines.md#oidc-workload-identity-federation) · [Clock Skew & Non-Monotonic Wall-Clock Bugs](../backend/concurrency-resilience.md#clock-skew-non-monotonic-wall-clock-bugs) · [Clock & Calendar Boundary Flakiness](../testing/failure-modes-and-anti-patterns.md#clock-calendar-boundary-flakiness)

---

## Cascading Overload Failure (Domino Collapse)

When one replica or availability zone fails, traffic shifts onto remaining peers—pushing them past saturation into unbounded queue buildup, thread/GC exhaustion, and domino-style collapse across the entire fleet unless bounded queues, N+2 headroom, and load shedding intervene.

**Prompt Example:**

```text
Harden our order-processing tier against cascading overload failure: enforce bounded in-memory request queues with immediate HTTP 503 rejection when full, propagate tight RPC deadlines, enable client-side adaptive throttling, and verify N+2 zone-loss capacity headroom.
```

**Tags:** `devops` `sre` `resilience` `overload-protection` `failure-mode`

**Related Terms:** [Metastable Failure & Retry Amplification](./failure-modes-and-anti-patterns.md#metastable-failure-retry-amplification) · [Load Shedding](../backend/concurrency-resilience.md#load-shedding) · [Client-Side Adaptive Throttling](./observability-and-sre.md#client-side-adaptive-throttling) · [Request Criticality Tiers & Priority Shedding](./observability-and-sre.md#request-criticality-tiers-priority-shedding) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation) · [Queue-Based Load Leveling Pattern](../backend/concurrency-resilience.md#queue-based-load-leveling-pattern) · [Bulkhead Isolation Pattern](../backend/concurrency-resilience.md#bulkhead-isolation-pattern) · [Retry Budget](../backend/concurrency-resilience.md#retry-budget)

---

## Sticky-Session & Local-Disk State Coupling (Anti-Pattern)

Storing login sessions, uploaded files, or in-process locks inside container RAM or local disk forces sticky load-balancer routing and causes silent user logouts, data loss, and hot-spot skew whenever pods scale down, restart, or evict.

**Prompt Example:**

```text
Audit our web backend for sticky-session and local-disk state coupling: remove cookie-affinity Ingress annotations, replace local `multer` disk uploads and in-memory rate-limit counters with S3 and Redis, and verify zero session drops during a rolling pod restart.
```

**Tags:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**Related Terms:** [Stateless Share-Nothing Process Architecture](./containers-and-orchestration.md#stateless-share-nothing-process-architecture) · [Backing Services as Attached Resources](./deployment-and-release.md#backing-services-as-attached-resources) · [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Rolling Update](./deployment-and-release.md#rolling-update) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading) · [Distributed Lock & Fencing Tokens](../backend/concurrency-resilience.md#distributed-lock-fencing-tokens)

---

## Slow Startup & Non-Disposable Process Anti-Pattern

Processes that take minutes to boot (running inline DB migrations, synchronously warming giant caches, or compiling assets on startup) or ignore `SIGTERM` break elastic autoscaling, stall rolling deployments, and drop in-flight work during node drains.

**Prompt Example:**

```text
Fix our slow-startup disposability violations: extract DB migrations into a pre-deploy `Job`, lazy-load ML/lookup caches in the background after serving health checks, and add a `SIGTERM` handler that stops accepting new work and drains in-flight requests within 15 seconds.
```

**Tags:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**Related Terms:** [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Pod Termination & Endpoint Drain Race Condition](./failure-modes-and-anti-patterns.md#pod-termination-endpoint-drain-race-condition) · [One-Off Admin & Migration Processes](./deployment-and-release.md#one-off-admin-migration-processes) · [Autoscaler Thundering Herd & Cold-Start Oscillation](./failure-modes-and-anti-patterns.md#autoscaler-thundering-herd-cold-start-oscillation) · [Health Endpoint Monitoring Pattern](../backend/api-design.md#health-endpoint-monitoring-pattern)

---

## Full-Mesh Connection Explosion (`M × N` Scaling Wall)

When every client pod opens persistent HTTP/2, gRPC, or database connections to every backend replica, scaling both tiers creates quadratic (`M × N`) socket, TLS memory, and health-check overhead that exhausts file descriptors and crashes services.

**Prompt Example:**

```text
Eliminate the full-mesh connection explosion between our 300 API pods and 250 backend pods: introduce deterministic backend subsetting (`subsetSize = 25`) in our gRPC/Envoy client config and place PgBouncer in transaction-pooling mode in front of PostgreSQL.
```

**Tags:** `devops` `sre` `networking` `scalability` `failure-mode`

**Related Terms:** [Deterministic Backend Subsetting](./containers-and-orchestration.md#deterministic-backend-subsetting) · [Dynamic Service Discovery & Endpoint Resolution](./containers-and-orchestration.md#dynamic-service-discovery-endpoint-resolution) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Connection Pool Exhaustion & Nested Checkout Deadlock](../backend/database-modeling.md#connection-pool-exhaustion-nested-checkout-deadlock)
