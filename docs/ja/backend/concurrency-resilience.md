---
title: "同時実行制御・レジリエンス・耐障害性"
domain: backend
topic: concurrency-resilience
lang: ja
tags:
  - backend
  - concurrency-resilience
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/backend/concurrency-resilience.md) | [繁體中文](../../zh-Hant/backend/concurrency-resilience.md) | **日本語**

# 同時実行制御・レジリエンス・耐障害性

> **バックエンド** — 高負荷や部分障害のもとでバックエンドサービスの安定性と低レイテンシを維持するための同時実行制御・フロー制御・障害分離パターン。

## このページの用語

- [バルクヘッド分離パターン（Bulkhead） (Bulkhead Isolation Pattern)](#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern)
- [ジッター付き指数バックオフ (Exponential Backoff with Jitter)](#ジッター付き指数バックオフ-exponential-backoff-with-jitter)
- [バックプレッシャー (Backpressure)](#バックプレッシャー-backpressure)
- [グレースフルシャットダウン (Graceful Shutdown)](#グレースフルシャットダウン-graceful-shutdown)
- [ロードシェディング（負荷制限・間引き） (Load Shedding)](#ロードシェディング負荷制限間引き-load-shedding)
- [構造化同時実行（Structured Concurrency） (Structured Concurrency)](#構造化同時実行structured-concurrency-structured-concurrency)
- [タイムアウトとデッドライン伝播 (Timeout & Deadline Propagation)](#タイムアウトとデッドライン伝播-timeout-deadline-propagation)
- [有界ワーカープール（セマフォ並列制御） (Bounded Worker Pool (Semaphore Concurrency))](#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency)
- [グレースフルデグラデーション（段階的機能縮退） (Graceful Degradation & Fallback)](#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback)
- [ポイズンピル対策（Poison Pill Handling） (Poison Pill Handling)](#ポイズンピル対策poison-pill-handling-poison-pill-handling)
- [べき等バックグラウンドジョブとチェックポイント再開 (Idempotent Background Jobs & Checkpointing)](#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)
- [定数メモリ・ストリーミングI/O (Constant-Memory Streaming I/O)](#定数メモリストリーミングio-constant-memory-streaming-io)
- [デッドロック防止と正規ロック順序 (Deadlock Prevention & Canonical Lock Ordering)](#デッドロック防止と正規ロック順序-deadlock-prevention-canonical-lock-ordering)
- [ヘッドオブライン（HoL）ブロッキング (Head-of-Line (HoL) Blocking)](#ヘッドオブラインholブロッキング-head-of-line-hol-blocking)
- [クロックスキューと非単調ウォールクロックのバグ (Clock Skew & Non-Monotonic Wall-Clock Bugs)](#クロックスキューと非単調ウォールクロックのバグ-clock-skew-non-monotonic-wall-clock-bugs)
- [イベントループ枯渇と非同期スレッドのブロッキング (Event Loop Starvation & Blocking Async Threads)](#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads)
- [キューベース負荷平準化パターン（Queue-Based Load Leveling） (Queue-Based Load Leveling Pattern)](#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern)
- [優先度キューパターン（Priority Queue） (Priority Queue Pattern)](#優先度キューパターンpriority-queue-priority-queue-pattern)

---

## バルクヘッド分離パターン（Bulkhead） (Bulkhead Isolation Pattern)

下流サービスごとにコネクションプール・スレッドプール・並列実行枠を分離し、1つの外部API遅延や障害が共有リソースを枯渇させて無関係な機能まで巻き込むのを防ぐ設計。

```mermaid
flowchart TD
  App["Application"] --> P1["Pool A: Payments (10 slots)"]
  App --> P2["Pool B: Search (20 slots)"]
  App --> P3["Pool C: Analytics (5 slots)"]
  P3 -.->|"Exhausted"| Fail["Analytics Degrades Only"]
  P1 --> Ok["Payments Stay Healthy"]
```

**プロンプト例:**

```text
外部HTTPクライアントにバルクヘッド分離を適用し、PDF生成・Stripe・メール送信ごとに独立したコネクションプールと並列数セマフォを設けて、PDF遅延が決済APIを圧迫しないようにしてください。
```

**タグ:** `backend` `resilience` `concurrency`

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling)

---

## ジッター付き指数バックオフ (Exponential Backoff with Jitter)

一時障害のリトライ間隔を指数関数的に伸ばしつつランダムな揺らぎ（ジッター）を加えることで、復旧直後の下流サービスに同時リトライの波（サンダリングハード）が殺到するのを防ぐ手法。

```mermaid
flowchart LR
  Fail1["Attempt 1 Fails"] --> W1["Wait 1s + random jitter"]
  W1 --> Fail2["Attempt 2 Fails"]
  Fail2 --> W2["Wait 2s + random jitter"]
  W2 --> Fail3["Attempt 3 Fails"]
  Fail3 --> W3["Wait 4s + random jitter"]
```

**プロンプト例:**

```text
一時的な5xx・ネットワークエラー向けにフルジッター付き指数バックオフ（初期200ms、上限10秒、最大4回）のリトライヘルパーを実装し、`Retry-After` を尊重して4xxは即失敗させてください。
```

**タグ:** `backend` `resilience` `distributed-systems`

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [べき等性](./api-design.md#べき等性-idempotency) · [耐障害WebSocketクライアント](../frontend/state-and-data-fetching.md#耐障害websocketクライアント-resilient-websocket-client) · [フォールトインジェクションダブル](../testing/test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double) · [LLMフォールバックチェーン](../ai-engineering/llm-integration.md#llmフォールバックチェーン-llm-fallback-chain)

---

## バックプレッシャー (Backpressure)

有界バッファやプル型ストリーム、一時停止シグナルで下流の処理限界を上流へ伝え、生産者の速度を抑えることでメモリ無制限増加やOOMクラッシュを防ぐフロー制御。

```mermaid
flowchart LR
  Prod["Fast Producer"] -->|"Data"| Q["Bounded Buffer (Full)"]
  Q -.->|"Slow Down / Pause Signal"| Prod
  Q --> Cons["Slower Consumer"]
```

**プロンプト例:**

```text
Webhook取り込みパイプラインに上限500件の有界チャネルによるバックプレッシャーを導入し、DB書き込みが追いつかない場合はストリーム読み取りを一時停止するかHTTP 503を返すようにしてください。
```

**タグ:** `backend` `concurrency` `streaming` `resilience`

**関連用語:** [定数メモリ・ストリーミングI/O](./concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [USEメソッド（Utilization・Saturation・Errors）](../devops/observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing) · [リングバッファ・イベントキューと統合（Coalescing）](../game-dev/engine-architecture.md#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing)

---

## グレースフルシャットダウン (Graceful Shutdown)

`SIGTERM`/`SIGINT` 受信時にReadinessを失敗状態へ切り替え、新規受付を停止して処理中リクエストを期限内に完了させてからDB・ブローカー接続を安全に閉じる終了処理。

```mermaid
flowchart LR
  Sig["SIGTERM Received"] --> Stop["Stop Accepting New Requests"]
  Stop --> Drain["Wait for In-Flight Requests"]
  Drain --> Close["Close DB & Queue Connections"]
  Close --> Exit["Exit Code 0"]
```

**プロンプト例:**

```text
`SIGTERM`/`SIGINT` のグレースフルシャットダウンを実装してください。`/readyz` を即座に異常状態にし、新規HTTP接続とキュー取得を停止して最大25秒間インフライト処理の完了を待ってからPostgresとRedisプールを閉じてください。
```

**タグ:** `backend` `resilience` `lifecycle`

**関連用語:** [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [ローリングアップデート](../devops/deployment-and-release.md#ローリングアップデート-rolling-update) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [ステートレス・シェアナッシングプロセス設計](../devops/containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [低速起動・非使い捨てプロセスアンチパターン](../devops/failure-modes-and-anti-patterns.md#低速起動非使い捨てプロセスアンチパターン-slow-startup-non-disposable-process-anti-pattern) · [自動ティアダウン](../testing/reliability-and-test-quality.md#自動ティアダウン-automated-teardown)

---

## ロードシェディング（負荷制限・間引き） (Load Shedding)

飽和しきい値を超えた際にサーバー入口で余剰または低優先度リクエストを意図的に早期拒否（HTTP 503）し、重要トラフィックの健全なレイテンシと生存性を守る過負荷対策。

```mermaid
flowchart LR
  Traffic["Traffic Spike"] --> Check{"Queue / CPU Overloaded?"}
  Check -->|Normal| Serve["Process Normally"]
  Check -->|Overloaded| Shed["Drop Low-Priority Requests (503)"]
  Check -->|Critical Path| Serve
```

**プロンプト例:**

```text
イベントループ遅延と同時実行数を監視する優先度付きロードシェディングミドルウェアを追加し、過負荷時は低優先度の分析・検索リクエストをHTTP 503で早期拒否して決済エンドポイントの余力を守ってください。
```

**タグ:** `backend` `resilience` `scalability`

**関連用語:** [レート制限](./api-design.md#レート制限-rate-limiting) · [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [4つのゴールデンシグナル](../devops/observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing)

---

## 構造化同時実行（Structured Concurrency） (Structured Concurrency)

生成した並列タスクの寿命を明確なスコープ（`AbortController`・Go `errgroup` 等）に束縛し、失敗やタイムアウト時に兄弟タスクを自動キャンセルして孤立タスクやリソースリークを防ぐ設計。

**プロンプト例:**

```text
`hydrateDashboard()` を構造化同時実行でリファクタリングし、共通の `AbortSignal` を全並列取得へ渡して重要な呼び出しが失敗・タイムアウトしたら即座に他のHTTP/DB要求を中断してください。
```

**タグ:** `backend` `concurrency` `reliability`

**関連用語:** [タイムアウトとデッドライン伝播](./concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [グレースフルシャットダウン](./concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [リクエストキャンセル（AbortController）](../frontend/state-and-data-fetching.md#リクエストキャンセルabortcontroller-request-cancellation-abortcontroller) · [並列ツール実行](../ai-engineering/agent-workflows.md#並列ツール実行-parallel-tool-execution) · [未待機非同期・オープンハンドルリーク](../testing/failure-modes-and-anti-patterns.md#未待機非同期オープンハンドルリーク-unawaited-async-open-handle-leak)

---

## タイムアウトとデッドライン伝播 (Timeout & Deadline Propagation)

入口でリクエストの絶対期限（デッドライン）を決め、残り時間予算を全下流RPC・HTTP呼び出し・SQLの `statement_timeout` へ伝播させることで、呼び出し元が諦めた後の無駄な処理を防ぐ設計。

**プロンプト例:**

```text
デッドライン伝播ミドルウェアを実装し、リクエストコンテキストに絶対期限を保持して下流へ `X-Request-Deadline`/`grpc-timeout` で残り予算を転送し、Postgresには `SET LOCAL statement_timeout` を適用してください。
```

**タグ:** `backend` `resilience` `distributed-systems`

**関連用語:** [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [リクエストキャンセル（AbortController）](../frontend/state-and-data-fetching.md#リクエストキャンセルabortcontroller-request-cancellation-abortcontroller) · [分散トレーシング](../devops/observability-and-sre.md#分散トレーシング-distributed-tracing) · [相関ID伝播](../devops/observability-and-sre.md#相関id伝播-correlation-id-propagation) · [エージェント労力スケーリング予算（Effort-Scaling Budget）](../ai-engineering/agent-workflows.md#エージェント労力スケーリング予算effort-scaling-budget-agent-effort-scaling-budget)

---

## 有界ワーカープール（セマフォ並列制御） (Bounded Worker Pool (Semaphore Concurrency))

無制限の `Promise.all` やゴルーチン乱発を避け、固定数のワーカープールやセマフォで同時I/O数に上限を設けてメモリ・FD枯渇や外部レート制限超過を防ぐ同時実行パターン。

**プロンプト例:**

```text
バッチインポーターの無制限 `Promise.all(urls.map(fetchMetadata))` を、最大並列数10・エラー集計対応・`AbortSignal` キャンセル対応の有界ワーカープールに置き換えてください。
```

**タグ:** `backend` `concurrency` `performance`

**関連用語:** [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [並列ツール実行](../ai-engineering/agent-workflows.md#並列ツール実行-parallel-tool-execution)

---

## グレースフルデグラデーション（段階的機能縮退） (Graceful Degradation & Fallback)

一部の下流サービス障害時に全体をHTTP 500で失敗させるのではなく、古いキャッシュや既定値の返却・非重要セクションの省略によって主要導線を維持する耐障害設計。

**プロンプト例:**

```text
`GET /v1/product/:id` にグレースフルデグラデーションを実装し、レコメンドやレビューサービスがタイムアウト・サーキットオープン時は商品本体を正常返却しつつ `degraded_features` に縮退項目を記録してください。
```

**タグ:** `backend` `resilience` `architecture`

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [フィーチャーフラグ](../devops/deployment-and-release.md#フィーチャーフラグ-feature-flags) · [LLMフォールバックチェーン](../ai-engineering/llm-integration.md#llmフォールバックチェーン-llm-fallback-chain) · [推論エフォート調整（Reasoning Effort Tuning）](../ai-engineering/llm-integration.md#推論エフォート調整reasoning-effort-tuning-reasoning-effort-tuning)

---

## ポイズンピル対策（Poison Pill Handling） (Poison Pill Handling)

形式不正やスキーマ不整合など再試行しても必ず失敗するメッセージを一時障害と明確に区別し、リトライを浪費したりパーティション全体を詰まらせたりせず即座にDLQへ隔離する設計。

**プロンプト例:**

```text
Kafkaコンシューマーにポイズンピル対策を導入し、デシリアライズやZod検証失敗を非リトライ例外として捕捉して生バイト列と診断情報を即座にDLQへ送り、オフセットをコミットしてください。
```

**タグ:** `backend` `messaging` `resilience`

**関連用語:** [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [At-Least-Once配信とべき等コンシューマー](./system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer) · [ジッター付き指数バックオフ](./concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [フォールトインジェクションダブル](../testing/test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double)

---

## べき等バックグラウンドジョブとチェックポイント再開 (Idempotent Background Jobs & Checkpointing)

決定的な重複排除キーと永続化チェックポイントを備え、ワーカー障害後のリトライでも二重課金・二重メール送信や最初からやり直しを防ぎ、完了済みステップの次から安全に再開できるジョブ設計。

**プロンプト例:**

```text
請求書生成ジョブに一意キー `invoice:{tenantId}:{billingPeriod}` とステップ別チェックポイント（`calculated`・`pdf_uploaded`・`email_sent`）を永続化し、クラッシュ再実行時に未完了ステップから安全に再開できるようにしてください。
```

**タグ:** `backend` `concurrency` `reliability` `async`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [非同期リクエスト・リプライ（HTTP 202）](./api-design.md#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202) · [トランザクショナルインボックスパターン](./system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [べき等ツール設計](../ai-engineering/agent-workflows.md#べき等ツール設計-idempotent-tool-design) · [永続エージェント実行（Durable Execution）](../ai-engineering/agent-workflows.md#永続エージェント実行durable-execution-durable-agent-execution) · [ワンオフ管理・マイグレーションプロセス](../devops/deployment-and-release.md#ワンオフ管理マイグレーションプロセス-one-off-admin-migration-processes) · [長時間実行エージェントハーネス（Agent Harness）](../ai-engineering/agent-workflows.md#長時間実行エージェントハーネスagent-harness-long-running-agent-harness)

---

## 定数メモリ・ストリーミングI/O (Constant-Memory Streaming I/O)

大容量ファイル・DBエクスポート・アップロードを全件メモリ展開せず、ストリームパイプラインやDBカーソルでチャンク単位処理することでデータ量に関わらずメモリ使用量をO(1)に保つ実装手法。

**プロンプト例:**

```text
`GET /v1/exports/transactions.csv` を定数メモリのストリーミングI/Oに書き換え、PostgreSQLカーソルからCSV変換ストリーム経由でHTTPレスポンスへ `stream.pipeline()` で直接流し、エラー・切断時の解放処理を入れてください。
```

**タグ:** `backend` `performance` `streaming` `concurrency`

**関連用語:** [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [カーソルページネーション](./api-design.md#カーソルページネーション-cursor-pagination) · [ストリーミングSSR](../frontend/rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [安全なファイルアップロード検証とサンドボックス化](../security/web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing)

---

## デッドロック防止と正規ロック順序 (Deadlock Prevention & Canonical Lock Ordering)

複数リソースをロックする際に決定的な順序（例：アカウントID昇順ソート後に `SELECT ... FOR UPDATE`）を強制し、`lock_timeout` 設定とデッドロックエラー（`40P01`）のリトライを組み合わせて循環待ちを防ぐ設計。

**プロンプト例:**

```text
`transferFunds(fromAccountId, toAccountId)` のデッドロックを防ぐため、2つのアカウントIDを昇順ソートしてから `SELECT ... FOR UPDATE` でロックし、`SET LOCAL lock_timeout = '3s'` とPostgres `SQLSTATE 40P01` のリトライを実装してください。
```

**タグ:** `backend` `concurrency` `database` `reliability`

**関連用語:** [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [トランザクション分離レベル](./database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [複式簿記レジャーモデリング](./database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [決定論的並行テスト](../testing/reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing)

---

## ヘッドオブライン（HoL）ブロッキング (Head-of-Line (HoL) Blocking)

共有FIFOキューや順序付きパーティションの先頭に位置する1件の重いジョブや遅延メッセージが、後続の無関係な軽量処理すべての進行を止めてしまうボトルネック。

**プロンプト例:**

```text
Webhook配信ワーカーのヘッドオブラインブロッキングを解消してください。応答の遅いリトライ対象を専用キューへ分離し、テナント別の公平キューイングを導入して他顧客への配信遅延を防いでください。
```

**タグ:** `backend` `concurrency` `performance` `failure-mode`

**関連用語:** [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [ポイズンピル対策（Poison Pill Handling）](./concurrency-resilience.md#ポイズンピル対策poison-pill-handling-poison-pill-handling) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding)

---

## クロックスキューと非単調ウォールクロックのバグ (Clock Skew & Non-Monotonic Wall-Clock Bugs)

経過時間・タイムアウト・リース期限・分散順序の判定に単調クロックではなくウォールクロック（`Date.now()` 等）を使うことで、NTP時刻補正やノード間時刻ずれ時に負の経過時間や誤った期限切れ・更新上書きが起きる不具合。

**プロンプト例:**

```text
レートリミッターとリース管理の非単調ウォールクロック依存を監査し、経過時間計測の `Date.now()` を `process.hrtime.bigint()` などの単調クロックへ置換し、分散順序付けには論理シーケンス番号を使ってください。
```

**タグ:** `backend` `concurrency` `distributed-systems` `edge-case`

**関連用語:** [タイムアウトとデッドライン伝播](./concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [フェイククロック／決定論的時刻制御](../testing/test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [べき等バックグラウンドジョブとチェックポイント再開](./concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing) · [クロックスキューと証明書サイレント失効クリフ](../devops/failure-modes-and-anti-patterns.md#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff) · [時刻・カレンダー境界フレーク](../testing/failure-modes-and-anti-patterns.md#時刻カレンダー境界フレーク-clock-calendar-boundary-flakiness)

---

## イベントループ枯渇と非同期スレッドのブロッキング (Event Loop Starvation & Blocking Async Threads)

Node.js・Python `asyncio`・Tokio などの協調的非同期ランタイム上で同期I/O・巨大JSON解析・CPU集約的な暗号化や圧縮を直接実行し、同一ワーカー上の全リクエストやタイマー、ヘルスプローブを凍結させるアンチパターン。

**プロンプト例:**

```text
Node.js APIのイベントループ枯渇を監査してください。PDF生成・`zlib` 圧縮・bcryptハッシュ化を上限付き `worker_threads` プールへオフロードし、`monitorEventLoopDelay` のp99遅延をPrometheusメトリクスとして公開してください。
```

**タグ:** `backend` `concurrency` `performance` `anti-pattern`

**関連用語:** [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [定数メモリ・ストリーミングI/O](./concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [ReDoS対策と有界正規表現](../security/hardening-and-supply-chain.md#redos対策と有界正規表現-redos-prevention-bounded-regex)

---

## キューベース負荷平準化パターン（Queue-Based Load Leveling） (Queue-Based Load Leveling Pattern)

バースト的なトラフィックを発生させるプロデューサーと固定容量のバックエンドの間に永続キューを緩衝材として挟み、ワーカーが安定した持続可能な速度で処理することで下流DBの過負荷を防ぐパターン。

```mermaid
flowchart LR
  Spike["Spiky Producers"] --> Q[("Message Queue")]
  Q -->|"Steady Rate"| Worker["Backend Workers"]
  Worker --> DB[("Database")]
```

**プロンプト例:**

```text
キューベース負荷平準化でWebhook受信エンドポイントとPostgres書き込みを疎結合化してください。検証済みペイロードをSQSへ投入して即座にHTTP 202を返し、秒間200件に制限したワーカープールで安定消化してください。
```

**タグ:** `backend` `resilience` `event-driven` `scalability`

**関連用語:** [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [優先度キューパターン（Priority Queue）](./concurrency-resilience.md#優先度キューパターンpriority-queue-priority-queue-pattern) · [リングバッファ・イベントキューと統合（Coalescing）](../game-dev/engine-architecture.md#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing)

---

## 優先度キューパターン（Priority Queue） (Priority Queue Pattern)

優先度別の複数キューや重み付きポーリングを用いて高SLA・低遅延要件のジョブを低優先バッチ処理より先に実行し、最低枠確保やエイジングで低優先タスクの飢餓も防ぐパターン。

**プロンプト例:**

```text
単一の通知キューを優先度キューパターンで分割してください。OTPや不正検知アラートを `notifications-high`、マーケティング要約を `notifications-low` へ振り分け、80/20の重み付きポーリングで飢餓を防ぎつつSLAを守ってください。
```

**タグ:** `backend` `concurrency` `resilience` `event-driven`

**関連用語:** [キューベース負荷平準化パターン（Queue-Based Load Leveling）](./concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [ヘッドオブライン（HoL）ブロッキング](./concurrency-resilience.md#ヘッドオブラインholブロッキング-head-of-line-hol-blocking) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [プライオリティ・アキュムレータ（帯域上限レプリケーション）](../game-dev/networking.md#プライオリティアキュムレータ帯域上限レプリケーション-priority-accumulator-bandwidth-capped-replication)
