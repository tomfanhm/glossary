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

- [Multi-Stage Docker Build](#multi-stage-docker-build)
- [Distroless Image](#distroless-image)
- [Docker Layer Caching](#docker-layer-caching)
- [Non-Root Container User](#non-root-container-user)
- [Ephemeral Debug Container](#ephemeral-debug-container)
- [Liveness Probe](#liveness-probe)
- [Readiness Probe](#readiness-probe)
- [Startup Probe](#startup-probe)
- [Horizontal Pod Autoscaler (HPA)](#horizontal-pod-autoscaler-hpa)
- [Pod Disruption Budget (PDB)](#pod-disruption-budget-pdb)
- [Resource Requests and Limits](#resource-requests-and-limits)
- [Sidecar Pattern](#sidecar-pattern)
- [Init Container](#init-container)
- [Pod Anti-Affinity](#pod-anti-affinity)
- [Kubernetes NetworkPolicy](#kubernetes-networkpolicy)
- [Image Digest Pinning](#image-digest-pinning)

---

## Multi-Stage Docker Build

Separate build-time compilers and dev dependencies from the final runtime image using multiple `FROM` stages so production containers stay minimal and reduce attack surface.

**Prompt Example:**

```text
Refactor this Dockerfile into a multi-stage Docker build: compile the TypeScript app in a `node:22-alpine` builder stage, prune devDependencies, and copy only `dist/` and production `node_modules` into the final runtime stage.
```

**Tags:** `devops` `containers` `docker` `build-optimization`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Docker Layer Caching](./containers-and-orchestration.md#docker-layer-caching) · [Ephemeral Containers (Testcontainers)](../testing/test-doubles-and-isolation.md#ephemeral-containers-testcontainers)

---

## Distroless Image

A minimal container base image containing only the application and its runtime dependencies without a shell, package manager, or OS utilities, minimizing CVEs and post-exploitation footholds.

**Prompt Example:**

```text
Switch the final stage of our Go service Dockerfile to `gcr.io/distroless/static-debian12:nonroot`, compile a statically linked binary with `CGO_ENABLED=0`, and verify no shell is included.
```

**Tags:** `devops` `containers` `security` `hardening`

**Related Terms:** [Multi-Stage Docker Build](./containers-and-orchestration.md#multi-stage-docker-build) · [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user) · [Ephemeral Debug Container](./containers-and-orchestration.md#ephemeral-debug-container) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege)

---

## Docker Layer Caching

Order Dockerfile instructions from least-frequently to most-frequently changed and leverage BuildKit `--mount=type=cache` so unchanged dependency layers are reused across builds.

**Prompt Example:**

```text
Optimize our Dockerfile for Docker layer caching: copy `package.json` and `pnpm-lock.yaml` before source files, use BuildKit `--mount=type=cache,target=/root/.local/share/pnpm/store`, and keep `COPY . .` as late as possible.
```

**Tags:** `devops` `containers` `docker` `build-optimization`

**Related Terms:** [Multi-Stage Docker Build](./containers-and-orchestration.md#multi-stage-docker-build)

---

## Non-Root Container User

Run container processes under an unprivileged numeric UID/GID with `runAsNonRoot: true` and `allowPrivilegeEscalation: false` to limit blast radius if a container breakout occurs.

**Prompt Example:**

```text
Harden the Dockerfile and Kubernetes Deployment to run as a non-root container user (UID 10001), set `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, and drop all Linux capabilities (`drop: [ALL]`).
```

**Tags:** `devops` `containers` `security` `kubernetes`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Ephemeral Debug Container](./containers-and-orchestration.md#ephemeral-debug-container) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege)

---

## Ephemeral Debug Container

Attach a temporary troubleshooting container (`kubectl debug`) into a running pod's process namespace to inspect distroless or minimal workloads without bloating production images with shells or debug tools.

**Prompt Example:**

```text
Document a production troubleshooting workflow using Kubernetes ephemeral debug containers (`kubectl debug -it pod/api-1 --image=nicolaka/netshoot --target=api`) and RBAC rules scoping `pods/ephemeralcontainers` update access to on-call SREs.
```

**Tags:** `devops` `kubernetes` `containers` `debugging`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user)

---

## Liveness Probe

A periodic container health check that signals Kubernetes to restart a pod when the process is deadlocked or unrecoverable, deliberately avoiding external dependency checks to prevent cascading restarts.

**Prompt Example:**

```text
Add an HTTP `livenessProbe` on `/healthz/live` that checks only process responsiveness without querying PostgreSQL or Redis, with `periodSeconds: 10` and `failureThreshold: 3`.
```

**Tags:** `devops` `kubernetes` `reliability` `health-checks`

**Related Terms:** [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Startup Probe](./containers-and-orchestration.md#startup-probe)

---

## Readiness Probe

A Kubernetes probe that controls whether a pod is added to Service endpoints and receives live traffic, removing overwhelmed or warming-up pods without killing them.

**Prompt Example:**

```text
Implement a `/healthz/ready` endpoint and Kubernetes `readinessProbe` that verifies the database connection pool and cache are warm, returning 503 during startup or shutdown drain.
```

**Tags:** `devops` `kubernetes` `reliability` `health-checks`

**Related Terms:** [Liveness Probe](./containers-and-orchestration.md#liveness-probe) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown)

---

## Startup Probe

A one-time initialization probe that suspends liveness and readiness checks until a slow-starting container finishes booting, preventing premature restart loops without inflating liveness thresholds.

**Prompt Example:**

```text
Configure a `startupProbe` on `/healthz/live` with `failureThreshold: 30` and `periodSeconds: 5` so the JVM service has up to 150 seconds to boot before the tighter `livenessProbe` takes over.
```

**Tags:** `devops` `kubernetes` `reliability` `health-checks`

**Related Terms:** [Liveness Probe](./containers-and-orchestration.md#liveness-probe) · [Readiness Probe](./containers-and-orchestration.md#readiness-probe)

---

## Horizontal Pod Autoscaler (HPA)

Automatically scale the replica count of a Kubernetes workload based on CPU, memory, or custom metrics (such as queue depth or RPS) with configurable stabilization windows to prevent thrashing.

**Prompt Example:**

```text
Write a Kubernetes `HorizontalPodAutoscaler` (`autoscaling/v2`) scaling the worker deployment between 3 and 25 replicas based on an average CPU utilization of 70% and custom queue depth metric, with a 300s `scaleDown.stabilizationWindowSeconds`.
```

**Tags:** `devops` `kubernetes` `autoscaling` `capacity`

**Related Terms:** [Resource Requests and Limits](./containers-and-orchestration.md#resource-requests-and-limits) · [Pod Disruption Budget (PDB)](./containers-and-orchestration.md#pod-disruption-budget-pdb) · [Load Shedding](../backend/concurrency-resilience.md#load-shedding) · [Backpressure](../backend/concurrency-resilience.md#backpressure) · [Competing Consumers Pattern](../backend/system-architecture.md#competing-consumers-pattern) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing)

---

## Pod Disruption Budget (PDB)

A Kubernetes policy that caps how many pods of a replicated service can be voluntarily evicted simultaneously during node drains, cluster upgrades, or autoscaler scale-ins.

**Prompt Example:**

```text
Create a `PodDisruptionBudget` for the checkout service with `minAvailable: 2` (matching a 3-replica minimum) so node upgrades never take down all instances concurrently.
```

**Tags:** `devops` `kubernetes` `reliability` `availability`

**Related Terms:** [Pod Anti-Affinity](./containers-and-orchestration.md#pod-anti-affinity) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa)

---

## Resource Requests and Limits

Declare guaranteed CPU/memory reservations (`requests`) for scheduling and upper ceilings (`limits`) for cgroup enforcement to prevent noisy-neighbor starvation and unexpected OOMKills.

**Prompt Example:**

```text
Set explicit Kubernetes `resources.requests` (`cpu: 250m`, `memory: 512Mi`) and `resources.limits` (`memory: 512Mi`, omitting CPU limit to avoid CFS throttling) so the pod gets predictable memory sizing and HPA baseline calculations.
```

**Tags:** `devops` `kubernetes` `scheduling` `performance`

**Related Terms:** [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Stress & Breakpoint Testing](../testing/reliability-and-test-quality.md#stress-breakpoint-testing)

---

## Sidecar Pattern

Co-locate a helper container inside the same Kubernetes Pod to handle cross-cutting operational concerns—such as mTLS proxying, log shipping, or secret syncing—without coupling them to application code.

**Prompt Example:**

```text
Add a Kubernetes native sidecar container (`initContainers` with `restartPolicy: Always`) running Cloud SQL Auth Proxy alongside the API container so it starts before the app and terminates cleanly after the app exits.
```

**Tags:** `devops` `kubernetes` `architecture` `containers`

**Related Terms:** [Init Container](./containers-and-orchestration.md#init-container) · [Mutual TLS (mTLS)](../security/authentication-and-access-control.md#mutual-tls-mtls) · [Zero-Trust Service-to-Service Networking](../security/hardening-and-supply-chain.md#zero-trust-service-to-service-networking)

---

## Init Container

A specialized container that runs to completion before main application containers start, used for prerequisite tasks like schema readiness checks, config generation, or secret fetching.

**Prompt Example:**

```text
Add an `initContainer` to the Deployment that waits for the upstream Postgres service to accept connections and fetches runtime config files into a shared `emptyDir` volume before the main app container starts.
```

**Tags:** `devops` `kubernetes` `lifecycle` `containers`

**Related Terms:** [Sidecar Pattern](./containers-and-orchestration.md#sidecar-pattern) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Runtime Secrets Injection](../security/cryptography-and-secrets.md#runtime-secrets-injection)

---

## Pod Anti-Affinity

Scheduling rules (or `topologySpreadConstraints`) that spread replicas of the same service across distinct nodes and availability zones so a single host or zone outage cannot take down the workload.

**Prompt Example:**

```text
Add `topologySpreadConstraints` and preferred `podAntiAffinity` on `topology.kubernetes.io/zone` and `kubernetes.io/hostname` so our API replicas are evenly distributed across availability zones and nodes.
```

**Tags:** `devops` `kubernetes` `scheduling` `availability`

**Related Terms:** [Pod Disruption Budget (PDB)](./containers-and-orchestration.md#pod-disruption-budget-pdb) · [Leader Election](../backend/concurrency-resilience.md#leader-election) · [Split-Brain & Stale Leader Writes](../backend/concurrency-resilience.md#split-brain-stale-leader-writes)

---

## Kubernetes NetworkPolicy

A declarative Layer 3/4 firewall specification in Kubernetes that enforces default-deny ingress/egress rules and explicitly allows only necessary pod-to-pod and external traffic.

**Prompt Example:**

```text
Write a default-deny `NetworkPolicy` for the `payments` namespace, plus an explicit allow policy permitting ingress only from `api-gateway` pods on port 8080 and egress only to DNS and the Postgres CIDR.
```

**Tags:** `devops` `kubernetes` `security` `networking`

**Related Terms:** [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user) · [Sidecar Pattern](./containers-and-orchestration.md#sidecar-pattern) · [Zero-Trust Service-to-Service Networking](../security/hardening-and-supply-chain.md#zero-trust-service-to-service-networking) · [Network Egress Filtering](../security/hardening-and-supply-chain.md#network-egress-filtering)

---

## Image Digest Pinning

Reference container base images and deployment manifests by immutable SHA-256 digest (`image@sha256:...`) instead of mutable tags like `:latest` to guarantee identical builds and prevent tag-hijacking attacks.

**Prompt Example:**

```text
Pin all `FROM` base images in our Dockerfiles and Helm `values.yaml` using immutable SHA-256 image digests (`node:22-alpine@sha256:...`) instead of mutable version tags.
```

**Tags:** `devops` `containers` `supply-chain` `reproducibility`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Software Bill of Materials (SBOM)](../security/hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Silent Model Drift (Unpinned Snapshot Mutation)](../ai-engineering/failure-modes-and-anti-patterns.md#silent-model-drift-unpinned-snapshot-mutation)
