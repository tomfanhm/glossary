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

**関連用語:** [OpenTelemetry（OTel）計装](./observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [相関ID伝播](./observability-and-sre.md#相関id伝播-correlation-id-propagation) · [テールベース・ヘッドベースサンプリング](./observability-and-sre.md#テールベースヘッドベースサンプリング-tail-based-head-based-sampling) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [トラジェクトリ評価（実行軌跡評価）](../ai-engineering/evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation)

---

## OpenTelemetry（OTel）計装 (OpenTelemetry (OTel) Instrumentation)

ベンダー中立のOpenTelemetry SDKとOTLPエクスポーターでトレース・メトリクス・ログを相関付けてOTel Collectorへ送信し、監視ベンダーロックインを回避する標準計装方式。

**プロンプト例:**

```text
アプリ起動前にOpenTelemetry計装（`@opentelemetry/sdk-node`）を初期化し、OTLP/gRPC経由でOTel Collectorサイドカーへトレースとメトリクスを送信し、`service.name`・`service.version`・`deployment.environment` を付与してください。
```

**タグ:** `devops` `observability` `opentelemetry` `telemetry`

**関連用語:** [分散トレーシング](./observability-and-sre.md#分散トレーシング-distributed-tracing) · [構造化ロギング](./observability-and-sre.md#構造化ロギング-structured-logging) · [テールベース・ヘッドベースサンプリング](./observability-and-sre.md#テールベースヘッドベースサンプリング-tail-based-head-based-sampling) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [LLMトレーシングとスパン可観測性](../ai-engineering/evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability)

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

**関連用語:** [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [エラーバジェット](./observability-and-sre.md#エラーバジェット-error-budget) · [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting)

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

**関連用語:** [REDメソッド（Rate・Errors・Duration）](./observability-and-sre.md#redメソッドrateerrorsduration-red-method-rate-errors-duration) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [高カーディナリティメトリクス対策](./observability-and-sre.md#高カーディナリティメトリクス対策-high-cardinality-metric-guardrails) · [ソーク（耐久）テスト](../testing/reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing) · [初回トークン到達時間（TTFT）](../ai-engineering/llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft)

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

**関連用語:** [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite)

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
