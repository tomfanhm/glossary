---
title: "Test Edge Cases, Failure Modes & Anti-Patterns"
domain: testing
topic: failure-modes-and-anti-patterns
lang: en
tags:
  - testing
  - failure-modes-and-anti-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/testing/failure-modes-and-anti-patterns.md) | [日本語](../../ja/testing/failure-modes-and-anti-patterns.md)

# Test Edge Cases, Failure Modes & Anti-Patterns

> **Testing** — Named test smells, async and timing failure modes, and subtle edge-case traps that silently erode suite signal or cause false-green builds.

## Terms on This Page

- [Tautological Test (Mirror Assertion)](#tautological-test-mirror-assertion)
- [Conditional Test Logic](#conditional-test-logic)
- [Mystery Guest Anti-Pattern](#mystery-guest-anti-pattern)
- [Eager Test (Kitchen-Sink Test)](#eager-test-kitchen-sink-test)
- [Assertion-Free Test (Coverage Theater)](#assertion-free-test-coverage-theater)
- [Silent Exception-Test Pass](#silent-exception-test-pass)
- [Implementation-Detail Coupling](#implementation-detail-coupling)
- [Ice-Cream Cone Anti-Pattern](#ice-cream-cone-anti-pattern)
- [Snapshot Rubber-Stamping](#snapshot-rubber-stamping)
- [Test-Only Production Hooks](#test-only-production-hooks)
- [Sleep-Based Synchronization](#sleep-based-synchronization)
- [Unawaited Async & Open-Handle Leak](#unawaited-async-open-handle-leak)
- [Fake-Timer Microtask Deadlock](#fake-timer-microtask-deadlock)
- [Flaky Retry Masking](#flaky-retry-masking)
- [Clock & Calendar Boundary Flakiness](#clock-calendar-boundary-flakiness)
- [Floating-Point Equality Trap](#floating-point-equality-trap)
- [Unicode & Locale Edge-Case Testing](#unicode-locale-edge-case-testing)
- [Test-DB Dialect Parity Gap](#test-db-dialect-parity-gap)
- [Fragile Test](#fragile-test)
- [Sensitive Equality](#sensitive-equality)
- [General Fixture](#general-fixture)
- [Chained Tests (Interacting Tests)](#chained-tests-interacting-tests)
- [Back Door Manipulation](#back-door-manipulation)
- [Test Run War](#test-run-war)

---

## Tautological Test (Mirror Assertion)

A test that re-implements the production formula inside its assertion or merely asserts that a mock returns the value the test just configured, guaranteeing a pass even when requirements are broken.

**Prompt Example:**

```text
Audit `pricing.spec.ts` for tautological tests where the expected value is computed by duplicating `calculateDiscount()` logic; replace them with concrete, hand-verified domain examples and property invariants.
```

**Tags:** `testing` `anti-pattern` `assertion-quality`

**Related Terms:** [Test Oracle Design](./reliability-and-test-quality.md#test-oracle-design) · [Mutation Testing](./boundary-and-contract-testing.md#mutation-testing) · [Assertion-Free Test (Coverage Theater)](./failure-modes-and-anti-patterns.md#assertion-free-test-coverage-theater) · [Over-Mocking (Mock-Induced Fragility)](./test-doubles-and-isolation.md#over-mocking-mock-induced-fragility) · [Prompt Overfitting & Eval Contamination](../ai-engineering/failure-modes-and-anti-patterns.md#prompt-overfitting-eval-contamination)

---

## Conditional Test Logic

Embedding `if`/`else`, `switch`, or guarded loops inside a test body so assertions can be silently skipped depending on runtime state, making the test itself an untested program.

**Prompt Example:**

```text
Eliminate all conditional test logic (`if (items.length > 0)` and `switch` assertions) in `search.spec.ts` by splitting each scenario into explicit, deterministic test cases or a table-driven test.
```

**Tags:** `testing` `anti-pattern` `determinism`

**Related Terms:** [Table-Driven Testing](./test-architecture.md#table-driven-testing) · [Silent Exception-Test Pass](./failure-modes-and-anti-patterns.md#silent-exception-test-pass) · [Arrange-Act-Assert (AAA)](./test-architecture.md#arrange-act-assert-aaa)

---

## Mystery Guest Anti-Pattern

A test whose expected outcome depends on opaque external files, shared seed scripts, or distant setup fixtures not visible in the test body, hiding the cause-and-effect relationship.

**Prompt Example:**

```text
Refactor `invoice-export.spec.ts` to remove the Mystery Guest anti-pattern: replace the shared `fixtures/seed-db.sql` dependency with an inline `InvoiceBuilder` that explicitly declares the tax-exempt customer fields driving the assertion.
```

**Tags:** `testing` `anti-pattern` `readability`

**Related Terms:** [Test Data Builder](./test-architecture.md#test-data-builder) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Hermetic Test](./test-architecture.md#hermetic-test)

---

## Eager Test (Kitchen-Sink Test)

A single test method that exercises multiple unrelated behaviors or lifecycle transitions in sequence, causing an early failure to mask downstream regressions and obscuring which requirement broke.

**Prompt Example:**

```text
Split the 180-line eager test `testUserLifecycle` in `account.spec.ts` into focused tests covering signup, email verification, role upgrade, and suspension independently with isolated fixtures.
```

**Tags:** `testing` `anti-pattern` `maintainability`

**Related Terms:** [Assertion Roulette](./reliability-and-test-quality.md#assertion-roulette) · [Arrange-Act-Assert (AAA)](./test-architecture.md#arrange-act-assert-aaa) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing)

---

## Assertion-Free Test (Coverage Theater)

A test that executes production paths solely to inflate line or branch coverage without verifying outputs, state transitions, or side effects (often asserting only that no exception was thrown).

**Prompt Example:**

```text
Scan `tests/services/` for assertion-free tests or weak `expect(() => fn()).not.toThrow()` checks, and strengthen each one to assert concrete return payloads, persisted state, or emitted domain events.
```

**Tags:** `testing` `anti-pattern` `coverage`

**Related Terms:** [Mutation Testing](./boundary-and-contract-testing.md#mutation-testing) · [Branch & Condition Coverage](./reliability-and-test-quality.md#branch-condition-coverage) · [Tautological Test (Mirror Assertion)](./failure-modes-and-anti-patterns.md#tautological-test-mirror-assertion)

---

## Silent Exception-Test Pass

Writing a `try { await fn(); } catch (err) { expect(err)... }` test without failing when `fn()` unexpectedly succeeds, causing the test to silently pass green if error validation is accidentally removed.

**Prompt Example:**

```text
Replace every `try/catch` error assertion in `auth.spec.ts` with `await expect(login(badCreds)).rejects.toThrow(InvalidCredentialsError)` (or enforce `expect.assertions(1)`) so a missing rejection never passes silently.
```

**Tags:** `testing` `failure-mode` `error-handling`

**Related Terms:** [Conditional Test Logic](./failure-modes-and-anti-patterns.md#conditional-test-logic) · [Assertion-Free Test (Coverage Theater)](./failure-modes-and-anti-patterns.md#assertion-free-test-coverage-theater) · [Unawaited Async & Open-Handle Leak](./failure-modes-and-anti-patterns.md#unawaited-async-open-handle-leak)

---

## Implementation-Detail Coupling

Asserting private helpers, internal state fields, incidental CSS classes, or exact call sequences rather than public observable behavior, causing safe refactors to break dozens of tests.

**Prompt Example:**

```text
Refactor `CheckoutForm.spec.tsx` to remove implementation-detail coupling: stop querying `.btn-primary-v2` or inspecting internal React hook state, and assert accessible roles, labels, and submitted payloads instead.
```

**Tags:** `testing` `anti-pattern` `refactoring`

**Related Terms:** [Over-Mocking (Mock-Induced Fragility)](./test-doubles-and-isolation.md#over-mocking-mock-induced-fragility) · [Sociable Unit Test](./test-architecture.md#sociable-unit-test) · [Page Object Model (POM)](./test-architecture.md#page-object-model-pom) · [Accessible Name Computation](../frontend/accessibility-engineering.md#accessible-name-computation)

---

## Ice-Cream Cone Anti-Pattern

An inverted test portfolio bloated with slow, brittle end-to-end browser tests and manual QA while starving fast unit and integration layers, driving up CI latency and flake rates.

**Prompt Example:**

```text
Audit our Playwright suite for the Ice-Cream Cone anti-pattern: identify validation and pricing rules currently tested only through full browser flows and push them down into fast integration and unit tests.
```

**Tags:** `testing` `anti-pattern` `architecture`

**Related Terms:** [Testing Trophy](./test-architecture.md#testing-trophy) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Parallel Test Sharding](./reliability-and-test-quality.md#parallel-test-sharding) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates)

---

## Snapshot Rubber-Stamping

Maintaining oversized, noisy structural snapshots that fail on every unrelated edit, conditioning developers to blindly run `--update-snapshots` and silently approve real regressions into the baseline.

**Prompt Example:**

```text
Eliminate snapshot rubber-stamping in `Dashboard.spec.tsx`: delete the 900-line full-DOM snapshot and replace it with targeted inline assertions on KPI values, error banners, and empty-state rendering.
```

**Tags:** `testing` `anti-pattern` `snapshot`

**Related Terms:** [Structural Snapshot Testing](./boundary-and-contract-testing.md#structural-snapshot-testing) · [Approval Testing](./test-architecture.md#approval-testing) · [Visual Regression Testing](./boundary-and-contract-testing.md#visual-regression-testing)

---

## Test-Only Production Hooks

Embedding `NODE_ENV === 'test'` conditionals, backdoor reset endpoints, or test-only public setters directly inside production code, causing tests to exercise different logic than production and risking security leaks.

**Prompt Example:**

```text
Remove the `if (process.env.NODE_ENV === 'test')` bypasses and `resetCacheForTests()` methods from `rateLimiter.ts`, and expose clean constructor dependency injection seams instead.
```

**Tags:** `testing` `anti-pattern` `architecture`

**Related Terms:** [Test Seam](./test-doubles-and-isolation.md#test-seam) · [Hermetic Test](./test-architecture.md#hermetic-test) · [In-Memory Fake](./test-doubles-and-isolation.md#in-memory-fake) · [Feature Flags](../devops/deployment-and-release.md#feature-flags)

---

## Sleep-Based Synchronization

Inserting hardcoded `sleep(500)` or `waitForTimeout()` calls to wait for asynchronous work, producing tests that waste CI time on fast runners yet still flake unpredictably under CPU contention.

**Prompt Example:**

```text
Remove all hardcoded `page.waitForTimeout()` and `setTimeout` sleeps in `notifications.e2e.ts` and replace them with event-driven waits or bounded async polling assertions against the visible toast element.
```

**Tags:** `testing` `anti-pattern` `flakiness`

**Related Terms:** [Async Polling Assertion (Awaitility)](./test-doubles-and-isolation.md#async-polling-assertion-awaitility) · [Fake Clock / Deterministic Time](./test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Flaky Test Quarantine](./reliability-and-test-quality.md#flaky-test-quarantine)

---

## Unawaited Async & Open-Handle Leak

Leaving floating promises, uncancelled `setInterval` timers, or unclosed sockets/pools active after a test returns, causing cross-test assertion pollution, swallowed rejections, or hanging CI workers.

**Prompt Example:**

```text
Diagnose why Jest reports open handles in `worker-queue.spec.ts`: ensure every background poll loop, Redis client, and pending promise is explicitly awaited and closed in `afterEach`, and fail the run on unhandled rejections.
```

**Tags:** `testing` `failure-mode` `async`

**Related Terms:** [Shared Mutable State Leakage](./test-doubles-and-isolation.md#shared-mutable-state-leakage) · [Memory & Resource Leak Testing](./reliability-and-test-quality.md#memory-resource-leak-testing) · [Silent Exception-Test Pass](./failure-modes-and-anti-patterns.md#silent-exception-test-pass) · [Subscription & Listener Cleanup](../frontend/performance.md#subscription-listener-cleanup) · [Structured Concurrency](../backend/concurrency-resilience.md#structured-concurrency)

---

## Fake-Timer Microtask Deadlock

A hang or timeout caused by mixing fake clocks with `async/await` code where synchronously advancing timers skips pending Promise microtasks, or where awaiting a retry loop blocks before fake time is ever advanced.

**Prompt Example:**

```text
Fix the fake-timer microtask deadlock in `backoff-client.spec.ts` by replacing synchronous `vi.advanceTimersByTime()` with `await vi.advanceTimersByTimeAsync()` and asserting the rejected promise concurrently with timer advancement.
```

**Tags:** `testing` `failure-mode` `async`

**Related Terms:** [Fake Clock / Deterministic Time](./test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Unawaited Async & Open-Handle Leak](./failure-modes-and-anti-patterns.md#unawaited-async-open-handle-leak) · [Deterministic Concurrency Testing](./reliability-and-test-quality.md#deterministic-concurrency-testing) · [Event Loop Starvation & Blocking Async Threads](../backend/concurrency-resilience.md#event-loop-starvation-blocking-async-threads)

---

## Flaky Retry Masking

Configuring CI runners to silently retry failed tests (`retries: 3`) until they turn green without tracking flake rates or fixing root causes, hiding real production race conditions and pool exhaustion bugs.

**Prompt Example:**

```text
Disable blanket CI test retries on unit and integration suites to stop flaky retry masking; keep at most one retry on E2E jobs with mandatory flake-telemetry reporting and automatic issue creation above a 1% flake rate.
```

**Tags:** `testing` `anti-pattern` `ci`

**Related Terms:** [Flaky Test Quarantine](./reliability-and-test-quality.md#flaky-test-quarantine) · [Data Race Detection](./reliability-and-test-quality.md#data-race-detection) · [Test Order Randomization](./reliability-and-test-quality.md#test-order-randomization) · [Metastable Failure & Retry Amplification](../devops/failure-modes-and-anti-patterns.md#metastable-failure-retry-amplification) · [Alert Fatigue & Flapping Alerts (Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#alert-fatigue-flapping-alerts-anti-pattern)

---

## Clock & Calendar Boundary Flakiness

Tests that pass most days of the year but fail near UTC midnight, month-ends (e.g., Jan 31 + 1 month), leap days (Feb 29), or DST transitions because they read wall-clock time or assume a fixed timezone.

**Prompt Example:**

```text
Add deterministic calendar-boundary tests for `BillingCycle.nextRenewalDate()` pinned via a fake clock to Jan 31, Feb 29 (leap year), DST spring-forward/fall-back timestamps, and 23:59:59 UTC across non-UTC runner timezones.
```

**Tags:** `testing` `edge-case` `time`

**Related Terms:** [Fake Clock / Deterministic Time](./test-doubles-and-isolation.md#fake-clock-deterministic-time) · [Boundary Value Analysis (BVA)](./boundary-and-contract-testing.md#boundary-value-analysis-bva) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Clock Skew & Non-Monotonic Wall-Clock Bugs](../backend/concurrency-resilience.md#clock-skew-non-monotonic-wall-clock-bugs) · [Clock Skew & Silent Certificate Expiry Cliff](../devops/failure-modes-and-anti-patterns.md#clock-skew-silent-certificate-expiry-cliff)

---

## Floating-Point Equality Trap

Asserting IEEE 754 floating-point results with strict `===` equality (or ignoring `NaN`, `-0`, and `Infinity`), causing brittle failures from binary rounding drift or masking precision loss in financial calculations.

**Prompt Example:**

```text
Audit numeric assertions in `analytics.spec.ts` for the floating-point equality trap: use relative/epsilon tolerance (`toBeCloseTo`) for statistical ratios, integer minor-unit or Decimal assertions for currency, and explicit edge cases for `NaN` and `-0`.
```

**Tags:** `testing` `edge-case` `numerics`

**Related Terms:** [Boundary Value Analysis (BVA)](./boundary-and-contract-testing.md#boundary-value-analysis-bva) · [Property-Based Testing (PBT)](./boundary-and-contract-testing.md#property-based-testing-pbt) · [Round-Trip Property](./boundary-and-contract-testing.md#round-trip-property) · [Floating-Point Precision Drift (Origin Jitter)](../game-dev/failure-modes.md#floating-point-precision-drift-origin-jitter) · [Double-Entry Ledger Modeling](../backend/database-modeling.md#double-entry-ledger-modeling) · [Explicit Euler Energy Blowup (Integrator Instability)](../game-dev/failure-modes.md#explicit-euler-energy-blowup-integrator-instability) · [Semi-Implicit (Symplectic) Euler Integration](../game-dev/physics.md#semi-implicit-symplectic-euler-integration)

---

## Unicode & Locale Edge-Case Testing

Explicitly exercising string length, truncation, sorting, and case-folding against astral-plane emoji, ZWJ grapheme clusters, NFC/NFD normalization, RTL bidi text, and locale-specific casing (such as Turkish `İ`/`ı`).

**Prompt Example:**

```text
Add Unicode and locale edge-case tests for `truncateBio()` and `normalizeSlug()` covering ZWJ family emoji, combining diacritics (NFC vs. NFD), CJK characters, RTL Arabic strings, and Turkish dotted `İ` case-folding.
```

**Tags:** `testing` `edge-case` `internationalization`

**Related Terms:** [Boundary Value Analysis (BVA)](./boundary-and-contract-testing.md#boundary-value-analysis-bva) · [Equivalence Partitioning](./boundary-and-contract-testing.md#equivalence-partitioning) · [Property-Based Testing (PBT)](./boundary-and-contract-testing.md#property-based-testing-pbt) · [Unicode Normalization & Homograph Bypass](../security/failure-modes-and-anti-patterns.md#unicode-normalization-homograph-bypass) · [RTL & Bidirectional (BiDi) Layout Breakage](../ui-ux/failure-modes-and-anti-patterns.md#rtl-bidirectional-bidi-layout-breakage) · [Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case)](../frontend/failure-modes-and-anti-patterns.md#physical-css-text-expansion-breakage-i18nrtl-edge-case) · [IME Composition Edge Case (`isComposing`)](../frontend/failure-modes-and-anti-patterns.md#ime-composition-edge-case-iscomposing)

---

## Test-DB Dialect Parity Gap

Running integration tests against a lightweight stand-in database (such as in-memory SQLite or H2) while deploying to Postgres or MySQL, missing production-only failures in locking, JSONB queries, collations, and isolation levels.

**Prompt Example:**

```text
Close the test-DB dialect parity gap in `orders.integration.spec.ts`: replace the in-memory SQLite test database with a Testcontainers Postgres 16 instance so `FOR UPDATE SKIP LOCKED`, partial unique indexes, and JSONB operators are tested faithfully.
```

**Tags:** `testing` `failure-mode` `database`

**Related Terms:** [Ephemeral Containers (Testcontainers)](./test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Transactional Test Rollback](./test-doubles-and-isolation.md#transactional-test-rollback) · [Transaction Isolation Levels](../backend/database-modeling.md#transaction-isolation-levels) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](../backend/database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Hybrid Relational-JSONB Schema](../backend/database-modeling.md#hybrid-relational-jsonb-schema)

---

## Fragile Test

A test that breaks during behavior-preserving refactors or unrelated changes—due to interface, behavior, data, or context sensitivity—turning the test suite from a refactoring safety net into a maintenance tax.

**Prompt Example:**

```text
Diagnose why `checkout.spec.ts` suffers from Fragile Tests across every UI copy tweak: replace CSS-class and exact-text selectors with accessible role queries, and decouple assertions from internal helper call counts.
```

**Tags:** `testing` `anti-pattern` `maintainability`

**Related Terms:** [Implementation-Detail Coupling](./failure-modes-and-anti-patterns.md#implementation-detail-coupling) · [Over-Mocking (Mock-Induced Fragility)](./test-doubles-and-isolation.md#over-mocking-mock-induced-fragility) · [Sensitive Equality](./failure-modes-and-anti-patterns.md#sensitive-equality) · [State vs. Behavior Verification](./reliability-and-test-quality.md#state-vs-behavior-verification) · [Compound Components](../frontend/rendering-and-architecture.md#compound-components) · [Component State Matrix](../ui-ux/information-architecture-and-systems.md#component-state-matrix)

---

## Sensitive Equality

A test smell where assertions compare whole serialized strings (`toString()`, pretty-printed JSON, raw HTML, or exact error prose) instead of structured fields, causing false failures whenever harmless formatting or copy changes occur.

**Prompt Example:**

```text
Eliminate Sensitive Equality in `error-formatter.spec.ts`: stop asserting exact multi-line error prose strings and instead assert the structured `error.code`, `error.field`, and key domain values.
```

**Tags:** `testing` `anti-pattern` `assertions`

**Related Terms:** [Fragile Test](./failure-modes-and-anti-patterns.md#fragile-test) · [Snapshot Rubber-Stamping](./failure-modes-and-anti-patterns.md#snapshot-rubber-stamping) · [Custom Assertion](./reliability-and-test-quality.md#custom-assertion) · [Implementation-Detail Coupling](./failure-modes-and-anti-patterns.md#implementation-detail-coupling)

---

## General Fixture

A test smell where a single bloated `beforeEach` or shared setup constructs a massive graph of objects to satisfy every test in a file, slowing execution, obscuring causal inputs, and breaking unrelated tests when modified.

**Prompt Example:**

```text
Break apart the 140-line General Fixture in `beforeEach` of `orders.spec.ts`: move only the truly common setup into lightweight creation methods and let each test build a minimal fixture declaring its exact preconditions.
```

**Tags:** `testing` `anti-pattern` `fixtures`

**Related Terms:** [Minimal Fixture](./test-architecture.md#minimal-fixture) · [Mystery Guest Anti-Pattern](./failure-modes-and-anti-patterns.md#mystery-guest-anti-pattern) · [Test Data Builder](./test-architecture.md#test-data-builder) · [Creation Method (Delegated Setup)](./test-architecture.md#creation-method-delegated-setup) · [Fragile Test](./failure-modes-and-anti-patterns.md#fragile-test)

---

## Chained Tests (Interacting Tests)

An erratic-test anti-pattern where a test relies on state mutated or created by a preceding test in a fixed execution order, causing cascading failures whenever tests run singly, in parallel, or in randomized order.

**Prompt Example:**

```text
Untangle the chained tests in `project-crud.spec.ts` where `test('update project')` and `test('delete project')` reuse the `createdProjectId` left by `test('create project')`; make each test self-contained with its own seeded record.
```

**Tags:** `testing` `anti-pattern` `determinism`

**Related Terms:** [Test Order Randomization](./reliability-and-test-quality.md#test-order-randomization) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Shared Mutable State Leakage](./test-doubles-and-isolation.md#shared-mutable-state-leakage) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Dev/Prod Environment Parity](../devops/deployment-and-release.md#devprod-environment-parity)

---

## Back Door Manipulation

Bypassing the SUT's public API to insert fixture rows directly into storage or query private tables for verification—useful sparingly to speed up complex setup, but hazardous when overused because it couples tests tightly to internal schemas.

**Prompt Example:**

```text
Audit `subscription.integration.spec.ts` for excessive Back Door Manipulation: keep raw SQL seeding only for legacy migration fixtures, and switch active-workflow setup and assertions back to the public `SubscriptionService` API.
```

**Tags:** `testing` `fixtures` `coupling`

**Related Terms:** [Fragile Test](./failure-modes-and-anti-patterns.md#fragile-test) · [Implementation-Detail Coupling](./failure-modes-and-anti-patterns.md#implementation-detail-coupling) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Database Sandbox](./test-doubles-and-isolation.md#database-sandbox)

---

## Test Run War

A non-deterministic failure mode where concurrent test runs—parallel workers, overlapping CI pipelines, or multiple developers—collide over a shared external resource such as a fixed port, shared database row, or static temp file path.

**Prompt Example:**

```text
Eliminate the Test Run War in `webhook.spec.ts`: replace the hardcoded port `8085`, static `/tmp/export.csv` path, and fixed `admin@example.com` fixture email with ephemeral port `0`, `mkdtemp`, and per-test UUIDs.
```

**Tags:** `testing` `concurrency` `flakiness`

**Related Terms:** [Database Sandbox](./test-doubles-and-isolation.md#database-sandbox) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Parallel Test Sharding](./reliability-and-test-quality.md#parallel-test-sharding) · [Shared Mutable State Leakage](./test-doubles-and-isolation.md#shared-mutable-state-leakage) · [Flaky Test Quarantine](./reliability-and-test-quality.md#flaky-test-quarantine) · [Ephemeral CI Runner](../devops/ci-cd-pipelines.md#ephemeral-ci-runner) · [Pipeline Concurrency Control](../devops/ci-cd-pipelines.md#pipeline-concurrency-control)
