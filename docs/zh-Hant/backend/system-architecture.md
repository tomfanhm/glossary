---
title: "系統架構與分散式訊息傳遞"
domain: backend
topic: system-architecture
lang: zh-Hant
tags:
  - backend
  - system-architecture
---

[← 返回詞彙表索引](../README.md) · [English](../../en/backend/system-architecture.md) | **繁體中文** | [日本語](../../ja/backend/system-architecture.md)

# 系統架構與分散式訊息傳遞

> **後端工程** — 適用於正式環境的可靠事件驅動訊息傳遞、快取策略、模組邊界與漸進式架構演進模式。

## 本頁術語

- [交易型發件箱模式（Transactional Outbox） (Transactional Outbox Pattern)](#交易型發件箱模式transactional-outbox-transactional-outbox-pattern)
- [交易型收件箱模式（Transactional Inbox） (Transactional Inbox Pattern)](#交易型收件箱模式transactional-inbox-transactional-inbox-pattern)
- [命令查詢職責分離（CQRS） (CQRS (Command Query Responsibility Segregation))](#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation)
- [事件溯源（Event Sourcing） (Event Sourcing)](#事件溯源event-sourcing-event-sourcing)
- [死信佇列（DLQ） (Dead-Letter Queue (DLQ))](#死信佇列dlq-dead-letter-queue-dlq)
- [六角形架構（埠與轉接器） (Hexagonal Architecture (Ports & Adapters))](#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters)
- [DDD 聚合根與不變量邊界 (DDD Aggregate Root & Invariant Boundary)](#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary)
- [旁路快取模式（Cache-Aside） (Cache-Aside (Lazy Loading))](#旁路快取模式cache-aside-cache-aside-lazy-loading)
- [直寫與回寫快取（Write-Through / Write-Behind） (Write-Through & Write-Behind Caching)](#直寫與回寫快取write-through-write-behind-write-through-write-behind-caching)
- [快取擊穿／雪崩防護（Cache Stampede Prevention） (Cache Stampede Prevention)](#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention)
- [模組化單體架構（Modular Monolith） (Modular Monolith)](#模組化單體架構modular-monolith-modular-monolith)
- [事件驅動扇出模式（Pub/Sub Fan-Out） (Event-Driven Fan-Out (Pub/Sub))](#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub)
- [競爭消費者模式（Competing Consumers） (Competing Consumers Pattern)](#競爭消費者模式competing-consumers-competing-consumers-pattern)
- [至少一次投遞與冪等消費者 (At-Least-Once Delivery & Idempotent Consumer)](#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer)
- [防腐層（Anti-Corruption Layer） (Anti-Corruption Layer (ACL))](#防腐層anti-corruption-layer-anti-corruption-layer-acl)
- [雙寫不一致反模式（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)](#雙寫不一致反模式dual-write-problem-dual-write-inconsistency-anti-pattern)
- [快取穿透與快取雪崩 (Cache Penetration & Cache Avalanche)](#快取穿透與快取雪崩-cache-penetration-cache-avalanche)
- [亂序事件投遞與過期狀態覆寫 (Out-of-Order Event Delivery & Stale Overwrite)](#亂序事件投遞與過期狀態覆寫-out-of-order-event-delivery-stale-overwrite)
- [領取單模式（Claim-Check Pattern） (Claim-Check Pattern)](#領取單模式claim-check-pattern-claim-check-pattern)
- [管線與過濾器模式（Pipes and Filters） (Pipes and Filters Pattern)](#管線與過濾器模式pipes-and-filters-pipes-and-filters-pattern)
- [隔離檢疫模式（Quarantine Pattern） (Quarantine Pattern)](#隔離檢疫模式quarantine-pattern-quarantine-pattern)

---

## 交易型發件箱模式（Transactional Outbox） (Transactional Outbox Pattern)

在同一個本地資料庫交易中同時寫入業務狀態變更與 `outbox_events` 待發事件表，再由背景中繼程序非同步發布到訊息佇列，徹底消除資料庫與佇列雙寫不一致問題。

```mermaid
flowchart LR
  Tx["Single DB Transaction"] --> Data[("Domain Table")]
  Tx --> Outbox[("Outbox Table")]
  Relay["Outbox Relay Worker"] -->|"Poll / CDC"| Outbox
  Relay --> Broker[("Message Broker")]
```

**Prompt 範例:**

```text
請為下單流程實作交易型發件箱模式（Transactional Outbox）：在同一個 SQL 交易中寫入訂單與 `outbox_events`，並建立使用 `FOR UPDATE SKIP LOCKED` 的背景中繼 worker 將事件發布至 Kafka。
```

**標籤:** `backend` `architecture` `event-driven` `reliability`

**相關術語:** [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked)

---

## 交易型收件箱模式（Transactional Inbox） (Transactional Inbox Pattern)

在處理訊息的同一個資料庫交易中，將訊息 ID 寫入具唯一約束的 `processed_messages` 表，讓至少一次投遞的佇列也能達成「恰好一次」的業務副作用。

**Prompt 範例:**

```text
請在帳務事件消費者中加入交易型收件箱模式（Transactional Inbox）：在更新帳單的同一交易內，以 `ON CONFLICT DO NOTHING` 將 `(message_id, consumer_name)` 寫入 `inbox_messages` 以自動略過重複訊息。
```

**標籤:** `backend` `architecture` `event-driven` `reliability`

**相關術語:** [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [冪等性](./api-design.md#冪等性-idempotency) · [原子性寫入更新（Upsert）](./database-modeling.md#原子性寫入更新upsert-atomic-upsert-on-conflict-merge) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing)

---

## 命令查詢職責分離（CQRS） (CQRS (Command Query Responsibility Segregation))

將負責驗證業務不變量的寫入模型（Command）與針對查詢最佳化的反正規化讀取模型（Query）分離，讓讀寫兩端能獨立擴展並採用最適合的資料結構。

```mermaid
flowchart LR
  Client["Client"] -->|Commands| Write["Write Model"]
  Write --> WDB[("Write DB")]
  WDB -.->|Sync / Events| RDB[("Read View / Projection")]
  Client -->|Queries| Read["Read Model"]
  Read --> RDB
```

**Prompt 範例:**

```text
請以 CQRS 重構訂單服務：`PlaceOrder` 與 `CancelOrder` 命令操作正規化寫入資料表，並將領域事件投影至反正規化的 `order_search_views` 讀取模型以加速儀表板查詢。
```

**標籤:** `backend` `architecture` `scalability`

**相關術語:** [事件溯源（Event Sourcing）](./system-architecture.md#事件溯源event-sourcing-event-sourcing) · [實體化檢視表](./database-modeling.md#實體化檢視表-materialized-view) · [雙緩衝模擬狀態](../game-dev/engine-architecture.md#雙緩衝模擬狀態-double-buffered-simulation-state)

---

## 事件溯源（Event Sourcing） (Event Sourcing)

將每一次狀態變更以不可變的領域事件依序寫入僅追加事件流，透過重播事件（搭配定期快照）重建當前狀態，並以流版本號進行樂觀併發控制。

```mermaid
flowchart LR
  Cmd["Command"] --> Append["Append Immutable Event"]
  Append --> Log[("Event Store: Created -> Paid -> Shipped")]
  Log --> Replay["Fold / Project Current State"]
```

**Prompt 範例:**

```text
請以事件溯源（Event Sourcing）實作 `Subscription` 聚合：建立含 `(stream_id, version)` 唯一約束的 `event_store` 資料表確保樂觀併發控制，並支援每 100 筆事件產生一次快照。
```

**標籤:** `backend` `architecture` `event-driven`

**相關術語:** [命令查詢職責分離（CQRS）](./system-architecture.md#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation) · [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [指令模式輸入與重播](../game-dev/mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [混合狀態同步（輸入預測＋權威狀態校正）](../game-dev/networking.md#混合狀態同步輸入預測權威狀態校正-hybrid-state-synchronization-input-authoritative-correction)

---

## 死信佇列（DLQ） (Dead-Letter Queue (DLQ))

用於承接反覆處理失敗或超過重試上限訊息的專屬佇列，附帶錯誤中繼資料，避免毒藥訊息阻塞正常消費流量，同時方便事後檢視與重新投遞。

```mermaid
flowchart LR
  Q[("Main Queue")] --> Worker["Consumer"]
  Worker -->|Fail| Retry{"Retries Left?"}
  Retry -->|Yes| Q
  Retry -->|No| DLQ[("Dead-Letter Queue")]
  DLQ --> Alert["Inspect & Replay"]
```

**Prompt 範例:**

```text
請設定 `order-events` 消費者在失敗 5 次後將訊息路由至 `order-events.dlq`，附上 `x-error-reason`、`x-original-topic` 與 `x-attempt-count` 標頭，並提供檢視後重播 DLQ 訊息的 CLI 指令。
```

**標籤:** `backend` `architecture` `messaging` `resilience`

**相關術語:** [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer)

---

## 六角形架構（埠與轉接器） (Hexagonal Architecture (Ports & Adapters))

將核心商業邏輯與框架、資料庫及外部 API 徹底隔離：在領域層定義與技術無關的埠（Port）介面，於系統邊界實作可抽換的轉接器（Adapter）。

```mermaid
flowchart LR
  HTTP["HTTP Adapter"] --> Core["Domain Core (Ports)"]
  CLI["CLI Adapter"] --> Core
  Core --> DB["DB Adapter"]
  Core --> Email["Email Adapter"]
```

**Prompt 範例:**

```text
請以六角形架構（Ports & Adapters）組織帳務模組：在 `domain/` 保留純商業邏輯與 `PaymentGatewayPort`、`InvoiceRepositoryPort` 介面，並將 HTTP 控制器、Postgres 儲存庫與 Stripe 客戶端置於 `adapters/`。
```

**標籤:** `backend` `architecture` `maintainability`

**相關術語:** [模組化單體架構（Modular Monolith）](./system-architecture.md#模組化單體架構modular-monolith-modular-monolith) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [防腐層（Anti-Corruption Layer）](./system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl) · [測試接縫](../testing/test-doubles-and-isolation.md#測試接縫-test-seam) · [皮下測試](../testing/test-architecture.md#皮下測試-subcutaneous-test) · [謙卑物件模式](../testing/test-architecture.md#謙卑物件模式-humble-object-pattern) · [服務定位器與空服務（Null Service）](../game-dev/engine-architecture.md#服務定位器與空服務null-service-service-locator-with-null-service)

---

## DDD 聚合根與不變量邊界 (DDD Aggregate Root & Invariant Boundary)

將緊密關聯的領域實體封裝在單一聚合根（Aggregate Root）之下，所有狀態變更皆須透過聚合根執行以在單筆交易內維護業務不變量，跨聚合則僅透過 ID 參照。

**Prompt 範例:**

```text
請將 `Order` 設計為 DDD 聚合根（Aggregate Root）：封裝所有 `OrderLine` 的修改、強制維護業務不變量（不可為空、出貨後不可變更、總金額大於零），並僅以 ID 參照 `CustomerId` 與 `ProductId`。
```

**標籤:** `backend` `architecture` `domain-modeling`

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [事件溯源（Event Sourcing）](./system-architecture.md#事件溯源event-sourcing-event-sourcing) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [社交型單元測試](../testing/test-architecture.md#社交型單元測試-sociable-unit-test)

---

## 旁路快取模式（Cache-Aside） (Cache-Aside (Lazy Loading))

由應用程式先查快取，未命中時回源讀取資料庫並以有限 TTL 回填快取；資料寫入資料庫後則主動刪除對應快取鍵，確保快取故障時仍可降級運作。

```mermaid
sequenceDiagram
  participant App
  participant Cache
  participant DB
  App->>Cache: GET key
  Cache-->>App: Cache Miss
  App->>DB: SELECT row
  DB-->>App: Data
  App->>Cache: SET key (with TTL)
```

**Prompt 範例:**

```text
請為 `getProductById(id)` 實作旁路快取（Cache-Aside）：使用 Redis 並設定 5 分鐘 TTL 加 10% 隨機抖動、於 `updateProduct` 時主動失效快取鍵，並在 Redis 斷線時優雅降級回查 Postgres。
```

**標籤:** `backend` `architecture` `caching` `performance`

**相關術語:** [直寫與回寫快取（Write-Through / Write-Behind）](./system-architecture.md#直寫與回寫快取write-through-write-behind-write-through-write-behind-caching) · [快取擊穿／雪崩防護（Cache Stampede Prevention）](./system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [過期即背景重新驗證（Stale-While-Revalidate）](../frontend/state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [語意快取](../ai-engineering/llm-integration.md#語意快取-semantic-caching) · [Web 快取投毒與快取欺騙](../security/failure-modes-and-anti-patterns.md#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception) · [無狀態無共享行程架構](../devops/containers-and-orchestration.md#無狀態無共享行程架構-stateless-share-nothing-process-architecture) · [黏性工作階段與本機磁碟狀態耦合（反模式）](../devops/failure-modes-and-anti-patterns.md#黏性工作階段與本機磁碟狀態耦合反模式-sticky-session-local-disk-state-coupling-anti-pattern) · [即時上下文檢索（Just-in-Time Context Retrieval）](../ai-engineering/rag-and-retrieval.md#即時上下文檢索just-in-time-context-retrieval-just-in-time-context-retrieval)

---

## 直寫與回寫快取（Write-Through / Write-Behind） (Write-Through & Write-Behind Caching)

兩種寫入側快取策略：直寫（Write-Through）同步更新快取與資料庫以確保立即一致；回寫（Write-Behind）先將高頻寫入緩衝於快取再非同步批次落盤，大幅提升寫入吞吐量。

```mermaid
flowchart TD
  WT["Write-Through: App -> Cache -> Sync DB Write"]
  WB["Write-Behind: App -> Cache (Fast Ack) -.-> Async Batch DB Write"]
```

**Prompt 範例:**

```text
請為高頻 `view_count` 計數實作回寫快取（Write-Behind）：先在 Redis 累加計數，每 10 秒以防遺失的鍵交換機制批次將增量以 `INSERT ... ON CONFLICT DO UPDATE` 寫入 PostgreSQL。
```

**標籤:** `backend` `architecture` `caching` `performance`

**相關術語:** [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [快取擊穿／雪崩防護（Cache Stampede Prevention）](./system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [原子性寫入更新（Upsert）](./database-modeling.md#原子性寫入更新upsert-atomic-upsert-on-conflict-merge)

---

## 快取擊穿／雪崩防護（Cache Stampede Prevention） (Cache Stampede Prevention)

防止熱門快取鍵過期瞬間引發大量併發請求同時打穿資料庫，常用手段包括 TTL 隨機抖動、Singleflight 請求合併與機率性提前重建（XFetch）。

**Prompt 範例:**

```text
請強化 Redis 快取包裝器以防止快取擊穿與雪崩（Cache Stampede）：加入 ±15% TTL 隨機抖動、程序內 Singleflight 請求去重，以及熱門鍵的過期後台非同步刷新機制。
```

**標籤:** `backend` `architecture` `caching` `resilience`

**相關術語:** [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [速率限制](./api-design.md#速率限制-rate-limiting)

---

## 模組化單體架構（Modular Monolith） (Modular Monolith)

在單一可部署後端中劃分嚴格隔離的業務模組，僅透過明確的公開介面通訊、隱藏內部資料表與實作，並以靜態檢查強制限制跨模組匯入，兼顧低耦合與低維運複雜度。

**Prompt 範例:**

```text
請將 `src/modules/{billing,inventory,orders}` 組織為模組化單體（Modular Monolith）：規定跨模組僅能匯入各自的 `index.ts` 公開介面，並加上 dependency-cruiser / ESLint 規則禁止直接引用內部檔案。
```

**標籤:** `backend` `architecture` `maintainability`

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [社交型單元測試](../testing/test-architecture.md#社交型單元測試-sociable-unit-test) · [元件測試（服務層級）](../testing/test-architecture.md#元件測試服務層級-component-test)

---

## 事件驅動扇出模式（Pub/Sub Fan-Out） (Event-Driven Fan-Out (Pub/Sub))

將領域事件發布至單一主題（Topic），讓多個彼此獨立的訂閱者（寄信、分析、搜尋索引、Webhook）各自接收副本並平行處理，徹底解除生產者與下游服務的耦合。

```mermaid
flowchart LR
  Pub["Order Created Event"] --> Topic[("Pub/Sub Topic")]
  Topic --> S1["Email Service"]
  Topic --> S2["Inventory Service"]
  Topic --> S3["Analytics Service"]
```

**Prompt 範例:**

```text
請用事件驅動扇出（Pub/Sub Fan-Out）解耦 `OrderPaid` 後續流程：結帳服務僅發布一次版本化事件 `order.paid.v1`，並分別綁定獨立佇列給收據寄送、點數累積與倉儲出貨消費者。
```

**標籤:** `backend` `architecture` `event-driven` `messaging`

**相關術語:** [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [Webhook](./api-design.md#webhook) · [無界代理扇出與成本暴衝](../ai-engineering/failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion)

---

## 競爭消費者模式（Competing Consumers） (Competing Consumers Pattern)

讓多個無狀態工作者同時從同一條佇列或消費者群組拉取任務，使處理吞吐量能水平擴展，同時確保每則訊息同一時間僅由單一工作者處理。

```mermaid
flowchart LR
  Q[("Shared Work Queue")] --> W1["Worker 1 (Msg A)"]
  Q --> W2["Worker 2 (Msg B)"]
  Q --> W3["Worker 3 (Msg C)"]
```

**Prompt 範例:**

```text
請將 PDF 產製 worker 重構為競爭消費者模式（Competing Consumers），支援可設定的 prefetch 數量、長任務的可見性逾時自動延長，並依 `account_id` 維持同帳號訊息順序。
```

**標籤:** `backend` `architecture` `messaging` `scalability`

**相關術語:** [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [批次推論 API](../ai-engineering/llm-integration.md#批次推論-api-batch-inference-api)

---

## 至少一次投遞與冪等消費者 (At-Least-Once Delivery & Idempotent Consumer)

假設訊息代理在網路抖動或節點當機後必然會重複投遞訊息：僅在狀態安全落盤後才確認（ACK）訊息，並確保所有消費者邏輯重複執行也不會產生錯誤副作用。

**Prompt 範例:**

```text
請審查我們的 SQS/Kafka 消費者以確保符合至少一次投遞（At-Least-Once）安全：僅在資料庫 commit 後才 ACK 訊息、實作冪等狀態轉換，並新增重複投遞同一訊息兩次的測試。
```

**標籤:** `backend` `architecture` `messaging` `reliability`

**相關術語:** [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [冪等性](./api-design.md#冪等性-idempotency) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing) · [確認位元欄（Ack Bitfield）與序號回繞](../game-dev/networking.md#確認位元欄ack-bitfield與序號回繞-ack-bitfield-sequence-wraparound)

---

## 防腐層（Anti-Corruption Layer） (Anti-Corruption Layer (ACL))

介於外部系統（或遺留系統）與自身核心領域之間的專屬轉換邊界，將雜亂的外部 API 欄位、狀態碼與資料結構轉譯為乾淨的內部領域模型，防止外部設計缺陷污染整個程式碼庫。

**Prompt 範例:**

```text
請在 `integrations/erp/acl.ts` 建立防腐層（Anti-Corruption Layer），驗證並將舊版 ERP 的 XML 狀態碼與扁平資料轉換為我們強型別的 `FulfillmentStatus` 領域模型。
```

**標籤:** `backend` `architecture` `domain-modeling`

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [自我初始化假物件](../testing/test-doubles-and-isolation.md#自我初始化假物件-self-initializing-fake)

---

## 雙寫不一致反模式（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)

在應用程式碼中以非原子方式依序寫入兩個獨立的狀態系統（例如 PostgreSQL 與 Kafka，或資料庫與 Elasticsearch），一旦兩次寫入之間發生當機或網路中斷，兩邊資料便會永久不一致。

```mermaid
flowchart LR
  App["App Service"] -->|"1. Succeeds"| DB[("Database")]
  App -.->|"2. Crash / Timeout!"| Broker[("Message Broker")]
  DB ---|"Out of Sync!"| Broker
```

**Prompt 範例:**

```text
請審查 `CheckoutService` 是否存在雙寫不一致反模式（Dual-Write Problem）：移除 `db.commit()` 之後直接呼叫 `kafka.publish()` 的邏輯，改以交易型發件箱表或 Debezium CDC 串流取代。
```

**標籤:** `backend` `architecture` `distributed-systems` `anti-pattern`

**相關術語:** [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading)

---

## 快取穿透與快取雪崩 (Cache Penetration & Cache Avalanche)

單一熱鍵擊穿之外的兩種快取故障模式：快取穿透是指大量查詢不存在的鍵值每次都繞過快取直擊資料庫（以空值快取或布隆過濾器防範）；快取雪崩則是指大量鍵值因相同 TTL 在同一瞬間集體過期而壓垮資料庫（以隨機 TTL 抖動防範）。

**Prompt 範例:**

```text
請強化商品 Redis 快取以防範快取穿透與快取雪崩：對查無資料的 SKU 寫入短效空值標記（`NOT_FOUND`、TTL 60 秒），並為所有快取鍵的 TTL 加入 ±15% 隨機抖動。
```

**標籤:** `backend` `caching` `resilience` `failure-mode`

**相關術語:** [快取擊穿／雪崩防護（Cache Stampede Prevention）](./system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [指數退避與隨機抖動](./concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [速率限制](./api-design.md#速率限制-rate-limiting) · [語意快取誤命中（Semantic Cache False Hit）](../ai-engineering/failure-modes-and-anti-patterns.md#語意快取誤命中semantic-cache-false-hit-semantic-cache-false-hit)

---

## 亂序事件投遞與過期狀態覆寫 (Out-of-Order Event Delivery & Stale Overwrite)

在分散式佇列或並行消費者環境中，因重試或網路抖動導致較舊的狀態變更事件晚於較新事件送達；若消費者未檢查單調遞增的版本號（如 `WHERE version < :event_version`），就會將最新狀態誤覆寫為過期舊值。

**Prompt 範例:**

```text
請保護訂單投影消費者免受亂序事件投遞與過期覆寫影響：在每筆事件中帶入單調遞增的 `aggregate_version`，並讓 SQL 更新加上 `WHERE last_applied_version < $event_version` 條件。
```

**標籤:** `backend` `event-driven` `distributed-systems` `edge-case`

**相關術語:** [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [模擬不同步（非確定性漂移）](../game-dev/failure-modes.md#模擬不同步非確定性漂移-simulation-desync-non-determinism-drift) · [固定大小封包序號緩衝區](../game-dev/networking.md#固定大小封包序號緩衝區-fixed-size-packet-sequence-buffer)

---

## 領取單模式（Claim-Check Pattern） (Claim-Check Pattern)

將過大的訊息負載先寫入外部物件儲存，僅透過訊息佇列傳遞輕量參照權杖（領取單），避免觸發訊息代理的大小上限並防止消費者記憶體暴漲。

```mermaid
flowchart LR
  Prod["Producer"] -->|"1. Upload Large File"| Blob[("Object Storage")]
  Prod -->|"2. Send Small Ref ID"| Q[("Message Queue")]
  Q --> Cons["Consumer"]
  Cons -->|"3. Fetch by Ref ID"| Blob
```

**Prompt 範例:**

```text
請在 PDF 發票處理管線套用領取單模式（Claim-Check）：先將原始 PDF 上傳至 S3，只在 Kafka 發布 `{ invoiceId, s3Uri, sha256 }`，讓下游 worker 按需讀取並透過生命週期規則清理過期檔案。
```

**標籤:** `backend` `architecture` `event-driven` `performance`

**相關術語:** [代客泊車金鑰模式（Valet Key）](./api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [佇列負載平滑模式（Queue-Based Load Leveling）](./concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern) · [無界回應集合與負載放大](./api-design.md#無界回應集合與負載放大-unbounded-collection-payload-amplification) · [安全檔案上傳驗證與沙箱隔離](../security/web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [搭配 KMS 的信封加密（Envelope Encryption）](../security/cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [產物參照傳遞（Artifact Pass-by-Reference）](../ai-engineering/agent-workflows.md#產物參照傳遞artifact-pass-by-reference-artifact-pass-by-reference)

---

## 管線與過濾器模式（Pipes and Filters） (Pipes and Filters Pattern)

將複雜的多階段資料處理流程拆解為獨立且無狀態的過濾器階段，彼此以非同步管線（佇列或串流）銜接，使每個階段都能獨立擴縮、重排、重試或替換。

```mermaid
flowchart LR
  In["Raw Input"] --> F1["Filter 1: Validate"]
  F1 --> F2["Filter 2: Transform"]
  F2 --> F3["Filter 3: Enrich"]
  F3 --> Out["Final Output"]
```

**Prompt 範例:**

```text
請將單體影音匯入作業重構為管線與過濾器架構：拆分為由持久化佇列串接的無狀態 `validate -> transcode -> watermark -> publish` 過濾器 worker，讓高 CPU 耗用的轉檔階段能獨立水平擴展。
```

**標籤:** `backend` `architecture` `event-driven` `scalability`

**相關術語:** [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [佇列負載平滑模式（Queue-Based Load Leveling）](./concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern) · [背壓控制（Backpressure）](./concurrency-resilience.md#背壓控制backpressure-backpressure) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [領取單模式（Claim-Check Pattern）](./system-architecture.md#領取單模式claim-check-pattern-claim-check-pattern) · [程式化工具呼叫（Programmatic Tool Calling）](../ai-engineering/agent-workflows.md#程式化工具呼叫programmatic-tool-calling-programmatic-tool-calling) · [確定性邏輯分流（Deterministic Logic Offloading）](../ai-engineering/llm-integration.md#確定性邏輯分流deterministic-logic-offloading-deterministic-logic-offloading)

---

## 隔離檢疫模式（Quarantine Pattern） (Quarantine Pattern)

將來自外部的不可信成品（如使用者上傳檔、第三方資料集或外部套件）先導向完全隔離的暫存檢疫區，經非同步惡意程式掃描、結構驗證與合規檢查通過後，才移轉至受信任的正式存放區。

**Prompt 範例:**

```text
請為使用者文件上傳實作隔離檢疫模式（Quarantine）：讓預簽章上傳先落入禁止公開讀取的 `uploads-quarantine` 儲存桶，由非同步防毒與 MIME 檢測 worker 掃描通過後，再原子性移轉至 `uploads-verified`。
```

**標籤:** `backend` `architecture` `security` `reliability`

**相關術語:** [安全檔案上傳驗證與沙箱隔離](../security/web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](../security/hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [代客泊車金鑰模式（Valet Key）](./api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern) · [縱深防禦（Defense in Depth）](../security/hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth) · [管線與過濾器模式（Pipes and Filters）](./system-architecture.md#管線與過濾器模式pipes-and-filters-pipes-and-filters-pattern) · [伺服器端文件與媒體算繪沙盒化](../security/hardening-and-supply-chain.md#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing) · [Zip Slip 路徑穿越與解壓縮炸彈](../security/failure-modes-and-anti-patterns.md#zip-slip-路徑穿越與解壓縮炸彈-zip-slip-decompression-bombs)
