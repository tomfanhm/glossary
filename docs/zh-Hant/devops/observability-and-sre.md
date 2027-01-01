---
title: "可觀測性與網站可靠性工程（SRE）"
domain: devops
topic: observability-and-sre
lang: zh-Hant
tags:
  - devops
  - observability-and-sre
---

[← 返回詞彙表索引](../README.md) · [English](../../en/devops/observability-and-sre.md) | **繁體中文** | [日本語](../../ja/devops/observability-and-sre.md)

# 可觀測性與網站可靠性工程（SRE）

> **DevOps 與維運** — 大規模正式系統必備的遙測埋點、分散式追蹤、SLO 錯誤預算、燃燒率告警與韌性維運實踐。

## 本頁術語

- [結構化日誌 (Structured Logging)](#結構化日誌-structured-logging)
- [分散式追蹤 (Distributed Tracing)](#分散式追蹤-distributed-tracing)
- [OpenTelemetry（OTel）遙測埋點 (OpenTelemetry (OTel) Instrumentation)](#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation)
- [關聯 ID 傳遞 (Correlation ID Propagation)](#關聯-id-傳遞-correlation-id-propagation)
- [服務水準指標（SLI） (Service Level Indicator (SLI))](#服務水準指標sli-service-level-indicator-sli)
- [服務水準目標（SLO） (Service Level Objective (SLO))](#服務水準目標slo-service-level-objective-slo)
- [錯誤預算 (Error Budget)](#錯誤預算-error-budget)
- [多視窗燃燒率告警 (Multi-Window Burn-Rate Alerting)](#多視窗燃燒率告警-multi-window-burn-rate-alerting)
- [RED 監控方法論（請求率、錯誤率、延遲） (RED Method (Rate, Errors, Duration))](#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration)
- [USE 監控方法論（使用率、飽和度、錯誤） (USE Method (Utilization, Saturation, Errors))](#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors)
- [四大黃金訊號 (Four Golden Signals)](#四大黃金訊號-four-golden-signals)
- [延遲直方圖百分位數（p50/p95/p99） (Latency Histogram Percentiles (p50/p95/p99))](#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99)
- [高基數指標防護 (High-Cardinality Metric Guardrails)](#高基數指標防護-high-cardinality-metric-guardrails)
- [尾部與頭部採樣策略 (Tail-Based & Head-Based Sampling)](#尾部與頭部採樣策略-tail-based-head-based-sampling)
- [合成監控（主動撥測） (Synthetic Monitoring)](#合成監控主動撥測-synthetic-monitoring)
- [失能開關告警（看門狗告警） (Dead Man's Switch (Watchdog Alert))](#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert)
- [混沌工程 (Chaos Engineering)](#混沌工程-chaos-engineering)
- [可執行事故手冊自動化 (Actionable Runbook Automation)](#可執行事故手冊自動化-actionable-runbook-automation)
- [症狀導向告警（黑箱與白箱監控分工） (Symptom-Based Alerting (Black-Box vs. White-Box))](#症狀導向告警黑箱與白箱監控分工-symptom-based-alerting-black-box-vs-white-box)
- [用戶端自適應節流 (Client-Side Adaptive Throttling)](#用戶端自適應節流-client-side-adaptive-throttling)
- [請求關鍵度分級與優先權降載 (Request Criticality Tiers & Priority Shedding)](#請求關鍵度分級與優先權降載-request-criticality-tiers-priority-shedding)
- [eBPF 核心層可觀測性與網路加速 (eBPF Kernel-Level Observability & Networking)](#ebpf-核心層可觀測性與網路加速-ebpf-kernel-level-observability-networking)
- [錯誤預算政策與自動化發布凍結閘道 (Error Budget Policy & Automated Release Freeze)](#錯誤預算政策與自動化發布凍結閘道-error-budget-policy-automated-release-freeze)
- [自動化備份還原驗證（資料完整性演練） (Automated Backup Restore Verification (Data Integrity Drill))](#自動化備份還原驗證資料完整性演練-automated-backup-restore-verification-data-integrity-drill)
- [日誌串流解耦（無緩衝 `stdout`/`stderr` 輸出） (Log-Stream Decoupling (Unbuffered `stdout`/`stderr`))](#日誌串流解耦無緩衝-stdoutstderr-輸出-log-stream-decoupling-unbuffered-stdoutstderr)

---

## 結構化日誌 (Structured Logging)

以固定頂層欄位（如 `timestamp`、`level`、`service`、`trace_id`、`duration_ms`）輸出機器可解析的 JSON 日誌而非純文字字串，讓日誌平台能精準索引、篩選與觸發告警。

**Prompt 範例:**

```text
請將所有 `console.log` 替換為 Pino 的 JSON 結構化日誌（Structured Logging），透過 AsyncLocalStorage 自動注入 `trace_id`、`span_id`、`request_id` 與 `user_id`，並遮蔽 `authorization` 與 `password` 欄位。
```

**標籤:** `devops` `observability` `logging` `telemetry`

**相關術語:** [關聯 ID 傳遞](./observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation) · [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [OpenTelemetry（OTel）遙測埋點](./observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [問題詳情格式（RFC 9457）](../backend/api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs)

---

## 分散式追蹤 (Distributed Tracing)

透過 W3C `traceparent` 標頭將單一使用者請求在 API 閘道、微服務、訊息佇列與資料庫間的完整路徑記錄為階層式 Span 樹狀結構，精準定位跨服務延遲瓶頸。

**Prompt 範例:**

```text
請為 HTTP 處理器、Kafka 生產者/消費者與 PostgreSQL 查詢加上分散式追蹤（Distributed Tracing）與 W3C Trace Context 傳遞，讓單筆追蹤即可視覺化端到端結帳延遲。
```

**標籤:** `devops` `observability` `tracing` `microservices`

**相關術語:** [OpenTelemetry（OTel）遙測埋點](./observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [關聯 ID 傳遞](./observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation) · [尾部與頭部採樣策略](./observability-and-sre.md#尾部與頭部採樣策略-tail-based-head-based-sampling) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [LLM 追蹤與跨度可觀測性](../ai-engineering/evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [執行軌跡評估](../ai-engineering/evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [線上追蹤評估飛輪（Production-Trace Eval Flywheel）](../ai-engineering/evaluation-and-guardrails.md#線上追蹤評估飛輪production-trace-eval-flywheel-production-trace-eval-flywheel)

---

## OpenTelemetry（OTel）遙測埋點 (OpenTelemetry (OTel) Instrumentation)

採用中立標準的 OpenTelemetry SDK 與 OTLP 匯出器統一收集關聯的追蹤、指標與日誌並送往 OTel Collector，徹底避免被單一商業監控廠商綁定。

**Prompt 範例:**

```text
請在應用程式載入前初始化 OpenTelemetry 遙測埋點（`@opentelemetry/sdk-node`），透過 OTLP/gRPC 將追蹤與指標匯出至 OTel Collector 邊車，並標記 `service.name`、`service.version` 與 `deployment.environment` 資源屬性。
```

**標籤:** `devops` `observability` `opentelemetry` `telemetry`

**相關術語:** [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [結構化日誌](./observability-and-sre.md#結構化日誌-structured-logging) · [尾部與頭部採樣策略](./observability-and-sre.md#尾部與頭部採樣策略-tail-based-head-based-sampling) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [LLM 追蹤與跨度可觀測性](../ai-engineering/evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [線上追蹤評估飛輪（Production-Trace Eval Flywheel）](../ai-engineering/evaluation-and-guardrails.md#線上追蹤評估飛輪production-trace-eval-flywheel-production-trace-eval-flywheel) · [長動畫影格（LoAF）API](../frontend/performance.md#長動畫影格loafapi-long-animation-frames-loaf-api)

---

## 關聯 ID 傳遞 (Correlation ID Propagation)

在系統邊緣產生或接收不可變的請求識別碼（如 `X-Request-ID` 或 `traceparent`），並沿所有外呼 HTTP 請求、非同步任務與日誌全程傳遞，快速串聯跨節點除錯脈絡。

**Prompt 範例:**

```text
請撰寫 Express 中介軟體實作關聯 ID 傳遞（Correlation ID Propagation）：沿用傳入的 `X-Request-ID` 或產生 UUIDv7、回寫於回應標頭、綁定至 AsyncLocalStorage 供所有日誌輸出，並轉發至外呼 `fetch` 與 BullMQ 任務。
```

**標籤:** `devops` `observability` `logging` `tracing`

**相關術語:** [結構化日誌](./observability-and-sre.md#結構化日誌-structured-logging) · [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [問題詳情格式（RFC 9457）](../backend/api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [LLM 追蹤與跨度可觀測性](../ai-engineering/evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability)

---

## 服務水準指標（SLI） (Service Level Indicator (SLI))

從使用者視角出發的量化比率指標（良好事件數除以有效總事件數，如非 5xx 請求比率或 300ms 內完成比率），作為衡量服務品質與計算 SLO 的客觀數學基礎。

**Prompt 範例:**

```text
請為 API 閘道撰寫 PromQL 服務水準指標（SLI）：包含可用性 SLI（排除 4xx 客戶端錯誤後的正常請求比率）與延遲 SLI（300ms 內完成的請求佔比）。
```

**標籤:** `devops` `sre` `observability` `metrics`

**相關術語:** [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [錯誤預算](./observability-and-sre.md#錯誤預算-error-budget) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [首字延遲時間（TTFT）](../ai-engineering/llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft)

---

## 服務水準目標（SLO） (Service Level Objective (SLO))

針對特定滾動時間視窗訂定的 SLI 達標門檻（例如過去 30 天可用性達 99.9%），用來在功能開發速度與系統可靠性之間建立團隊共識與客觀治理標準。

**Prompt 範例:**

```text
請撰寫 OpenSLO/Sloth 規格檔定義結帳服務的服務水準目標（SLO）：30 天滾動可用性 99.9% 與 99% 請求延遲低於 250ms，並自動產出對應的 Prometheus Recording Rules。
```

**標籤:** `devops` `sre` `reliability` `governance`

**相關術語:** [服務水準指標（SLI）](./observability-and-sre.md#服務水準指標sli-service-level-indicator-sli) · [錯誤預算](./observability-and-sre.md#錯誤預算-error-budget) · [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [代理投入度分級預算（Effort-Scaling Budget）](../ai-engineering/agent-workflows.md#代理投入度分級預算effort-scaling-budget-agent-effort-scaling-budget) · [門檻測試（品質閘門）](../testing/reliability-and-test-quality.md#門檻測試品質閘門-threshold-test)

---

## 錯誤預算 (Error Budget)

由 `100% - SLO` 換算出的可容許不可用額度（例如 99.9% SLO 對應每月約 43.2 分鐘），作為數據驅動的發佈決策依據：預算充足時加速上線，耗盡時凍結新功能並優先修復穩定性。

**Prompt 範例:**

```text
請建立 Grafana 儀表板面板與 CI 發佈閘道來追蹤錯誤預算（Error Budget）：依據 99.9% SLO 計算 30 天剩餘預算，當剩餘預算低於 10% 時自動阻擋非緊急修復的正式環境部署。
```

**標籤:** `devops` `sre` `reliability` `release`

**相關術語:** [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback)

---

## 多視窗燃燒率告警 (Multi-Window Burn-Rate Alerting)

同時檢查短時間與長時間雙視窗，僅在兩者皆確認錯誤預算正高速消耗（如 5 分鐘與 1 小時燃燒率皆超過 14.4 倍）時才呼叫值班人員，既能快速抓出真實事故又能大幅減少誤報疲勞。

**Prompt 範例:**

```text
請撰寫符合 Google SRE 規範的多視窗燃燒率告警（Multi-Window Burn-Rate Alerting）Prometheus 規則：1 小時與 5 分鐘燃燒率同時超過 14.4 倍時觸發 P1 呼叫，3 天與 6 小時同時超過 1 倍時建立工單告警。
```

**標籤:** `devops` `sre` `alerting` `observability`

**相關術語:** [錯誤預算](./observability-and-sre.md#錯誤預算-error-budget) · [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert)

---

## RED 監控方法論（請求率、錯誤率、延遲） (RED Method (Rate, Errors, Duration))

專為請求驅動的微服務設計的核心埋點框架，針對每個端點統一追蹤三大關鍵指標：每秒請求率（Rate）、失敗錯誤率（Errors）與請求耗時分佈（Duration）。

**Prompt 範例:**

```text
請為 Go gRPC 伺服器撰寫 Prometheus RED 監控中介軟體（RED Method），匯出依方法與狀態碼區分的 `grpc_server_requests_total` 計數器以及 `grpc_server_request_duration_seconds` 延遲直方圖。
```

**標籤:** `devops` `observability` `metrics` `microservices`

**相關術語:** [USE 監控方法論（使用率、飽和度、錯誤）](./observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [延遲直方圖百分位數（p50/p95/p99）](./observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99)

---

## USE 監控方法論（使用率、飽和度、錯誤） (USE Method (Utilization, Saturation, Errors))

以底層資源為核心的效能排查框架，針對 CPU、記憶體、磁碟 I/O 與連線池等每個資源系統性地檢視使用率（Utilization）、排隊飽和度（Saturation）與硬體/資源錯誤（Errors）。

**Prompt 範例:**

```text
請依循 USE 監控方法論（USE Method）為 PostgreSQL 與 Kubernetes 節點設計 Grafana 儀表板，視覺化呈現 CPU 執行佇列飽和度、記憶體使用率、磁碟 I/O 等待與連線池逾時錯誤。
```

**標籤:** `devops` `observability` `metrics` `infrastructure`

**相關術語:** [RED 監控方法論（請求率、錯誤率、延遲）](./observability-and-sre.md#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [資源請求與上限](./containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure) · [壓力與崩潰點測試](../testing/reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing)

---

## 四大黃金訊號 (Four Golden Signals)

Google SRE 提出的最精簡且全面的監控維度：延遲（Latency）、流量（Traffic）、錯誤（Errors）與飽和度（Saturation），能快速掌握任何面向使用者系統的健康全貌。

**Prompt 範例:**

```text
請為 API 建立整合式 Grafana 總覽儀表板，完整呈現四大黃金訊號（Four Golden Signals）：區分成功與失敗的 p50/p95/p99 延遲、每秒流量（RPS）、5xx 錯誤率，以及資料庫連線池與 CPU 飽和度。
```

**標籤:** `devops` `observability` `sre` `metrics`

**相關術語:** [RED 監控方法論（請求率、錯誤率、延遲）](./observability-and-sre.md#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration) · [USE 監控方法論（使用率、飽和度、錯誤）](./observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [服務水準指標（SLI）](./observability-and-sre.md#服務水準指標sli-service-level-indicator-sli) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing)

---

## 延遲直方圖百分位數（p50/p95/p99） (Latency Histogram Percentiles (p50/p95/p99))

使用可跨多副本聚合的 Prometheus 直方圖（或原生指數直方圖）取代失真的平均值來記錄延遲，準確計算跨節點的長尾延遲（p95/p99）。

**Prompt 範例:**

```text
請將平均延遲 Gauge 改為對齊 SLO 區間的 Prometheus `Histogram`（buckets 設為 `[0.01, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5]`），並撰寫 `histogram_quantile(0.99, sum by (le, route) (rate(...[5m])))` 查詢式計算長尾延遲。
```

**標籤:** `devops` `observability` `metrics` `performance`

**相關術語:** [RED 監控方法論（請求率、錯誤率、延遲）](./observability-and-sre.md#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [高基數指標防護](./observability-and-sre.md#高基數指標防護-high-cardinality-metric-guardrails) · [浸泡（耐久）測試](../testing/reliability-and-test-quality.md#浸泡耐久測試-soak-endurance-testing) · [首字延遲時間（TTFT）](../ai-engineering/llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [門檻測試（品質閘門）](../testing/reliability-and-test-quality.md#門檻測試品質閘門-threshold-test)

---

## 高基數指標防護 (High-Cardinality Metric Guardrails)

禁止將無界限欄位（如 `user_id`、含 ID 的原始網址或 IP 位址）放入時序資料庫的指標標籤中，並將路由正規化為 `/users/:id` 樣板，防止 Prometheus 記憶體暴增與監控帳單失控。

**Prompt 範例:**

```text
請針對高基數指標防護（High-Cardinality Metric Guardrails）稽核我們的 Prometheus 指標：將 Express 路由標籤正規化為參數樣板（`/orders/:id`）、移除指標中的 `user_id` 與 `request_id` 標籤，並改存於結構化日誌與追蹤屬性。
```

**標籤:** `devops` `observability` `metrics` `performance`

**相關術語:** [延遲直方圖百分位數（p50/p95/p99）](./observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99) · [OpenTelemetry（OTel）遙測埋點](./observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [無界代理扇出與成本暴衝](../ai-engineering/failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion)

---

## 尾部與頭部採樣策略 (Tail-Based & Head-Based Sampling)

在大流量環境中透過入口端頭部採樣或 OTel Collector 尾部採樣來大幅壓低遙測儲存成本，同時確保 100% 保留所有含錯誤或高延遲異常的完整追蹤資料。

**Prompt 範例:**

```text
請設定 OpenTelemetry Collector 的尾部採樣（`tail_sampling`）處理器：100% 保留 `status_code = ERROR` 或延遲超過 1 秒的異常追蹤，其餘正常快速請求則以 5% 機率採樣。
```

**標籤:** `devops` `observability` `tracing` `cost-optimization`

**相關術語:** [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [OpenTelemetry（OTel）遙測埋點](./observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation)

---

## 合成監控（主動撥測） (Synthetic Monitoring)

從多個地理區域定期自動執行關鍵使用者流程（如登入、搜尋、結帳），即使在離峰零流量時段也能主動發現服務中斷、DNS 異常或 TLS 憑證過期。

**Prompt 範例:**

```text
請建立合成監控（Synthetic Monitoring）排程任務：每 5 分鐘從兩個區域執行 Playwright 探測腳本，驗證 TLS 憑證有效性與唯讀登入/API 健康流程，並將結果與延遲指標推送至監控系統。
```

**標籤:** `devops` `observability` `reliability` `testing`

**相關術語:** [服務水準指標（SLI）](./observability-and-sre.md#服務水準指標sli-service-level-indicator-sli) · [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite) · [健康端點監控模式（Health Endpoint Monitoring）](../backend/api-design.md#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern) · [寬堆疊測試](../testing/test-architecture.md#寬堆疊測試-broad-stack-test)

---

## 失能開關告警（看門狗告警） (Dead Man's Switch (Watchdog Alert))

由 Alertmanager 持續定期發送心跳訊號至獨立的外部接收端，一旦心跳中斷便立即觸發告警，用來偵測監控系統本身當機或排程備份靜默失敗的盲點。

**Prompt 範例:**

```text
請在 Prometheus 設定失能開關告警（Dead Man's Switch，`expr: vector(1)`），透過 Alertmanager 每 5 分鐘向外部監控端點發送心跳，並為每晚備份 CronJob 加上執行完成心跳回報。
```

**標籤:** `devops` `sre` `alerting` `reliability`

**相關術語:** [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [合成監控（主動撥測）](./observability-and-sre.md#合成監控主動撥測-synthetic-monitoring)

---

## 混沌工程 (Chaos Engineering)

在嚴格限制爆炸半徑與自動中止條件下，以假設驅動方式主動注入故障實驗（如隨機殺掉 Pod、注入網路延遲或模擬可用區斷網），在真實事故發生前驗證系統容錯機制是否有效。

**Prompt 範例:**

```text
請在 staging 環境建立 Chaos Mesh 的 `NetworkChaos` 與 `PodChaos` 混沌工程（Chaos Engineering）實驗：對 Redis 注入 250ms 延遲並隨機終止 1 個 API Pod，同時設定結帳 SLO 低於 99.5% 即自動中止實驗。
```

**標籤:** `devops` `sre` `resilience` `testing`

**相關術語:** [Pod 中斷預算（PDB）](./containers-and-orchestration.md#pod-中斷預算pdb-pod-disruption-budget-pdb) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker) · [優雅降級與回退策略](../backend/concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback) · [故障注入測試替身](../testing/test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double) · [浸泡（耐久）測試](../testing/reliability-and-test-quality.md#浸泡耐久測試-soak-endurance-testing)

---

## 可執行事故手冊自動化 (Actionable Runbook Automation)

將每一則值班告警直接連結至受版本控制的事故手冊（Runbook），內含精確的診斷查詢式、決策樹與具冪等性的修復腳本，讓任何值班工程師在凌晨三點也能迅速且安全地止血。

**Prompt 範例:**

```text
請在 CI 加入規則，強制每條 Prometheus 告警皆須附帶有效的 `annotations.runbook_url`，並為 `HighCheckout5xxBurnRate` 撰寫包含精確 `kubectl`/PromQL 排查指令與安全回滾腳本的自動化事故手冊（Runbook）。
```

**標籤:** `devops` `sre` `incident-response` `automation`

**相關術語:** [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback)

---

## 症狀導向告警（黑箱與白箱監控分工） (Symptom-Based Alerting (Black-Box vs. White-Box))

僅針對使用者可感知的異常症狀（如 5xx 錯誤率飆升、SLO 延遲超標、黑箱探測失敗）觸發值班告警，並將白箱內部成因指標（CPU、佇列深度、GC 暫停）保留給儀表板與根因排查。

**Prompt 範例:**

```text
請依症狀導向告警（Symptom-Based Alerting）原則審查我們的 Prometheus 告警規則：將 CPU 與磁碟 I/O 的值班告警改為非傳呼的診斷面板，並改以結帳 SLO 的黑箱探測與 HTTP 5xx/p99 延遲症狀作為值班告警條件。
```

**標籤:** `devops` `sre` `alerting` `observability`

**相關術語:** [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [合成監控（主動撥測）](./observability-and-sre.md#合成監控主動撥測-synthetic-monitoring) · [告警疲勞與告警抖動（反模式）](./failure-modes-and-anti-patterns.md#告警疲勞與告警抖動反模式-alert-fatigue-flapping-alerts-anti-pattern) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite)

---

## 用戶端自適應節流 (Client-Side Adaptive Throttling)

由用戶端在滑動視窗內追蹤自身請求數與後端成功接受數的比例，並依機率公式（`max(0, (requests - K * accepts) / (requests + 1))`）在本地主動丟棄超額請求，避免過載的後端持續耗費 CPU 拒絕流量。

**Prompt 範例:**

```text
請在我們的 Go/TypeScript RPC 用戶端封裝中實作 Google SRE 用戶端自適應節流（Client-Side Adaptive Throttling，設定 `K = 2` 與 2 分鐘滑動視窗），當後端拒絕率上升時於用戶端本地機率性丟棄超額請求。
```

**標籤:** `devops` `sre` `resilience` `overload-protection`

**相關術語:** [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [重試預算（Retry Budget）](../backend/concurrency-resilience.md#重試預算retry-budget-retry-budget) · [指數退避與隨機抖動](../backend/concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [自適應併發限制](../backend/concurrency-resilience.md#自適應併發限制-adaptive-concurrency-limiting) · [亞穩態失效與重試放大風暴](./failure-modes-and-anti-patterns.md#亞穩態失效與重試放大風暴-metastable-failure-retry-amplification) · [二元好壞模式 UDP 擁塞控制](../game-dev/networking.md#二元好壞模式-udp-擁塞控制-binary-goodbad-mode-udp-congestion-control)

---

## 請求關鍵度分級與優先權降載 (Request Criticality Tiers & Priority Shedding)

為每個請求標記明確的關鍵度等級（如 `CRITICAL_PLUS`、`CRITICAL`、`SHEDDABLE_PLUS`、`SHEDDABLE`）並沿 RPC 標頭全程傳遞，使閘道與後端服務在過載時優先丟棄低優先權流量以保全核心交易。

**Prompt 範例:**

```text
請在 API 閘道與 gRPC 攔截器加入請求關鍵度分級（Request Criticality Tiers，`X-Request-Criticality` 標頭），並設定 Envoy 與後端准入過濾器在過載時優先降載 `SHEDDABLE` 分析與批次請求，確保結帳流量不受影響。
```

**標籤:** `devops` `sre` `resilience` `traffic-management`

**相關術語:** [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [優雅降級與回退策略](../backend/concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [用戶端自適應節流](./observability-and-sre.md#用戶端自適應節流-client-side-adaptive-throttling) · [優先權佇列模式（Priority Queue）](../backend/concurrency-resilience.md#優先權佇列模式priority-queue-priority-queue-pattern) · [優先度累加器（頻寬上限狀態複製）](../game-dev/networking.md#優先度累加器頻寬上限狀態複製-priority-accumulator-bandwidth-capped-replication)

---

## eBPF 核心層可觀測性與網路加速 (eBPF Kernel-Level Observability & Networking)

在 Linux 核心的安全沙箱掛鉤點（kprobes、tracepoints、socket filters）直接執行經認證的 eBPF 程式，無需修改應用程式碼或注入邊車代理即可實現零侵入 L4/L7 遙測、持續效能剖析與高效能 CNI 路由。

**Prompt 範例:**

```text
請在 Kubernetes 叢集中設定 Cilium Hubble 與 OpenTelemetry eBPF 計裝（Beyla），以 eBPF 核心層可觀測性（eBPF Kernel-Level Observability）無需注入邊車即可收集跨 Pod 的 HTTP/gRPC RED 指標、DNS 解析失敗與 L3/L4 流量可視性。
```

**標籤:** `devops` `observability` `networking` `linux`

**相關術語:** [OpenTelemetry（OTel）遙測埋點](./observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [Kubernetes 網路原則](./containers-and-orchestration.md#kubernetes-網路原則-kubernetes-networkpolicy) · [邊車模式](./containers-and-orchestration.md#邊車模式-sidecar-pattern) · [零信任服務間網路（Zero-Trust Networking）](../security/hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping)

---

## 錯誤預算政策與自動化發布凍結閘道 (Error Budget Policy & Automated Release Freeze)

將 SLO 錯誤預算耗盡後的處理規則制度化並寫入程式：當剩餘預算歸零時，由 CI/CD 自動凍結非關鍵功能發布直到系統穩定，僅放行 P0 安全性修補與可靠性修復。

**Prompt 範例:**

```text
請在正式環境部署前加入錯誤預算政策閘道（Error Budget Policy Gate），查詢 Prometheus 28 天 SLO 剩餘錯誤預算；若剩餘預算 `<= 0%` 則自動阻擋功能發布，僅允許附帶已核准 `reliability-fix` 或 `security-hotfix` 標籤的 PR 通行。
```

**標籤:** `devops` `sre` `slo` `release-management`

**相關術語:** [錯誤預算](./observability-and-sre.md#錯誤預算-error-budget) · [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [部署環境核准閘道](./ci-cd-pipelines.md#部署環境核准閘道-deployment-environment-approval-gate) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [回歸測試護欄](../testing/reliability-and-test-quality.md#回歸測試護欄-regression-test-guard) · [不穩定測試隔離區](../testing/reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine)

---

## 自動化備份還原驗證（資料完整性演練） (Automated Backup Restore Verification (Data Integrity Drill))

定期將正式環境快照與 WAL 歸檔自動還原至隔離的臨時環境並執行資料列數與雜湊校驗，持續驗證備份可還原性並監控復原時間目標（RTO）退化，徹底杜絕「有備份卻無法還原」的假性安全感。

**Prompt 範例:**

```text
請建立每週執行的 Kubernetes `CronJob` 進行自動化備份還原驗證（Automated Backup Restore Verification）：將最新 PostgreSQL 時間點快照還原至隔離命名空間、執行結構與帳本雜湊不變量檢查、匯出還原耗時（RTO）指標，失敗時立即告警。
```

**標籤:** `devops` `sre` `data-integrity` `disaster-recovery`

**相關術語:** [混沌工程](./observability-and-sre.md#混沌工程-chaos-engineering) · [可執行事故手冊自動化](./observability-and-sre.md#可執行事故手冊自動化-actionable-runbook-automation) · [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert) · [水平分片模式（Horizontal Sharding）](../backend/database-modeling.md#水平分片模式horizontal-sharding-horizontal-sharding-pattern) · [僅追加稽核日誌表](../backend/database-modeling.md#僅追加稽核日誌表-append-only-audit-log)

---

## 日誌串流解耦（無緩衝 `stdout`/`stderr` 輸出） (Log-Stream Decoupling (Unbuffered `stdout`/`stderr`))

遵循 Twelve-Factor 原則將日誌視為無緩衝事件串流直接輸出至 `stdout`/`stderr`，而非由應用程式自行寫入與輪轉本機檔案，將日誌收集、路由、磁碟空間管理與封存完全交由執行平台負責。

**Prompt 範例:**

```text
請從 Node.js 服務移除 `winston-daily-rotate-file` 與本機 `/var/log` 寫入，落實日誌串流解耦（Log-Stream Decoupling）：改將無緩衝 JSON 日誌直接串流至 `stdout`，由 Fluent Bit DaemonSet 統一收送至 OpenSearch。
```

**標籤:** `devops` `observability` `twelve-factor` `logging`

**相關術語:** [結構化日誌](./observability-and-sre.md#結構化日誌-structured-logging) · [OpenTelemetry（OTel）遙測埋點](./observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging)
