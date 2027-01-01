---
title: "Deployment & Release Engineering"
domain: devops
topic: deployment-and-release
lang: en
tags:
  - devops
  - deployment-and-release
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/devops/deployment-and-release.md) | [日本語](../../ja/devops/deployment-and-release.md)

# Deployment & Release Engineering

> **DevOps** — Zero-downtime release strategies, progressive delivery, GitOps reconciliation, and Infrastructure as Code patterns for safe production rollouts.

## Terms on This Page

- [Blue-Green Deployment](#blue-green-deployment)
- [Canary Release](#canary-release)
- [Rolling Update](#rolling-update)
- [Feature Flags](#feature-flags)
- [Immutable Infrastructure](#immutable-infrastructure)
- [Infrastructure Drift Detection](#infrastructure-drift-detection)
- [Infrastructure as Code (IaC)](#infrastructure-as-code-iac)
- [Ephemeral Preview Environment](#ephemeral-preview-environment)
- [Automated Rollback](#automated-rollback)
- [Zero-Downtime Deployment](#zero-downtime-deployment)
- [Environment-Injected Configuration (12-Factor Config)](#environment-injected-configuration-12-factor-config)
- [Backing Services as Attached Resources](#backing-services-as-attached-resources)
- [Dev/Prod Environment Parity](#devprod-environment-parity)
- [One-Off Admin & Migration Processes](#one-off-admin-migration-processes)

---

## Blue-Green Deployment

Run two identical production environments (Blue active, Green staging), validate the new release on Green, and atomically cut over load-balancer traffic for instant rollback capability.

```mermaid
flowchart LR
  Users["Live Traffic"] --> LB["Load Balancer / Router"]
  LB -->|"100% Current"| Blue["Blue (v1)"]
  LB -.->|"Instant Cutover"| Green["Green (v2 - Tested)"]
```

**Prompt Example:**

```text
Configure a blue-green deployment in AWS ALB and Terraform with two target groups (`blue` and `green`), an automated smoke test against the idle listener on port 8443, and a single-variable traffic switch.
```

**Tags:** `devops` `deployment` `zero-downtime` `release`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite) · [Embedding Drift & Index Re-indexing](../ai-engineering/rag-and-retrieval.md#embedding-drift-index-re-indexing) · [Subdomain Takeover (Dangling DNS)](../security/failure-modes-and-anti-patterns.md#subdomain-takeover-dangling-dns)

---

## Canary Release

Route a small percentage of live production traffic (e.g., 5% -> 25% -> 100%) to a new version while monitoring error rates and latency, limiting blast radius before full rollout.

```mermaid
flowchart LR
  Users["Live Traffic"] --> LB["Traffic Router"]
  LB -->|"95% Traffic"| Stable["Stable (v1)"]
  LB -->|"5% Traffic"| Canary["Canary (v2)"]
  Canary --> Metrics{"Metrics Healthy?"}
  Metrics -->|Yes| Ramp["Ramp to 100%"]
  Metrics -->|No| Rollback["Rollback to v1"]
```

**Prompt Example:**

```text
Write an Argo Rollouts `Rollout` manifest for a canary release that shifts traffic 5% -> 20% -> 50% -> 100% via NGINX Ingress, pausing 5 minutes at each step and running a Prometheus error-rate `AnalysisTemplate`.
```

**Tags:** `devops` `deployment` `progressive-delivery` `release`

**Related Terms:** [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite)

---

## Rolling Update

Incrementally replace old application instances with new ones using bounded `maxSurge` and `maxUnavailable` quotas so capacity stays intact while the fleet converges on the new version.

```mermaid
flowchart LR
  S1["Batch 1: Replace Pod 1 -> v2"] --> S2["Health Check Pass"]
  S2 --> S3["Batch 2: Replace Pod 2 -> v2"]
  S3 --> S4["Batch 3: Replace Pod 3 -> v2"]
```

**Prompt Example:**

```text
Configure the Kubernetes Deployment `strategy.rollingUpdate` with `maxSurge: 25%` and `maxUnavailable: 0` alongside `minReadySeconds: 15` so new pods pass readiness checks before old pods terminate.
```

**Tags:** `devops` `deployment` `kubernetes` `zero-downtime`

**Related Terms:** [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Stale Deployment Chunk Load Error](../frontend/failure-modes-and-anti-patterns.md#stale-deployment-chunk-load-error)

---

## Feature Flags

Decouple code deployment from feature release using runtime configuration toggles, allowing instant kill-switches, percentage rollouts, and targeted cohort testing without redeploying.

```mermaid
flowchart LR
  Deploy["Deploy Code to Prod"] --> Eval{"Flag Enabled for User?"}
  Eval -->|Yes| New["New Feature Path"]
  Eval -->|No| Old["Existing Path"]
```

**Prompt Example:**

```text
Wrap the new recommendation engine behind an OpenFeature flag (`new-recommender-v2`) with deterministic user-ID bucketing, a safe fallback to v1 on provider outage, and a kill-switch override.
```

**Tags:** `devops` `release` `progressive-delivery` `decoupling`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Graceful Degradation & Fallback](../backend/concurrency-resilience.md#graceful-degradation-fallback)

---

## Immutable Infrastructure

Never SSH into or patch running servers in place; instead, bake versioned machine or container images and replace entire instances cleanly to eliminate configuration snowflakes.

**Prompt Example:**

```text
Replace the Ansible in-place patching playbook with a Packer template that bakes a hardened AWS AMI on every merge to `main`, then triggers an Auto Scaling Group instance refresh for immutable infrastructure.
```

**Tags:** `devops` `infrastructure` `reliability` `reproducibility`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection)

---

## Infrastructure Drift Detection

Scheduled automated comparison between declared IaC state and live cloud resources to surface unauthorized manual console edits before they cause silent outages or failed deployments.

```mermaid
flowchart LR
  Code["IaC Desired State (Git)"] --> Diff{"Compare State"}
  Live["Live Cloud Resources"] --> Diff
  Diff -->|Match| Ok["In Sync"]
  Diff -->|Mismatch| Alert["Flag Drift & Reconcile"]
```

**Prompt Example:**

```text
Add a scheduled GitHub Actions workflow that runs `terraform plan -detailed-exitcode` nightly against production, alerts Slack with a summarized diff on exit code 2 (drift detected), and never auto-applies.
```

**Tags:** `devops` `iac` `reliability` `governance`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac)

---

## Infrastructure as Code (IaC)

Provision and manage cloud networks, compute, and IAM through version-controlled declarative modules so environments are peer-reviewed, repeatable, and auditable.

**Prompt Example:**

```text
Structure this AWS VPC and RDS setup as reusable Terraform Infrastructure as Code modules with strict input validation rules, explicit provider version constraints, and zero hardcoded environment IDs.
```

**Tags:** `devops` `iac` `automation` `reproducibility`

**Related Terms:** [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure)

---

## Ephemeral Preview Environment

An isolated, short-lived full-stack environment automatically spun up per pull request with its own URL and seeded database, then torn down on merge or close to eliminate shared-staging bottlenecks.

**Prompt Example:**

```text
Create a GitHub Actions workflow that provisions an ephemeral preview environment per PR in Kubernetes namespace `pr-<number>` with an isolated Postgres schema, posts the preview URL on the PR, and deletes the namespace on PR close.
```

**Tags:** `devops` `deployment` `preview` `automation`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Broad-Stack Test](../testing/test-architecture.md#broad-stack-test) · [Component Test](../testing/test-architecture.md#component-test) · [Automated Teardown](../testing/reliability-and-test-quality.md#automated-teardown)

---

## Automated Rollback

Automatically abort a rollout and revert traffic to the last known-good revision the moment real-time health metrics (5xx rate, p99 latency, or crash loops) breach predefined thresholds.

```mermaid
flowchart LR
  Release["Deploy v2"] --> Monitor["Watch Error Rate & Latency"]
  Monitor --> Check{"SLO Breached?"}
  Check -->|No| Keep["Keep v2"]
  Check -->|Yes| Revert["Auto-Revert to v1"]
```

**Prompt Example:**

```text
Add automated rollback to our Argo Rollouts canary pipeline: query Prometheus every 60s for 5xx error rate > 1% or p99 latency > 400ms, and immediately revert traffic to the stable ReplicaSet on breach.
```

**Tags:** `devops` `deployment` `reliability` `release`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Circuit Breaker](../backend/api-design.md#circuit-breaker)

---

## Zero-Downtime Deployment

End-to-end release engineering guaranteeing zero dropped user requests during rollouts by combining readiness gates, graceful connection draining, backward-compatible DB migrations, and rolling/blue-green cutovers.

```mermaid
flowchart LR
  Start["Start New Instance"] --> Ready["Readiness Probe Passes"]
  Ready --> Route["Shift Traffic to New"]
  Route --> Drain["Drain Old Connections"]
  Drain --> Stop["Terminate Old Instance"]
```

**Prompt Example:**

```text
Audit our deployment pipeline for zero-downtime deployment gaps: verify `readinessProbe`, `preStop` drain, `maxUnavailable: 0`, HTTP keep-alive timeout alignment with the ALB, and backward-compatible schema migrations.
```

**Tags:** `devops` `deployment` `availability` `zero-downtime`

**Related Terms:** [Rolling Update](./deployment-and-release.md#rolling-update) · [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation) · [DDL Lock Queue Amplification](../backend/database-modeling.md#ddl-lock-queue-amplification) · [Service Worker Caching Strategies](../frontend/rendering-and-architecture.md#service-worker-caching-strategies)

---

## Environment-Injected Configuration (12-Factor Config)

Strictly separate deploy-varying configuration (resource URLs, credentials, hostnames) from code by injecting values via environment variables and fail-fast schema validation at startup, so the exact same artifact promotes unchanged across environments.

**Prompt Example:**

```text
Refactor our app configuration to follow 12-Factor environment-injected config: remove `config/prod.json` and `NODE_ENV`-branched constants, and add a Zod startup schema (`env.ts`) that validates required environment variables and exits non-zero on missing or malformed values.
```

**Tags:** `devops` `twelve-factor` `configuration` `release-management`

**Related Terms:** [Build-Once, Promote-Everywhere](./ci-cd-pipelines.md#build-once-promote-everywhere) · [Runtime Secrets Injection](../security/cryptography-and-secrets.md#runtime-secrets-injection) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation)

---

## Backing Services as Attached Resources

Treat every network-consumed dependency—databases, caches, message brokers, SMTP relays, object stores—as a loosely coupled attached resource addressed solely by URL/credentials in config, enabling swaps between local containers and managed cloud services with zero code changes.

**Prompt Example:**

```text
Decouple our storage and queue layers to treat backing services as attached resources: replace hardcoded AWS SDK region/bucket assumptions with a standard S3-compatible endpoint URL (`OBJECT_STORE_URL`) and `REDIS_URL` so local MinIO/Redis swaps cleanly to managed cloud services.
```

**Tags:** `devops` `twelve-factor` `architecture` `cloud-native`

**Related Terms:** [Environment-Injected Configuration (12-Factor Config)](./deployment-and-release.md#environment-injected-configuration-12-factor-config) · [Stateless Share-Nothing Process Architecture](./containers-and-orchestration.md#stateless-share-nothing-process-architecture) · [Connection Pooling](../backend/database-modeling.md#connection-pooling)

---

## Dev/Prod Environment Parity

Eliminate the tools, time, and backing-service gap between local development and production by running identical database engines, cache versions, and containerized runtimes locally instead of lightweight substitutes like SQLite or in-memory mocks.

**Prompt Example:**

```text
Enforce dev/prod parity in our repository: replace the local SQLite and in-memory Redis fallbacks with a `compose.yaml` pinning the exact production PostgreSQL 16 and Redis 7 image digests, plus a devcontainer matching our production Node.js runtime.
```

**Tags:** `devops` `twelve-factor` `containers` `developer-experience`

**Related Terms:** [Backing Services as Attached Resources](./deployment-and-release.md#backing-services-as-attached-resources) · [Test-DB Dialect Parity Gap](../testing/failure-modes-and-anti-patterns.md#test-db-dialect-parity-gap) · [Ephemeral Preview Environment](./deployment-and-release.md#ephemeral-preview-environment) · [Database Sandbox](../testing/test-doubles-and-isolation.md#database-sandbox) · [Chained Tests (Interacting Tests)](../testing/failure-modes-and-anti-patterns.md#chained-tests-interacting-tests)

---

## One-Off Admin & Migration Processes

Run database schema migrations, data backfills, and operational maintenance scripts as isolated one-off processes (e.g., Kubernetes `Job` or Helm pre-upgrade hook) using the exact same release image and config rather than SSHing into live containers or running migrations inside app startup.

**Prompt Example:**

```text
Move Prisma/Flyway migrations out of the container entrypoint into a dedicated Kubernetes `Job` (Helm `pre-upgrade` hook) following the one-off admin processes pattern, using the exact release image digest, `backoffLimit: 1`, and `activeDeadlineSeconds: 600`.
```

**Tags:** `devops` `twelve-factor` `kubernetes` `deployment`

**Related Terms:** [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Environment-Injected Configuration (12-Factor Config)](./deployment-and-release.md#environment-injected-configuration-12-factor-config) · [Idempotent Background Jobs & Checkpointing](../backend/concurrency-resilience.md#idempotent-background-jobs-checkpointing)
