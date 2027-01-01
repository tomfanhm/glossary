---
title: "Web & API Defense"
domain: security
topic: web-and-api-defense
lang: en
tags:
  - security
  - web-and-api-defense
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/security/web-and-api-defense.md) | [日本語](../../ja/security/web-and-api-defense.md)

# Web & API Defense

> **Security** — Concrete browser, HTTP, and API hardening mechanisms that prevent injection, access bypass, request forgery, and abuse in production applications.

## Terms on This Page

- [Content Security Policy (CSP) with Nonces](#content-security-policy-csp-with-nonces)
- [CSRF Protection & SameSite Cookies](#csrf-protection-samesite-cookies)
- [SSRF Prevention & Egress Allowlisting](#ssrf-prevention-egress-allowlisting)
- [BOLA / IDOR Prevention](#bola-idor-prevention)
- [Mass Assignment Protection](#mass-assignment-protection)
- [Parameterized Queries & SQL Injection Defense](#parameterized-queries-sql-injection-defense)
- [Strict CORS Origin Allowlisting](#strict-cors-origin-allowlisting)
- [Webhook HMAC Signature & Replay Protection](#webhook-hmac-signature-replay-protection)
- [HTTP Security Headers Hardening](#http-security-headers-hardening)
- [Context-Aware Output Encoding & HTML Sanitization](#context-aware-output-encoding-html-sanitization)
- [Prototype Pollution Defense](#prototype-pollution-defense)
- [Path Traversal Prevention & Canonicalization](#path-traversal-prevention-canonicalization)
- [GraphQL Depth & Complexity Limiting](#graphql-depth-complexity-limiting)
- [Open Redirect Prevention](#open-redirect-prevention)
- [HTTP Request Smuggling Mitigation](#http-request-smuggling-mitigation)
- [Account Enumeration Defense](#account-enumeration-defense)
- [Secure File Upload Validation & Sandboxing](#secure-file-upload-validation-sandboxing)
- [Subresource Integrity (SRI)](#subresource-integrity-sri)

---

## Content Security Policy (CSP) with Nonces

An HTTP response header that restricts which scripts, styles, frames, and origins a browser may execute or load, using per-request cryptographic nonces instead of `unsafe-inline` to neutralize XSS.

**Prompt Example:**

```text
Add strict nonce-based Content Security Policy middleware: generate a fresh 128-bit base64 nonce per request, set `script-src 'strict-dynamic' 'nonce-<val>'`, disallow `unsafe-inline` and `unsafe-eval`, set `object-src 'none'` and `frame-ancestors 'none'`, and pass the nonce into SSR script tags.
```

**Tags:** `security` `web` `xss`

**Related Terms:** [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening) · [Subresource Integrity (SRI)](./web-and-api-defense.md#subresource-integrity-sri) · [Hydration](../frontend/rendering-and-architecture.md#hydration) · [Third-Party Script Main-Thread Hijacking & Frontend SPOF](../frontend/failure-modes-and-anti-patterns.md#third-party-script-main-thread-hijacking-frontend-spof)

---

## CSRF Protection & SameSite Cookies

Defend state-changing browser endpoints against Cross-Site Request Forgery by combining `SameSite=Lax` or `Strict` cookies with verified Origin/Fetch-Metadata headers and per-session CSRF synchronizer tokens.

**Prompt Example:**

```text
Protect all state-changing routes (`POST`, `PUT`, `PATCH`, `DELETE`) against CSRF: verify `Sec-Fetch-Site` and `Origin` headers against our allowlist, enforce `SameSite=Lax` on session cookies, and require an HMAC-signed CSRF synchronizer token bound to the session.
```

**Tags:** `security` `web` `cookies`

**Related Terms:** [Session Fixation Protection](./authentication-and-access-control.md#session-fixation-protection) · [Strict CORS Origin Allowlisting](./web-and-api-defense.md#strict-cors-origin-allowlisting) · [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening)

---

## SSRF Prevention & Egress Allowlisting

Block Server-Side Request Forgery by restricting outbound user-supplied URLs to HTTPS allowlisted hosts, resolving DNS before connecting, rejecting private/link-local/metadata IP ranges, and disabling unsafe redirects.

**Prompt Example:**

```text
Harden the webhook delivery and URL preview fetcher against SSRF: allow only `https://`, resolve DNS and reject loopback (`127.0.0.0/8`, `::1`), RFC 1918 private networks, and cloud metadata (`169.254.169.254`), pin the resolved IP to prevent DNS rebinding, and re-validate every redirect hop.
```

**Tags:** `security` `api` `network`

**Related Terms:** [Webhook HMAC Signature & Replay Protection](./web-and-api-defense.md#webhook-hmac-signature-replay-protection) · [Open Redirect Prevention](./web-and-api-defense.md#open-redirect-prevention) · [Indirect Prompt Injection](../ai-engineering/evaluation-and-guardrails.md#indirect-prompt-injection)

---

## BOLA / IDOR Prevention

Prevent Broken Object Level Authorization (IDOR) by scoping every object lookup directly to the authenticated principal's ownership or tenant context rather than trusting client-supplied resource IDs.

**Prompt Example:**

```text
Eliminate BOLA/IDOR across `/v1/invoices/:id` and `/v1/projects/:id`: query records with `WHERE id = $1 AND tenant_id = $2` using `req.auth.tenantId`, replace sequential integer IDs with UUIDv7, and return 404 (not 403) when a record belongs to another tenant.
```

**Tags:** `security` `api` `authorization`

**Related Terms:** [Multi-Tenant Isolation](./authentication-and-access-control.md#multi-tenant-isolation) · [Row-Level Security (RLS)](./authentication-and-access-control.md#row-level-security-rls) · [Fail-Closed Authorization](./authentication-and-access-control.md#fail-closed-authorization) · [Authoritative Server Architecture](../game-dev/networking.md#authoritative-server-architecture)

---

## Mass Assignment Protection

Bind incoming request payloads only through strict schema allowlists (DTOs) so attackers cannot overwrite sensitive fields like `role`, `isAdmin`, `tenantId`, or `subscriptionStatus` by injecting extra JSON keys.

**Prompt Example:**

```text
Add mass assignment protection to `PATCH /v1/users/me`: validate the request body with a strict Zod schema (`z.object({ displayName, timezone }).strict()`), explicitly pick allowed columns when updating the ORM model, and reject unexpected properties.
```

**Tags:** `security` `api` `validation`

**Related Terms:** [BOLA / IDOR Prevention](./web-and-api-defense.md#bola-idor-prevention) · [Prototype Pollution Defense](./web-and-api-defense.md#prototype-pollution-defense) · [Contract-First API Design](../backend/api-design.md#contract-first-api-design)

---

## Parameterized Queries & SQL Injection Defense

Separate SQL structure from untrusted data using bound parameters and strict identifier allowlists for dynamic `ORDER BY` or table names, eliminating SQL injection even in complex search queries.

**Prompt Example:**

```text
Audit all raw database queries in `src/repositories/`: convert every string-interpolated filter into bound parameterized queries (`$1`, `$2`), and validate dynamic `sortBy` and `sortDir` parameters against an explicit `Map` allowlist of column names.
```

**Tags:** `security` `database` `injection`

**Related Terms:** [Row-Level Security (RLS)](./authentication-and-access-control.md#row-level-security-rls) · [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Structured Query Filtering & Sorting](../backend/api-design.md#structured-query-filtering-sorting)

---

## Strict CORS Origin Allowlisting

Validate the `Origin` header against an exact list of trusted origins rather than reflecting arbitrary origins or combining `*` with `Access-Control-Allow-Credentials: true`, preventing cross-origin data theft.

**Prompt Example:**

```text
Fix the CORS middleware to enforce strict origin allowlisting: compare `req.headers.origin` by exact string equality against `ALLOWED_ORIGINS`, never reflect unknown origins or `null`, set `Vary: Origin`, and only enable `credentials: true` for explicitly trusted first-party origins.
```

**Tags:** `security` `web` `api`

**Related Terms:** [CSRF Protection & SameSite Cookies](./web-and-api-defense.md#csrf-protection-samesite-cookies) · [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening)

---

## Webhook HMAC Signature & Replay Protection

Authenticate inbound webhooks by computing an HMAC-SHA256 over the raw unparsed request body and timestamp header, verifying it in constant time, and rejecting stale timestamps or replayed event IDs.

**Prompt Example:**

```text
Harden `POST /webhooks/payments` with HMAC signature and replay protection: capture the raw body buffer before JSON parsing, verify `HMAC-SHA256(secret, timestamp + '.' + rawBody)` using `crypto.timingSafeEqual`, reject timestamps older than 5 minutes, and deduplicate event IDs.
```

**Tags:** `security` `api` `webhooks`

**Related Terms:** [Webhook](../backend/api-design.md#webhook) · [Idempotency](../backend/api-design.md#idempotency) · [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting)

---

## HTTP Security Headers Hardening

Configure defensive response headers (`Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) to lock down browser behaviors against downgrade, MIME sniffing, and clickjacking attacks.

**Prompt Example:**

```text
Add a security headers middleware applying `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Cross-Origin-Opener-Policy: same-origin`, and a minimal `Permissions-Policy`.
```

**Tags:** `security` `web` `headers`

**Related Terms:** [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Strict CORS Origin Allowlisting](./web-and-api-defense.md#strict-cors-origin-allowlisting) · [Subresource Integrity (SRI)](./web-and-api-defense.md#subresource-integrity-sri)

---

## Context-Aware Output Encoding & HTML Sanitization

Encode untrusted strings according to the exact output context (HTML body, attribute, URL, JS) and sanitize rich HTML through a strict allowlist parser like DOMPurify to eliminate stored and DOM-based XSS.

**Prompt Example:**

```text
Replace raw `dangerouslySetInnerHTML` in the markdown preview with strict HTML sanitization using DOMPurify configured with an explicit tag/attribute allowlist, forbid `javascript:` and `data:` URL schemes, and enforce `rel="noopener noreferrer"` on links.
```

**Tags:** `security` `web` `xss`

**Related Terms:** [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Parameterized Queries & SQL Injection Defense](./web-and-api-defense.md#parameterized-queries-sql-injection-defense) · [Schema-Driven Form Validation](../frontend/state-and-data-fetching.md#schema-driven-form-validation) · [Indirect Prompt Injection](../ai-engineering/evaluation-and-guardrails.md#indirect-prompt-injection)

---

## Prototype Pollution Defense

Prevent JavaScript attackers from injecting `__proto__`, `constructor`, or `prototype` keys during deep object merges or path-based assignments, which can lead to auth bypass or remote code execution.

**Prompt Example:**

```text
Harden the `deepMerge` and config-patch utilities against prototype pollution: reject `__proto__`, `constructor`, and `prototype` keys at every nesting level, use `Object.create(null)` for dynamic lookup dictionaries, and iterate only `Object.hasOwn` properties.
```

**Tags:** `security` `javascript` `api`

**Related Terms:** [Mass Assignment Protection](./web-and-api-defense.md#mass-assignment-protection) · [Context-Aware Output Encoding & HTML Sanitization](./web-and-api-defense.md#context-aware-output-encoding-html-sanitization)

---

## Path Traversal Prevention & Canonicalization

Resolve and canonicalize file paths with `path.resolve` / `realpath`, then verify the final path strictly resides inside the intended base directory to block `../` and symlink escape attacks.

**Prompt Example:**

```text
Harden the static export download handler against path traversal: generate storage keys server-side (never use raw user filenames), resolve the target path with `fs.realpathSync`, and assert `resolvedPath.startsWith(baseDir + path.sep)` before opening the file.
```

**Tags:** `security` `filesystem` `api`

**Related Terms:** [Secure File Upload Validation & Sandboxing](./web-and-api-defense.md#secure-file-upload-validation-sandboxing) · [BOLA / IDOR Prevention](./web-and-api-defense.md#bola-idor-prevention) · [Sandboxed / Virtual Filesystem Testing](../testing/test-doubles-and-isolation.md#sandboxed-virtual-filesystem-testing)

---

## GraphQL Depth & Complexity Limiting

Enforce maximum query nesting depth, weighted field complexity budgets, alias limits, and persisted queries so attackers cannot trigger exponential database load with a single crafted GraphQL request.

**Prompt Example:**

```text
Add GraphQL query protection plugins before execution: cap query depth at 6, enforce a cost-analysis complexity budget of 500 points per query, limit batched operations to 5, disable schema introspection in production, and support persisted query allowlists.
```

**Tags:** `security` `graphql` `api`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [BOLA / IDOR Prevention](./web-and-api-defense.md#bola-idor-prevention) · [DataLoader Batching](../backend/api-design.md#dataloader-batching) · [Unbounded Collection & Payload Amplification](../backend/api-design.md#unbounded-collection-payload-amplification)

---

## Open Redirect Prevention

Restrict post-login `returnUrl` or `next` redirect parameters to validated relative paths (rejecting `//evil.com` and scheme prefixes) or an exact host allowlist to stop phishing and token-leak chains.

**Prompt Example:**

```text
Sanitize the `next` query parameter in `/auth/callback` against open redirects: accept only relative paths starting with a single `/` (rejecting `//`, `\`, and protocol prefixes like `https:`), or fall back safely to `/dashboard`.
```

**Tags:** `security` `web` `authentication`

**Related Terms:** [SSRF Prevention & Egress Allowlisting](./web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [PKCE (Proof Key for Code Exchange)](./authentication-and-access-control.md#pkce-proof-key-for-code-exchange)

---

## HTTP Request Smuggling Mitigation

Eliminate framing desynchronization between reverse proxies and backend servers by enforcing HTTP/2 end-to-end or strictly rejecting ambiguous `Content-Length` + `Transfer-Encoding` headers.

**Prompt Example:**

```text
Harden the reverse proxy and Node.js HTTP server against HTTP request smuggling: enable strict header parsing (`insecureHTTPParser: false`), reject any request containing both `Content-Length` and `Transfer-Encoding` or duplicate `Content-Length` headers, and disable HTTP/1.1 connection reuse on untrusted upstreams.
```

**Tags:** `security` `http` `reverse-proxy`

**Related Terms:** [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening) · [Strict CORS Origin Allowlisting](./web-and-api-defense.md#strict-cors-origin-allowlisting)

---

## Account Enumeration Defense

Return identical status codes, generic messages, and normalized response timings on login, registration, and password-reset endpoints so attackers cannot probe which email addresses exist in the system.

**Prompt Example:**

```text
Eliminate account enumeration in `POST /auth/login` and `POST /auth/forgot-password`: always return generic messages (`Invalid credentials` / `If the account exists, an email was sent`), run a dummy password hash verification when a user is not found to equalize timing, and apply per-IP and per-identifier rate limits.
```

**Tags:** `security` `authentication` `api`

**Related Terms:** [Rate Limiting](../backend/api-design.md#rate-limiting) · [Step-Up Authentication](./authentication-and-access-control.md#step-up-authentication)

---

## Secure File Upload Validation & Sandboxing

Validate uploaded files by magic bytes rather than MIME headers or extensions, enforce strict size limits, re-encode images to strip embedded payloads/EXIF, and serve user uploads from an isolated sandboxed domain with `Content-Disposition: attachment`.

**Prompt Example:**

```text
Harden the avatar and attachment upload pipeline: enforce a 5 MB max stream limit, sniff actual file magic bytes against an allowlist (`image/png`, `image/jpeg`, `image/webp`), re-encode images with `sharp` to strip EXIF and polyglot payloads, store under a random UUID key, and serve from a separate cookie-less CDN domain.
```

**Tags:** `security` `web` `storage`

**Related Terms:** [Path Traversal Prevention & Canonicalization](./web-and-api-defense.md#path-traversal-prevention-canonicalization) · [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [Constant-Memory Streaming I/O](../backend/concurrency-resilience.md#constant-memory-streaming-io)

---

## Subresource Integrity (SRI)

Attach cryptographic SHA-384/SHA-512 `integrity` hashes and `crossorigin="anonymous"` to externally hosted `<script>` and `<link>` assets so browsers refuse execution if a CDN is compromised.

**Prompt Example:**

```text
Configure our Vite/Webpack build to automatically generate SHA-384 Subresource Integrity (`integrity`) attributes and `crossorigin="anonymous"` on all external CDN `<script>` and stylesheet `<link>` tags, and add a CI check rejecting external assets without SRI.
```

**Tags:** `security` `web` `supply-chain`

**Related Terms:** [Content Security Policy (CSP) with Nonces](./web-and-api-defense.md#content-security-policy-csp-with-nonces) · [HTTP Security Headers Hardening](./web-and-api-defense.md#http-security-headers-hardening) · [Resource Hints](../frontend/performance.md#resource-hints) · [Third-Party Script Main-Thread Hijacking & Frontend SPOF](../frontend/failure-modes-and-anti-patterns.md#third-party-script-main-thread-hijacking-frontend-spof)
