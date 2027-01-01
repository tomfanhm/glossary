---
title: "システムアーキテクチャと分散メッセージング"
domain: backend
topic: system-architecture
lang: ja
tags:
  - backend
  - system-architecture
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/backend/system-architecture.md) | [繁體中文](../../zh-Hant/backend/system-architecture.md) | **日本語**

# システムアーキテクチャと分散メッセージング

> **バックエンド** — 信頼性の高いイベント駆動メッセージング、キャッシング、モジュール境界、段階的移行のための本番アーキテクチャパターン。

## このページの用語

- [トランザクショナルアウトボックスパターン (Transactional Outbox Pattern)](#トランザクショナルアウトボックスパターン-transactional-outbox-pattern)
- [トランザクショナルインボックスパターン (Transactional Inbox Pattern)](#トランザクショナルインボックスパターン-transactional-inbox-pattern)
- [Sagaパターン（オーケストレーション＆コレオグラフィ） (Saga Pattern (Orchestration & Choreography))](#sagaパターンオーケストレーションコレオグラフィ-saga-pattern-orchestration-choreography)
- [CQRS（コマンドクエリ責務分離） (CQRS (Command Query Responsibility Segregation))](#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation)
- [イベントソーシング (Event Sourcing)](#イベントソーシング-event-sourcing)
- [デッドレターキュー（DLQ） (Dead-Letter Queue (DLQ))](#デッドレターキューdlq-dead-letter-queue-dlq)
- [変更データキャプチャ（CDC） (Change Data Capture (CDC))](#変更データキャプチャcdc-change-data-capture-cdc)
- [ヘキサゴナルアーキテクチャ（ポート＆アダプター） (Hexagonal Architecture (Ports & Adapters))](#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters)
- [DDD集約ルートと不変条件境界 (DDD Aggregate Root & Invariant Boundary)](#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary)
- [ストラングラーフィグパターン (Strangler Fig Pattern)](#ストラングラーフィグパターン-strangler-fig-pattern)
- [キャッシュアサイド（遅延読み込み） (Cache-Aside (Lazy Loading))](#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)
- [ライトスルー＆ライトビハインドキャッシュ (Write-Through & Write-Behind Caching)](#ライトスルーライトビハインドキャッシュ-write-through-write-behind-caching)
- [キャッシュスタンピード対策 (Cache Stampede Prevention)](#キャッシュスタンピード対策-cache-stampede-prevention)
- [モジュラーモノリス (Modular Monolith)](#モジュラーモノリス-modular-monolith)
- [イベント駆動ファンアウト（Pub/Sub） (Event-Driven Fan-Out (Pub/Sub))](#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub)
- [競合コンシューマーパターン（Competing Consumers） (Competing Consumers Pattern)](#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern)
- [At-Least-Once配信とべき等コンシューマー (At-Least-Once Delivery & Idempotent Consumer)](#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer)
- [腐敗防止層（Anti-Corruption Layer / ACL） (Anti-Corruption Layer (ACL))](#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl)
- [二重書き込み不整合アンチパターン（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)](#二重書き込み不整合アンチパターンdual-write-problem-dual-write-inconsistency-anti-pattern)
- [分散モノリス・アンチパターン (Distributed Monolith Anti-Pattern)](#分散モノリスアンチパターン-distributed-monolith-anti-pattern)
- [キャッシュ貫通とキャッシュ雪崩 (Cache Penetration & Cache Avalanche)](#キャッシュ貫通とキャッシュ雪崩-cache-penetration-cache-avalanche)
- [順序逆転イベント配信と古い状態の上書き (Out-of-Order Event Delivery & Stale Overwrite)](#順序逆転イベント配信と古い状態の上書き-out-of-order-event-delivery-stale-overwrite)
- [アンバサダーパターン（Ambassador Pattern） (Ambassador Pattern)](#アンバサダーパターンambassador-pattern-ambassador-pattern)
- [クレームチェックパターン（Claim-Check Pattern） (Claim-Check Pattern)](#クレームチェックパターンclaim-check-pattern-claim-check-pattern)
- [補償トランザクションパターン（Compensating Transaction） (Compensating Transaction Pattern)](#補償トランザクションパターンcompensating-transaction-compensating-transaction-pattern)
- [コンピューティングリソース統合パターン (Compute Resource Consolidation Pattern)](#コンピューティングリソース統合パターン-compute-resource-consolidation-pattern)
- [デプロイスタンプパターン（セルベースアーキテクチャ） (Deployment Stamps Pattern)](#デプロイスタンプパターンセルベースアーキテクチャ-deployment-stamps-pattern)
- [外部構成ストアパターン（External Configuration Store） (External Configuration Store Pattern)](#外部構成ストアパターンexternal-configuration-store-external-configuration-store-pattern)
- [ジオードパターン（Geode Pattern） (Geode Pattern)](#ジオードパターンgeode-pattern-geode-pattern)
- [メッセージングブリッジパターン（Messaging Bridge） (Messaging Bridge Pattern)](#メッセージングブリッジパターンmessaging-bridge-messaging-bridge-pattern)
- [パイプ＆フィルターパターン（Pipes and Filters） (Pipes and Filters Pattern)](#パイプフィルターパターンpipes-and-filters-pipes-and-filters-pattern)
- [検疫パターン（Quarantine Pattern） (Quarantine Pattern)](#検疫パターンquarantine-pattern-quarantine-pattern)

---

## トランザクショナルアウトボックスパターン (Transactional Outbox Pattern)

業務データの更新と送信予定イベントの `outbox_events` テーブルへの記録を同一DBトランザクションで行い、別ワーカーが非同期にブローカーへ配信することで二重書き込み不整合を防ぐパターン。

**プロンプト例:**

```text
注文作成にトランザクショナルアウトボックスパターンを実装してください。同一SQLトランザクションで注文と `outbox_events` を挿入し、`FOR UPDATE SKIP LOCKED` を使うリレーワーカーでKafkaへ配信してください。
```

**タグ:** `backend` `architecture` `event-driven` `reliability`

**関連用語:** [トランザクショナルインボックスパターン](./system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [変更データキャプチャ（CDC）](./system-architecture.md#変更データキャプチャcdc-change-data-capture-cdc) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked)

---

## トランザクショナルインボックスパターン (Transactional Inbox Pattern)

受信メッセージIDをユニーク制約付きの `processed_messages` テーブルへ業務更新と同一トランザクションで記録し、At-Least-Once配信環境でも副作用の重複実行を防ぐパターン。

**プロンプト例:**

```text
請求イベントコンシューマーにトランザクショナルインボックスを実装し、請求書更新と同一トランザクション内で `(message_id, consumer_name)` を `ON CONFLICT DO NOTHING` で記録して重複を安全にスキップしてください。
```

**タグ:** `backend` `architecture` `event-driven` `reliability`

**関連用語:** [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [べき等性](./api-design.md#べき等性-idempotency) · [原子的Upsert（ON CONFLICT / MERGE）](./database-modeling.md#原子的upserton-conflict-merge-atomic-upsert-on-conflict-merge) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing)

---

## Sagaパターン（オーケストレーション＆コレオグラフィ） (Saga Pattern (Orchestration & Choreography))

複数サービスにまたがる業務フローをローカル・トランザクションの連鎖として実行し、途中失敗時は明示的な補償トランザクションで整合性を回復する分散トランザクション手法。

**プロンプト例:**

```text
永続化された状態遷移（`RESERVE_INVENTORY` -> `CAPTURE_PAYMENT` -> `CREATE_SHIPMENT`）を持つオーケストレーション型チェックアウトSagaを実装し、失敗時にべき等な補償処理（`RELEASE_INVENTORY`・`REFUND_PAYMENT`）を実行してください。
```

**タグ:** `backend` `architecture` `distributed-systems`

**関連用語:** [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [べき等性](./api-design.md#べき等性-idempotency) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [永続エージェント実行（Durable Execution）](../ai-engineering/agent-workflows.md#永続エージェント実行durable-execution-durable-agent-execution)

---

## CQRS（コマンドクエリ責務分離） (CQRS (Command Query Responsibility Segregation))

ビジネス不変条件を担保する書き込みモデル（Command）と検索・表示向けに非正規化した読み取りモデル（Query）を分離し、双方のスキーマ設計とスケール戦略を独立させるアーキテクチャ。

**プロンプト例:**

```text
注文サービスをCQRSでリファクタリングしてください。`PlaceOrder`・`CancelOrder` のコマンド側は正規化テーブルへ書き込み、ドメインイベントからダッシュボード専用の非正規化読み取りモデル `order_search_views` を投影してください。
```

**タグ:** `backend` `architecture` `scalability`

**関連用語:** [イベントソーシング](./system-architecture.md#イベントソーシング-event-sourcing) · [マテリアライズドビュー](./database-modeling.md#マテリアライズドビュー-materialized-view) · [リードレプリカルーティングと遅延対策](./database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling) · [ダブルバッファ・シミュレーション状態](../game-dev/engine-architecture.md#ダブルバッファシミュレーション状態-double-buffered-simulation-state)

---

## イベントソーシング (Event Sourcing)

すべての状態遷移を追記専用の不変ドメインイベント列として保存し、イベント再生（および定期スナップショット）で現在状態を復元するとともに、ストリームバージョンで楽観的同時実行制御を行う設計。

**プロンプト例:**

```text
`(stream_id, version)` にユニーク制約を持つ `event_store` テーブルでイベントソーシング型の `Subscription` 集約を実装し、楽観的排他制御と100イベントごとのスナップショット機能を追加してください。
```

**タグ:** `backend` `architecture` `event-driven`

**関連用語:** [CQRS（コマンドクエリ責務分離）](./system-architecture.md#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation) · [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [入力・リプレイ向けコマンドパターン](../game-dev/mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [ハイブリッド状態同期（入力駆動＋権威補正）](../game-dev/networking.md#ハイブリッド状態同期入力駆動権威補正-hybrid-state-synchronization-input-authoritative-correction)

---

## デッドレターキュー（DLQ） (Dead-Letter Queue (DLQ))

リトライ上限を超えた処理失敗メッセージをエラーメタデータ付きで隔離する専用キュー。異常メッセージによる詰まりを防ぎ、原因調査と安全な再処理（リプレイ）を可能にする。

**プロンプト例:**

```text
`order-events` コンシューマーで5回失敗したメッセージを `x-error-reason`・`x-original-topic`・`x-attempt-count` ヘッダー付きで `order-events.dlq` へルーティングし、調査後に再投入できるリプレイCLIも実装してください。
```

**タグ:** `backend` `architecture` `messaging` `resilience`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [Sagaパターン（オーケストレーション＆コレオグラフィ）](./system-architecture.md#sagaパターンオーケストレーションコレオグラフィ-saga-pattern-orchestration-choreography)

---

## 変更データキャプチャ（CDC） (Change Data Capture (CDC))

DBの先行書き込みログ（WAL/binlog）からコミット済みの行変更をDebezium等でリアルタイム抽出し、ポーリングなしで検索インデックス・キャッシュ・分析基盤へ同期するアーキテクチャ。

**プロンプト例:**

```text
PostgreSQLのロジカルレプリケーション（`pgoutput`）とDebeziumで `outbox_events` テーブルを監視し、Outbox Event Router SMTで変換してKafkaへ配信するCDCパイプライン構成を作成してください。
```

**タグ:** `backend` `architecture` `database` `event-driven`

**関連用語:** [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [CQRS（コマンドクエリ責務分離）](./system-architecture.md#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation) · [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub)

---

## ヘキサゴナルアーキテクチャ（ポート＆アダプター） (Hexagonal Architecture (Ports & Adapters))

コア業務ロジックをフレームワーク・DB・外部APIから隔離し、ドメイン層に技術非依存のポート（インターフェース）を定義して境界層で差し替え可能なアダプターを実装する設計。

**プロンプト例:**

```text
請求モジュールをヘキサゴナルアーキテクチャで構成してください。`domain/` に純粋な業務ロジックと `PaymentGatewayPort`・`InvoiceRepositoryPort` を置き、HTTPハンドラ・Postgresリポジトリ・Stripeクライアントを `adapters/` に分離してください。
```

**タグ:** `backend` `architecture` `maintainability`

**関連用語:** [モジュラーモノリス](./system-architecture.md#モジュラーモノリス-modular-monolith) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [腐敗防止層（Anti-Corruption Layer / ACL）](./system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl) · [テストシーム（継ぎ目）](../testing/test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam) · [皮下テスト（サブキューテニアステスト）](../testing/test-architecture.md#皮下テストサブキューテニアステスト-subcutaneous-test) · [ハンブルオブジェクトパターン](../testing/test-architecture.md#ハンブルオブジェクトパターン-humble-object-pattern) · [サービスロケータとNullサービス](../game-dev/engine-architecture.md#サービスロケータとnullサービス-service-locator-with-null-service)

---

## DDD集約ルートと不変条件境界 (DDD Aggregate Root & Invariant Boundary)

密接に関連するエンティティ群を1つの集約ルート配下にカプセル化し、単一トランザクション境界内でビジネス不変条件を一貫保証しつつ、他集約とはIDのみで参照する設計原則。

**プロンプト例:**

```text
`Order` をDDDの集約ルートとして設計し、`OrderLine` の変更を集約ルート経由に限定して不変条件（明細非空・出荷後変更不可・正の合計金額）を保証し、他集約は `CustomerId`・`ProductId` のID参照のみにしてください。
```

**タグ:** `backend` `architecture` `domain-modeling`

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [イベントソーシング](./system-architecture.md#イベントソーシング-event-sourcing) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [協調的単体テスト（Sociable Unit Test）](../testing/test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test)

---

## ストラングラーフィグパターン (Strangler Fig Pattern)

レガシーシステムの前面にルーティング層を置き、機能やエンドポイントを少しずつ新サービスへ移行（シャドートラフィック検証を併用）して安全に旧システムを置き換える段階的刷新手法。

**プロンプト例:**

```text
レガシーモノリスの前面にストラングラーフィグ型のプロキシルーターを設置し、`/v2/pricing/*` を割合ベースの機能フラグで新サービスへ段階切替しつつ、参照系リクエストのシャドー比較ログを出力してください。
```

**タグ:** `backend` `architecture` `migration`

**関連用語:** [腐敗防止層（Anti-Corruption Layer / ACL）](./system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl) · [モジュラーモノリス](./system-architecture.md#モジュラーモノリス-modular-monolith) · [拡張・縮小マイグレーション（Expand-and-Contract）](./database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [トラフィックシャドーイング](../devops/deployment-and-release.md#トラフィックシャドーイング-traffic-shadowing) · [カナリアリリース](../devops/deployment-and-release.md#カナリアリリース-canary-release)

---

## キャッシュアサイド（遅延読み込み） (Cache-Aside (Lazy Loading))

アプリが先にキャッシュを参照し、ミス時のみDBから取得してTTL付きで書き戻し、DB更新時には対象キーを明示的に無効化する最も汎用的なキャッシングパターン。

**プロンプト例:**

```text
`getProductById(id)` にRedisを使ったキャッシュアサイドを実装してください。5分TTL＋10%ジッターを設定し、`updateProduct` 時にキーを明示削除し、Redis障害時はPostgresへフォールバックしてください。
```

**タグ:** `backend` `architecture` `caching` `performance`

**関連用語:** [ライトスルー＆ライトビハインドキャッシュ](./system-architecture.md#ライトスルーライトビハインドキャッシュ-write-through-write-behind-caching) · [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [Stale-While-Revalidate（SWR）](../frontend/state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [セマンティックキャッシュ](../ai-engineering/llm-integration.md#セマンティックキャッシュ-semantic-caching) · [Webキャッシュポイズニングとキャッシュデセプション](../security/failure-modes-and-anti-patterns.md#webキャッシュポイズニングとキャッシュデセプション-web-cache-poisoning-cache-deception) · [ステートレス・シェアナッシングプロセス設計](../devops/containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [スティッキーセッション・ローカルディスク状態結合（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#スティッキーセッションローカルディスク状態結合アンチパターン-sticky-session-local-disk-state-coupling-anti-pattern) · [ジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval）](../ai-engineering/rag-and-retrieval.md#ジャストインタイムコンテキスト取得just-in-time-context-retrieval-just-in-time-context-retrieval) · [インクリメンタル静的再生成（ISR）](../frontend/rendering-and-architecture.md#インクリメンタル静的再生成isr-incremental-static-regeneration-isr)

---

## ライトスルー＆ライトビハインドキャッシュ (Write-Through & Write-Behind Caching)

キャッシュとDBを同期更新して即時一貫性を保つライトスルーと、高頻度更新をキャッシュへ先行反映して非同期にバッチ永続化するライトビハインドの2つの書き込み戦略。

**プロンプト例:**

```text
高頻度の `view_count` 更新にライトビハインドを実装し、Redisカウンターへ先行加算して10秒ごとに安全なキースワップでPostgreSQLへバッチ `ON CONFLICT DO UPDATE` 反映してください。
```

**タグ:** `backend` `architecture` `caching` `performance`

**関連用語:** [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [原子的Upsert（ON CONFLICT / MERGE）](./database-modeling.md#原子的upserton-conflict-merge-atomic-upsert-on-conflict-merge)

---

## キャッシュスタンピード対策 (Cache Stampede Prevention)

ホットキーの期限切れ瞬間に大量リクエストがDBへ殺到する現象を防ぐ手法。TTLジッター、Singleflight結合、確率的早期再計算（XFetch）、stale-while-revalidate等を組み合わせる。

**プロンプト例:**

```text
Redisキャッシュラッパーにキャッシュスタンピード対策を組み込んでください。±15%のTTLジッター、プロセス内Singleflight重複排除、ホットキー向けのstale-while-revalidate非同期更新を実装してください。
```

**タグ:** `backend` `architecture` `caching` `resilience`

**関連用語:** [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [レート制限](./api-design.md#レート制限-rate-limiting) · [オートスケーラーのサンダリングハードとコールドスタート振動](../devops/failure-modes-and-anti-patterns.md#オートスケーラーのサンダリングハードとコールドスタート振動-autoscaler-thundering-herd-cold-start-oscillation)

---

## モジュラーモノリス (Modular Monolith)

単一デプロイ単位の中に厳格に分離された業務モジュールを配置し、公開ファサード経由の通信とリンターによるインポート境界強制を行うことで、分散システムの複雑さを避けつつ疎結合を実現する構造。

**プロンプト例:**

```text
`src/modules/{billing,inventory,orders}` をモジュラーモノリスとして設計し、モジュール間参照は各 `index.ts` の公開APIのみ許可し、内部ファイルへの直接インポートを禁止するdependency-cruiser/ESLintルールを追加してください。
```

**タグ:** `backend` `architecture` `maintainability`

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [ストラングラーフィグパターン](./system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [協調的単体テスト（Sociable Unit Test）](../testing/test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [コンポーネントテスト](../testing/test-architecture.md#コンポーネントテスト-component-test)

---

## イベント駆動ファンアウト（Pub/Sub） (Event-Driven Fan-Out (Pub/Sub))

1つのドメインイベントをトピックへ発行し、メール送信・分析・検索同期・Webhookなど複数の独立した購読者へ並列配信することで、生産者と下流処理を疎結合にするパターン。

**プロンプト例:**

```text
`OrderPaid` の副作用をPub/Subファンアウトで疎結合化してください。決済サービスはバージョン付き `order.paid.v1` を1回発行し、領収書メール・ポイント付与・出荷連携それぞれに独立キューをバインドしてください。
```

**タグ:** `backend` `architecture` `event-driven` `messaging`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [Webhook](./api-design.md#webhook) · [無制限エージェントファンアウト（コスト爆発）](../ai-engineering/failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion)

---

## 競合コンシューマーパターン（Competing Consumers） (Competing Consumers Pattern)

複数のステートレスワーカーが同一キューまたはコンシューマーグループから並列にメッセージを取得・処理することでスループットを水平拡張するメッセージングパターン。

**プロンプト例:**

```text
PDF生成ワーカーを競合コンシューマーパターン対応にリファクタリングし、プリフェッチ数設定、長時間ジョブの可視性タイムアウト延長、`account_id` 単位の順序保証を実装してください。
```

**タグ:** `backend` `architecture` `messaging` `scalability`

**関連用語:** [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [Horizontal Pod Autoscaler（HPA）](../devops/containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [バッチ推論API](../ai-engineering/llm-integration.md#バッチ推論api-batch-inference-api)

---

## At-Least-Once配信とべき等コンシューマー (At-Least-Once Delivery & Idempotent Consumer)

ネットワーク障害や再起動でメッセージが必ず再送される前提で設計し、永続化コミット後にのみACKを返し、全ハンドラを重複実行しても安全なべき等処理にする原則。

**プロンプト例:**

```text
SQS/KafkaコンシューマーのAt-Least-Once安全性を監査し、DBコミット後のみACKする構成とべき等な状態遷移を実装し、同一メッセージを2回処理するテストを追加してください。
```

**タグ:** `backend` `architecture` `messaging` `reliability`

**関連用語:** [トランザクショナルインボックスパターン](./system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [べき等性](./api-design.md#べき等性-idempotency) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing) · [ACKビットフィールドとシーケンス番号ラップアラウンド](../game-dev/networking.md#ackビットフィールドとシーケンス番号ラップアラウンド-ack-bitfield-sequence-wraparound)

---

## 腐敗防止層（Anti-Corruption Layer / ACL） (Anti-Corruption Layer (ACL))

外部APIやレガシーDBの歪んだデータ構造・コード体系を自社のクリーンなドメインモデルへ翻訳・隔離し、外部仕様の癖がコードベース全体へ波及するのを防ぐ境界層。

**プロンプト例:**

```text
`integrations/erp/acl.ts` に腐敗防止層（ACL）を実装し、レガシーERPのXMLステータスコードとフラットなペイロードを検証・変換して型安全な `FulfillmentStatus` ドメインモデルへマッピングしてください。
```

**タグ:** `backend` `architecture` `domain-modeling`

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [ストラングラーフィグパターン](./system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [自己初期化フェイク](../testing/test-doubles-and-isolation.md#自己初期化フェイク-self-initializing-fake)

---

## 二重書き込み不整合アンチパターン（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)

PostgreSQLとKafka、DBとElasticsearchなど2つの独立した状態ストアへアプリコードから順番に書き込む設計。1つ目と2つ目の間でクラッシュや通信断が起きると、両ストアの整合性が永続的に壊れる。

**プロンプト例:**

```text
`CheckoutService` の二重書き込み不整合（Dual-Write）を監査し、`db.commit()` 直後の直接 `kafka.publish()` 呼び出しを削除してトランザクショナルアウトボックスまたはDebezium CDCへ置き換えてください。
```

**タグ:** `backend` `architecture` `distributed-systems` `anti-pattern`

**関連用語:** [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [変更データキャプチャ（CDC）](./system-architecture.md#変更データキャプチャcdc-change-data-capture-cdc) · [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [Sagaパターン（オーケストレーション＆コレオグラフィ）](./system-architecture.md#sagaパターンオーケストレーションコレオグラフィ-saga-pattern-orchestration-choreography)

---

## 分散モノリス・アンチパターン (Distributed Monolith Anti-Pattern)

ネットワーク越しにマイクロサービスへ分割したにもかかわらず、同期RPCの連鎖・共有DBテーブル・一斉リリースで密結合したままの状態。独立デプロイの利点を得られず分散システムの遅延と障害コストだけを背負う。

**プロンプト例:**

```text
`orders`・`pricing`・`inventory` 間の分散モノリス結合を解消してください。共有テーブルへのクロスサービスSQL結合を廃止し、同期RPCチェーンをドメインイベント化するか、密結合モジュールをモジュラーモノリスへ統合してください。
```

**タグ:** `backend` `architecture` `microservices` `anti-pattern`

**関連用語:** [モジュラーモノリス](./system-architecture.md#モジュラーモノリス-modular-monolith) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [腐敗防止層（Anti-Corruption Layer / ACL）](./system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl) · [ストラングラーフィグパターン](./system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern)

---

## キャッシュ貫通とキャッシュ雪崩 (Cache Penetration & Cache Avalanche)

単一キーのスタンピードとは異なる2つのキャッシュ障害。キャッシュ貫通は存在しないキーへの連続照会が毎回DBへ直撃する現象（ネガティブキャッシュやブルームフィルタで対策）、キャッシュ雪崩は大量キーが同一TTLで一斉失効しDBを飽和させる現象（TTLジッターで対策）。

**プロンプト例:**

```text
商品のRedisキャッシュにキャッシュ貫通とキャッシュ雪崩対策を入れてください。存在しないSKUには短期のネガティブキャッシュ（`NOT_FOUND`・TTL 60秒）を保存し、全エントリのTTLに±15%のランダムジッターを加えてください。
```

**タグ:** `backend` `caching` `resilience` `failure-mode`

**関連用語:** [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [ジッター付き指数バックオフ](./concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [レート制限](./api-design.md#レート制限-rate-limiting) · [オートスケーラーのサンダリングハードとコールドスタート振動](../devops/failure-modes-and-anti-patterns.md#オートスケーラーのサンダリングハードとコールドスタート振動-autoscaler-thundering-herd-cold-start-oscillation) · [セマンティックキャッシュ誤ヒット（False Hit）](../ai-engineering/failure-modes-and-anti-patterns.md#セマンティックキャッシュ誤ヒットfalse-hit-semantic-cache-false-hit)

---

## 順序逆転イベント配信と古い状態の上書き (Out-of-Order Event Delivery & Stale Overwrite)

リトライ・通信遅延・並列コンシューマーにより古い状態変更イベントが新しいイベントより後に到着する境界ケース。単調増加バージョン比較（`WHERE version < :event_version`）を入れずに単純適用すると最新状態が古いデータで上書きされる。

**プロンプト例:**

```text
注文プロジェクションのコンシューマーを順序逆転イベントによる古い状態の上書きから保護してください。全イベントに単調増加の `aggregate_version` を付与し、`WHERE last_applied_version < $event_version` 条件付きでSQL更新してください。
```

**タグ:** `backend` `event-driven` `distributed-systems` `edge-case`

**関連用語:** [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [トランザクショナルインボックスパターン](./system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub) · [シミュレーション同期ズレ（非決定性ドリフト）](../game-dev/failure-modes.md#シミュレーション同期ズレ非決定性ドリフト-simulation-desync-non-determinism-drift) · [固定長パケット・シーケンスバッファ](../game-dev/networking.md#固定長パケットシーケンスバッファ-fixed-size-packet-sequence-buffer)

---

## アンバサダーパターン（Ambassador Pattern） (Ambassador Pattern)

リトライ・サーキットブレーカー・mTLS・サービスディスカバリ・テレメトリといったアウトバウンド通信の関心事を同一ホスト上の別プロセスプロキシへ委譲し、レガシーや多言語サービスに一貫した耐障害性を付与するパターン。

**プロンプト例:**

```text
レガシーなPHP課金ワーカーの横にEnvoyアンバサダープロキシを配置し、PHPコードを変更せずに決済API向け通信へmTLS・503時の指数バックオフリトライ・OpenTelemetryトレースを自動適用してください。
```

**タグ:** `backend` `architecture` `resilience` `distributed-systems`

**関連用語:** [サイドカーパターン](../devops/containers-and-orchestration.md#サイドカーパターン-sidecar-pattern) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [ジッター付き指数バックオフ](./concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [ゲートウェイオフロードパターン（Gateway Offloading）](./api-design.md#ゲートウェイオフロードパターンgateway-offloading-gateway-offloading-pattern) · [腐敗防止層（Anti-Corruption Layer / ACL）](./system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl) · [サービスメッシュ（コントロールプレーン／データプレーン）](../devops/containers-and-orchestration.md#サービスメッシュコントロールプレーンデータプレーン-service-mesh-control-plane-data-plane)

---

## クレームチェックパターン（Claim-Check Pattern） (Claim-Check Pattern)

巨大なメッセージペイロードを外部オブジェクトストレージへ保存し、メッセージブローカーには軽量な参照トークン（引換券）のみを流すことで、ブローカーの容量制限エラーとコンシューマーのメモリ肥大化を防ぐパターン。

**プロンプト例:**

```text
PDF請求書パイプラインにクレームチェックパターンを適用してください。原本PDFをS3へ先に保存し、Kafkaには `{ invoiceId, s3Uri, sha256 }` のみを配信して下流ワーカーが必要時に取得し、ライフサイクルルールで自動削除してください。
```

**タグ:** `backend` `architecture` `event-driven` `performance`

**関連用語:** [バレーキーパターン（Valet Key）](./api-design.md#バレーキーパターンvalet-key-valet-key-pattern) · [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [キューベース負荷平準化パターン（Queue-Based Load Leveling）](./concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern) · [無制限レスポンスとペイロード増幅](./api-design.md#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification) · [安全なファイルアップロード検証とサンドボックス化](../security/web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [KMSを用いたエンベロープ暗号化](../security/cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [アーティファクト参照渡し（Artifact Pass-by-Reference）](../ai-engineering/agent-workflows.md#アーティファクト参照渡しartifact-pass-by-reference-artifact-pass-by-reference)

---

## 補償トランザクションパターン（Compensating Transaction） (Compensating Transaction Pattern)

結果整合性の分散処理で途中失敗した際、ACIDロールバックに頼らず明示的かつべき等な逆方向の業務処理で既コミット済みの影響を打ち消し、元の操作と取消履歴を不変の監査ログとして残すパターン。

**プロンプト例:**

```text
航空券＋ホテル予約フローにべき等な補償トランザクションを実装してください。発券成功後にホテル確定が失敗した場合、`REFUND_REVERSAL` 仕訳を記録した上で元の `booking_id` を使い航空キャンセルAPIを呼び出してください。
```

**タグ:** `backend` `architecture` `distributed-systems` `reliability`

**関連用語:** [Sagaパターン（オーケストレーション＆コレオグラフィ）](./system-architecture.md#sagaパターンオーケストレーションコレオグラフィ-saga-pattern-orchestration-choreography) · [スケジューラー・エージェント・スーパーバイザーパターン](./concurrency-resilience.md#スケジューラーエージェントスーパーバイザーパターン-scheduler-agent-supervisor-pattern) · [べき等性](./api-design.md#べき等性-idempotency) · [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling)

---

## コンピューティングリソース統合パターン (Compute Resource Consolidation Pattern)

稼働率の低い複数のバックグラウンド処理や補完的なタスクを単一の計算ユニットへ同居させ、内部ワーカープールで障害分離を維持しつつアイドルコスト・コールドスタート・ネットワーク直列化 overhead を削減するパターン。

**プロンプト例:**

```text
低トラフィックな5つの定期実行マイクロサービスにコンピューティングリソース統合を適用してください。1つのワーカーデプロイメントへ統合しつつ、ジョブ別の並列数上限プールとPrometheusメトリクスで障害分離を維持してください。
```

**タグ:** `backend` `architecture` `performance`

**関連用語:** [モジュラーモノリス](./system-architecture.md#モジュラーモノリス-modular-monolith) · [分散モノリス・アンチパターン](./system-architecture.md#分散モノリスアンチパターン-distributed-monolith-anti-pattern) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [リソースリクエストとリミット](../devops/containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits) · [Horizontal Pod Autoscaler（HPA）](../devops/containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa)

---

## デプロイスタンプパターン（セルベースアーキテクチャ） (Deployment Stamps Pattern)

アプリケーションスタック一式の独立した複製（スタンプ／セル）を複数展開し、それぞれが上限付きのテナント群や特定リージョンを担当することで、単一クラスタの限界突破・データレジデンシ対応・障害影響範囲の局所化を実現するパターン。

**プロンプト例:**

```text
B2B SaaS向けにデプロイスタンプ（セルベース）構成を設計してください。各スタンプに独立したAPIクラスタ・キュー・Postgresを配置して上限500テナントに制限し、前段のグローバルなテナント対スタンプルーティング表で振り分けてください。
```

**タグ:** `backend` `architecture` `scalability` `distributed-systems`

**関連用語:** [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [水平シャーディングパターン](./database-modeling.md#水平シャーディングパターン-horizontal-sharding-pattern) · [ジオードパターン（Geode Pattern）](./system-architecture.md#ジオードパターンgeode-pattern-geode-pattern) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [ゲートウェイルーティングパターン（Gateway Routing）](./api-design.md#ゲートウェイルーティングパターンgateway-routing-gateway-routing-pattern) · [Infrastructure as Code（IaC）](../devops/deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [イミュータブルインフラストラクチャ](../devops/deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure)

---

## 外部構成ストアパターン（External Configuration Store） (External Configuration Store Pattern)

非シークレットの実行時設定をデプロイパッケージから切り離し、バージョン管理された中央構成ストアへ外出ししてローカルキャッシュと動的リロードを組み合わせることで、再ビルド・再デプロイなしに全インスタンスへ設定反映するパターン。

**プロンプト例:**

```text
ハードコードされたタイムアウトやレート制限閾値を外部構成ストアへ移行してください。起動時にバージョン付きJSON設定を読み込み、30秒ごとにスキーマ検証付きで動的更新しつつ、ストア障害時は直前の正常キャッシュへフォールバックしてください。
```

**タグ:** `backend` `architecture` `reliability`

**関連用語:** [フィーチャーフラグ](../devops/deployment-and-release.md#フィーチャーフラグ-feature-flags) · [ランタイムシークレット注入](../security/cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [スノーフレークサーバーと設定ドリフト（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#スノーフレークサーバーと設定ドリフトアンチパターン-snowflake-server-configuration-drift-anti-pattern) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [環境変数注入設定（Twelve-Factor Config）](../devops/deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [インフラドリフト検知](../devops/deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [バッキングサービスのアタッチドリソース化](../devops/deployment-and-release.md#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources)

---

## ジオードパターン（Geode Pattern） (Geode Pattern)

ステートレスなバックエンドを地理的に分散した複数のアクティブ-アクティブノード（ジオード）へ配置し、グローバルレプリケーションDBで支えることで、全ユーザーを最寄りリージョンから低遅延で処理し単一リージョン障害時も無停止を維持するパターン。

**プロンプト例:**

```text
`us-east`・`eu-west`・`ap-northeast` に跨るアクティブ-アクティブのジオード構成を設計してください。Anycast/GeoDNSで最寄りのステートレスAPIジオードへ誘導し、明示的な競合解決ルールを持つマルチリージョンDBで永続化してください。
```

**タグ:** `backend` `architecture` `distributed-systems` `scalability`

**関連用語:** [デプロイスタンプパターン（セルベースアーキテクチャ）](./system-architecture.md#デプロイスタンプパターンセルベースアーキテクチャ-deployment-stamps-pattern) · [水平シャーディングパターン](./database-modeling.md#水平シャーディングパターン-horizontal-sharding-pattern) · [リードレプリカルーティングと遅延対策](./database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling) · [ゲートウェイルーティングパターン（Gateway Routing）](./api-design.md#ゲートウェイルーティングパターンgateway-routing-gateway-routing-pattern) · [動的サービスディスカバリとエンドポイント解決](../devops/containers-and-orchestration.md#動的サービスディスカバリとエンドポイント解決-dynamic-service-discovery-endpoint-resolution) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment)

---

## メッセージングブリッジパターン（Messaging Bridge） (Messaging Bridge Pattern)

互換性のないメッセージブローカー（レガシーJMSとクラウドKafka/SQSなど）間を専用ブリッジで接続し、エンベロープ・スキーマ・ACKセマンティクスを変換しつつべき等性とループ防止を担保するパターン。

**プロンプト例:**

```text
レガシーなRabbitMQ注文ExchangeとKafkaの `orders.v2` を繋ぐメッセージングブリッジを実装してください。ヘッダーとAvroスキーマを変換し、Kafkaの送信確定後にのみRabbitMQへACKを返し、`x-bridge-origin` ヘッダーでループを防止してください。
```

**タグ:** `backend` `architecture` `event-driven` `distributed-systems`

**関連用語:** [腐敗防止層（Anti-Corruption Layer / ACL）](./system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl) · [ストラングラーフィグパターン](./system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub)

---

## パイプ＆フィルターパターン（Pipes and Filters） (Pipes and Filters Pattern)

複雑な多段階データ処理を、非同期パイプ（キューやストリーム）で連結された独立・ステートレスなフィルター群へ分解し、各ステージを個別にスケール・並び替え・リトライ・差し替え可能にするパターン。

**プロンプト例:**

```text
モノリシックなメディア取り込みジョブをパイプ＆フィルター構成へリファクタリングしてください。永続キューで繋ぐステートレスな `validate -> transcode -> watermark -> publish` ワーカーへ分割し、CPU負荷の高い変換ステージだけ独立スケールできるようにしてください。
```

**タグ:** `backend` `architecture` `event-driven` `scalability`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [キューベース負荷平準化パターン（Queue-Based Load Leveling）](./concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern) · [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [クレームチェックパターン（Claim-Check Pattern）](./system-architecture.md#クレームチェックパターンclaim-check-pattern-claim-check-pattern) · [プログラマティックツール呼び出し（Programmatic Tool Calling）](../ai-engineering/agent-workflows.md#プログラマティックツール呼び出しprogrammatic-tool-calling-programmatic-tool-calling) · [決定的ロジックへのオフロード（Deterministic Logic Offloading）](../ai-engineering/llm-integration.md#決定的ロジックへのオフロードdeterministic-logic-offloading-deterministic-logic-offloading)

---

## 検疫パターン（Quarantine Pattern） (Quarantine Pattern)

ユーザーアップロード・外部データセット・サードパーティパッケージなどの非信頼アーティファクトを隔離ステージング領域へ一時収容し、非同期のマルウェア検査・スキーマ検証・ポリシー審査を通過したものだけを信頼済み本番ストレージへ昇格させるパターン。

**プロンプト例:**

```text
ユーザー文書アップロードに検疫パターンを実装してください。署名付きアップロード先を公開読み取り不可の `uploads-quarantine` バケットに限定し、非同期のウイルス検査・MIME検証ワーカーを通過したファイルのみを `uploads-verified` へ移動してください。
```

**タグ:** `backend` `architecture` `security` `reliability`

**関連用語:** [安全なファイルアップロード検証とサンドボックス化](../security/web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [信頼できないコードのサンドボックス実行](../security/hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [バレーキーパターン（Valet Key）](./api-design.md#バレーキーパターンvalet-key-valet-key-pattern) · [多層防御（Defense in Depth）](../security/hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [パイプ＆フィルターパターン（Pipes and Filters）](./system-architecture.md#パイプフィルターパターンpipes-and-filters-pipes-and-filters-pattern) · [サーバー側ドキュメント・メディアレンダラーのサンドボックス化](../security/hardening-and-supply-chain.md#サーバー側ドキュメントメディアレンダラーのサンドボックス化-server-side-document-media-renderer-sandboxing) · [Zip Slipと展開爆弾（Decompression Bomb）](../security/failure-modes-and-anti-patterns.md#zip-slipと展開爆弾decompression-bomb-zip-slip-decompression-bombs) · [データおよびモデルポイズニング（OWASP LLM04）](../ai-engineering/failure-modes-and-anti-patterns.md#データおよびモデルポイズニングowasp-llm04-data-model-poisoning-owasp-llm04)
