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
- [分散ロックとフェンシングトークン (Distributed Lock & Fencing Tokens)](#分散ロックとフェンシングトークン-distributed-lock-fencing-tokens)
- [構造化同時実行（Structured Concurrency） (Structured Concurrency)](#構造化同時実行structured-concurrency-structured-concurrency)
- [タイムアウトとデッドライン伝播 (Timeout & Deadline Propagation)](#タイムアウトとデッドライン伝播-timeout-deadline-propagation)
- [リトライバジェット（Retry Budget） (Retry Budget)](#リトライバジェットretry-budget-retry-budget)
- [ヘッジリクエスト（Hedged Requests） (Hedged Requests)](#ヘッジリクエストhedged-requests-hedged-requests)
- [有界ワーカープール（セマフォ並列制御） (Bounded Worker Pool (Semaphore Concurrency))](#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency)
- [グレースフルデグラデーション（段階的機能縮退） (Graceful Degradation & Fallback)](#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback)
- [リーダー選出（Leader Election） (Leader Election)](#リーダー選出leader-election-leader-election)
- [適応型同時実行数制限（Adaptive Concurrency Limiting） (Adaptive Concurrency Limiting)](#適応型同時実行数制限adaptive-concurrency-limiting-adaptive-concurrency-limiting)
- [ポイズンピル対策（Poison Pill Handling） (Poison Pill Handling)](#ポイズンピル対策poison-pill-handling-poison-pill-handling)
- [べき等バックグラウンドジョブとチェックポイント再開 (Idempotent Background Jobs & Checkpointing)](#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)
- [定数メモリ・ストリーミングI/O (Constant-Memory Streaming I/O)](#定数メモリストリーミングio-constant-memory-streaming-io)
- [デッドロック防止と正規ロック順序 (Deadlock Prevention & Canonical Lock Ordering)](#デッドロック防止と正規ロック順序-deadlock-prevention-canonical-lock-ordering)
- [スプリットブレインと古いリーダーの書き込み (Split-Brain & Stale Leader Writes)](#スプリットブレインと古いリーダーの書き込み-split-brain-stale-leader-writes)
- [ヘッドオブライン（HoL）ブロッキング (Head-of-Line (HoL) Blocking)](#ヘッドオブラインholブロッキング-head-of-line-hol-blocking)
- [クロックスキューと非単調ウォールクロックのバグ (Clock Skew & Non-Monotonic Wall-Clock Bugs)](#クロックスキューと非単調ウォールクロックのバグ-clock-skew-non-monotonic-wall-clock-bugs)
- [イベントループ枯渇と非同期スレッドのブロッキング (Event Loop Starvation & Blocking Async Threads)](#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads)
- [キューベース負荷平準化パターン（Queue-Based Load Leveling） (Queue-Based Load Leveling Pattern)](#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern)
- [優先度キューパターン（Priority Queue） (Priority Queue Pattern)](#優先度キューパターンpriority-queue-priority-queue-pattern)
- [シーケンシャルコンボイパターン（Sequential Convoy） (Sequential Convoy Pattern)](#シーケンシャルコンボイパターンsequential-convoy-sequential-convoy-pattern)
- [スケジューラー・エージェント・スーパーバイザーパターン (Scheduler Agent Supervisor Pattern)](#スケジューラーエージェントスーパーバイザーパターン-scheduler-agent-supervisor-pattern)

---

## バルクヘッド分離パターン（Bulkhead） (Bulkhead Isolation Pattern)

下流サービスごとにコネクションプール・スレッドプール・並列実行枠を分離し、1つの外部API遅延や障害が共有リソースを枯渇させて無関係な機能まで巻き込むのを防ぐ設計。

**プロンプト例:**

```text
外部HTTPクライアントにバルクヘッド分離を適用し、PDF生成・Stripe・メール送信ごとに独立したコネクションプールと並列数セマフォを設けて、PDF遅延が決済APIを圧迫しないようにしてください。
```

**タグ:** `backend` `resilience` `concurrency`

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [カスケード過負荷障害（ドミノ崩壊）](../devops/failure-modes-and-anti-patterns.md#カスケード過負荷障害ドミノ崩壊-cascading-overload-failure-domino-collapse)

---

## ジッター付き指数バックオフ (Exponential Backoff with Jitter)

一時障害のリトライ間隔を指数関数的に伸ばしつつランダムな揺らぎ（ジッター）を加えることで、復旧直後の下流サービスに同時リトライの波（サンダリングハード）が殺到するのを防ぐ手法。

**プロンプト例:**

```text
一時的な5xx・ネットワークエラー向けにフルジッター付き指数バックオフ（初期200ms、上限10秒、最大4回）のリトライヘルパーを実装し、`Retry-After` を尊重して4xxは即失敗させてください。
```

**タグ:** `backend` `resilience` `distributed-systems`

**関連用語:** [リトライバジェット（Retry Budget）](./concurrency-resilience.md#リトライバジェットretry-budget-retry-budget) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [べき等性](./api-design.md#べき等性-idempotency) · [耐障害WebSocketクライアント](../frontend/state-and-data-fetching.md#耐障害websocketクライアント-resilient-websocket-client) · [フォールトインジェクションダブル](../testing/test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double) · [LLMフォールバックチェーン](../ai-engineering/llm-integration.md#llmフォールバックチェーン-llm-fallback-chain)

---

## バックプレッシャー (Backpressure)

有界バッファやプル型ストリーム、一時停止シグナルで下流の処理限界を上流へ伝え、生産者の速度を抑えることでメモリ無制限増加やOOMクラッシュを防ぐフロー制御。

**プロンプト例:**

```text
Webhook取り込みパイプラインに上限500件の有界チャネルによるバックプレッシャーを導入し、DB書き込みが追いつかない場合はストリーム読み取りを一時停止するかHTTP 503を返すようにしてください。
```

**タグ:** `backend` `concurrency` `streaming` `resilience`

**関連用語:** [定数メモリ・ストリーミングI/O](./concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [USEメソッド（Utilization・Saturation・Errors）](../devops/observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [Horizontal Pod Autoscaler（HPA）](../devops/containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing) · [gRPCトランスポート・メッセージサイズ・ストリーム強化](../security/hardening-and-supply-chain.md#grpcトランスポートメッセージサイズストリーム強化-grpc-transport-message-size-stream-hardening) · [Good/Bad二状態UDP輻輳制御](../game-dev/networking.md#goodbad二状態udp輻輳制御-binary-goodbad-mode-udp-congestion-control) · [リングバッファ・イベントキューと統合（Coalescing）](../game-dev/engine-architecture.md#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing)

---

## グレースフルシャットダウン (Graceful Shutdown)

`SIGTERM`/`SIGINT` 受信時にReadinessを失敗状態へ切り替え、新規受付を停止して処理中リクエストを期限内に完了させてからDB・ブローカー接続を安全に閉じる終了処理。

**プロンプト例:**

```text
`SIGTERM`/`SIGINT` のグレースフルシャットダウンを実装してください。`/readyz` を即座に異常状態にし、新規HTTP接続とキュー取得を停止して最大25秒間インフライト処理の完了を待ってからPostgresとRedisプールを閉じてください。
```

**タグ:** `backend` `resilience` `lifecycle`

**関連用語:** [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [コネクションプーリング](./database-modeling.md#コネクションプーリング-connection-pooling) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [レディネスプローブ](../devops/containers-and-orchestration.md#レディネスプローブ-readiness-probe) · [Pod Disruption Budget（PDB）](../devops/containers-and-orchestration.md#pod-disruption-budgetpdb-pod-disruption-budget-pdb) · [ローリングアップデート](../devops/deployment-and-release.md#ローリングアップデート-rolling-update) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [Pod終了とエンドポイント切り離しの競合状態](../devops/failure-modes-and-anti-patterns.md#pod終了とエンドポイント切り離しの競合状態-pod-termination-endpoint-drain-race-condition) · [PodDisruptionBudget（PDB）ドレインデッドロック](../devops/failure-modes-and-anti-patterns.md#poddisruptionbudgetpdbドレインデッドロック-poddisruptionbudget-pdb-drain-deadlock) · [ステートレス・シェアナッシングプロセス設計](../devops/containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [低速起動・非使い捨てプロセスアンチパターン](../devops/failure-modes-and-anti-patterns.md#低速起動非使い捨てプロセスアンチパターン-slow-startup-non-disposable-process-anti-pattern) · [自動ティアダウン](../testing/reliability-and-test-quality.md#自動ティアダウン-automated-teardown)

---

## ロードシェディング（負荷制限・間引き） (Load Shedding)

飽和しきい値を超えた際にサーバー入口で余剰または低優先度リクエストを意図的に早期拒否（HTTP 503）し、重要トラフィックの健全なレイテンシと生存性を守る過負荷対策。

**プロンプト例:**

```text
イベントループ遅延と同時実行数を監視する優先度付きロードシェディングミドルウェアを追加し、過負荷時は低優先度の分析・検索リクエストをHTTP 503で早期拒否して決済エンドポイントの余力を守ってください。
```

**タグ:** `backend` `resilience` `scalability`

**関連用語:** [適応型同時実行数制限（Adaptive Concurrency Limiting）](./concurrency-resilience.md#適応型同時実行数制限adaptive-concurrency-limiting-adaptive-concurrency-limiting) · [レート制限](./api-design.md#レート制限-rate-limiting) · [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [Horizontal Pod Autoscaler（HPA）](../devops/containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [4つのゴールデンシグナル](../devops/observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing) · [カスケード過負荷障害（ドミノ崩壊）](../devops/failure-modes-and-anti-patterns.md#カスケード過負荷障害ドミノ崩壊-cascading-overload-failure-domino-collapse) · [クライアント側アダプティブスロットリング](../devops/observability-and-sre.md#クライアント側アダプティブスロットリング-client-side-adaptive-throttling) · [リクエスト重要度ティアと優先度ベース負荷制限](../devops/observability-and-sre.md#リクエスト重要度ティアと優先度ベース負荷制限-request-criticality-tiers-priority-shedding)

---

## 分散ロックとフェンシングトークン (Distributed Lock & Fencing Tokens)

複数レプリカ間の排他制御をTTL付きリースロックで行いつつ、単調増加するフェンシングトークンをストレージ側で検証してGC停止後の期限切れ保持者による不正更新を防ぐ手法。

**プロンプト例:**

```text
月次請求バッチを分散ロック（所有者トークンと自動延長付きリース）で保護し、単調増加するフェンシングトークンを台帳書き込み層で検証して古いロック保持者の更新を拒否してください。
```

**タグ:** `backend` `concurrency` `distributed-systems`

**関連用語:** [リーダー選出（Leader Election）](./concurrency-resilience.md#リーダー選出leader-election-leader-election) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [スティッキーセッション・ローカルディスク状態結合（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#スティッキーセッションローカルディスク状態結合アンチパターン-sticky-session-local-disk-state-coupling-anti-pattern)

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

**関連用語:** [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [リトライバジェット（Retry Budget）](./concurrency-resilience.md#リトライバジェットretry-budget-retry-budget) · [リクエストキャンセル（AbortController）](../frontend/state-and-data-fetching.md#リクエストキャンセルabortcontroller-request-cancellation-abortcontroller) · [分散トレーシング](../devops/observability-and-sre.md#分散トレーシング-distributed-tracing) · [相関ID伝播](../devops/observability-and-sre.md#相関id伝播-correlation-id-propagation) · [gRPCトランスポート・メッセージサイズ・ストリーム強化](../security/hardening-and-supply-chain.md#grpcトランスポートメッセージサイズストリーム強化-grpc-transport-message-size-stream-hardening) · [エージェント労力スケーリング予算（Effort-Scaling Budget）](../ai-engineering/agent-workflows.md#エージェント労力スケーリング予算effort-scaling-budget-agent-effort-scaling-budget)

---

## リトライバジェット（Retry Budget） (Retry Budget)

スライディングウィンドウ内の全体リクエストに対するリトライ割合を上限（例：10〜20%）で制限し、全クライアントの同時リトライによる負荷増幅（リトライストーム）を防ぐ制御。

**プロンプト例:**

```text
サービス間HTTPクライアントにスライディングウィンドウ方式のリトライバジェットを追加し、直近リクエストの15%（低トラフィック時の最低枠を除く）を超えたらリトライを停止して即失敗させてください。
```

**タグ:** `backend` `resilience` `distributed-systems`

**関連用語:** [ジッター付き指数バックオフ](./concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [準安定障害（メタステーブル障害）とリトライ増幅](../devops/failure-modes-and-anti-patterns.md#準安定障害メタステーブル障害とリトライ増幅-metastable-failure-retry-amplification) · [カスケード過負荷障害（ドミノ崩壊）](../devops/failure-modes-and-anti-patterns.md#カスケード過負荷障害ドミノ崩壊-cascading-overload-failure-domino-collapse) · [クライアント側アダプティブスロットリング](../devops/observability-and-sre.md#クライアント側アダプティブスロットリング-client-side-adaptive-throttling)

---

## ヘッジリクエスト（Hedged Requests） (Hedged Requests)

べき等な参照処理で最初のリクエストがp95レイテンシ閾値内に返らない場合、別レプリカへ予備リクエストを追加送信して先着結果を採用・他方をキャンセルし、p99テールレイテンシを劇的に削減する手法。

**プロンプト例:**

```text
読み取り専用検索クライアントにヘッジリクエストを実装してください。80ms（p95）以内に応答がなければ別レプリカへ予備リクエストを送り、先着レスポンスを返して遅い方をキャンセルしてください。
```

**タグ:** `backend` `resilience` `performance` `distributed-systems`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [リトライバジェット（Retry Budget）](./concurrency-resilience.md#リトライバジェットretry-budget-retry-budget) · [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency)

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

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [Backend for Frontend（BFF）](./api-design.md#backend-for-frontendbff-backend-for-frontend-bff) · [キャッシュアサイド（遅延読み込み）](./system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [フィーチャーフラグ](../devops/deployment-and-release.md#フィーチャーフラグ-feature-flags) · [カオスエンジニアリング](../devops/observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [LLMフォールバックチェーン](../ai-engineering/llm-integration.md#llmフォールバックチェーン-llm-fallback-chain) · [グレー障害（部分的・非対称劣化）](../devops/failure-modes-and-anti-patterns.md#グレー障害部分的非対称劣化-grey-failure-partial-asymmetric-degradation) · [推論エフォート調整（Reasoning Effort Tuning）](../ai-engineering/llm-integration.md#推論エフォート調整reasoning-effort-tuning-reasoning-effort-tuning)

---

## リーダー選出（Leader Election） (Leader Election)

複数レプリカ間でTTL更新付きリース（Kubernetes Lease・etcd・Redis・Postgres等）により単一のアクティブリーダーを選出し、定期バッチの重複実行防止と自動フェイルオーバーを実現する仕組み。

**プロンプト例:**

```text
請求スケジューラサービスにPostgreSQLリーステーブル（TTL 15秒、5秒ごとハートビート更新）を用いたリーダー選出を実装し、単一レプリカのみがジョブ実行し障害時は自動引き継ぎされるようにしてください。
```

**タグ:** `backend` `distributed-systems` `concurrency`

**関連用語:** [分散ロックとフェンシングトークン](./concurrency-resilience.md#分散ロックとフェンシングトークン-distributed-lock-fencing-tokens) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [Podアンチアフィニティ](../devops/containers-and-orchestration.md#podアンチアフィニティ-pod-anti-affinity) · [宣言的リコンシリエーションループ](../devops/deployment-and-release.md#宣言的リコンシリエーションループ-declarative-reconciliation-loop)

---

## 適応型同時実行数制限（Adaptive Concurrency Limiting） (Adaptive Concurrency Limiting)

静的なレート上限ではなく、リトルの法則に基づくAIMD・Vegas・Gradientアルゴリズムでリアルタイムのレイテンシ変化から最大同時実行数を動的調整し、過負荷を防ぐ制御手法。

**プロンプト例:**

```text
最小RTTと現在RTTを比較するAIMD/Gradient方式の適応型同時実行数制限ミドルウェアを実装し、健全時は上限を緩やかに引き上げ、キュー遅延急増時は急速に引き下げて503を返すようにしてください。
```

**タグ:** `backend` `resilience` `performance`

**関連用語:** [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [レート制限](./api-design.md#レート制限-rate-limiting) · [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [クライアント側アダプティブスロットリング](../devops/observability-and-sre.md#クライアント側アダプティブスロットリング-client-side-adaptive-throttling) · [Good/Bad二状態UDP輻輳制御](../game-dev/networking.md#goodbad二状態udp輻輳制御-binary-goodbad-mode-udp-congestion-control)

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

## スプリットブレインと古いリーダーの書き込み (Split-Brain & Stale Leader Writes)

ネットワーク分断や長時間GC停止により2つのノードが同時にリーダーまたは排他リース保持者と誤認し、競合する書き込みでデータを破壊する分散障害。ストレージ側で単調増加フェンシングトークンを検証して防ぐ。

**プロンプト例:**

```text
課金スケジューラのリーダーをスプリットブレイン対策で堅牢化してください。etcdのリース取得時に単調増加するepochを発行し、`epoch < current_epoch` のDB更新をすべて拒否する条件を追加してください。
```

**タグ:** `backend` `distributed-systems` `concurrency` `failure-mode`

**関連用語:** [リーダー選出（Leader Election）](./concurrency-resilience.md#リーダー選出leader-election-leader-election) · [分散ロックとフェンシングトークン](./concurrency-resilience.md#分散ロックとフェンシングトークン-distributed-lock-fencing-tokens) · [楽観的ロック](./database-modeling.md#楽観的ロック-optimistic-locking) · [カオスエンジニアリング](../devops/observability-and-sre.md#カオスエンジニアリング-chaos-engineering)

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

**関連用語:** [分散ロックとフェンシングトークン](./concurrency-resilience.md#分散ロックとフェンシングトークン-distributed-lock-fencing-tokens) · [タイムアウトとデッドライン伝播](./concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [フェイククロック／決定論的時刻制御](../testing/test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [べき等バックグラウンドジョブとチェックポイント再開](./concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing) · [クロックスキューと証明書サイレント失効クリフ](../devops/failure-modes-and-anti-patterns.md#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff) · [時刻・カレンダー境界フレーク](../testing/failure-modes-and-anti-patterns.md#時刻カレンダー境界フレーク-clock-calendar-boundary-flakiness)

---

## イベントループ枯渇と非同期スレッドのブロッキング (Event Loop Starvation & Blocking Async Threads)

Node.js・Python `asyncio`・Tokio などの協調的非同期ランタイム上で同期I/O・巨大JSON解析・CPU集約的な暗号化や圧縮を直接実行し、同一ワーカー上の全リクエストやタイマー、ヘルスプローブを凍結させるアンチパターン。

**プロンプト例:**

```text
Node.js APIのイベントループ枯渇を監査してください。PDF生成・`zlib` 圧縮・bcryptハッシュ化を上限付き `worker_threads` プールへオフロードし、`monitorEventLoopDelay` のp99遅延をPrometheusメトリクスとして公開してください。
```

**タグ:** `backend` `concurrency` `performance` `anti-pattern`

**関連用語:** [有界ワーカープール（セマフォ並列制御）](./concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [構造化同時実行（Structured Concurrency）](./concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [定数メモリ・ストリーミングI/O](./concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [ReDoS対策と有界正規表現](../security/hardening-and-supply-chain.md#redos対策と有界正規表現-redos-prevention-bounded-regex) · [CFS CPUスロットリング](../devops/failure-modes-and-anti-patterns.md#cfs-cpuスロットリング-cfs-cpu-throttling) · [Livenessプローブのデススパイラル（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#livenessプローブのデススパイラルアンチパターン-liveness-probe-death-spiral-anti-pattern)

---

## キューベース負荷平準化パターン（Queue-Based Load Leveling） (Queue-Based Load Leveling Pattern)

バースト的なトラフィックを発生させるプロデューサーと固定容量のバックエンドの間に永続キューを緩衝材として挟み、ワーカーが安定した持続可能な速度で処理することで下流DBの過負荷を防ぐパターン。

**プロンプト例:**

```text
キューベース負荷平準化でWebhook受信エンドポイントとPostgres書き込みを疎結合化してください。検証済みペイロードをSQSへ投入して即座にHTTP 202を返し、秒間200件に制限したワーカープールで安定消化してください。
```

**タグ:** `backend` `resilience` `event-driven` `scalability`

**関連用語:** [バックプレッシャー](./concurrency-resilience.md#バックプレッシャー-backpressure) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [優先度キューパターン（Priority Queue）](./concurrency-resilience.md#優先度キューパターンpriority-queue-priority-queue-pattern) · [Horizontal Pod Autoscaler（HPA）](../devops/containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [カスケード過負荷障害（ドミノ崩壊）](../devops/failure-modes-and-anti-patterns.md#カスケード過負荷障害ドミノ崩壊-cascading-overload-failure-domino-collapse) · [リングバッファ・イベントキューと統合（Coalescing）](../game-dev/engine-architecture.md#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing)

---

## 優先度キューパターン（Priority Queue） (Priority Queue Pattern)

優先度別の複数キューや重み付きポーリングを用いて高SLA・低遅延要件のジョブを低優先バッチ処理より先に実行し、最低枠確保やエイジングで低優先タスクの飢餓も防ぐパターン。

**プロンプト例:**

```text
単一の通知キューを優先度キューパターンで分割してください。OTPや不正検知アラートを `notifications-high`、マーケティング要約を `notifications-low` へ振り分け、80/20の重み付きポーリングで飢餓を防ぎつつSLAを守ってください。
```

**タグ:** `backend` `concurrency` `resilience` `event-driven`

**関連用語:** [キューベース負荷平準化パターン（Queue-Based Load Leveling）](./concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern) · [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [ヘッドオブライン（HoL）ブロッキング](./concurrency-resilience.md#ヘッドオブラインholブロッキング-head-of-line-hol-blocking) · [ロードシェディング（負荷制限・間引き）](./concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [バルクヘッド分離パターン（Bulkhead）](./concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [リクエスト重要度ティアと優先度ベース負荷制限](../devops/observability-and-sre.md#リクエスト重要度ティアと優先度ベース負荷制限-request-criticality-tiers-priority-shedding) · [プライオリティ・アキュムレータ（帯域上限レプリケーション）](../game-dev/networking.md#プライオリティアキュムレータ帯域上限レプリケーション-priority-accumulator-bandwidth-capped-replication)

---

## シーケンシャルコンボイパターン（Sequential Convoy） (Sequential Convoy Pattern)

エンティティIDやセッションキー単位でキューをパーティショニングし、関連メッセージ群は厳密なFIFO順序で直列処理しつつ、無関係なキー同士は競合コンシューマー間で水平並列処理するパターン。

**プロンプト例:**

```text
口座元帳イベントにシーケンシャルコンボイパターンを実装してください。Kafkaメッセージを `account_id` でパーティショニングし、同一口座内の残高遷移は厳密に順序保証しつつ他口座の処理をブロックしないようにしてください。
```

**タグ:** `backend` `concurrency` `event-driven` `distributed-systems`

**関連用語:** [競合コンシューマーパターン（Competing Consumers）](./system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [順序逆転イベント配信と古い状態の上書き](./system-architecture.md#順序逆転イベント配信と古い状態の上書き-out-of-order-event-delivery-stale-overwrite) · [ヘッドオブライン（HoL）ブロッキング](./concurrency-resilience.md#ヘッドオブラインholブロッキング-head-of-line-hol-blocking) · [ホットパーティション（キー偏り）ボトルネック](./database-modeling.md#ホットパーティションキー偏りボトルネック-hot-partition-key-skew-bottleneck) · [べき等バックグラウンドジョブとチェックポイント再開](./concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)

---

## スケジューラー・エージェント・スーパーバイザーパターン (Scheduler Agent Supervisor Pattern)

不安定なリモートサービスを跨ぐ複数ステップ処理を、状態管理と手順発行を担うスケジューラー、リトライ付きで実行するエージェント、停滞・タイムアウトを検知し復旧や補償を起動するスーパーバイザーの3役割へ分離するパターン。

**プロンプト例:**

```text
複数ベンダー連携のプロビジョニング処理をスケジューラー・エージェント・スーパーバイザーパターンで再設計してください。スケジューラーでステップ状態を永続化し、べき等なエージェントが上限付きリトライを実行し、スーパーバイザーがタイムアウト検知時に再投入またはロールバックを起動してください。
```

**タグ:** `backend` `resilience` `distributed-systems` `architecture`

**関連用語:** [Sagaパターン（オーケストレーション＆コレオグラフィ）](./system-architecture.md#sagaパターンオーケストレーションコレオグラフィ-saga-pattern-orchestration-choreography) · [ジッター付き指数バックオフ](./concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [べき等バックグラウンドジョブとチェックポイント再開](./concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing) · [デッドレターキュー（DLQ）](./system-architecture.md#デッドレターキューdlq-dead-letter-queue-dlq) · [タイムアウトとデッドライン伝播](./concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation)
