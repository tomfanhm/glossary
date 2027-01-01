---
title: "Test Architecture & Strategy"
domain: testing
topic: test-architecture
lang: en
tags:
  - testing
  - test-architecture
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/testing/test-architecture.md) | [日本語](../../ja/testing/test-architecture.md)

# Test Architecture & Strategy

> **Testing** — High-leverage test design patterns, structuring methodologies, and suite-level architectures that guide AI coding agents to write maintainable, behavior-focused test suites.

## Terms on This Page

- [Testing Trophy](#testing-trophy)
- [Arrange-Act-Assert (AAA)](#arrange-act-assert-aaa)
- [Given-When-Then](#given-when-then)
- [Test Data Builder](#test-data-builder)
- [Object Mother](#object-mother)
- [Page Object Model (POM)](#page-object-model-pom)
- [Screenplay Pattern](#screenplay-pattern)
- [Characterization Test](#characterization-test)
- [Approval Testing](#approval-testing)
- [Table-Driven Testing](#table-driven-testing)
- [London School TDD](#london-school-tdd)
- [Chicago School TDD](#chicago-school-tdd)
- [Sociable Unit Test](#sociable-unit-test)
- [Solitary Unit Test](#solitary-unit-test)
- [Test Harness](#test-harness)
- [Hermetic Test](#hermetic-test)
- [Test Fixture Isolation](#test-fixture-isolation)
- [Vertical Slice Testing](#vertical-slice-testing)
- [Outside-In Testing](#outside-in-testing)
- [Humble Object Pattern](#humble-object-pattern)
- [Subcutaneous Test](#subcutaneous-test)
- [Narrow Integration Test](#narrow-integration-test)
- [Broad-Stack Test](#broad-stack-test)
- [Component Test](#component-test)
- [Creation Method (Delegated Setup)](#creation-method-delegated-setup)
- [Minimal Fixture](#minimal-fixture)

---

## Testing Trophy

A test-portfolio strategy that prioritizes integration tests at the widest layer—backed by static analysis, targeted unit tests, and minimal E2E checks—to maximize confidence per maintenance cost.

**Prompt Example:**

```text
Structure the test suite following the Testing Trophy: rely on TypeScript static types for shape checks, write integration tests against the real router and service layer for core flows, and reserve E2E tests for checkout and login.
```

**Tags:** `testing` `strategy` `integration`

**Related Terms:** [Sociable Unit Test](./test-architecture.md#sociable-unit-test) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Hermetic Test](./test-architecture.md#hermetic-test) · [Tiered Eval Graders (Code, Model, Human)](../ai-engineering/evaluation-and-guardrails.md#tiered-eval-graders-code-model-human)

---

## Arrange-Act-Assert (AAA)

A three-phase test layout that strictly separates fixture setup, the single action under test, and outcome verification so failures pinpoint the exact broken behavior.

**Prompt Example:**

```text
Refactor these invoice calculation tests to follow strict Arrange-Act-Assert (AAA) separation with blank lines between phases and only one behavioral Act per test case.
```

**Tags:** `testing` `structure` `readability`

**Related Terms:** [Given-When-Then](./test-architecture.md#given-when-then) · [Test Data Builder](./test-architecture.md#test-data-builder)

---

## Given-When-Then

A behavior-driven specification format expressing preconditions, a domain trigger, and observable business outcomes in ubiquitous language rather than implementation jargon.

**Prompt Example:**

```text
Write acceptance tests for subscription upgrades using Given-When-Then scenario structure, describing business state transitions like prorated credit calculation instead of internal service calls.
```

**Tags:** `testing` `bdd` `specification`

**Related Terms:** [Arrange-Act-Assert (AAA)](./test-architecture.md#arrange-act-assert-aaa) · [Outside-In Testing](./test-architecture.md#outside-in-testing) · [Screenplay Pattern](./test-architecture.md#screenplay-pattern)

---

## Test Data Builder

A fluent builder class that constructs valid domain objects with sensible defaults while letting each test override only the specific fields relevant to its scenario.

**Prompt Example:**

```text
Create a fluent `OrderBuilder` test data builder with valid defaults (active customer, 1 line item, USD currency) and chainable overrides like `.withExpiredCoupon()` and `.withShippingCountry('JP')`.
```

**Tags:** `testing` `fixtures` `maintainability`

**Related Terms:** [Object Mother](./test-architecture.md#object-mother) · [Arrange-Act-Assert (AAA)](./test-architecture.md#arrange-act-assert-aaa) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation)

---

## Object Mother

A factory module providing named, canonical domain fixtures (such as `suspendedEnterpriseUser()` or `delinquentInvoice()`) to keep test intent expressive and eliminate boilerplate.

**Prompt Example:**

```text
Add an `AccountMother` fixture factory exposing named domain archetypes (`trialAccount()`, `pastDueEnterpriseAccount()`, `lockedAccount()`) built on top of our `AccountBuilder`.
```

**Tags:** `testing` `fixtures` `domain`

**Related Terms:** [Test Data Builder](./test-architecture.md#test-data-builder) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation)

---

## Page Object Model (POM)

An E2E abstraction that encapsulates a page or component's locators and user-level interactions behind methods, isolating tests from DOM and selector churn.

**Prompt Example:**

```text
Extract Playwright locators and checkout form actions into a `CheckoutPage` Page Object Model using accessible role locators, keeping assertions in the spec file rather than inside the page object.
```

**Tags:** `testing` `e2e` `ui-automation`

**Related Terms:** [Screenplay Pattern](./test-architecture.md#screenplay-pattern) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Accessible Name Computation](../frontend/accessibility-engineering.md#accessible-name-computation)

---

## Screenplay Pattern

A SOLID, composition-based E2E architecture modeling tests around Actors who possess Abilities, perform reusable Tasks, and verify system state via Questions, avoiding monolithic Page Objects.

**Prompt Example:**

```text
Refactor the multi-role approval E2E suite to the Screenplay Pattern with `Requester` and `Approver` actors, reusable `SubmitExpense` and `ApproveExpense` tasks, and a `PendingBalance` question.
```

**Tags:** `testing` `e2e` `architecture`

**Related Terms:** [Page Object Model (POM)](./test-architecture.md#page-object-model-pom) · [Given-When-Then](./test-architecture.md#given-when-then)

---

## Characterization Test

A safety-net test written against legacy code to record and lock down its actual current behavior—quirks included—before attempting any structural refactoring.

**Prompt Example:**

```text
Before refactoring `LegacyTaxCalculator`, write characterization tests covering all current regional edge cases, rounding quirks, and exempt codes so we detect any unintended behavioral drift.
```

**Tags:** `testing` `legacy-code` `refactoring`

**Related Terms:** [Approval Testing](./test-architecture.md#approval-testing) · [Table-Driven Testing](./test-architecture.md#table-driven-testing)

---

## Approval Testing

A verification technique that serializes complex outputs (reports, SQL queries, rendered HTML, PDFs) and diffs them against a human-approved golden file, replacing dozens of brittle manual assertions.

**Prompt Example:**

```text
Use approval testing for the monthly billing statement generator: normalize timestamps and UUIDs with a scrubber, then compare the rendered text output against version-controlled `.approved.txt` baselines.
```

**Tags:** `testing` `golden-master` `regression`

**Related Terms:** [Characterization Test](./test-architecture.md#characterization-test) · [Test Harness](./test-architecture.md#test-harness) · [Golden Evaluation Dataset](../ai-engineering/evaluation-and-guardrails.md#golden-evaluation-dataset) · [Eval Transcript Review & Grader Calibration](../ai-engineering/evaluation-and-guardrails.md#eval-transcript-review-grader-calibration)

---

## Table-Driven Testing

A parameterized testing pattern that defines a concise array of named input/expected-output rows executed by a single test loop, making edge-case coverage dense, readable, and trivial to extend.

**Prompt Example:**

```text
Convert the repeated cron parser tests into a table-driven test suite with named cases covering wildcards, step intervals, month boundaries, leap years, and malformed expressions.
```

**Tags:** `testing` `parameterized` `coverage`

**Related Terms:** [Arrange-Act-Assert (AAA)](./test-architecture.md#arrange-act-assert-aaa) · [Characterization Test](./test-architecture.md#characterization-test)

---

## London School TDD

An outside-in, mockist TDD style that starts at the entry boundary and uses test doubles for collaborators to discover clean interfaces and message-passing protocols before implementing downstream classes.

**Prompt Example:**

```text
Implement the `RefundOrchestrator` using London School TDD: start from the controller/orchestrator contract, inject mocked `PaymentGateway` and `LedgerPort` interfaces to drive their signatures, then implement each port.
```

**Tags:** `testing` `tdd` `design`

**Related Terms:** [Chicago School TDD](./test-architecture.md#chicago-school-tdd) · [Solitary Unit Test](./test-architecture.md#solitary-unit-test) · [Outside-In Testing](./test-architecture.md#outside-in-testing)

---

## Chicago School TDD

An inside-out, classicist TDD style that tests real collaborating domain objects via observable state changes, reserving test doubles strictly for external I/O boundaries to keep tests refactor-resilient.

**Prompt Example:**

```text
Build the pricing discount engine using Chicago School TDD: test `PricingEngine` together with real `DiscountRule` and `Money` value objects, asserting final calculated totals rather than internal method calls.
```

**Tags:** `testing` `tdd` `design`

**Related Terms:** [London School TDD](./test-architecture.md#london-school-tdd) · [Sociable Unit Test](./test-architecture.md#sociable-unit-test)

---

## Sociable Unit Test

A unit test that exercises a unit alongside its real in-process domain collaborators, mocking only out-of-process dependencies (DB, HTTP, queues) to catch integration bugs without coupling to private internals.

**Prompt Example:**

```text
Write sociable unit tests for `CartService` using the real `TaxCalculator` and `InventoryValidator` domain modules, replacing only the `ProductRepository` port with an in-memory fake.
```

**Tags:** `testing` `unit-testing` `refactoring`

**Related Terms:** [Solitary Unit Test](./test-architecture.md#solitary-unit-test) · [Chicago School TDD](./test-architecture.md#chicago-school-tdd) · [Testing Trophy](./test-architecture.md#testing-trophy) · [DDD Aggregate Root & Invariant Boundary](../backend/system-architecture.md#ddd-aggregate-root-invariant-boundary) · [Modular Monolith](../backend/system-architecture.md#modular-monolith)

---

## Solitary Unit Test

A unit test that isolates a single class or function by replacing every direct collaborator with a test double, ensuring a failure can only originate inside the unit under test.

**Prompt Example:**

```text
Write solitary unit tests for `RetryPolicy` with an injected fake sleeper and stubbed operation so failure-backoff math and jitter bounds are verified in complete isolation.
```

**Tags:** `testing` `unit-testing` `isolation`

**Related Terms:** [Sociable Unit Test](./test-architecture.md#sociable-unit-test) · [London School TDD](./test-architecture.md#london-school-tdd)

---

## Test Harness

A reusable test-execution scaffold that boots the system under test, injects controlled stubs or ephemeral stores, drives inputs, and exposes high-level assertion helpers across a suite.

**Prompt Example:**

```text
Build a reusable `AppTestHarness` that boots the HTTP server on an ephemeral port, binds an isolated test database schema, stubs outbound email delivery, and exposes `actAs(user)` and `dispose()` helpers.
```

**Tags:** `testing` `infrastructure` `automation`

**Related Terms:** [Hermetic Test](./test-architecture.md#hermetic-test) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Long-Running Agent Harness](../ai-engineering/agent-workflows.md#long-running-agent-harness) · [Internal Developer Platform (Platform Engineering Golden Paths)](../devops/deployment-and-release.md#internal-developer-platform-platform-engineering-golden-paths)

---

## Hermetic Test

A completely self-contained test that depends on zero external networks, shared staging environments, wall-clock time, or host machine state, guaranteeing identical results locally and in CI.

**Prompt Example:**

```text
Make the webhook integration suite fully hermetic: eliminate all calls to staging APIs, pin system time, use an in-process HTTP mock server, and verify the suite passes with network egress disabled.
```

**Tags:** `testing` `determinism` `ci`

**Related Terms:** [Test Harness](./test-architecture.md#test-harness) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Testing Trophy](./test-architecture.md#testing-trophy) · [Hermetic Build](../devops/ci-cd-pipelines.md#hermetic-build) · [Ephemeral CI Runner](../devops/ci-cd-pipelines.md#ephemeral-ci-runner)

---

## Test Fixture Isolation

Guaranteeing each test operates on its own clean, independent state—via per-test transactions, unique tenant namespaces, or fresh temp directories—so tests can run in parallel and in any order.

**Prompt Example:**

```text
Enforce strict test fixture isolation across the repository tests by assigning each test a unique PostgreSQL schema or rolled-back transaction instead of truncating shared tables in `afterAll`.
```

**Tags:** `testing` `isolation` `database`

**Related Terms:** [Hermetic Test](./test-architecture.md#hermetic-test) · [Test Harness](./test-architecture.md#test-harness) · [Test Data Builder](./test-architecture.md#test-data-builder)

---

## Vertical Slice Testing

Testing an entire feature slice from HTTP/API entry point through validation, domain logic, and persistence in one fast in-process test, mocking only third-party external services.

**Prompt Example:**

```text
Write vertical slice tests for `POST /v1/orders` that hit the real Fastify route, run schema validation, execute domain rules, persist to a test Postgres container, and mock only the external Stripe HTTP call.
```

**Tags:** `testing` `integration` `architecture`

**Related Terms:** [Testing Trophy](./test-architecture.md#testing-trophy) · [Outside-In Testing](./test-architecture.md#outside-in-testing) · [Test Harness](./test-architecture.md#test-harness)

---

## Outside-In Testing

A double-loop workflow that begins with a failing high-level acceptance test for the user-visible behavior, then drills inward with lower-level tests until the outer acceptance test turns green.

**Prompt Example:**

```text
Develop the password-reset flow using Outside-In Testing: first write a failing API acceptance test for token issuance and redemption, then drive the inner token-hashing and expiry unit tests until the outer test passes.
```

**Tags:** `testing` `tdd` `acceptance`

**Related Terms:** [Given-When-Then](./test-architecture.md#given-when-then) · [London School TDD](./test-architecture.md#london-school-tdd) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing)

---

## Humble Object Pattern

Extracting all branching and domain logic out of hard-to-test boundaries (UI frameworks, async runtimes, or OS hooks) into a pure testable collaborator, leaving a thin logic-free wrapper that needs no unit tests.

**Prompt Example:**

```text
Refactor `CheckoutController` using the Humble Object pattern: move all discount, tax, and inventory branching into a pure `CheckoutDecisionEngine` class with fast unit tests, leaving the Express route handler as a thin delegation shell.
```

**Tags:** `testing` `architecture` `testability`

**Related Terms:** [Test Seam](./test-doubles-and-isolation.md#test-seam) · [Solitary Unit Test](./test-architecture.md#solitary-unit-test) · [Subcutaneous Test](./test-architecture.md#subcutaneous-test) · [Hexagonal Architecture (Ports & Adapters)](../backend/system-architecture.md#hexagonal-architecture-ports-adapters) · [Headless Component Pattern](../frontend/rendering-and-architecture.md#headless-component-pattern)

---

## Subcutaneous Test

A functional test operating just beneath the user interface—invoking presenters, controllers, or application service endpoints directly—to verify end-to-end workflows without browser flakiness or UI rendering overhead.

**Prompt Example:**

```text
Replace the slow Playwright tests for bulk invoice approval with subcutaneous tests that call the `InvoiceApplicationService` directly with an authenticated principal and real test database, reserving the browser suite for a single smoke check.
```

**Tags:** `testing` `architecture` `functional`

**Related Terms:** [Humble Object Pattern](./test-architecture.md#humble-object-pattern) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Broad-Stack Test](./test-architecture.md#broad-stack-test) · [Page Object Model (POM)](./test-architecture.md#page-object-model-pom) · [Hexagonal Architecture (Ports & Adapters)](../backend/system-architecture.md#hexagonal-architecture-ports-adapters) · [Headless Component Pattern](../frontend/rendering-and-architecture.md#headless-component-pattern)

---

## Narrow Integration Test

An integration test scoped to a single external boundary—such as one repository against a local database container or one HTTP client against a local wire stub—verifying queries, serialization, and error mapping without booting the whole system.

**Prompt Example:**

```text
Write narrow integration tests for `StripePaymentAdapter` using a local WireMock server to verify idempotency headers, 429 retry-after parsing, and webhook signature verification without starting the full API server.
```

**Tags:** `testing` `integration` `boundary`

**Related Terms:** [Broad-Stack Test](./test-architecture.md#broad-stack-test) · [Component Test](./test-architecture.md#component-test) · [Ephemeral Containers (Testcontainers)](./test-doubles-and-isolation.md#ephemeral-containers-testcontainers) · [Network Interception Mocking](./test-doubles-and-isolation.md#network-interception-mocking) · [Contract-First API Design](../backend/api-design.md#contract-first-api-design) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates)

---

## Broad-Stack Test

A full-stack test exercising most or all live layers of an application together—UI, API gateway, services, and persistence—to catch cross-layer wiring defects, intentionally kept scarce due to slow feedback and ambiguous failure localization.

**Prompt Example:**

```text
Audit our E2E folder and trim redundant broad-stack tests down to the 5 revenue-critical user journeys, pushing validation and permission edge cases down to narrow integration and component tests.
```

**Tags:** `testing` `e2e` `strategy`

**Related Terms:** [Narrow Integration Test](./test-architecture.md#narrow-integration-test) · [Component Test](./test-architecture.md#component-test) · [Subcutaneous Test](./test-architecture.md#subcutaneous-test) · [Testing Trophy](./test-architecture.md#testing-trophy) · [Ice-Cream Cone Anti-Pattern](./failure-modes-and-anti-patterns.md#ice-cream-cone-anti-pattern) · [Ephemeral Preview Environment](../devops/deployment-and-release.md#ephemeral-preview-environment) · [Synthetic Monitoring](../devops/observability-and-sre.md#synthetic-monitoring)

---

## Component Test

A test that exercises an entire cohesive architectural slice or microservice through its public boundary while substituting external downstream services with test doubles, balancing behavioral fidelity with execution speed.

**Prompt Example:**

```text
Add an in-process component test suite for the `billing-service` microservice that boots its HTTP API and real Postgres schema while replacing the external tax and email services with local stubs.
```

**Tags:** `testing` `architecture` `microservices`

**Related Terms:** [Narrow Integration Test](./test-architecture.md#narrow-integration-test) · [Broad-Stack Test](./test-architecture.md#broad-stack-test) · [Vertical Slice Testing](./test-architecture.md#vertical-slice-testing) · [Test Double](./test-doubles-and-isolation.md#test-double) · [Modular Monolith](../backend/system-architecture.md#modular-monolith) · [Ephemeral Preview Environment](../devops/deployment-and-release.md#ephemeral-preview-environment)

---

## Creation Method (Delegated Setup)

An intent-revealing helper function that constructs valid test fixtures while accepting only the parameters relevant to a test's scenario, insulating the test suite from constructor or schema refactors without hiding causal inputs.

**Prompt Example:**

```text
Replace the repeated 20-line `new Subscription(...)` setup blocks across `billing.spec.ts` with intent-revealing creation methods like `createActiveSubscription({ plan: 'pro', seats: 5 })` so adding a required constructor field only touches one helper.
```

**Tags:** `testing` `fixtures` `maintainability`

**Related Terms:** [Test Data Builder](./test-architecture.md#test-data-builder) · [Object Mother](./test-architecture.md#object-mother) · [Minimal Fixture](./test-architecture.md#minimal-fixture) · [Mystery Guest Anti-Pattern](./failure-modes-and-anti-patterns.md#mystery-guest-anti-pattern)

---

## Minimal Fixture

Constructing only the smallest subset of objects, records, and attributes strictly necessary to exercise and verify a single test case, keeping tests fast, self-explanatory, and immune to unrelated schema drift.

**Prompt Example:**

```text
Trim the test fixture in `shipping-rate.spec.ts` down to a minimal fixture: construct only the destination country and parcel weight needed by the rate calculator instead of seeding full customer, payment, and inventory tables.
```

**Tags:** `testing` `fixtures` `readability`

**Related Terms:** [Creation Method (Delegated Setup)](./test-architecture.md#creation-method-delegated-setup) · [Test Data Builder](./test-architecture.md#test-data-builder) · [Test Fixture Isolation](./test-architecture.md#test-fixture-isolation) · [Mystery Guest Anti-Pattern](./failure-modes-and-anti-patterns.md#mystery-guest-anti-pattern)
