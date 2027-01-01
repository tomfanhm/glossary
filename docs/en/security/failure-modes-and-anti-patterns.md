---
title: "Security Failure Modes & Anti-Patterns"
domain: security
topic: failure-modes-and-anti-patterns
lang: en
tags:
  - security
  - failure-modes-and-anti-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/security/failure-modes-and-anti-patterns.md) | [日本語](../../ja/security/failure-modes-and-anti-patterns.md)

# Security Failure Modes & Anti-Patterns

> **Security** — Subtle security edge cases, exploitation classes, and common implementation anti-patterns that break trust boundaries in production systems.

## Terms on This Page

- [Confused Deputy Problem](#confused-deputy-problem)
- [TOCTOU (Time-of-Check to Time-of-Use) Race Condition](#toctou-time-of-check-to-time-of-use-race-condition)
- [JWT Algorithm Confusion (`alg: none` & Key Confusion)](#jwt-algorithm-confusion-alg-none-key-confusion)
- [Padding Oracle Attack](#padding-oracle-attack)
- [Second-Order Injection](#second-order-injection)
- [NoSQL & ORM Operator Injection](#nosql-orm-operator-injection)
- [OS Command Injection & Argument Injection](#os-command-injection-argument-injection)
- [Server-Side Template Injection (SSTI)](#server-side-template-injection-ssti)
- [XXE (XML External Entity) & Billion Laughs](#xxe-xml-external-entity-billion-laughs)
- [Zip Slip & Decompression Bombs](#zip-slip-decompression-bombs)
- [Unicode Normalization & Homograph Bypass](#unicode-normalization-homograph-bypass)
- [Web Cache Poisoning & Cache Deception](#web-cache-poisoning-cache-deception)
- [HTTP Host Header Injection](#http-host-header-injection)
- [Proxy Header Spoofing (`X-Forwarded-For` Trust)](#proxy-header-spoofing-x-forwarded-for-trust)
- [DOM Clobbering](#dom-clobbering)
- [Insecure `postMessage` Origin Handling](#insecure-postmessage-origin-handling)
- [OAuth Mix-Up & Login CSRF](#oauth-mix-up-login-csrf)
- [Broken Function Level Authorization (BFLA)](#broken-function-level-authorization-bfla)
- [Secrets Leakage in Client Bundles & Image Layers](#secrets-leakage-in-client-bundles-image-layers)
- [Subdomain Takeover (Dangling DNS)](#subdomain-takeover-dangling-dns)
- [JWT Header Parameter Injection (`jku`, `kid`, `jwk`)](#jwt-header-parameter-injection-jku-kid-jwk)
- [Client-Side Desync (CSD) & Pause-Based Desync](#client-side-desync-csd-pause-based-desync)
- [Single-Packet Limit-Overrun Race Condition](#single-packet-limit-overrun-race-condition)
- [GraphQL Alias & Query Batching Rate-Limit Bypass](#graphql-alias-query-batching-rate-limit-bypass)
- [Cross-Site Leaks (XS-Leaks)](#cross-site-leaks-xs-leaks)
- [DNS Rebinding & Time-of-Check IP Bypass](#dns-rebinding-time-of-check-ip-bypass)

---

## Confused Deputy Problem

A privilege-misuse failure mode where a more-privileged service is tricked by a less-privileged caller into exercising its own ambient authority on a target resource the caller cannot access directly.

**Prompt Example:**

```text
Audit our cross-account AWS STS assumption and internal billing worker for the Confused Deputy Problem: require an unguessable tenant-bound `ExternalId` on every `AssumeRole` trust policy, and propagate the caller's scoped identity token instead of executing requests under a shared superuser service account.
```

**Tags:** `security` `authorization` `anti-pattern`

**Related Terms:** [Fail-Closed Authorization](./authentication-and-access-control.md#fail-closed-authorization) · [Multi-Tenant Isolation](./authentication-and-access-control.md#multi-tenant-isolation) · [Principle of Least Privilege](./hardening-and-supply-chain.md#principle-of-least-privilege) · [BOLA / IDOR Prevention](./web-and-api-defense.md#bola-idor-prevention) · [Confused Deputy in Agent Tooling](../ai-engineering/failure-modes-and-anti-patterns.md#confused-deputy-in-agent-tooling)

---

## TOCTOU (Time-of-Check to Time-of-Use) Race Condition

A vulnerability where a security check (such as balance, quota, permission, or file path validation) and the subsequent state-changing action are non-atomic, allowing concurrent requests or symlink swaps to bypass the guard.

**Prompt Example:**

```text
Eliminate the TOCTOU race condition in coupon redemption and wallet transfers: replace the separate `SELECT` check plus `UPDATE` with a single atomic conditional update (`UPDATE wallets SET balance = balance - $1 WHERE id = $2 AND balance >= $1 RETURNING balance`), and for file operations open handles directly with `O_NOFOLLOW` instead of `stat()` followed by `open()`.
```

**Tags:** `security` `concurrency` `edge-case`

**Related Terms:** [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](../backend/database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Optimistic Locking](../backend/database-modeling.md#optimistic-locking) · [Path Traversal Prevention & Canonicalization](./web-and-api-defense.md#path-traversal-prevention-canonicalization) · [Idempotency](../backend/api-design.md#idempotency) · [Write Skew Anomaly](../backend/database-modeling.md#write-skew-anomaly) · [Deterministic Concurrency Testing](../testing/reliability-and-test-quality.md#deterministic-concurrency-testing)

---

## JWT Algorithm Confusion (`alg: none` & Key Confusion)

A token verification failure mode where the server trusts the attacker-controlled JWT `alg` header, allowing forged tokens via `alg: none` or by signing an HS256 token with the server's public RSA/ECDSA key as the HMAC secret.

**Prompt Example:**

```text
Harden our JWT verification middleware against JWT Algorithm Confusion: pass an explicit `algorithms: ['EdDSA']` (or `['RS256']`) allowlist to `jwtVerify`, reject unsigned tokens (`alg: none`), and enforce strict key-type separation so asymmetric public keys can never be accepted by symmetric HMAC verifiers.
```

**Tags:** `security` `jwt` `failure-mode`

**Related Terms:** [OIDC Discovery & JWKS Verification](./authentication-and-access-control.md#oidc-discovery-jwks-verification) · [Ed25519 Digital Signatures](./cryptography-and-secrets.md#ed25519-digital-signatures) · [HSM / KMS-Backed Asymmetric Signing](./cryptography-and-secrets.md#hsm-kms-backed-asymmetric-signing)

---

## Padding Oracle Attack

A cryptographic side-channel failure mode where distinct error messages, status codes, or response timings reveal whether decrypted block-cipher padding (such as PKCS#7 in AES-CBC) is valid, letting attackers decrypt or forge ciphertexts without the key.

**Prompt Example:**

```text
Eliminate the padding oracle in our legacy token decryption utility: migrate from unauthenticated `AES-256-CBC` to `AES-256-GCM` (AEAD), verify the authentication tag before processing plaintext, and return a single generic `400 Invalid token` response with uniform timing for all decryption failures.
```

**Tags:** `security` `cryptography` `side-channel`

**Related Terms:** [Authenticated Encryption (AEAD)](./cryptography-and-secrets.md#authenticated-encryption-aead) · [Constant-Time Comparison](./cryptography-and-secrets.md#constant-time-comparison) · [Nonce Uniqueness & Reuse Prevention](./cryptography-and-secrets.md#nonce-uniqueness-reuse-prevention)

---

## Second-Order Injection

An injection edge case where untrusted input is stored safely on ingestion (e.g., via parameterized queries), but later read back from the database as 'trusted' data and interpolated unsafely into dynamic SQL, shell commands, HTML emails, or templates.

**Prompt Example:**

```text
Audit our background report generator and admin export jobs for Second-Order Injection: treat values read from `users.display_name` and `orgs.slug` as untrusted at every sink, use parameterized queries for dynamic report filters, and apply context-aware HTML encoding before rendering them into scheduled digest emails.
```

**Tags:** `security` `injection` `edge-case`

**Related Terms:** [Parameterized Queries & SQL Injection Defense](./web-and-api-defense.md#parameterized-queries-sql-injection-defense) · [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Defense in Depth](./hardening-and-supply-chain.md#defense-in-depth) · [Indirect Prompt Injection](../ai-engineering/evaluation-and-guardrails.md#indirect-prompt-injection)

---

## NoSQL & ORM Operator Injection

A query-manipulation failure mode where unvalidated JSON objects from request bodies or query strings (such as `{ "$ne": null }` in MongoDB or nested filter operators in ORMs) are passed directly into query builders, bypassing login checks or leaking unauthorized records.

**Prompt Example:**

```text
Fix NoSQL and ORM operator injection on `POST /auth/login` and `GET /api/orders`: validate all request inputs with strict Zod primitive schemas (`z.string()` instead of `z.any()`), reject keys starting with `$` or containing `.`, and map user filters through an explicit allowlist of scalar fields before calling the ORM.
```

**Tags:** `security` `injection` `database`

**Related Terms:** [Parameterized Queries & SQL Injection Defense](./web-and-api-defense.md#parameterized-queries-sql-injection-defense) · [Mass Assignment Protection](./web-and-api-defense.md#mass-assignment-protection) · [Prototype Pollution Defense](./web-and-api-defense.md#prototype-pollution-defense) · [Structured Query Filtering & Sorting](../backend/api-design.md#structured-query-filtering-sorting) · [OpenAPI / Schema Contract Validation](../testing/boundary-and-contract-testing.md#openapi-schema-contract-validation)

---

## OS Command Injection & Argument Injection

The anti-pattern of invoking OS subprocesses through a shell (`exec`, `shell: true`, `sh -c`) with interpolated user input, or passing unvalidated user strings starting with `-` that a binary interprets as dangerous flags (e.g., `git --upload-pack=...`).

**Prompt Example:**

```text
Eliminate OS command injection and argument injection in the media converter and Git helper: replace `child_process.exec` with `execFile` using `shell: false` and an explicit argument array, insert `--` before user-supplied filenames or refs, and reject inputs starting with `-`.
```

**Tags:** `security` `injection` `anti-pattern`

**Related Terms:** [Parameterized Queries & SQL Injection Defense](./web-and-api-defense.md#parameterized-queries-sql-injection-defense) · [Sandboxed Untrusted Code Execution](./hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Path Traversal Prevention & Canonicalization](./web-and-api-defense.md#path-traversal-prevention-canonicalization) · [Distroless Image](../devops/containers-and-orchestration.md#distroless-image) · [Tool Execution Sandboxing](../ai-engineering/agent-workflows.md#tool-execution-sandboxing) · [Improper Output Handling Defense](../ai-engineering/evaluation-and-guardrails.md#improper-output-handling-defense)

---

## Server-Side Template Injection (SSTI)

A severe anti-pattern of concatenating untrusted user input directly into a server-side template source string (Jinja2, Handlebars, EJS, Pug, Twig) before compilation rather than passing it as data context, often escalating to Remote Code Execution.

**Prompt Example:**

```text
Eliminate Server-Side Template Injection (SSTI) in the customizable invoice email renderer: never interpolate user text into the template string before compiling; pass user fields strictly as template context variables, and for user-authored templates switch to a logic-less engine (Mustache/Liquid) with strict property allowlists.
```

**Tags:** `security` `injection` `web`

**Related Terms:** [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Sandboxed Untrusted Code Execution](./hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Second-Order Injection](./failure-modes-and-anti-patterns.md#second-order-injection)

---

## XXE (XML External Entity) & Billion Laughs

A parser failure mode where XML, SVG, SAML, or Office document parsers leave DTD processing or external entity resolution enabled, allowing attackers to read local files, trigger SSRF, or exhaust memory via exponential entity expansion (Billion Laughs).

**Prompt Example:**

```text
Harden our SAML assertion and SVG upload parsers against XXE and Billion Laughs: explicitly disable DTD declarations (`disallow-doctype-decl`), external general/parameter entities, and XInclude, and enforce a strict maximum node count and payload byte limit before parsing.
```

**Tags:** `security` `parsing` `denial-of-service`

**Related Terms:** [Secure File Upload Validation & Sandboxing](./web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [Safe Deserialization & Format Hardening](./hardening-and-supply-chain.md#safe-deserialization-format-hardening) · [Property-Based Testing (PBT)](../testing/boundary-and-contract-testing.md#property-based-testing-pbt)

---

## Zip Slip & Decompression Bombs

Archive-extraction failure modes where malicious `.zip` or `.tar` entries contain `../` paths or symlinks that overwrite arbitrary files outside the target directory (Zip Slip), or compress gigabytes of zeros into kilobytes to exhaust disk and memory (Decompression Bomb).

**Prompt Example:**

```text
Harden the archive import extractor against Zip Slip and Decompression Bombs: resolve each entry's canonical destination path and verify it stays strictly inside the extraction root, reject symlinks and hardlinks, and enforce hard caps on total uncompressed bytes, file count, and compression ratio while streaming.
```

**Tags:** `security` `filesystem` `denial-of-service`

**Related Terms:** [Path Traversal Prevention & Canonicalization](./web-and-api-defense.md#path-traversal-prevention-canonicalization) · [Secure File Upload Validation & Sandboxing](./web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [Safe Deserialization & Format Hardening](./hardening-and-supply-chain.md#safe-deserialization-format-hardening) · [Constant-Memory Streaming I/O](../backend/concurrency-resilience.md#constant-memory-streaming-io) · [Non-Root Container User](../devops/containers-and-orchestration.md#non-root-container-user) · [Quarantine Pattern](../backend/system-architecture.md#quarantine-pattern)

---

## Unicode Normalization & Homograph Bypass

A validation-order edge case where allowlists, sanitizers, or uniqueness checks execute before Unicode normalization (NFKC/NFC) or case folding, letting attackers smuggle fullwidth characters, confusable homographs, or special codepoints that normalize into dangerous ASCII downstream.

**Prompt Example:**

```text
Fix Unicode normalization bypasses in username registration and URL/path validation: normalize all text inputs to NFC (or NFKC for identifiers) and apply case folding before running security checks or uniqueness lookups, and reject mixed-script confusables and bidirectional override control characters (`U+202E`).
```

**Tags:** `security` `validation` `edge-case`

**Related Terms:** [Path Traversal Prevention & Canonicalization](./web-and-api-defense.md#path-traversal-prevention-canonicalization) · [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Account Enumeration Defense](./web-and-api-defense.md#account-enumeration-defense) · [Unicode & Locale Edge-Case Testing](../testing/failure-modes-and-anti-patterns.md#unicode-locale-edge-case-testing) · [RTL & Bidirectional (BiDi) Layout Breakage](../ui-ux/failure-modes-and-anti-patterns.md#rtl-bidirectional-bidi-layout-breakage)

---

## Web Cache Poisoning & Cache Deception

CDN and reverse-proxy failure modes where unkeyed headers (like `X-Forwarded-Host`) inject malicious payloads into shared cache entries (Cache Poisoning), or path-extension caching rules trick a CDN into caching authenticated private responses like `/account/nonexistent.css` (Cache Deception).

**Prompt Example:**

```text
Harden our CDN and origin responses against Web Cache Poisoning and Cache Deception: set `Cache-Control: private, no-store` on all authenticated responses, strip or include any reflected proxy headers in the cache key (`Vary`), and reject unexpected trailing path segments on dynamic API and profile routes with strict 404s.
```

**Tags:** `security` `caching` `web`

**Related Terms:** [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening) · [HTTP Request Smuggling Mitigation](./web-and-api-defense.md#http-request-smuggling-mitigation) · [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading)

---

## HTTP Host Header Injection

The anti-pattern of constructing absolute URLs (such as password-reset links, magic login emails, or OAuth callbacks) from the untrusted request `Host` or `X-Forwarded-Host` header, enabling attackers to hijack reset tokens or poison caches.

**Prompt Example:**

```text
Remove HTTP Host Header Injection from password reset and invitation email generators: derive the base URL exclusively from a server-configured `APP_PUBLIC_ORIGIN` environment variable instead of `req.headers.host` or `x-forwarded-host`, and enforce a strict `Host` header allowlist at the reverse proxy.
```

**Tags:** `security` `web` `anti-pattern`

**Related Terms:** [Open Redirect Prevention](./web-and-api-defense.md#open-redirect-prevention) · [Web Cache Poisoning & Cache Deception](./failure-modes-and-anti-patterns.md#web-cache-poisoning-cache-deception) · [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting)

---

## Proxy Header Spoofing (`X-Forwarded-For` Trust)

The anti-pattern of reading the leftmost `X-Forwarded-For` or `X-Real-IP` header directly for rate limiting, IP allowlisting, or audit logs without verifying trusted proxy hops, letting any attacker forge arbitrary client IPs per request.

**Prompt Example:**

```text
Fix `X-Forwarded-For` IP spoofing in our rate limiter and IP allowlist middleware: configure an explicit trusted proxy CIDR and hop count (`trust proxy`), extract the client IP from the rightmost untrusted hop rather than the leftmost value, and never rely on client-supplied `X-Real-IP` when requests bypass the load balancer.
```

**Tags:** `security` `network` `anti-pattern`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [Tamper-Evident Audit Logging](./hardening-and-supply-chain.md#tamper-evident-audit-logging) · [HTTP Host Header Injection](./failure-modes-and-anti-patterns.md#http-host-header-injection) · [Structured Logging](../devops/observability-and-sre.md#structured-logging) · [UDP Amplification & Spoofed-Source Flood](../game-dev/failure-modes.md#udp-amplification-spoofed-source-flood)

---

## DOM Clobbering

A browser-side edge case where attacker-injected HTML elements carrying `id` or `name` attributes overwrite global `window` or `document` properties (such as `window.APP_CONFIG` or `form.action`), hijacking JavaScript control flow even when `<script>` tags are blocked.

**Prompt Example:**

```text
Defend our rich-text renderer and frontend config loader against DOM Clobbering: configure DOMPurify with `SANITIZE_NAMED_PROPS: true` (or strip `id`/`name` attributes from user HTML), avoid reading fallback globals like `window.config`, and check `!(val instanceof Element)` before trusting dynamic DOM properties.
```

**Tags:** `security` `frontend` `edge-case`

**Related Terms:** [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Prototype Pollution Defense](./web-and-api-defense.md#prototype-pollution-defense)

---

## Insecure `postMessage` Origin Handling

The cross-window anti-pattern of omitting strict `event.origin` allowlist checks in `window.addEventListener('message')` handlers, using weak substring checks (`.includes()`), or passing `targetOrigin: '*'` when transmitting sensitive tokens to iframes or popups.

**Prompt Example:**

```text
Audit all `window.postMessage` senders and listeners for origin bypasses: replace `targetOrigin: '*'` with the exact expected origin URL, validate `event.origin` against an exact-match allowlist Set and verify `event.source` before processing payloads, and parse `event.data` through a strict schema.
```

**Tags:** `security` `frontend` `anti-pattern`

**Related Terms:** [Strict CORS Origin Allowlisting](./web-and-api-defense.md#strict-cors-origin-allowlisting) · [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [DOM Clobbering](./failure-modes-and-anti-patterns.md#dom-clobbering) · [Cross-Tab State Synchronization](../frontend/state-and-data-fetching.md#cross-tab-state-synchronization)

---

## OAuth Mix-Up & Login CSRF

Multi-provider OAuth failure modes where omitting an opaque session-bound `state` parameter allows attackers to force a victim into an attacker-controlled account (Login CSRF), or failing to verify the `iss` response parameter (RFC 9207) lets a rogue IdP steal authorization codes intended for another provider (Mix-Up).

**Prompt Example:**

```text
Harden our multi-IdP OAuth callback handler against OAuth Mix-Up and Login CSRF: bind a cryptographic `state` and PKCE verifier to an `HttpOnly` cookie per authorization request, use distinct callback URLs per IdP, and verify that the callback `iss` parameter exactly matches the expected issuer from OIDC discovery.
```

**Tags:** `security` `oauth` `failure-mode`

**Related Terms:** [PKCE (Proof Key for Code Exchange)](./authentication-and-access-control.md#pkce-proof-key-for-code-exchange) · [Open Redirect Prevention](./web-and-api-defense.md#open-redirect-prevention) · [OIDC Discovery & JWKS Verification](./authentication-and-access-control.md#oidc-discovery-jwks-verification) · [CSRF Protection & SameSite Cookies](./web-and-api-defense.md#csrf-protection-samesite-cookies)

---

## Broken Function Level Authorization (BFLA)

An authorization failure mode (OWASP API5) where privileged endpoints, admin mutations, or alternate HTTP methods verify that the caller is authenticated but omit role or capability checks, letting regular users invoke administrative functions.

**Prompt Example:**

```text
Audit all `/api/admin/*` routes and GraphQL mutations for Broken Function Level Authorization (BFLA): move authorization checks into centralized declarative middleware applied at the router level with default-deny semantics, ensure every HTTP method handler checks explicit capabilities, and add negative integration tests invoking admin endpoints with a standard user token.
```

**Tags:** `security` `authorization` `api`

**Related Terms:** [BOLA / IDOR Prevention](./web-and-api-defense.md#bola-idor-prevention) · [Role-Based Access Control (RBAC)](./authentication-and-access-control.md#role-based-access-control-rbac) · [Attribute-Based Access Control (ABAC)](./authentication-and-access-control.md#attribute-based-access-control-abac) · [Fail-Closed Authorization](./authentication-and-access-control.md#fail-closed-authorization) · [Authoritative Server Architecture](../game-dev/networking.md#authoritative-server-architecture) · [Contract-First API Design](../backend/api-design.md#contract-first-api-design)

---

## Secrets Leakage in Client Bundles & Image Layers

The build-pipeline anti-pattern of baking private credentials into frontend bundles (via `NEXT_PUBLIC_*` / `VITE_*` prefixes), public source maps, or Docker image layers (`ARG` / `ENV` / files deleted in a later `RUN` layer), where immutable build history preserves the secret even after deletion.

**Prompt Example:**

```text
Audit our frontend build and Dockerfile for secrets leakage in build artifacts: ensure private API keys never use `NEXT_PUBLIC_` or `VITE_` prefixes, disable public source-map uploads for sensitive routes, and replace `ARG NPM_TOKEN` in Dockerfiles with BuildKit `--mount=type=secret` so credentials never persist in image layers.
```

**Tags:** `security` `secrets` `anti-pattern`

**Related Terms:** [Runtime Secrets Injection](./cryptography-and-secrets.md#runtime-secrets-injection) · [Pre-Commit Secret Scanning & Push Protection](./cryptography-and-secrets.md#pre-commit-secret-scanning-push-protection) · [Multi-Stage Docker Build](../devops/containers-and-orchestration.md#multi-stage-docker-build) · [Structured PII & Secret Redaction in Logs](./cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs) · [Strict Build, Release, Run Stage Separation](../devops/ci-cd-pipelines.md#strict-build-release-run-stage-separation)

---

## Subdomain Takeover (Dangling DNS)

An infrastructure lifecycle failure mode where a DNS `CNAME` or `A` record remains pointed at a deprovisioned cloud resource (such as an S3 bucket, GitHub Pages site, or Azure App Service), letting an attacker claim the target, serve phishing content under your domain, and steal parent-domain cookies.

**Prompt Example:**

```text
Audit our DNS zones and IaC teardown scripts for Subdomain Takeover risk: remove `CNAME` and `A` records atomically before destroying backing cloud targets, avoid setting broad parent-domain cookies (`Domain=.example.com`), and add a scheduled CI check that flags any DNS record returning cloud-provider unclaimed-resource fingerprints.
```

**Tags:** `security` `infrastructure` `edge-case`

**Related Terms:** [Strict CORS Origin Allowlisting](./web-and-api-defense.md#strict-cors-origin-allowlisting) · [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [CSRF Protection & SameSite Cookies](./web-and-api-defense.md#csrf-protection-samesite-cookies) · [Infrastructure Drift Detection](../devops/deployment-and-release.md#infrastructure-drift-detection) · [Infrastructure as Code (IaC)](../devops/deployment-and-release.md#infrastructure-as-code-iac)

---

## JWT Header Parameter Injection (`jku`, `kid`, `jwk`)

A JWT verification failure mode where a server blindly trusts attacker-controlled header parameters—verifying signatures with an embedded `jwk`, fetching untrusted remote `jku`/`x5u` URLs, or interpolating `kid` into filesystem paths or SQL queries to forge tokens or trigger SSRF/injection.

**Prompt Example:**

```text
Audit our JWT verification middleware for `jku`, `jwk`, `x5u`, and `kid` header injection: ignore embedded `jwk` and untrusted `jku`/`x5u` headers entirely, resolve signing keys only from a preconfigured allowlisted JWKS map keyed by strict alphanumeric `kid` values, and reject unknown `kid`s immediately.
```

**Tags:** `security` `jwt` `failure-mode`

**Related Terms:** [JWT Algorithm Confusion (`alg: none` & Key Confusion)](./failure-modes-and-anti-patterns.md#jwt-algorithm-confusion-alg-none-key-confusion) · [OIDC Discovery & JWKS Verification](./authentication-and-access-control.md#oidc-discovery-jwks-verification) · [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [Path Traversal Prevention & Canonicalization](./web-and-api-defense.md#path-traversal-prevention-canonicalization)

---

## Client-Side Desync (CSD) & Pause-Based Desync

A browser-powered request smuggling failure mode that works even without a reverse proxy: when an endpoint ignores the `Content-Length` body of an HTTP/1.1 request (such as a redirect or static route) and keeps the connection alive, leftover bytes poison the victim browser's subsequent request on the same socket.

**Prompt Example:**

```text
Audit our HTTP/1.1 edge server and custom handlers for Client-Side Desync: ensure every handler either drains the full request body before responding or sends `Connection: close` on early error/redirect responses, reject bodies on `GET`/`HEAD` requests, and prefer HTTP/2 end-to-end.
```

**Tags:** `security` `http` `failure-mode`

**Related Terms:** [HTTP Request Smuggling Mitigation](./web-and-api-defense.md#http-request-smuggling-mitigation) · [Web Cache Poisoning & Cache Deception](./failure-modes-and-anti-patterns.md#web-cache-poisoning-cache-deception) · [HTTP Host Header Injection](./failure-modes-and-anti-patterns.md#http-host-header-injection) · [Gateway Routing Pattern](../backend/api-design.md#gateway-routing-pattern) · [Kubernetes Ingress & Gateway API Routing](../devops/containers-and-orchestration.md#kubernetes-ingress-gateway-api-routing)

---

## Single-Packet Limit-Overrun Race Condition

A business-logic concurrency failure where an attacker multiplexes dozens of HTTP/2 requests into a single TCP packet to eliminate network jitter and arrive simultaneously, bypassing non-atomic read-check-write guards on single-use coupons, account balances, MFA attempts, or rate limits.

**Prompt Example:**

```text
Eliminate single-packet limit-overrun race conditions in coupon redemption and wallet transfers: replace application-level read-then-update checks with an atomic SQL `UPDATE ... SET uses = uses + 1 WHERE code = $1 AND uses < max_uses RETURNING *` (or `SERIALIZABLE` / `SELECT ... FOR UPDATE`), plus a unique constraint on `(user_id, coupon_id)`, and add a concurrent burst test.
```

**Tags:** `security` `concurrency` `failure-mode`

**Related Terms:** [TOCTOU (Time-of-Check to Time-of-Use) Race Condition](./failure-modes-and-anti-patterns.md#toctou-time-of-check-to-time-of-use-race-condition) · [Transaction Isolation Levels](../backend/database-modeling.md#transaction-isolation-levels) · [Rate Limiting](../backend/api-design.md#rate-limiting) · [Optimistic Locking](../backend/database-modeling.md#optimistic-locking) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](../backend/database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Idempotency](../backend/api-design.md#idempotency)

---

## GraphQL Alias & Query Batching Rate-Limit Bypass

A GraphQL API abuse failure mode where attackers bypass HTTP-request-level rate limits and brute-force protections by packing hundreds of aliased mutations (e.g., `a1: login(...)`, `a2: login(...)`) or JSON-array batched operations into a single shallow `POST /graphql` request.

**Prompt Example:**

```text
Harden our GraphQL server against alias and query batching abuse: disable HTTP JSON-array query batching (or cap batch length to 5), add a validation rule rejecting queries with more than 10 aliases or repeated sensitive mutations (`login`, `verifyOtp`), and enforce cost-based rate limiting per resolver invocation rather than per HTTP request.
```

**Tags:** `security` `graphql` `failure-mode`

**Related Terms:** [GraphQL Depth & Complexity Limiting](./web-and-api-defense.md#graphql-depth-complexity-limiting) · [Rate Limiting](../backend/api-design.md#rate-limiting) · [Credential Stuffing & Automated Abuse Defense](./hardening-and-supply-chain.md#credential-stuffing-automated-abuse-defense) · [DataLoader Batching](../backend/api-design.md#dataloader-batching)

---

## Cross-Site Leaks (XS-Leaks)

A class of browser side-channel attacks where a malicious origin infers sensitive cross-origin user state (such as search-result existence, login status, or record counts) by observing indirect browser signals like iframe counts (`window.length`), `onload`/`onerror` events, redirect behavior, or cache timing.

**Prompt Example:**

```text
Audit our authenticated search and profile endpoints for Cross-Site Leaks (XS-Leaks): enforce `SameSite=Lax` cookies, add `Cross-Origin-Resource-Policy: same-origin` and `Cross-Origin-Opener-Policy: same-origin`, reject cross-site subresource fetches via `Sec-Fetch-Site`, and ensure error/empty states return uniform status codes without leaking record existence.
```

**Tags:** `security` `browser` `failure-mode`

**Related Terms:** [Cross-Origin Isolation (`COOP`, `COEP`, `CORP`)](./web-and-api-defense.md#cross-origin-isolation-coop-coep-corp) · [Fetch Metadata Resource Isolation (`Sec-Fetch-*`)](./web-and-api-defense.md#fetch-metadata-resource-isolation-sec-fetch-) · [CSRF Protection & SameSite Cookies](./web-and-api-defense.md#csrf-protection-samesite-cookies) · [Insecure `postMessage` Origin Handling](./failure-modes-and-anti-patterns.md#insecure-postmessage-origin-handling) · [Back/Forward Cache (bfcache) Invalidation](../frontend/failure-modes-and-anti-patterns.md#backforward-cache-bfcache-invalidation) · [Speculative Prefetching](../frontend/performance.md#speculative-prefetching)

---

## DNS Rebinding & Time-of-Check IP Bypass

An SSRF defense failure mode where an application validates a hostname's resolved IP against a private-network blocklist and then lets the HTTP client resolve the hostname a second time—allowing an attacker's TTL=0 DNS server to return a public IP during validation and `127.0.0.1` or `169.254.169.254` during connection.

**Prompt Example:**

```text
Fix the DNS rebinding TOCTOU gap in our outbound URL fetcher: perform DNS resolution once inside a custom `http.Agent` `lookup` hook, validate all returned IPv4/IPv6 addresses against private, loopback, and link-local CIDRs, connect directly to the validated IP while preserving the original hostname for TLS SNI and the `Host` header, and re-run the same hook on redirects.
```

**Tags:** `security` `ssrf` `failure-mode`

**Related Terms:** [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [TOCTOU (Time-of-Check to Time-of-Use) Race Condition](./failure-modes-and-anti-patterns.md#toctou-time-of-check-to-time-of-use-race-condition) · [Network Egress Filtering](./hardening-and-supply-chain.md#network-egress-filtering) · [Webhook](../backend/api-design.md#webhook) · [Kubernetes NetworkPolicy](../devops/containers-and-orchestration.md#kubernetes-networkpolicy)
