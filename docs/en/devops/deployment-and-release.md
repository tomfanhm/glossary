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
- [Traffic Shadowing](#traffic-shadowing)
- [Immutable Infrastructure](#immutable-infrastructure)
- [GitOps](#gitops)
- [Infrastructure Drift Detection](#infrastructure-drift-detection)
- [Infrastructure as Code (IaC)](#infrastructure-as-code-iac)
- [Remote State Locking](#remote-state-locking)
- [Ephemeral Preview Environment](#ephemeral-preview-environment)
- [Automated Rollback](#automated-rollback)
- [Progressive Delivery](#progressive-delivery)
- [Declarative Reconciliation Loop](#declarative-reconciliation-loop)
- [Zero-Downtime Deployment](#zero-downtime-deployment)
- [Helm Chart Templating](#helm-chart-templating)
- [Kustomize Overlays](#kustomize-overlays)
- [Environment-Injected Configuration (12-Factor Config)](#environment-injected-configuration-12-factor-config)
- [Backing Services as Attached Resources](#backing-services-as-attached-resources)
- [Dev/Prod Environment Parity](#devprod-environment-parity)
- [One-Off Admin & Migration Processes](#one-off-admin-migration-processes)
- [Internal Developer Platform (Platform Engineering Golden Paths)](#internal-developer-platform-platform-engineering-golden-paths)

---

## Blue-Green Deployment

Run two identical production environments (Blue active, Green staging), validate the new release on Green, and atomically cut over load-balancer traffic for instant rollback capability.

**Prompt Example:**

```text
Configure a blue-green deployment in AWS ALB and Terraform with two target groups (`blue` and `green`), an automated smoke test against the idle listener on port 8443, and a single-variable traffic switch.
```

**Tags:** `devops` `deployment` `zero-downtime` `release`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite) · [Embedding Drift & Index Re-indexing](../ai-engineering/rag-and-retrieval.md#embedding-drift-index-re-indexing) · [Subdomain Takeover (Dangling DNS)](../security/failure-modes-and-anti-patterns.md#subdomain-takeover-dangling-dns)

---

## Canary Release

Route a small percentage of live production traffic (e.g., 5% -> 25% -> 100%) to a new version while monitoring error rates and latency, limiting blast radius before full rollout.

**Prompt Example:**

```text
Write an Argo Rollouts `Rollout` manifest for a canary release that shifts traffic 5% -> 20% -> 50% -> 100% via NGINX Ingress, pausing 5 minutes at each step and running a Prometheus error-rate `AnalysisTemplate`.
```

**Tags:** `devops` `deployment` `progressive-delivery` `release`

**Related Terms:** [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Progressive Delivery](./deployment-and-release.md#progressive-delivery) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Strangler Fig Pattern](../backend/system-architecture.md#strangler-fig-pattern) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite) · [Shadow Evaluation](../ai-engineering/evaluation-and-guardrails.md#shadow-evaluation)

---

## Rolling Update

Incrementally replace old application instances with new ones using bounded `maxSurge` and `maxUnavailable` quotas so capacity stays intact while the fleet converges on the new version.

**Prompt Example:**

```text
Configure the Kubernetes Deployment `strategy.rollingUpdate` with `maxSurge: 25%` and `maxUnavailable: 0` alongside `minReadySeconds: 15` so new pods pass readiness checks before old pods terminate.
```

**Tags:** `devops` `deployment` `kubernetes` `zero-downtime`

**Related Terms:** [Zero-Downtime Deployment](./deployment-and-release.md#zero-downtime-deployment) · [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Stale Deployment Chunk Load Error](../frontend/failure-modes-and-anti-patterns.md#stale-deployment-chunk-load-error)

---

## Feature Flags

Decouple code deployment from feature release using runtime configuration toggles, allowing instant kill-switches, percentage rollouts, and targeted cohort testing without redeploying.

**Prompt Example:**

```text
Wrap the new recommendation engine behind an OpenFeature flag (`new-recommender-v2`) with deterministic user-ID bucketing, a safe fallback to v1 on provider outage, and a kill-switch override.
```

**Tags:** `devops` `release` `progressive-delivery` `decoupling`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Progressive Delivery](./deployment-and-release.md#progressive-delivery) · [Traffic Shadowing](./deployment-and-release.md#traffic-shadowing) · [Graceful Degradation & Fallback](../backend/concurrency-resilience.md#graceful-degradation-fallback)

---

## Traffic Shadowing

Asynchronous mirroring of live production requests to a dark candidate service whose responses are discarded, validating real-world performance and behavior with zero user impact.

**Prompt Example:**

```text
Configure an Istio `VirtualService` to mirror 10% of production `GET /v1/search` requests via traffic shadowing to `search-v2`, discarding mirrored responses while logging diff metrics.
```

**Tags:** `devops` `deployment` `testing` `networking`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Progressive Delivery](./deployment-and-release.md#progressive-delivery) · [Strangler Fig Pattern](../backend/system-architecture.md#strangler-fig-pattern) · [Differential Testing](../testing/boundary-and-contract-testing.md#differential-testing) · [Shadow Evaluation](../ai-engineering/evaluation-and-guardrails.md#shadow-evaluation)

---

## Immutable Infrastructure

Never SSH into or patch running servers in place; instead, bake versioned machine or container images and replace entire instances cleanly to eliminate configuration snowflakes.

**Prompt Example:**

```text
Replace the Ansible in-place patching playbook with a Packer template that bakes a hardened AWS AMI on every merge to `main`, then triggers an Auto Scaling Group instance refresh for immutable infrastructure.
```

**Tags:** `devops` `infrastructure` `reliability` `reproducibility`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [Deployment Stamps Pattern](../backend/system-architecture.md#deployment-stamps-pattern)

---

## GitOps

Treat a Git repository as the single source of truth for declarative infrastructure and application state, with an in-cluster controller continuously syncing live clusters to match Git.

**Prompt Example:**

```text
Set up an Argo CD `ApplicationSet` implementing GitOps with pull-based sync, automated pruning (`prune: true`), self-healing (`selfHeal: true`), and separate environment branches/overlays for staging and production.
```

**Tags:** `devops` `kubernetes` `deployment` `automation`

**Related Terms:** [Declarative Reconciliation Loop](./deployment-and-release.md#declarative-reconciliation-loop) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [Kustomize Overlays](./deployment-and-release.md#kustomize-overlays)

---

## Infrastructure Drift Detection

Scheduled automated comparison between declared IaC state and live cloud resources to surface unauthorized manual console edits before they cause silent outages or failed deployments.

**Prompt Example:**

```text
Add a scheduled GitHub Actions workflow that runs `terraform plan -detailed-exitcode` nightly against production, alerts Slack with a summarized diff on exit code 2 (drift detected), and never auto-applies.
```

**Tags:** `devops` `iac` `reliability` `governance`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [GitOps](./deployment-and-release.md#gitops) · [Declarative Reconciliation Loop](./deployment-and-release.md#declarative-reconciliation-loop) · [External Configuration Store Pattern](../backend/system-architecture.md#external-configuration-store-pattern)

---

## Infrastructure as Code (IaC)

Provision and manage cloud networks, compute, and IAM through version-controlled declarative modules so environments are peer-reviewed, repeatable, and auditable.

**Prompt Example:**

```text
Structure this AWS VPC and RDS setup as reusable Terraform Infrastructure as Code modules with strict input validation rules, explicit provider version constraints, and zero hardcoded environment IDs.
```

**Tags:** `devops` `iac` `automation` `reproducibility`

**Related Terms:** [Remote State Locking](./deployment-and-release.md#remote-state-locking) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Deployment Stamps Pattern](../backend/system-architecture.md#deployment-stamps-pattern)

---

## Remote State Locking

Store IaC state in a versioned, encrypted remote backend with distributed mutual-exclusion locks so concurrent CI runs or engineers cannot corrupt shared infrastructure state.

**Prompt Example:**

```text
Configure Terraform's S3 remote backend with server-side KMS encryption, S3 versioning, and native lockfile (`use_lockfile = true`) remote state locking so parallel CI runs fail fast instead of corrupting state.
```

**Tags:** `devops` `iac` `terraform` `concurrency`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection)

---

## Ephemeral Preview Environment

An isolated, short-lived full-stack environment automatically spun up per pull request with its own URL and seeded database, then torn down on merge or close to eliminate shared-staging bottlenecks.

**Prompt Example:**

```text
Create a GitHub Actions workflow that provisions an ephemeral preview environment per PR in Kubernetes namespace `pr-<number>` with an isolated Postgres schema, posts the preview URL on the PR, and deletes the namespace on PR close.
```

**Tags:** `devops` `deployment` `preview` `automation`

**Related Terms:** [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [GitOps](./deployment-and-release.md#gitops) · [Helm Chart Templating](./deployment-and-release.md#helm-chart-templating) · [Ephemeral Containers (Testcontainers)](../testing/test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Broad-Stack Test](../testing/test-architecture.md#broad-stack-test) · [Component Test](../testing/test-architecture.md#component-test) · [Automated Teardown](../testing/reliability-and-test-quality.md#automated-teardown)

---

## Automated Rollback

Automatically abort a rollout and revert traffic to the last known-good revision the moment real-time health metrics (5xx rate, p99 latency, or crash loops) breach predefined thresholds.

**Prompt Example:**

```text
Add automated rollback to our Argo Rollouts canary pipeline: query Prometheus every 60s for 5xx error rate > 1% or p99 latency > 400ms, and immediately revert traffic to the stable ReplicaSet on breach.
```

**Tags:** `devops` `deployment` `reliability` `release`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Progressive Delivery](./deployment-and-release.md#progressive-delivery) · [Circuit Breaker](../backend/api-design.md#circuit-breaker)

---

## Progressive Delivery

An umbrella release discipline combining canary traffic shifting, feature flags, automated metric analysis, and rollback loops to expose new changes gradually to expanding user segments.

**Prompt Example:**

```text
Design a progressive delivery workflow for our checkout API: deploy dark behind a feature flag, enable for internal staff, run an automated 10% -> 50% -> 100% canary gated on checkout conversion and error metrics.
```

**Tags:** `devops` `deployment` `release` `automation`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Feature Flags](./deployment-and-release.md#feature-flags) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Traffic Shadowing](./deployment-and-release.md#traffic-shadowing) · [Gateway Routing Pattern](../backend/api-design.md#gateway-routing-pattern)

---

## Declarative Reconciliation Loop

A control-plane loop that continuously observes actual cluster state, diffs it against the desired specification, and applies idempotent corrective actions until reality converges on intent.

**Prompt Example:**

```text
Write a Kubernetes Operator controller in Go using `controller-runtime` that implements an idempotent declarative reconciliation loop for our `TenantDatabase` CRD, requeuing with exponential backoff on transient cloud API errors.
```

**Tags:** `devops` `kubernetes` `gitops` `automation`

**Related Terms:** [GitOps](./deployment-and-release.md#gitops) · [Infrastructure Drift Detection](./deployment-and-release.md#infrastructure-drift-detection) · [Leader Election](../backend/concurrency-resilience.md#leader-election) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation)

---

## Zero-Downtime Deployment

End-to-end release engineering guaranteeing zero dropped user requests during rollouts by combining readiness gates, graceful connection draining, backward-compatible DB migrations, and rolling/blue-green cutovers.

**Prompt Example:**

```text
Audit our deployment pipeline for zero-downtime deployment gaps: verify `readinessProbe`, `preStop` drain, `maxUnavailable: 0`, HTTP keep-alive timeout alignment with the ALB, and backward-compatible schema migrations.
```

**Tags:** `devops` `deployment` `availability` `zero-downtime`

**Related Terms:** [Rolling Update](./deployment-and-release.md#rolling-update) · [Blue-Green Deployment](./deployment-and-release.md#blue-green-deployment) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation) · [DDL Lock Queue Amplification](../backend/database-modeling.md#ddl-lock-queue-amplification) · [Geode Pattern](../backend/system-architecture.md#geode-pattern) · [Virtual Patching & Compensating Edge Controls](../security/hardening-and-supply-chain.md#virtual-patching-compensating-edge-controls) · [Incremental Static Regeneration (ISR)](../frontend/rendering-and-architecture.md#incremental-static-regeneration-isr) · [Service Worker Caching Strategies](../frontend/rendering-and-architecture.md#service-worker-caching-strategies)

---

## Helm Chart Templating

Package parameterized Kubernetes manifests as versioned Helm charts with JSON Schema `values.schema.json` validation so teams deploy consistent, repeatable workloads across clusters.

**Prompt Example:**

```text
Create a production Helm chart for our API service with `_helpers.tpl` label templates, a `values.schema.json` enforcing required image digest and resource fields, and `helm template` lint checks.
```

**Tags:** `devops` `kubernetes` `packaging` `deployment`

**Related Terms:** [Kustomize Overlays](./deployment-and-release.md#kustomize-overlays) · [GitOps](./deployment-and-release.md#gitops)

---

## Kustomize Overlays

Template-free Kubernetes manifest customization that layers environment-specific strategic merge patches (`dev`, `staging`, `prod`) on top of a clean shared `base/` directory.

**Prompt Example:**

```text
Refactor our duplicated Kubernetes YAML folders into Kustomize overlays: put shared Deployment/Service manifests in `k8s/base/` and apply replica counts, ingress hosts, and resource patches in `k8s/overlays/staging` and `k8s/overlays/prod`.
```

**Tags:** `devops` `kubernetes` `gitops` `configuration`

**Related Terms:** [Helm Chart Templating](./deployment-and-release.md#helm-chart-templating) · [GitOps](./deployment-and-release.md#gitops)

---

## Environment-Injected Configuration (12-Factor Config)

Strictly separate deploy-varying configuration (resource URLs, credentials, hostnames) from code by injecting values via environment variables and fail-fast schema validation at startup, so the exact same artifact promotes unchanged across environments.

**Prompt Example:**

```text
Refactor our app configuration to follow 12-Factor environment-injected config: remove `config/prod.json` and `NODE_ENV`-branched constants, and add a Zod startup schema (`env.ts`) that validates required environment variables and exits non-zero on missing or malformed values.
```

**Tags:** `devops` `twelve-factor` `configuration` `release-management`

**Related Terms:** [Build-Once, Promote-Everywhere](./ci-cd-pipelines.md#build-once-promote-everywhere) · [Runtime Secrets Injection](../security/cryptography-and-secrets.md#runtime-secrets-injection) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [External Configuration Store Pattern](../backend/system-architecture.md#external-configuration-store-pattern) · [Zero-Downtime Secret Rotation](../security/cryptography-and-secrets.md#zero-downtime-secret-rotation)

---

## Backing Services as Attached Resources

Treat every network-consumed dependency—databases, caches, message brokers, SMTP relays, object stores—as a loosely coupled attached resource addressed solely by URL/credentials in config, enabling swaps between local containers and managed cloud services with zero code changes.

**Prompt Example:**

```text
Decouple our storage and queue layers to treat backing services as attached resources: replace hardcoded AWS SDK region/bucket assumptions with a standard S3-compatible endpoint URL (`OBJECT_STORE_URL`) and `REDIS_URL` so local MinIO/Redis swaps cleanly to managed cloud services.
```

**Tags:** `devops` `twelve-factor` `architecture` `cloud-native`

**Related Terms:** [Environment-Injected Configuration (12-Factor Config)](./deployment-and-release.md#environment-injected-configuration-12-factor-config) · [Stateless Share-Nothing Process Architecture](./containers-and-orchestration.md#stateless-share-nothing-process-architecture) · [Dynamic Service Discovery & Endpoint Resolution](./containers-and-orchestration.md#dynamic-service-discovery-endpoint-resolution) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [External Configuration Store Pattern](../backend/system-architecture.md#external-configuration-store-pattern)

---

## Dev/Prod Environment Parity

Eliminate the tools, time, and backing-service gap between local development and production by running identical database engines, cache versions, and containerized runtimes locally instead of lightweight substitutes like SQLite or in-memory mocks.

**Prompt Example:**

```text
Enforce dev/prod parity in our repository: replace the local SQLite and in-memory Redis fallbacks with a `compose.yaml` pinning the exact production PostgreSQL 16 and Redis 7 image digests, plus a devcontainer matching our production Node.js runtime.
```

**Tags:** `devops` `twelve-factor` `containers` `developer-experience`

**Related Terms:** [Backing Services as Attached Resources](./deployment-and-release.md#backing-services-as-attached-resources) · [Ephemeral Containers (Testcontainers)](../testing/test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Test-DB Dialect Parity Gap](../testing/failure-modes-and-anti-patterns.md#test-db-dialect-parity-gap) · [Ephemeral Preview Environment](./deployment-and-release.md#ephemeral-preview-environment) · [Database Sandbox](../testing/test-doubles-and-isolation.md#database-sandbox) · [Chained Tests (Interacting Tests)](../testing/failure-modes-and-anti-patterns.md#chained-tests-interacting-tests)

---

## One-Off Admin & Migration Processes

Run database schema migrations, data backfills, and operational maintenance scripts as isolated one-off processes (e.g., Kubernetes `Job` or Helm pre-upgrade hook) using the exact same release image and config rather than SSHing into live containers or running migrations inside app startup.

**Prompt Example:**

```text
Move Prisma/Flyway migrations out of the container entrypoint into a dedicated Kubernetes `Job` (Helm `pre-upgrade` hook) following the one-off admin processes pattern, using the exact release image digest, `backoffLimit: 1`, and `activeDeadlineSeconds: 600`.
```

**Tags:** `devops` `twelve-factor` `kubernetes` `deployment`

**Related Terms:** [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Environment-Injected Configuration (12-Factor Config)](./deployment-and-release.md#environment-injected-configuration-12-factor-config) · [Init Container](./containers-and-orchestration.md#init-container) · [Idempotent Background Jobs & Checkpointing](../backend/concurrency-resilience.md#idempotent-background-jobs-checkpointing)

---

## Internal Developer Platform (Platform Engineering Golden Paths)

Build self-service, opinionated "golden path" templates and abstractions (service scaffolding, pre-wired CI/CD, observability, compliant IaC modules) so product teams provision and operate production services without manually stitching low-level cloud primitives.

**Prompt Example:**

```text
Create a Backstage Software Template and reusable Terraform/Helm golden-path module for our Internal Developer Platform that scaffolds a new Node.js microservice with pre-wired OTel tracing, GitOps Argo CD manifest, NetworkPolicy, and SLO burn-rate alerts in one self-service form.
```

**Tags:** `devops` `platform-engineering` `cloud-native` `developer-experience`

**Related Terms:** [GitOps](./deployment-and-release.md#gitops) · [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Helm Chart Templating](./deployment-and-release.md#helm-chart-templating) · [Kubernetes Operator Pattern (CRD + Controller)](./containers-and-orchestration.md#kubernetes-operator-pattern-crd-controller) · [Test Harness](../testing/test-architecture.md#test-harness)
