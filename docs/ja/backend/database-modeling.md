---
title: "データベースモデリングとトランザクション"
domain: backend
topic: database-modeling
lang: ja
tags:
  - backend
  - database-modeling
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/backend/database-modeling.md) | [繁體中文](../../zh-Hant/backend/database-modeling.md) | **日本語**

# データベースモデリングとトランザクション

> **バックエンド** — 本番バックエンド向けの高度なデータモデリング、インデックス設計、トランザクション同時実行制御、無停止マイグレーションのパターン。

## このページの用語

- [複合インデックス（左端一致の原則） (Composite Index (Leftmost Prefix))](#複合インデックス左端一致の原則-composite-index-leftmost-prefix)
- [カバリングインデックス（Index-Only Scan） (Covering Index (Index-Only Scan))](#カバリングインデックスindex-only-scan-covering-index-index-only-scan)
- [部分インデックス（Partial Index） (Partial Index)](#部分インデックスpartial-index-partial-index)
- [N+1クエリ問題 (N+1 Query Problem)](#n1クエリ問題-n1-query-problem)
- [楽観的ロック (Optimistic Locking)](#楽観的ロック-optimistic-locking)
- [悲観的ロック（FOR UPDATE / SKIP LOCKED） (Pessimistic Locking (FOR UPDATE / SKIP LOCKED))](#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked)
- [トランザクション分離レベル (Transaction Isolation Levels)](#トランザクション分離レベル-transaction-isolation-levels)
- [拡張・縮小マイグレーション（Expand-and-Contract） (Expand-and-Contract Migration)](#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration)
- [論理削除（ソフトデリート） (Soft Delete)](#論理削除ソフトデリート-soft-delete)
- [追記専用監査ログテーブル (Append-Only Audit Log)](#追記専用監査ログテーブル-append-only-audit-log)
- [テーブルパーティショニング (Table Partitioning)](#テーブルパーティショニング-table-partitioning)
- [マテリアライズドビュー (Materialized View)](#マテリアライズドビュー-materialized-view)
- [コネクションプーリング (Connection Pooling)](#コネクションプーリング-connection-pooling)
- [原子的Upsert（ON CONFLICT / MERGE） (Atomic Upsert (ON CONFLICT / MERGE))](#原子的upserton-conflict-merge-atomic-upsert-on-conflict-merge)
- [リードレプリカルーティングと遅延対策 (Read Replica Routing & Lag Handling)](#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling)
- [リレーショナル×JSONBハイブリッドスキーマ (Hybrid Relational-JSONB Schema)](#リレーショナルjsonbハイブリッドスキーマ-hybrid-relational-jsonb-schema)
- [複式簿記レジャーモデリング (Double-Entry Ledger Modeling)](#複式簿記レジャーモデリング-double-entry-ledger-modeling)
- [ライトスキュー異常（Write Skew） (Write Skew Anomaly)](#ライトスキュー異常write-skew-write-skew-anomaly)
- [MVCC肥大化とVacuum枯渇 (MVCC Bloat & Vacuum Starvation)](#mvcc肥大化とvacuum枯渇-mvcc-bloat-vacuum-starvation)
- [DDLロックキュー増幅 (DDL Lock Queue Amplification)](#ddlロックキュー増幅-ddl-lock-queue-amplification)
- [ホットパーティション（キー偏り）ボトルネック (Hot Partition (Key Skew) Bottleneck)](#ホットパーティションキー偏りボトルネック-hot-partition-key-skew-bottleneck)
- [コネクションプール枯渇とネスト取得デッドロック (Connection Pool Exhaustion & Nested Checkout Deadlock)](#コネクションプール枯渇とネスト取得デッドロック-connection-pool-exhaustion-nested-checkout-deadlock)
- [水平シャーディングパターン (Horizontal Sharding Pattern)](#水平シャーディングパターン-horizontal-sharding-pattern)
- [インデックステーブルパターン (Index Table Pattern)](#インデックステーブルパターン-index-table-pattern)

---

## 複合インデックス（左端一致の原則） (Composite Index (Leftmost Prefix))

複数カラムで構成されるB-treeインデックス。左端一致の原則に従い、等価条件カラムを先頭、範囲・ソート条件カラムを後方に配置することで効率的な探索が可能になる。

**プロンプト例:**

```text
左端一致の原則（等価条件を先、範囲・ソート条件を後）に従い、`orders(tenant_id, status, created_at DESC)` に複合インデックスを追加し、ダッシュボード絞り込みとカーソルページネーションのソートコストを排除してください。
```

**タグ:** `backend` `database` `indexing` `performance`

**関連用語:** [カバリングインデックス（Index-Only Scan）](./database-modeling.md#カバリングインデックスindex-only-scan-covering-index-index-only-scan) · [部分インデックス（Partial Index）](./database-modeling.md#部分インデックスpartial-index-partial-index) · [カーソルページネーション](./api-design.md#カーソルページネーション-cursor-pagination) · [行レベルセキュリティ（RLS）](../security/authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [暗号化フィールドのブラインドインデックス](../security/cryptography-and-secrets.md#暗号化フィールドのブラインドインデックス-blind-indexing-for-encrypted-fields) · [メタデータ事前フィルタリング](../ai-engineering/rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering)

---

## カバリングインデックス（Index-Only Scan） (Covering Index (Index-Only Scan))

クエリが参照する全カラムをインデックス（`INCLUDE` 句など）に含め、テーブル本体（ヒープ）へのアクセスなしにインデックスだけで結果を返す高速化手法。

**プロンプト例:**

```text
`CREATE INDEX idx_invoices_lookup ON invoices (account_id, issued_at DESC) INCLUDE (total_cents, status)` のカバリングインデックスを作成し、`EXPLAIN ANALYZE` でIndex Only Scanになることを確認してください。
```

**タグ:** `backend` `database` `indexing` `performance`

**関連用語:** [複合インデックス（左端一致の原則）](./database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [部分インデックス（Partial Index）](./database-modeling.md#部分インデックスpartial-index-partial-index) · [スパースフィールドセット](./api-design.md#スパースフィールドセット-sparse-fieldsets) · [ホット／コールドデータ分離](../game-dev/engine-architecture.md#ホットコールドデータ分離-hotcold-data-splitting)

---

## 部分インデックス（Partial Index） (Partial Index)

`WHERE` 条件を満たす行（アクティブ行や未処理行など）だけを対象に構築するインデックス。サイズと更新負荷を大幅に削減し、条件付きユニーク制約にも活用できる。

**プロンプト例:**

```text
部分ユニークインデックス `CREATE UNIQUE INDEX uniq_active_user_email ON users (email) WHERE deleted_at IS NULL` を追加し、論理削除済みユーザーが再登録を阻害しないようにしてください。
```

**タグ:** `backend` `database` `indexing` `performance`

**関連用語:** [複合インデックス（左端一致の原則）](./database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [カバリングインデックス（Index-Only Scan）](./database-modeling.md#カバリングインデックスindex-only-scan-covering-index-index-only-scan) · [論理削除（ソフトデリート）](./database-modeling.md#論理削除ソフトデリート-soft-delete) · [メタデータ事前フィルタリング](../ai-engineering/rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering)

---

## N+1クエリ問題 (N+1 Query Problem)

親レコードをN件取得した後、関連する子レコードをループ内で1件ずつN回クエリしてしまう性能アンチパターン。JOINや一括 `IN` 取得で解消する。

**プロンプト例:**

```text
`getOrderSummaries()` のN+1クエリ問題を解消し、`lineItems` と `customer` を最大2回のバッチSQLでEager Loadするようリファクタリングし、統合テストにクエリ回数アサーションを追加してください。
```

**タグ:** `backend` `database` `orm` `performance`

**関連用語:** [DataLoaderバッチング](./api-design.md#dataloaderバッチング-dataloader-batching) · [複合インデックス（左端一致の原則）](./database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [カバリングインデックス（Index-Only Scan）](./database-modeling.md#カバリングインデックスindex-only-scan-covering-index-index-only-scan)

---

## 楽観的ロック (Optimistic Locking)

読み取り時にロックを保持せず、更新時に `UPDATE ... WHERE id = $1 AND version = $2` のようにバージョン列を照合し、更新件数0件なら競合としてリトライまたは拒否する排他制御。

**プロンプト例:**

```text
`inventory_items` に `version` カラムを追加し、`WHERE id = $1 AND version = $2` でバージョンをインクリメントする楽観的ロックを実装してください。更新行数が0件ならHTTP 409 Conflictを返してください。
```

**タグ:** `backend` `database` `concurrency`

**関連用語:** [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [ETagと条件付きリクエスト](./api-design.md#etagと条件付きリクエスト-etag-conditional-requests) · [トランザクション分離レベル](./database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [決定論的並行テスト](../testing/reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing) · [シングルパケット上限超過競合状態](../security/failure-modes-and-anti-patterns.md#シングルパケット上限超過競合状態-single-packet-limit-overrun-race-condition)

---

## 悲観的ロック（FOR UPDATE / SKIP LOCKED） (Pessimistic Locking (FOR UPDATE / SKIP LOCKED))

読み取り時に `SELECT ... FOR UPDATE` で排他行ロックを取得して競合更新を直列化する制御。`SKIP LOCKED` を併用すれば複数ワーカーが重複なくジョブ行を安全に取得できる。

**プロンプト例:**

```text
トランザクション内で `SELECT id, payload FROM jobs WHERE status = 'pending' ORDER BY run_at LIMIT 10 FOR UPDATE SKIP LOCKED` を使い、並列ワーカーが同じジョブを重複取得しないようにしてください。
```

**タグ:** `backend` `database` `concurrency`

**関連用語:** [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [トランザクション分離レベル](./database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [シングルパケット上限超過競合状態](../security/failure-modes-and-anti-patterns.md#シングルパケット上限超過競合状態-single-packet-limit-overrun-race-condition)

---

## トランザクション分離レベル (Transaction Isolation Levels)

`READ COMMITTED`・`REPEATABLE READ`・`SERIALIZABLE` を適切に選択してライトスキューなどの不整合を防ぎ、直列化失敗（`SQLSTATE 40001`）時のリトライループと組み合わせて運用する設計。

**プロンプト例:**

```text
座席予約トランザクションを `SERIALIZABLE` 分離レベルで実行してライトスキューによる二重予約を防ぎ、PostgreSQLの `SQLSTATE 40001` 発生時のみ有限回リトライするヘルパーでラップしてください。
```

**タグ:** `backend` `database` `transactions` `concurrency`

**関連用語:** [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [トランザクションロールバック分離](../testing/test-doubles-and-isolation.md#トランザクションロールバック分離-transactional-test-rollback) · [データベースサンドボックス](../testing/test-doubles-and-isolation.md#データベースサンドボックス-database-sandbox)

---

## 拡張・縮小マイグレーション（Expand-and-Contract） (Expand-and-Contract Migration)

破壊的なスキーマ変更を「新列追加→二重書き込みとバックフィル→読み取り切替→旧列削除」の段階に分け、ローリングデプロイ中も新旧アプリが共存できる無停止マイグレーション手法。

**プロンプト例:**

```text
`users.full_name` を `first_name` と `last_name` に無停止で分割するため、拡張・縮小マイグレーション（Expand-and-Contract）で第1段階の追加DDL、二重書き込み実装、バッチバックフィル、第2段階の削除DDLを作成してください。
```

**タグ:** `backend` `database` `migrations` `reliability`

**関連用語:** [APIバージョニングとSunsetヘッダー](./api-design.md#apiバージョニングとsunsetヘッダー-api-versioning-sunset-headers) · [原子的Upsert（ON CONFLICT / MERGE）](./database-modeling.md#原子的upserton-conflict-merge-atomic-upsert-on-conflict-merge) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [ローリングアップデート](../devops/deployment-and-release.md#ローリングアップデート-rolling-update) · [ブルーグリーンデプロイメント](../devops/deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [一時テストコンテナ（Testcontainers）](../testing/test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [後方非互換ロールバック（スキーマ・バージョン不整合）](../devops/failure-modes-and-anti-patterns.md#後方非互換ロールバックスキーマバージョン不整合-non-backward-compatible-rollback-schema-version-skew) · [ワンオフ管理・マイグレーションプロセス](../devops/deployment-and-release.md#ワンオフ管理マイグレーションプロセス-one-off-admin-migration-processes) · [テーブル切り捨てティアダウン](../testing/test-doubles-and-isolation.md#テーブル切り捨てティアダウン-table-truncation-teardown)

---

## 論理削除（ソフトデリート） (Soft Delete)

物理削除の代わりに `deleted_at` タイムスタンプで削除済みを示す設計。参照整合性や復元性を保てる反面、部分ユニークインデックスと標準の抽出スコープ設計が不可欠になる。

**プロンプト例:**

```text
`projects` テーブルに `deleted_at TIMESTAMPTZ` による論理削除を導入し、ユニーク制約を `WHERE deleted_at IS NULL` の部分インデックスに変更し、リポジトリ層でデフォルト除外フィルタを適用してください。
```

**タグ:** `backend` `database` `modeling`

**関連用語:** [部分インデックス（Partial Index）](./database-modeling.md#部分インデックスpartial-index-partial-index) · [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log)

---

## 追記専用監査ログテーブル (Append-Only Audit Log)

誰がいつ何をどう変更したか（変更前後の差分を含む）を、状態更新と同一トランザクション内で不変テーブルに追記保存し、追跡性とコンプライアンスを担保する設計。

**プロンプト例:**

```text
`(id, tenant_id, actor_id, entity_type, entity_id, action, before_json, after_json, created_at)` を持つ追記専用の `audit_logs` テーブルを設計し、権限変更と同一トランザクション内で原子的に記録してください。
```

**タグ:** `backend` `database` `compliance` `modeling`

**関連用語:** [論理削除（ソフトデリート）](./database-modeling.md#論理削除ソフトデリート-soft-delete) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [テーブルパーティショニング](./database-modeling.md#テーブルパーティショニング-table-partitioning) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging) · [スコープ限定なりすましと監査証跡](../security/authentication-and-access-control.md#スコープ限定なりすましと監査証跡-scoped-impersonation-audit-trail) · [自動バックアップリストア検証（データ整合性訓練）](../devops/observability-and-sre.md#自動バックアップリストア検証データ整合性訓練-automated-backup-restore-verification-data-integrity-drill)

---

## テーブルパーティショニング (Table Partitioning)

大規模テーブルを範囲・ハッシュ・リストで物理分割し、パーティションプルーニングによる検索高速化と、古い期間の `DROP TABLE` による高速なデータ保持期間管理を実現する手法。

**プロンプト例:**

```text
`telemetry_events` を `occurred_at` による月次レンジパーティションテーブルに変更し、主キーに `occurred_at` を含め、翌月分の事前作成と90日超パーティション削除のメンテナンススクリプトを作成してください。
```

**タグ:** `backend` `database` `scalability` `performance`

**関連用語:** [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [複合インデックス（左端一致の原則）](./database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [マテリアライズドビュー](./database-modeling.md#マテリアライズドビュー-materialized-view)

---

## マテリアライズドビュー (Materialized View)

重い集計や複数テーブル結合の結果をインデックス付きで物理保存し、`REFRESH MATERIALIZED VIEW CONCURRENTLY` で非同期更新することで読み取りレイテンシを安定させるDB機能。

**プロンプト例:**

```text
`(tenant_id, day)` にユニークインデックスを持つマテリアライズドビュー `daily_revenue_summary` を作成し、5分ごとに `REFRESH MATERIALIZED VIEW CONCURRENTLY` で読み取りをブロックせず更新するジョブを組んでください。
```

**タグ:** `backend` `database` `performance` `analytics`

**関連用語:** [テーブルパーティショニング](./database-modeling.md#テーブルパーティショニング-table-partitioning) · [リードレプリカルーティングと遅延対策](./database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling)

---

## コネクションプーリング (Connection Pooling)

確立済みのDB接続を上限付きで再利用し（アプリ内プールやPgBouncerのトランザクションモード）、接続数枯渇や接続確立オーバーヘッドを防ぐ基盤パターン。

**プロンプト例:**

```text
DBコネクションプールの `max`・`idleTimeoutMillis`・`connectionTimeoutMillis` を明示設定し、PgBouncerのトランザクションプーリングと互換性を保つようセッション依存状態を排除してください。
```

**タグ:** `backend` `database` `scalability` `reliability`

**関連用語:** [行レベルセキュリティ（RLS）](../security/authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [リードレプリカルーティングと遅延対策](./database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [USEメソッド（Utilization・Saturation・Errors）](../devops/observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [リソースリクエストとリミット](../devops/containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits) · [オブジェクトプール](../game-dev/mechanics.md#オブジェクトプール-object-pooling) · [バッキングサービスのアタッチドリソース化](../devops/deployment-and-release.md#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources) · [決定的バックエンドサブセッティング](../devops/containers-and-orchestration.md#決定的バックエンドサブセッティング-deterministic-backend-subsetting) · [フルメッシュ接続爆発（`M × N` スケーリング障壁）](../devops/failure-modes-and-anti-patterns.md#フルメッシュ接続爆発m-n-スケーリング障壁-full-mesh-connection-explosion-m-n-scaling-wall) · [プールサイズ1テスト（リソースリーク検出）](../testing/reliability-and-test-quality.md#プールサイズ1テストリソースリーク検出-single-slot-resource-pool-testing)

---

## 原子的Upsert（ON CONFLICT / MERGE） (Atomic Upsert (ON CONFLICT / MERGE))

存在確認してから挿入する非安全な処理の代わりに、`INSERT ... ON CONFLICT DO UPDATE` や `MERGE` で1文の原子的操作として実行し、同時実行時の競合エラーを防ぐ手法。

**プロンプト例:**

```text
`syncExternalCustomer()` の事前SELECT＋INSERTを、`INSERT ... ON CONFLICT (external_id) DO UPDATE SET ... WHERE customers.updated_at < EXCLUDED.updated_at` の原子的Upsertに置き換えてください。
```

**タグ:** `backend` `database` `concurrency`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [決定論的並行テスト](../testing/reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing)

---

## リードレプリカルーティングと遅延対策 (Read Replica Routing & Lag Handling)

参照負荷を非同期リードレプリカへ逃がしつつ、直後の自己書き込み読み取り（Read-Your-Own-Writes）はプライマリへ戻すかLSNを追跡してレプリケーション遅延による不整合を防ぐ設計。

**プロンプト例:**

```text
DBクライアントにプライマリ/レプリカルーティングを導入し、一覧・分析クエリはリードレプリカへ振り分けつつ、ユーザーの更新直後5秒間はプライマリ固定にして自己書き込みの一貫性を保証してください。
```

**タグ:** `backend` `database` `scalability`

**関連用語:** [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [マテリアライズドビュー](./database-modeling.md#マテリアライズドビュー-materialized-view)

---

## リレーショナル×JSONBハイブリッドスキーマ (Hybrid Relational-JSONB Schema)

主キー・外部キー・高頻度検索列は型付きSQLカラムに保持しつつ、可変・疎な属性をバリデーション付き `JSONB` とGIN/式インデックスで扱う実践的モデリング。

**プロンプト例:**

```text
`catalog_items` を `(id, tenant_id, sku, price_cents)` の型付きカラムと、`jsonb_path_ops` のGINインデックスおよびCHECK制約を備えた `attributes JSONB` 列のハイブリッド構造で設計してください。
```

**タグ:** `backend` `database` `modeling` `indexing`

**関連用語:** [複合インデックス（左端一致の原則）](./database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [構造化クエリフィルタリング＆ソート](./api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting) · [タイプオブジェクト・パターン（データ駆動アーキタイプ）](../game-dev/engine-architecture.md#タイプオブジェクトパターンデータ駆動アーキタイプ-type-object-pattern-data-driven-archetypes)

---

## 複式簿記レジャーモデリング (Double-Entry Ledger Modeling)

残高カラムを直接書き換えるのではなく、トランザクションごとに借方・貸方の合計が必ずゼロになる不変の仕訳レコードとして金銭・ポイント・在庫の増減を記録する設計。

**プロンプト例:**

```text
ウォレット送金を複式簿記レジャー（`ledger_transactions` と最小通貨単位の整数金額を持つ不変 `ledger_entries`）でモデリングし、1トランザクション内の借方・貸方合計が必ず0になる制約を入れてください。
```

**タグ:** `backend` `database` `modeling` `fintech`

**関連用語:** [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [トランザクション分離レベル](./database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [べき等性](./api-design.md#べき等性-idempotency) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging)

---

## ライトスキュー異常（Write Skew） (Write Skew Anomaly)

スナップショット分離（`REPEATABLE READ`）で発生する見落としやすい同時実行バグ。2つのトランザクションが重複する行を読んで共通の不変条件を検証した後、互いに異なる行を更新するため書き込み競合が検知されず不変条件が破られる。

**プロンプト例:**

```text
当直医師2人が同時にシフトを外れて無人になる `removeOnCallDoctor(shiftId, doctorId)` のライトスキューを修正してください。親の `shifts` 行を `SELECT ... FOR UPDATE` でロックするか、`SERIALIZABLE` 分離＋`40001` リトライを実装してください。
```

**タグ:** `backend` `database` `concurrency` `failure-mode`

**関連用語:** [トランザクション分離レベル](./database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [TOCTOU（検査と使用の時間差）競合状態](../security/failure-modes-and-anti-patterns.md#toctou検査と使用の時間差競合状態-toctou-time-of-check-to-time-of-use-race-condition) · [決定論的並行テスト](../testing/reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing)

---

## MVCC肥大化とVacuum枯渇 (MVCC Bloat & Vacuum Starvation)

長時間実行や `idle in transaction` のセッションがMVCCのスナップショット基準点を固定してしまい、autovacuumが不要タプルを回収できなくなってテーブル・インデックス肥大化やトランザクションID周回リスクを引き起こす障害。

**プロンプト例:**

```text
PostgreSQLワーカーのMVCC肥大化とVacuum枯渇を防いでください。外部HTTP呼び出しをトランザクション外へ移し、`idle_in_transaction_session_timeout = '15s'` を設定し、一括更新を1,000行バッチに分割してください。
```

**タグ:** `backend` `database` `performance` `failure-mode`

**関連用語:** [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [トランザクション分離レベル](./database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [タイムアウトとデッドライン伝播](./concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [コネクションプール枯渇とネスト取得デッドロック](./database-modeling.md#コネクションプール枯渇とネスト取得デッドロック-connection-pool-exhaustion-nested-checkout-deadlock) · [ソーク（耐久）テスト](../testing/reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing)

---

## DDLロックキュー増幅 (DDL Lock Queue Amplification)

1件の遅いクエリの完了を待って `ACCESS EXCLUSIVE` ロック待ちになった `ALTER TABLE` が、後続の通常の読み書きクエリすべてをロックキュー後方に詰まらせ、DDL自体は数ミリ秒でも全サービスを停止させてしまうマイグレーション障害。

**プロンプト例:**

```text
マイグレーションスクリプトにDDLロックキュー増幅対策を入れてください。各 `ALTER TABLE` を `SET lock_timeout = '2s'` 付きのバックオフリトライループで囲み、インデックス作成は必ず `CREATE INDEX CONCURRENTLY` にしてください。
```

**タグ:** `backend` `database` `migrations` `failure-mode`

**関連用語:** [拡張・縮小マイグレーション（Expand-and-Contract）](./database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [タイムアウトとデッドライン伝播](./concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [テストDB方言ギャップ](../testing/failure-modes-and-anti-patterns.md#テストdb方言ギャップ-test-db-dialect-parity-gap)

---

## ホットパーティション（キー偏り）ボトルネック (Hot Partition (Key Skew) Bottleneck)

シャーディングDB・キャッシュ・Kafkaトピックで、巨大テナントや人気アカウント、単調増加タイムスタンプなど特定のパーティションキーに負荷が集中し、クラスタ全体は余力があるのに単一ノードだけ飽和するスケーリング障害。

**プロンプト例:**

```text
`events` のKafkaトピックとDynamoDBテーブルのホットパーティション偏りを解消してください。高トラフィックテナントのキーにソルト（`tenantId#0..15`）を付与して分散書き込み・集約読み取りするか、専用シャードへ分離してください。
```

**タグ:** `backend` `database` `scaling` `failure-mode`

**関連用語:** [テーブルパーティショニング](./database-modeling.md#テーブルパーティショニング-table-partitioning) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern)

---

## コネクションプール枯渇とネスト取得デッドロック (Connection Pool Exhaustion & Nested Checkout Deadlock)

遅い外部I/O中にDB接続を保持し続ける、例外時に返却漏れする、あるいは進行中トランザクション内で同じプールから2本目の接続をネスト取得することでプールが枯渇し、並列数がプール上限に達した瞬間に必ずデッドロックするアンチパターン。

**プロンプト例:**

```text
`OrderService` のコネクションプール枯渇とネスト取得デッドロックを監査してください。ヘルパーRepositoryへ既存の `tx` ハンドルを引き渡し、プール取得タイムアウトを2秒に設定し、`finally` で確実に解放してください。
```

**タグ:** `backend` `database` `concurrency` `anti-pattern`

**関連用語:** [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [デッドロック防止と正規ロック順序](./concurrency-resilience.md#デッドロック防止と正規ロック順序-deadlock-prevention-canonical-lock-ordering) · [MVCC肥大化とVacuum枯渇](./database-modeling.md#mvcc肥大化とvacuum枯渇-mvcc-bloat-vacuum-starvation) · [Conntrack枯渇と `ndots:5` DNS増幅](../devops/failure-modes-and-anti-patterns.md#conntrack枯渇と-ndots5-dns増幅-conntrack-exhaustion-ndots5-dns-amplification) · [決定的バックエンドサブセッティング](../devops/containers-and-orchestration.md#決定的バックエンドサブセッティング-deterministic-backend-subsetting) · [フルメッシュ接続爆発（`M × N` スケーリング障壁）](../devops/failure-modes-and-anti-patterns.md#フルメッシュ接続爆発m-n-スケーリング障壁-full-mesh-connection-explosion-m-n-scaling-wall) · [プールサイズ1テスト（リソースリーク検出）](../testing/reliability-and-test-quality.md#プールサイズ1テストリソースリーク検出-single-slot-resource-pool-testing)

---

## 水平シャーディングパターン (Horizontal Sharding Pattern)

シャードキーとルックアップ・レンジ・ハッシュのいずれかのルーティング戦略を用いてデータを複数の独立したDBインスタンス（シャード）へ水平分割し、単一ノードの書き込み性能と容量限界を超える設計パターン。

**プロンプト例:**

```text
`tenant_events` 向けに `tenant_id` をキーとしたルックアップ型シャードマップの水平シャーディング層を設計し、単一テナントのクエリを担当シャードへ直接ルーティングしつつRepository層でクロスシャードJOINを禁止してください。
```

**タグ:** `backend` `database` `scalability` `distributed-systems`

**関連用語:** [テーブルパーティショニング](./database-modeling.md#テーブルパーティショニング-table-partitioning) · [ホットパーティション（キー偏り）ボトルネック](./database-modeling.md#ホットパーティションキー偏りボトルネック-hot-partition-key-skew-bottleneck) · [リードレプリカルーティングと遅延対策](./database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling) · [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [Kubernetes Operatorパターン（CRD＋コントローラー）](../devops/containers-and-orchestration.md#kubernetes-operatorパターンcrdコントローラー-kubernetes-operator-pattern-crd-controller) · [自動バックアップリストア検証（データ整合性訓練）](../devops/observability-and-sre.md#自動バックアップリストア検証データ整合性訓練-automated-backup-restore-verification-data-integrity-drill)

---

## インデックステーブルパターン (Index Table Pattern)

ネイティブなセカンダリインデックスを持たないKVS・ワイドカラム・シャードDBにおいて、代替検索キーごとの専用ルックアップテーブルを別途維持し、書き込み増幅と引き換えに予測可能なO(1)読み取りを実現する手法。

**プロンプト例:**

```text
DynamoDBの `orders` テーブルにインデックステーブルパターンを実装してください。DynamoDB Streams経由で `orders_by_customer_status` ルックアップテーブルを同期維持し、`(customer_id, status)` 検索でのフルスキャンをなくしてください。
```

**タグ:** `backend` `database` `performance`

**関連用語:** [マテリアライズドビュー](./database-modeling.md#マテリアライズドビュー-materialized-view) · [カバリングインデックス（Index-Only Scan）](./database-modeling.md#カバリングインデックスindex-only-scan-covering-index-index-only-scan) · [CQRS（コマンドクエリ責務分離）](./system-architecture.md#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation) · [水平シャーディングパターン](./database-modeling.md#水平シャーディングパターン-horizontal-sharding-pattern)
