---
title: "オブザーバビリティとSRE"
domain: devops
topic: observability-and-sre
lang: ja
tags:
  - devops
  - observability-and-sre
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/devops/observability-and-sre.md) | [繁體中文](../../zh-Hant/devops/observability-and-sre.md) | **日本語**

# オブザーバビリティとSRE

> **DevOps** — 大規模本番システムを安定運用するためのテレメトリ計装、分散トレーシング、SLO・エラーバジェット、バーンレートアラート、およびレジリエンス実践パターン。

## このページの用語

- [構造化ロギング (Structured Logging)](#構造化ロギング-structured-logging)
- [分散トレーシング (Distributed Tracing)](#分散トレーシング-distributed-tracing)
- [相関ID伝播 (Correlation ID Propagation)](#相関id伝播-correlation-id-propagation)
- [REDメソッド（Rate・Errors・Duration） (RED Method (Rate, Errors, Duration))](#redメソッドrateerrorsduration-red-method-rate-errors-duration)
- [USEメソッド（Utilization・Saturation・Errors） (USE Method (Utilization, Saturation, Errors))](#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors)
- [4つのゴールデンシグナル (Four Golden Signals)](#4つのゴールデンシグナル-four-golden-signals)
- [レイテンシヒストグラム分位点（p50/p95/p99） (Latency Histogram Percentiles (p50/p95/p99))](#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99)
- [高カーディナリティメトリクス対策 (High-Cardinality Metric Guardrails)](#高カーディナリティメトリクス対策-high-cardinality-metric-guardrails)
- [外形監視（シンセティックモニタリング） (Synthetic Monitoring)](#外形監視シンセティックモニタリング-synthetic-monitoring)
- [デッドマンズスイッチ（ウォッチドッグアラート） (Dead Man's Switch (Watchdog Alert))](#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert)
- [症状ベースアラート（ブラックボックス／ホワイトボックス分離） (Symptom-Based Alerting (Black-Box vs. White-Box))](#症状ベースアラートブラックボックスホワイトボックス分離-symptom-based-alerting-black-box-vs-white-box)
- [自動バックアップリストア検証（データ整合性訓練） (Automated Backup Restore Verification (Data Integrity Drill))](#自動バックアップリストア検証データ整合性訓練-automated-backup-restore-verification-data-integrity-drill)
- [ログストリーム分離（非バッファ `stdout`/`stderr` 出力） (Log-Stream Decoupling (Unbuffered `stdout`/`stderr`))](#ログストリーム分離非バッファ-stdoutstderr-出力-log-stream-decoupling-unbuffered-stdoutstderr)

---

## 構造化ロギング (Structured Logging)

自由形式の文字列ではなく一貫したトップレベル項目（`timestamp`、`level`、`service`、`trace_id` 等）を持つJSON形式でログを出力し、ログ基盤での高速な検索・集計・アラートを可能にする手法。

**プロンプト例:**

```text
`console.log` をPinoのJSON構造化ロギング（Structured Logging）に置き換え、AsyncLocalStorage経由で `trace_id`・`span_id`・`request_id` を自動付与しつつ `authorization` や `password` をマスクしてください。
```

**タグ:** `devops` `observability` `logging` `telemetry`

**関連用語:** [相関ID伝播](./observability-and-sre.md#相関id伝播-correlation-id-propagation) · [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs)

---

## 分散トレーシング (Distributed Tracing)

W3C `traceparent` ヘッダーを用いてAPIゲートウェイ・マイクロサービス・メッセージキュー・DBをまたぐ1リクエストの経路をスパンツリーとして可視化し、サービス間の遅延ボトルネックを特定する手法。

```mermaid
flowchart LR
  GW["API Gateway (TraceID: t1, Span 1)"] --> Auth["Auth Service (Span 2)"]
  GW --> Order["Order Service (Span 3)"]
  Order --> DB["Database Query (Span 4)"]
```

**プロンプト例:**

```text
HTTPハンドラ、Kafkaプロデューサー/コンシューマー、PostgreSQLクエリにW3C Trace Context伝播を伴う分散トレーシング（Distributed Tracing）を計装し、決済処理のエンドツーエンド遅延を1トレースで可視化してください。
```

**タグ:** `devops` `observability` `tracing` `microservices`

**関連用語:** [相関ID伝播](./observability-and-sre.md#相関id伝播-correlation-id-propagation) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [トラジェクトリ評価（実行軌跡評価）](../ai-engineering/evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [本番トレース評価フライホイール（Production-Trace Eval Flywheel）](../ai-engineering/evaluation-and-guardrails.md#本番トレース評価フライホイールproduction-trace-eval-flywheel-production-trace-eval-flywheel)

---

## 相関ID伝播 (Correlation ID Propagation)

エッジで生成または受信した不変のリクエスト識別子（`X-Request-ID` / `traceparent`）を全アウトバウンドHTTP通信・非同期ジョブ・ログへ伝播させ、複数サービスをまたぐ障害調査を容易にするパターン。

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Worker
  Client->>API: Request (X-Correlation-ID: req-99)
  API->>Worker: Job Payload (correlationId: req-99)
  Note over API,Worker: All logs tagged with req-99
```

**プロンプト例:**

```text
相関ID伝播（Correlation ID Propagation）のExpressミドルウェアを実装してください。受信した `X-Request-ID` を引き継ぐかUUIDv7を生成してレスポンスヘッダーへ返し、AsyncLocalStorage経由で全ログ・外部 `fetch`・BullMQジョブへ伝播させてください。
```

**タグ:** `devops` `observability` `logging` `tracing`

**関連用語:** [構造化ロギング](./observability-and-sre.md#構造化ロギング-structured-logging) · [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability)

---

## REDメソッド（Rate・Errors・Duration） (RED Method (Rate, Errors, Duration))

リクエスト駆動のマイクロサービス向けに、全エンドポイントでリクエスト率（Rate）・エラー率（Errors）・処理時間（Duration）の3指標を標準計測する計装フレームワーク。

**プロンプト例:**

```text
GoのgRPCサーバーにPrometheusのREDメソッド（RED Method）ミドルウェアを実装し、メソッド・ステータス別の `grpc_server_requests_total` と `grpc_server_request_duration_seconds` ヒストグラムを公開してください。
```

**タグ:** `devops` `observability` `metrics` `microservices`

**関連用語:** [USEメソッド（Utilization・Saturation・Errors）](./observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [レイテンシヒストグラム分位点（p50/p95/p99）](./observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99)

---

## USEメソッド（Utilization・Saturation・Errors） (USE Method (Utilization, Saturation, Errors))

CPU・メモリ・ディスクI/O・DBコネクションプール等の全リソースに対して、使用率（Utilization）・飽和度（Saturation）・エラー数（Errors）を確認しボトルネックを特定するインフラ診断手法。

**プロンプト例:**

```text
PostgreSQLとKubernetesノード向けにUSEメソッド（USE Method）に沿ったGrafanaダッシュボードを構成し、CPUランキュー飽和度、メモリ使用率、ディスクI/O待ち、コネクションプール枯渇エラーを可視化してください。
```

**タグ:** `devops` `observability` `metrics` `infrastructure`

**関連用語:** [REDメソッド（Rate・Errors・Duration）](./observability-and-sre.md#redメソッドrateerrorsduration-red-method-rate-errors-duration) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure) · [ストレス／ブレークポイントテスト](../testing/reliability-and-test-quality.md#ストレスブレークポイントテスト-stress-breakpoint-testing)

---

## 4つのゴールデンシグナル (Four Golden Signals)

Google SREが定義する監視の4大指標—レイテンシ（Latency）・トラフィック（Traffic）・エラー（Errors）・サチュレーション（Saturation）。分散システムの健全性を最小限の指標で網羅的に把握できる。

**プロンプト例:**

```text
APIの健全性を一望できる4つのゴールデンシグナル（Four Golden Signals）のGrafanaダッシュボードを作成してください。成功・失敗別のp50/p95/p99レイテンシ、RPS、5xxエラー率、DBプール・CPU飽和度を含めてください。
```

**タグ:** `devops` `observability` `sre` `metrics`

**関連用語:** [REDメソッド（Rate・Errors・Duration）](./observability-and-sre.md#redメソッドrateerrorsduration-red-method-rate-errors-duration) · [USEメソッド（Utilization・Saturation・Errors）](./observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing)

---

## レイテンシヒストグラム分位点（p50/p95/p99） (Latency Histogram Percentiles (p50/p95/p99))

平均値の代わりに複数レプリカ間で集約可能なPrometheusヒストグラム（またはネイティブ指数ヒストグラム）で応答時間を計測し、テールレイテンシ（p95/p99）を正確に算出する手法。

**プロンプト例:**

```text
平均レイテンシのGaugeをSLO境界に合わせたPrometheus `Histogram`（`[0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5]`）へ置き換え、`histogram_quantile(0.99, sum by (le, route) (rate(...[5m])))` クエリを作成してください。
```

**タグ:** `devops` `observability` `metrics` `performance`

**関連用語:** [REDメソッド（Rate・Errors・Duration）](./observability-and-sre.md#redメソッドrateerrorsduration-red-method-rate-errors-duration) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [高カーディナリティメトリクス対策](./observability-and-sre.md#高カーディナリティメトリクス対策-high-cardinality-metric-guardrails) · [ソーク（耐久）テスト](../testing/reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing) · [初回トークン到達時間（TTFT）](../ai-engineering/llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [しきい値テスト（スレッショルドテスト）](../testing/reliability-and-test-quality.md#しきい値テストスレッショルドテスト-threshold-test)

---

## 高カーディナリティメトリクス対策 (High-Cardinality Metric Guardrails)

`user_id` や生URL・IPアドレスなどの無制限な値をメトリクスラベルに含めないよう制限し、ルートを `/users/:id` へ正規化することでPrometheus/TSDBのメモリ枯渇とコスト爆発を防ぐ設計。

**プロンプト例:**

```text
高カーディナリティメトリクス対策（High-Cardinality Metric Guardrails）としてPrometheusメトリクスを監査してください。Expressのルートラベルを `/orders/:id` 形式に正規化し、`user_id` や `request_id` はメトリクスラベルから削除して構造化ログやトレース属性へ移してください。
```

**タグ:** `devops` `observability` `metrics` `performance`

**関連用語:** [レイテンシヒストグラム分位点（p50/p95/p99）](./observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99) · [無制限エージェントファンアウト（コスト爆発）](../ai-engineering/failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion)

---

## 外形監視（シンセティックモニタリング） (Synthetic Monitoring)

複数の地理リージョンからログイン・検索・決済などの重要ユーザージャーニーを定期的に自動実行し、トラフィックの少ない時間帯でも障害やDNS異常・TLS証明書切れを即座に検知する手法。

```mermaid
flowchart LR
  Probe["Scheduled Headless Probe"] -->|"Simulate Login & Checkout"| Prod["Production App"]
  Prod --> Assert{"Assertions Pass?"}
  Assert -->|Yes| Ok["Record Uptime"]
  Assert -->|No| Alert["Alert Before Users Notice"]
```

**プロンプト例:**

```text
2リージョンから5分ごとに実行するPlaywright外形監視（Synthetic Monitoring）プローブを作成し、TLS有効性と読み取り専用ログイン・APIヘルスフローを検証してメトリクスをPrometheusへ送信してください。
```

**タグ:** `devops` `observability` `reliability` `testing`

**関連用語:** [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [正常性エンドポイント監視パターン（Health Endpoint Monitoring）](../backend/api-design.md#正常性エンドポイント監視パターンhealth-endpoint-monitoring-health-endpoint-monitoring-pattern) · [ブロードスタックテスト](../testing/test-architecture.md#ブロードスタックテスト-broad-stack-test)

---

## デッドマンズスイッチ（ウォッチドッグアラート） (Dead Man's Switch (Watchdog Alert))

Alertmanagerから外部サービスへ常に発火し続けるハートビートを送信し、通知が途絶えた際にアラートを上げることで監視基盤自体のサイレント障害や定期バッチの未実行を検知する仕組み。

```mermaid
flowchart LR
  Job["Scheduled Cron / Monitor"] -->|"Periodic Heartbeat"| Watch["Watchdog Service"]
  Watch --> Check{"Heartbeat Received in Window?"}
  Check -->|Yes| Reset["Reset Timer"]
  Check -->|No| Page["Fire Missing-Heartbeat Alert!"]
```

**プロンプト例:**

```text
Prometheusに `expr: vector(1)` のウォッチドッグ（Dead Man's Switch）アラートを追加し、Alertmanagerから5分ごとに外部エンドポイントへハートビート送信する設定と、夜間バックアップCronJob完了時の死活通知を実装してください。
```

**タグ:** `devops` `sre` `alerting` `reliability`

**関連用語:** [外形監視（シンセティックモニタリング）](./observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring)

---

## 症状ベースアラート（ブラックボックス／ホワイトボックス分離） (Symptom-Based Alerting (Black-Box vs. White-Box))

オンコール通知はユーザー影響として現れる症状（5xx急増・SLOレイテンシ超過・外形監視失敗）のみに限定し、CPU使用率やキュー長などのホワイトボックス原因指標はダッシュボードと原因調査専用に分離する監視設計。

**プロンプト例:**

```text
症状ベースアラート（Symptom-Based Alerting）の原則でPrometheusアラートルールを監査してください。CPUやディスクI/Oのページングアラートを診断用パネルへ移し、決済SLOに紐づく外形監視失敗とHTTP 5xx/p99遅延の症状アラートへ置き換えてください。
```

**タグ:** `devops` `sre` `alerting` `observability`

**関連用語:** [外形監視（シンセティックモニタリング）](./observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring) · [アラート疲れとフラッピング（アンチパターン）](./failure-modes-and-anti-patterns.md#アラート疲れとフラッピングアンチパターン-alert-fatigue-flapping-alerts-anti-pattern) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite)

---

## 自動バックアップリストア検証（データ整合性訓練） (Automated Backup Restore Verification (Data Integrity Drill))

本番スナップショットとWALアーカイブを隔離された一時環境へ定期自動リストアし、レコード件数やチェックサムの不変条件とRTO（目標復旧時間）を継続検証することで、いざという時の復元失敗を防ぐSRE実践。

```mermaid
flowchart LR
  Backup[("Latest Backup")] --> Ephemeral["Restore to Ephemeral DB"]
  Ephemeral --> Check["Run Row Count & Integrity Queries"]
  Check -->|Pass| Destroy["Tear Down & Log Success"]
  Check -->|Fail| Alert["Alert Ops Immediately"]
```

**プロンプト例:**

```text
自動バックアップリストア検証（Automated Backup Restore Verification）用の週次Kubernetes `CronJob` を作成してください。最新PostgreSQL PITRスナップショットを隔離ネームスペースへ復元し、スキーマ・台帳チェックサム検証とRTOメトリクス出力、失敗時アラートを実装してください。
```

**タグ:** `devops` `sre` `data-integrity` `disaster-recovery`

**関連用語:** [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [追記専用監査ログテーブル](../backend/database-modeling.md#追記専用監査ログテーブル-append-only-audit-log)

---

## ログストリーム分離（非バッファ `stdout`/`stderr` 出力） (Log-Stream Decoupling (Unbuffered `stdout`/`stderr`))

Twelve-Factor原則に従い、アプリ内でのローカルファイル出力やローテーションを廃してログを非バッファのイベントストリームとして `stdout`/`stderr` へ流し、収集・ルーティング・保管を実行基盤側へ完全分離する設計。

**プロンプト例:**

```text
Node.jsサービスから `winston-daily-rotate-file` とローカル `/var/log` 書き込みを削除し、ログストリーム分離（Log-Stream Decoupling）を適用してください。非バッファJSONログを `stdout` へ出力し、Fluent Bit DaemonSetでOpenSearchへ転送する構成にしてください。
```

**タグ:** `devops` `observability` `twelve-factor` `logging`

**関連用語:** [構造化ロギング](./observability-and-sre.md#構造化ロギング-structured-logging) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging)
