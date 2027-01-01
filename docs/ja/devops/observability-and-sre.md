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
- [OpenTelemetry（OTel）計装 (OpenTelemetry (OTel) Instrumentation)](#opentelemetryotel計装-opentelemetry-otel-instrumentation)
- [相関ID伝播 (Correlation ID Propagation)](#相関id伝播-correlation-id-propagation)
- [サービスレベル指標（SLI） (Service Level Indicator (SLI))](#サービスレベル指標sli-service-level-indicator-sli)
- [サービスレベル目標（SLO） (Service Level Objective (SLO))](#サービスレベル目標slo-service-level-objective-slo)
- [エラーバジェット (Error Budget)](#エラーバジェット-error-budget)
- [マルチウィンドウ・バーンレートアラート (Multi-Window Burn-Rate Alerting)](#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting)
- [REDメソッド（Rate・Errors・Duration） (RED Method (Rate, Errors, Duration))](#redメソッドrateerrorsduration-red-method-rate-errors-duration)
- [USEメソッド（Utilization・Saturation・Errors） (USE Method (Utilization, Saturation, Errors))](#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors)
- [4つのゴールデンシグナル (Four Golden Signals)](#4つのゴールデンシグナル-four-golden-signals)
- [レイテンシヒストグラム分位点（p50/p95/p99） (Latency Histogram Percentiles (p50/p95/p99))](#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99)
- [高カーディナリティメトリクス対策 (High-Cardinality Metric Guardrails)](#高カーディナリティメトリクス対策-high-cardinality-metric-guardrails)
- [テールベース・ヘッドベースサンプリング (Tail-Based & Head-Based Sampling)](#テールベースヘッドベースサンプリング-tail-based-head-based-sampling)
- [外形監視（シンセティックモニタリング） (Synthetic Monitoring)](#外形監視シンセティックモニタリング-synthetic-monitoring)
- [デッドマンズスイッチ（ウォッチドッグアラート） (Dead Man's Switch (Watchdog Alert))](#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert)
- [カオスエンジニアリング (Chaos Engineering)](#カオスエンジニアリング-chaos-engineering)
- [ランブック自動化 (Actionable Runbook Automation)](#ランブック自動化-actionable-runbook-automation)
- [症状ベースアラート（ブラックボックス／ホワイトボックス分離） (Symptom-Based Alerting (Black-Box vs. White-Box))](#症状ベースアラートブラックボックスホワイトボックス分離-symptom-based-alerting-black-box-vs-white-box)
- [クライアント側アダプティブスロットリング (Client-Side Adaptive Throttling)](#クライアント側アダプティブスロットリング-client-side-adaptive-throttling)
- [リクエスト重要度ティアと優先度ベース負荷制限 (Request Criticality Tiers & Priority Shedding)](#リクエスト重要度ティアと優先度ベース負荷制限-request-criticality-tiers-priority-shedding)
- [eBPFカーネルレベル可観測性とネットワーキング (eBPF Kernel-Level Observability & Networking)](#ebpfカーネルレベル可観測性とネットワーキング-ebpf-kernel-level-observability-networking)
- [エラーバジェットポリシーと自動リリース凍結ゲート (Error Budget Policy & Automated Release Freeze)](#エラーバジェットポリシーと自動リリース凍結ゲート-error-budget-policy-automated-release-freeze)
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

**関連用語:** [相関ID伝播](./observability-and-sre.md#相関id伝播-correlation-id-propagation) · [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs)

---

## 分散トレーシング (Distributed Tracing)

W3C `traceparent` ヘッダーを用いてAPIゲートウェイ・マイクロサービス・メッセージキュー・DBをまたぐ1リクエストの経路をスパンツリーとして可視化し、サービス間の遅延ボトルネックを特定する手法。

**プロンプト例:**

```text
HTTPハンドラ、Kafkaプロデューサー/コンシューマー、PostgreSQLクエリにW3C Trace Context伝播を伴う分散トレーシング（Distributed Tracing）を計装し、決済処理のエンドツーエンド遅延を1トレースで可視化してください。
```

**タグ:** `devops` `observability` `tracing` `microservices`

**関連用語:** [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [相関ID伝播](./observability-and-sre.md#相関id伝播-correlation-id-propagation) · [テールベース・ヘッドベースサンプリング](./observability-and-sre.md#テールベースヘッドベースサンプリング-tail-based-head-based-sampling) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [トラジェクトリ評価（実行軌跡評価）](../ai-engineering/evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [本番トレース評価フライホイール（Production-Trace Eval Flywheel）](../ai-engineering/evaluation-and-guardrails.md#本番トレース評価フライホイールproduction-trace-eval-flywheel-production-trace-eval-flywheel)

---

## OpenTelemetry（OTel）計装 (OpenTelemetry (OTel) Instrumentation)

ベンダー中立のOpenTelemetry SDKとOTLPエクスポーターでトレース・メトリクス・ログを相関付けてOTel Collectorへ送信し、監視ベンダーロックインを回避する標準計装方式。

**プロンプト例:**

```text
アプリ起動前にOpenTelemetry計装（`@opentelemetry/sdk-node`）を初期化し、OTLP/gRPC経由でOTel Collectorサイドカーへトレースとメトリクスを送信し、`service.name`・`service.version`・`deployment.environment` を付与してください。
```

**タグ:** `devops` `observability` `opentelemetry` `telemetry`

**関連用語:** [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [構造化ロギング](./observability-and-sre.md#構造化ロギング-structured-logging) · [テールベース・ヘッドベースサンプリング](./observability-and-sre.md#テールベースヘッドベースサンプリング-tail-based-head-based-sampling) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [本番トレース評価フライホイール（Production-Trace Eval Flywheel）](../ai-engineering/evaluation-and-guardrails.md#本番トレース評価フライホイールproduction-trace-eval-flywheel-production-trace-eval-flywheel) · [Long Animation Frames（LoAF）API](../frontend/performance.md#long-animation-framesloafapi-long-animation-frames-loaf-api)

---

## 相関ID伝播 (Correlation ID Propagation)

エッジで生成または受信した不変のリクエスト識別子（`X-Request-ID` / `traceparent`）を全アウトバウンドHTTP通信・非同期ジョブ・ログへ伝播させ、複数サービスをまたぐ障害調査を容易にするパターン。

**プロンプト例:**

```text
相関ID伝播（Correlation ID Propagation）のExpressミドルウェアを実装してください。受信した `X-Request-ID` を引き継ぐかUUIDv7を生成してレスポンスヘッダーへ返し、AsyncLocalStorage経由で全ログ・外部 `fetch`・BullMQジョブへ伝播させてください。
```

**タグ:** `devops` `observability` `logging` `tracing`

**関連用語:** [構造化ロギング](./observability-and-sre.md#構造化ロギング-structured-logging) · [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability)

---

## サービスレベル指標（SLI） (Service Level Indicator (SLI))

ユーザー体験に直結する「正常イベント数 ÷ 有効総イベント数」（非5xx率や300ms未満完了率など）の定量的比率。SLOを客観的に評価するための入力値となる。

**プロンプト例:**

```text
APIゲートウェイ向けにPromQLでサービスレベル指標（SLI）を定義してください。4xxクライアントエラーを除いた可用性SLIと、300ms以内に完了したリクエスト比率のレイテンシSLIを作成してください。
```

**タグ:** `devops` `sre` `observability` `metrics`

**関連用語:** [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [エラーバジェット](./observability-and-sre.md#エラーバジェット-error-budget) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [初回トークン到達時間（TTFT）](../ai-engineering/llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft)

---

## サービスレベル目標（SLO） (Service Level Objective (SLO))

特定のローリング期間（例：過去30日間で可用性99.9%）においてSLIが満たすべき信頼性目標値。開発速度とシステム信頼性のバランスを取るための合意基準となる。

**プロンプト例:**

```text
決済サービス向けに30日間可用性99.9%およびレイテンシ99%（250ms未満）のサービスレベル目標（SLO）をOpenSLO/Sloth仕様で定義し、PrometheusのRecording Rulesを生成してください。
```

**タグ:** `devops` `sre` `reliability` `governance`

**関連用語:** [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [エラーバジェット](./observability-and-sre.md#エラーバジェット-error-budget) · [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [エージェント労力スケーリング予算（Effort-Scaling Budget）](../ai-engineering/agent-workflows.md#エージェント労力スケーリング予算effort-scaling-budget-agent-effort-scaling-budget) · [しきい値テスト（スレッショルドテスト）](../testing/reliability-and-test-quality.md#しきい値テストスレッショルドテスト-threshold-test)

---

## エラーバジェット (Error Budget)

`100% - SLO` で算出される許容可能な障害枠（99.9%なら月間約43.2分）。残高に応じて機能リリースを進めるか信頼性改善へ注力するかをデータ駆動で判断するための運用指標。

**プロンプト例:**

```text
99.9% SLOから30日間の残りエラーバジェット（Error Budget）を算出するGrafanaパネルとCIリリースゲートを追加し、残高が10%を下回ったらホットフィックス以外の本番デプロイをブロックしてください。
```

**タグ:** `devops` `sre` `reliability` `release`

**関連用語:** [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback)

---

## マルチウィンドウ・バーンレートアラート (Multi-Window Burn-Rate Alerting)

短期・長期の2つの時間窓の両方でエラーバジェットの消費速度（バーンレート）が閾値を超えた場合のみオンコール通知することで、アラート疲れを抑えつつ重大障害を即座に検知する手法。

**プロンプト例:**

```text
Google SREのマルチウィンドウ・バーンレートアラート（Multi-Window Burn-Rate Alerting）をPrometheusルールで実装してください。1時間窓と5分窓の両方で14.4倍超過ならP1ページング、3日窓と6時間窓で1倍超過ならチケット起票にしてください。
```

**タグ:** `devops` `sre` `alerting` `observability`

**関連用語:** [エラーバジェット](./observability-and-sre.md#エラーバジェット-error-budget) · [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert)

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

**関連用語:** [REDメソッド（Rate・Errors・Duration）](./observability-and-sre.md#redメソッドrateerrorsduration-red-method-rate-errors-duration) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [リソースリクエストとリミット](./containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure) · [ストレス／ブレークポイントテスト](../testing/reliability-and-test-quality.md#ストレスブレークポイントテスト-stress-breakpoint-testing)

---

## 4つのゴールデンシグナル (Four Golden Signals)

Google SREが定義する監視の4大指標—レイテンシ（Latency）・トラフィック（Traffic）・エラー（Errors）・サチュレーション（Saturation）。分散システムの健全性を最小限の指標で網羅的に把握できる。

**プロンプト例:**

```text
APIの健全性を一望できる4つのゴールデンシグナル（Four Golden Signals）のGrafanaダッシュボードを作成してください。成功・失敗別のp50/p95/p99レイテンシ、RPS、5xxエラー率、DBプール・CPU飽和度を含めてください。
```

**タグ:** `devops` `observability` `sre` `metrics`

**関連用語:** [REDメソッド（Rate・Errors・Duration）](./observability-and-sre.md#redメソッドrateerrorsduration-red-method-rate-errors-duration) · [USEメソッド（Utilization・Saturation・Errors）](./observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing)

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

**関連用語:** [レイテンシヒストグラム分位点（p50/p95/p99）](./observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99) · [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [無制限エージェントファンアウト（コスト爆発）](../ai-engineering/failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion)

---

## テールベース・ヘッドベースサンプリング (Tail-Based & Head-Based Sampling)

大規模環境でのオブザーバビリティコストを抑えるため、正常なトレースは一定割合で間引きつつ、エラーや高遅延の異常トレースをOTel Collector等で100%保持するサンプリング戦略。

**プロンプト例:**

```text
OpenTelemetry Collectorに `tail_sampling` プロセッサを構成し、`status_code = ERROR` またはレイテンシ1秒超のトレースは100%保持し、正常かつ高速なトレースは5%のみ確率サンプリングしてください。
```

**タグ:** `devops` `observability` `tracing` `cost-optimization`

**関連用語:** [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation)

---

## 外形監視（シンセティックモニタリング） (Synthetic Monitoring)

複数の地理リージョンからログイン・検索・決済などの重要ユーザージャーニーを定期的に自動実行し、トラフィックの少ない時間帯でも障害やDNS異常・TLS証明書切れを即座に検知する手法。

**プロンプト例:**

```text
2リージョンから5分ごとに実行するPlaywright外形監視（Synthetic Monitoring）プローブを作成し、TLS有効性と読み取り専用ログイン・APIヘルスフローを検証してメトリクスをPrometheusへ送信してください。
```

**タグ:** `devops` `observability` `reliability` `testing`

**関連用語:** [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [正常性エンドポイント監視パターン（Health Endpoint Monitoring）](../backend/api-design.md#正常性エンドポイント監視パターンhealth-endpoint-monitoring-health-endpoint-monitoring-pattern) · [ブロードスタックテスト](../testing/test-architecture.md#ブロードスタックテスト-broad-stack-test)

---

## デッドマンズスイッチ（ウォッチドッグアラート） (Dead Man's Switch (Watchdog Alert))

Alertmanagerから外部サービスへ常に発火し続けるハートビートを送信し、通知が途絶えた際にアラートを上げることで監視基盤自体のサイレント障害や定期バッチの未実行を検知する仕組み。

**プロンプト例:**

```text
Prometheusに `expr: vector(1)` のウォッチドッグ（Dead Man's Switch）アラートを追加し、Alertmanagerから5分ごとに外部エンドポイントへハートビート送信する設定と、夜間バックアップCronJob完了時の死活通知を実装してください。
```

**タグ:** `devops` `sre` `alerting` `reliability`

**関連用語:** [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [外形監視（シンセティックモニタリング）](./observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring)

---

## カオスエンジニアリング (Chaos Engineering)

影響範囲と自動中止条件を厳密に制限したうえで、Pod強制終了・ネットワーク遅延・ゾーン障害などの障害注入実験を仮説ベースで実施し、本番障害前に耐障害設計の実効性を検証する手法。

**プロンプト例:**

```text
staging環境向けにChaos Meshの `NetworkChaos` と `PodChaos` によるカオスエンジニアリング（Chaos Engineering）実験を定義してください。Redisへ250msの遅延注入とAPI Pod 1台の停止を行い、決済SLOが99.5%を下回ったら自動中止するようにしてください。
```

**タグ:** `devops` `sre` `resilience` `testing`

**関連用語:** [Pod Disruption Budget（PDB）](./containers-and-orchestration.md#pod-disruption-budgetpdb-pod-disruption-budget-pdb) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback) · [フォールトインジェクションダブル](../testing/test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double) · [ソーク（耐久）テスト](../testing/reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing)

---

## ランブック自動化 (Actionable Runbook Automation)

すべてのページングアラートにバージョン管理されたランブックを紐付け、具体的な診断クエリ・判断フロー・べき等な復旧スクリプトを整備することで、深夜のオンコール対応を迅速かつ安全に標準化するプラクティス。

**プロンプト例:**

```text
全Prometheusアラートルールに有効な `annotations.runbook_url` を必須化するCIチェックを追加し、`HighCheckout5xxBurnRate` 向けに具体的な `kubectl`/PromQL診断コマンドと安全なロールバックスクリプトを含むランブックを作成してください。
```

**タグ:** `devops` `sre` `incident-response` `automation`

**関連用語:** [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback)

---

## 症状ベースアラート（ブラックボックス／ホワイトボックス分離） (Symptom-Based Alerting (Black-Box vs. White-Box))

オンコール通知はユーザー影響として現れる症状（5xx急増・SLOレイテンシ超過・外形監視失敗）のみに限定し、CPU使用率やキュー長などのホワイトボックス原因指標はダッシュボードと原因調査専用に分離する監視設計。

**プロンプト例:**

```text
症状ベースアラート（Symptom-Based Alerting）の原則でPrometheusアラートルールを監査してください。CPUやディスクI/Oのページングアラートを診断用パネルへ移し、決済SLOに紐づく外形監視失敗とHTTP 5xx/p99遅延の症状アラートへ置き換えてください。
```

**タグ:** `devops` `sre` `alerting` `observability`

**関連用語:** [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [外形監視（シンセティックモニタリング）](./observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring) · [アラート疲れとフラッピング（アンチパターン）](./failure-modes-and-anti-patterns.md#アラート疲れとフラッピングアンチパターン-alert-fatigue-flapping-alerts-anti-pattern) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite)

---

## クライアント側アダプティブスロットリング (Client-Side Adaptive Throttling)

クライアント自身がスライディングウィンドウ内の送信数と成功受理数の比率を監視し、バックエンド拒否率が上昇した際にローカルで確率的にリクエストを間引く（`max(0, (requests - K * accepts) / (requests + 1))`）ことで、過負荷サーバーの拒否処理負荷を断つ過負荷防御手法。

**プロンプト例:**

```text
Go/TypeScriptのRPCクライアントラッパーにGoogle SRE式のクライアント側アダプティブスロットリング（Client-Side Adaptive Throttling、`K = 2`、2分ウィンドウ）を実装し、バックエンド拒否率上昇時にローカルでトラフィックを間引くようにしてください。
```

**タグ:** `devops` `sre` `resilience` `overload-protection`

**関連用語:** [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [リトライバジェット（Retry Budget）](../backend/concurrency-resilience.md#リトライバジェットretry-budget-retry-budget) · [ジッター付き指数バックオフ](../backend/concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [適応型同時実行数制限（Adaptive Concurrency Limiting）](../backend/concurrency-resilience.md#適応型同時実行数制限adaptive-concurrency-limiting-adaptive-concurrency-limiting) · [準安定障害（メタステーブル障害）とリトライ増幅](./failure-modes-and-anti-patterns.md#準安定障害メタステーブル障害とリトライ増幅-metastable-failure-retry-amplification) · [Good/Bad二状態UDP輻輳制御](../game-dev/networking.md#goodbad二状態udp輻輳制御-binary-goodbad-mode-udp-congestion-control)

---

## リクエスト重要度ティアと優先度ベース負荷制限 (Request Criticality Tiers & Priority Shedding)

全リクエストに明確な重要度レベル（`CRITICAL_PLUS`・`CRITICAL`・`SHEDDABLE_PLUS`・`SHEDDABLE`）を付与してRPCヘッダーで伝播させ、過負荷時にゲートウェイやサービスが低優先度トラフィックから段階的に遮断する設計。

**プロンプト例:**

```text
APIゲートウェイとgRPCインターセプターにリクエスト重要度ティア（Request Criticality Tiers、`X-Request-Criticality` ヘッダー）の伝播を追加し、過負荷時に決済トラフィックより先に `SHEDDABLE` な分析・バッチ通信を落とす設定を実装してください。
```

**タグ:** `devops` `sre` `resilience` `traffic-management`

**関連用語:** [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [クライアント側アダプティブスロットリング](./observability-and-sre.md#クライアント側アダプティブスロットリング-client-side-adaptive-throttling) · [優先度キューパターン（Priority Queue）](../backend/concurrency-resilience.md#優先度キューパターンpriority-queue-priority-queue-pattern) · [プライオリティ・アキュムレータ（帯域上限レプリケーション）](../game-dev/networking.md#プライオリティアキュムレータ帯域上限レプリケーション-priority-accumulator-bandwidth-capped-replication)

---

## eBPFカーネルレベル可観測性とネットワーキング (eBPF Kernel-Level Observability & Networking)

Linuxカーネル内のフック（kprobes・tracepoints・ソケットフィルタ）で検証済みサンドボックスプログラムを実行し、サイドカー不要・コード変更なしでL4/L7テレメトリ収集、継続的プロファイリング、高速CNIルーティングを実現する技術。

**プロンプト例:**

```text
KubernetesクラスタにCilium HubbleとOpenTelemetry eBPF計装（Beyla）を導入し、サイドカーを注入せずにeBPFカーネルレベル可観測性（eBPF Kernel-Level Observability）でHTTP/gRPCのREDメトリクス・DNS失敗・Pod間フローを可視化してください。
```

**タグ:** `devops` `observability` `networking` `linux`

**関連用語:** [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [Kubernetes NetworkPolicy](./containers-and-orchestration.md#kubernetes-networkpolicy) · [サイドカーパターン](./containers-and-orchestration.md#サイドカーパターン-sidecar-pattern) · [ゼロトラストサービス間ネットワーキング](../security/hardening-and-supply-chain.md#ゼロトラストサービス間ネットワーキング-zero-trust-service-to-service-networking) · [SeccompとLinuxケーパビリティ削除](../security/hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping)

---

## エラーバジェットポリシーと自動リリース凍結ゲート (Error Budget Policy & Automated Release Freeze)

SLOのエラーバジェット枯渇時の運用ルールを明文化・自動化し、残余バジェットが尽きたら信頼性が回復するまでCI/CDで通常機能リリースを自動凍結し、P0のセキュリティ修正と信頼性改善のみ許可する仕組み。

**プロンプト例:**

```text
本番デプロイ前にPrometheusの28日間SLO残余バジェットを照会するエラーバジェットポリシーゲート（Error Budget Policy Gate）をCI/CDへ実装し、残量 `<= 0%` の場合は承認済み `reliability-fix` または `security-hotfix` ラベルがないPRのリリースを自動ブロックしてください。
```

**タグ:** `devops` `sre` `slo` `release-management`

**関連用語:** [エラーバジェット](./observability-and-sre.md#エラーバジェット-error-budget) · [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [デプロイ環境承認ゲート](./ci-cd-pipelines.md#デプロイ環境承認ゲート-deployment-environment-approval-gate) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard) · [フレーキーテスト隔離（Quarantine）](../testing/reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine)

---

## 自動バックアップリストア検証（データ整合性訓練） (Automated Backup Restore Verification (Data Integrity Drill))

本番スナップショットとWALアーカイブを隔離された一時環境へ定期自動リストアし、レコード件数やチェックサムの不変条件とRTO（目標復旧時間）を継続検証することで、いざという時の復元失敗を防ぐSRE実践。

**プロンプト例:**

```text
自動バックアップリストア検証（Automated Backup Restore Verification）用の週次Kubernetes `CronJob` を作成してください。最新PostgreSQL PITRスナップショットを隔離ネームスペースへ復元し、スキーマ・台帳チェックサム検証とRTOメトリクス出力、失敗時アラートを実装してください。
```

**タグ:** `devops` `sre` `data-integrity` `disaster-recovery`

**関連用語:** [カオスエンジニアリング](./observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [ランブック自動化](./observability-and-sre.md#ランブック自動化-actionable-runbook-automation) · [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [水平シャーディングパターン](../backend/database-modeling.md#水平シャーディングパターン-horizontal-sharding-pattern) · [追記専用監査ログテーブル](../backend/database-modeling.md#追記専用監査ログテーブル-append-only-audit-log)

---

## ログストリーム分離（非バッファ `stdout`/`stderr` 出力） (Log-Stream Decoupling (Unbuffered `stdout`/`stderr`))

Twelve-Factor原則に従い、アプリ内でのローカルファイル出力やローテーションを廃してログを非バッファのイベントストリームとして `stdout`/`stderr` へ流し、収集・ルーティング・保管を実行基盤側へ完全分離する設計。

**プロンプト例:**

```text
Node.jsサービスから `winston-daily-rotate-file` とローカル `/var/log` 書き込みを削除し、ログストリーム分離（Log-Stream Decoupling）を適用してください。非バッファJSONログを `stdout` へ出力し、Fluent Bit DaemonSetでOpenSearchへ転送する構成にしてください。
```

**タグ:** `devops` `observability` `twelve-factor` `logging`

**関連用語:** [構造化ロギング](./observability-and-sre.md#構造化ロギング-structured-logging) · [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging)
