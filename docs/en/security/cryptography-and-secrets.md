---
title: "Cryptography & Secrets Management"
domain: security
topic: cryptography-and-secrets
lang: en
tags:
  - security
  - cryptography-and-secrets
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/security/cryptography-and-secrets.md) | [日本語](../../ja/security/cryptography-and-secrets.md)

# Cryptography & Secrets Management

> **Security** — Applied cryptographic primitives, encryption architectures, and secrets lifecycle practices that prevent weak crypto, key leakage, and timing attacks.

## Terms on This Page

- [Argon2id Password Hashing](#argon2id-password-hashing)
- [Authenticated Encryption (AEAD)](#authenticated-encryption-aead)
- [Envelope Encryption with KMS](#envelope-encryption-with-kms)
- [Constant-Time Comparison](#constant-time-comparison)
- [Cryptographically Secure PRNG (CSPRNG)](#cryptographically-secure-prng-csprng)
- [Key Derivation Function (HKDF)](#key-derivation-function-hkdf)
- [Zero-Downtime Secret Rotation](#zero-downtime-secret-rotation)
- [Runtime Secrets Injection](#runtime-secrets-injection)
- [Blind Indexing for Encrypted Fields](#blind-indexing-for-encrypted-fields)
- [Application-Layer Field-Level Encryption](#application-layer-field-level-encryption)
- [Ed25519 Digital Signatures](#ed25519-digital-signatures)
- [Certificate Pinning & Transparency](#certificate-pinning-transparency)
- [Pre-Commit Secret Scanning & Push Protection](#pre-commit-secret-scanning-push-protection)
- [Cryptographic Salt & Server-Side Pepper](#cryptographic-salt-server-side-pepper)
- [Nonce Uniqueness & Reuse Prevention](#nonce-uniqueness-reuse-prevention)
- [OPAQUE / Asymmetric PAKE Authentication](#opaque-asymmetric-pake-authentication)
- [HSM / KMS-Backed Asymmetric Signing](#hsm-kms-backed-asymmetric-signing)
- [Structured PII & Secret Redaction in Logs](#structured-pii-secret-redaction-in-logs)
- [Post-Quantum Hybrid Key Exchange (ML-KEM)](#post-quantum-hybrid-key-exchange-ml-kem)
- [Cryptographic Agility (Versioned Ciphertext Envelopes)](#cryptographic-agility-versioned-ciphertext-envelopes)
- [k-Anonymity Breached Password Screening](#k-anonymity-breached-password-screening)
- [Perfect Forward Secrecy (ECDHE)](#perfect-forward-secrecy-ecdhe)

---

## Argon2id Password Hashing

Hash user passwords with the memory-hard Argon2id algorithm (tuned for memory cost, iterations, and parallelism) rather than fast hashes like SHA-256 or legacy PBKDF2, resisting GPU and ASIC cracking.

**Prompt Example:**

```text
Replace the legacy bcrypt/SHA-256 password hashing in `AuthService` with Argon2id (`memoryCost: 19456`, `timeCost: 2`, `parallelism: 1`), enforce a 128-byte max password length to prevent DoS, and transparently rehash legacy hashes on successful login.
```

**Tags:** `security` `cryptography` `authentication`

**Related Terms:** [Cryptographic Salt & Server-Side Pepper](./cryptography-and-secrets.md#cryptographic-salt-server-side-pepper) · [Constant-Time Comparison](./cryptography-and-secrets.md#constant-time-comparison) · [Account Enumeration Defense](./web-and-api-defense.md#account-enumeration-defense)

---

## Authenticated Encryption (AEAD)

Use Authenticated Encryption with Associated Data (such as AES-256-GCM or XChaCha20-Poly1305) to simultaneously guarantee confidentiality and tamper detection, eliminating padding-oracle and ciphertext-malleability attacks.

**Prompt Example:**

```text
Implement `encryptRecord` and `decryptRecord` using AES-256-GCM (AEAD) with a random 96-bit IV per encryption, bind `tenant_id` and `record_id` as Additional Authenticated Data (AAD) so ciphertexts cannot be swapped across rows, and verify the 128-bit auth tag before returning plaintext.
```

**Tags:** `security` `cryptography` `data-protection`

**Related Terms:** [Nonce Uniqueness & Reuse Prevention](./cryptography-and-secrets.md#nonce-uniqueness-reuse-prevention) · [Envelope Encryption with KMS](./cryptography-and-secrets.md#envelope-encryption-with-kms) · [Application-Layer Field-Level Encryption](./cryptography-and-secrets.md#application-layer-field-level-encryption) · [UDP Connect Token & Challenge-Response Handshake](../game-dev/networking.md#udp-connect-token-challenge-response-handshake)

---

## Envelope Encryption with KMS

Encrypt data locally with a unique per-record or per-tenant Data Encryption Key (DEK), then wrap only the DEK using a cloud KMS Key Encryption Key (KEK), enabling fast local crypto and clean key rotation.

**Prompt Example:**

```text
Design an envelope encryption module using AWS KMS: call `GenerateDataKey` to obtain a plaintext DEK and KMS-encrypted DEK, encrypt large payloads locally with AES-256-GCM, persist `{ encryptedDek, iv, authTag, ciphertext, keyVersion }`, and wipe the plaintext DEK buffer from memory.
```

**Tags:** `security` `cryptography` `kms`

**Related Terms:** [Authenticated Encryption (AEAD)](./cryptography-and-secrets.md#authenticated-encryption-aead) · [Application-Layer Field-Level Encryption](./cryptography-and-secrets.md#application-layer-field-level-encryption) · [Zero-Downtime Secret Rotation](./cryptography-and-secrets.md#zero-downtime-secret-rotation) · [Claim-Check Pattern](../backend/system-architecture.md#claim-check-pattern)

---

## Constant-Time Comparison

Compare secrets, HMAC digests, API keys, and reset tokens using constant-time byte comparison (`crypto.timingSafeEqual` / `hmac.compare_digest`) instead of `===` so execution time never leaks matching prefix bytes.

**Prompt Example:**

```text
Replace all `===` comparisons on API keys, CSRF tokens, and webhook signatures with a `safeEqual(a, b)` helper that hashes both inputs with SHA-256 to normalize length and compares digests via `crypto.timingSafeEqual`.
```

**Tags:** `security` `cryptography` `side-channel`

**Related Terms:** [Webhook HMAC Signature & Replay Protection](./web-and-api-defense.md#webhook-hmac-signature-replay-protection) · [Argon2id Password Hashing](./cryptography-and-secrets.md#argon2id-password-hashing)

---

## Cryptographically Secure PRNG (CSPRNG)

Generate every security-sensitive token, session ID, nonce, salt, and verification code exclusively from an OS-backed CSPRNG (`crypto.randomBytes`, `WebCrypto.getRandomValues`, `secrets.token_urlsafe`), never `Math.random()`.

**Prompt Example:**

```text
Audit the codebase for `Math.random()` in security flows and replace every token, OTP, and invite-code generator with `crypto.randomBytes` or `crypto.randomInt` (rejection sampling for uniform distribution without modulo bias).
```

**Tags:** `security` `cryptography` `randomness`

**Related Terms:** [Session Fixation Protection](./authentication-and-access-control.md#session-fixation-protection) · [Nonce Uniqueness & Reuse Prevention](./cryptography-and-secrets.md#nonce-uniqueness-reuse-prevention) · [Scoped API Keys & Prefixing](./authentication-and-access-control.md#scoped-api-keys-prefixing)

---

## Key Derivation Function (HKDF)

Derive independent, domain-separated cryptographic subkeys from a single high-entropy master secret using HKDF-SHA256 with distinct `info` context strings so one key is never reused across encryption, MAC, and signing.

**Prompt Example:**

```text
Use `crypto.hkdfSync('sha256', masterKey, salt, 'app:v1:session-encryption', 32)` to derive separate 256-bit subkeys for session encryption, blind indexing, and CSRF HMAC signing from the single root secret so cryptographic domains never overlap.
```

**Tags:** `security` `cryptography` `key-management`

**Related Terms:** [Authenticated Encryption (AEAD)](./cryptography-and-secrets.md#authenticated-encryption-aead) · [Envelope Encryption with KMS](./cryptography-and-secrets.md#envelope-encryption-with-kms) · [Blind Indexing for Encrypted Fields](./cryptography-and-secrets.md#blind-indexing-for-encrypted-fields)

---

## Zero-Downtime Secret Rotation

Support multiple active key versions (`kid`) simultaneously—signing or encrypting with the newest key while accepting/decrypting with both current and previous keys—so secrets rotate cleanly without invalidating live sessions.

**Prompt Example:**

```text
Refactor JWT signing and webhook HMAC verification to support zero-downtime secret rotation: accept an ordered array of `{ kid, secret }` keys, always sign new payloads with index `0`, verify against the matching `kid` (or fallback window), and emit a metric when deprecated keys are used.
```

**Tags:** `security` `secrets` `operations`

**Related Terms:** [Envelope Encryption with KMS](./cryptography-and-secrets.md#envelope-encryption-with-kms) · [OIDC Discovery & JWKS Verification](./authentication-and-access-control.md#oidc-discovery-jwks-verification) · [Runtime Secrets Injection](./cryptography-and-secrets.md#runtime-secrets-injection) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment) · [Declarative Reconciliation Loop](../devops/deployment-and-release.md#declarative-reconciliation-loop) · [Environment-Injected Configuration (12-Factor Config)](../devops/deployment-and-release.md#environment-injected-configuration-12-factor-config)

---

## Runtime Secrets Injection

Fetch secrets dynamically at container startup or runtime from a dedicated secrets manager (Vault, AWS Secrets Manager, GCP Secret Manager) over IAM/OIDC rather than committing `.env` files or baking secrets into images.

**Prompt Example:**

```text
Remove hardcoded secrets and `.env.production` references from deployment configs; implement a startup secret loader that authenticates via workload identity to AWS Secrets Manager, caches secrets in memory only, and fails fast if any required secret is missing.
```

**Tags:** `security` `secrets` `cloud`

**Related Terms:** [Short-Lived Ephemeral Credentials](./authentication-and-access-control.md#short-lived-ephemeral-credentials) · [Zero-Downtime Secret Rotation](./cryptography-and-secrets.md#zero-downtime-secret-rotation) · [Pre-Commit Secret Scanning & Push Protection](./cryptography-and-secrets.md#pre-commit-secret-scanning-push-protection) · [Init Container](../devops/containers-and-orchestration.md#init-container) · [Environment-Injected Configuration (12-Factor Config)](../devops/deployment-and-release.md#environment-injected-configuration-12-factor-config) · [System Prompt Leakage (OWASP LLM07)](../ai-engineering/failure-modes-and-anti-patterns.md#system-prompt-leakage-owasp-llm07)

---

## Blind Indexing for Encrypted Fields

Store a keyed HMAC digest (using a dedicated HKDF-derived index key) alongside an AEAD-encrypted PII column so the database can execute exact-match lookups (`WHERE email_bidx = $1`) without exposing plaintext.

**Prompt Example:**

```text
Add blind indexing for the encrypted `users.email` column: normalize and lowercase the email, compute a truncated HMAC-SHA256 using an HKDF-derived `email_index_key`, store it in an indexed `email_bidx` column, and query users by `email_bidx` before decrypting the AES-GCM `email_enc` column.
```

**Tags:** `security` `cryptography` `database`

**Related Terms:** [Application-Layer Field-Level Encryption](./cryptography-and-secrets.md#application-layer-field-level-encryption) · [Key Derivation Function (HKDF)](./cryptography-and-secrets.md#key-derivation-function-hkdf) · [Composite Index (Leftmost Prefix)](../backend/database-modeling.md#composite-index-leftmost-prefix)

---

## Application-Layer Field-Level Encryption

Encrypt highly sensitive attributes (SSNs, OAuth refresh tokens, webhook secrets) inside the application layer before writing to the database so a SQL dump, replica compromise, or DBA access still yields only ciphertext.

**Prompt Example:**

```text
Implement transparent application-layer field-level encryption for `integration_credentials.access_token` and `refresh_token`: encrypt with AES-256-GCM before persistence, store key version metadata in the ciphertext envelope, and ensure plaintext never appears in ORM logs or backups.
```

**Tags:** `security` `cryptography` `privacy`

**Related Terms:** [Authenticated Encryption (AEAD)](./cryptography-and-secrets.md#authenticated-encryption-aead) · [Envelope Encryption with KMS](./cryptography-and-secrets.md#envelope-encryption-with-kms) · [Blind Indexing for Encrypted Fields](./cryptography-and-secrets.md#blind-indexing-for-encrypted-fields) · [PII Redaction & Tokenization](../ai-engineering/evaluation-and-guardrails.md#pii-redaction-tokenization)

---

## Ed25519 Digital Signatures

Use the modern Ed25519 elliptic-curve signature scheme for signing tokens, webhooks, license files, and software releases—offering fast verification, compact 64-byte signatures, and immunity to nonce-reuse disasters.

**Prompt Example:**

```text
Implement license and release manifest signing using Ed25519 (`crypto.sign(null, payload, privateKey)`): sign canonicalized JSON payloads offline, distribute only the 32-byte public key with `kid` to verifiers, and reject payloads failing signature or expiry checks.
```

**Tags:** `security` `cryptography` `signing`

**Related Terms:** [HSM / KMS-Backed Asymmetric Signing](./cryptography-and-secrets.md#hsm-kms-backed-asymmetric-signing) · [OIDC Discovery & JWKS Verification](./authentication-and-access-control.md#oidc-discovery-jwks-verification) · [Artifact Signing](../devops/ci-cd-pipelines.md#artifact-signing)

---

## Certificate Pinning & Transparency

Pin expected SPKI (Subject Public Key Info) SHA-256 hashes—always alongside backup pins and remote kill-switch/rotation support—in mobile or desktop clients to block fraudulent CAs and local MITM proxies.

**Prompt Example:**

```text
Add TLS SPKI public-key pinning to the mobile HTTP client for `api.example.com`: pin both the active intermediate CA public key hash and a pre-generated backup pin, enforce TLS 1.3 minimum, and fail closed with a clear telemetry event on pin mismatch.
```

**Tags:** `security` `tls` `mobile`

**Related Terms:** [Mutual TLS (mTLS)](./authentication-and-access-control.md#mutual-tls-mtls) · [Ed25519 Digital Signatures](./cryptography-and-secrets.md#ed25519-digital-signatures) · [Clock Skew & Silent Certificate Expiry Cliff](../devops/failure-modes-and-anti-patterns.md#clock-skew-silent-certificate-expiry-cliff)

---

## Pre-Commit Secret Scanning & Push Protection

Block accidental commits of API keys, private keys, and high-entropy credentials before they ever reach Git history using local pre-commit hooks (`gitleaks`/`trufflehog`) paired with repository push protection.

**Prompt Example:**

```text
Configure `gitleaks` as a pre-commit hook and CI pull-request gate with custom regex rules for our `sk_live_` API key prefix, add `.gitleaksignore` only for documented test fixtures, and fail the pipeline on any detected credential.
```

**Tags:** `security` `secrets` `devsecops`

**Related Terms:** [Runtime Secrets Injection](./cryptography-and-secrets.md#runtime-secrets-injection) · [Scoped API Keys & Prefixing](./authentication-and-access-control.md#scoped-api-keys-prefixing) · [Structured PII & Secret Redaction in Logs](./cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates)

---

## Cryptographic Salt & Server-Side Pepper

Combine a unique per-user random salt stored alongside each password hash with a versioned, KMS/secrets-manager-held application pepper (via HMAC-SHA256 pre-hashing) so a leaked database alone cannot be cracked offline.

**Prompt Example:**

```text
Add a versioned server-side pepper to our Argon2id password flow: pre-hash the user password with `HMAC-SHA256(pepperKey, password)` using a secret loaded from Secrets Manager (never stored in the DB), then hash the digest with Argon2id and a unique 16-byte random salt.
```

**Tags:** `security` `cryptography` `authentication`

**Related Terms:** [Argon2id Password Hashing](./cryptography-and-secrets.md#argon2id-password-hashing) · [Cryptographically Secure PRNG (CSPRNG)](./cryptography-and-secrets.md#cryptographically-secure-prng-csprng) · [Runtime Secrets Injection](./cryptography-and-secrets.md#runtime-secrets-injection)

---

## Nonce Uniqueness & Reuse Prevention

Guarantee that an initialization vector (IV/nonce) is never reused under the same symmetric key in AES-GCM or ChaCha20—using XChaCha20-Poly1305 (192-bit random nonces) or per-record DEKs—since a single reuse catastrophically breaks confidentiality and authenticity.

**Prompt Example:**

```text
Audit all AES-256-GCM call sites for nonce reuse risk: eliminate any static or counter-reset IVs, switch high-volume encryption to XChaCha20-Poly1305 (192-bit CSPRNG nonces) or rotate DEKs well before 2^32 encryptions, and add unit tests asserting unique nonces across calls.
```

**Tags:** `security` `cryptography` `aead`

**Related Terms:** [Authenticated Encryption (AEAD)](./cryptography-and-secrets.md#authenticated-encryption-aead) · [Cryptographically Secure PRNG (CSPRNG)](./cryptography-and-secrets.md#cryptographically-secure-prng-csprng) · [UDP Connect Token & Challenge-Response Handshake](../game-dev/networking.md#udp-connect-token-challenge-response-handshake)

---

## OPAQUE / Asymmetric PAKE Authentication

Authenticate users with an Augmented Password-Authenticated Key Exchange (such as OPAQUE, RFC 9807) so the plaintext password never leaves the client device and the server cannot perform pre-computation attacks even if its database is stolen.

**Prompt Example:**

```text
Design a passwordless-grade login protocol for our zero-knowledge vault using the OPAQUE (aPAKE) protocol: keep raw passwords strictly on the client, derive an export key on the client for vault decryption, and store only the OPAQUE registration record on the server.
```

**Tags:** `security` `cryptography` `authentication`

**Related Terms:** [Argon2id Password Hashing](./cryptography-and-secrets.md#argon2id-password-hashing) · [WebAuthn & Passkeys](./authentication-and-access-control.md#webauthn-passkeys)

---

## HSM / KMS-Backed Asymmetric Signing

Keep private signing keys non-exportable inside a Hardware Security Module or cloud KMS and invoke remote `Sign` APIs for JWTs, certificates, or release artifacts so private key material never touches application memory.

**Prompt Example:**

```text
Move OIDC ID-token signing from a local PEM file to AWS KMS asymmetric `ECDSA_SHA_256` (`ECC_NIST_P256`): call `kms.Sign` to produce JWT signatures, expose the KMS public key via `/.well-known/jwks.json`, and deny `kms:ExportKey` in IAM.
```

**Tags:** `security` `cryptography` `kms`

**Related Terms:** [Ed25519 Digital Signatures](./cryptography-and-secrets.md#ed25519-digital-signatures) · [Envelope Encryption with KMS](./cryptography-and-secrets.md#envelope-encryption-with-kms) · [OIDC Discovery & JWKS Verification](./authentication-and-access-control.md#oidc-discovery-jwks-verification)

---

## Structured PII & Secret Redaction in Logs

Configure centralized logger redaction pipelines to automatically mask credentials (`Authorization`, `Cookie`, `Set-Cookie`, API keys) and PII (emails, tokens, card numbers) before logs leave the process to prevent accidental leakage into observability tools.

**Prompt Example:**

```text
Configure Pino structured logging with strict `redact` paths (`req.headers.authorization`, `req.headers.cookie`, `*.password`, `*.token`, `*.ssn`) plus a regex scrubber for Bearer tokens and `sk_live_` keys so secrets can never leak into Datadog or Sentry.
```

**Tags:** `security` `logging` `privacy`

**Related Terms:** [Application-Layer Field-Level Encryption](./cryptography-and-secrets.md#application-layer-field-level-encryption) · [Pre-Commit Secret Scanning & Push Protection](./cryptography-and-secrets.md#pre-commit-secret-scanning-push-protection) · [Structured Logging](../devops/observability-and-sre.md#structured-logging) · [OpenTelemetry (OTel) Instrumentation](../devops/observability-and-sre.md#opentelemetry-otel-instrumentation) · [PII Redaction & Tokenization](../ai-engineering/evaluation-and-guardrails.md#pii-redaction-tokenization) · [Log-Stream Decoupling (Unbuffered `stdout`/`stderr`)](../devops/observability-and-sre.md#log-stream-decoupling-unbuffered-stdoutstderr) · [Vector & Embedding Weaknesses (OWASP LLM08)](../ai-engineering/rag-and-retrieval.md#vector-embedding-weaknesses-owasp-llm08)

---

## Post-Quantum Hybrid Key Exchange (ML-KEM)

Combine a classical elliptic-curve key agreement (X25519) with a NIST-standardized post-quantum lattice KEM (ML-KEM-768) in TLS 1.3 or key wrapping to defeat Harvest-Now-Decrypt-Later threats while preserving classical security guarantees.

**Prompt Example:**

```text
Update our TLS 1.3 ingress and edge proxy configuration to enable hybrid post-quantum key exchange (`X25519MLKEM768` preferred, falling back to `X25519` for legacy clients), verify handshake negotiation in CI with OpenSSL 3.5+, and document our long-lived data migration timeline.
```

**Tags:** `security` `cryptography` `tls`

**Related Terms:** [Cryptographic Agility (Versioned Ciphertext Envelopes)](./cryptography-and-secrets.md#cryptographic-agility-versioned-ciphertext-envelopes) · [Perfect Forward Secrecy (ECDHE)](./cryptography-and-secrets.md#perfect-forward-secrecy-ecdhe) · [Key Derivation Function (HKDF)](./cryptography-and-secrets.md#key-derivation-function-hkdf)

---

## Cryptographic Agility (Versioned Ciphertext Envelopes)

Design encrypted payloads, signatures, and token formats with explicit algorithm and key-version metadata behind a stable cryptographic interface so deprecated primitives can be rotated or upgraded to post-quantum algorithms without downtime or lockstep re-encryption.

**Prompt Example:**

```text
Refactor our encryption service for cryptographic agility: wrap every ciphertext in a versioned envelope containing `version`, `alg` (e.g., `aes-256-gcm`), and `kid`, route decryption by envelope metadata against an allowlist of active algorithms, and add a background re-encryption job for retiring legacy versions.
```

**Tags:** `security` `cryptography` `architecture`

**Related Terms:** [Post-Quantum Hybrid Key Exchange (ML-KEM)](./cryptography-and-secrets.md#post-quantum-hybrid-key-exchange-ml-kem) · [Envelope Encryption with KMS](./cryptography-and-secrets.md#envelope-encryption-with-kms) · [Zero-Downtime Secret Rotation](./cryptography-and-secrets.md#zero-downtime-secret-rotation) · [Authenticated Encryption (AEAD)](./cryptography-and-secrets.md#authenticated-encryption-aead)

---

## k-Anonymity Breached Password Screening

Reject known-compromised passwords during signup and password reset by hashing the candidate password locally with SHA-1, sending only the first 5 hex characters to a breached-password API (such as Have I Been Pwned), and matching the remaining hash suffix in memory.

**Prompt Example:**

```text
Add k-anonymity breached password screening to our registration and password-change handlers: compute the uppercase SHA-1 hash of the candidate password, query `https://api.pwnedpasswords.com/range/<prefix5>` with `Add-Padding: true`, check for the suffix locally with a 1.5s timeout, and reject breached passwords while failing open with telemetry if the upstream API is unreachable.
```

**Tags:** `security` `authentication` `privacy`

**Related Terms:** [Argon2id Password Hashing](./cryptography-and-secrets.md#argon2id-password-hashing) · [Cryptographic Salt & Server-Side Pepper](./cryptography-and-secrets.md#cryptographic-salt-server-side-pepper) · [Credential Stuffing & Automated Abuse Defense](./hardening-and-supply-chain.md#credential-stuffing-automated-abuse-defense)

---

## Perfect Forward Secrecy (ECDHE)

Require ephemeral key-exchange suites (TLS 1.3 or TLS 1.2 ECDHE) so each session derives unique temporary session keys that are discarded immediately, preventing retrospective decryption of recorded traffic if the server's long-term private key is compromised.

**Prompt Example:**

```text
Harden our Nginx and Envoy TLS listeners for Perfect Forward Secrecy: disable TLS 1.0/1.1 and static RSA key exchange, prefer TLS 1.3, restrict TLS 1.2 fallback to `ECDHE-ECDSA-AES256-GCM-SHA384` and `ECDHE-RSA-AES128-GCM-SHA256`, and disable TLS session ticket key reuse across long intervals.
```

**Tags:** `security` `cryptography` `tls`

**Related Terms:** [Post-Quantum Hybrid Key Exchange (ML-KEM)](./cryptography-and-secrets.md#post-quantum-hybrid-key-exchange-ml-kem) · [Mutual TLS (mTLS)](./authentication-and-access-control.md#mutual-tls-mtls) · [Certificate Pinning & Transparency](./cryptography-and-secrets.md#certificate-pinning-transparency)
