---
title: "測試可靠性、併發與套件品質"
domain: testing
topic: reliability-and-test-quality
lang: zh-Hant
tags:
  - testing
  - reliability-and-test-quality
---

[← 返回詞彙表索引](../README.md) · [English](../../en/testing/reliability-and-test-quality.md) | **繁體中文** | [日本語](../../ja/testing/reliability-and-test-quality.md)

# 測試可靠性、併發與套件品質

> **軟體測試** — 用於消除不穩定測試、揭露競態條件與資源洩漏、驗證負載韌性，並維持 CI 測試套件快速、確定且高訊噪比的工程術語。

## 本頁術語

- [不穩定測試隔離區 (Flaky Test Quarantine)](#不穩定測試隔離區-flaky-test-quarantine)
- [測試順序隨機化 (Test Order Randomization)](#測試順序隨機化-test-order-randomization)
- [確定性併發測試 (Deterministic Concurrency Testing)](#確定性併發測試-deterministic-concurrency-testing)
- [資料競態偵測 (Data Race Detection)](#資料競態偵測-data-race-detection)
- [浸泡（耐久）測試 (Soak (Endurance) Testing)](#浸泡耐久測試-soak-endurance-testing)
- [尖峰流量測試 (Spike Testing)](#尖峰流量測試-spike-testing)
- [壓力與崩潰點測試 (Stress & Breakpoint Testing)](#壓力與崩潰點測試-stress-breakpoint-testing)
- [分支與條件覆蓋率 (Branch & Condition Coverage)](#分支與條件覆蓋率-branch-condition-coverage)
- [測試影響分析（TIA） (Test Impact Analysis (TIA))](#測試影響分析tia-test-impact-analysis-tia)
- [平行測試分片 (Parallel Test Sharding)](#平行測試分片-parallel-test-sharding)
- [冒煙測試套件 (Smoke Test Suite)](#冒煙測試套件-smoke-test-suite)
- [回歸測試護欄 (Regression Test Guard)](#回歸測試護欄-regression-test-guard)
- [測試預言機設計 (Test Oracle Design)](#測試預言機設計-test-oracle-design)
- [斷言輪盤反模式 (Assertion Roulette)](#斷言輪盤反模式-assertion-roulette)
- [記憶體與資源洩漏測試 (Memory & Resource Leak Testing)](#記憶體與資源洩漏測試-memory-resource-leak-testing)

---

## 不穩定測試隔離區 (Flaky Test Quarantine)

將非確定性測試移入受追蹤、不阻擋合併的隔離區並設定修復期限，避免其破壞團隊對 CI 的信任或養成盲目重跑的習慣。

**Prompt 範例:**

```text
請將偶發失敗的 WebSocket 重連測試標記為 `@quarantine` 並關聯 Issue #482，在 CI 中將隔離測試分流至不阻擋合併的工作並統計失敗率，同時連續執行 20 次以追查根因。
```

**標籤:** `testing` `flakiness` `ci`

**相關術語:** [測試順序隨機化](./reliability-and-test-quality.md#測試順序隨機化-test-order-randomization) · [非同步輪詢斷言](./test-doubles-and-isolation.md#非同步輪詢斷言-async-polling-assertion-awaitility) · [共享可變狀態洩漏](./test-doubles-and-isolation.md#共享可變狀態洩漏-shared-mutable-state-leakage) · [合併佇列](../devops/ci-cd-pipelines.md#合併佇列-merge-queue) · [主幹開發模式](../devops/ci-cd-pipelines.md#主幹開發模式-trunk-based-development) · [Pass@k 與 Pass^k 可靠度指標](../ai-engineering/evaluation-and-guardrails.md#passk-與-passk-可靠度指標-passk-passk-reliability)

---

## 測試順序隨機化 (Test Order Randomization)

每次在 CI 中以可記錄的隨機數種子打亂測試執行順序，主動揭露隱藏的測試間相依與共享狀態污染問題。

**Prompt 範例:**

```text
請在 Vitest 開啟測試順序隨機化（`sequence.shuffle: true`）並於 CI 日誌輸出種子值，確保任何順序相依失敗都能透過 `--sequence.seed` 在本機重現。
```

**標籤:** `testing` `isolation` `determinism`

**相關術語:** [共享可變狀態洩漏](./test-doubles-and-isolation.md#共享可變狀態洩漏-shared-mutable-state-leakage) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [固定種子偽隨機產生器](./test-doubles-and-isolation.md#固定種子偽隨機產生器-seeded-prng)

---

## 確定性併發測試 (Deterministic Concurrency Testing)

運用明確的同步屏障（Barrier）、栓鎖（Latch）或系統化排程器（如 Rust Loom 或受控 Promise 閘門）強制製造特定交錯時序，而非碰運氣等待競態發生。

**Prompt 範例:**

```text
請為 `InventoryReservation` 撰寫確定性併發測試（Deterministic Concurrency Testing）：透過延遲屏障閘門讓兩個併發的 `reserve(sku, 1)` 都在提交前讀到 `stock = 1`，證明樂觀鎖能防止超賣。
```

**標籤:** `testing` `concurrency` `determinism`

**相關術語:** [資料競態偵測](./reliability-and-test-quality.md#資料競態偵測-data-race-detection) · [冪等性測試](./boundary-and-contract-testing.md#冪等性測試-idempotency-testing) · [樂觀鎖](../backend/database-modeling.md#樂觀鎖-optimistic-locking) · [死鎖預防與一致加鎖順序](../backend/concurrency-resilience.md#死鎖預防與一致加鎖順序-deadlock-prevention-canonical-lock-ordering) · [原子性寫入更新（Upsert）](../backend/database-modeling.md#原子性寫入更新upsert-atomic-upsert-on-conflict-merge) · [TOCTOU（檢查與使用時間差）競態條件](../security/failure-modes-and-anti-patterns.md#toctou檢查與使用時間差競態條件-toctou-time-of-check-to-time-of-use-race-condition) · [寫入偏斜異常（Write Skew）](../backend/database-modeling.md#寫入偏斜異常write-skew-write-skew-anomaly) · [重複提交競態（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#重複提交競態double-submit-race-double-submit-duplicate-mutation-race)

---

## 資料競態偵測 (Data Race Detection)

在動態檢測工具（如 `go test -race`、ThreadSanitizer 或 Helgrind）下執行測試套件，追蹤鎖定集合與先行關係以精準揪出未同步的併發記憶體存取。

**Prompt 範例:**

```text
請在 CI 新增專屬工作執行 `go test -race -count=3 ./...`，針對記憶體快取與背景工作池套件進行資料競態偵測（Data Race Detection），一旦發現未同步的併發讀寫即令建置失敗。
```

**標籤:** `testing` `concurrency` `memory-safety`

**相關術語:** [確定性併發測試](./reliability-and-test-quality.md#確定性併發測試-deterministic-concurrency-testing) · [浸泡（耐久）測試](./reliability-and-test-quality.md#浸泡耐久測試-soak-endurance-testing)

---

## 浸泡（耐久）測試 (Soak (Endurance) Testing)

在長時間（數小時而非數分鐘）內持續施加真實正式流量負載，用來揭露短時間壓測看不出的慢速故障，例如記憶體洩漏、連線池耗盡、檔案描述子洩漏與 GC 劣化。

**Prompt 範例:**

```text
請撰寫 k6 浸泡測試（Soak Testing）腳本，對預發布環境維持 200 RPS 持續 4 小時，斷言 p95 延遲低於 150ms、錯誤率小於 0.1%，且容器 RSS 記憶體無單調上升趨勢。
```

**標籤:** `testing` `performance` `reliability`

**相關術語:** [記憶體與資源洩漏測試](./reliability-and-test-quality.md#記憶體與資源洩漏測試-memory-resource-leak-testing) · [尖峰流量測試](./reliability-and-test-quality.md#尖峰流量測試-spike-testing) · [壓力與崩潰點測試](./reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing) · [混沌工程](../devops/observability-and-sre.md#混沌工程-chaos-engineering) · [延遲直方圖百分位數（p50/p95/p99）](../devops/observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99) · [連線池耗盡與巢狀借用死鎖](../backend/database-modeling.md#連線池耗盡與巢狀借用死鎖-connection-pool-exhaustion-nested-checkout-deadlock)

---

## 尖峰流量測試 (Spike Testing)

在數秒內對系統施加劇烈突發流量（如平常的 10 倍）後再回落至基準值，專門驗證速率限制、佇列背壓、自動擴展反應與尖峰過後的自我復原能力。

**Prompt 範例:**

```text
請撰寫 k6 尖峰流量測試（Spike Testing）：10 秒內由 50 VUs 驟升至 1,000 VUs 維持 2 分鐘後降回 50 VUs，斷言 HTTP 429 過載保護正常啟動且 p95 延遲在 30 秒內恢復正常。
```

**標籤:** `testing` `performance` `scalability`

**相關術語:** [浸泡（耐久）測試](./reliability-and-test-quality.md#浸泡耐久測試-soak-endurance-testing) · [壓力與崩潰點測試](./reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [水平 Pod 自動擴縮器（HPA）](../devops/containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [四大黃金訊號](../devops/observability-and-sre.md#四大黃金訊號-four-golden-signals) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure)

---

## 壓力與崩潰點測試 (Stress & Breakpoint Testing)

持續提高負載直到超越設計容量、觸發 SLA 違規或系統失效，藉此精準找出飽和上限、第一個瓶頸資源，以及系統是優雅降級還是雪崩式崩潰。

**Prompt 範例:**

```text
請建立 k6 崩潰點測試（Stress & Breakpoint Testing），從 100 RPS 階梯拉升至 3,000 RPS 並設定 `abortOnFail: true` 門檻（`p99 > 1000ms` 或 `error_rate > 2%`），以精準定位目前的 API 容量上限。
```

**標籤:** `testing` `performance` `capacity`

**相關術語:** [浸泡（耐久）測試](./reliability-and-test-quality.md#浸泡耐久測試-soak-endurance-testing) · [尖峰流量測試](./reliability-and-test-quality.md#尖峰流量測試-spike-testing) · [USE 監控方法論（使用率、飽和度、錯誤）](../devops/observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [資源請求與上限](../devops/containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits)

---

## 分支與條件覆蓋率 (Branch & Condition Coverage)

量測每個判斷分支與短路布林子句的真、假兩種結果是否皆被執行，相較於容易虛高的行覆蓋率更具缺陷偵測意義。

**Prompt 範例:**

```text
請在 Vitest／Istanbul 覆蓋率設定中，對 `src/domain/` 強制要求 90% 的分支覆蓋率（Branch Coverage，而不僅是行覆蓋率），並補齊每個三元運算與 `&&`/`||` 守衛的正反案例。
```

**標籤:** `testing` `coverage` `test-quality`

**相關術語:** [變異測試](./boundary-and-contract-testing.md#變異測試-mutation-testing) · [邊界值分析（BVA）](./boundary-and-contract-testing.md#邊界值分析bva-boundary-value-analysis-bva)

---

## 測試影響分析（TIA） (Test Impact Analysis (TIA))

透過相依關係圖或測試覆蓋對應表，在 PR 階段僅執行受本次程式碼變更遞移影響的測試子集，大幅縮短 CI 回饋時間，同時在主分支保留完整回歸測試。

**Prompt 範例:**

```text
請在 PR 檢查階段啟用 Vitest `--changed origin/main` 測試影響分析（Test Impact Analysis），讓開發者只等待受影響的測試套件，並於合併佇列與夜間建置維持全量測試。
```

**標籤:** `testing` `ci` `performance`

**相關術語:** [平行測試分片](./reliability-and-test-quality.md#平行測試分片-parallel-test-sharding) · [冒煙測試套件](./reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite) · [Monorepo 受影響目標執行](../devops/ci-cd-pipelines.md#monorepo-受影響目標執行-monorepo-affected-target-execution) · [路徑過濾觸發器](../devops/ci-cd-pipelines.md#路徑過濾觸發器-path-filtered-triggers)

---

## 平行測試分片 (Parallel Test Sharding)

將大型測試套件（常依歷史執行時間加權平衡）切分為多個分片並交由多台 CI 工作節點同時執行，在不略過任何測試的前提下線性縮短總等待時間。

**Prompt 範例:**

```text
請使用 `--shard=${{ matrix.shard }}/4` 將 Playwright 端對端測試套件切分為 4 個平行測試分片（Parallel Test Sharding），最後合併報告，並確保各分片使用隔離的測試租戶。
```

**標籤:** `testing` `ci` `scalability`

**相關術語:** [測試影響分析（TIA）](./reliability-and-test-quality.md#測試影響分析tia-test-impact-analysis-tia) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [建置矩陣](../devops/ci-cd-pipelines.md#建置矩陣-build-matrix)

---

## 冒煙測試套件 (Smoke Test Suite)

部署後立即執行的極小、極快（60 秒內）健康驗證套件，在導入正式流量前確認服務能正常啟動、設定與密鑰載入正確、資料庫連通且核心端點可回應。

**Prompt 範例:**

```text
請建立 30 秒內完成的部署後冒煙測試套件（Smoke Test Suite），驗證 `/healthz`、`/readyz`（資料庫與 Redis 連線）、驗證權杖解析以及唯讀的 `GET /v1/catalog` 查詢。
```

**標籤:** `testing` `deployment` `ci`

**相關術語:** [合成監控（主動撥測）](../devops/observability-and-sre.md#合成監控主動撥測-synthetic-monitoring) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [藍綠部署](../devops/deployment-and-release.md#藍綠部署-blue-green-deployment) · [金絲雀發佈](../devops/deployment-and-release.md#金絲雀發佈-canary-release)

---

## 回歸測試護欄 (Regression Test Guard)

嚴格的修錯紀律：在修改程式碼前必須先撰寫能穩定重現該缺陷並失敗的最小測試案例，再套用修復讓它轉綠，確保同一錯誤永不靜默復發。

**Prompt 範例:**

```text
在修復日光節約時間切換重複扣款問題（#914）之前，請先撰寫回歸測試護欄（Regression Test Guard）重現 `America/New_York` 於 `2026-11-01T01:30:00-04:00` 的失敗情境，確認會失敗後再進行修復。
```

**標籤:** `testing` `bug-fix` `workflow`

**相關術語:** [特性鎖定測試](./test-architecture.md#特性鎖定測試-characterization-test) · [反例縮減](./boundary-and-contract-testing.md#反例縮減-counterexample-shrinking) · [評估閘道式 CI/CD](../ai-engineering/evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd)

---

## 測試預言機設計 (Test Oracle Design)

為測試預期輸出明確選定獨立的真相來源（如人工驗證標準表、代數不變量或簡化參考模型），嚴禁在測試中複製同一套可能出錯的正式公式造成套套邏輯。

**Prompt 範例:**

```text
請修正 `amortization.spec.ts` 中的循環驗證斷言，移除複製自正式程式的計算公式，改採獨立的測試預言機設計（Test Oracle Design）：使用經會計核對的標準攤還表加上期末餘額歸零不變量。
```

**標籤:** `testing` `specification` `verification`

**相關術語:** [蛻變測試](./boundary-and-contract-testing.md#蛻變測試-metamorphic-testing) · [差分測試](./boundary-and-contract-testing.md#差分測試-differential-testing) · [性質導向測試（PBT）](./boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt) · [黃金評估資料集](../ai-engineering/evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [LLM 裁判評估（LLM-as-a-Judge）](../ai-engineering/evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge) · [LLM 裁判評估偏差（位置、冗長與自我偏好）](../ai-engineering/failure-modes-and-anti-patterns.md#llm-裁判評估偏差位置冗長與自我偏好-llm-judge-biases-position-verbosity-self-preference)

---

## 斷言輪盤反模式 (Assertion Roulette)

單一測試塞入過多不相關或缺乏說明的斷言，導致 CI 失敗時難以一眼判斷哪項業務規則破損，且後續斷言完全無法被評估的測試異味。

**Prompt 範例:**

```text
請消除 `user-onboarding.test.ts` 中的斷言輪盤（Assertion Roulette）：將不相關情境拆分為獨立測試、同概念改用單一結構比對（`toMatchObject`），並在迴圈斷言中加上具診斷意義的錯誤訊息。
```

**標籤:** `testing` `anti-pattern` `diagnostics`

**相關術語:** [準備-執行-斷言（AAA）](./test-architecture.md#準備-執行-斷言aaa-arrange-act-assert-aaa) · [表格驅動測試](./test-architecture.md#表格驅動測試-table-driven-testing)

---

## 記憶體與資源洩漏測試 (Memory & Resource Leak Testing)

反覆建立、操作並釋放元件、事件監聽器或連線的自動化測試，斷言堆積記憶體增長受控、無殘留物件參照，且不遺留未關閉的計時器或檔案控制代碼。

**Prompt 範例:**

```text
請為 `EventStreamClient` 新增記憶體與資源洩漏測試（Memory & Resource Leak Testing）：反覆連線、訂閱、推送 1,000 筆事件並關閉 50 輪，斷言無殘留 EventEmitter 監聽器、無未關閉 Socket，且 GC 後堆積記憶體保持平穩。
```

**標籤:** `testing` `memory` `reliability`

**相關術語:** [浸泡（耐久）測試](./reliability-and-test-quality.md#浸泡耐久測試-soak-endurance-testing) · [測試治具](./test-architecture.md#測試治具-test-harness) · [訂閱與監聽器清理](../frontend/performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [游離 DOM 樹記憶體洩漏（Detached DOM Leak）](../frontend/failure-modes-and-anti-patterns.md#游離-dom-樹記憶體洩漏detached-dom-leak-detached-dom-tree-memory-leak) · [OOMKill（退出碼 137）與記憶體上限震盪](../devops/failure-modes-and-anti-patterns.md#oomkill退出碼-137與記憶體上限震盪-oomkill-exit-code-137-memory-limit-thrashing)
