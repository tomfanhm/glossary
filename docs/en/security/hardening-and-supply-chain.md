---
title: "Hardening & Supply Chain Security"
domain: security
topic: hardening-and-supply-chain
lang: en
tags:
  - security
  - hardening-and-supply-chain
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/security/hardening-and-supply-chain.md) | [日本語](../../ja/security/hardening-and-supply-chain.md)

# Hardening & Supply Chain Security

> **Security** — Runtime isolation, container and network hardening, software supply-chain integrity, and proactive threat modeling patterns for production systems.

## Terms on This Page

- [Principle of Least Privilege](#principle-of-least-privilege)
- [Defense in Depth](#defense-in-depth)
- [Software Bill of Materials (SBOM)](#software-bill-of-materials-sbom)
- [Strict Lockfile & Hash Pinning](#strict-lockfile-hash-pinning)
- [Seccomp & Linux Capabilities Dropping](#seccomp-linux-capabilities-dropping)
- [Safe Deserialization & Format Hardening](#safe-deserialization-format-hardening)
- [Binary Authorization & Admission Control](#binary-authorization-admission-control)
- [SAST & DAST Security Gates](#sast-dast-security-gates)
- [Tamper-Evident Audit Logging](#tamper-evident-audit-logging)
- [Zero-Trust Service-to-Service Networking](#zero-trust-service-to-service-networking)
- [Network Egress Filtering](#network-egress-filtering)
- [Sandboxed Untrusted Code Execution](#sandboxed-untrusted-code-execution)
- [STRIDE Threat Modeling](#stride-threat-modeling)
- [Vulnerability Disclosure & security.txt](#vulnerability-disclosure-securitytxt)
- [Dependency Confusion Defense](#dependency-confusion-defense)
- [ReDoS Prevention & Bounded Regex](#redos-prevention-bounded-regex)
- [CI/CD Action SHA Pinning & OIDC Federation](#cicd-action-sha-pinning-oidc-federation)
- [Server-Side Document & Media Renderer Sandboxing](#server-side-document-media-renderer-sandboxing)
- [gRPC Transport, Message-Size & Stream Hardening](#grpc-transport-message-size-stream-hardening)
- [Credential Stuffing & Automated Abuse Defense](#credential-stuffing-automated-abuse-defense)
- [Virtual Patching & Compensating Edge Controls](#virtual-patching-compensating-edge-controls)

---

## Principle of Least Privilege

Grant every service, database role, IAM identity, and container the absolute minimum permissions required for its specific task—never wildcards (`*`) or superuser roles—to contain breach impact.

**Prompt Example:**

```text
Apply the Principle of Least Privilege to our worker service: replace `s3:*` and `rds:*` IAM policies with exact bucket/prefix ARNs and `s3:GetObject`/`s3:PutObject`, and create a dedicated Postgres role with `SELECT`/`INSERT` only on the required tables (no `DDL` or `SUPERUSER`).
```

**Tags:** `security` `architecture` `iam`

**Related Terms:** [Role-Based Access Control (RBAC)](./authentication-and-access-control.md#role-based-access-control-rbac) · [Fail-Closed Authorization](./authentication-and-access-control.md#fail-closed-authorization) · [Defense in Depth](./hardening-and-supply-chain.md#defense-in-depth) · [Distroless Image](../devops/containers-and-orchestration.md#distroless-image) · [Non-Root Container User](../devops/containers-and-orchestration.md#non-root-container-user) · [Prompt Injection Defense](../ai-engineering/evaluation-and-guardrails.md#prompt-injection-defense) · [Model Context Protocol (MCP)](../ai-engineering/agent-workflows.md#model-context-protocol-mcp) · [Premature Permission Wall](../ui-ux/failure-modes-and-anti-patterns.md#premature-permission-wall) · [Policy as Code (OPA / Kyverno Gates)](../devops/ci-cd-pipelines.md#policy-as-code-opa-kyverno-gates) · [Excessive Agency (OWASP LLM06)](../ai-engineering/failure-modes-and-anti-patterns.md#excessive-agency-owasp-llm06)

---

## Defense in Depth

Layer independent security controls across network, application, database, and runtime boundaries so no single bug or misconfiguration results in full system compromise.

**Prompt Example:**

```text
Design multi-tenant data protection with Defense in Depth: enforce JWT tenant authorization in the API middleware, scope every repository query by `tenant_id`, enable PostgreSQL Row-Level Security as a database backstop, and encrypt sensitive columns with per-tenant KMS keys.
```

**Tags:** `security` `architecture` `hardening`

**Related Terms:** [Principle of Least Privilege](./hardening-and-supply-chain.md#principle-of-least-privilege) · [Row-Level Security (RLS)](./authentication-and-access-control.md#row-level-security-rls) · [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Prompt Injection Defense](../ai-engineering/evaluation-and-guardrails.md#prompt-injection-defense) · [Gatekeeper Pattern](../backend/api-design.md#gatekeeper-pattern) · [System Prompt Leakage (OWASP LLM07)](../ai-engineering/failure-modes-and-anti-patterns.md#system-prompt-leakage-owasp-llm07) · [UDP Amplification & Spoofed-Source Flood](../game-dev/failure-modes.md#udp-amplification-spoofed-source-flood)

---

## Software Bill of Materials (SBOM)

Generate a machine-readable inventory (CycloneDX or SPDX) of every direct and transitive package, OS library, and exact version in a build artifact so zero-day vulnerabilities can be triaged in seconds.

**Prompt Example:**

```text
Add SBOM generation to our release CI workflow using Syft to emit a CycloneDX JSON SBOM for both the Node.js application and Docker image, attach it as a release artifact, and scan it with Grype to fail builds on critical CVEs.
```

**Tags:** `security` `supply-chain` `compliance`

**Related Terms:** [Strict Lockfile & Hash Pinning](./hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [Binary Authorization & Admission Control](./hardening-and-supply-chain.md#binary-authorization-admission-control) · [SAST & DAST Security Gates](./hardening-and-supply-chain.md#sast-dast-security-gates) · [Image Digest Pinning](../devops/containers-and-orchestration.md#image-digest-pinning) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates) · [Strict Build, Release, Run Stage Separation](../devops/ci-cd-pipelines.md#strict-build-release-run-stage-separation) · [LLM Supply Chain Vulnerabilities (OWASP LLM03)](../ai-engineering/failure-modes-and-anti-patterns.md#llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Strict Lockfile & Hash Pinning

Install dependencies in CI strictly from committed lockfiles with cryptographic integrity hashes (`npm ci`, `pnpm --frozen-lockfile`, `pip --require-hashes`) and disable untrusted lifecycle scripts (`--ignore-scripts`) to block supply-chain trojans.

**Prompt Example:**

```text
Harden dependency installation in Dockerfiles and CI: enforce `npm ci --ignore-scripts` (or `pnpm install --frozen-lockfile --ignore-scripts`), verify lockfile integrity hashes, and run an explicit allowlisted post-install step only for vetted native binaries.
```

**Tags:** `security` `supply-chain` `ci-cd`

**Related Terms:** [Software Bill of Materials (SBOM)](./hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Dependency Confusion Defense](./hardening-and-supply-chain.md#dependency-confusion-defense) · [CI/CD Action SHA Pinning & OIDC Federation](./hardening-and-supply-chain.md#cicd-action-sha-pinning-oidc-federation) · [Hermetic Build](../devops/ci-cd-pipelines.md#hermetic-build) · [Pipeline Artifact & Dependency Caching](../devops/ci-cd-pipelines.md#pipeline-artifact-dependency-caching) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates) · [LLM Supply Chain Vulnerabilities (OWASP LLM03)](../ai-engineering/failure-modes-and-anti-patterns.md#llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Seccomp & Linux Capabilities Dropping

Drop all Linux kernel capabilities (`ALL`), disable privilege escalation (`allowPrivilegeEscalation: false`), and apply a `RuntimeDefault` or custom Seccomp syscall filter to prevent container escape.

**Prompt Example:**

```text
Harden the Kubernetes Deployment `securityContext`: set `runAsNonRoot: true`, `allowPrivilegeEscalation: false`, `capabilities.drop: ['ALL']`, and `seccompProfile.type: RuntimeDefault` on every container.
```

**Tags:** `security` `containers` `kernel`

**Related Terms:** [Distroless Image](../devops/containers-and-orchestration.md#distroless-image) · [Sandboxed Untrusted Code Execution](./hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Principle of Least Privilege](./hardening-and-supply-chain.md#principle-of-least-privilege) · [Non-Root Container User](../devops/containers-and-orchestration.md#non-root-container-user) · [Tool Execution Sandboxing](../ai-engineering/agent-workflows.md#tool-execution-sandboxing) · [eBPF Kernel-Level Observability & Networking](../devops/observability-and-sre.md#ebpf-kernel-level-observability-networking)

---

## Safe Deserialization & Format Hardening

Never deserialize untrusted data with executable object serializers (`pickle`, `yaml.load`, Java `ObjectInputStream`, PHP `unserialize`); use data-only formats (JSON, Protobuf) with strict schema validation and nesting/size caps.

**Prompt Example:**

```text
Audit all payload parsers and job queues for unsafe deserialization: replace Python `pickle` and `yaml.load` with `json` or `yaml.safe_load`, enforce strict schema validation and max nesting depth (16), and reject unexpected polymorphic type tags.
```

**Tags:** `security` `hardening` `parsing`

**Related Terms:** [Prototype Pollution Defense](./web-and-api-defense.md#prototype-pollution-defense) · [Mass Assignment Protection](./web-and-api-defense.md#mass-assignment-protection) · [Sandboxed Untrusted Code Execution](./hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Property-Based Testing (PBT)](../testing/boundary-and-contract-testing.md#property-based-testing-pbt)

---

## Binary Authorization & Admission Control

Enforce cryptographic deployment gates at cluster admission time (via Kyverno, OPA Gatekeeper, or cloud Binary Authorization) so only attested, vulnerability-scanned, digest-pinned artifacts can ever run in production.

**Prompt Example:**

```text
Write a Kyverno `ClusterPolicy` enforcing Binary Authorization in production namespaces: require container images to be pinned by `@sha256:` digest, verify their keyless Sigstore Cosign signature against our GitHub OIDC issuer, and block any image lacking a passing CVE attestation.
```

**Tags:** `security` `supply-chain` `zero-trust`

**Related Terms:** [Software Bill of Materials (SBOM)](./hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Ed25519 Digital Signatures](./cryptography-and-secrets.md#ed25519-digital-signatures) · [CI/CD Action SHA Pinning & OIDC Federation](./hardening-and-supply-chain.md#cicd-action-sha-pinning-oidc-federation) · [Artifact Signing](../devops/ci-cd-pipelines.md#artifact-signing) · [Mutable Tag Drift (`:latest` Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#mutable-tag-drift-latest-anti-pattern) · [Policy as Code (OPA / Kyverno Gates)](../devops/ci-cd-pipelines.md#policy-as-code-opa-kyverno-gates)

---

## SAST & DAST Security Gates

Combine Static Application Security Testing (Semgrep/CodeQL on source code) with Dynamic Application Security Testing (OWASP ZAP/Nuclei against staging endpoints) in CI to catch both code-level flaws and runtime misconfigurations.

**Prompt Example:**

```text
Add a security CI workflow that runs Semgrep (with OWASP Top 10 and custom taint-tracking rules) plus CodeQL as blocking PR checks, and runs an authenticated OWASP ZAP baseline DAST scan against ephemeral staging preview environments.
```

**Tags:** `security` `devsecops` `ci-cd`

**Related Terms:** [Software Bill of Materials (SBOM)](./hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Pre-Commit Secret Scanning & Push Protection](./cryptography-and-secrets.md#pre-commit-secret-scanning-push-protection) · [STRIDE Threat Modeling](./hardening-and-supply-chain.md#stride-threat-modeling) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates) · [Automated Red Teaming](../ai-engineering/evaluation-and-guardrails.md#automated-red-teaming)

---

## Tamper-Evident Audit Logging

Record security-critical events (logins, permission changes, secret access, exports) in an append-only, hash-chained or WORM-locked store (`S3 Object Lock`) so even a compromised admin cannot silently alter history.

**Prompt Example:**

```text
Implement an append-only audit log service capturing `{ timestamp, actorId, tenantId, action, resourceId, ip, outcome, prevHash, entryHash }` where each record chains SHA-256 over the previous entry, and stream logs to an S3 bucket with Compliance-mode Object Lock.
```

**Tags:** `security` `auditing` `compliance`

**Related Terms:** [Scoped Impersonation & Audit Trail](./authentication-and-access-control.md#scoped-impersonation-audit-trail) · [Structured PII & Secret Redaction in Logs](./cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs) · [Append-Only Audit Log](../backend/database-modeling.md#append-only-audit-log) · [Double-Entry Ledger Modeling](../backend/database-modeling.md#double-entry-ledger-modeling) · [Log-Stream Decoupling (Unbuffered `stdout`/`stderr`)](../devops/observability-and-sre.md#log-stream-decoupling-unbuffered-stdoutstderr) · [Data & Model Poisoning (OWASP LLM04)](../ai-engineering/failure-modes-and-anti-patterns.md#data-model-poisoning-owasp-llm04)

---

## Zero-Trust Service-to-Service Networking

Never trust traffic simply because it originates inside the VPC or cluster; authenticate and authorize every internal service call using mTLS/SPIFFE identities and explicit default-deny network policies.

**Prompt Example:**

```text
Enforce Zero-Trust networking in our Kubernetes namespace: apply a default-deny `NetworkPolicy` for all ingress and egress, add explicit pod-selector allow rules only for documented service dependencies, and require strict mTLS via service mesh `PeerAuthentication`.
```

**Tags:** `security` `network` `zero-trust`

**Related Terms:** [Mutual TLS (mTLS)](./authentication-and-access-control.md#mutual-tls-mtls) · [Network Egress Filtering](./hardening-and-supply-chain.md#network-egress-filtering) · [Defense in Depth](./hardening-and-supply-chain.md#defense-in-depth) · [Kubernetes NetworkPolicy](../devops/containers-and-orchestration.md#kubernetes-networkpolicy) · [Sidecar Pattern](../devops/containers-and-orchestration.md#sidecar-pattern) · [eBPF Kernel-Level Observability & Networking](../devops/observability-and-sre.md#ebpf-kernel-level-observability-networking)

---

## Network Egress Filtering

Restrict outbound internet access from application servers and CI runners to an explicit allowlist of required domains and IPs so compromised workloads cannot exfiltrate data or reach attacker C2 servers.

**Prompt Example:**

```text
Configure default-deny egress rules for the production API subnet and Kubernetes pods, allowing outbound TCP 443 traffic exclusively to our database VPC endpoint, KMS, and an explicit egress proxy allowlist (`api.stripe.com`, `api.sendgrid.com`).
```

**Tags:** `security` `network` `hardening`

**Related Terms:** [Zero-Trust Service-to-Service Networking](./hardening-and-supply-chain.md#zero-trust-service-to-service-networking) · [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [Kubernetes NetworkPolicy](../devops/containers-and-orchestration.md#kubernetes-networkpolicy) · [Ephemeral CI Runner](../devops/ci-cd-pipelines.md#ephemeral-ci-runner) · [Tool Execution Sandboxing](../ai-engineering/agent-workflows.md#tool-execution-sandboxing)

---

## Sandboxed Untrusted Code Execution

Run user-supplied plugins, formulas, webhooks, or AI-generated code strictly inside hardware/VM-level isolation (Firecracker microVMs, gVisor, WebAssembly WASI, or isolated V8 isolates) with tight CPU, memory, timeout, and no-network limits—never Node.js `vm` or `eval`.

**Prompt Example:**

```text
Replace Node.js `vm.runInNewContext` in our user-script runner with a sandboxed WebAssembly (WASI) or `isolated-vm` + gVisor worker: enforce a 50 ms CPU timeout, 32 MB memory cap, zero filesystem/network access, and pass only JSON-serialized data across the boundary.
```

**Tags:** `security` `isolation` `runtime`

**Related Terms:** [Seccomp & Linux Capabilities Dropping](./hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Network Egress Filtering](./hardening-and-supply-chain.md#network-egress-filtering) · [Principle of Least Privilege](./hardening-and-supply-chain.md#principle-of-least-privilege) · [Tool Execution Sandboxing](../ai-engineering/agent-workflows.md#tool-execution-sandboxing) · [Programmatic Tool Calling](../ai-engineering/agent-workflows.md#programmatic-tool-calling) · [Gameplay Bytecode VM](../game-dev/engine-architecture.md#gameplay-bytecode-vm)

---

## STRIDE Threat Modeling

Systematically analyze trust boundaries and data-flow diagrams against Spoofing, Tampering, Repudiation, Information Disclosure, Denial of Service, and Elevation of Privilege before writing code.

**Prompt Example:**

```text
Before implementing our webhook and billing architecture, perform a STRIDE threat model across every trust boundary (browser -> API, API -> Postgres, API -> Stripe, worker -> user webhook URL) and list concrete mitigations and regression test cases for each identified threat.
```

**Tags:** `security` `architecture` `threat-modeling`

**Related Terms:** [Defense in Depth](./hardening-and-supply-chain.md#defense-in-depth) · [SAST & DAST Security Gates](./hardening-and-supply-chain.md#sast-dast-security-gates) · [Automated Red Teaming](../ai-engineering/evaluation-and-guardrails.md#automated-red-teaming) · [Data & Model Poisoning (OWASP LLM04)](../ai-engineering/failure-modes-and-anti-patterns.md#data-model-poisoning-owasp-llm04)

---

## Vulnerability Disclosure & security.txt

Publish a standardized RFC 9116 `/.well-known/security.txt` file with security contact info, PGP encryption key, safe-harbor policy link, and expiration date so researchers can report vulnerabilities safely and rapidly.

**Prompt Example:**

```text
Add an RFC 9116 compliant `/.well-known/security.txt` route served over HTTPS with `Content-Type: text/plain; charset=utf-8`, including `Contact`, `Encryption` (PGP key URL), `Policy`, `Preferred-Languages`, `Canonical`, and an `Expires` date monitored by CI.
```

**Tags:** `security` `governance` `web`

**Related Terms:** [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening) · [Tamper-Evident Audit Logging](./hardening-and-supply-chain.md#tamper-evident-audit-logging)

---

## Dependency Confusion Defense

Prevent attackers from hijacking internal package names on public registries (npm, PyPI) by using claimed organization scopes (`@myorg/`), explicit scoped registry mappings in `.npmrc`, and strict lockfile verification.

**Prompt Example:**

```text
Protect our monorepo against dependency confusion: rename all internal packages under our claimed `@acme/` scope, configure `.npmrc` to route `@acme:registry` exclusively to our private Artifact Registry with auth required, and add a CI lint rule rejecting unscoped internal package references.
```

**Tags:** `security` `supply-chain` `packages`

**Related Terms:** [Strict Lockfile & Hash Pinning](./hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [Software Bill of Materials (SBOM)](./hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Mutable Tag Drift (`:latest` Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#mutable-tag-drift-latest-anti-pattern)

---

## ReDoS Prevention & Bounded Regex

Eliminate Regular Expression Denial of Service (catastrophic backtracking) by avoiding nested quantifiers, capping input length before regex evaluation, or using linear-time engines like RE2 for any user-controlled input.

**Prompt Example:**

```text
Audit all regular expressions in `src/validators/` for ReDoS: enforce strict maximum string lengths before matching, eliminate nested quantifiers like `(a+)+`, replace complex email/URL regexes with `re2` or standard `URL` parsers, and add a benchmark test with adversarial 50 KB inputs.
```

**Tags:** `security` `api` `denial-of-service`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [GraphQL Depth & Complexity Limiting](./web-and-api-defense.md#graphql-depth-complexity-limiting) · [Event Loop Starvation & Blocking Async Threads](../backend/concurrency-resilience.md#event-loop-starvation-blocking-async-threads)

---

## CI/CD Action SHA Pinning & OIDC Federation

Pin every third-party CI/CD action to an immutable full 40-character commit SHA instead of mutable tags (`@v4`), set `permissions: read-all` or `{}` at workflow root, and use OIDC federation instead of long-lived cloud secrets.

**Prompt Example:**

```text
Harden `.github/workflows/*.yml`: pin every third-party action to its full 40-char commit SHA with a version comment, set top-level `permissions: {}` and grant minimal job-level permissions, prevent `${{ github.event.* }}` script injection by passing values via `env:`, and replace static cloud keys with OIDC.
```

**Tags:** `security` `ci-cd` `supply-chain`

**Related Terms:** [Binary Authorization & Admission Control](./hardening-and-supply-chain.md#binary-authorization-admission-control) · [Short-Lived Ephemeral Credentials](./authentication-and-access-control.md#short-lived-ephemeral-credentials) · [Principle of Least Privilege](./hardening-and-supply-chain.md#principle-of-least-privilege) · [OIDC Workload Identity Federation](../devops/ci-cd-pipelines.md#oidc-workload-identity-federation) · [CI Build Cache Poisoning & Cross-Branch Contamination](../devops/failure-modes-and-anti-patterns.md#ci-build-cache-poisoning-cross-branch-contamination)

---

## Server-Side Document & Media Renderer Sandboxing

Isolate untrusted HTML-to-PDF, SVG, Office, image, and video conversion engines (such as Headless Chromium, WeasyPrint, ImageMagick, Ghostscript, or FFmpeg) inside ephemeral, network-isolated sandboxes with local file access disabled and strict CPU/memory/timeout limits to neutralize SSRF, local file read, and parser RCE.

**Prompt Example:**

```text
Isolate our HTML-to-PDF and image-processing workers: run Headless Chromium and ImageMagick in dedicated ephemeral containers with no outbound internet or cloud-metadata access, disable `file://` and external URL fetching via request interception and a restrictive `policy.xml`, mount a read-only root filesystem, and enforce a 10s wall-clock timeout and 512 MB memory cap.
```

**Tags:** `security` `sandboxing` `infrastructure`

**Related Terms:** [Sandboxed Untrusted Code Execution](./hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Secure File Upload Validation & Sandboxing](./web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [Network Egress Filtering](./hardening-and-supply-chain.md#network-egress-filtering) · [Seccomp & Linux Capabilities Dropping](./hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping) · [Quarantine Pattern](../backend/system-architecture.md#quarantine-pattern) · [Non-Root Container User](../devops/containers-and-orchestration.md#non-root-container-user) · [Distroless Image](../devops/containers-and-orchestration.md#distroless-image)

---

## gRPC Transport, Message-Size & Stream Hardening

Harden gRPC services beyond standard HTTP middleware by enforcing TLS/mTLS, applying fail-closed authentication and authorization interceptors to both unary and streaming RPCs, capping `MaxRecvMsgSize` and concurrent streams, validating Protobuf payloads, and disabling server reflection in production.

**Prompt Example:**

```text
Harden our gRPC server setup: enforce mTLS, attach both unary and stream server interceptors that verify caller identity and per-method authorization, cap `MaxRecvMsgSize` at 2 MB and `MaxConcurrentStreams` at 100, require deadlines on all RPCs, validate incoming Protobuf messages with `protovalidate`, and disable gRPC reflection outside development.
```

**Tags:** `security` `grpc` `api`

**Related Terms:** [Mutual TLS (mTLS)](./authentication-and-access-control.md#mutual-tls-mtls) · [Fail-Closed Authorization](./authentication-and-access-control.md#fail-closed-authorization) · [gRPC Streaming](../backend/api-design.md#grpc-streaming) · [Rate Limiting](../backend/api-design.md#rate-limiting) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation) · [Backpressure](../backend/concurrency-resilience.md#backpressure)

---

## Credential Stuffing & Automated Abuse Defense

Defend login and high-value endpoints against distributed credential-stuffing botnets by layering per-account, per-IP, and per-subnet sliding-window rate limits with progressive delays, breached-password checks, TLS/client fingerprinting, and MFA/passkey enforcement without causing denial-of-service lockouts for legitimate users.

**Prompt Example:**

```text
Implement layered credential-stuffing defense on `POST /auth/login`: enforce sliding-window rate limits keyed by `(ip, subnet, normalized_email)` with exponential backoff instead of permanent account lockout, require step-up MFA or WebAuthn on anomalous ASN/device fingerprints, block known breached passwords via k-anonymity, and emit structured login-failure metrics.
```

**Tags:** `security` `authentication` `anti-abuse`

**Related Terms:** [Account Enumeration Defense](./web-and-api-defense.md#account-enumeration-defense) · [k-Anonymity Breached Password Screening](./cryptography-and-secrets.md#k-anonymity-breached-password-screening) · [WebAuthn & Passkeys](./authentication-and-access-control.md#webauthn-passkeys) · [Rate Limiting](../backend/api-design.md#rate-limiting) · [Kubernetes Ingress & Gateway API Routing](../devops/containers-and-orchestration.md#kubernetes-ingress-gateway-api-routing)

---

## Virtual Patching & Compensating Edge Controls

Deploy a targeted, temporary inspection rule at the WAF, API gateway, or reverse proxy to block exploitation of a newly disclosed vulnerability immediately while the permanent code fix is engineered and rolled out—always paired with an expiration ticket so temporary rules do not accumulate as permanent debt.

**Prompt Example:**

```text
Draft a scoped virtual patch rule for our Cloudflare WAF / Envoy edge proxy to block active exploitation of CVE-YYYY-NNNN on `/api/v1/export` (rejecting requests with malformed `template` parameters matching the exploit signature), run it first in `log` mode with synthetic exploit tests before switching to `block`, and attach an expiration date tied to the root-cause patch PR.
```

**Tags:** `security` `waf` `incident-response`

**Related Terms:** [Defense in Depth](./hardening-and-supply-chain.md#defense-in-depth) · [SAST & DAST Security Gates](./hardening-and-supply-chain.md#sast-dast-security-gates) · [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening) · [Gatekeeper Pattern](../backend/api-design.md#gatekeeper-pattern) · [Kubernetes Ingress & Gateway API Routing](../devops/containers-and-orchestration.md#kubernetes-ingress-gateway-api-routing) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment)
