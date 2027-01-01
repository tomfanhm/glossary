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

**関連用語:** [イベントソーシング](./system-architecture.md#イベントソーシング-event-sourcing) · [マテリアライズドビュー](./database-modeling.md#マテリアライズドビュー-materialized-view) · [リードレプリカルーティングと遅延対策](./database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling)

---

## イベントソーシング (Event Sourcing)

すべての状態遷移を追記専用の不変ドメインイベント列として保存し、イベント再生（および定期スナップショット）で現在状態を復元するとともに、ストリームバージョンで楽観的同時実行制御を行う設計。

**プロンプト例:**

```text
`(stream_id, version)` にユニーク制約を持つ `event_store` テーブルでイベントソーシング型の `Subscription` 集約を実装し、楽観的排他制御と100イベントごとのスナップショット機能を追加してください。
```

**タグ:** `backend` `architecture` `event-driven`

**関連用語:** [CQRS（コマンドクエリ責務分離）](./system-architecture.md#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation) · [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [入力・リプレイ向けコマンドパターン](../game-dev/mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays)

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

**関連用語:** [モジュラーモノリス](./system-architecture.md#モジュラーモノリス-modular-monolith) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [腐敗防止層（Anti-Corruption Layer / ACL）](./system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl) · [テストシーム（継ぎ目）](../testing/test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam)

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

**関連用語:** [ライトスルー＆ライトビハインドキャッシュ](./system-architecture.md#ライトスルーライトビハインドキャッシュ-write-through-write-behind-caching) · [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [Stale-While-Revalidate（SWR）](../frontend/state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [セマンティックキャッシュ](../ai-engineering/llm-integration.md#セマンティックキャッシュ-semantic-caching)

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

**関連用語:** [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [レート制限](./api-design.md#レート制限-rate-limiting)

---

## モジュラーモノリス (Modular Monolith)

単一デプロイ単位の中に厳格に分離された業務モジュールを配置し、公開ファサード経由の通信とリンターによるインポート境界強制を行うことで、分散システムの複雑さを避けつつ疎結合を実現する構造。

**プロンプト例:**

```text
`src/modules/{billing,inventory,orders}` をモジュラーモノリスとして設計し、モジュール間参照は各 `index.ts` の公開APIのみ許可し、内部ファイルへの直接インポートを禁止するdependency-cruiser/ESLintルールを追加してください。
```

**タグ:** `backend` `architecture` `maintainability`

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [ストラングラーフィグパターン](./system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [協調的単体テスト（Sociable Unit Test）](../testing/test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test)

---

## イベント駆動ファンアウト（Pub/Sub） (Event-Driven Fan-Out (Pub/Sub))

1つのドメインイベントをトピックへ発行し、メール送信・分析・検索同期・Webhookなど複数の独立した購読者へ並列配信することで、生産者と下流処理を疎結合にするパターン。

**プロンプト例:**

```text
`OrderPaid` の副作用をPub/Subファンアウトで疎結合化してください。決済サービスはバージョン付き `order.paid.v1` を1回発行し、領収書メール・ポイント付与・出荷連携それぞれに独立キューをバインドしてください。
```

**タグ:** `backend` `architecture` `event-driven` `messaging`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [Webhook](./api-design.md#webhook)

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

**関連用語:** [トランザクショナルインボックスパターン](./system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [べき等性](./api-design.md#べき等性-idempotency) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing)

---

## 腐敗防止層（Anti-Corruption Layer / ACL） (Anti-Corruption Layer (ACL))

外部APIやレガシーDBの歪んだデータ構造・コード体系を自社のクリーンなドメインモデルへ翻訳・隔離し、外部仕様の癖がコードベース全体へ波及するのを防ぐ境界層。

**プロンプト例:**

```text
`integrations/erp/acl.ts` に腐敗防止層（ACL）を実装し、レガシーERPのXMLステータスコードとフラットなペイロードを検証・変換して型安全な `FulfillmentStatus` ドメインモデルへマッピングしてください。
```

**タグ:** `backend` `architecture` `domain-modeling`

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [ストラングラーフィグパターン](./system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary)
