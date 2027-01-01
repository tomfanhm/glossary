---
title: "API 設計與系統整合"
domain: backend
topic: api-design
lang: zh-Hant
tags:
  - backend
  - api-design
---

[← 返回詞彙表索引](../README.md) · [English](../../en/backend/api-design.md) | **繁體中文** | [日本語](../../ja/backend/api-design.md)

# API 設計與系統整合

> **後端工程** — 打造可靠、可演進且高擴展性 HTTP/RPC API 與外部系統整合的核心後端模式。

## 本頁術語

- [冪等性 (Idempotency)](#冪等性-idempotency)
- [速率限制 (Rate Limiting)](#速率限制-rate-limiting)
- [游標分頁 (Cursor Pagination)](#游標分頁-cursor-pagination)
- [Webhook](#webhook)
- [斷路器 (Circuit Breaker)](#斷路器-circuit-breaker)
- [問題詳情格式（RFC 9457） (Problem Details (RFC 9457))](#問題詳情格式rfc-9457-problem-details-rfc-9457)
- [ETag 與條件式請求 (ETag & Conditional Requests)](#etag-與條件式請求-etag-conditional-requests)
- [伺服器推播事件（SSE） (Server-Sent Events (SSE))](#伺服器推播事件sse-server-sent-events-sse)
- [非同步請求回應模式（HTTP 202） (Asynchronous Request-Reply (HTTP 202))](#非同步請求回應模式http-202-asynchronous-request-reply-http-202)
- [契約優先 API 設計 (Contract-First API Design)](#契約優先-api-設計-contract-first-api-design)
- [API 版本控制與日落標頭 (API Versioning & Sunset Headers)](#api-版本控制與日落標頭-api-versioning-sunset-headers)
- [前端專屬後端（BFF） (Backend for Frontend (BFF))](#前端專屬後端bff-backend-for-frontend-bff)
- [稀疏欄位集 (Sparse Fieldsets)](#稀疏欄位集-sparse-fieldsets)
- [DataLoader 批次載入 (DataLoader Batching)](#dataloader-批次載入-dataloader-batching)
- [請求合併（Singleflight） (Request Coalescing (Singleflight))](#請求合併singleflight-request-coalescing-singleflight)
- [gRPC 串流通訊 (gRPC Streaming)](#grpc-串流通訊-grpc-streaming)
- [結構化查詢篩選與排序 (Structured Query Filtering & Sorting)](#結構化查詢篩選與排序-structured-query-filtering-sorting)
- [內容協商 (Content Negotiation)](#內容協商-content-negotiation)
- [偏移分頁漂移與深頁效能退化 (Offset Pagination Drift & Deep-Page Degradation)](#偏移分頁漂移與深頁效能退化-offset-pagination-drift-deep-page-degradation)
- [無界回應集合與負載放大 (Unbounded Collection & Payload Amplification)](#無界回應集合與負載放大-unbounded-collection-payload-amplification)
- [意外破壞性結構演進 (Accidental Breaking Schema Evolution)](#意外破壞性結構演進-accidental-breaking-schema-evolution)
- [批次 API 局部失敗語意 (Partial Failure in Batch APIs)](#批次-api-局部失敗語意-partial-failure-in-batch-apis)
- [閘道聚合模式（Gateway Aggregation） (Gateway Aggregation Pattern)](#閘道聚合模式gateway-aggregation-gateway-aggregation-pattern)
- [閘道卸載模式（Gateway Offloading） (Gateway Offloading Pattern)](#閘道卸載模式gateway-offloading-gateway-offloading-pattern)
- [閘道路由模式（Gateway Routing） (Gateway Routing Pattern)](#閘道路由模式gateway-routing-gateway-routing-pattern)
- [代客泊車金鑰模式（Valet Key） (Valet Key Pattern)](#代客泊車金鑰模式valet-key-valet-key-pattern)
- [健康端點監控模式（Health Endpoint Monitoring） (Health Endpoint Monitoring Pattern)](#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern)
- [守門人模式（Gatekeeper） (Gatekeeper Pattern)](#守門人模式gatekeeper-gatekeeper-pattern)

---

## 冪等性 (Idempotency)

確保同一個 API 請求重複送出多次時，對系統狀態造成的結果與只執行一次完全相同，避免重試導致重複扣款或重複建立資料。

**Prompt 範例:**

```text
請讓 `POST /v1/charges` 具備冪等性（Idempotency）：要求帶入 `Idempotency-Key` 標頭，將回應結果快取 24 小時，遇到重複金鑰時直接回傳原本的結果。
```

**標籤:** `backend` `api` `reliability`

**相關術語:** [Webhook](./api-design.md#webhook) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [非同步請求回應模式（HTTP 202）](./api-design.md#非同步請求回應模式http-202-asynchronous-request-reply-http-202) · [離線變更佇列](../frontend/state-and-data-fetching.md#離線變更佇列-offline-mutation-queue) · [Webhook HMAC 簽章驗證與防重放](../security/web-and-api-defense.md#webhook-hmac-簽章驗證與防重放-webhook-hmac-signature-replay-protection) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing) · [冪等工具設計](../ai-engineering/agent-workflows.md#冪等工具設計-idempotent-tool-design) · [重複提交競態（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#重複提交競態double-submit-race-double-submit-duplicate-mutation-race) · [單封包超限競爭條件](../security/failure-modes-and-anti-patterns.md#單封包超限競爭條件-single-packet-limit-overrun-race-condition)

---

## 速率限制 (Rate Limiting)

限制單一客戶端或金鑰在指定時間區間內可發送的請求次數，以保護後端服務免於濫用與突發流量衝擊。

**Prompt 範例:**

```text
請為公開 API 加上權杖桶速率限制（Rate Limiting）中介軟體，每個 API 金鑰每分鐘上限 100 次請求，超限時回傳 HTTP 429 並附上 `Retry-After` 標頭。
```

**標籤:** `backend` `api` `resilience`

**相關術語:** [斷路器](./api-design.md#斷路器-circuit-breaker) · [防抖](../frontend/performance.md#防抖-debounce) · [問題詳情格式（RFC 9457）](./api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [帳號列舉防禦（Account Enumeration Defense）](../security/web-and-api-defense.md#帳號列舉防禦account-enumeration-defense-account-enumeration-defense) · [正規表示式阻斷服務（ReDoS）防護](../security/hardening-and-supply-chain.md#正規表示式阻斷服務redos防護-redos-prevention-bounded-regex) · [GraphQL 查詢深度與複雜度限制](../security/web-and-api-defense.md#graphql-查詢深度與複雜度限制-graphql-depth-complexity-limiting) · [權限限定 API 金鑰與前綴設計](../security/authentication-and-access-control.md#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing) · [代理標頭 IP 偽造（盲信 `X-Forwarded-For`）](../security/failure-modes-and-anti-patterns.md#代理標頭-ip-偽造盲信-x-forwarded-for-proxy-header-spoofing-x-forwarded-for-trust) · [GraphQL 別名與批次查詢繞過限流](../security/failure-modes-and-anti-patterns.md#graphql-別名與批次查詢繞過限流-graphql-alias-query-batching-rate-limit-bypass) · [撞庫攻擊與自動化濫用防禦](../security/hardening-and-supply-chain.md#撞庫攻擊與自動化濫用防禦-credential-stuffing-automated-abuse-defense) · [無界資源消耗與荷包阻斷攻擊（OWASP LLM10）](../ai-engineering/failure-modes-and-anti-patterns.md#無界資源消耗與荷包阻斷攻擊owasp-llm10-unbounded-consumption-denial-of-wallet-owasp-llm10) · [UDP 反射放大與偽造來源洪泛漏洞](../game-dev/failure-modes.md#udp-反射放大與偽造來源洪泛漏洞-udp-amplification-spoofed-source-flood)

---

## 游標分頁 (Cursor Pagination)

使用指向最後一筆資料的不透明游標取代傳統數字位移量來分頁，避免資料頻繁變動時出現漏項或重複，同時提升大表查詢效能。

**Prompt 範例:**

```text
請將 `GET /v1/events` 的 offset 分頁改為游標分頁（Cursor Pagination），以 `(created_at, id)` 編碼為不透明的 base64 游標，並回傳 `next_cursor` 與 `has_more`。
```

**標籤:** `backend` `api` `database`

**相關術語:** [虛擬捲動](../frontend/performance.md#虛擬捲動-virtual-scrolling) · [結構化查詢篩選與排序](./api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting) · [稀疏欄位集](./api-design.md#稀疏欄位集-sparse-fieldsets)

---

## Webhook

由來源系統在事件發生時主動發送 HTTP 回呼通知至目標網址的機制，用來即時傳遞事件並避免不斷輪詢。

**Prompt 範例:**

```text
請在 `POST /webhooks/stripe` 實作 Webhook 接收端點：驗證 HMAC 簽章標頭、以冪等方式處理事件，並在交給非同步佇列處理前快速回傳 200。
```

**標籤:** `backend` `api` `event-driven`

**相關術語:** [冪等性](./api-design.md#冪等性-idempotency) · [斷路器](./api-design.md#斷路器-circuit-breaker) · [非同步請求回應模式（HTTP 202）](./api-design.md#非同步請求回應模式http-202-asynchronous-request-reply-http-202) · [Webhook HMAC 簽章驗證與防重放](../security/web-and-api-defense.md#webhook-hmac-簽章驗證與防重放-webhook-hmac-signature-replay-protection) · [DNS 重綁定與檢查期 IP 繞過](../security/failure-modes-and-anti-patterns.md#dns-重綁定與檢查期-ip-繞過-dns-rebinding-time-of-check-ip-bypass)

---

## 斷路器 (Circuit Breaker)

當下游相依服務持續失敗時暫時切斷呼叫的容錯保護機制，讓系統快速失敗並等待恢復，避免故障連鎖擴散。

**Prompt 範例:**

```text
請用斷路器（Circuit Breaker）包裝外部金流客戶端：連續失敗 5 次後開啟斷路 30 秒，並在半開狀態下探測服務是否已恢復正常。
```

**標籤:** `backend` `resilience` `distributed-systems`

**相關術語:** [速率限制](./api-design.md#速率限制-rate-limiting) · [Webhook](./api-design.md#webhook) · [混沌工程](../devops/observability-and-sre.md#混沌工程-chaos-engineering) · [自動回滾](../devops/deployment-and-release.md#自動回滾-automated-rollback) · [故障注入測試替身](../testing/test-doubles-and-isolation.md#故障注入測試替身-fault-injection-double) · [LLM 容錯備援鏈](../ai-engineering/llm-integration.md#llm-容錯備援鏈-llm-fallback-chain) · [動態服務探索與端點解析](../devops/containers-and-orchestration.md#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution)

---

## 問題詳情格式（RFC 9457） (Problem Details (RFC 9457))

採用標準化 JSON 錯誤格式（`application/problem+json`），包含 `type`、`title`、`status`、`detail` 與 `instance` 等欄位，讓客戶端能一致且程式化地處理 API 錯誤。

**Prompt 範例:**

```text
請將所有 API 錯誤回應統一為 RFC 9457 問題詳情格式（Problem Details，`application/problem+json`），包含 `type`、`title`、`status`、`detail`、`instance`，並在 422 驗證失敗時附上 `violations` 陣列。
```

**標籤:** `backend` `api` `error-handling`

**相關術語:** [契約優先 API 設計](./api-design.md#契約優先-api-設計-contract-first-api-design) · [速率限制](./api-design.md#速率限制-rate-limiting) · [結構化日誌](../devops/observability-and-sre.md#結構化日誌-structured-logging) · [關聯 ID 傳遞](../devops/observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation) · [結構化拒答處理（Structured Refusal Handling）](../ai-engineering/llm-integration.md#結構化拒答處理structured-refusal-handling-structured-refusal-handling)

---

## ETag 與條件式請求 (ETag & Conditional Requests)

透過資源版本雜湊值（`ETag`）搭配 `If-None-Match` 實現省流量的 304 快取驗證，並以 `If-Match` 進行 HTTP 層級的樂觀併發控制，避免覆寫衝突。

**Prompt 範例:**

```text
請在 `GET /v1/documents/:id` 加入 `ETag` 標頭並支援 `If-None-Match`（未變更時回傳 304），同時在 `PATCH /v1/documents/:id` 強制檢查 `If-Match`，版本不符時回傳 412 Precondition Failed。
```

**標籤:** `backend` `api` `caching` `concurrency`

**相關術語:** [冪等性](./api-design.md#冪等性-idempotency) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [過期即背景重新驗證（Stale-While-Revalidate）](../frontend/state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [快照差異壓縮](../game-dev/networking.md#快照差異壓縮-snapshot-delta-compression) · [HTTP 103 Early Hints 早期提示](../frontend/performance.md#http-103-early-hints-早期提示-103-early-hints) · [Service Worker 快取策略](../frontend/rendering-and-architecture.md#service-worker-快取策略-service-worker-caching-strategies)

---

## 伺服器推播事件（SSE） (Server-Sent Events (SSE))

基於標準 HTTP 的單向串流協定（`text/event-stream`），讓伺服器透過長連線持續推送增量事件，原生支援自動重連與 `Last-Event-ID` 斷點續傳。

**Prompt 範例:**

```text
請用伺服器推播事件（Server-Sent Events）實作 `GET /v1/runs/:id/stream`：設定 `text/event-stream`、每 15 秒送出心跳註解、附加事件 ID 以支援 `Last-Event-ID` 補發，並在客戶端斷線時釋放資源。
```

**標籤:** `backend` `api` `streaming`

**相關術語:** [gRPC 串流通訊](./api-design.md#grpc-串流通訊-grpc-streaming) · [非同步請求回應模式（HTTP 202）](./api-design.md#非同步請求回應模式http-202-asynchronous-request-reply-http-202) · [伺服器推送事件（SSE）串流消費](../frontend/state-and-data-fetching.md#伺服器推送事件sse串流消費-server-sent-events-sse-consumption) · [詞元串流傳輸](../ai-engineering/llm-integration.md#詞元串流傳輸-token-streaming)

---

## 非同步請求回應模式（HTTP 202） (Asynchronous Request-Reply (HTTP 202))

將耗時操作與 HTTP 逾時解耦：端點立即回傳 `202 Accepted` 與指向工作狀態端點的 `Location` 標頭，讓客戶端輪詢進度或等待完成通知。

**Prompt 範例:**

```text
請將 `POST /v1/reports/export` 改為非同步請求回應模式（HTTP 202）：將匯出工作放入佇列後立即回傳 `202 Accepted`、`Location: /v1/jobs/{jobId}` 與 `Retry-After`，並提供 `GET /v1/jobs/{jobId}` 查詢狀態與下載連結。
```

**標籤:** `backend` `api` `async`

**相關術語:** [冪等性](./api-design.md#冪等性-idempotency) · [Webhook](./api-design.md#webhook) · [伺服器推播事件（SSE）](./api-design.md#伺服器推播事件sse-server-sent-events-sse) · [批次推論 API](../ai-engineering/llm-integration.md#批次推論-api-batch-inference-api)

---

## 契約優先 API 設計 (Contract-First API Design)

在撰寫程式邏輯前先以機器可讀的規格檔（OpenAPI 或 Protobuf）定義 API 介面，並將其作為請求驗證、SDK 程式碼生成與破壞性變更檢查的唯一真相來源。

**Prompt 範例:**

```text
請採用契約優先 API 設計（Contract-First）：先撰寫 `openapi/orders.yaml`（OpenAPI 3.1 規格），從規格自動產生前後端 TypeScript 型別，並在執行期驗證所有請求與回應是否符合規格。
```

**標籤:** `backend` `api` `architecture`

**相關術語:** [問題詳情格式（RFC 9457）](./api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [API 版本控制與日落標頭](./api-design.md#api-版本控制與日落標頭-api-versioning-sunset-headers) · [gRPC 串流通訊](./api-design.md#grpc-串流通訊-grpc-streaming) · [結構描述驅動表單驗證](../frontend/state-and-data-fetching.md#結構描述驅動表單驗證-schema-driven-form-validation) · [大量指派防護（Mass Assignment Protection）](../security/web-and-api-defense.md#大量指派防護mass-assignment-protection-mass-assignment-protection) · [消費者驅動合約測試（CDCT）](../testing/boundary-and-contract-testing.md#消費者驅動合約測試cdct-consumer-driven-contract-testing-cdct) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation) · [窄範圍整合測試](../testing/test-architecture.md#窄範圍整合測試-narrow-integration-test) · [實例化規格（測試即資料）](../testing/boundary-and-contract-testing.md#實例化規格測試即資料-specification-by-example-tests-as-data)

---

## API 版本控制與日落標頭 (API Versioning & Sunset Headers)

透過明確的版本路由搭配 RFC 8594 的 `Sunset`、`Deprecation` 回應標頭與遷移連結，在不中斷既有客戶端的情況下安全演進與下線舊版 API。

**Prompt 範例:**

```text
請優雅棄用 `GET /v1/invoices`：在回應加上 `Deprecation: true`、`Sunset` 日期標頭與指向 `/v2/invoices` 的 `Link`（`rel="successor-version"`），並記錄仍在使用 v1 的呼叫端指標。
```

**標籤:** `backend` `api` `lifecycle`

**相關術語:** [契約優先 API 設計](./api-design.md#契約優先-api-設計-contract-first-api-design) · [內容協商](./api-design.md#內容協商-content-negotiation)

---

## 前端專屬後端（BFF） (Backend for Frontend (BFF))

針對特定客戶端（網頁、行動裝置、電視）量身打造的中介聚合層，負責整合多個下游服務呼叫並裁剪欄位，回傳最符合畫面需求的精簡資料。

**Prompt 範例:**

```text
請建立行動端 BFF 端點 `GET /bff/mobile/home`，平行呼叫個人資料、進行中訂單與推薦服務，裁剪不需要的欄位後回傳單一畫面所需的資料結構，並為次要區塊加上部分失敗降級。
```

**標籤:** `backend` `api` `architecture`

**相關術語:** [稀疏欄位集](./api-design.md#稀疏欄位集-sparse-fieldsets) · [DataLoader 批次載入](./api-design.md#dataloader-批次載入-dataloader-batching) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [伺服器元件（Server Components）](../frontend/rendering-and-architecture.md#伺服器元件server-components-server-components)

---

## 稀疏欄位集 (Sparse Fieldsets)

允許 API 客戶端透過參數（如 `?fields=id,name,status`）只請求需要的欄位，讓後端在資料庫查詢層即進行欄位投影，大幅減少傳輸量與 I/O。

**Prompt 範例:**

```text
請在 `GET /v1/products` 支援白名單控制的稀疏欄位集（Sparse Fieldsets，如 `?fields=id,sku,price`），將請求欄位直接對應到 SQL `SELECT` 投影，遇到未允許欄位時回傳 400。
```

**標籤:** `backend` `api` `performance`

**相關術語:** [游標分頁](./api-design.md#游標分頁-cursor-pagination) · [結構化查詢篩選與排序](./api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting) · [前端專屬後端（BFF）](./api-design.md#前端專屬後端bff-backend-for-frontend-bff) · [興趣管理與相關性過濾（AOI）](../game-dev/networking.md#興趣管理與相關性過濾aoi-interest-management-relevancy)

---

## DataLoader 批次載入 (DataLoader Batching)

將同一個事件迴圈週期內的多次單筆查詢自動合併為單次批次查詢（`WHERE id IN (...)`），並提供單次請求內的記憶化快取，徹底消除巢狀解析器的 N+1 問題。

**Prompt 範例:**

```text
請在 GraphQL Context 中建立請求範圍（request-scoped）的 `userById` DataLoader，將巢狀 `author` 解析器的查詢合併為單一 `SELECT ... WHERE id = ANY($1)`，並依原始鍵值順序回傳結果。
```

**標籤:** `backend` `api` `performance`

**相關術語:** [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [前端專屬後端（BFF）](./api-design.md#前端專屬後端bff-backend-for-frontend-bff) · [GraphQL 查詢深度與複雜度限制](../security/web-and-api-defense.md#graphql-查詢深度與複雜度限制-graphql-depth-complexity-limiting) · [GraphQL 別名與批次查詢繞過限流](../security/failure-modes-and-anti-patterns.md#graphql-別名與批次查詢繞過限流-graphql-alias-query-batching-rate-limit-bypass)

---

## 請求合併（Singleflight） (Request Coalescing (Singleflight))

將同時進行中且鍵值相同的多個請求合併為單一次上游或資料庫呼叫，其餘併發呼叫者共享同一筆執行結果，避免快取失效瞬間打爆後端。

**Prompt 範例:**

```text
請用 Singleflight 請求合併（Request Coalescing）包裝 `getExchangeRates(baseCurrency)` 的快取未命中載入流程，確保快取過期瞬間湧入的 500 個併發請求只發起一次外部 API 呼叫。
```

**標籤:** `backend` `api` `concurrency` `caching`

**相關術語:** [DataLoader 批次載入](./api-design.md#dataloader-批次載入-dataloader-batching) · [ETag 與條件式請求](./api-design.md#etag-與條件式請求-etag-conditional-requests) · [請求去重](../frontend/state-and-data-fetching.md#請求去重-request-deduplication)

---

## gRPC 串流通訊 (gRPC Streaming)

基於 HTTP/2 與二進位 Protobuf 序列化的強型別 RPC，支援單條多工連線上的伺服器串流、客戶端串流與雙向串流，並內建流量控制。

**Prompt 範例:**

```text
請定義一個 Protobuf 服務並實作雙向 gRPC 串流 `SyncInventory(stream InventoryDelta) returns (stream Ack)`，需包含串流逾時控制、優雅取消處理與流量控制。
```

**標籤:** `backend` `api` `rpc` `streaming`

**相關術語:** [契約優先 API 設計](./api-design.md#契約優先-api-設計-contract-first-api-design) · [伺服器推播事件（SSE）](./api-design.md#伺服器推播事件sse-server-sent-events-sse) · [gRPC 傳輸、訊息大小與串流強化](../security/hardening-and-supply-chain.md#grpc-傳輸訊息大小與串流強化-grpc-transport-message-size-stream-hardening)

---

## 結構化查詢篩選與排序 (Structured Query Filtering & Sorting)

為列表 API 提供受白名單限制的結構化篩選與排序語法（如 `filter[status]=active&sort=-created_at`），安全編譯為參數化查詢，同時禁止對未建索引欄位進行危險查詢。

**Prompt 範例:**

```text
請為 `GET /v1/orders` 實作結構化查詢篩選與排序（Structured Query Filtering）：明確定義允許篩選的欄位與運算子白名單（`eq`、`gte`、`in`）及具索引的排序鍵，並安全編譯為參數化 SQL。
```

**標籤:** `backend` `api` `database`

**相關術語:** [游標分頁](./api-design.md#游標分頁-cursor-pagination) · [稀疏欄位集](./api-design.md#稀疏欄位集-sparse-fieldsets) · [URL 作為狀態來源](../frontend/state-and-data-fetching.md#url-作為狀態來源-url-search-params-as-state) · [分面搜尋](../ui-ux/interaction-patterns.md#分面搜尋-faceted-search) · [參數化查詢與 SQL 注入防禦](../security/web-and-api-defense.md#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense) · [NoSQL 與 ORM 運算子注入](../security/failure-modes-and-anti-patterns.md#nosql-與-orm-運算子注入-nosql-orm-operator-injection)

---

## 內容協商 (Content Negotiation)

依據 HTTP 的 `Accept`、`Accept-Encoding` 與 `Accept-Language` 標頭，為同一資源動態回傳最適合的表現格式（如 JSON、CSV、Protobuf 或版本化媒體類型），並正確設定 `Vary` 快取標頭。

**Prompt 範例:**

```text
請在 `GET /v1/analytics/report` 實作 HTTP 內容協商（Content Negotiation）：依據 `Accept` 標頭回傳 `application/json` 或 `text/csv`，不支援的格式回傳 `406 Not Acceptable`，並加上 `Vary: Accept` 標頭。
```

**標籤:** `backend` `api` `http`

**相關術語:** [API 版本控制與日落標頭](./api-design.md#api-版本控制與日落標頭-api-versioning-sunset-headers) · [問題詳情格式（RFC 9457）](./api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457)

---

## 偏移分頁漂移與深頁效能退化 (Offset Pagination Drift & Deep-Page Degradation)

使用 `LIMIT ... OFFSET N` 分頁的雙重故障模式：分頁期間的新增或刪除會導致資料位移動而出現重複或漏頁，且深層偏移會迫使資料庫進行 `O(N)` 掃描與丟棄，拖垮查詢延遲。

**Prompt 範例:**

```text
請審查 `GET /v1/activity-feed` 的偏移分頁漂移與深頁退化問題：將 `OFFSET` 改為基於 `(created_at DESC, id DESC)` 的鍵集游標分頁，並移除昂貴的 `COUNT(*)` 總數查詢。
```

**標籤:** `backend` `api` `database` `anti-pattern`

**相關術語:** [游標分頁](./api-design.md#游標分頁-cursor-pagination) · [複合索引（最左前綴原則）](./database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [結構化查詢篩選與排序](./api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting)

---

## 無界回應集合與負載放大 (Unbounded Collection & Payload Amplification)

列表 API 或巢狀 `include` 展開未設定嚴格的單頁上限、深度限制或串流輸出，導致資料量成長或單一異常查詢就能引發記憶體耗盡（OOM）與 JSON 序列化停頓。

**Prompt 範例:**

```text
請全面審查所有 `GET` 列表端點是否存在無界回應集合問題：強制套用 `default=25`、`max=100` 的分頁上限，拒絕白名單外的 `include` 關聯展開，並將 CSV 匯出改為串流輸出。
```

**標籤:** `backend` `api` `resilience` `anti-pattern`

**相關術語:** [游標分頁](./api-design.md#游標分頁-cursor-pagination) · [稀疏欄位集](./api-design.md#稀疏欄位集-sparse-fieldsets) · [常數記憶體串流 I/O](./concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io) · [GraphQL 查詢深度與複雜度限制](../security/web-and-api-defense.md#graphql-查詢深度與複雜度限制-graphql-depth-complexity-limiting) · [OOMKill（退出碼 137）與記憶體上限震盪](../devops/failure-modes-and-anti-patterns.md#oomkill退出碼-137與記憶體上限震盪-oomkill-exit-code-137-memory-limit-thrashing)

---

## 意外破壞性結構演進 (Accidental Breaking Schema Evolution)

在 API 或事件結構中引入隱蔽的不相容變更（如欄位改名、收緊輸入驗證、新增會破壞舊版窮舉判斷的列舉值，或重複使用 Protobuf 欄位編號），導致滾動部署期間舊版客戶端或佇列訊息失敗。

**Prompt 範例:**

```text
請審查這份 OpenAPI 與 Protobuf 變更差異以防範意外破壞性結構演進：在合併前標記所有欄位刪除、型別收緊、新增必填請求欄位、重複欄位編號或非純增量的列舉變動。
```

**標籤:** `backend` `api` `contracts` `failure-mode`

**相關術語:** [契約優先 API 設計](./api-design.md#契約優先-api-設計-contract-first-api-design) · [API 版本控制與日落標頭](./api-design.md#api-版本控制與日落標頭-api-versioning-sunset-headers) · [消費者驅動合約測試（CDCT）](../testing/boundary-and-contract-testing.md#消費者驅動合約測試cdct-consumer-driven-contract-testing-cdct) · [滾動更新](../devops/deployment-and-release.md#滾動更新-rolling-update) · [不可向後相容的回滾（結構與版本偏移）](../devops/failure-modes-and-anti-patterns.md#不可向後相容的回滾結構與版本偏移-non-backward-compatible-rollback-schema-version-skew) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation)

---

## 批次 API 局部失敗語意 (Partial Failure in Batch APIs)

批次端點處理多筆項目時部分成功、部分失敗的邊界情境：直接回傳 `200 OK` 會掩蓋錯誤，回傳 `500` 則會隱藏已提交的寫入並引發不安全重試；必須明確採用全成功／全回滾，或搭配逐項冪等鍵的 `207 Multi-Status` 逐項狀態封裝。

**Prompt 範例:**

```text
請為 `POST /v1/invoices:batch` 設計明確的批次局部失敗語意：回傳 HTTP `207 Multi-Status` 並包含逐項 `{ index, idempotencyKey, status, problem }` 結果，讓呼叫端能安全地只重試失敗項目。
```

**標籤:** `backend` `api` `reliability` `edge-case`

**相關術語:** [問題詳情格式（RFC 9457）](./api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [冪等性](./api-design.md#冪等性-idempotency) · [批次操作](../ui-ux/interaction-patterns.md#批次操作-bulk-actions) · [非同步請求回應模式（HTTP 202）](./api-design.md#非同步請求回應模式http-202-asynchronous-request-reply-http-202) · [部分失敗與降級狀態介面](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗與降級狀態介面-partial-failure-degraded-state-ui)

---

## 閘道聚合模式（Gateway Aggregation） (Gateway Aggregation Pattern)

透過 API 閘道接收單一粗粒度請求，在內部並行向多個後端服務扇出查詢並彙整回應，消除高延遲網路下客戶端與微服務間頻繁往返的通訊開銷。

**Prompt 範例:**

```text
請實作閘道聚合端點 `GET /v1/dashboard`，並行查詢會員、帳單與通知三個後端服務並為各上游設定 400ms 逾時；若通知服務失敗則回傳降級預設值，不阻塞主要回應。
```

**標籤:** `backend` `api` `architecture` `performance`

**相關術語:** [前端專屬後端（BFF）](./api-design.md#前端專屬後端bff-backend-for-frontend-bff) · [斷路器](./api-design.md#斷路器-circuit-breaker) · [逾時與截止時間傳遞](./concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [優雅降級與回退策略](./concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback) · [閘道路由模式（Gateway Routing）](./api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [閘道卸載模式（Gateway Offloading）](./api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [動態服務探索與端點解析](../devops/containers-and-orchestration.md#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution) · [請求瀑布流消除](../frontend/state-and-data-fetching.md#請求瀑布流消除-request-waterfall-elimination)

---

## 閘道卸載模式（Gateway Offloading） (Gateway Offloading Pattern)

將 TLS 終止、JWT 驗證、回應壓縮、CORS 標頭與速率限制等跨服務共通功能集中至 API 閘道處理，讓各後端服務專注於核心業務邏輯並維持一致的邊界策略。

**Prompt 範例:**

```text
請套用閘道卸載模式（Gateway Offloading）於 API 閘道層：將 TLS 終止、OIDC JWT 驗簽、gzip/brotli 壓縮與租戶速率限制統一移至閘道，並先清除外部偽造標頭後再轉發已驗證的身份聲明給內部服務。
```

**標籤:** `backend` `api` `architecture` `security`

**相關術語:** [速率限制](./api-design.md#速率限制-rate-limiting) · [嚴格 CORS 來源白名單](../security/web-and-api-defense.md#嚴格-cors-來源白名單-strict-cors-origin-allowlisting) · [閘道路由模式（Gateway Routing）](./api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [閘道聚合模式（Gateway Aggregation）](./api-design.md#閘道聚合模式gateway-aggregation-gateway-aggregation-pattern) · [守門人模式（Gatekeeper）](./api-design.md#守門人模式gatekeeper-gatekeeper-pattern) · [Kubernetes Ingress 與 Gateway API 路由](../devops/containers-and-orchestration.md#kubernetes-ingress-與-gateway-api-路由-kubernetes-ingress-gateway-api-routing) · [服務網格（控制平面與資料平面）](../devops/containers-and-orchestration.md#服務網格控制平面與資料平面-service-mesh-control-plane-data-plane) · [雙向 TLS（mTLS）](../security/authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [HTTP 安全標頭強化](../security/web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening) · [OAuth 2.0 權杖交換（RFC 8693）](../security/authentication-and-access-control.md#oauth-20-權杖交換rfc-8693-oauth-20-token-exchange-rfc-8693) · [OAuth 2.0 推送授權請求（PAR）](../security/authentication-and-access-control.md#oauth-20-推送授權請求par-oauth-20-pushed-authorization-requests-par) · [Cookie 前綴強化（`__Host-` 與 `__Secure-`）](../security/web-and-api-defense.md#cookie-前綴強化host--與-secure--cookie-prefixes-host--secure-)

---

## 閘道路由模式（Gateway Routing） (Gateway Routing Pattern)

透過單一公開端點依據第七層規則（路徑前綴、主機名稱或版本標頭）將請求分流至多個後端服務，使客戶端與內部服務拓撲解耦並支援無縫版本遷移。

**Prompt 範例:**

```text
請在邊界代理設定閘道路由規則：將 `/v2/orders/*` 導向新的 Go 訂單服務、`/v1/orders/*` 維持導向舊單體，並支援依 `X-Canary: true` 標頭將內部測試流量分流至金絲雀實例。
```

**標籤:** `backend` `api` `architecture`

**相關術語:** [API 版本控制與日落標頭](./api-design.md#api-版本控制與日落標頭-api-versioning-sunset-headers) · [金絲雀發佈](../devops/deployment-and-release.md#金絲雀發佈-canary-release) · [閘道卸載模式（Gateway Offloading）](./api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [閘道聚合模式（Gateway Aggregation）](./api-design.md#閘道聚合模式gateway-aggregation-gateway-aggregation-pattern) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern) · [Kubernetes Ingress 與 Gateway API 路由](../devops/containers-and-orchestration.md#kubernetes-ingress-與-gateway-api-路由-kubernetes-ingress-gateway-api-routing) · [漸進式交付](../devops/deployment-and-release.md#漸進式交付-progressive-delivery) · [動態服務探索與端點解析](../devops/containers-and-orchestration.md#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution) · [客戶端不同步攻擊（CSD）與暫停式不同步](../security/failure-modes-and-anti-patterns.md#客戶端不同步攻擊csd與暫停式不同步-client-side-desync-csd-pause-based-desync)

---

## 代客泊車金鑰模式（Valet Key） (Valet Key Pattern)

由後端核發短效且權限嚴格受限的預簽章 URL 或權杖，讓客戶端直接對雲端物件儲存進行大型檔案上傳或下載，避免大量二進位串流佔滿應用伺服器的記憶體與頻寬。

**Prompt 範例:**

```text
請將 `POST /v1/videos/upload` 重構為代客泊車金鑰模式（Valet Key）：驗證使用者權限後回傳 5 分鐘有效的 S3 預簽章 PUT URL，嚴格限制 `Content-Type: video/mp4` 與 500 MB 上限，並透過物件建立事件確認上傳完成。
```

**標籤:** `backend` `api` `security` `performance`

**相關術語:** [安全檔案上傳驗證與沙箱隔離](../security/web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [常數記憶體串流 I/O](./concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io) · [權限限定 API 金鑰與前綴設計](../security/authentication-and-access-control.md#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing) · [短效期臨時憑證](../security/authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [產物參照傳遞（Artifact Pass-by-Reference）](../ai-engineering/agent-workflows.md#產物參照傳遞artifact-pass-by-reference-artifact-pass-by-reference)

---

## 健康端點監控模式（Health Endpoint Monitoring） (Health Endpoint Monitoring Pattern)

透過輕量且結構化的功能性健康端點（如 `/health/live` 與 `/health/ready`），以嚴格逾時與短暫快取檢查關鍵相依服務，讓負載平衡器與監控系統能及早偵測異常節點而不引發探測風暴。

**Prompt 範例:**

```text
請為 API 服務實作健康端點監控模式：將不依賴外部元件的 `/health/live` 與檢查 Postgres、Redis 的 `/health/ready` 分離，並為相依探測設定 500ms 逾時與 5 秒結果快取以避免探測風暴。
```

**標籤:** `backend` `api` `observability` `reliability`

**相關術語:** [存活探針](../devops/containers-and-orchestration.md#存活探針-liveness-probe) · [就緒探針](../devops/containers-and-orchestration.md#就緒探針-readiness-probe) · [合成監控（主動撥測）](../devops/observability-and-sre.md#合成監控主動撥測-synthetic-monitoring) · [優雅降級與回退策略](./concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback) · [斷路器](./api-design.md#斷路器-circuit-breaker) · [啟動探針](../devops/containers-and-orchestration.md#啟動探針-startup-probe) · [緩慢啟動與不可拋棄行程反模式](../devops/failure-modes-and-anti-patterns.md#緩慢啟動與不可拋棄行程反模式-slow-startup-non-disposable-process-anti-pattern)

---

## 守門人模式（Gatekeeper） (Gatekeeper Pattern)

在具高權限的內部服務前端部署專屬且最小權限的邊界守門服務，負責驗證、淨化並攔截異常或不可信的請求，僅透過內部私有網路轉發通過檢查的安全負載。

**Prompt 範例:**

```text
請在高權限內部計費服務前加入守門人服務（Gatekeeper）：讓守門人完全不持有資料庫憑證，強制執行嚴格的 JSON Schema 驗證與負載大小上限，僅將淨化後的指令透過內部 mTLS 通道轉發。
```

**標籤:** `backend` `api` `security` `architecture`

**相關術語:** [縱深防禦（Defense in Depth）](../security/hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [閘道卸載模式（Gateway Offloading）](./api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [SSRF 防護與對外連線白名單](../security/web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [速率限制](./api-design.md#速率限制-rate-limiting) · [虛擬修補與邊緣補償控制](../security/hardening-and-supply-chain.md#虛擬修補與邊緣補償控制-virtual-patching-compensating-edge-controls)
