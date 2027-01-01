---
title: "Database Modeling & Transactions"
domain: backend
topic: database-modeling
lang: en
tags:
  - backend
  - database-modeling
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/backend/database-modeling.md) | [日本語](../../ja/backend/database-modeling.md)

# Database Modeling & Transactions

> **Backend** — High-leverage relational and hybrid data modeling, indexing, concurrency control, and zero-downtime migration patterns for production backends.

## Terms on This Page

- [Composite Index (Leftmost Prefix)](#composite-index-leftmost-prefix)
- [Covering Index (Index-Only Scan)](#covering-index-index-only-scan)
- [Partial Index](#partial-index)
- [N+1 Query Problem](#n1-query-problem)
- [Optimistic Locking](#optimistic-locking)
- [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](#pessimistic-locking-for-update-skip-locked)
- [Transaction Isolation Levels](#transaction-isolation-levels)
- [Expand-and-Contract Migration](#expand-and-contract-migration)
- [Soft Delete](#soft-delete)
- [Append-Only Audit Log](#append-only-audit-log)
- [Table Partitioning](#table-partitioning)
- [Materialized View](#materialized-view)
- [Connection Pooling](#connection-pooling)
- [Atomic Upsert (ON CONFLICT / MERGE)](#atomic-upsert-on-conflict-merge)
- [Read Replica Routing & Lag Handling](#read-replica-routing-lag-handling)
- [Hybrid Relational-JSONB Schema](#hybrid-relational-jsonb-schema)
- [Double-Entry Ledger Modeling](#double-entry-ledger-modeling)

---

## Composite Index (Leftmost Prefix)

A multi-column B-tree index whose column order determines which queries can use it efficiently—place equality predicates first, then sort/range columns according to the leftmost prefix rule.

**Prompt Example:**

```text
Add a composite index on `orders(tenant_id, status, created_at DESC)` following the equality-then-range leftmost prefix rule so our dashboard filter and cursor pagination avoid filesorts.
```

**Tags:** `backend` `database` `indexing` `performance`

**Related Terms:** [Covering Index (Index-Only Scan)](./database-modeling.md#covering-index-index-only-scan) · [Partial Index](./database-modeling.md#partial-index) · [Cursor Pagination](./api-design.md#cursor-pagination) · [Row-Level Security (RLS)](../security/authentication-and-access-control.md#row-level-security-rls) · [Blind Indexing for Encrypted Fields](../security/cryptography-and-secrets.md#blind-indexing-for-encrypted-fields) · [Metadata Pre-Filtering](../ai-engineering/rag-and-retrieval.md#metadata-pre-filtering)

---

## Covering Index (Index-Only Scan)

An index that includes all columns referenced by a query (often via `INCLUDE`) so the database satisfies the query directly from index pages without fetching heap table rows.

**Prompt Example:**

```text
Create a covering index `CREATE INDEX idx_invoices_lookup ON invoices (account_id, issued_at DESC) INCLUDE (total_cents, status)` and verify via `EXPLAIN ANALYZE` that it triggers an Index Only Scan.
```

**Tags:** `backend` `database` `indexing` `performance`

**Related Terms:** [Composite Index (Leftmost Prefix)](./database-modeling.md#composite-index-leftmost-prefix) · [Partial Index](./database-modeling.md#partial-index) · [Sparse Fieldsets](./api-design.md#sparse-fieldsets)

---

## Partial Index

A filtered index built only over rows matching a `WHERE` predicate (such as active or unprocessed records), dramatically shrinking index size and write overhead.

**Prompt Example:**

```text
Add a partial unique index `CREATE UNIQUE INDEX uniq_active_user_email ON users (email) WHERE deleted_at IS NULL` so soft-deleted users do not block re-registration while keeping the index compact.
```

**Tags:** `backend` `database` `indexing` `performance`

**Related Terms:** [Composite Index (Leftmost Prefix)](./database-modeling.md#composite-index-leftmost-prefix) · [Covering Index (Index-Only Scan)](./database-modeling.md#covering-index-index-only-scan) · [Soft Delete](./database-modeling.md#soft-delete) · [Metadata Pre-Filtering](../ai-engineering/rag-and-retrieval.md#metadata-pre-filtering)

---

## N+1 Query Problem

A performance anti-pattern where fetching N parent records triggers N additional per-row queries for related child records instead of a single JOIN or batched `WHERE id IN (...)` query.

**Prompt Example:**

```text
Audit `getOrderSummaries()` for N+1 queries and refactor the ORM calls to eager-load `lineItems` and `customer` in at most 2 batched SQL queries, adding a query-count assertion in the integration test.
```

**Tags:** `backend` `database` `orm` `performance`

**Related Terms:** [DataLoader Batching](./api-design.md#dataloader-batching) · [Composite Index (Leftmost Prefix)](./database-modeling.md#composite-index-leftmost-prefix) · [Covering Index (Index-Only Scan)](./database-modeling.md#covering-index-index-only-scan)

---

## Optimistic Locking

Concurrency control without holding database locks during reads by checking a `version` column in the `UPDATE ... WHERE id = $1 AND version = $2` clause and retrying or rejecting on zero affected rows.

**Prompt Example:**

```text
Add an integer `version` column to `inventory_items` and implement optimistic locking on stock updates using `WHERE id = $1 AND version = $2`, returning HTTP 409 Conflict if 0 rows are updated.
```

**Tags:** `backend` `database` `concurrency`

**Related Terms:** [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked) · [ETag & Conditional Requests](./api-design.md#etag-conditional-requests) · [Transaction Isolation Levels](./database-modeling.md#transaction-isolation-levels) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Deterministic Concurrency Testing](../testing/reliability-and-test-quality.md#deterministic-concurrency-testing)

---

## Pessimistic Locking (FOR UPDATE / SKIP LOCKED)

Acquire exclusive row locks at read time via `SELECT ... FOR UPDATE` to serialize conflicting writes, or use `FOR UPDATE SKIP LOCKED` to let concurrent workers claim non-overlapping queue rows safely.

**Prompt Example:**

```text
Implement the job-claimer query using `SELECT id, payload FROM jobs WHERE status = 'pending' ORDER BY run_at LIMIT 10 FOR UPDATE SKIP LOCKED` inside a transaction so parallel workers never claim the same job.
```

**Tags:** `backend` `database` `concurrency`

**Related Terms:** [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Transaction Isolation Levels](./database-modeling.md#transaction-isolation-levels) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling)

---

## Transaction Isolation Levels

Configure SQL isolation guarantees (`READ COMMITTED`, `REPEATABLE READ`, `SERIALIZABLE`) to prevent anomalies like non-repeatable reads or write skew, paired with retry loops for serialization failures (`SQLSTATE 40001`).

**Prompt Example:**

```text
Run the seat-reservation transaction at `SERIALIZABLE` isolation to prevent double-booking write skew, and wrap execution in a bounded retry helper that retries specifically on Postgres `SQLSTATE 40001`.
```

**Tags:** `backend` `database` `transactions` `concurrency`

**Related Terms:** [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling) · [Transactional Test Rollback](../testing/test-doubles-and-isolation.md#transactional-test-rollback)

---

## Expand-and-Contract Migration

A zero-downtime schema migration strategy that splits breaking changes into safe phases—add the new column/table, dual-write and backfill, switch reads, then drop the legacy column in a later deploy.

**Prompt Example:**

```text
Plan an expand-and-contract migration to split `users.full_name` into `first_name` and `last_name` with zero downtime: write Phase 1 additive DDL, dual-write application code, batched backfill script, and Phase 2 cleanup DDL.
```

**Tags:** `backend` `database` `migrations` `reliability`

**Related Terms:** [API Versioning & Sunset Headers](./api-design.md#api-versioning-sunset-headers) · [Atomic Upsert (ON CONFLICT / MERGE)](./database-modeling.md#atomic-upsert-on-conflict-merge) · [Zero-Downtime Deployment](../devops/deployment-and-release.md#zero-downtime-deployment) · [Rolling Update](../devops/deployment-and-release.md#rolling-update) · [Blue-Green Deployment](../devops/deployment-and-release.md#blue-green-deployment) · [Ephemeral Containers (Testcontainers)](../testing/test-doubles-and-isolation.md#ephemeral-containers-testcontainers)

---

## Soft Delete

Mark records as deleted with a nullable `deleted_at` timestamp instead of physically removing rows, preserving referential integrity and recovery while requiring partial unique indexes and default query filters.

**Prompt Example:**

```text
Add soft delete to `projects` using a `deleted_at TIMESTAMPTZ` column, convert unique constraints to partial indexes (`WHERE deleted_at IS NULL`), and enforce default active-row scoping in the repository layer.
```

**Tags:** `backend` `database` `modeling`

**Related Terms:** [Partial Index](./database-modeling.md#partial-index) · [Append-Only Audit Log](./database-modeling.md#append-only-audit-log)

---

## Append-Only Audit Log

An immutable history table that records who changed what, when, and the before/after diff within the same database transaction as the state mutation for traceability and compliance.

**Prompt Example:**

```text
Design an append-only `audit_logs` table storing `(id, tenant_id, actor_id, entity_type, entity_id, action, before_json, after_json, created_at)` and write audit entries atomically inside the same transaction as role mutations.
```

**Tags:** `backend` `database` `compliance` `modeling`

**Related Terms:** [Soft Delete](./database-modeling.md#soft-delete) · [Double-Entry Ledger Modeling](./database-modeling.md#double-entry-ledger-modeling) · [Table Partitioning](./database-modeling.md#table-partitioning) · [Tamper-Evident Audit Logging](../security/hardening-and-supply-chain.md#tamper-evident-audit-logging) · [Scoped Impersonation & Audit Trail](../security/authentication-and-access-control.md#scoped-impersonation-audit-trail)

---

## Table Partitioning

Split massive tables (such as event logs or time-series data) into smaller physical partitions by range, hash, or list so queries prune irrelevant partitions and retention cleanup becomes an instant `DROP TABLE` instead of expensive `DELETE`.

**Prompt Example:**

```text
Convert `telemetry_events` into a monthly range-partitioned PostgreSQL table on `occurred_at`, include `occurred_at` in the primary key, and add a maintenance script that pre-creates next month's partition and drops partitions older than 90 days.
```

**Tags:** `backend` `database` `scalability` `performance`

**Related Terms:** [Append-Only Audit Log](./database-modeling.md#append-only-audit-log) · [Composite Index (Leftmost Prefix)](./database-modeling.md#composite-index-leftmost-prefix) · [Materialized View](./database-modeling.md#materialized-view)

---

## Materialized View

Persist the result of an expensive aggregation or multi-table join physically on disk with its own indexes, refreshed asynchronously via `REFRESH MATERIALIZED VIEW CONCURRENTLY` to keep read latency predictable.

**Prompt Example:**

```text
Create a materialized view `daily_revenue_summary` with a unique index on `(tenant_id, day)` so a scheduled job can run `REFRESH MATERIALIZED VIEW CONCURRENTLY` every 5 minutes without blocking dashboard reads.
```

**Tags:** `backend` `database` `performance` `analytics`

**Related Terms:** [Table Partitioning](./database-modeling.md#table-partitioning) · [Read Replica Routing & Lag Handling](./database-modeling.md#read-replica-routing-lag-handling)

---

## Connection Pooling

Reuse a bounded set of pre-established database connections across application workers (in-process or via a proxy like PgBouncer in transaction mode) to avoid connection exhaustion and TLS/handshake overhead.

**Prompt Example:**

```text
Configure database connection pooling with explicit `max`, `idleTimeoutMillis`, and `connectionTimeoutMillis` limits, and ensure all queries avoid session-level state so the app is compatible with PgBouncer transaction pooling.
```

**Tags:** `backend` `database` `scalability` `reliability`

**Related Terms:** [Row-Level Security (RLS)](../security/authentication-and-access-control.md#row-level-security-rls) · [Read Replica Routing & Lag Handling](./database-modeling.md#read-replica-routing-lag-handling) · [Multi-Tenant Isolation](../security/authentication-and-access-control.md#multi-tenant-isolation) · [USE Method (Utilization, Saturation, Errors)](../devops/observability-and-sre.md#use-method-utilization-saturation-errors) · [Resource Requests and Limits](../devops/containers-and-orchestration.md#resource-requests-and-limits) · [Object Pooling](../game-dev/mechanics.md#object-pooling)

---

## Atomic Upsert (ON CONFLICT / MERGE)

Perform insert-or-update in a single atomic SQL statement (`INSERT ... ON CONFLICT DO UPDATE` or `MERGE`) rather than a check-then-insert pair, eliminating race conditions and duplicate-key errors under concurrency.

**Prompt Example:**

```text
Replace the check-then-insert logic in `syncExternalCustomer()` with an atomic PostgreSQL `INSERT ... ON CONFLICT (external_id) DO UPDATE SET ... WHERE customers.updated_at < EXCLUDED.updated_at`.
```

**Tags:** `backend` `database` `concurrency`

**Related Terms:** [Idempotency](./api-design.md#idempotency) · [Optimistic Locking](./database-modeling.md#optimistic-locking) · [Deterministic Concurrency Testing](../testing/reliability-and-test-quality.md#deterministic-concurrency-testing)

---

## Read Replica Routing & Lag Handling

Offload read-heavy queries to asynchronous database replicas while routing read-your-own-writes flows back to the primary (or tracking LSN watermarks) to avoid stale-read bugs caused by replication lag.

**Prompt Example:**

```text
Add primary/replica routing to the DB client so analytics and list endpoints use read replicas, while any request within 5 seconds of a user's mutation pins reads to the primary to guarantee read-your-own-writes consistency.
```

**Tags:** `backend` `database` `scalability`

**Related Terms:** [Connection Pooling](./database-modeling.md#connection-pooling) · [Materialized View](./database-modeling.md#materialized-view)

---

## Hybrid Relational-JSONB Schema

Store core relational keys, constraints, and frequently queried attributes in typed SQL columns while placing sparse, variable metadata in a validated `JSONB` column indexed with GIN or expression indexes.

**Prompt Example:**

```text
Model `catalog_items` with typed columns for `(id, tenant_id, sku, price_cents)` and a `JSONB` `attributes` column backed by a `jsonb_path_ops` GIN index and a `CHECK` constraint validating required schema keys.
```

**Tags:** `backend` `database` `modeling` `indexing`

**Related Terms:** [Composite Index (Leftmost Prefix)](./database-modeling.md#composite-index-leftmost-prefix) · [Structured Query Filtering & Sorting](./api-design.md#structured-query-filtering-sorting)

---

## Double-Entry Ledger Modeling

Represent financial balances, credits, or inventory as immutable paired debit/credit ledger entries whose sum per transaction must equal zero, instead of mutating a single balance column in place.

**Prompt Example:**

```text
Model wallet transfers using a double-entry ledger (`ledger_transactions` + immutable `ledger_entries` with signed integer minor-unit amounts) enforced by a transaction check that debits and credits sum to zero.
```

**Tags:** `backend` `database` `modeling` `fintech`

**Related Terms:** [Append-Only Audit Log](./database-modeling.md#append-only-audit-log) · [Pessimistic Locking (FOR UPDATE / SKIP LOCKED)](./database-modeling.md#pessimistic-locking-for-update-skip-locked) · [Transaction Isolation Levels](./database-modeling.md#transaction-isolation-levels) · [Idempotency](./api-design.md#idempotency) · [Tamper-Evident Audit Logging](../security/hardening-and-supply-chain.md#tamper-evident-audit-logging)
