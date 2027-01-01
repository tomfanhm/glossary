---
title: "Test Doubles, Mocking & Isolation"
domain: testing
topic: test-doubles-and-isolation
lang: en
tags:
  - testing
  - test-doubles-and-isolation
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/testing/test-doubles-and-isolation.md) | [日本語](../../ja/testing/test-doubles-and-isolation.md)

# Test Doubles, Mocking & Isolation

> **Testing** — Precise terminology for substituting dependencies, controlling time and randomness, intercepting network boundaries, and eliminating brittle mocks or shared-state leakage.

## Terms on This Page

- [Test Double](#test-double)
- [In-Memory Fake](#in-memory-fake)
- [Test Stub](#test-stub)
- [Test Spy](#test-spy)
- [Mock Object](#mock-object)
- [Test Seam](#test-seam)
- [Fake Clock / Deterministic Time](#fake-clock-deterministic-time)
- [Seeded PRNG](#seeded-prng)
- [Network Interception Mocking](#network-interception-mocking)
- [Record-and-Replay (VCR)](#record-and-replay-vcr)
- [Ephemeral Containers (Testcontainers)](#ephemeral-containers-testcontainers)
- [Transactional Test Rollback](#transactional-test-rollback)
- [Over-Mocking (Mock-Induced Fragility)](#over-mocking-mock-induced-fragility)
- [Mock Drift](#mock-drift)
- [Shared Mutable State Leakage](#shared-mutable-state-leakage)
- [Sandboxed / Virtual Filesystem Testing](#sandboxed-virtual-filesystem-testing)
- [Async Polling Assertion (Awaitility)](#async-polling-assertion-awaitility)
- [Fault Injection Double](#fault-injection-double)
- [Self-Initializing Fake](#self-initializing-fake)
- [Dummy Object](#dummy-object)
- [Test-Specific Subclass](#test-specific-subclass)
- [Configurable Test Double](#configurable-test-double)
- [Table Truncation Teardown](#table-truncation-teardown)
- [Database Sandbox](#database-sandbox)

---

## Test Double

The umbrella term for any stand-in replacing a production dependency in tests—distinguishing dummies, stubs, spies, mocks, and fakes so you pick the least brittle substitute.

**Prompt Example:**

```text
Audit the test doubles in `billing.spec.ts` and replace unnecessary strict mocks with lightweight stubs or in-memory fakes wherever only return values or final state matter.
```

**Tags:** `testing` `mocking` `isolation`

**Related Terms:** [In-Memory Fake](./test-doubles-and-isolation.md#in-memory-fake) · [Test Stub](./test-doubles-and-isolation.md#test-stub) · [Test Spy](./test-doubles-and-isolation.md#test-spy) · [Mock Object](./test-doubles-and-isolation.md#mock-object)

---

## In-Memory Fake

A working, lightweight implementation of an interface (such as a `Map`-backed `FakeUserRepository`) that honors real domain semantics without touching disk or network.

**Prompt Example:**

```text
Implement an `InMemoryOrderRepository` fake that enforces unique order IDs and supports the same query filters as the Postgres repository, and verify both against a shared contract test suite.
```

**Tags:** `testing` `test-double` `repository`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [Sociable Unit Test](./test-architecture.md#sociable-unit-test) · [Mock Drift](./test-doubles-and-isolation.md#mock-drift)

---

## Test Stub

A test double that supplies pre-programmed canned responses to indirect inputs (such as exchange rates or feature flags) without asserting how or how many times it was called.

**Prompt Example:**

```text
Inject a `FixedExchangeRateStub` returning `1 USD = 150 JPY` into `CurrencyConverter` tests so we verify state outputs without asserting call counts on the rate provider.
```

**Tags:** `testing` `test-double` `state-verification`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [Test Spy](./test-doubles-and-isolation.md#test-spy) · [Fault Injection Double](./test-doubles-and-isolation.md#fault-injection-double)

---

## Test Spy

A test double that records calls, arguments, and invocation counts made to a collaborator (optionally delegating to the real object) so tests can assert indirect side effects after the Act phase.

**Prompt Example:**

```text
Use an `AuditLogSpy` implementing `AuditLogger` to capture emitted security events during login tests and assert that a `PASSWORD_LOCKED` event was recorded with the expected user ID.
```

**Tags:** `testing` `test-double` `observability`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [Test Stub](./test-doubles-and-isolation.md#test-stub) · [Mock Object](./test-doubles-and-isolation.md#mock-object)

---

## Mock Object

A strict interaction-verification double pre-configured with explicit expectations on method calls, arguments, and call counts that fails the test if the expected protocol is not obeyed.

**Prompt Example:**

```text
Use a mock object strictly at the outbound `EmailSender` boundary to verify `sendReceipt` is invoked exactly once with the customer's email when payment capture succeeds, and zero times when it fails.
```

**Tags:** `testing` `test-double` `interaction-testing`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [Over-Mocking (Mock-Induced Fragility)](./test-doubles-and-isolation.md#over-mocking-mock-induced-fragility) · [London School TDD](./test-architecture.md#london-school-tdd)

---

## Test Seam

A clean structural boundary (via constructor injection, port interfaces, or function parameters) where production behavior can be substituted in tests without modifying the code under test.

**Prompt Example:**

```text
Introduce a test seam in `SessionManager` by accepting a `clock` and `tokenGenerator` via constructor options with production defaults, eliminating module monkey-patching in tests.
```

**Tags:** `testing` `refactoring` `dependency-injection`

**Related Terms:** [Fake Clock / Deterministic Time](./test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Characterization Test](./test-architecture.md#characterization-test) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Hexagonal Architecture (Ports & Adapters)](../backend/system-architecture.md#hexagonal-architecture-ports-adapters) · [Service Locator with Null Service](../game-dev/engine-architecture.md#service-locator-with-null-service)

---

## Fake Clock / Deterministic Time

Replacing wall-clock time (`Date.now`, `setTimeout`, monotonic clocks) with a controllable virtual clock so TTL expiration, retries, and scheduled jobs run instantaneously and deterministically.

**Prompt Example:**

```text
Test the 15-minute JWT refresh window using an injected `FakeClock` (or `vi.useFakeTimers()`): advance virtual time by 14m59s to assert validity, then advance 2s to assert rejection without real sleeps.
```

**Tags:** `testing` `determinism` `time`

**Related Terms:** [Test Seam](./test-doubles-and-isolation.md#test-seam) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Async Polling Assertion (Awaitility)](./test-doubles-and-isolation.md#async-polling-assertion-awaitility) · [Deterministic Fixed-Point Simulation](../game-dev/physics.md#deterministic-fixed-point-simulation)

---

## Seeded PRNG

Injecting a pseudo-random number generator initialized with a logged fixed seed into randomized algorithms (jitter, shuffling, sampling) so any failing run can be replayed bit-for-bit.

**Prompt Example:**

```text
Inject a seeded PRNG into the backoff jitter and A/B bucket allocator, log the seed on test failure, and add a regression test pinned to seed `421337`.
```

**Tags:** `testing` `determinism` `randomness`

**Related Terms:** [Fake Clock / Deterministic Time](./test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Deterministic Fixed-Point Simulation](../game-dev/physics.md#deterministic-fixed-point-simulation)

---

## Network Interception Mocking

Intercepting outbound HTTP requests at the transport layer (using MSW, WireMock, or nock) instead of monkey-patching `fetch` or HTTP client methods, keeping serialization, headers, and retry middleware exercised.

**Prompt Example:**

```text
Replace the mocked `axios.get` calls with MSW (Mock Service Worker) network interception handlers so the real client serialization, auth headers, and 429 retry logic execute under test.
```

**Tags:** `testing` `http` `integration`

**Related Terms:** [Record-and-Replay (VCR)](./test-doubles-and-isolation.md#record-and-replay-vcr) · [Fault Injection Double](./test-doubles-and-isolation.md#fault-injection-double) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Stale-While-Revalidate (SWR)](../frontend/state-and-data-fetching.md#stale-while-revalidate-swr) · [Offline Mutation Queue](../frontend/state-and-data-fetching.md#offline-mutation-queue)

---

## Record-and-Replay (VCR)

Capturing real third-party HTTP interactions into sanitized cassette files once and replaying them deterministically in CI, combining realistic payloads with offline speed.

**Prompt Example:**

```text
Set up VCR record-and-replay cassettes for the GitHub GraphQL integration tests, scrubbing `Authorization` headers and personal tokens before writing cassettes and disallowing live network calls in CI.
```

**Tags:** `testing` `http` `fixtures`

**Related Terms:** [Network Interception Mocking](./test-doubles-and-isolation.md#network-interception-mocking) · [Mock Drift](./test-doubles-and-isolation.md#mock-drift) · [Hermetic Test](./test-architecture.md#hermetic-test)

---

## Ephemeral Containers (Testcontainers)

Programmatically spinning up real, disposable Docker containers (Postgres, Redis, Kafka) for the duration of a test suite so SQL dialects, migrations, indexes, and locks are verified against production engines.

**Prompt Example:**

```text
Replace SQLite in-memory database tests with a Postgres 16 Testcontainers harness that runs our real Prisma/Drizzle migrations once per suite and tears down automatically after tests finish.
```

**Tags:** `testing` `integration` `database`

**Related Terms:** [Transactional Test Rollback](./test-doubles-and-isolation.md#transactional-test-rollback) · [Test Harness](./test-architecture.md#test-harness) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Ephemeral Preview Environment](../devops/deployment-and-release.md#ephemeral-preview-environment) · [Multi-Stage Docker Build](../devops/containers-and-orchestration.md#multi-stage-docker-build) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration)

---

## Transactional Test Rollback

Wrapping each database test inside a transaction (or savepoint) that unconditionally rolls back on teardown, delivering millisecond-fast fixture cleanup against a real RDBMS.

**Prompt Example:**

```text
Configure the repository integration tests to begin a PostgreSQL transaction before each test, pass the transactional client into the service, and roll it back in `afterEach` for instant isolation.
```

**Tags:** `testing` `database` `isolation`

**Related Terms:** [Ephemeral Containers (Testcontainers)](./test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Transaction Isolation Levels](../backend/database-modeling.md#transaction-isolation-levels)

---

## Over-Mocking (Mock-Induced Fragility)

A testing anti-pattern where internal collaborators and private call sequences are heavily mocked, causing tests to break on harmless refactors while passing even when real integrations fail.

**Prompt Example:**

```text
Eliminate over-mocking in `order-service.test.ts`: remove mocks for internal helpers (`calculateTax`, `formatAddress`) and assert the persisted order state instead of verifying internal helper invocations.
```

**Tags:** `testing` `anti-pattern` `refactoring`

**Related Terms:** [Mock Object](./test-doubles-and-isolation.md#mock-object) · [Sociable Unit Test](./test-architecture.md#sociable-unit-test) · [Mock Drift](./test-doubles-and-isolation.md#mock-drift)

---

## Mock Drift

Silent divergence between handwritten mock responses or fake implementations and the real downstream dependency's evolving schema, status codes, or edge-case semantics—producing false-green test suites.

**Prompt Example:**

```text
Prevent mock drift in our Stripe payment stubs by validating every mock fixture payload against the official Stripe OpenAPI schema during test setup.
```

**Tags:** `testing` `mocking` `reliability`

**Related Terms:** [Over-Mocking (Mock-Induced Fragility)](./test-doubles-and-isolation.md#over-mocking-mock-induced-fragility) · [In-Memory Fake](./test-doubles-and-isolation.md#in-memory-fake) · [Record-and-Replay (VCR)](./test-doubles-and-isolation.md#record-and-replay-vcr)

---

## Shared Mutable State Leakage

Test pollution caused by mutated module-level singletons, environment variables, global caches, or static registries bleeding from one test into subsequent tests and causing order-dependent failures.

**Prompt Example:**

```text
Diagnose and eliminate ambient state leakage in the auth test suite: restore `process.env` snapshots in `afterEach`, clear the in-memory JWKS cache per test, and stop mutating the exported default config object.
```

**Tags:** `testing` `isolation` `flakiness`

**Related Terms:** [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Hermetic Test](./test-architecture.md#hermetic-test)

---

## Sandboxed / Virtual Filesystem Testing

Running file-I/O tests against an ephemeral OS temp directory (`mkdtemp`) or in-memory filesystem abstraction so tests never clobber repo files, collide in parallel, or leave orphaned artifacts.

**Prompt Example:**

```text
Refactor the CLI scaffolder tests to run inside a fresh `fs.mkdtemp` sandbox directory per test case, asserting generated files relative to that sandbox and removing it in `afterEach`.
```

**Tags:** `testing` `filesystem` `isolation`

**Related Terms:** [Hermetic Test](./test-architecture.md#hermetic-test) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation)

---

## Async Polling Assertion (Awaitility)

Replacing arbitrary `sleep()` delays in eventually-consistent or event-driven tests with bounded retry-until-true polling helpers that pass immediately once the condition holds and fail with diagnostics on timeout.

**Prompt Example:**

```text
Replace all `await sleep(2000)` calls in the worker queue tests with a `waitForCondition` async polling assertion (50ms interval, 5s timeout) that prints the latest queue state if it times out.
```

**Tags:** `testing` `async` `flakiness`

**Related Terms:** [Fake Clock / Deterministic Time](./test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Hermetic Test](./test-architecture.md#hermetic-test)

---

## Fault Injection Double

A programmable test double designed to simulate realistic failure modes—connection resets, HTTP 503s, slow-loris timeouts, truncated JSON, and transient errors—to verify retry, fallback, and circuit-breaker paths.

**Prompt Example:**

```text
Add a fault-injection stub for the downstream inventory API that fails the first 2 attempts with HTTP 503 and succeeds on the 3rd, plus a case simulating socket timeout to verify circuit-breaker opening.
```

**Tags:** `testing` `resilience` `error-handling`

**Related Terms:** [Test Stub](./test-doubles-and-isolation.md#test-stub) · [Network Interception Mocking](./test-doubles-and-isolation.md#network-interception-mocking) · [Circuit Breaker](../backend/api-design.md#circuit-breaker) · [Chaos Engineering](../devops/observability-and-sre.md#chaos-engineering) · [Exponential Backoff with Jitter](../backend/concurrency-resilience.md#exponential-backoff-with-jitter) · [Poison Pill Handling](../backend/concurrency-resilience.md#poison-pill-handling)

---

## Self-Initializing Fake

A test double that forwards the first invocation to the real external dependency, persists the returned payload locally, and serves that cached response on subsequent runs for fast, deterministic tests grounded in real data.

**Prompt Example:**

```text
Build a self-initializing fake for `GeoCodingClient` that calls the live API once when a local JSON fixture is missing, stores the normalized response under `tests/fixtures/geocode/`, and replays it offline on all subsequent CI runs.
```

**Tags:** `testing` `test-doubles` `caching`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [In-Memory Fake](./test-doubles-and-isolation.md#in-memory-fake) · [Record-and-Replay (VCR)](./test-doubles-and-isolation.md#record-and-replay-vcr) · [Consumer-Driven Contract Testing (CDCT)](./boundary-and-contract-testing.md#consumer-driven-contract-testing-cdct) · [Anti-Corruption Layer (ACL)](../backend/system-architecture.md#anti-corruption-layer-acl)

---

## Dummy Object

A placeholder argument passed solely to satisfy a method's type signature or non-null constraint without ever being called or inspected, explicitly signaling to readers that the dependency is irrelevant to the test case.

**Prompt Example:**

```text
Replace the mocked `AuditLogger` in `price-calculator.spec.ts` with a strict `DummyAuditLogger` that throws if any method is invoked, making it explicit that price calculation must not interact with logging.
```

**Tags:** `testing` `test-doubles` `readability`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [Test Stub](./test-doubles-and-isolation.md#test-stub) · [Test Spy](./test-doubles-and-isolation.md#test-spy) · [Mock Object](./test-doubles-and-isolation.md#mock-object) · [Service Locator with Null Service](../game-dev/engine-architecture.md#service-locator-with-null-service)

---

## Test-Specific Subclass

Subclassing the System Under Test inside the test suite to override a single non-deterministic or external-facing protected method—or expose internal state—when full dependency injection refactoring is not yet safe in legacy code.

**Prompt Example:**

```text
To add characterization tests around the legacy `ReportGenerator` without changing its public constructor, extract its `fetchExchangeRates()` call to a protected method and override it in a `TestableReportGenerator` test-specific subclass.
```

**Tags:** `testing` `legacy-code` `test-doubles`

**Related Terms:** [Test Seam](./test-doubles-and-isolation.md#test-seam) · [Humble Object Pattern](./test-architecture.md#humble-object-pattern) · [Characterization Test](./test-architecture.md#characterization-test) · [Test Double](./test-doubles-and-isolation.md#test-double) · [Subclass Sandbox Pattern](../game-dev/engine-architecture.md#subclass-sandbox-pattern)

---

## Configurable Test Double

A reusable test double whose canned responses, error modes, or expectations are configured inline during each test's Arrange phase rather than hard-coded in separate classes, preventing double-class proliferation while keeping behavior visible.

**Prompt Example:**

```text
Consolidate `AlwaysAllowAuthStub`, `ExpiredTokenAuthStub`, and `RateLimitedAuthStub` into a single configurable test double `FakeAuthGateway` with `.respondWith({ status })` configured explicitly inside each test.
```

**Tags:** `testing` `test-doubles` `maintainability`

**Related Terms:** [Test Double](./test-doubles-and-isolation.md#test-double) · [Test Stub](./test-doubles-and-isolation.md#test-stub) · [Mock Object](./test-doubles-and-isolation.md#mock-object) · [Fault Injection Double](./test-doubles-and-isolation.md#fault-injection-double)

---

## Table Truncation Teardown

Resetting database state between integration tests by truncating mutated tables (`TRUNCATE ... RESTART IDENTITY CASCADE`) instead of rolling back a wrapping transaction—required when the SUT commits its own transactions or uses separate connections.

**Prompt Example:**

```text
Switch `outbox-worker.integration.spec.ts` from transactional rollback to table truncation teardown using `TRUNCATE TABLE orders, outbox_events RESTART IDENTITY CASCADE` in `beforeEach` because the worker reads committed rows on a separate DB pool.
```

**Tags:** `testing` `database` `isolation`

**Related Terms:** [Transactional Test Rollback](./test-doubles-and-isolation.md#transactional-test-rollback) · [Ephemeral Containers (Testcontainers)](./test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration)

---

## Database Sandbox

Provisioning an isolated database instance or per-worker schema for each developer and parallel CI runner instead of sharing a single central test database, preventing cross-run data collisions and schema migration conflicts.

**Prompt Example:**

```text
Configure the Jest/Vitest global setup to provision a per-worker Postgres database sandbox (`test_db_worker_${VITEST_POOL_ID}`) with migrations applied once per worker so parallel integration suites never collide.
```

**Tags:** `testing` `database` `concurrency`

**Related Terms:** [Ephemeral Containers (Testcontainers)](./test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Table Truncation Teardown](./test-doubles-and-isolation.md#table-truncation-teardown) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Parallel Test Sharding](./reliability-and-test-quality.md#parallel-test-sharding) · [Transaction Isolation Levels](../backend/database-modeling.md#transaction-isolation-levels) · [Dev/Prod Environment Parity](../devops/deployment-and-release.md#devprod-environment-parity)
