---
title: "測試架構與策略"
domain: testing
topic: test-architecture
lang: zh-Hant
tags:
  - testing
  - test-architecture
---

[← 返回詞彙表索引](../README.md) · [English](../../en/testing/test-architecture.md) | **繁體中文** | [日本語](../../ja/testing/test-architecture.md)

# 測試架構與策略

> **軟體測試** — 高槓桿的測試設計模式、結構化方法論與測試套件架構，協助 AI 程式代理撰寫可維護且聚焦行為的測試。

## 本頁術語

- [測試獎盃模型 (Testing Trophy)](#測試獎盃模型-testing-trophy)
- [準備-執行-斷言（AAA） (Arrange-Act-Assert (AAA))](#準備-執行-斷言aaa-arrange-act-assert-aaa)
- [Given-When-Then 行為規格 (Given-When-Then)](#given-when-then-行為規格-given-when-then)
- [測試資料建構器 (Test Data Builder)](#測試資料建構器-test-data-builder)
- [物件母體模式 (Object Mother)](#物件母體模式-object-mother)
- [頁面物件模型（POM） (Page Object Model (POM))](#頁面物件模型pom-page-object-model-pom)
- [劇本模式 (Screenplay Pattern)](#劇本模式-screenplay-pattern)
- [特性鎖定測試 (Characterization Test)](#特性鎖定測試-characterization-test)
- [核准測試 (Approval Testing)](#核准測試-approval-testing)
- [表格驅動測試 (Table-Driven Testing)](#表格驅動測試-table-driven-testing)
- [倫敦學派 TDD (London School TDD)](#倫敦學派-tdd-london-school-tdd)
- [芝加哥學派 TDD (Chicago School TDD)](#芝加哥學派-tdd-chicago-school-tdd)
- [社交型單元測試 (Sociable Unit Test)](#社交型單元測試-sociable-unit-test)
- [孤立型單元測試 (Solitary Unit Test)](#孤立型單元測試-solitary-unit-test)
- [測試治具 (Test Harness)](#測試治具-test-harness)
- [密封式測試 (Hermetic Test)](#密封式測試-hermetic-test)
- [測試夾具隔離 (Test Fixture Isolation)](#測試夾具隔離-test-fixture-isolation)
- [垂直切片測試 (Vertical Slice Testing)](#垂直切片測試-vertical-slice-testing)
- [由外而內測試 (Outside-In Testing)](#由外而內測試-outside-in-testing)
- [謙卑物件模式 (Humble Object Pattern)](#謙卑物件模式-humble-object-pattern)
- [皮下測試 (Subcutaneous Test)](#皮下測試-subcutaneous-test)
- [窄範圍整合測試 (Narrow Integration Test)](#窄範圍整合測試-narrow-integration-test)
- [寬堆疊測試 (Broad-Stack Test)](#寬堆疊測試-broad-stack-test)
- [元件測試（服務層級） (Component Test)](#元件測試服務層級-component-test)
- [建立方法（委派前置準備） (Creation Method (Delegated Setup))](#建立方法委派前置準備-creation-method-delegated-setup)
- [最小化測試裝置 (Minimal Fixture)](#最小化測試裝置-minimal-fixture)

---

## 測試獎盃模型 (Testing Trophy)

將整合測試置於最大比例、搭配靜態分析、精準單元測試與少量端對端測試的測試組合策略，以最低維護成本換取最高信心。

**Prompt 範例:**

```text
請依照測試獎盃模型（Testing Trophy）規劃測試套件：用靜態型別檢查資料結構、針對核心流程以真實路由與服務層撰寫整合測試，只為登入與結帳保留端對端測試。
```

**標籤:** `testing` `strategy` `integration`

**相關術語:** [社交型單元測試](./test-architecture.md#社交型單元測試-sociable-unit-test) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [分層評估評分器（Tiered Eval Graders）](../ai-engineering/evaluation-and-guardrails.md#分層評估評分器tiered-eval-graders-tiered-eval-graders-code-model-human)

---

## 準備-執行-斷言（AAA） (Arrange-Act-Assert (AAA))

將測試明確劃分為準備前置狀態、執行單一受測行為與驗證結果三個階段的結構規範，讓失敗原因一目了然。

**Prompt 範例:**

```text
請重構這些發票計算測試，嚴格遵循 Arrange-Act-Assert（AAA）三段式結構，在三個區段間保留空行，並確保每個測試案例只執行一次受測動作。
```

**標籤:** `testing` `structure` `readability`

**相關術語:** [Given-When-Then 行為規格](./test-architecture.md#given-when-then-行為規格-given-when-then) · [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder)

---

## Given-When-Then 行為規格 (Given-When-Then)

以領域通用語言描述前置條件（Given）、觸發事件（When）與可觀察業務結果（Then）的行為驅動規格格式，避免測試綁死實作細節。

**Prompt 範例:**

```text
請以 Given-When-Then 規格結構撰寫訂閱方案升級的驗收測試，聚焦描述按比例折抵等業務狀態變化，而不是內部服務呼叫細節。
```

**標籤:** `testing` `bdd` `specification`

**相關術語:** [準備-執行-斷言（AAA）](./test-architecture.md#準備-執行-斷言aaa-arrange-act-assert-aaa) · [由外而內測試](./test-architecture.md#由外而內測試-outside-in-testing) · [劇本模式](./test-architecture.md#劇本模式-screenplay-pattern)

---

## 測試資料建構器 (Test Data Builder)

具備合理預設值的流暢式建構器，讓每個測試只需覆寫與該情境直接相關的欄位，大幅降低模型變更時的測試改動成本。

**Prompt 範例:**

```text
請建立流暢式的 `OrderBuilder` 測試資料建構器（Test Data Builder），內建合法預設值（有效客戶、一筆明細、美元幣別），並提供 `.withExpiredCoupon()` 與 `.withShippingCountry('JP')` 等鏈式覆寫方法。
```

**標籤:** `testing` `fixtures` `maintainability`

**相關術語:** [物件母體模式](./test-architecture.md#物件母體模式-object-mother) · [準備-執行-斷言（AAA）](./test-architecture.md#準備-執行-斷言aaa-arrange-act-assert-aaa) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation)

---

## 物件母體模式 (Object Mother)

提供具名典型領域測試資料（如 `suspendedEnterpriseUser()`、`delinquentInvoice()`）的工廠模組，讓測試意圖一眼可懂並消除重複樣板碼。

**Prompt 範例:**

```text
請在 `AccountBuilder` 之上建立 `AccountMother` 物件母體（Object Mother）工廠，提供具名的領域原型如 `trialAccount()`、`pastDueEnterpriseAccount()` 與 `lockedAccount()`。
```

**標籤:** `testing` `fixtures` `domain`

**相關術語:** [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation)

---

## 頁面物件模型（POM） (Page Object Model (POM))

將頁面或元件的定位器與使用者操作封裝為方法的端對端測試抽象層，使測試規格與 DOM 結構變動解耦。

**Prompt 範例:**

```text
請將 Playwright 的結帳表單定位器與操作抽離為 `CheckoutPage` 頁面物件模型（POM），優先使用無障礙 role 定位器，並將斷言保留在測試規格檔而非頁面物件內。
```

**標籤:** `testing` `e2e` `ui-automation`

**相關術語:** [劇本模式](./test-architecture.md#劇本模式-screenplay-pattern) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [無障礙名稱計算（Accessible Name）](../frontend/accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation)

---

## 劇本模式 (Screenplay Pattern)

以組合取代繼承的端對端測試架構，透過角色（Actor）、能力（Ability）、任務（Task）與查詢（Question）建模使用者流程，避免頁面物件過度膨脹。

**Prompt 範例:**

```text
請將多角色簽核流程的端對端測試重構為劇本模式（Screenplay Pattern），定義 `Requester` 與 `Approver` 角色、可重用的 `SubmitExpense` 與 `ApproveExpense` 任務，以及 `PendingBalance` 查詢。
```

**標籤:** `testing` `e2e` `architecture`

**相關術語:** [頁面物件模型（POM）](./test-architecture.md#頁面物件模型pom-page-object-model-pom) · [Given-When-Then 行為規格](./test-architecture.md#given-when-then-行為規格-given-when-then)

---

## 特性鎖定測試 (Characterization Test)

在重構遺留程式碼前，先完整記錄並鎖定現有實際行為（包含歷史怪癖）的安全網測試，確保重構過程不意外改變輸出。

**Prompt 範例:**

```text
在重構 `LegacyTaxCalculator` 之前，請先撰寫特性鎖定測試（Characterization Test），涵蓋所有現有地區邊界條件、四捨五入細節與免稅代碼，以捕捉任何非預期的行為偏移。
```

**標籤:** `testing` `legacy-code` `refactoring`

**相關術語:** [核准測試](./test-architecture.md#核准測試-approval-testing) · [表格驅動測試](./test-architecture.md#表格驅動測試-table-driven-testing)

---

## 核准測試 (Approval Testing)

將複雜輸出（報表、SQL 查詢、HTML 或文件）序列化後與人工核准的基準檔案比對差異的驗證方法，用來取代數十個脆弱的手寫斷言。

**Prompt 範例:**

```text
請為月結帳單產生器導入核准測試（Approval Testing）：先用 scrubber 正規化時間戳記與 UUID，再將產出的文字結果與版控中的 `.approved.txt` 基準檔進行差異比對。
```

**標籤:** `testing` `golden-master` `regression`

**相關術語:** [特性鎖定測試](./test-architecture.md#特性鎖定測試-characterization-test) · [測試治具](./test-architecture.md#測試治具-test-harness) · [黃金評估資料集](../ai-engineering/evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [評估軌跡審查與評分器校準（Transcript Review）](../ai-engineering/evaluation-and-guardrails.md#評估軌跡審查與評分器校準transcript-review-eval-transcript-review-grader-calibration)

---

## 表格驅動測試 (Table-Driven Testing)

將多組具名輸入與預期結果整理為資料表並由單一測試迴圈執行的參數化測試模式，讓邊界案例精簡、易讀且容易擴充。

**Prompt 範例:**

```text
請將重複的 cron 解析器測試改寫為表格驅動測試（Table-Driven Testing），以具名案例涵蓋萬用字元、步進間隔、月底邊界、閏年與無效語法。
```

**標籤:** `testing` `parameterized` `coverage`

**相關術語:** [準備-執行-斷言（AAA）](./test-architecture.md#準備-執行-斷言aaa-arrange-act-assert-aaa) · [特性鎖定測試](./test-architecture.md#特性鎖定測試-characterization-test)

---

## 倫敦學派 TDD (London School TDD)

由外而內、偏向使用測試替身的 TDD 風格，從入口邊界出發並以替身隔離協作者，藉此在實作底層類別前先設計出乾淨的介面與訊息協定。

**Prompt 範例:**

```text
請採用倫敦學派 TDD（London School TDD）實作 `RefundOrchestrator`：從協調層合約出發，注入模擬的 `PaymentGateway` 與 `LedgerPort` 介面來驅動介面簽章設計，再逐一實作底層轉接器。
```

**標籤:** `testing` `tdd` `design`

**相關術語:** [芝加哥學派 TDD](./test-architecture.md#芝加哥學派-tdd-chicago-school-tdd) · [孤立型單元測試](./test-architecture.md#孤立型單元測試-solitary-unit-test) · [由外而內測試](./test-architecture.md#由外而內測試-outside-in-testing)

---

## 芝加哥學派 TDD (Chicago School TDD)

由內而外的古典派 TDD 風格，直接使用真實領域協作者並驗證可觀察的最終狀態，僅在外部 I/O 邊界使用測試替身，讓測試對內部重構更具韌性。

**Prompt 範例:**

```text
請採用芝加哥學派 TDD（Chicago School TDD）開發折扣計價引擎：讓 `PricingEngine` 與真實的 `DiscountRule`、`Money` 值物件一起測試，只斷言最終計算金額而不綁定內部方法呼叫。
```

**標籤:** `testing` `tdd` `design`

**相關術語:** [倫敦學派 TDD](./test-architecture.md#倫敦學派-tdd-london-school-tdd) · [社交型單元測試](./test-architecture.md#社交型單元測試-sociable-unit-test)

---

## 社交型單元測試 (Sociable Unit Test)

讓受測單元與同行程內的真實領域協作者共同執行、只替換跨行程外部相依（資料庫、HTTP、佇列）的單元測試，兼顧執行速度與重構抗脆弱性。

**Prompt 範例:**

```text
請為 `CartService` 撰寫社交型單元測試（Sociable Unit Test）：使用真實的 `TaxCalculator` 與 `InventoryValidator` 領域模組，只將 `ProductRepository` 介面替換為記憶體假物件。
```

**標籤:** `testing` `unit-testing` `refactoring`

**相關術語:** [孤立型單元測試](./test-architecture.md#孤立型單元測試-solitary-unit-test) · [芝加哥學派 TDD](./test-architecture.md#芝加哥學派-tdd-chicago-school-tdd) · [測試獎盃模型](./test-architecture.md#測試獎盃模型-testing-trophy) · [DDD 聚合根與不變量邊界](../backend/system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [模組化單體架構（Modular Monolith）](../backend/system-architecture.md#模組化單體架構modular-monolith-modular-monolith)

---

## 孤立型單元測試 (Solitary Unit Test)

將受測類別或函式的所有直接協作者都替換為測試替身的單元測試，確保測試失敗時問題只可能出在該單元本身。

**Prompt 範例:**

```text
請為 `RetryPolicy` 撰寫孤立型單元測試（Solitary Unit Test），注入假的延遲器與樁函式，在完全隔離的環境下驗證指數退避與抖動邊界。
```

**標籤:** `testing` `unit-testing` `isolation`

**相關術語:** [社交型單元測試](./test-architecture.md#社交型單元測試-sociable-unit-test) · [倫敦學派 TDD](./test-architecture.md#倫敦學派-tdd-london-school-tdd)

---

## 測試治具 (Test Harness)

可重用的測試執行框架，負責啟動受測系統、注入受控替身或臨時資料庫、驅動輸入並提供高階斷言與清理輔助方法。

**Prompt 範例:**

```text
請建立可重用的 `AppTestHarness` 測試治具（Test Harness）：在隨機埠啟動 HTTP 伺服器、綁定隔離的測試資料庫 Schema、攔截外寄信件，並提供 `actAs(user)` 與 `dispose()` 輔助方法。
```

**標籤:** `testing` `infrastructure` `automation`

**相關術語:** [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [長時程代理執行框架（Agent Harness）](../ai-engineering/agent-workflows.md#長時程代理執行框架agent-harness-long-running-agent-harness) · [內部開發者平台（平台工程黃金路徑）](../devops/deployment-and-release.md#內部開發者平台平台工程黃金路徑-internal-developer-platform-platform-engineering-golden-paths)

---

## 密封式測試 (Hermetic Test)

完全自給自足、不依賴外部網路、共享測試環境、真實系統時間或本機環境狀態的測試，確保在本機與 CI 都能得到一致結果。

**Prompt 範例:**

```text
請將 Webhook 整合測試套件改造成完全密封式測試（Hermetic Test）：移除所有對測試環境 API 的連線、固定系統時間、改用行程內 HTTP 模擬伺服器，並確保在離線狀態下可全數通過。
```

**標籤:** `testing` `determinism` `ci`

**相關術語:** [測試治具](./test-architecture.md#測試治具-test-harness) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [測試獎盃模型](./test-architecture.md#測試獎盃模型-testing-trophy) · [密封式建置](../devops/ci-cd-pipelines.md#密封式建置-hermetic-build) · [一次性 CI 執行器](../devops/ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner)

---

## 測試夾具隔離 (Test Fixture Isolation)

透過每筆測試獨立交易、專屬租戶命名空間或全新暫存目錄，確保測試彼此不共享可變狀態，讓測試能以任意順序平行執行。

**Prompt 範例:**

```text
請為儲存庫測試落實嚴格的測試夾具隔離（Test Fixture Isolation）：改以每筆測試獨立的 PostgreSQL Schema 或交易回滾取代 `afterAll` 清空共享資料表，讓測試可安全平行執行。
```

**標籤:** `testing` `isolation` `database`

**相關術語:** [密封式測試](./test-architecture.md#密封式測試-hermetic-test) · [測試治具](./test-architecture.md#測試治具-test-harness) · [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder)

---

## 垂直切片測試 (Vertical Slice Testing)

在單一快速的行程內測試中，完整貫穿 HTTP 路由、輸入驗證、領域邏輯與資料庫持久化整條功能路徑，只模擬第三方外部服務。

**Prompt 範例:**

```text
請為 `POST /v1/orders` 撰寫垂直切片測試（Vertical Slice Testing）：直接呼叫真實 Fastify 路由、通過結構驗證、執行領域規則並寫入測試 Postgres 容器，只模擬外部 Stripe HTTP 請求。
```

**標籤:** `testing` `integration` `architecture`

**相關術語:** [測試獎盃模型](./test-architecture.md#測試獎盃模型-testing-trophy) · [由外而內測試](./test-architecture.md#由外而內測試-outside-in-testing) · [測試治具](./test-architecture.md#測試治具-test-harness)

---

## 由外而內測試 (Outside-In Testing)

雙迴圈測試開發流程：先從使用者可見行為撰寫失敗的高階驗收測試，再向內以底層單元測試逐步驅動實作，直到外層驗收測試轉綠。

**Prompt 範例:**

```text
請用由外而內測試（Outside-In Testing）開發重設密碼流程：先寫一個涵蓋權杖簽發與兌換的失敗 API 驗收測試，再向內補齊權杖雜湊與過期驗證的單元測試，直到外層測試通過。
```

**標籤:** `testing` `tdd` `acceptance`

**相關術語:** [Given-When-Then 行為規格](./test-architecture.md#given-when-then-行為規格-given-when-then) · [倫敦學派 TDD](./test-architecture.md#倫敦學派-tdd-london-school-tdd) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing)

---

## 謙卑物件模式 (Humble Object Pattern)

將難以測試的邊界元件（如 UI 框架、非同步排程或系統掛鉤）內所有條件分支與領域邏輯抽離至純粹的可測試協作者，只保留幾乎不含邏輯的薄包裝層。

**Prompt 範例:**

```text
請以謙卑物件模式（Humble Object Pattern）重構 `CheckoutController`：將所有折扣、稅金與庫存判斷抽離至純函式化的 `CheckoutDecisionEngine` 並撰寫快速單元測試，讓路由處理器只剩薄薄的委派邏輯。
```

**標籤:** `testing` `architecture` `testability`

**相關術語:** [測試接縫](./test-doubles-and-isolation.md#測試接縫-test-seam) · [孤立型單元測試](./test-architecture.md#孤立型單元測試-solitary-unit-test) · [皮下測試](./test-architecture.md#皮下測試-subcutaneous-test) · [六角形架構（埠與轉接器）](../backend/system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [無頭元件模式](../frontend/rendering-and-architecture.md#無頭元件模式-headless-component-pattern)

---

## 皮下測試 (Subcutaneous Test)

直接在 UI 層正下方（透過 Presenter、Controller 或應用服務介面）執行的功能測試，既能驗證端對端業務流程，又能避開瀏覽器與畫面渲染的緩慢與脆弱性。

**Prompt 範例:**

```text
請將緩慢的批次發票核准 Playwright 測試改寫為皮下測試（Subcutaneous Test），直接以已驗證身分與真實測試資料庫呼叫 `InvoiceApplicationService`，只保留一條瀏覽器冒煙測試。
```

**標籤:** `testing` `architecture` `functional`

**相關術語:** [謙卑物件模式](./test-architecture.md#謙卑物件模式-humble-object-pattern) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [寬堆疊測試](./test-architecture.md#寬堆疊測試-broad-stack-test) · [頁面物件模型（POM）](./test-architecture.md#頁面物件模型pom-page-object-model-pom) · [六角形架構（埠與轉接器）](../backend/system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [無頭元件模式](../frontend/rendering-and-architecture.md#無頭元件模式-headless-component-pattern)

---

## 窄範圍整合測試 (Narrow Integration Test)

將範圍精準鎖定在單一外部邊界（如單一 Repository 搭配本地資料庫容器，或單一 HTTP 用戶端搭配本地協定替身）的整合測試，無需啟動整套系統即可驗證查詢、序列化與錯誤映射。

**Prompt 範例:**

```text
請為 `StripePaymentAdapter` 撰寫窄範圍整合測試（Narrow Integration Test）：以本地 WireMock 驗證冪等性標頭、429 Retry-After 解析與 Webhook 簽章驗證，無需啟動整個 API 伺服器。
```

**標籤:** `testing` `integration` `boundary`

**相關術語:** [寬堆疊測試](./test-architecture.md#寬堆疊測試-broad-stack-test) · [元件測試（服務層級）](./test-architecture.md#元件測試服務層級-component-test) · [臨時測試容器（Testcontainers）](./test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers) · [網路層攔截模擬](./test-doubles-and-isolation.md#網路層攔截模擬-network-interception-mocking) · [契約優先 API 設計](../backend/api-design.md#契約優先-api-設計-contract-first-api-design) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates)

---

## 寬堆疊測試 (Broad-Stack Test)

同時串聯執行應用程式絕大多數真實層級（UI、API 閘道、服務與資料庫）的全堆疊測試，用於捕捉跨層接線錯誤；因回饋慢且除錯範圍廣，應嚴格控制數量。

**Prompt 範例:**

```text
請盤點 E2E 目錄並精簡重複的寬堆疊測試（Broad-Stack Test），只保留 5 條攸關營收的核心使用者旅程，將格式驗證與權限邊界案例下放至窄範圍整合測試與元件測試。
```

**標籤:** `testing` `e2e` `strategy`

**相關術語:** [窄範圍整合測試](./test-architecture.md#窄範圍整合測試-narrow-integration-test) · [元件測試（服務層級）](./test-architecture.md#元件測試服務層級-component-test) · [皮下測試](./test-architecture.md#皮下測試-subcutaneous-test) · [測試獎盃模型](./test-architecture.md#測試獎盃模型-testing-trophy) · [冰淇淋甜筒反模式](./failure-modes-and-anti-patterns.md#冰淇淋甜筒反模式-ice-cream-cone-anti-pattern) · [臨時預覽環境](../devops/deployment-and-release.md#臨時預覽環境-ephemeral-preview-environment) · [合成監控（主動撥測）](../devops/observability-and-sre.md#合成監控主動撥測-synthetic-monitoring)

---

## 元件測試（服務層級） (Component Test)

透過公開介面完整驗證單一內聚架構區塊或微服務的測試，並以測試替身取代外部下游服務，在行為真實度與執行速度之間取得最佳平衡。

**Prompt 範例:**

```text
請為 `billing-service` 微服務新增行程內元件測試（Component Test）：啟動真實 HTTP API 與 Postgres 結構，並以本地 Stub 取代外部稅務與寄信服務。
```

**標籤:** `testing` `architecture` `microservices`

**相關術語:** [窄範圍整合測試](./test-architecture.md#窄範圍整合測試-narrow-integration-test) · [寬堆疊測試](./test-architecture.md#寬堆疊測試-broad-stack-test) · [垂直切片測試](./test-architecture.md#垂直切片測試-vertical-slice-testing) · [測試替身](./test-doubles-and-isolation.md#測試替身-test-double) · [模組化單體架構（Modular Monolith）](../backend/system-architecture.md#模組化單體架構modular-monolith-modular-monolith) · [臨時預覽環境](../devops/deployment-and-release.md#臨時預覽環境-ephemeral-preview-environment)

---

## 建立方法（委派前置準備） (Creation Method (Delegated Setup))

具備明確意圖名稱的輔助函式，封裝繁瑣的物件建構細節且只接收該測試情境關心的參數，既能隔絕建構子變動造成的大量改動，又不隱藏因果輸入。

**Prompt 範例:**

```text
請將 `billing.spec.ts` 中重複出現的 20 行 `new Subscription(...)` 準備程式碼，重構為具意圖名稱的建立方法（Creation Method），如 `createActiveSubscription({ plan: 'pro', seats: 5 })`，讓未來新增必填欄位時只需修改單一函式。
```

**標籤:** `testing` `fixtures` `maintainability`

**相關術語:** [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder) · [物件母體模式](./test-architecture.md#物件母體模式-object-mother) · [最小化測試裝置](./test-architecture.md#最小化測試裝置-minimal-fixture) · [神秘訪客反模式](./failure-modes-and-anti-patterns.md#神秘訪客反模式-mystery-guest-anti-pattern)

---

## 最小化測試裝置 (Minimal Fixture)

每個測試案例只建立執行與驗證該情境絕對必要的最少物件、資料列與欄位，讓測試快速、易讀且不受無關資料表結構變動影響。

**Prompt 範例:**

```text
請將 `shipping-rate.spec.ts` 的測試前置資料精簡為最小化測試裝置（Minimal Fixture）：只建構運費計算所需的目的地國家與包裹重量，不要預先灌入完整的客戶、付款與庫存資料表。
```

**標籤:** `testing` `fixtures` `readability`

**相關術語:** [建立方法（委派前置準備）](./test-architecture.md#建立方法委派前置準備-creation-method-delegated-setup) · [測試資料建構器](./test-architecture.md#測試資料建構器-test-data-builder) · [測試夾具隔離](./test-architecture.md#測試夾具隔離-test-fixture-isolation) · [神秘訪客反模式](./failure-modes-and-anti-patterns.md#神秘訪客反模式-mystery-guest-anti-pattern)
