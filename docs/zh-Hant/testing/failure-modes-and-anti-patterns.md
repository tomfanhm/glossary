---
title: "測試邊界案例、失效模式與反模式"
domain: testing
topic: failure-modes-and-anti-patterns
lang: zh-Hant
tags:
  - testing
  - failure-modes-and-anti-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/testing/failure-modes-and-anti-patterns.md) | **繁體中文** | [日本語](../../ja/testing/failure-modes-and-anti-patterns.md)

# 測試邊界案例、失效模式與反模式

> **軟體測試** — 具名的測試壞味道、非同步與時序失效模式，以及會悄悄侵蝕測試訊號或造成「假綠燈」的隱微邊界陷阱。

## 本頁術語

- [套套邏輯測試（鏡像斷言） (Tautological Test (Mirror Assertion))](#套套邏輯測試鏡像斷言-tautological-test-mirror-assertion)
- [測試內條件分支邏輯 (Conditional Test Logic)](#測試內條件分支邏輯-conditional-test-logic)
- [神秘訪客反模式 (Mystery Guest Anti-Pattern)](#神秘訪客反模式-mystery-guest-anti-pattern)
- [貪婪測試（大雜燴測試） (Eager Test (Kitchen-Sink Test))](#貪婪測試大雜燴測試-eager-test-kitchen-sink-test)
- [無斷言測試（覆蓋率表演） (Assertion-Free Test (Coverage Theater))](#無斷言測試覆蓋率表演-assertion-free-test-coverage-theater)
- [例外測試靜默通過 (Silent Exception-Test Pass)](#例外測試靜默通過-silent-exception-test-pass)
- [實作細節耦合 (Implementation-Detail Coupling)](#實作細節耦合-implementation-detail-coupling)
- [冰淇淋甜筒反模式 (Ice-Cream Cone Anti-Pattern)](#冰淇淋甜筒反模式-ice-cream-cone-anti-pattern)
- [快照橡皮圖章化（盲目更新） (Snapshot Rubber-Stamping)](#快照橡皮圖章化盲目更新-snapshot-rubber-stamping)
- [僅供測試的正式碼後門 (Test-Only Production Hooks)](#僅供測試的正式碼後門-test-only-production-hooks)
- [固定休眠同步反模式 (Sleep-Based Synchronization)](#固定休眠同步反模式-sleep-based-synchronization)
- [未等待非同步與開啟控制碼洩漏 (Unawaited Async & Open-Handle Leak)](#未等待非同步與開啟控制碼洩漏-unawaited-async-open-handle-leak)
- [虛擬計時器微任務死鎖 (Fake-Timer Microtask Deadlock)](#虛擬計時器微任務死鎖-fake-timer-microtask-deadlock)
- [不穩定測試重試遮蔽 (Flaky Retry Masking)](#不穩定測試重試遮蔽-flaky-retry-masking)
- [時鐘與曆法邊界不穩定性 (Clock & Calendar Boundary Flakiness)](#時鐘與曆法邊界不穩定性-clock-calendar-boundary-flakiness)
- [浮點數精確相等陷阱 (Floating-Point Equality Trap)](#浮點數精確相等陷阱-floating-point-equality-trap)
- [Unicode 與語系邊界測試 (Unicode & Locale Edge-Case Testing)](#unicode-與語系邊界測試-unicode-locale-edge-case-testing)
- [測試資料庫方言落差 (Test-DB Dialect Parity Gap)](#測試資料庫方言落差-test-db-dialect-parity-gap)
- [脆弱測試 (Fragile Test)](#脆弱測試-fragile-test)
- [敏感相等斷言 (Sensitive Equality)](#敏感相等斷言-sensitive-equality)
- [泛用肥大測試裝置 (General Fixture)](#泛用肥大測試裝置-general-fixture)
- [鏈式相依測試 (Chained Tests (Interacting Tests))](#鏈式相依測試-chained-tests-interacting-tests)
- [後門狀態操作 (Back Door Manipulation)](#後門狀態操作-back-door-manipulation)
- [測試執行資源爭奪戰 (Test Run War)](#測試執行資源爭奪戰-test-run-war)

---

## 套套邏輯測試（鏡像斷言） (Tautological Test (Mirror Assertion))

在斷言中重複實作正式程式碼公式，或只驗證 Mock 回傳了測試剛設定的值，導致就算業務需求壞掉測試仍永遠通過。

**Prompt 範例:**

```text
請審查 `pricing.spec.ts` 中是否存在套套邏輯測試（Tautological Test），把複製 `calculateDiscount()` 邏輯來算期望值的斷言，改為具體、人工驗證過的業務範例與不變量。
```

**標籤:** `testing` `anti-pattern` `assertion-quality`

**相關術語:** [測試預言機設計](./reliability-and-test-quality.md#測試預言機設計-test-oracle-design) · [變異測試](./boundary-and-contract-testing.md#變異測試-mutation-testing) · [無斷言測試（覆蓋率表演）](./failure-modes-and-anti-patterns.md#無斷言測試覆蓋率表演-assertion-free-test-coverage-theater) · [過度模擬（模擬脆弱性）](./test-doubles-and-isolation.md#過度模擬模擬脆弱性-over-mocking-mock-induced-fragility) · [提示詞過度擬合與評估汙染](../ai-engineering/failure-modes-and-anti-patterns.md#提示詞過度擬合與評估汙染-prompt-overfitting-eval-contamination)

---

## 測試內條件分支邏輯 (Conditional Test Logic)

在測試本體中寫入 `if`/`else`、`switch` 或帶條件的迴圈，使斷言可能依執行期狀態被悄悄略過，讓測試本身變成未經測試的程式。

**Prompt 範例:**

```text
請移除 `search.spec.ts` 中的所有條件分支測試邏輯（如 `if (items.length > 0)` 與 `switch` 斷言），將各情境拆成明確且確定性的獨立測試或表格驅動測試。
```

**標籤:** `testing` `anti-pattern` `determinism`

**相關術語:** [表格驅動測試](./test-architecture.md#表格驅動測試-table-driven-testing) · [例外測試靜默通過](./failure-modes-and-anti-patterns.md#例外測試靜默通過-silent-exception-test-pass) · [準備-執行-斷言（AAA）](./test-architecture.md#準備-執行-斷言aaa-arrange-act-assert-aaa)

---

## 神秘訪客反模式 (Mystery Guest Anti-Pattern)

測試結果仰賴外部檔案、共享種子腳本或遠端前置 Fixture，在測試程式碼內看不出關鍵輸入條件，導致因果關係晦澀且極易因共享資料變動而斷裂。

**Prompt 範例:**

```text
請重構 `invoice-export.spec.ts` 以消除神秘訪客反模式（Mystery Guest Anti-Pattern）：移除對共享 `fixtures/seed-db.sql` 的相依，改用行內 `InvoiceBuilder` 明確宣告觸發斷言的免稅客戶欄位。
```

**標籤:** `testing` `anti-pattern` `readability`

**相關術語:** [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test)

---

## 貪婪測試（大雜燴測試） (Eager Test (Kitchen-Sink Test))

在單一測試案例中連續驗證多個無關行為或生命週期轉換，一旦前半段失敗就會遮蔽後續回歸錯誤，且難以定位究竟哪項需求破損。

**Prompt 範例:**

```text
請將 `account.spec.ts` 中長達 180 行的貪婪測試（Eager Test）`testUserLifecycle` 拆分為各自獨立的聚焦測試，分別以隔離 Fixture 驗證註冊、信箱驗證、角色升級與停權。
```

**標籤:** `testing` `anti-pattern` `maintainability`

**相關術語:** [斷言輪盤反模式](./reliability-and-test-quality.md#斷言輪盤反模式-assertion-roulette) · [準備-執行-斷言（AAA）](./test-architecture.md#準備-執行-斷言aaa-arrange-act-assert-aaa) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing)

---

## 無斷言測試（覆蓋率表演） (Assertion-Free Test (Coverage Theater))

僅執行正式程式碼以拉高行或分支覆蓋率，卻未驗證回傳值、狀態變更或副作用（常見僅斷言不拋出例外），製造虛假的安全感。

**Prompt 範例:**

```text
請掃描 `tests/services/` 找出無斷言測試（Assertion-Free Test）或僅寫 `expect(() => fn()).not.toThrow()` 的薄弱測試，逐一補上具體回傳內容、持久化狀態或領域事件的斷言。
```

**標籤:** `testing` `anti-pattern` `coverage`

**相關術語:** [變異測試](./boundary-and-contract-testing.md#變異測試-mutation-testing) · [分支與條件覆蓋率](./reliability-and-test-quality.md#分支與條件覆蓋率-branch-condition-coverage) · [套套邏輯測試（鏡像斷言）](./failure-modes-and-anti-patterns.md#套套邏輯測試鏡像斷言-tautological-test-mirror-assertion)

---

## 例外測試靜默通過 (Silent Exception-Test Pass)

使用 `try { await fn(); } catch (err) { expect(err)... }` 驗證錯誤卻未在 `fn()` 意外成功時主動失敗，導致錯誤檢查被誤刪時測試仍靜默亮綠燈。

**Prompt 範例:**

```text
請將 `auth.spec.ts` 中所有 `try/catch` 例外驗證改寫為 `await expect(login(badCreds)).rejects.toThrow(InvalidCredentialsError)`（或加上 `expect.assertions(1)`），杜絕例外測試靜默通過（Silent Exception-Test Pass）。
```

**標籤:** `testing` `failure-mode` `error-handling`

**相關術語:** [測試內條件分支邏輯](./failure-modes-and-anti-patterns.md#測試內條件分支邏輯-conditional-test-logic) · [無斷言測試（覆蓋率表演）](./failure-modes-and-anti-patterns.md#無斷言測試覆蓋率表演-assertion-free-test-coverage-theater) · [未等待非同步與開啟控制碼洩漏](./failure-modes-and-anti-patterns.md#未等待非同步與開啟控制碼洩漏-unawaited-async-open-handle-leak)

---

## 實作細節耦合 (Implementation-Detail Coupling)

測試直接斷言私有函式、內部狀態欄位、暫時性 CSS 類別或精確呼叫順序，而非公開可觀測行為，導致完全不影響功能的重構就弄壞大批測試。

**Prompt 範例:**

```text
請重構 `CheckoutForm.spec.tsx` 以解除實作細節耦合（Implementation-Detail Coupling）：停止查詢 `.btn-primary-v2` 或讀取內部 Hook 狀態，改用無障礙角色、標籤與送出酬載進行斷言。
```

**標籤:** `testing` `anti-pattern` `refactoring`

**相關術語:** [過度模擬（模擬脆弱性）](./test-doubles-and-isolation.md#過度模擬模擬脆弱性-over-mocking-mock-induced-fragility) · [社交型單元測試](./test-architecture.md#社交型單元測試-sociable-unit-test) · [頁面物件模型（POM）](./test-architecture.md#頁面物件模型pom-page-object-model-pom) · [無障礙名稱計算（Accessible Name）](../frontend/accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation)

---

## 冰淇淋甜筒反模式 (Ice-Cream Cone Anti-Pattern)

測試分佈頭重腳輕，堆滿緩慢脆弱的端對端瀏覽器測試與人工驗收，底層單元與整合測試卻極度薄弱，造成 CI 拖慢與高不穩定率。

**Prompt 範例:**

```text
請檢視現有 Playwright 套件是否存在冰淇淋甜筒反模式（Ice-Cream Cone Anti-Pattern）：找出目前僅靠完整瀏覽器流程驗證的表單校驗與計價規則，將其下移至快速的整合與單元測試。
```

**標籤:** `testing` `anti-pattern` `architecture`

**相關術語:** [測試獎盃模型](./test-architecture.md#測試獎盃模型-testing-trophy) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [平行測試分片](./reliability-and-test-quality.md#平行測試分片-parallel-test-sharding) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates)

---

## 快照橡皮圖章化（盲目更新） (Snapshot Rubber-Stamping)

維護過於龐大且充滿雜訊的結構快照，導致無關修改也會失敗，進而養成開發者盲目執行 `--update-snapshots` 並把真實回歸錯誤直接寫入基準線的惡性循環。

**Prompt 範例:**

```text
請消除 `Dashboard.spec.tsx` 中的快照橡皮圖章化（Snapshot Rubber-Stamping）：刪除 900 行的整頁 DOM 快照，改以精準的行內斷言驗證 KPI 數值、錯誤橫幅與空狀態呈現。
```

**標籤:** `testing` `anti-pattern` `snapshot`

**相關術語:** [結構化快照測試](./boundary-and-contract-testing.md#結構化快照測試-structural-snapshot-testing) · [核准測試](./test-architecture.md#核准測試-approval-testing) · [視覺回歸測試](./boundary-and-contract-testing.md#視覺回歸測試-visual-regression-testing)

---

## 僅供測試的正式碼後門 (Test-Only Production Hooks)

在正式程式碼中直接塞入 `NODE_ENV === 'test'` 判斷、測試專用重置端點或公開 Setter，使測試跑的邏輯與線上分歧，並引入潛在資安與狀態污染風險。

**Prompt 範例:**

```text
請移除 `rateLimiter.ts` 中所有 `if (process.env.NODE_ENV === 'test')` 繞過分支與 `resetCacheForTests()` 僅供測試的正式碼後門（Test-Only Production Hooks），改以乾淨的建構子相依注入接縫取代。
```

**標籤:** `testing` `anti-pattern` `architecture`

**相關術語:** [測試接縫](./test-doubles-and-isolation.md#測試接縫-test-seam) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [記憶體假物件](./test-doubles-and-isolation.md#記憶體假物件-in-memory-fake) · [功能開關](../devops/deployment-and-release.md#功能開關-feature-flags)

---

## 固定休眠同步反模式 (Sleep-Based Synchronization)

在測試中硬寫 `sleep(500)` 或 `waitForTimeout()` 來等待非同步工作完成，在快機器上白白浪費 CI 時間，在 CPU 忙碌時又會隨機逾時失敗。

**Prompt 範例:**

```text
請移除 `notifications.e2e.ts` 中所有寫死的 `page.waitForTimeout()` 與 `setTimeout` 固定休眠同步（Sleep-Based Synchronization），改為事件驅動等待或針對 Toast 元件的有界非同步輪詢斷言。
```

**標籤:** `testing` `anti-pattern` `flakiness`

**相關術語:** [非同步輪詢斷言](./test-doubles-and-isolation.md#非同步輪詢斷言-async-polling-assertion-awaitility) · [虛擬時鐘／確定性時間](./test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [不穩定測試隔離區](./reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine)

---

## 未等待非同步與開啟控制碼洩漏 (Unawaited Async & Open-Handle Leak)

測試結束後仍殘留未 `await` 的 Promise、未清除的 `setInterval` 或未關閉的連線控制碼，導致斷言跨測試污染、錯誤被吞沒或 CI 執行程序卡死不退出。

**Prompt 範例:**

```text
請診斷 `worker-queue.spec.ts` 在 Jest 中回報開啟控制碼洩漏（Unawaited Async & Open-Handle Leak）的原因：確保所有背景輪詢、Redis 用戶端與待決 Promise 都在 `afterEach` 確實等待並關閉，且遇到未處理拒絕即令測試失敗。
```

**標籤:** `testing` `failure-mode` `async`

**相關術語:** [共享可變狀態洩漏](./test-doubles-and-isolation.md#共享可變狀態洩漏-shared-mutable-state-leakage) · [記憶體與資源洩漏測試](./reliability-and-test-quality.md#記憶體與資源洩漏測試-memory-resource-leak-testing) · [例外測試靜默通過](./failure-modes-and-anti-patterns.md#例外測試靜默通過-silent-exception-test-pass) · [訂閱與監聽器清理](../frontend/performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [結構化併發（Structured Concurrency）](../backend/concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency)

---

## 虛擬計時器微任務死鎖 (Fake-Timer Microtask Deadlock)

將虛擬時鐘與 `async/await` 混用時，因同步推進計時器而錯過尚未排程的 Promise 微任務，或在推進虛擬時間前就 `await` 重試迴圈而導致測試永久卡死。

**Prompt 範例:**

```text
請修復 `backoff-client.spec.ts` 的虛擬計時器微任務死鎖（Fake-Timer Microtask Deadlock）：將同步的 `vi.advanceTimersByTime()` 改為 `await vi.advanceTimersByTimeAsync()`，並在推進時間的同時掛載對最終拒絕 Promise 的斷言。
```

**標籤:** `testing` `failure-mode` `async`

**相關術語:** [虛擬時鐘／確定性時間](./test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [未等待非同步與開啟控制碼洩漏](./failure-modes-and-anti-patterns.md#未等待非同步與開啟控制碼洩漏-unawaited-async-open-handle-leak) · [確定性併發測試](./reliability-and-test-quality.md#確定性併發測試-deterministic-concurrency-testing) · [事件迴圈飢餓與非同步執行緒阻塞](../backend/concurrency-resilience.md#事件迴圈飢餓與非同步執行緒阻塞-event-loop-starvation-blocking-async-threads)

---

## 不穩定測試重試遮蔽 (Flaky Retry Masking)

在 CI 設定中全面開啟失敗自動重試（如 `retries: 3`）直到亮綠燈卻不追蹤不穩定率或修復根因，將真實的線上競態條件與連線池耗盡缺陷掩蓋掉。

**Prompt 範例:**

```text
請停用單元與整合測試套件的全面 CI 自動重試以終止不穩定測試重試遮蔽（Flaky Retry Masking）；僅在 E2E 工作保留最多 1 次重試，並強制上報不穩定遙測且在失敗率超過 1% 時自動開立 Issue。
```

**標籤:** `testing` `anti-pattern` `ci`

**相關術語:** [不穩定測試隔離區](./reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine) · [資料競態偵測](./reliability-and-test-quality.md#資料競態偵測-data-race-detection) · [測試順序隨機化](./reliability-and-test-quality.md#測試順序隨機化-test-order-randomization) · [亞穩態失效與重試放大風暴](../devops/failure-modes-and-anti-patterns.md#亞穩態失效與重試放大風暴-metastable-failure-retry-amplification) · [告警疲勞與告警抖動（反模式）](../devops/failure-modes-and-anti-patterns.md#告警疲勞與告警抖動反模式-alert-fatigue-flapping-alerts-anti-pattern)

---

## 時鐘與曆法邊界不穩定性 (Clock & Calendar Boundary Flakiness)

平日皆正常通過，卻在 UTC 午夜前後、月底（如 1 月 31 日加 1 個月）、閏日（2 月 29 日）或日光節約時間切換時失敗的測試，主因是依賴系統牆鐘或隱含本機時區假設。

**Prompt 範例:**

```text
請為 `BillingCycle.nextRenewalDate()` 補齊時鐘與曆法邊界測試（Clock & Calendar Boundary Flakiness）：以虛擬時鐘鎖定 1 月 31 日、閏年 2 月 29 日、日光節約前後切換點與非 UTC 時區下的 23:59:59 UTC。
```

**標籤:** `testing` `edge-case` `time`

**相關術語:** [虛擬時鐘／確定性時間](./test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [邊界值分析（BVA）](./boundary-and-contract-testing.md#邊界值分析bva-boundary-value-analysis-bva) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [時鐘偏移與非單調系統時間缺陷](../backend/concurrency-resilience.md#時鐘偏移與非單調系統時間缺陷-clock-skew-non-monotonic-wall-clock-bugs) · [時鐘偏移與憑證靜默過期懸崖](../devops/failure-modes-and-anti-patterns.md#時鐘偏移與憑證靜默過期懸崖-clock-skew-silent-certificate-expiry-cliff)

---

## 浮點數精確相等陷阱 (Floating-Point Equality Trap)

對 IEEE 754 浮點運算結果使用嚴格 `===` 斷言（或忽略 `NaN`、`-0`、`Infinity`），導致二進位捨入誤差引發脆弱失敗，或在金融金額計算中掩蓋精度遺失。

**Prompt 範例:**

```text
請審查 `analytics.spec.ts` 中的數值斷言以排除浮點數精確相等陷阱（Floating-Point Equality Trap）：統計比率改用容差比對（`toBeCloseTo`），金額改以最小貨幣整數單位或 Decimal 斷言，並補測 `NaN` 與 `-0`。
```

**標籤:** `testing` `edge-case` `numerics`

**相關術語:** [邊界值分析（BVA）](./boundary-and-contract-testing.md#邊界值分析bva-boundary-value-analysis-bva) · [性質導向測試（PBT）](./boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt) · [往返不變性](./boundary-and-contract-testing.md#往返不變性-round-trip-property) · [浮點精度漂移（遠離原點抖動）](../game-dev/failure-modes.md#浮點精度漂移遠離原點抖動-floating-point-precision-drift-origin-jitter) · [複式記帳總帳建模](../backend/database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [顯式歐拉能量爆炸（積分器發散）](../game-dev/failure-modes.md#顯式歐拉能量爆炸積分器發散-explicit-euler-energy-blowup-integrator-instability) · [半隱式（辛）歐拉積分](../game-dev/physics.md#半隱式辛歐拉積分-semi-implicit-symplectic-euler-integration)

---

## Unicode 與語系邊界測試 (Unicode & Locale Edge-Case Testing)

針對字串長度計算、截斷、排序與大小寫轉換，明確測試輔助平面表情符號、ZWJ 字素叢集、NFC/NFD 正規化差異、RTL 雙向文字以及特定語系大小寫規則（如土耳其語 `İ`/`ı`）。

**Prompt 範例:**

```text
請為 `truncateBio()` 與 `normalizeSlug()` 新增 Unicode 與語系邊界測試（Unicode & Locale Edge-Case Testing），涵蓋 ZWJ 組合表情符號、組合重音符號（NFC 與 NFD）、中日韓字元、RTL 阿拉伯文與土耳其語 `İ` 大小寫折疊。
```

**標籤:** `testing` `edge-case` `internationalization`

**相關術語:** [邊界值分析（BVA）](./boundary-and-contract-testing.md#邊界值分析bva-boundary-value-analysis-bva) · [等價類劃分](./boundary-and-contract-testing.md#等價類劃分-equivalence-partitioning) · [性質導向測試（PBT）](./boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt) · [Unicode 正規化與同形字繞過](../security/failure-modes-and-anti-patterns.md#unicode-正規化與同形字繞過-unicode-normalization-homograph-bypass) · [RTL 與雙向文字排版破版](../ui-ux/failure-modes-and-anti-patterns.md#rtl-與雙向文字排版破版-rtl-bidirectional-bidi-layout-breakage) · [物理方向 CSS 與譯文膨脹破版（i18n／RTL 邊界案例）](../frontend/failure-modes-and-anti-patterns.md#物理方向-css-與譯文膨脹破版i18nrtl-邊界案例-physical-css-text-expansion-breakage-i18nrtl-edge-case) · [輸入法組字邊界問題（IME `isComposing`）](../frontend/failure-modes-and-anti-patterns.md#輸入法組字邊界問題ime-iscomposing-ime-composition-edge-case-iscomposing)

---

## 測試資料庫方言落差 (Test-DB Dialect Parity Gap)

整合測試使用輕量替代資料庫（如記憶體 SQLite 或 H2），正式環境卻部署 Postgres 或 MySQL，導致鎖定語意、JSONB 查詢、排序規則與隔離層級的線上專屬錯誤完全漏測。

**Prompt 範例:**

```text
請消除 `orders.integration.spec.ts` 的測試資料庫方言落差（Test-DB Dialect Parity Gap）：將記憶體 SQLite 替換為 Testcontainers Postgres 16 實例，確保 `FOR UPDATE SKIP LOCKED`、部分唯一索引與 JSONB 運算子都能忠實驗證。
```

**標籤:** `testing` `failure-mode` `database`

**相關術語:** [臨時測試容器（Testcontainers）](./test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers) · [交易回滾測試隔離](./test-doubles-and-isolation.md#交易回滾測試隔離-transactional-test-rollback) · [交易隔離層級](../backend/database-modeling.md#交易隔離層級-transaction-isolation-levels) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](../backend/database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [關聯與 JSONB 混合結構](../backend/database-modeling.md#關聯與-jsonb-混合結構-hybrid-relational-jsonb-schema)

---

## 脆弱測試 (Fragile Test)

在不改變外部行為的重構或無關變更下就會破損的測試（源於介面、行為、資料或環境過度敏感），使測試套件從重構安全網淪為沉重維護負擔。

**Prompt 範例:**

```text
請診斷 `checkout.spec.ts` 每次調整介面文案就大面積失敗的脆弱測試（Fragile Test）問題：將 CSS 類別與完整字串選取器改為無障礙角色查詢，並移除對內部輔助函式呼叫次數的耦合斷言。
```

**標籤:** `testing` `anti-pattern` `maintainability`

**相關術語:** [實作細節耦合](./failure-modes-and-anti-patterns.md#實作細節耦合-implementation-detail-coupling) · [過度模擬（模擬脆弱性）](./test-doubles-and-isolation.md#過度模擬模擬脆弱性-over-mocking-mock-induced-fragility) · [敏感相等斷言](./failure-modes-and-anti-patterns.md#敏感相等斷言-sensitive-equality) · [狀態驗證與行為驗證](./reliability-and-test-quality.md#狀態驗證與行為驗證-state-vs-behavior-verification) · [複合元件模式](../frontend/rendering-and-architecture.md#複合元件模式-compound-components) · [元件狀態矩陣](../ui-ux/information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix)

---

## 敏感相等斷言 (Sensitive Equality)

測試直接比對整段序列化字串（如 `toString()`、排版後的 JSON、原始 HTML 或完整錯誤文案）而非結構化欄位，只要無傷大雅的縮排、欄位順序或措辭改變便引發誤報失敗。

**Prompt 範例:**

```text
請消除 `error-formatter.spec.ts` 中的敏感相等斷言（Sensitive Equality）：停止比對完整多行錯誤文案字串，改為驗證結構化的 `error.code`、`error.field` 與關鍵領域數值。
```

**標籤:** `testing` `anti-pattern` `assertions`

**相關術語:** [脆弱測試](./failure-modes-and-anti-patterns.md#脆弱測試-fragile-test) · [快照橡皮圖章化（盲目更新）](./failure-modes-and-anti-patterns.md#快照橡皮圖章化盲目更新-snapshot-rubber-stamping) · [自訂領域斷言](./reliability-and-test-quality.md#自訂領域斷言-custom-assertion) · [實作細節耦合](./failure-modes-and-anti-patterns.md#實作細節耦合-implementation-detail-coupling)

---

## 泛用肥大測試裝置 (General Fixture)

單一臃腫的 `beforeEach` 或共用前置區塊建立龐大物件圖來迎合整份檔案的所有測試，導致執行變慢、因果輸入不明，且一改動就波及無關測試的壞味道。

**Prompt 範例:**

```text
請拆解 `orders.spec.ts` 中長達 140 行的泛用肥大測試裝置（General Fixture）：將共用邏輯改為輕量建立方法，讓每個測試各自以最小化裝置明確宣告其前置條件。
```

**標籤:** `testing` `anti-pattern` `fixtures`

**相關術語:** [最小化測試裝置](./test-architecture.md#最小化測試裝置-minimal-fixture) · [神秘訪客反模式](./failure-modes-and-anti-patterns.md#神秘訪客反模式-mystery-guest-anti-pattern) · [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder) · [建立方法（委派前置準備）](./test-architecture.md#建立方法委派前置準備-creation-method-delegated-setup) · [脆弱測試](./failure-modes-and-anti-patterns.md#脆弱測試-fragile-test)

---

## 鏈式相依測試 (Chained Tests (Interacting Tests))

後續測試仰賴前面測試所遺留的狀態變更或建立的資料，必須依照固定順序執行才會通過；一旦單獨執行、並行跑或隨機排序就會引發連鎖失敗。

**Prompt 範例:**

```text
請拆開 `project-crud.spec.ts` 中的鏈式相依測試（Chained Tests），消除 `update` 與 `delete` 測試對 `create` 測試所遺留 `createdProjectId` 的依賴，讓每個測試各自建立獨立資料。
```

**標籤:** `testing` `anti-pattern` `determinism`

**相關術語:** [測試順序隨機化](./reliability-and-test-quality.md#測試順序隨機化-test-order-randomization) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [共享可變狀態洩漏](./test-doubles-and-isolation.md#共享可變狀態洩漏-shared-mutable-state-leakage) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [開發與正式環境一致性（Dev/Prod Parity）](../devops/deployment-and-release.md#開發與正式環境一致性devprod-parity-devprod-environment-parity)

---

## 後門狀態操作 (Back Door Manipulation)

繞過受測系統公開 API，直接寫入底層資料庫建立測試資料或查詢內部資料表來驗證結果；偶爾可加速複雜前置準備，但濫用會讓測試緊密耦合於內部結構。

**Prompt 範例:**

```text
請檢視 `subscription.integration.spec.ts` 是否濫用後門狀態操作（Back Door Manipulation）：僅在遺留資料遷移情境保留原始 SQL 種資料，其餘工作流程準備與驗證一律改回透過公開的 `SubscriptionService` API。
```

**標籤:** `testing` `fixtures` `coupling`

**相關術語:** [脆弱測試](./failure-modes-and-anti-patterns.md#脆弱測試-fragile-test) · [實作細節耦合](./failure-modes-and-anti-patterns.md#實作細節耦合-implementation-detail-coupling) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [資料庫沙盒隔離](./test-doubles-and-isolation.md#資料庫沙盒隔離-database-sandbox)

---

## 測試執行資源爭奪戰 (Test Run War)

多個並行測試執行緒、重疊的 CI 建置或不同開發者同時搶用固定通訊埠、共享資料庫列或固定暫存檔路徑，導致彼此互相覆寫並產生隨機失敗的失效模式。

**Prompt 範例:**

```text
請消除 `webhook.spec.ts` 中的測試執行資源爭奪戰（Test Run War）：將寫死的通訊埠 `8085`、固定路徑 `/tmp/export.csv` 與固定信箱 `admin@example.com` 改為動態埠 `0`、`mkdtemp` 與每測試獨立 UUID。
```

**標籤:** `testing` `concurrency` `flakiness`

**相關術語:** [資料庫沙盒隔離](./test-doubles-and-isolation.md#資料庫沙盒隔離-database-sandbox) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [平行測試分片](./reliability-and-test-quality.md#平行測試分片-parallel-test-sharding) · [共享可變狀態洩漏](./test-doubles-and-isolation.md#共享可變狀態洩漏-shared-mutable-state-leakage) · [不穩定測試隔離區](./reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine) · [一次性 CI 執行器](../devops/ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [管線併發控制](../devops/ci-cd-pipelines.md#管線併發控制-pipeline-concurrency-control)
