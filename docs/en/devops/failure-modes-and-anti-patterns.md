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

- [OOMKill (Exit Code 137) & Memory Limit Thrashing](#oomkill-exit-code-137-memory-limit-thrashing)
- [PID 1 Signal Handling & Zombie Process Reaping](#pid-1-signal-handling-zombie-process-reaping)
- [Alert Fatigue & Flapping Alerts (Anti-Pattern)](#alert-fatigue-flapping-alerts-anti-pattern)
- [Snowflake Server & Configuration Drift (Anti-Pattern)](#snowflake-server-configuration-drift-anti-pattern)
- [Feature Flag Debt & Combinatorial Explosion (Anti-Pattern)](#feature-flag-debt-combinatorial-explosion-anti-pattern)
- [Non-Backward-Compatible Rollback (Schema & Version Skew)](#non-backward-compatible-rollback-schema-version-skew)
- [Mutable Tag Drift (`:latest` Anti-Pattern)](#mutable-tag-drift-latest-anti-pattern)
- [CI Build Cache Poisoning & Cross-Branch Contamination](#ci-build-cache-poisoning-cross-branch-contamination)
- [Clock Skew & Silent Certificate Expiry Cliff](#clock-skew-silent-certificate-expiry-cliff)
- [Sticky-Session & Local-Disk State Coupling (Anti-Pattern)](#sticky-session-local-disk-state-coupling-anti-pattern)
- [Slow Startup & Non-Disposable Process Anti-Pattern](#slow-startup-non-disposable-process-anti-pattern)

---

## OOMKill (Exit Code 137) & Memory Limit Thrashing

The Linux kernel abruptly terminates a container with `SIGKILL` (exit 137) when cgroup memory usage—including runtime heaps unaware of container limits—exceeds `limits.memory`, bypassing graceful shutdown and dropping in-flight traffic.

**Prompt Example:**

```text
Eliminate OOMKill (exit code 137) loops in our Go and Node.js pods: set `GOMEMLIMIT` to 80% of `limits.memory` via the Kubernetes Downward API, pass `--max-old-space-size` for Node.js, and alert on `kube_pod_container_status_last_terminated_reason{reason="OOMKilled"}`.
```

**Tags:** `devops` `kubernetes` `containers` `reliability` `failure-mode`

**Related Terms:** [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Memory & Resource Leak Testing](../testing/reliability-and-test-quality.md#memory-resource-leak-testing) · [Unbounded Collection & Payload Amplification](../backend/api-design.md#unbounded-collection-payload-amplification)

---

## PID 1 Signal Handling & Zombie Process Reaping

Running an application or shell wrapper directly as container PID 1 causes `SIGTERM` to be silently ignored—forcing a 30-second `SIGKILL` timeout—and leaves orphaned child processes unreaped until the host PID table is exhausted.

**Prompt Example:**

```text
Fix PID 1 signal handling and zombie process reaping in our Dockerfile: switch from shell-form `CMD npm start` to exec-form `ENTRYPOINT ["/sbin/tini", "--", "node", "dist/server.js"]` so `SIGTERM` reaches Node.js immediately and child processes are reaped.
```

**Tags:** `devops` `containers` `docker` `linux` `failure-mode`

**Related Terms:** [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user)

---

## Alert Fatigue & Flapping Alerts (Anti-Pattern)

Paging engineers on noisy, cause-based thresholds (like transient CPU spikes) without `for` durations or hysteresis causes alerts to rapidly fire and resolve, desensitizing on-call responders so critical outages get ignored.

**Prompt Example:**

```text
Audit our Prometheus Alertmanager rules to eliminate alert fatigue and flapping alerts: convert noisy CPU/memory pages into symptom-based SLO burn-rate alerts, add `for: 5m` durations and `keep_firing_for: 10m` hysteresis, and configure inhibition rules to suppress downstream symptom pages during an upstream outage.
```

**Tags:** `devops` `sre` `observability` `alerting` `anti-pattern`

**Related Terms:** [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Notification & Toast Fatigue](../ui-ux/failure-modes-and-anti-patterns.md#notification-toast-fatigue)

---

## Snowflake Server & Configuration Drift (Anti-Pattern)

Long-lived servers or clusters mutated ad hoc via SSH or cloud console clicks accumulate undocumented tweaks until no one can reproduce them cleanly during an incident or region failover.

**Prompt Example:**

```text
Eliminate snowflake servers in our staging and production environments: disable SSH ingress in security groups, codify all manual NGINX and sysctl tweaks into a Packer AMI + Terraform module, and enforce read-only console roles for day-to-day engineering access.
```

**Tags:** `devops` `infrastructure` `iac` `anti-pattern`

**Related Terms:** [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac)

---

## Feature Flag Debt & Combinatorial Explosion (Anti-Pattern)

Leaving temporary release flags in production indefinitely multiplies untested flag combinations (`2^N` code paths), bloats evaluation payloads, and causes surprise outages when an ancient flag is accidentally toggled.

**Prompt Example:**

```text
Add governance against feature flag debt and combinatorial explosion: require an `owner`, `type` (`release` vs `ops`), and `expires_at` date in our flag registry schema, and add a CI check that fails builds when any `release` flag stays at 100% rollout past its expiry date.
```

**Tags:** `devops` `release-engineering` `maintainability` `anti-pattern`

**Related Terms:** [Feature Flags](./deployment-and-release.md#feature-flags) · [Canary Release](./deployment-and-release.md#canary-release) · [Regression Test Guard](../testing/reliability-and-test-quality.md#regression-test-guard)

---

## Non-Backward-Compatible Rollback (Schema & Version Skew)

A deployment rollback crashes the previous release because the failed version already executed a destructive database migration or wrote cache/queue payloads in a new format that version N-1 cannot parse.

```mermaid
flowchart LR
  V2["Deploy v2 + Destructive Column Drop"] --> Bug["v2 Fails in Prod"]
  Bug --> Rollback["Rollback Code to v1"]
  Rollback --> Crash["v1 Crashes: Missing Column!"]
```

**Prompt Example:**

```text
Prevent non-backward-compatible rollbacks due to schema and version skew: enforce an automated CI check that blocks `DROP COLUMN` or column renames in the same PR as application code, version all Redis cache keys by payload schema version, and run an N-1 compatibility test against the migrated database.
```

**Tags:** `devops` `deployment` `database` `release-engineering` `failure-mode`

**Related Terms:** [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Canary Release](./deployment-and-release.md#canary-release) · [Accidental Breaking Schema Evolution](../backend/api-design.md#accidental-breaking-schema-evolution)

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

**Related Terms:** [Pipeline Artifact & Dependency Caching](./ci-cd-pipelines.md#pipeline-artifact-dependency-caching) · [Ephemeral CI Runner](./ci-cd-pipelines.md#ephemeral-ci-runner) · [Dependency Confusion Defense](../security/hardening-and-supply-chain.md#dependency-confusion-defense) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers)

---

## Clock Skew & Silent Certificate Expiry Cliff

Unsynchronized host clocks or unmonitored TLS/mTLS certificate expirations trigger abrupt fleet-wide outages—rejecting valid JWT/OIDC tokens (`nbf`/`exp`) or breaking TLS handshakes simultaneously across every node.

**Prompt Example:**

```text
Eliminate clock skew and silent certificate expiry cliffs: verify chrony/NTP sync with a Prometheus alert when `abs(node_timex_offset_seconds) > 0.1`, automate TLS/mTLS rotation via cert-manager with a 30-day renewal window, and page if any certificate has fewer than 14 days remaining.
```

**Tags:** `devops` `sre` `security` `tls` `failure-mode`

**Related Terms:** [Dead Man's Switch (Watchdog Alert)](./observability-and-sre.md#dead-mans-switch-watchdog-alert) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation) · [OIDC Workload Identity Federation](./ci-cd-pipelines.md#oidc-workload-identity-federation) · [Clock Skew & Non-Monotonic Wall-Clock Bugs](../backend/concurrency-resilience.md#clock-skew-non-monotonic-wall-clock-bugs) · [Clock & Calendar Boundary Flakiness](../testing/failure-modes-and-anti-patterns.md#clock-calendar-boundary-flakiness)

---

## Sticky-Session & Local-Disk State Coupling (Anti-Pattern)

Storing login sessions, uploaded files, or in-process locks inside container RAM or local disk forces sticky load-balancer routing and causes silent user logouts, data loss, and hot-spot skew whenever pods scale down, restart, or evict.

**Prompt Example:**

```text
Audit our web backend for sticky-session and local-disk state coupling: remove cookie-affinity Ingress annotations, replace local `multer` disk uploads and in-memory rate-limit counters with S3 and Redis, and verify zero session drops during a rolling pod restart.
```

**Tags:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**Related Terms:** [Stateless Share-Nothing Process Architecture](./containers-and-orchestration.md#stateless-share-nothing-process-architecture) · [Backing Services as Attached Resources](./deployment-and-release.md#backing-services-as-attached-resources) · [Rolling Update](./deployment-and-release.md#rolling-update) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading)

---

## Slow Startup & Non-Disposable Process Anti-Pattern

Processes that take minutes to boot (running inline DB migrations, synchronously warming giant caches, or compiling assets on startup) or ignore `SIGTERM` break elastic autoscaling, stall rolling deployments, and drop in-flight work during node drains.

**Prompt Example:**

```text
Fix our slow-startup disposability violations: extract DB migrations into a pre-deploy `Job`, lazy-load ML/lookup caches in the background after serving health checks, and add a `SIGTERM` handler that stops accepting new work and drains in-flight requests within 15 seconds.
```

**Tags:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**Related Terms:** [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [One-Off Admin & Migration Processes](./deployment-and-release.md#one-off-admin-migration-processes) · [Health Endpoint Monitoring Pattern](../backend/api-design.md#health-endpoint-monitoring-pattern)
