---
title: "API 設計與韌性"
domain: backend
topic: api-design
lang: zh-Hant
tags:
  - backend
  - api-design
---

[← 返回詞彙表索引](../README.md) · [English](../../en/backend/api-design.md) | **繁體中文** | [日本語](../../ja/backend/api-design.md)

# API 設計與韌性

> **後端工程** — 打造可靠、可擴展且具容錯能力的 HTTP API 與系統整合的核心後端模式。

## 本頁術語

- [冪等性 (Idempotency)](#冪等性-idempotency)
- [速率限制 (Rate Limiting)](#速率限制-rate-limiting)
- [游標分頁 (Cursor Pagination)](#游標分頁-cursor-pagination)
- [Webhook](#webhook)
- [斷路器 (Circuit Breaker)](#斷路器-circuit-breaker)

---

## 冪等性 (Idempotency)

確保同一個 API 請求重複送出多次時，對系統狀態造成的結果與只執行一次完全相同，避免重試導致重複扣款或重複建立資料。

**Prompt 範例:**

```text
請讓 `POST /v1/charges` 具備冪等性（Idempotency）：要求帶入 `Idempotency-Key` 標頭，將回應結果快取 24 小時，遇到重複金鑰時直接回傳原本的結果。
```

**標籤:** `backend` `api` `reliability`

**相關術語:** [Webhook](./api-design.md#webhook) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui)

---

## 速率限制 (Rate Limiting)

限制單一客戶端或金鑰在指定時間區間內可發送的請求次數，以保護後端服務免於濫用與突發流量衝擊。

**Prompt 範例:**

```text
請為公開 API 加上權杖桶速率限制（Rate Limiting）中介軟體，每個 API 金鑰每分鐘上限 100 次請求，超限時回傳 HTTP 429 並附上 `Retry-After` 標頭。
```

**標籤:** `backend` `api` `resilience`

**相關術語:** [斷路器](./api-design.md#斷路器-circuit-breaker) · [防抖](../frontend/performance.md#防抖-debounce)

---

## 游標分頁 (Cursor Pagination)

使用指向最後一筆資料的不透明游標取代傳統數字位移量來分頁，避免資料頻繁變動時出現漏項或重複，同時提升大表查詢效能。

**Prompt 範例:**

```text
請將 `GET /v1/events` 的 offset 分頁改為游標分頁（Cursor Pagination），以 `(created_at, id)` 編碼為不透明的 base64 游標，並回傳 `next_cursor` 與 `has_more`。
```

**標籤:** `backend` `api` `database`

**相關術語:** [虛擬捲動](../frontend/performance.md#虛擬捲動-virtual-scrolling) · [冪等性](./api-design.md#冪等性-idempotency)

---

## Webhook

由來源系統在事件發生時主動發送 HTTP 回呼通知至目標網址的機制，用來即時傳遞事件並避免不斷輪詢。

**Prompt 範例:**

```text
請在 `POST /webhooks/stripe` 實作 Webhook 接收端點：驗證 HMAC 簽章標頭、以冪等方式處理事件，並在交給非同步佇列處理前快速回傳 200。
```

**標籤:** `backend` `api` `event-driven`

**相關術語:** [冪等性](./api-design.md#冪等性-idempotency) · [斷路器](./api-design.md#斷路器-circuit-breaker)

---

## 斷路器 (Circuit Breaker)

當下游相依服務持續失敗時暫時切斷呼叫的容錯保護機制，讓系統快速失敗並等待恢復，避免故障連鎖擴散。

**Prompt 範例:**

```text
請用斷路器（Circuit Breaker）包裝外部金流客戶端：連續失敗 5 次後開啟斷路 30 秒，並在半開狀態下探測服務是否已恢復正常。
```

**標籤:** `backend` `resilience` `distributed-systems`

**相關術語:** [速率限制](./api-design.md#速率限制-rate-limiting) · [Webhook](./api-design.md#webhook)
