---
title: "測試替身、模擬與環境隔離"
domain: testing
topic: test-doubles-and-isolation
lang: zh-Hant
tags:
  - testing
  - test-doubles-and-isolation
---

[← 返回詞彙表索引](../README.md) · [English](../../en/testing/test-doubles-and-isolation.md) | **繁體中文** | [日本語](../../ja/testing/test-doubles-and-isolation.md)

# 測試替身、模擬與環境隔離

> **軟體測試** — 用於替換外部相依、控制時間與隨機性、攔截網路邊界，以及消除脆弱模擬與共享狀態洩漏的精準測試術語。

## 本頁術語

- [測試替身 (Test Double)](#測試替身-test-double)
- [記憶體假物件 (In-Memory Fake)](#記憶體假物件-in-memory-fake)
- [測試樁 (Test Stub)](#測試樁-test-stub)
- [測試間諜 (Test Spy)](#測試間諜-test-spy)
- [模擬物件 (Mock Object)](#模擬物件-mock-object)
- [測試接縫 (Test Seam)](#測試接縫-test-seam)
- [虛擬時鐘／確定性時間 (Fake Clock / Deterministic Time)](#虛擬時鐘確定性時間-fake-clock-deterministic-time)
- [固定種子偽隨機產生器 (Seeded PRNG)](#固定種子偽隨機產生器-seeded-prng)
- [網路層攔截模擬 (Network Interception Mocking)](#網路層攔截模擬-network-interception-mocking)
- [錄製重播測試（VCR） (Record-and-Replay (VCR))](#錄製重播測試vcr-record-and-replay-vcr)
- [臨時測試容器（Testcontainers） (Ephemeral Containers (Testcontainers))](#臨時測試容器testcontainers-ephemeral-containers-testcontainers)
- [交易回滾測試隔離 (Transactional Test Rollback)](#交易回滾測試隔離-transactional-test-rollback)
- [過度模擬（模擬脆弱性） (Over-Mocking (Mock-Induced Fragility))](#過度模擬模擬脆弱性-over-mocking-mock-induced-fragility)
- [模擬偏移 (Mock Drift)](#模擬偏移-mock-drift)
- [共享可變狀態洩漏 (Shared Mutable State Leakage)](#共享可變狀態洩漏-shared-mutable-state-leakage)
- [沙盒／虛擬檔案系統測試 (Sandboxed / Virtual Filesystem Testing)](#沙盒虛擬檔案系統測試-sandboxed-virtual-filesystem-testing)
- [非同步輪詢斷言 (Async Polling Assertion (Awaitility))](#非同步輪詢斷言-async-polling-assertion-awaitility)
- [故障注入測試替身 (Fault Injection Double)](#故障注入測試替身-fault-injection-double)
- [自我初始化假物件 (Self-Initializing Fake)](#自我初始化假物件-self-initializing-fake)
- [啞物件（佔位替身） (Dummy Object)](#啞物件佔位替身-dummy-object)
- [測試專用子類別 (Test-Specific Subclass)](#測試專用子類別-test-specific-subclass)
- [可組態測試替身 (Configurable Test Double)](#可組態測試替身-configurable-test-double)
- [資料表清空拆卸策略 (Table Truncation Teardown)](#資料表清空拆卸策略-table-truncation-teardown)
- [資料庫沙盒隔離 (Database Sandbox)](#資料庫沙盒隔離-database-sandbox)

---

## 測試替身 (Test Double)

測試中用來取代正式相依元件的總稱，細分為啞物件（Dummy）、樁（Stub）、間諜（Spy）、模擬物件（Mock）與假物件（Fake），有助於選擇最不脆弱的替代方案。

**Prompt 範例:**

```text
請檢視 `billing.spec.ts` 中的測試替身（Test Double）：凡是只需控制回傳值或驗證最終狀態的案例，請將過度嚴格的模擬物件改為輕量樁或記憶體假物件。
```

**標籤:** `testing` `mocking` `isolation`

**相關術語:** [記憶體假物件](./test-doubles-and-isolation.md#記憶體假物件-in-memory-fake) · [測試樁](./test-doubles-and-isolation.md#測試樁-test-stub) · [測試間諜](./test-doubles-and-isolation.md#測試間諜-test-spy) · [模擬物件](./test-doubles-and-isolation.md#模擬物件-mock-object)

---

## 記憶體假物件 (In-Memory Fake)

以記憶體資料結構實作完整介面語意（例如以 `Map` 實作的 `FakeUserRepository`）的輕量可運作替代品，不需碰觸磁碟或網路即可維持真實行為。

**Prompt 範例:**

```text
請實作 `InMemoryOrderRepository` 記憶體假物件（In-Memory Fake），落實訂單 ID 唯一性與跟 Postgres 版本一致的查詢篩選條件，並以共用合約測試驗證兩者行為一致。
```

**標籤:** `testing` `test-double` `repository`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [社交型單元測試](./test-architecture.md#社交型單元測試-sociable-unit-test) · [模擬偏移](./test-doubles-and-isolation.md#模擬偏移-mock-drift)

---

## 測試樁 (Test Stub)

僅提供預設罐頭回應來控制受測程式間接輸入（如匯率或功能開關）的測試替身，不對呼叫次數或順序做斷言。

**Prompt 範例:**

```text
請在 `CurrencyConverter` 測試中注入回傳 `1 USD = 150 JPY` 的 `FixedExchangeRateStub` 測試樁（Test Stub），只驗證轉換結果而不斷言匯率服務的呼叫次數。
```

**標籤:** `testing` `test-double` `state-verification`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [測試間諜](./test-doubles-and-isolation.md#測試間諜-test-spy) · [故障注入測試替身](./test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double)

---

## 測試間諜 (Test Spy)

記錄協作者被呼叫的參數與次數（亦可同時轉發給真實物件）的測試替身，讓測試在執行階段後能驗證間接副作用。

**Prompt 範例:**

```text
請建立實作 `AuditLogger` 的 `AuditLogSpy` 測試間諜（Test Spy），在登入測試中收集發出的安全事件，並斷言已記錄帶有正確使用者 ID 的 `PASSWORD_LOCKED` 事件。
```

**標籤:** `testing` `test-double` `observability`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [測試樁](./test-doubles-and-isolation.md#測試樁-test-stub) · [模擬物件](./test-doubles-and-isolation.md#模擬物件-mock-object)

---

## 模擬物件 (Mock Object)

預先設定明確呼叫預期（方法、參數與次數）的嚴格互動驗證替身，若受測程式未遵守預期互動協定即判定測試失敗。

**Prompt 範例:**

```text
請只在對外的 `EmailSender` 邊界使用模擬物件（Mock Object）：驗證扣款成功時 `sendReceipt` 恰好被正確收件人呼叫一次，失敗時則完全不呼叫。
```

**標籤:** `testing` `test-double` `interaction-testing`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [過度模擬（模擬脆弱性）](./test-doubles-and-isolation.md#過度模擬模擬脆弱性-over-mocking-mock-induced-fragility) · [倫敦學派 TDD](./test-architecture.md#倫敦學派-tdd-london-school-tdd)

---

## 測試接縫 (Test Seam)

透過建構子注入、介面埠或函式參數建立的乾淨邊界，讓測試無需修改受測程式碼或硬修模組即可替換底層相依行為。

**Prompt 範例:**

```text
請在 `SessionManager` 引入測試接縫（Test Seam）：透過建構子選項接收具正式預設值的 `clock` 與 `tokenGenerator`，徹底移除測試中的模組猴子補丁。
```

**標籤:** `testing` `refactoring` `dependency-injection`

**相關術語:** [虛擬時鐘／確定性時間](./test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [特性鎖定測試](./test-architecture.md#特性鎖定測試-characterization-test) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [六角形架構（埠與轉接器）](../backend/system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [服務定位器與空服務（Null Service）](../game-dev/engine-architecture.md#服務定位器與空服務null-service-service-locator-with-null-service)

---

## 虛擬時鐘／確定性時間 (Fake Clock / Deterministic Time)

以可手動推進的虛擬時鐘取代真實系統時間與計時器，讓 TTL 過期、重試退避與排程任務的測試瞬間完成且完全可重現。

**Prompt 範例:**

```text
請使用注入的 `FakeClock`（或 `vi.useFakeTimers()`）測試 15 分鐘的 JWT 刷新視窗：先推進虛擬時間 14 分 59 秒驗證仍有效，再推進 2 秒驗證已過期，完全不使用真實 `sleep`。
```

**標籤:** `testing` `determinism` `time`

**相關術語:** [測試接縫](./test-doubles-and-isolation.md#測試接縫-test-seam) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [非同步輪詢斷言](./test-doubles-and-isolation.md#非同步輪詢斷言-async-polling-assertion-awaitility) · [確定性定點數模擬](../game-dev/physics.md#確定性定點數模擬-deterministic-fixed-point-simulation)

---

## 固定種子偽隨機產生器 (Seeded PRNG)

為具隨機性的演算法（退避抖動、洗牌、抽樣）注入帶固定種子的偽隨機數產生器並在失敗時輸出種子值，讓隨機測試失敗能精準重現。

**Prompt 範例:**

```text
請為退避抖動與 A/B 分流器注入固定種子偽隨機產生器（Seeded PRNG），在測試失敗時印出種子值，並新增固定種子 `421337` 的回歸測試。
```

**標籤:** `testing` `determinism` `randomness`

**相關術語:** [虛擬時鐘／確定性時間](./test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [確定性定點數模擬](../game-dev/physics.md#確定性定點數模擬-deterministic-fixed-point-simulation)

---

## 網路層攔截模擬 (Network Interception Mocking)

在傳輸層（如 MSW、WireMock 或 nock）攔截對外 HTTP 請求，而非直接模擬 `fetch` 或客戶端方法，確保序列化、標頭與重試中介層都能真實執行。

**Prompt 範例:**

```text
請將手寫的 `axios.get` 模擬改為 MSW（Mock Service Worker）網路層攔截模擬（Network Interception Mocking），讓真實的請求序列化、驗證標頭與 429 重試邏輯一併接受測試。
```

**標籤:** `testing` `http` `integration`

**相關術語:** [錄製重播測試（VCR）](./test-doubles-and-isolation.md#錄製重播測試vcr-record-and-replay-vcr) · [故障注入測試替身](./test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [過期即背景重新驗證（Stale-While-Revalidate）](../frontend/state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [離線變更佇列](../frontend/state-and-data-fetching.md#離線變更佇列-offline-mutation-queue)

---

## 錄製重播測試（VCR） (Record-and-Replay (VCR))

將真實第三方 API 的 HTTP 往返經過敏化處理後錄製為卡帶檔案，在 CI 中離線重播，兼顧真實回應結構與快速確定性執行。

**Prompt 範例:**

```text
請為 GitHub GraphQL 整合測試建立錄製重播（VCR）機制：存檔前自動遮罩 `Authorization` 標頭與個人權杖，並在 CI 環境中禁止發送真實網路請求。
```

**標籤:** `testing` `http` `fixtures`

**相關術語:** [網路層攔截模擬](./test-doubles-and-isolation.md#網路層攔截模擬-network-interception-mocking) · [模擬偏移](./test-doubles-and-isolation.md#模擬偏移-mock-drift) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test)

---

## 臨時測試容器（Testcontainers） (Ephemeral Containers (Testcontainers))

在測試執行期間以程式自動啟動可拋棄的真實容器（如 Postgres、Redis、Kafka），確保 SQL 語法、資料庫遷移、索引與鎖定行為與正式環境完全一致。

**Prompt 範例:**

```text
請將 SQLite 記憶體測試改為 Postgres 16 臨時測試容器（Testcontainers）治具：每個測試套件啟動時執行真實的資料庫遷移，並在測試結束後自動銷毀容器。
```

**標籤:** `testing` `integration` `database`

**相關術語:** [交易回滾測試隔離](./test-doubles-and-isolation.md#交易回滾測試隔離-transactional-test-rollback) · [測試治具](./test-architecture.md#測試治具-test-harness) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [臨時預覽環境](../devops/deployment-and-release.md#臨時預覽環境-ephemeral-preview-environment) · [多階段 Docker 建置](../devops/containers-and-orchestration.md#多階段-docker-建置-multi-stage-docker-build) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration)

---

## 交易回滾測試隔離 (Transactional Test Rollback)

將每筆資料庫測試包覆在交易或儲存點中，並於測試結束時無條件回滾，在真實關聯式資料庫上實現毫秒級的狀態復原與隔離。

**Prompt 範例:**

```text
請設定儲存庫整合測試在每筆測試前開啟 PostgreSQL 交易，將交易連線注入服務層，並於 `afterEach` 無條件回滾以達到即時隔離。
```

**標籤:** `testing` `database` `isolation`

**相關術語:** [臨時測試容器（Testcontainers）](./test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [交易隔離層級](../backend/database-modeling.md#交易隔離層級-transaction-isolation-levels)

---

## 過度模擬（模擬脆弱性） (Over-Mocking (Mock-Induced Fragility))

對內部協作者與私有呼叫順序過度使用模擬的反模式，導致無害重構就會讓大量測試爆掉，卻又抓不到真實整合錯誤。

**Prompt 範例:**

```text
請消除 `order-service.test.ts` 中的過度模擬（Over-Mocking）：移除對內部輔助函式（`calculateTax`、`formatAddress`）的模擬，改為直接斷言最終儲存的訂單狀態。
```

**標籤:** `testing` `anti-pattern` `refactoring`

**相關術語:** [模擬物件](./test-doubles-and-isolation.md#模擬物件-mock-object) · [社交型單元測試](./test-architecture.md#社交型單元測試-sociable-unit-test) · [模擬偏移](./test-doubles-and-isolation.md#模擬偏移-mock-drift)

---

## 模擬偏移 (Mock Drift)

手寫模擬回應或假物件隨時間與真實下游相依服務的結構、狀態碼或邊界語意逐漸脫節的現象，會造成測試全部綠燈但正式環境出錯的假象。

**Prompt 範例:**

```text
為避免 Stripe 支付測試樁發生模擬偏移（Mock Drift），請在測試初始化時將所有模擬回應資料以官方 Stripe OpenAPI 結構進行驗證。
```

**標籤:** `testing` `mocking` `reliability`

**相關術語:** [過度模擬（模擬脆弱性）](./test-doubles-and-isolation.md#過度模擬模擬脆弱性-over-mocking-mock-induced-fragility) · [記憶體假物件](./test-doubles-and-isolation.md#記憶體假物件-in-memory-fake) · [錄製重播測試（VCR）](./test-doubles-and-isolation.md#錄製重播測試vcr-record-and-replay-vcr)

---

## 共享可變狀態洩漏 (Shared Mutable State Leakage)

因模組層級單例、環境變數、全域快取或靜態註冊表在測試間被修改卻未還原，導致前一個測試污染後續測試並引發順序相依失敗的問題。

**Prompt 範例:**

```text
請排查並消除驗證測試套件的共享可變狀態洩漏（Shared Mutable State Leakage）：於 `afterEach` 還原 `process.env` 快照、每次測試清除記憶體 JWKS 快取，且不再直接修改匯出的預設設定物件。
```

**標籤:** `testing` `isolation` `flakiness`

**相關術語:** [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test)

---

## 沙盒／虛擬檔案系統測試 (Sandboxed / Virtual Filesystem Testing)

讓檔案讀寫測試在每筆案例專屬的系統暫存目錄（`mkdtemp`）或記憶體虛擬檔案系統中執行，避免覆寫專案檔案、平行衝突或殘留垃圾檔案。

**Prompt 範例:**

```text
請重構 CLI 鷹架產生器測試，為每個測試案例建立獨立的 `fs.mkdtemp` 沙盒目錄，針對該目錄驗證產出檔案並於 `afterEach` 清理。
```

**標籤:** `testing` `filesystem` `isolation`

**相關術語:** [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation)

---

## 非同步輪詢斷言 (Async Polling Assertion (Awaitility))

在最終一致性或事件驅動測試中，以有上限的條件輪詢輔助函式取代武斷的 `sleep()` 等待：條件達成立即通過，逾時則輸出清楚診斷資訊。

**Prompt 範例:**

```text
請將背景佇列測試中所有的 `await sleep(2000)` 替換為 `waitForCondition` 非同步輪詢斷言（每 50ms 檢查一次、上限 5 秒），並在逾時時印出最新的佇列狀態。
```

**標籤:** `testing` `async` `flakiness`

**相關術語:** [虛擬時鐘／確定性時間](./test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test)

---

## 故障注入測試替身 (Fault Injection Double)

可程式化模擬真實故障情境（連線重置、HTTP 503、逾時、截斷 JSON、暫時性錯誤）的測試替身，用來驗證重試、降級與斷路器路徑。

**Prompt 範例:**

```text
請為下游庫存 API 建立故障注入測試替身（Fault Injection Double）：模擬前兩次請求回傳 HTTP 503、第三次成功，另新增一筆模擬連線逾時的案例以驗證斷路器開啟。
```

**標籤:** `testing` `resilience` `error-handling`

**相關術語:** [測試樁](./test-doubles-and-isolation.md#測試樁-test-stub) · [網路層攔截模擬](./test-doubles-and-isolation.md#網路層攔截模擬-network-interception-mocking) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker) · [混沌工程](../devops/observability-and-sre.md#混沌工程-chaos-engineering) · [指數退避與隨機抖動](../backend/concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [毒藥訊息處理（Poison Pill Handling）](../backend/concurrency-resilience.md#毒藥訊息處理poison-pill-handling-poison-pill-handling)

---

## 自我初始化假物件 (Self-Initializing Fake)

首次呼叫時將請求轉發至真實外部相依並把回傳資料持久化於本地，後續測試直接回傳快取結果的測試替身，兼顧真實資料載荷與快速確定性。

**Prompt 範例:**

```text
請為 `GeoCodingClient` 實作自我初始化假物件（Self-Initializing Fake）：本地 JSON Fixture 缺失時呼叫一次真實 API 並存入 `tests/fixtures/geocode/`，之後在 CI 中完全離線重播。
```

**標籤:** `testing` `test-doubles` `caching`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [記憶體假物件](./test-doubles-and-isolation.md#記憶體假物件-in-memory-fake) · [錄製重播測試（VCR）](./test-doubles-and-isolation.md#錄製重播測試vcr-record-and-replay-vcr) · [消費者驅動合約測試（CDCT）](./boundary-and-contract-testing.md#消費者驅動合約測試cdct-consumer-driven-contract-testing-cdct) · [防腐層（Anti-Corruption Layer）](../backend/system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl)

---

## 啞物件（佔位替身） (Dummy Object)

僅用來滿足函式參數型別或非空約束、在測試過程中永遠不會被呼叫或讀取的佔位物件，明確向閱讀者傳達該相依與此測試情境無關。

**Prompt 範例:**

```text
請將 `price-calculator.spec.ts` 中過度設定的 `AuditLogger` Mock 替換為啞物件（Dummy Object）`DummyAuditLogger`，只要任何方法被呼叫就直接拋錯，藉此明確表達計價邏輯不應觸發稽核記錄。
```

**標籤:** `testing` `test-doubles` `readability`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [測試樁](./test-doubles-and-isolation.md#測試樁-test-stub) · [測試間諜](./test-doubles-and-isolation.md#測試間諜-test-spy) · [模擬物件](./test-doubles-and-isolation.md#模擬物件-mock-object) · [服務定位器與空服務（Null Service）](../game-dev/engine-architecture.md#服務定位器與空服務null-service-service-locator-with-null-service)

---

## 測試專用子類別 (Test-Specific Subclass)

在尚未安全重構為完整相依注入的遺留程式碼中，於測試套件內繼承受測類別並覆寫單一非確定性或外部互動的受保護方法，以建立最小侵入的測試接縫。

**Prompt 範例:**

```text
為了在不改動遺留 `ReportGenerator` 公開建構子的前提下補齊特徵測試，請將 `fetchExchangeRates()` 抽成 protected 方法，並在測試中以測試專用子類別（Test-Specific Subclass）`TestableReportGenerator` 覆寫它。
```

**標籤:** `testing` `legacy-code` `test-doubles`

**相關術語:** [測試接縫](./test-doubles-and-isolation.md#測試接縫-test-seam) · [謙卑物件模式](./test-architecture.md#謙卑物件模式-humble-object-pattern) · [特性鎖定測試](./test-architecture.md#特性鎖定測試-characterization-test) · [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [子類別沙盒模式](../game-dev/engine-architecture.md#子類別沙盒模式-subclass-sandbox-pattern)

---

## 可組態測試替身 (Configurable Test Double)

在每個測試的準備階段動態設定回傳值、錯誤情境或驗證規則的可重用測試替身，避免為每種情境建立大量寫死的替身類別，同時讓測試意圖留在測試本體內。

**Prompt 範例:**

```text
請將 `AlwaysAllowAuthStub`、`ExpiredTokenAuthStub` 與 `RateLimitedAuthStub` 整併為單一可組態測試替身（Configurable Test Double）`FakeAuthGateway`，並在各測試內以 `.respondWith({ status })` 明確設定行為。
```

**標籤:** `testing` `test-doubles` `maintainability`

**相關術語:** [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [測試樁](./test-doubles-and-isolation.md#測試樁-test-stub) · [模擬物件](./test-doubles-and-isolation.md#模擬物件-mock-object) · [故障注入測試替身](./test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double)

---

## 資料表清空拆卸策略 (Table Truncation Teardown)

在整合測試之間以 `TRUNCATE ... RESTART IDENTITY CASCADE` 清空受影響資料表來重置狀態，而非依賴外層交易回滾；當受測程式自行提交交易或跨連線讀取時尤其必要。

**Prompt 範例:**

```text
由於背景 Worker 會透過獨立連線池讀取已提交資料，請將 `outbox-worker.integration.spec.ts` 從交易回滾改為資料表清空拆卸策略（Table Truncation Teardown），於 `beforeEach` 執行 `TRUNCATE TABLE orders, outbox_events RESTART IDENTITY CASCADE`。
```

**標籤:** `testing` `database` `isolation`

**相關術語:** [交易回滾測試隔離](./test-doubles-and-isolation.md#交易回滾測試隔離-transactional-test-rollback) · [臨時測試容器（Testcontainers）](./test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration)

---

## 資料庫沙盒隔離 (Database Sandbox)

為每位開發者或每個並行 CI 工作執行緒配置獨立的資料庫實例或專屬 Schema，取代共享單一中央測試資料庫，徹底消除跨執行資料碰撞與遷移衝突。

**Prompt 範例:**

```text
請調整 Vitest 全域設定，為每個並行 Worker 建立獨立的資料庫沙盒（Database Sandbox，如 `test_db_worker_${VITEST_POOL_ID}`）並預先套用遷移，確保並行整合測試彼此互不干擾。
```

**標籤:** `testing` `database` `concurrency`

**相關術語:** [臨時測試容器（Testcontainers）](./test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers) · [資料表清空拆卸策略](./test-doubles-and-isolation.md#資料表清空拆卸策略-table-truncation-teardown) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [平行測試分片](./reliability-and-test-quality.md#平行測試分片-parallel-test-sharding) · [交易隔離層級](../backend/database-modeling.md#交易隔離層級-transaction-isolation-levels) · [開發與正式環境一致性（Dev/Prod Parity）](../devops/deployment-and-release.md#開發與正式環境一致性devprod-parity-devprod-environment-parity)
