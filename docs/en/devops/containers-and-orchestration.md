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
- [Kubernetes Operator Pattern (CRD + Controller)](#kubernetes-operator-pattern-crd-controller)
- [Service Mesh (Control Plane & Data Plane)](#service-mesh-control-plane-data-plane)
- [Kubernetes Ingress & Gateway API Routing](#kubernetes-ingress-gateway-api-routing)
- [Dynamic Service Discovery & Endpoint Resolution](#dynamic-service-discovery-endpoint-resolution)
- [Deterministic Backend Subsetting](#deterministic-backend-subsetting)
- [Stateless Share-Nothing Process Architecture](#stateless-share-nothing-process-architecture)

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

**Related Terms:** [Multi-Stage Docker Build](./containers-and-orchestration.md#multi-stage-docker-build) · [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user) · [Ephemeral Debug Container](./containers-and-orchestration.md#ephemeral-debug-container) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Server-Side Document & Media Renderer Sandboxing](../security/hardening-and-supply-chain.md#server-side-document-media-renderer-sandboxing)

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

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Ephemeral Debug Container](./containers-and-orchestration.md#ephemeral-debug-container) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Server-Side Document & Media Renderer Sandboxing](../security/hardening-and-supply-chain.md#server-side-document-media-renderer-sandboxing)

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

**Related Terms:** [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Health Endpoint Monitoring Pattern](../backend/api-design.md#health-endpoint-monitoring-pattern)

---

## Readiness Probe

A Kubernetes probe that controls whether a pod is added to Service endpoints and receives live traffic, removing overwhelmed or warming-up pods without killing them.

**Prompt Example:**

```text
Implement a `/healthz/ready` endpoint and Kubernetes `readinessProbe` that verifies the database connection pool and cache are warm, returning 503 during startup or shutdown drain.
```

**Tags:** `devops` `kubernetes` `reliability` `health-checks`

**Related Terms:** [Liveness Probe](./containers-and-orchestration.md#liveness-probe) · [Startup Probe](./containers-and-orchestration.md#startup-probe) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Health Endpoint Monitoring Pattern](../backend/api-design.md#health-endpoint-monitoring-pattern)

---

## Startup Probe

A one-time initialization probe that suspends liveness and readiness checks until a slow-starting container finishes booting, preventing premature restart loops without inflating liveness thresholds.

**Prompt Example:**

```text
Configure a `startupProbe` on `/healthz/live` with `failureThreshold: 30` and `periodSeconds: 5` so the JVM service has up to 150 seconds to boot before the tighter `livenessProbe` takes over.
```

**Tags:** `devops` `kubernetes` `reliability` `health-checks`

**Related Terms:** [Liveness Probe](./containers-and-orchestration.md#liveness-probe) · [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Health Endpoint Monitoring Pattern](../backend/api-design.md#health-endpoint-monitoring-pattern)

---

## Horizontal Pod Autoscaler (HPA)

Automatically scale the replica count of a Kubernetes workload based on CPU, memory, or custom metrics (such as queue depth or RPS) with configurable stabilization windows to prevent thrashing.

**Prompt Example:**

```text
Write a Kubernetes `HorizontalPodAutoscaler` (`autoscaling/v2`) scaling the worker deployment between 3 and 25 replicas based on an average CPU utilization of 70% and custom queue depth metric, with a 300s `scaleDown.stabilizationWindowSeconds`.
```

**Tags:** `devops` `kubernetes` `autoscaling` `capacity`

**Related Terms:** [Resource Requests and Limits](./containers-and-orchestration.md#resource-requests-and-limits) · [Pod Disruption Budget (PDB)](./containers-and-orchestration.md#pod-disruption-budget-pdb) · [Load Shedding](../backend/concurrency-resilience.md#load-shedding) · [Backpressure](../backend/concurrency-resilience.md#backpressure) · [Competing Consumers Pattern](../backend/system-architecture.md#competing-consumers-pattern) · [Spike Testing](../testing/reliability-and-test-quality.md#spike-testing) · [Compute Resource Consolidation Pattern](../backend/system-architecture.md#compute-resource-consolidation-pattern) · [Queue-Based Load Leveling Pattern](../backend/concurrency-resilience.md#queue-based-load-leveling-pattern)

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

**Related Terms:** [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Stress & Breakpoint Testing](../testing/reliability-and-test-quality.md#stress-breakpoint-testing) · [Compute Resource Consolidation Pattern](../backend/system-architecture.md#compute-resource-consolidation-pattern) · [Unbounded Consumption & Denial of Wallet (OWASP LLM10)](../ai-engineering/failure-modes-and-anti-patterns.md#unbounded-consumption-denial-of-wallet-owasp-llm10)

---

## Sidecar Pattern

Co-locate a helper container inside the same Kubernetes Pod to handle cross-cutting operational concerns—such as mTLS proxying, log shipping, or secret syncing—without coupling them to application code.

**Prompt Example:**

```text
Add a Kubernetes native sidecar container (`initContainers` with `restartPolicy: Always`) running Cloud SQL Auth Proxy alongside the API container so it starts before the app and terminates cleanly after the app exits.
```

**Tags:** `devops` `kubernetes` `architecture` `containers`

**Related Terms:** [Init Container](./containers-and-orchestration.md#init-container) · [Mutual TLS (mTLS)](../security/authentication-and-access-control.md#mutual-tls-mtls) · [Zero-Trust Service-to-Service Networking](../security/hardening-and-supply-chain.md#zero-trust-service-to-service-networking) · [Ambassador Pattern](../backend/system-architecture.md#ambassador-pattern)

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

**Related Terms:** [Non-Root Container User](./containers-and-orchestration.md#non-root-container-user) · [Sidecar Pattern](./containers-and-orchestration.md#sidecar-pattern) · [Zero-Trust Service-to-Service Networking](../security/hardening-and-supply-chain.md#zero-trust-service-to-service-networking) · [Network Egress Filtering](../security/hardening-and-supply-chain.md#network-egress-filtering) · [DNS Rebinding & Time-of-Check IP Bypass](../security/failure-modes-and-anti-patterns.md#dns-rebinding-time-of-check-ip-bypass)

---

## Image Digest Pinning

Reference container base images and deployment manifests by immutable SHA-256 digest (`image@sha256:...`) instead of mutable tags like `:latest` to guarantee identical builds and prevent tag-hijacking attacks.

**Prompt Example:**

```text
Pin all `FROM` base images in our Dockerfiles and Helm `values.yaml` using immutable SHA-256 image digests (`node:22-alpine@sha256:...`) instead of mutable version tags.
```

**Tags:** `devops` `containers` `supply-chain` `reproducibility`

**Related Terms:** [Distroless Image](./containers-and-orchestration.md#distroless-image) · [Software Bill of Materials (SBOM)](../security/hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Silent Model Drift (Unpinned Snapshot Mutation)](../ai-engineering/failure-modes-and-anti-patterns.md#silent-model-drift-unpinned-snapshot-mutation) · [LLM Supply Chain Vulnerabilities (OWASP LLM03)](../ai-engineering/failure-modes-and-anti-patterns.md#llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Kubernetes Operator Pattern (CRD + Controller)

Package domain-specific operational runbooks for complex stateful workloads (failover, minor-version upgrades, backup rotation) into a Custom Resource Definition (CRD) and a reconciliation controller loop.

**Prompt Example:**

```text
Scaffold a Go Kubernetes Operator using Kubebuilder for our `TenantCluster` CRD whose `Reconcile` loop manages StatefulSet upgrades, automated snapshot backups, and status conditions with idempotent finalizers.
```

**Tags:** `devops` `kubernetes` `automation` `cloud-native`

**Related Terms:** [Declarative Reconciliation Loop](./deployment-and-release.md#declarative-reconciliation-loop) · [GitOps](./deployment-and-release.md#gitops) · [Pod Disruption Budget (PDB)](./containers-and-orchestration.md#pod-disruption-budget-pdb) · [Automated Backup Restore Verification (Data Integrity Drill)](./observability-and-sre.md#automated-backup-restore-verification-data-integrity-drill) · [Horizontal Sharding Pattern](../backend/database-modeling.md#horizontal-sharding-pattern)

---

## Service Mesh (Control Plane & Data Plane)

Offload cross-cutting service-to-service concerns—mTLS identity, L7 traffic splitting, retries, and golden-signal telemetry—from application code to an infrastructure proxy data plane (Envoy sidecar or ambient/eBPF) driven by a central control plane.

**Prompt Example:**

```text
Configure an Istio/Cilium service mesh for our `checkout` namespace enforcing strict `PeerAuthentication` mTLS, explicit L7 `AuthorizationPolicy` rules, and a 90/10 weighted `VirtualService` canary route.
```

**Tags:** `devops` `networking` `kubernetes` `cloud-native`

**Related Terms:** [Sidecar Pattern](./containers-and-orchestration.md#sidecar-pattern) · [Mutual TLS (mTLS)](../security/authentication-and-access-control.md#mutual-tls-mtls) · [Zero-Trust Service-to-Service Networking](../security/hardening-and-supply-chain.md#zero-trust-service-to-service-networking) · [eBPF Kernel-Level Observability & Networking](./observability-and-sre.md#ebpf-kernel-level-observability-networking) · [Canary Release](./deployment-and-release.md#canary-release) · [Gateway Offloading Pattern](../backend/api-design.md#gateway-offloading-pattern) · [Ambassador Pattern](../backend/system-architecture.md#ambassador-pattern) · [OAuth 2.0 Token Exchange (RFC 8693)](../security/authentication-and-access-control.md#oauth-20-token-exchange-rfc-8693)

---

## Kubernetes Ingress & Gateway API Routing

Expose internal cluster services through a unified, role-oriented L7 entry point (Gateway API `Gateway`/`HTTPRoute` or Ingress) that handles TLS termination, host/path routing, header rewrites, and weighted traffic splitting.

**Prompt Example:**

```text
Migrate our legacy NGINX Ingress annotations to Kubernetes Gateway API resources (`Gateway` + `HTTPRoute`) with TLS termination via cert-manager, path-prefix routing to `/api/v2`, and weighted 95/5 canary backend references.
```

**Tags:** `devops` `kubernetes` `networking` `traffic-management`

**Related Terms:** [Service Mesh (Control Plane & Data Plane)](./containers-and-orchestration.md#service-mesh-control-plane-data-plane) · [Canary Release](./deployment-and-release.md#canary-release) · [Traffic Shadowing](./deployment-and-release.md#traffic-shadowing) · [Kubernetes NetworkPolicy](./containers-and-orchestration.md#kubernetes-networkpolicy) · [Gateway Routing Pattern](../backend/api-design.md#gateway-routing-pattern) · [Gateway Offloading Pattern](../backend/api-design.md#gateway-offloading-pattern) · [Client-Side Desync (CSD) & Pause-Based Desync](../security/failure-modes-and-anti-patterns.md#client-side-desync-csd-pause-based-desync) · [Virtual Patching & Compensating Edge Controls](../security/hardening-and-supply-chain.md#virtual-patching-compensating-edge-controls) · [Credential Stuffing & Automated Abuse Defense](../security/hardening-and-supply-chain.md#credential-stuffing-automated-abuse-defense) · [103 Early Hints](../frontend/performance.md#103-early-hints)

---

## Dynamic Service Discovery & Endpoint Resolution

Resolve ephemeral container and pod IP addresses dynamically at runtime through cluster DNS, headless Service SRV records, or a health-aware service registry instead of hardcoding static host IPs.

**Prompt Example:**

```text
Configure our gRPC client to use Kubernetes headless Service DNS (`dns:///orders-headless.prod.svc.cluster.local:50051`) with round-robin client-side load balancing and EndpointSlice watch updates so new pod IPs are discovered automatically without sticky L4 connections.
```

**Tags:** `devops` `networking` `kubernetes` `microservices`

**Related Terms:** [Readiness Probe](./containers-and-orchestration.md#readiness-probe) · [Pod Termination & Endpoint Drain Race Condition](./failure-modes-and-anti-patterns.md#pod-termination-endpoint-drain-race-condition) · [Conntrack Exhaustion & `ndots:5` DNS Amplification](./failure-modes-and-anti-patterns.md#conntrack-exhaustion-ndots5-dns-amplification) · [Service Mesh (Control Plane & Data Plane)](./containers-and-orchestration.md#service-mesh-control-plane-data-plane) · [Gateway Aggregation Pattern](../backend/api-design.md#gateway-aggregation-pattern) · [Geode Pattern](../backend/system-architecture.md#geode-pattern) · [Gateway Routing Pattern](../backend/api-design.md#gateway-routing-pattern) · [Circuit Breaker](../backend/api-design.md#circuit-breaker)

---

## Deterministic Backend Subsetting

Assign each client task a deterministic, balanced subset of `K` backend replicas (typically 20–100) rather than connecting to all `N` backends, preventing `M × N` socket and memory exhaustion in large fleets while keeping load evenly distributed.

**Prompt Example:**

```text
Implement Google SRE deterministic backend subsetting (`subsetSize = 32`) in our Envoy/gRPC client service-discovery resolver using round-based deterministic shuffling so 500 frontend pods do not open full-mesh persistent connections to 400 backend pods.
```

**Tags:** `devops` `sre` `networking` `load-balancing`

**Related Terms:** [Dynamic Service Discovery & Endpoint Resolution](./containers-and-orchestration.md#dynamic-service-discovery-endpoint-resolution) · [Connection Pooling](../backend/database-modeling.md#connection-pooling) · [Client-Side Adaptive Throttling](./observability-and-sre.md#client-side-adaptive-throttling) · [Connection Pool Exhaustion & Nested Checkout Deadlock](../backend/database-modeling.md#connection-pool-exhaustion-nested-checkout-deadlock)

---

## Stateless Share-Nothing Process Architecture

Run application processes completely stateless—never storing user sessions, uploaded files, or in-memory caches that must survive restarts on local container disk or RAM—externalizing all durable state to backing services so any replica is freely replaceable.

**Prompt Example:**

```text
Refactor our Express API to follow stateless share-nothing process architecture: move `express-session` from in-memory store to Redis, stream file uploads directly to S3 via presigned URLs instead of `/tmp`, and mount the container root filesystem as `readOnlyRootFilesystem: true`.
```

**Tags:** `devops` `twelve-factor` `containers` `scalability`

**Related Terms:** [Horizontal Pod Autoscaler (HPA)](./containers-and-orchestration.md#horizontal-pod-autoscaler-hpa) · [Immutable Infrastructure](./deployment-and-release.md#immutable-infrastructure) · [Graceful Shutdown](../backend/concurrency-resilience.md#graceful-shutdown) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading)
