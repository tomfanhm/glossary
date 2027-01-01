---
title: "併發控制、系統韌性與容錯"
domain: backend
topic: concurrency-resilience
lang: zh-Hant
tags:
  - backend
  - concurrency-resilience
---

[← 返回詞彙表索引](../README.md) · [English](../../en/backend/concurrency-resilience.md) | **繁體中文** | [日本語](../../ja/backend/concurrency-resilience.md)

# 併發控制、系統韌性與容錯

> **後端工程** — 在高負載與局部故障情境下維持後端服務穩定與低延遲的併發控制、流量調節、故障隔離與優雅復原模式。

## 本頁術語

- [艙壁隔離模式（Bulkhead） (Bulkhead Isolation Pattern)](#艙壁隔離模式bulkhead-bulkhead-isolation-pattern)
- [指數退避與隨機抖動 (Exponential Backoff with Jitter)](#指數退避與隨機抖動-exponential-backoff-with-jitter)
- [背壓控制（Backpressure） (Backpressure)](#背壓控制backpressure-backpressure)
- [優雅關機（Graceful Shutdown） (Graceful Shutdown)](#優雅關機graceful-shutdown-graceful-shutdown)
- [負載卸載（Load Shedding） (Load Shedding)](#負載卸載load-shedding-load-shedding)
- [結構化併發（Structured Concurrency） (Structured Concurrency)](#結構化併發structured-concurrency-structured-concurrency)
- [逾時與截止時間傳遞 (Timeout & Deadline Propagation)](#逾時與截止時間傳遞-timeout-deadline-propagation)
- [有界工作者池（信號量併發上限） (Bounded Worker Pool (Semaphore Concurrency))](#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency)
- [優雅降級與回退策略 (Graceful Degradation & Fallback)](#優雅降級與回退策略-graceful-degradation-fallback)
- [毒藥訊息處理（Poison Pill Handling） (Poison Pill Handling)](#毒藥訊息處理poison-pill-handling-poison-pill-handling)
- [冪等背景任務與檢查點續跑 (Idempotent Background Jobs & Checkpointing)](#冪等背景任務與檢查點續跑-idempotent-background-jobs-checkpointing)
- [常數記憶體串流 I/O (Constant-Memory Streaming I/O)](#常數記憶體串流-io-constant-memory-streaming-io)
- [死鎖預防與一致加鎖順序 (Deadlock Prevention & Canonical Lock Ordering)](#死鎖預防與一致加鎖順序-deadlock-prevention-canonical-lock-ordering)
- [隊頭阻塞（Head-of-Line Blocking） (Head-of-Line (HoL) Blocking)](#隊頭阻塞head-of-line-blocking-head-of-line-hol-blocking)
- [時鐘偏移與非單調系統時間缺陷 (Clock Skew & Non-Monotonic Wall-Clock Bugs)](#時鐘偏移與非單調系統時間缺陷-clock-skew-non-monotonic-wall-clock-bugs)
- [事件迴圈飢餓與非同步執行緒阻塞 (Event Loop Starvation & Blocking Async Threads)](#事件迴圈飢餓與非同步執行緒阻塞-event-loop-starvation-blocking-async-threads)
- [佇列負載平滑模式（Queue-Based Load Leveling） (Queue-Based Load Leveling Pattern)](#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern)
- [優先權佇列模式（Priority Queue） (Priority Queue Pattern)](#優先權佇列模式priority-queue-priority-queue-pattern)

---

## 艙壁隔離模式（Bulkhead） (Bulkhead Isolation Pattern)

為每個下游相依服務劃分獨立的連線池、執行緒池或併發信號量，防止單一緩慢或故障的外部 API 耗盡共用資源而拖垮其他正常端點。

```mermaid
flowchart TD
  App["Application"] --> P1["Pool A: Payments (10 slots)"]
  App --> P2["Pool B: Search (20 slots)"]
  App --> P3["Pool C: Analytics (5 slots)"]
  P3 -.->|"Exhausted"| Fail["Analytics Degrades Only"]
  P1 --> Ok["Payments Stay Healthy"]
```

**Prompt 範例:**

```text
請對外呼 HTTP 客戶端套用艙壁隔離模式（Bulkhead）：為 PDF 轉檔、Stripe 金流與寄信服務配置各自獨立的連線池與最大併發信號量，避免轉檔變慢拖垮結帳 API。
```

**標籤:** `backend` `resilience` `concurrency`

**相關術語:** [斷路器](./api-design.md#斷路器-circuit-breaker) · [有界工作者池（信號量併發上限）](./concurrency-resilience.md#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency) · [連線池管理](./database-modeling.md#連線池管理-connection-pooling)

---

## 指數退避與隨機抖動 (Exponential Backoff with Jitter)

遇到暫時性錯誤時以指數倍數拉長重試間隔並加入隨機抖動（Full Jitter），避免大量客戶端在同一瞬間同步重試而對剛恢復的下游造成驚群衝擊。

```mermaid
flowchart LR
  Fail1["Attempt 1 Fails"] --> W1["Wait 1s + random jitter"]
  W1 --> Fail2["Attempt 2 Fails"]
  Fail2 --> W2["Wait 2s + random jitter"]
  W2 --> Fail3["Attempt 3 Fails"]
  Fail3 --> W3["Wait 4s + random jitter"]
```

**Prompt 範例:**

```text
請實作針對暫時性 5xx 與網路錯誤的重試工具：採用指數退避加全隨機抖動（Exponential Backoff with Full Jitter，基準 200ms、上限 10 秒、最多 4 次），優先尊重 `Retry-After` 標頭且不重試 4xx。
```

**標籤:** `backend` `resilience` `distributed-systems`

**相關術語:** [斷路器](./api-design.md#斷路器-circuit-breaker) · [冪等性](./api-design.md#冪等性-idempotency) · [高韌性 WebSocket 客戶端](../frontend/state-and-data-fetching.md#高韌性-websocket-客戶端-resilient-websocket-client) · [故障注入測試替身](../testing/test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double) · [LLM 容錯備援鏈](../ai-engineering/llm-integration.md#llm-容錯備援鏈-llm-fallback-chain)

---

## 背壓控制（Backpressure） (Backpressure)

透過有界緩衝區、拉取式串流或暫停／恢復訊號，將下游處理瓶頸往上傳遞給上游生產者，迫使其降速而非讓佇列無限膨脹導致記憶體耗盡當機。

```mermaid
flowchart LR
  Prod["Fast Producer"] -->|"Data"| Q["Bounded Buffer (Full)"]
  Q -.->|"Slow Down / Pause Signal"| Prod
  Q --> Cons["Slower Consumer"]
```

**Prompt 範例:**

```text
請重構 Webhook 接收管線以落實背壓控制（Backpressure）：使用上限 500 筆的有界通道，當下游資料庫寫入落後時暫停讀取串流或回傳 HTTP 503。
```

**標籤:** `backend` `concurrency` `streaming` `resilience`

**相關術語:** [常數記憶體串流 I/O](./concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io) · [有界工作者池（信號量併發上限）](./concurrency-resilience.md#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency) · [負載卸載（Load Shedding）](./concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [USE 監控方法論（使用率、飽和度、錯誤）](../devops/observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing) · [環形緩衝事件佇列與合併去重](../game-dev/engine-architecture.md#環形緩衝事件佇列與合併去重-ring-buffer-event-queue-coalescing)

---

## 優雅關機（Graceful Shutdown） (Graceful Shutdown)

收到 `SIGTERM`／`SIGINT` 時先將就緒探針切換為不健康、停止接收新請求與新任務、在硬期限內等待進行中工作完成，最後安全關閉資料庫與佇列連線再結束程序。

```mermaid
flowchart LR
  Sig["SIGTERM Received"] --> Stop["Stop Accepting New Requests"]
  Stop --> Drain["Wait for In-Flight Requests"]
  Drain --> Close["Close DB & Queue Connections"]
  Close --> Exit["Exit Code 0"]
```

**Prompt 範例:**

```text
請為服務加上 `SIGTERM` 與 `SIGINT` 優雅關機（Graceful Shutdown）：立即讓 `/readyz` 回傳不健康、停止接收新 HTTP 連線與佇列任務、最多等待 25 秒讓進行中請求完成，最後關閉 Postgres 與 Redis 連線池。
```

**標籤:** `backend` `resilience` `lifecycle`

**相關術語:** [結構化併發（Structured Concurrency）](./concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency) · [連線池管理](./database-modeling.md#連線池管理-connection-pooling) · [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [滾動更新](../devops/deployment-and-release.md#滾動更新-rolling-update) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment) · [無狀態無共享行程架構](../devops/containers-and-orchestration.md#無狀態無共享行程架構-stateless-share-nothing-process-architecture) · [緩慢啟動與不可拋棄行程反模式](../devops/failure-modes-and-anti-patterns.md#緩慢啟動與不可拋棄行程反模式-slow-startup-non-disposable-process-anti-pattern) · [自動化資源拆卸](../testing/reliability-and-test-quality.md#自動化資源拆卸-automated-teardown)

---

## 負載卸載（Load Shedding） (Load Shedding)

當系統接近飽和閾值時，在入口層主動提早拒絕多餘或低優先權請求（回傳 `503 Service Unavailable`），以保全核心業務流量維持健康延遲而不致全面雪崩。

```mermaid
flowchart LR
  Traffic["Traffic Spike"] --> Check{"Queue / CPU Overloaded?"}
  Check -->|Normal| Serve["Process Normally"]
  Check -->|Overloaded| Shed["Drop Low-Priority Requests (503)"]
  Check -->|Critical Path| Serve
```

**Prompt 範例:**

```text
請加入具優先權意識的負載卸載（Load Shedding）中介軟體：監控事件迴圈延遲與活躍併發數，當超載時優先以 HTTP 503 拒絕低優先權的分析與搜尋請求，保留資源給結帳端點。
```

**標籤:** `backend` `resilience` `scalability`

**相關術語:** [速率限制](./api-design.md#速率限制-rate-limiting) · [背壓控制（Backpressure）](./concurrency-resilience.md#背壓控制backpressure-backpressure) · [四大黃金訊號](../devops/observability-and-sre.md#四大黃金訊號-four-golden-signals) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing)

---

## 結構化併發（Structured Concurrency） (Structured Concurrency)

將所有派生的併發任務生命週期綁定於明確的程式作用域（如 `AbortController`、Go `errgroup`），任一關鍵子任務失敗或逾時即自動取消其餘兄弟任務，杜絕孤兒任務與資源洩漏。

**Prompt 範例:**

```text
請以結構化併發（Structured Concurrency）重構 `hydrateDashboard()`：將共用的 `AbortSignal` 傳入所有平行子查詢，任一關鍵呼叫失敗或逾時時立即中止其他所有進行中的 HTTP 與資料庫請求。
```

**標籤:** `backend` `concurrency` `reliability`

**相關術語:** [逾時與截止時間傳遞](./concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [優雅關機（Graceful Shutdown）](./concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [有界工作者池（信號量併發上限）](./concurrency-resilience.md#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency) · [請求取消（AbortController）](../frontend/state-and-data-fetching.md#請求取消abortcontroller-request-cancellation-abortcontroller) · [並行工具執行](../ai-engineering/agent-workflows.md#並行工具執行-parallel-tool-execution) · [未等待非同步與開啟控制碼洩漏](../testing/failure-modes-and-anti-patterns.md#未等待非同步與開啟控制碼洩漏-unawaited-async-open-handle-leak)

---

## 逾時與截止時間傳遞 (Timeout & Deadline Propagation)

在入口層計算請求的絕對截止時間（Deadline），並將剩餘時間預算一路傳遞至所有下游 RPC、HTTP 呼叫與 SQL `statement_timeout`，避免呼叫端早已逾時卻仍在浪費運算資源。

**Prompt 範例:**

```text
請實作截止時間傳遞（Deadline Propagation）中介軟體：在請求上下文記錄絕對截止時間、透過 `X-Request-Deadline`／`grpc-timeout` 傳遞剩餘預算給下游，並動態設定 Postgres 的 `SET LOCAL statement_timeout`。
```

**標籤:** `backend` `resilience` `distributed-systems`

**相關術語:** [結構化併發（Structured Concurrency）](./concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency) · [斷路器](./api-design.md#斷路器-circuit-breaker) · [請求取消（AbortController）](../frontend/state-and-data-fetching.md#請求取消abortcontroller-request-cancellation-abortcontroller) · [分散式追蹤](../devops/observability-and-sre.md#分散式追蹤-distributed-tracing) · [關聯 ID 傳遞](../devops/observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation) · [代理投入度分級預算（Effort-Scaling Budget）](../ai-engineering/agent-workflows.md#代理投入度分級預算effort-scaling-budget-agent-effort-scaling-budget)

---

## 有界工作者池（信號量併發上限） (Bounded Worker Pool (Semaphore Concurrency))

使用固定大小的工作者池或信號量限制同時執行的非同步 I/O 數量（取代無上限的 `Promise.all` 或 goroutine 扇出），避免瞬間耗盡記憶體、檔案描述符或觸發下游限流。

**Prompt 範例:**

```text
請將批次匯入器中無上限的 `Promise.all(urls.map(fetchMetadata))` 改為最大併發數 10 的有界工作者池（Bounded Worker Pool），保留完整錯誤回報並支援 `AbortSignal` 取消。
```

**標籤:** `backend` `concurrency` `performance`

**相關術語:** [艙壁隔離模式（Bulkhead）](./concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [背壓控制（Backpressure）](./concurrency-resilience.md#背壓控制backpressure-backpressure) · [結構化併發（Structured Concurrency）](./concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency) · [並行工具執行](../ai-engineering/agent-workflows.md#並行工具執行-parallel-tool-execution)

---

## 優雅降級與回退策略 (Graceful Degradation & Fallback)

當非核心下游服務發生局部故障時，改回傳過期快取、靜態預設值或省略次要區塊，確保主流程持續可用而非整頁回傳 HTTP 500。

**Prompt 範例:**

```text
請在 `GET /v1/product/:id` 實作優雅降級（Graceful Degradation）：若推薦或評論服務逾時或斷路器開啟，仍正常回傳核心商品資料，將次要區塊回退為空陣列並於回應附上 `degraded_features` 標記。
```

**標籤:** `backend` `resilience` `architecture`

**相關術語:** [斷路器](./api-design.md#斷路器-circuit-breaker) · [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [功能開關](../devops/deployment-and-release.md#功能開關-feature-flags) · [LLM 容錯備援鏈](../ai-engineering/llm-integration.md#llm-容錯備援鏈-llm-fallback-chain) · [推理力度調校（Reasoning Effort Tuning）](../ai-engineering/llm-integration.md#推理力度調校reasoning-effort-tuning-reasoning-effort-tuning)

---

## 毒藥訊息處理（Poison Pill Handling） (Poison Pill Handling)

區分不可重試的格式錯誤／結構不符訊息與暫時性故障，立即攔截會導致消費者反覆崩潰的毒藥訊息並隔離至死信佇列（DLQ），避免消耗重試配額或阻塞整個分區消費。

**Prompt 範例:**

```text
請為 Kafka 消費者加入毒藥訊息處理（Poison Pill Handling）：將反序列化與 Zod 驗證失敗歸類為不可重試錯誤，立即將原始位元組與錯誤診斷送往 DLQ 並提交 offset。
```

**標籤:** `backend` `messaging` `resilience`

**相關術語:** [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [指數退避與隨機抖動](./concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [故障注入測試替身](../testing/test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double)

---

## 冪等背景任務與檢查點續跑 (Idempotent Background Jobs & Checkpointing)

為背景任務設計確定性去重鍵並持久化各步驟檢查點（Checkpoint），確保 worker 當機重試時能從上次完成的步驟安全續跑，避免重複寄信、重複扣款或從頭重算。

**Prompt 範例:**

```text
請讓帳單產製背景任務具備冪等性與檢查點（Checkpointing）：使用唯一任務鍵 `invoice:{tenantId}:{billingPeriod}`，並持久化 `calculated`、`pdf_uploaded`、`email_sent` 狀態，確保崩潰重試時從上次完成處續跑。
```

**標籤:** `backend` `concurrency` `reliability` `async`

**相關術語:** [冪等性](./api-design.md#冪等性-idempotency) · [非同步請求回應模式（HTTP 202）](./api-design.md#非同步請求回應模式http-202-asynchronous-request-reply-http-202) · [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [冪等工具設計](../ai-engineering/agent-workflows.md#冪等工具設計-idempotent-tool-design) · [持久化代理執行](../ai-engineering/agent-workflows.md#持久化代理執行-durable-agent-execution) · [一次性維運與遷移行程](../devops/deployment-and-release.md#一次性維運與遷移行程-one-off-admin-migration-processes) · [長時程代理執行框架（Agent Harness）](../ai-engineering/agent-workflows.md#長時程代理執行框架agent-harness-long-running-agent-harness)

---

## 常數記憶體串流 I/O (Constant-Memory Streaming I/O)

透過串流管線（`Readable`／`Transform`／`Writable` 或資料庫游標）逐塊處理大型檔案、匯出報表或上傳資料，使堆積記憶體用量維持 O(1) 而不隨資料量暴增導致 OOM。

**Prompt 範例:**

```text
請將 `GET /v1/exports/transactions.csv` 改寫為常數記憶體串流（Constant-Memory Streaming）：使用 PostgreSQL 游標串接串流 CSV 轉換器直接輸出至 HTTP 回應，並透過 `stream.pipeline()` 正確處理錯誤與斷線中止。
```

**標籤:** `backend` `performance` `streaming` `concurrency`

**相關術語:** [背壓控制（Backpressure）](./concurrency-resilience.md#背壓控制backpressure-backpressure) · [游標分頁](./api-design.md#游標分頁-cursor-pagination) · [串流伺服器端渲染（Streaming SSR）](../frontend/rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [安全檔案上傳驗證與沙箱隔離](../security/web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing)

---

## 死鎖預防與一致加鎖順序 (Deadlock Prevention & Canonical Lock Ordering)

透過決定性的全域順序取得多筆鎖定（例如先將帳號 ID 由小到大排序再執行 `SELECT ... FOR UPDATE`）、設定 `lock_timeout`，並針對死鎖錯誤（`40P01`）重試，徹底消除環狀互鎖。

**Prompt 範例:**

```text
請修正 `transferFunds(fromAccountId, toAccountId)` 的死鎖風險：在 `SELECT ... FOR UPDATE` 鎖定兩筆帳戶前先依 ID 升冪排序，設定 `SET LOCAL lock_timeout = '3s'`，並對 Postgres `SQLSTATE 40P01` 實作有上限重試。
```

**標籤:** `backend` `concurrency` `database` `reliability`

**相關術語:** [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [交易隔離層級](./database-modeling.md#交易隔離層級-transaction-isolation-levels) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [確定性併發測試](../testing/reliability-and-test-quality.md#確定性併發測試-deterministic-concurrency-testing)

---

## 隊頭阻塞（Head-of-Line Blocking） (Head-of-Line (HoL) Blocking)

在共用的 FIFO 佇列、有序分區或單一通道中，排在最前面的一筆耗時任務、超大租戶負載或卡住的訊息，會阻擋後方所有原本可快速完成的無關工作。

**Prompt 範例:**

```text
請消除 webhook 投遞 worker 的隊頭阻塞（Head-of-Line Blocking）：將緩慢或重試中的端點隔離至獨立重試佇列，並實作按租戶公平排程，確保單一無回應的客戶不會卡住其他人的通知。
```

**標籤:** `backend` `concurrency` `performance` `failure-mode`

**相關術語:** [艙壁隔離模式（Bulkhead）](./concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [毒藥訊息處理（Poison Pill Handling）](./concurrency-resilience.md#毒藥訊息處理poison-pill-handling-poison-pill-handling) · [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [負載卸載（Load Shedding）](./concurrency-resilience.md#負載卸載load-shedding-load-shedding)

---

## 時鐘偏移與非單調系統時間缺陷 (Clock Skew & Non-Monotonic Wall-Clock Bugs)

誤用牆上時間（如 `Date.now()`、`System.currentTimeMillis()`）而非單調時鐘（如 `performance.now()`、`time.monotonic()`）計算逾時、租約或分散式事件順序，導致 NTP 校時跳變或跨節點時差時出現負耗時、租約誤判過期或舊資料覆寫新資料。

**Prompt 範例:**

```text
請審查限流器與租約管理器的時鐘偏移與非單調時間缺陷：將計算耗時與逾時的 `Date.now()` 全部改為單調時鐘（`process.hrtime.bigint()`），並改用邏輯序號取代跨節點時間戳排序。
```

**標籤:** `backend` `concurrency` `distributed-systems` `edge-case`

**相關術語:** [逾時與截止時間傳遞](./concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [虛擬時鐘／確定性時間](../testing/test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [冪等背景任務與檢查點續跑](./concurrency-resilience.md#冪等背景任務與檢查點續跑-idempotent-background-jobs-checkpointing) · [時鐘偏移與憑證靜默過期懸崖](../devops/failure-modes-and-anti-patterns.md#時鐘偏移與憑證靜默過期懸崖-clock-skew-silent-certificate-expiry-cliff) · [時鐘與曆法邊界不穩定性](../testing/failure-modes-and-anti-patterns.md#時鐘與曆法邊界不穩定性-clock-calendar-boundary-flakiness)

---

## 事件迴圈飢餓與非同步執行緒阻塞 (Event Loop Starvation & Blocking Async Threads)

在協作式非同步執行環境（Node.js、Python `asyncio`、Tokio）的主迴圈執行緒中執行同步 I/O、大型 JSON 解析、災難性正則或 CPU 密集型加解密與壓縮，導致同一 worker 上的所有併發請求、計時器與健康探針全部凍結。

**Prompt 範例:**

```text
請審查我們的 Node.js API 是否存在事件迴圈飢餓（Event Loop Starvation）：將 PDF 產生、`zlib` 壓縮與 bcrypt 雜湊卸載至有上限的 `worker_threads` 池，並將 `monitorEventLoopDelay` 的 p99 延遲輸出為 Prometheus 指標。
```

**標籤:** `backend` `concurrency` `performance` `anti-pattern`

**相關術語:** [有界工作者池（信號量併發上限）](./concurrency-resilience.md#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency) · [結構化併發（Structured Concurrency）](./concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency) · [常數記憶體串流 I/O](./concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io) · [正規表示式阻斷服務（ReDoS）防護](../security/hardening-and-supply-chain.md#正規表示式阻斷服務redos防護-redos-prevention-bounded-regex)

---

## 佇列負載平滑模式（Queue-Based Load Leveling） (Queue-Based Load Leveling Pattern)

在突發流量生產者與固定容量的後端服務之間插入持久化訊息佇列作為緩衝，讓背景消費者以穩定且可承受的速率消化工作，避免尖峰流量直接壓垮下游資料庫。

```mermaid
flowchart LR
  Spike["Spiky Producers"] --> Q[("Message Queue")]
  Q -->|"Steady Rate"| Worker["Backend Workers"]
  Worker --> DB[("Database")]
```

**Prompt 範例:**

```text
請以佇列負載平滑模式解耦 Webhook 接收端點與 Postgres 寫入層：驗證負載後立即寫入 SQS 並回傳 HTTP 202，由限速消費者池以每秒 200 筆的穩定速率消化寫入。
```

**標籤:** `backend` `resilience` `event-driven` `scalability`

**相關術語:** [背壓控制（Backpressure）](./concurrency-resilience.md#背壓控制backpressure-backpressure) · [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [負載卸載（Load Shedding）](./concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [艙壁隔離模式（Bulkhead）](./concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [優先權佇列模式（Priority Queue）](./concurrency-resilience.md#優先權佇列模式priority-queue-priority-queue-pattern) · [環形緩衝事件佇列與合併去重](../game-dev/engine-architecture.md#環形緩衝事件佇列與合併去重-ring-buffer-event-queue-coalescing)

---

## 優先權佇列模式（Priority Queue） (Priority Queue Pattern)

透過分層優先佇列或加權消費者輪詢，讓高 SLA 或延遲敏感任務優先於低優先批次作業執行，同時保留最低配額或老化提升機制以防止低優先任務飢餓。

**Prompt 範例:**

```text
請以優先權佇列模式拆分單一通知佇列：將 OTP 驗證碼與異常警示路由至 `notifications-high`、行銷摘要路由至 `notifications-low`，並設定 80/20 加權輪詢以確保高優先 SLA 且避免批次任務飢餓。
```

**標籤:** `backend` `concurrency` `resilience` `event-driven`

**相關術語:** [佇列負載平滑模式（Queue-Based Load Leveling）](./concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern) · [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [隊頭阻塞（Head-of-Line Blocking）](./concurrency-resilience.md#隊頭阻塞head-of-line-blocking-head-of-line-hol-blocking) · [負載卸載（Load Shedding）](./concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [艙壁隔離模式（Bulkhead）](./concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [優先度累加器（頻寬上限狀態複製）](../game-dev/networking.md#優先度累加器頻寬上限狀態複製-priority-accumulator-bandwidth-capped-replication)
