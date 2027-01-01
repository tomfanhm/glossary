---
title: "CI/CD Pipelines & Build Engineering"
domain: devops
topic: ci-cd-pipelines
lang: en
tags:
  - devops
  - ci-cd-pipelines
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/devops/ci-cd-pipelines.md) | [日本語](../../ja/devops/ci-cd-pipelines.md)

# CI/CD Pipelines & Build Engineering

> **DevOps** — High-velocity, reproducible, and supply-chain-hardened continuous integration and delivery pipeline patterns for modern repositories.

## Terms on This Page

- [Build Matrix](#build-matrix)
- [Pipeline Artifact & Dependency Caching](#pipeline-artifact-dependency-caching)
- [Hermetic Build](#hermetic-build)
- [Reproducible Build](#reproducible-build)
- [Trunk-Based Development](#trunk-based-development)
- [Merge Queue](#merge-queue)
- [Path-Filtered Triggers](#path-filtered-triggers)
- [OIDC Workload Identity Federation](#oidc-workload-identity-federation)
- [Artifact Signing](#artifact-signing)
- [Build-Once, Promote-Everywhere](#build-once-promote-everywhere)
- [Semantic Release Automation](#semantic-release-automation)
- [Ephemeral CI Runner](#ephemeral-ci-runner)
- [Pipeline Concurrency Control](#pipeline-concurrency-control)
- [Deployment Environment Approval Gate](#deployment-environment-approval-gate)
- [Monorepo Affected-Target Execution](#monorepo-affected-target-execution)
- [Remote Build Cache](#remote-build-cache)
- [Shift-Left Pipeline Quality Gates](#shift-left-pipeline-quality-gates)
- [Policy as Code (OPA / Kyverno Gates)](#policy-as-code-opa-kyverno-gates)
- [Strict Build, Release, Run Stage Separation](#strict-build-release-run-stage-separation)
- [Automated Canary Analysis (ACA)](#automated-canary-analysis-aca)
- [Push-on-Green Continuous Release](#push-on-green-continuous-release)

---

## Build Matrix

Fan out a single CI job definition across combinations of runtime versions, operating systems, or architectures in parallel while configuring `fail-fast: false` to collect complete compatibility diagnostics.

**Prompt Example:**

```text
Add a GitHub Actions build matrix testing Node 20 and 22 across `ubuntu-latest` and `macos-latest` with `fail-fast: false` and an explicit `exclude` entry for unsupported combinations.
```

**Tags:** `devops` `ci-cd` `testing` `automation`

**Related Terms:** [Pipeline Artifact & Dependency Caching](./ci-cd-pipelines.md#pipeline-artifact-dependency-caching) · [Path-Filtered Triggers](./ci-cd-pipelines.md#path-filtered-triggers) · [Parallel Test Sharding](../testing/reliability-and-test-quality.md#parallel-test-sharding)

---

## Pipeline Artifact & Dependency Caching

Cache package manager stores and compiler outputs keyed on lockfile hashes (`hashFiles('**/pnpm-lock.yaml')`) with fallback `restore-keys` to slash CI run times without leaking stale artifacts.

**Prompt Example:**

```text
Configure pipeline artifact and dependency caching in GitHub Actions using `actions/cache@v4` keyed by `${{ runner.os }}-pnpm-${{ hashFiles('**/pnpm-lock.yaml') }}` and cache `.next/cache` between builds.
```

**Tags:** `devops` `ci-cd` `performance` `caching`

**Related Terms:** [Docker Layer Caching](./containers-and-orchestration.md#docker-layer-caching) · [Remote Build Cache](./ci-cd-pipelines.md#remote-build-cache) · [Strict Lockfile & Hash Pinning](../security/hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [PRPL Pattern](../frontend/performance.md#prpl-pattern)

---

## Hermetic Build

A sandboxed build process that declares every compiler, toolchain, and dependency explicitly and blocks undeclared host files or network access, eliminating "works on my machine" failures.

**Prompt Example:**

```text
Make our Bazel/Nix build hermetic by pinning the C++ toolchain and Go SDK versions in `MODULE.bazel`, disabling network access inside build actions, and removing implicit host `$PATH` lookups.
```

**Tags:** `devops` `ci-cd` `build-engineering` `reproducibility`

**Related Terms:** [Reproducible Build](./ci-cd-pipelines.md#reproducible-build) · [Strict Lockfile & Hash Pinning](../security/hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [Remote Build Cache](./ci-cd-pipelines.md#remote-build-cache) · [Hermetic Test](../testing/test-architecture.md#hermetic-test)

---

## Reproducible Build

A build pipeline engineered to produce bit-for-bit identical output artifacts from the same source commit by stripping embedded timestamps (`SOURCE_DATE_EPOCH`), sorting file inputs, and normalizing build paths.

**Prompt Example:**

```text
Configure our Go and Docker build pipeline for reproducible builds: pass `-trimpath` and `-buildvcs=false`, set `SOURCE_DATE_EPOCH` from the Git commit timestamp, and enable `rewrite-timestamp=true` in BuildKit.
```

**Tags:** `devops` `ci-cd` `supply-chain` `reproducibility`

**Related Terms:** [Hermetic Build](./ci-cd-pipelines.md#hermetic-build) · [Image Digest Pinning](./containers-and-orchestration.md#image-digest-pinning) · [Build-Once, Promote-Everywhere](./ci-cd-pipelines.md#build-once-promote-everywhere)

---

## Trunk-Based Development

Merge small, short-lived feature branches into `main` daily—guarding incomplete work behind feature flags—so integration conflicts stay tiny and `main` remains continuously releasable.

**Prompt Example:**

```text
Set up GitHub branch protection and CI rules for trunk-based development: require linear history, short-lived PR checks, automated feature-flag linting, and continuous deployment from `main` to staging.
```

**Tags:** `devops` `ci-cd` `git-workflow` `release`

**Related Terms:** [Merge Queue](./ci-cd-pipelines.md#merge-queue) · [Feature Flags](./deployment-and-release.md#feature-flags) · [Flaky Test Quarantine](../testing/reliability-and-test-quality.md#flaky-test-quarantine)

---

## Merge Queue

An automated CI gate that speculatively rebases and tests approved pull requests against the latest `main` plus queued predecessors before merging, preventing logical conflicts from breaking the main branch.

**Prompt Example:**

```text
Update our GitHub Actions CI workflow to trigger on `merge_group` in addition to `pull_request` so GitHub Merge Queue validates combined PR batches against `main` before merging.
```

**Tags:** `devops` `ci-cd` `git-workflow` `reliability`

**Related Terms:** [Trunk-Based Development](./ci-cd-pipelines.md#trunk-based-development) · [Pipeline Concurrency Control](./ci-cd-pipelines.md#pipeline-concurrency-control) · [Flaky Test Quarantine](../testing/reliability-and-test-quality.md#flaky-test-quarantine) · [Flaky Retry Masking](../testing/failure-modes-and-anti-patterns.md#flaky-retry-masking)

---

## Path-Filtered Triggers

Scope CI workflows to execute only when relevant directories change (while always reporting a lightweight pass status for required checks) to avoid burning runner minutes on doc or unrelated service edits.

**Prompt Example:**

```text
Add path-filtered triggers to our monorepo workflows using `dorny/paths-filter` so `services/billing` tests only run when `services/billing/**` or `packages/shared/**` change, while keeping required status checks green.
```

**Tags:** `devops` `ci-cd` `monorepo` `optimization`

**Related Terms:** [Monorepo Affected-Target Execution](./ci-cd-pipelines.md#monorepo-affected-target-execution) · [Build Matrix](./ci-cd-pipelines.md#build-matrix) · [Test Impact Analysis (TIA)](../testing/reliability-and-test-quality.md#test-impact-analysis-tia)

---

## OIDC Workload Identity Federation

Authenticate CI/CD pipelines to AWS, GCP, or Azure using short-lived, cryptographically signed OIDC JWTs scoped to a specific repo and branch/environment, eliminating static long-lived cloud access keys in secrets.

**Prompt Example:**

```text
Replace static `AWS_ACCESS_KEY_ID` secrets in our deploy workflow with OIDC workload identity federation: grant `id-token: write`, assume an IAM role via `aws-actions/configure-aws-credentials@v4`, and restrict the trust policy to `repo:org/app:environment:production`.
```

**Tags:** `devops` `ci-cd` `security` `cloud`

**Related Terms:** [Ephemeral CI Runner](./ci-cd-pipelines.md#ephemeral-ci-runner) · [Artifact Signing](./ci-cd-pipelines.md#artifact-signing) · [CI/CD Action SHA Pinning & OIDC Federation](../security/hardening-and-supply-chain.md#cicd-action-sha-pinning-oidc-federation) · [Short-Lived Ephemeral Credentials](../security/authentication-and-access-control.md#short-lived-ephemeral-credentials)

---

## Artifact Signing

Cryptographically sign container images and release binaries during CI (e.g., keyless Sigstore Cosign via OIDC) and verify signatures at Kubernetes admission time to block tampered or unauthorized artifacts.

**Prompt Example:**

```text
Add keyless artifact signing to our release workflow using `sigstore/cosign-installer` and `cosign sign --yes` against the pushed image digest, plus a Kyverno `ClusterPolicy` that verifies the signature before pods start.
```

**Tags:** `devops` `ci-cd` `supply-chain` `security`

**Related Terms:** [OIDC Workload Identity Federation](./ci-cd-pipelines.md#oidc-workload-identity-federation) · [Build-Once, Promote-Everywhere](./ci-cd-pipelines.md#build-once-promote-everywhere) · [Image Digest Pinning](./containers-and-orchestration.md#image-digest-pinning) · [Binary Authorization & Admission Control](../security/hardening-and-supply-chain.md#binary-authorization-admission-control) · [Ed25519 Digital Signatures](../security/cryptography-and-secrets.md#ed25519-digital-signatures) · [LLM Supply Chain Vulnerabilities (OWASP LLM03)](../ai-engineering/failure-modes-and-anti-patterns.md#llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Build-Once, Promote-Everywhere

Compile and package an immutable artifact (container digest or binary) once on CI, then promote that exact byte-identical artifact across dev, staging, and production by injecting environment configuration only at runtime.

**Prompt Example:**

```text
Refactor our CD pipeline to follow build-once, promote-everywhere: build and push one immutable container image digest on merge to `main`, and promote that exact `@sha256` digest from staging to production using runtime env vars instead of rebuilding per environment.
```

**Tags:** `devops` `ci-cd` `deployment` `reproducibility`

**Related Terms:** [Artifact Signing](./ci-cd-pipelines.md#artifact-signing) · [Reproducible Build](./ci-cd-pipelines.md#reproducible-build) · [Image Digest Pinning](./containers-and-orchestration.md#image-digest-pinning) · [Deployment Environment Approval Gate](./ci-cd-pipelines.md#deployment-environment-approval-gate) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers)

---

## Semantic Release Automation

Automatically calculate the next SemVer bump, generate changelogs, create Git tags/releases, and publish packages based on Conventional Commit messages without manual version editing.

**Prompt Example:**

```text
Configure `release-please` (or `semantic-release`) in GitHub Actions to parse Conventional Commits on `main`, maintain an automated release PR with `CHANGELOG.md`, and publish tagged packages upon merge.
```

**Tags:** `devops` `ci-cd` `release` `versioning`

**Related Terms:** [Trunk-Based Development](./ci-cd-pipelines.md#trunk-based-development) · [Deployment Environment Approval Gate](./ci-cd-pipelines.md#deployment-environment-approval-gate)

---

## Ephemeral CI Runner

Provision a clean, single-use runner instance (VM or Kubernetes pod) for each CI job and destroy it immediately upon completion, preventing cross-job credential leakage, disk pollution, and persistent runner compromise.

**Prompt Example:**

```text
Deploy GitHub Actions Runner Controller (ARC) on Kubernetes using `AutoscalingRunnerSet` so every CI job runs on an isolated ephemeral CI runner pod that is destroyed immediately after job exit.
```

**Tags:** `devops` `ci-cd` `security` `infrastructure`

**Related Terms:** [OIDC Workload Identity Federation](./ci-cd-pipelines.md#oidc-workload-identity-federation) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Short-Lived Ephemeral Credentials](../security/authentication-and-access-control.md#short-lived-ephemeral-credentials) · [Network Egress Filtering](../security/hardening-and-supply-chain.md#network-egress-filtering) · [Hermetic Test](../testing/test-architecture.md#hermetic-test) · [Sandboxed Untrusted Code Execution](../security/hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Test Run War](../testing/failure-modes-and-anti-patterns.md#test-run-war)

---

## Pipeline Concurrency Control

Guard CI/CD workflows with concurrency groups—canceling superseded in-progress PR runs (`cancel-in-progress: true`) while serializing production deployments (`cancel-in-progress: false`) to prevent race conditions.

**Prompt Example:**

```text
Add pipeline concurrency control to our GitHub Actions workflows: cancel stale PR runs per branch (`cancel-in-progress: true`), but queue production deploy jobs sequentially (`group: deploy-prod`, `cancel-in-progress: false`).
```

**Tags:** `devops` `ci-cd` `deployment` `reliability`

**Related Terms:** [Merge Queue](./ci-cd-pipelines.md#merge-queue) · [Remote State Locking](./deployment-and-release.md#remote-state-locking) · [Test Run War](../testing/failure-modes-and-anti-patterns.md#test-run-war)

---

## Deployment Environment Approval Gate

Pause a CD pipeline before promoting artifacts to sensitive environments (like production) until required human reviewers, wait timers, or automated policy checks approve the promotion.

**Prompt Example:**

```text
Split our CD workflow into `deploy-staging` and `deploy-production` jobs using GitHub Environments (`environment: production`), requiring manual reviewer approval, scoped production secrets, and branch restriction to `main`.
```

**Tags:** `devops` `ci-cd` `governance` `deployment`

**Related Terms:** [OIDC Workload Identity Federation](./ci-cd-pipelines.md#oidc-workload-identity-federation) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Eval-Gated CI/CD](../ai-engineering/evaluation-and-guardrails.md#eval-gated-cicd)

---

## Monorepo Affected-Target Execution

Compute the workspace dependency graph from the Git diff against `origin/main` and run lint, build, and test tasks only for changed packages and their transitive dependents.

**Prompt Example:**

```text
Configure Turborepo in CI for monorepo affected-target execution using `turbo run lint test build --filter=...[origin/main...HEAD]` with full Git history (`fetch-depth: 0`) so unaffected packages are skipped.
```

**Tags:** `devops` `ci-cd` `monorepo` `build-optimization`

**Related Terms:** [Path-Filtered Triggers](./ci-cd-pipelines.md#path-filtered-triggers) · [Remote Build Cache](./ci-cd-pipelines.md#remote-build-cache) · [Test Impact Analysis (TIA)](../testing/reliability-and-test-quality.md#test-impact-analysis-tia)

---

## Remote Build Cache

Share content-addressed build and test outputs across CI runners and developer machines via a remote cache server (e.g., Turborepo, Nx, or Bazel remote cache) so identical inputs are never rebuilt twice.

**Prompt Example:**

```text
Enable a self-hosted S3-backed remote build cache for Turborepo in CI with read-write tokens on `main` and read-only cache access on untrusted fork PRs to prevent cache poisoning.
```

**Tags:** `devops` `ci-cd` `monorepo` `caching`

**Related Terms:** [Monorepo Affected-Target Execution](./ci-cd-pipelines.md#monorepo-affected-target-execution) · [Pipeline Artifact & Dependency Caching](./ci-cd-pipelines.md#pipeline-artifact-dependency-caching) · [Hermetic Build](./ci-cd-pipelines.md#hermetic-build)

---

## Shift-Left Pipeline Quality Gates

Run fast, deterministic static checks—linting, type-checking, secret scanning, IaC policy checks (Conftest/Checkov), and SAST—on every pull request before expensive integration tests or deployments.

**Prompt Example:**

```text
Structure our PR CI pipeline with shift-left pipeline quality gates: run `gitleaks`, `tflint`, `checkov`, and TypeScript type-checking in a fast parallel preflight job (< 2 min) that blocks downstream Docker builds on failure.
```

**Tags:** `devops` `ci-cd` `quality` `security`

**Related Terms:** [Strict Lockfile & Hash Pinning](../security/hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [Software Bill of Materials (SBOM)](../security/hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [SAST & DAST Security Gates](../security/hardening-and-supply-chain.md#sast-dast-security-gates) · [Pre-Commit Secret Scanning & Push Protection](../security/cryptography-and-secrets.md#pre-commit-secret-scanning-push-protection) · [Eval-Gated CI/CD](../ai-engineering/evaluation-and-guardrails.md#eval-gated-cicd) · [OpenAPI / Schema Contract Validation](../testing/boundary-and-contract-testing.md#openapi-schema-contract-validation) · [Eval-Driven Development (EDD)](../ai-engineering/evaluation-and-guardrails.md#eval-driven-development-edd) · [Narrow Integration Test](../testing/test-architecture.md#narrow-integration-test)

---

## Policy as Code (OPA / Kyverno Gates)

Express security, compliance, and operational guardrails as version-controlled, machine-evaluated policies (OPA Rego, Conftest, Kyverno) enforced both in CI against Terraform/K8s manifests and at cluster admission time.

**Prompt Example:**

```text
Write OPA Rego policies (evaluated via `conftest` in CI and Gatekeeper/Kyverno in-cluster) enforcing policy as code: reject any Kubernetes Deployment missing `runAsNonRoot: true`, `resources.limits`, or pinned `@sha256:` image digests.
```

**Tags:** `devops` `ci-cd` `security` `governance`

**Related Terms:** [Shift-Left Pipeline Quality Gates](./ci-cd-pipelines.md#shift-left-pipeline-quality-gates) · [Binary Authorization & Admission Control](../security/hardening-and-supply-chain.md#binary-authorization-admission-control) · [Infrastructure as Code (IaC)](./deployment-and-release.md#infrastructure-as-code-iac) · [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user) · [Image Digest Pinning](./containers-and-orchestration.md#image-digest-pinning) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege)

---

## Strict Build, Release, Run Stage Separation

Enforce an immutable boundary between compiling source into a build artifact, combining that build with environment config into a uniquely versioned release, and running processes—forbidding runtime code mutation or hot-patching.

**Prompt Example:**

```text
Restructure our CI/CD workflow to enforce strict build, release, run separation: compile and push an immutable OCI image in the Build job, bind environment ConfigMaps into a versioned release manifest in the Release job, and forbid `npm install` or asset builds inside the container entrypoint.
```

**Tags:** `devops` `ci-cd` `twelve-factor` `release-management`

**Related Terms:** [Build-Once, Promote-Everywhere](./ci-cd-pipelines.md#build-once-promote-everywhere) · [Environment-Injected Configuration (12-Factor Config)](./deployment-and-release.md#environment-injected-configuration-12-factor-config) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Hermetic Build](./ci-cd-pipelines.md#hermetic-build) · [Secrets Leakage in Client Bundles & Image Layers](../security/failure-modes-and-anti-patterns.md#secrets-leakage-in-client-bundles-image-layers) · [Software Bill of Materials (SBOM)](../security/hardening-and-supply-chain.md#software-bill-of-materials-sbom)

---

## Automated Canary Analysis (ACA)

Replace manual dashboard eyeballing during canary rollouts with automated statistical comparison (e.g., Mann-Whitney U test via Kayenta or Argo Rollouts `AnalysisTemplate`) between canary and baseline pods across latency, error, and saturation SLIs to drive promote/abort decisions.

**Prompt Example:**

```text
Define an Argo Rollouts `AnalysisTemplate` for automated canary analysis that compares canary vs. baseline Prometheus `http_request_duration_seconds` p99 and 5xx error rates every 2 minutes over 5 intervals, aborting and rolling back automatically on statistical regression.
```

**Tags:** `devops` `ci-cd` `sre` `progressive-delivery`

**Related Terms:** [Canary Release](./deployment-and-release.md#canary-release) · [Progressive Delivery](./deployment-and-release.md#progressive-delivery) · [Automated Rollback](./deployment-and-release.md#automated-rollback) · [Service Level Indicator (SLI)](./observability-and-sre.md#service-level-indicator-sli) · [Threshold Test](../testing/reliability-and-test-quality.md#threshold-test) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite)

---

## Push-on-Green Continuous Release

Automatically build, qualify, and progressively roll out every commit that passes the full automated test and policy suite—keeping release batch sizes tiny so regressions are trivial to isolate and roll back.

**Prompt Example:**

```text
Implement a push-on-green release pipeline on `main` that triggers a hermetic build and progressive staging-to-production rollout automatically whenever all PR checks, contract tests, and error-budget gates are green, without manual release-train signoffs.
```

**Tags:** `devops` `ci-cd` `sre` `release-engineering`

**Related Terms:** [Trunk-Based Development](./ci-cd-pipelines.md#trunk-based-development) · [Merge Queue](./ci-cd-pipelines.md#merge-queue) · [Hermetic Build](./ci-cd-pipelines.md#hermetic-build) · [Automated Canary Analysis (ACA)](./ci-cd-pipelines.md#automated-canary-analysis-aca) · [Error Budget Policy & Automated Release Freeze](./observability-and-sre.md#error-budget-policy-automated-release-freeze) · [Smoke Test Suite](../testing/reliability-and-test-quality.md#smoke-test-suite) · [Flaky Test Quarantine](../testing/reliability-and-test-quality.md#flaky-test-quarantine)
