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
- [CQRS（コマンドクエリ責務分離） (CQRS (Command Query Responsibility Segregation))](#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation)
- [イベントソーシング (Event Sourcing)](#イベントソーシング-event-sourcing)
- [デッドレターキュー（DLQ） (Dead-Letter Queue (DLQ))](#デッドレターキューdlq-dead-letter-queue-dlq)
- [ヘキサゴナルアーキテクチャ（ポート＆アダプター） (Hexagonal Architecture (Ports & Adapters))](#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters)
- [DDD集約ルートと不変条件境界 (DDD Aggregate Root & Invariant Boundary)](#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary)
- [キャッシュアサイド（遅延読み込み） (Cache-Aside (Lazy Loading))](#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)
- [ライトスルー＆ライトビハインドキャッシュ (Write-Through & Write-Behind Caching)](#ライトスルーライトビハインドキャッシュ-write-through-write-behind-caching)
- [キャッシュスタンピード対策 (Cache Stampede Prevention)](#キャッシュスタンピード対策-cache-stampede-prevention)
- [モジュラーモノリス (Modular Monolith)](#モジュラーモノリス-modular-monolith)
- [イベント駆動ファンアウト（Pub/Sub） (Event-Driven Fan-Out (Pub/Sub))](#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub)
- [競合コンシューマーパターン（Competing Consumers） (Competing Consumers Pattern)](#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern)
- [At-Least-Once配信とべき等コンシューマー (At-Least-Once Delivery & Idempotent Consumer)](#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer)
- [腐敗防止層（Anti-Corruption Layer / ACL） (Anti-Corruption Layer (ACL))](#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl)
- [二重書き込み不整合アンチパターン（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)](#二重書き込み不整合アンチパターンdual-write-problem-dual-write-inconsistency-anti-pattern)
- [キャッシュ貫通とキャッシュ雪崩 (Cache Penetration & Cache Avalanche)](#キャッシュ貫通とキャッシュ雪崩-cache-penetration-cache-avalanche)
- [順序逆転イベント配信と古い状態の上書き (Out-of-Order Event Delivery & Stale Overwrite)](#順序逆転イベント配信と古い状態の上書き-out-of-order-event-delivery-stale-overwrite)
- [クレームチェックパターン（Claim-Check Pattern） (Claim-Check Pattern)](#クレームチェックパターンclaim-check-pattern-claim-check-pattern)
- [パイプ＆フィルターパターン（Pipes and Filters） (Pipes and Filters Pattern)](#パイプフィルターパターンpipes-and-filters-pipes-and-filters-pattern)
- [検疫パターン（Quarantine Pattern） (Quarantine Pattern)](#検疫パターンquarantine-pattern-quarantine-pattern)

---

## トランザクショナルアウトボックスパターン (Transactional Outbox Pattern)

業務データの更新と送信予定イベントの `outbox_events` テーブルへの記録を同一DBトランザクションで行い、別ワーカーが非同期にブローカーへ配信することで二重書き込み不整合を防ぐパターン。

```mermaid
flowchart LR
  Tx["Single DB Transaction"] --> Data[("Domain Table")]
  Tx --> Outbox[("Outbox Table")]
  Relay["Outbox Relay Worker"] -->|"Poll / CDC"| Outbox
  Relay --> Broker[("Message Broker")]
```

**プロンプト例:**

```text
注文作成にトランザクショナルアウトボックスパターンを実装してください。同一SQLトランザクションで注文と `outbox_events` を挿入し、`FOR UPDATE SKIP LOCKED` を使うリレーワーカーでKafkaへ配信してください。
```

**タグ:** `backend` `architecture` `event-driven` `reliability`

**関連用語:** [トランザクショナルインボックスパターン](./system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked)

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

## CQRS（コマンドクエリ責務分離） (CQRS (Command Query Responsibility Segregation))

ビジネス不変条件を担保する書き込みモデル（Command）と検索・表示向けに非正規化した読み取りモデル（Query）を分離し、双方のスキーマ設計とスケール戦略を独立させるアーキテクチャ。

```mermaid
flowchart LR
  Client["Client"] -->|Commands| Write["Write Model"]
  Write --> WDB[("Write DB")]
  WDB -.->|Sync / Events| RDB[("Read View / Projection")]
  Client -->|Queries| Read["Read Model"]
  Read --> RDB
```

**プロンプト例:**

```text
注文サービスをCQRSでリファクタリングしてください。`PlaceOrder`・`CancelOrder` のコマンド側は正規化テーブルへ書き込み、ドメインイベントからダッシュボード専用の非正規化読み取りモデル `order_search_views` を投影してください。
```

**タグ:** `backend` `architecture` `scalability`

**関連用語:** [イベントソーシング](./system-architecture.md#イベントソーシング-event-sourcing) · [マテリアライズドビュー](./database-modeling.md#マテリアライズドビュー-materialized-view) · [ダブルバッファ・シミュレーション状態](../game-dev/engine-architecture.md#ダブルバッファシミュレーション状態-double-buffered-simulation-state)

---

## イベントソーシング (Event Sourcing)

すべての状態遷移を追記専用の不変ドメインイベント列として保存し、イベント再生（および定期スナップショット）で現在状態を復元するとともに、ストリームバージョンで楽観的同時実行制御を行う設計。

```mermaid
flowchart LR
  Cmd["Command"] --> Append["Append Immutable Event"]
  Append --> Log[("Event Store: Created -> Paid -> Shipped")]
  Log --> Replay["Fold / Project Current State"]
```

**プロンプト例:**

```text
`(stream_id, version)` にユニーク制約を持つ `event_store` テーブルでイベントソーシング型の `Subscription` 集約を実装し、楽観的排他制御と100イベントごとのスナップショット機能を追加してください。
```

**タグ:** `backend` `architecture` `event-driven`

**関連用語:** [CQRS（コマンドクエリ責務分離）](./system-architecture.md#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation) · [追記専用監査ログテーブル](./database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [入力・リプレイ向けコマンドパターン](../game-dev/mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [ハイブリッド状態同期（入力駆動＋権威補正）](../game-dev/networking.md#ハイブリッド状態同期入力駆動権威補正-hybrid-state-synchronization-input-authoritative-correction)

---

## デッドレターキュー（DLQ） (Dead-Letter Queue (DLQ))

リトライ上限を超えた処理失敗メッセージをエラーメタデータ付きで隔離する専用キュー。異常メッセージによる詰まりを防ぎ、原因調査と安全な再処理（リプレイ）を可能にする。

```mermaid
flowchart LR
  Q[("Main Queue")] --> Worker["Consumer"]
  Worker -->|Fail| Retry{"Retries Left?"}
  Retry -->|Yes| Q
  Retry -->|No| DLQ[("Dead-Letter Queue")]
  DLQ --> Alert["Inspect & Replay"]
```

**プロンプト例:**

```text
`order-events` コンシューマーで5回失敗したメッセージを `x-error-reason`・`x-original-topic`・`x-attempt-count` ヘッダー付きで `order-events.dlq` へルーティングし、調査後に再投入できるリプレイCLIも実装してください。
```

**タグ:** `backend` `architecture` `messaging` `resilience`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer)

---

## ヘキサゴナルアーキテクチャ（ポート＆アダプター） (Hexagonal Architecture (Ports & Adapters))

コア業務ロジックをフレームワーク・DB・外部APIから隔離し、ドメイン層に技術非依存のポート（インターフェース）を定義して境界層で差し替え可能なアダプターを実装する設計。

```mermaid
flowchart LR
  HTTP["HTTP Adapter"] --> Core["Domain Core (Ports)"]
  CLI["CLI Adapter"] --> Core
  Core --> DB["DB Adapter"]
  Core --> Email["Email Adapter"]
```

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

## キャッシュアサイド（遅延読み込み） (Cache-Aside (Lazy Loading))

アプリが先にキャッシュを参照し、ミス時のみDBから取得してTTL付きで書き戻し、DB更新時には対象キーを明示的に無効化する最も汎用的なキャッシングパターン。

```mermaid
sequenceDiagram
  participant App
  participant Cache
  participant DB
  App->>Cache: GET key
  Cache-->>App: Cache Miss
  App->>DB: SELECT row
  DB-->>App: Data
  App->>Cache: SET key (with TTL)
```

**プロンプト例:**

```text
`getProductById(id)` にRedisを使ったキャッシュアサイドを実装してください。5分TTL＋10%ジッターを設定し、`updateProduct` 時にキーを明示削除し、Redis障害時はPostgresへフォールバックしてください。
```

**タグ:** `backend` `architecture` `caching` `performance`

**関連用語:** [ライトスルー＆ライトビハインドキャッシュ](./system-architecture.md#ライトスルーライトビハインドキャッシュ-write-through-write-behind-caching) · [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [Stale-While-Revalidate（SWR）](../frontend/state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [セマンティックキャッシュ](../ai-engineering/llm-integration.md#セマンティックキャッシュ-semantic-caching) · [Webキャッシュポイズニングとキャッシュデセプション](../security/failure-modes-and-anti-patterns.md#webキャッシュポイズニングとキャッシュデセプション-web-cache-poisoning-cache-deception) · [ステートレス・シェアナッシングプロセス設計](../devops/containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [スティッキーセッション・ローカルディスク状態結合（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#スティッキーセッションローカルディスク状態結合アンチパターン-sticky-session-local-disk-state-coupling-anti-pattern) · [ジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval）](../ai-engineering/rag-and-retrieval.md#ジャストインタイムコンテキスト取得just-in-time-context-retrieval-just-in-time-context-retrieval)

---

## ライトスルー＆ライトビハインドキャッシュ (Write-Through & Write-Behind Caching)

キャッシュとDBを同期更新して即時一貫性を保つライトスルーと、高頻度更新をキャッシュへ先行反映して非同期にバッチ永続化するライトビハインドの2つの書き込み戦略。

```mermaid
flowchart TD
  WT["Write-Through: App -> Cache -> Sync DB Write"]
  WB["Write-Behind: App -> Cache (Fast Ack) -.-> Async Batch DB Write"]
```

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

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [協調的単体テスト（Sociable Unit Test）](../testing/test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [コンポーネントテスト](../testing/test-architecture.md#コンポーネントテスト-component-test)

---

## イベント駆動ファンアウト（Pub/Sub） (Event-Driven Fan-Out (Pub/Sub))

1つのドメインイベントをトピックへ発行し、メール送信・分析・検索同期・Webhookなど複数の独立した購読者へ並列配信することで、生産者と下流処理を疎結合にするパターン。

```mermaid
flowchart LR
  Pub["Order Created Event"] --> Topic[("Pub/Sub Topic")]
  Topic --> S1["Email Service"]
  Topic --> S2["Inventory Service"]
  Topic --> S3["Analytics Service"]
```

**プロンプト例:**

```text
`OrderPaid` の副作用をPub/Subファンアウトで疎結合化してください。決済サービスはバージョン付き `order.paid.v1` を1回発行し、領収書メール・ポイント付与・出荷連携それぞれに独立キューをバインドしてください。
```

**タグ:** `backend` `architecture` `event-driven` `messaging`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [Webhook](./api-design.md#webhook) · [無制限エージェントファンアウト（コスト爆発）](../ai-engineering/failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion)

---

## 競合コンシューマーパターン（Competing Consumers） (Competing Consumers Pattern)

複数のステートレスワーカーが同一キューまたはコンシューマーグループから並列にメッセージを取得・処理することでスループットを水平拡張するメッセージングパターン。

```mermaid
flowchart LR
  Q[("Shared Work Queue")] --> W1["Worker 1 (Msg A)"]
  Q --> W2["Worker 2 (Msg B)"]
  Q --> W3["Worker 3 (Msg C)"]
```

**プロンプト例:**

```text
PDF生成ワーカーを競合コンシューマーパターン対応にリファクタリングし、プリフェッチ数設定、長時間ジョブの可視性タイムアウト延長、`account_id` 単位の順序保証を実装してください。
```

**タグ:** `backend` `architecture` `messaging` `scalability`

**関連用語:** [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [バッチ推論API](../ai-engineering/llm-integration.md#バッチ推論api-batch-inference-api)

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

**関連用語:** [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](./system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [DDD集約ルートと不変条件境界](./system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [自己初期化フェイク](../testing/test-doubles-and-isolation.md#自己初期化フェイク-self-initializing-fake)

---

## 二重書き込み不整合アンチパターン（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)

PostgreSQLとKafka、DBとElasticsearchなど2つの独立した状態ストアへアプリコードから順番に書き込む設計。1つ目と2つ目の間でクラッシュや通信断が起きると、両ストアの整合性が永続的に壊れる。

```mermaid
flowchart LR
  App["App Service"] -->|"1. Succeeds"| DB[("Database")]
  App -.->|"2. Crash / Timeout!"| Broker[("Message Broker")]
  DB ---|"Out of Sync!"| Broker
```

**プロンプト例:**

```text
`CheckoutService` の二重書き込み不整合（Dual-Write）を監査し、`db.commit()` 直後の直接 `kafka.publish()` 呼び出しを削除してトランザクショナルアウトボックスまたはDebezium CDCへ置き換えてください。
```

**タグ:** `backend` `architecture` `distributed-systems` `anti-pattern`

**関連用語:** [トランザクショナルアウトボックスパターン](./system-architecture.md#トランザクショナルアウトボックスパターン-transactional-outbox-pattern) · [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)

---

## キャッシュ貫通とキャッシュ雪崩 (Cache Penetration & Cache Avalanche)

単一キーのスタンピードとは異なる2つのキャッシュ障害。キャッシュ貫通は存在しないキーへの連続照会が毎回DBへ直撃する現象（ネガティブキャッシュやブルームフィルタで対策）、キャッシュ雪崩は大量キーが同一TTLで一斉失効しDBを飽和させる現象（TTLジッターで対策）。

**プロンプト例:**

```text
商品のRedisキャッシュにキャッシュ貫通とキャッシュ雪崩対策を入れてください。存在しないSKUには短期のネガティブキャッシュ（`NOT_FOUND`・TTL 60秒）を保存し、全エントリのTTLに±15%のランダムジッターを加えてください。
```

**タグ:** `backend` `caching` `resilience` `failure-mode`

**関連用語:** [キャッシュスタンピード対策](./system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [ジッター付き指数バックオフ](./concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [レート制限](./api-design.md#レート制限-rate-limiting) · [セマンティックキャッシュ誤ヒット（False Hit）](../ai-engineering/failure-modes-and-anti-patterns.md#セマンティックキャッシュ誤ヒットfalse-hit-semantic-cache-false-hit)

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

## クレームチェックパターン（Claim-Check Pattern） (Claim-Check Pattern)

巨大なメッセージペイロードを外部オブジェクトストレージへ保存し、メッセージブローカーには軽量な参照トークン（引換券）のみを流すことで、ブローカーの容量制限エラーとコンシューマーのメモリ肥大化を防ぐパターン。

```mermaid
flowchart LR
  Prod["Producer"] -->|"1. Upload Large File"| Blob[("Object Storage")]
  Prod -->|"2. Send Small Ref ID"| Q[("Message Queue")]
  Q --> Cons["Consumer"]
  Cons -->|"3. Fetch by Ref ID"| Blob
```

**プロンプト例:**

```text
PDF請求書パイプラインにクレームチェックパターンを適用してください。原本PDFをS3へ先に保存し、Kafkaには `{ invoiceId, s3Uri, sha256 }` のみを配信して下流ワーカーが必要時に取得し、ライフサイクルルールで自動削除してください。
```

**タグ:** `backend` `architecture` `event-driven` `performance`

**関連用語:** [バレーキーパターン（Valet Key）](./api-design.md#バレーキーパターンvalet-key-valet-key-pattern) · [イベント駆動ファンアウト（Pub/Sub）](./system-architecture.md#イベント駆動ファンアウトpubsub-event-driven-fan-out-pubsub) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [キューベース負荷平準化パターン（Queue-Based Load Leveling）](./concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern) · [無制限レスポンスとペイロード増幅](./api-design.md#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification) · [安全なファイルアップロード検証とサンドボックス化](../security/web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [KMSを用いたエンベロープ暗号化](../security/cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [アーティファクト参照渡し（Artifact Pass-by-Reference）](../ai-engineering/agent-workflows.md#アーティファクト参照渡しartifact-pass-by-reference-artifact-pass-by-reference)

---

## パイプ＆フィルターパターン（Pipes and Filters） (Pipes and Filters Pattern)

複雑な多段階データ処理を、非同期パイプ（キューやストリーム）で連結された独立・ステートレスなフィルター群へ分解し、各ステージを個別にスケール・並び替え・リトライ・差し替え可能にするパターン。

```mermaid
flowchart LR
  In["Raw Input"] --> F1["Filter 1: Validate"]
  F1 --> F2["Filter 2: Transform"]
  F2 --> F3["Filter 3: Enrich"]
  F3 --> Out["Final Output"]
```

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

**関連用語:** [安全なファイルアップロード検証とサンドボックス化](../security/web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [信頼できないコードのサンドボックス実行](../security/hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [バレーキーパターン（Valet Key）](./api-design.md#バレーキーパターンvalet-key-valet-key-pattern) · [多層防御（Defense in Depth）](../security/hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [パイプ＆フィルターパターン（Pipes and Filters）](./system-architecture.md#パイプフィルターパターンpipes-and-filters-pipes-and-filters-pattern) · [サーバー側ドキュメント・メディアレンダラーのサンドボックス化](../security/hardening-and-supply-chain.md#サーバー側ドキュメントメディアレンダラーのサンドボックス化-server-side-document-media-renderer-sandboxing) · [Zip Slipと展開爆弾（Decompression Bomb）](../security/failure-modes-and-anti-patterns.md#zip-slipと展開爆弾decompression-bomb-zip-slip-decompression-bombs)
