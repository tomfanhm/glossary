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
- [關聯 ID 傳遞 (Correlation ID Propagation)](#關聯-id-傳遞-correlation-id-propagation)
- [RED 監控方法論（請求率、錯誤率、延遲） (RED Method (Rate, Errors, Duration))](#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration)
- [USE 監控方法論（使用率、飽和度、錯誤） (USE Method (Utilization, Saturation, Errors))](#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors)
- [四大黃金訊號 (Four Golden Signals)](#四大黃金訊號-four-golden-signals)
- [延遲直方圖百分位數（p50/p95/p99） (Latency Histogram Percentiles (p50/p95/p99))](#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99)
- [高基數指標防護 (High-Cardinality Metric Guardrails)](#高基數指標防護-high-cardinality-metric-guardrails)
- [合成監控（主動撥測） (Synthetic Monitoring)](#合成監控主動撥測-synthetic-monitoring)
- [失能開關告警（看門狗告警） (Dead Man's Switch (Watchdog Alert))](#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert)
- [症狀導向告警（黑箱與白箱監控分工） (Symptom-Based Alerting (Black-Box vs. White-Box))](#症狀導向告警黑箱與白箱監控分工-symptom-based-alerting-black-box-vs-white-box)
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

**相關術語:** [關聯 ID 傳遞](./observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation) · [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [問題詳情格式（RFC 9457）](../backend/api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs)

---

## 分散式追蹤 (Distributed Tracing)

透過 W3C `traceparent` 標頭將單一使用者請求在 API 閘道、微服務、訊息佇列與資料庫間的完整路徑記錄為階層式 Span 樹狀結構，精準定位跨服務延遲瓶頸。

```mermaid
flowchart LR
  GW["API Gateway (TraceID: t1, Span 1)"] --> Auth["Auth Service (Span 2)"]
  GW --> Order["Order Service (Span 3)"]
  Order --> DB["Database Query (Span 4)"]
```

**Prompt 範例:**

```text
請為 HTTP 處理器、Kafka 生產者/消費者與 PostgreSQL 查詢加上分散式追蹤（Distributed Tracing）與 W3C Trace Context 傳遞，讓單筆追蹤即可視覺化端到端結帳延遲。
```

**標籤:** `devops` `observability` `tracing` `microservices`

**相關術語:** [關聯 ID 傳遞](./observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [LLM 追蹤與跨度可觀測性](../ai-engineering/evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [執行軌跡評估](../ai-engineering/evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [線上追蹤評估飛輪（Production-Trace Eval Flywheel）](../ai-engineering/evaluation-and-guardrails.md#線上追蹤評估飛輪production-trace-eval-flywheel-production-trace-eval-flywheel)

---

## 關聯 ID 傳遞 (Correlation ID Propagation)

在系統邊緣產生或接收不可變的請求識別碼（如 `X-Request-ID` 或 `traceparent`），並沿所有外呼 HTTP 請求、非同步任務與日誌全程傳遞，快速串聯跨節點除錯脈絡。

```mermaid
sequenceDiagram
  participant Client
  participant API
  participant Worker
  Client->>API: Request (X-Correlation-ID: req-99)
  API->>Worker: Job Payload (correlationId: req-99)
  Note over API,Worker: All logs tagged with req-99
```

**Prompt 範例:**

```text
請撰寫 Express 中介軟體實作關聯 ID 傳遞（Correlation ID Propagation）：沿用傳入的 `X-Request-ID` 或產生 UUIDv7、回寫於回應標頭、綁定至 AsyncLocalStorage 供所有日誌輸出，並轉發至外呼 `fetch` 與 BullMQ 任務。
```

**標籤:** `devops` `observability` `logging` `tracing`

**相關術語:** [結構化日誌](./observability-and-sre.md#結構化日誌-structured-logging) · [分散式追蹤](./observability-and-sre.md#分散式追蹤-distributed-tracing) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [問題詳情格式（RFC 9457）](../backend/api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [LLM 追蹤與跨度可觀測性](../ai-engineering/evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability)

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

**相關術語:** [RED 監控方法論（請求率、錯誤率、延遲）](./observability-and-sre.md#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure) · [壓力與崩潰點測試](../testing/reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing)

---

## 四大黃金訊號 (Four Golden Signals)

Google SRE 提出的最精簡且全面的監控維度：延遲（Latency）、流量（Traffic）、錯誤（Errors）與飽和度（Saturation），能快速掌握任何面向使用者系統的健康全貌。

**Prompt 範例:**

```text
請為 API 建立整合式 Grafana 總覽儀表板，完整呈現四大黃金訊號（Four Golden Signals）：區分成功與失敗的 p50/p95/p99 延遲、每秒流量（RPS）、5xx 錯誤率，以及資料庫連線池與 CPU 飽和度。
```

**標籤:** `devops` `observability` `sre` `metrics`

**相關術語:** [RED 監控方法論（請求率、錯誤率、延遲）](./observability-and-sre.md#red-監控方法論請求率錯誤率延遲-red-method-rate-errors-duration) · [USE 監控方法論（使用率、飽和度、錯誤）](./observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing)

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

**相關術語:** [延遲直方圖百分位數（p50/p95/p99）](./observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99) · [無界代理扇出與成本暴衝](../ai-engineering/failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion)

---

## 合成監控（主動撥測） (Synthetic Monitoring)

從多個地理區域定期自動執行關鍵使用者流程（如登入、搜尋、結帳），即使在離峰零流量時段也能主動發現服務中斷、DNS 異常或 TLS 憑證過期。

```mermaid
flowchart LR
  Probe["Scheduled Headless Probe"] -->|"Simulate Login & Checkout"| Prod["Production App"]
  Prod --> Assert{"Assertions Pass?"}
  Assert -->|Yes| Ok["Record Uptime"]
  Assert -->|No| Alert["Alert Before Users Notice"]
```

**Prompt 範例:**

```text
請建立合成監控（Synthetic Monitoring）排程任務：每 5 分鐘從兩個區域執行 Playwright 探測腳本，驗證 TLS 憑證有效性與唯讀登入/API 健康流程，並將結果與延遲指標推送至監控系統。
```

**標籤:** `devops` `observability` `reliability` `testing`

**相關術語:** [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite) · [健康端點監控模式（Health Endpoint Monitoring）](../backend/api-design.md#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern) · [寬堆疊測試](../testing/test-architecture.md#寬堆疊測試-broad-stack-test)

---

## 失能開關告警（看門狗告警） (Dead Man's Switch (Watchdog Alert))

由 Alertmanager 持續定期發送心跳訊號至獨立的外部接收端，一旦心跳中斷便立即觸發告警，用來偵測監控系統本身當機或排程備份靜默失敗的盲點。

```mermaid
flowchart LR
  Job["Scheduled Cron / Monitor"] -->|"Periodic Heartbeat"| Watch["Watchdog Service"]
  Watch --> Check{"Heartbeat Received in Window?"}
  Check -->|Yes| Reset["Reset Timer"]
  Check -->|No| Page["Fire Missing-Heartbeat Alert!"]
```

**Prompt 範例:**

```text
請在 Prometheus 設定失能開關告警（Dead Man's Switch，`expr: vector(1)`），透過 Alertmanager 每 5 分鐘向外部監控端點發送心跳，並為每晚備份 CronJob 加上執行完成心跳回報。
```

**標籤:** `devops` `sre` `alerting` `reliability`

**相關術語:** [合成監控（主動撥測）](./observability-and-sre.md#合成監控主動撥測-synthetic-monitoring)

---

## 症狀導向告警（黑箱與白箱監控分工） (Symptom-Based Alerting (Black-Box vs. White-Box))

僅針對使用者可感知的異常症狀（如 5xx 錯誤率飆升、SLO 延遲超標、黑箱探測失敗）觸發值班告警，並將白箱內部成因指標（CPU、佇列深度、GC 暫停）保留給儀表板與根因排查。

**Prompt 範例:**

```text
請依症狀導向告警（Symptom-Based Alerting）原則審查我們的 Prometheus 告警規則：將 CPU 與磁碟 I/O 的值班告警改為非傳呼的診斷面板，並改以結帳 SLO 的黑箱探測與 HTTP 5xx/p99 延遲症狀作為值班告警條件。
```

**標籤:** `devops` `sre` `alerting` `observability`

**相關術語:** [合成監控（主動撥測）](./observability-and-sre.md#合成監控主動撥測-synthetic-monitoring) · [告警疲勞與告警抖動（反模式）](./failure-modes-and-anti-patterns.md#告警疲勞與告警抖動反模式-alert-fatigue-flapping-alerts-anti-pattern) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite)

---

## 自動化備份還原驗證（資料完整性演練） (Automated Backup Restore Verification (Data Integrity Drill))

定期將正式環境快照與 WAL 歸檔自動還原至隔離的臨時環境並執行資料列數與雜湊校驗，持續驗證備份可還原性並監控復原時間目標（RTO）退化，徹底杜絕「有備份卻無法還原」的假性安全感。

```mermaid
flowchart LR
  Backup[("Latest Backup")] --> Ephemeral["Restore to Ephemeral DB"]
  Ephemeral --> Check["Run Row Count & Integrity Queries"]
  Check -->|Pass| Destroy["Tear Down & Log Success"]
  Check -->|Fail| Alert["Alert Ops Immediately"]
```

**Prompt 範例:**

```text
請建立每週執行的 Kubernetes `CronJob` 進行自動化備份還原驗證（Automated Backup Restore Verification）：將最新 PostgreSQL 時間點快照還原至隔離命名空間、執行結構與帳本雜湊不變量檢查、匯出還原耗時（RTO）指標，失敗時立即告警。
```

**標籤:** `devops` `sre` `data-integrity` `disaster-recovery`

**相關術語:** [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert) · [僅追加稽核日誌表](../backend/database-modeling.md#僅追加稽核日誌表-append-only-audit-log)

---

## 日誌串流解耦（無緩衝 `stdout`/`stderr` 輸出） (Log-Stream Decoupling (Unbuffered `stdout`/`stderr`))

遵循 Twelve-Factor 原則將日誌視為無緩衝事件串流直接輸出至 `stdout`/`stderr`，而非由應用程式自行寫入與輪轉本機檔案，將日誌收集、路由、磁碟空間管理與封存完全交由執行平台負責。

**Prompt 範例:**

```text
請從 Node.js 服務移除 `winston-daily-rotate-file` 與本機 `/var/log` 寫入，落實日誌串流解耦（Log-Stream Decoupling）：改將無緩衝 JSON 日誌直接串流至 `stdout`，由 Fluent Bit DaemonSet 統一收送至 OpenSearch。
```

**標籤:** `devops` `observability` `twelve-factor` `logging`

**相關術語:** [結構化日誌](./observability-and-sre.md#結構化日誌-structured-logging) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging)
