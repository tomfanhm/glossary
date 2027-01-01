---
title: "Containers & Orchestration"
domain: devops
topic: containers-and-orchestration
lang: en
tags:
  - devops
  - containers-and-orchestration
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/devops/containers-and-orchestration.md) | [日本語](../../ja/devops/containers-and-orchestration.md)

# Containers & Orchestration

> **DevOps** — Production container engineering and Kubernetes orchestration patterns for lean images, resilient scheduling, and hardened runtime lifecycles.

## Terms on This Page

- [Distroless Image](#distroless-image)
- [Non-Root Container User](#non-root-container-user)
- [Image Digest Pinning](#image-digest-pinning)
- [Stateless Share-Nothing Process Architecture](#stateless-share-nothing-process-architecture)

---

## Distroless Image

A minimal container base image containing only the application and its runtime dependencies without a shell, package manager, or OS utilities, minimizing CVEs and post-exploitation footholds.

**Prompt Example:**

```text
Switch the final stage of our Go service Dockerfile to `gcr.io/distroless/static-debian12:nonroot`, compile a statically linked binary with `CGO_ENABLED=0`, and verify no shell is included.
```

**Tags:** `devops` `containers` `security` `hardening`

**Related Terms:** [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Server-Side Document & Media Renderer Sandboxing](../security/hardening-and-supply-chain.md#server-side-document-media-renderer-sandboxing)

---

## Non-Root Container User

Run container processes under an unprivileged numeric UID/GID with `runAsNonRoot: true` and `allowPrivilegeEscalation: false` to limit blast radius if a container breakout occurs.

**Prompt Example:**

```text
Harden the Dockerfile and Kubernetes Deployment to run as a non-root container user (UID 10001), set `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, and drop all Linux capabilities (`drop: [ALL]`).
```

**Tags:** `devops` `containers` `security` `kubernetes`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Server-Side Document & Media Renderer Sandboxing](../security/hardening-and-supply-chain.md#server-side-document-media-renderer-sandboxing)

---

## Image Digest Pinning

Reference container base images and deployment manifests by immutable SHA-256 digest (`image@sha256:...`) instead of mutable tags like `:latest` to guarantee identical builds and prevent tag-hijacking attacks.

**Prompt Example:**

```text
Pin all `FROM` base images in our Dockerfiles and Helm `values.yaml` using immutable SHA-256 image digests (`node:22-alpine@sha256:...`) instead of mutable version tags.
```

**Tags:** `devops` `containers` `supply-chain` `reproducibility`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Silent Model Drift (Unpinned Snapshot Mutation)](../ai-engineering/failure-modes-and-anti-patterns.md#silent-model-drift-unpinned-snapshot-mutation) · [LLM Supply Chain Vulnerabilities (OWASP LLM03)](../ai-engineering/failure-modes-and-anti-patterns.md#llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Stateless Share-Nothing Process Architecture

Run application processes completely stateless—never storing user sessions, uploaded files, or in-memory caches that must survive restarts on local container disk or RAM—externalizing all durable state to backing services so any replica is freely replaceable.

**Prompt Example:**

```text
Refactor our Express API to follow stateless share-nothing process architecture: move `express-session` from in-memory store to Redis, stream file uploads directly to S3 via presigned URLs instead of `/tmp`, and mount the container root filesystem as `readOnlyRootFilesystem: true`.
```

**Tags:** `devops` `twelve-factor` `containers` `scalability`

**Related Terms:** [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading)
