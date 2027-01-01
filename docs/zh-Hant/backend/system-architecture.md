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
- [Saga 分散式交易模式 (Saga Pattern (Orchestration & Choreography))](#saga-分散式交易模式-saga-pattern-orchestration-choreography)
- [命令查詢職責分離（CQRS） (CQRS (Command Query Responsibility Segregation))](#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation)
- [事件溯源（Event Sourcing） (Event Sourcing)](#事件溯源event-sourcing-event-sourcing)
- [死信佇列（DLQ） (Dead-Letter Queue (DLQ))](#死信佇列dlq-dead-letter-queue-dlq)
- [異動資料擷取（CDC） (Change Data Capture (CDC))](#異動資料擷取cdc-change-data-capture-cdc)
- [六角形架構（埠與轉接器） (Hexagonal Architecture (Ports & Adapters))](#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters)
- [DDD 聚合根與不變量邊界 (DDD Aggregate Root & Invariant Boundary)](#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary)
- [絞殺榕模式（Strangler Fig） (Strangler Fig Pattern)](#絞殺榕模式strangler-fig-strangler-fig-pattern)
- [旁路快取模式（Cache-Aside） (Cache-Aside (Lazy Loading))](#旁路快取模式cache-aside-cache-aside-lazy-loading)
- [直寫與回寫快取（Write-Through / Write-Behind） (Write-Through & Write-Behind Caching)](#直寫與回寫快取write-through-write-behind-write-through-write-behind-caching)
- [快取擊穿／雪崩防護（Cache Stampede Prevention） (Cache Stampede Prevention)](#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention)
- [模組化單體架構（Modular Monolith） (Modular Monolith)](#模組化單體架構modular-monolith-modular-monolith)
- [事件驅動扇出模式（Pub/Sub Fan-Out） (Event-Driven Fan-Out (Pub/Sub))](#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub)
- [競爭消費者模式（Competing Consumers） (Competing Consumers Pattern)](#競爭消費者模式competing-consumers-competing-consumers-pattern)
- [至少一次投遞與冪等消費者 (At-Least-Once Delivery & Idempotent Consumer)](#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer)
- [防腐層（Anti-Corruption Layer） (Anti-Corruption Layer (ACL))](#防腐層anti-corruption-layer-anti-corruption-layer-acl)
- [雙寫不一致反模式（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)](#雙寫不一致反模式dual-write-problem-dual-write-inconsistency-anti-pattern)
- [分散式單體反模式（Distributed Monolith） (Distributed Monolith Anti-Pattern)](#分散式單體反模式distributed-monolith-distributed-monolith-anti-pattern)
- [快取穿透與快取雪崩 (Cache Penetration & Cache Avalanche)](#快取穿透與快取雪崩-cache-penetration-cache-avalanche)
- [亂序事件投遞與過期狀態覆寫 (Out-of-Order Event Delivery & Stale Overwrite)](#亂序事件投遞與過期狀態覆寫-out-of-order-event-delivery-stale-overwrite)

---

## 交易型發件箱模式（Transactional Outbox） (Transactional Outbox Pattern)

在同一個本地資料庫交易中同時寫入業務狀態變更與 `outbox_events` 待發事件表，再由背景中繼程序非同步發布到訊息佇列，徹底消除資料庫與佇列雙寫不一致問題。

**Prompt 範例:**

```text
請為下單流程實作交易型發件箱模式（Transactional Outbox）：在同一個 SQL 交易中寫入訂單與 `outbox_events`，並建立使用 `FOR UPDATE SKIP LOCKED` 的背景中繼 worker 將事件發布至 Kafka。
```

**標籤:** `backend` `architecture` `event-driven` `reliability`

**相關術語:** [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [異動資料擷取（CDC）](./system-architecture.md#異動資料擷取cdc-change-data-capture-cdc) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked)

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

## Saga 分散式交易模式 (Saga Pattern (Orchestration & Choreography))

將跨服務業務流程拆解為一連串本地交易，並為每個步驟定義明確的補償動作（Compensating Action），在後續步驟失敗時依序回滾先前影響，避免使用分散式鎖。

**Prompt 範例:**

```text
請實作編排式結帳 Saga（`RESERVE_INVENTORY` -> `CAPTURE_PAYMENT` -> `CREATE_SHIPMENT`），持久化每個狀態轉換，並在任一步驟失敗時自動觸發具冪等性的補償動作（`RELEASE_INVENTORY`、`REFUND_PAYMENT`）。
```

**標籤:** `backend` `architecture` `distributed-systems`

**相關術語:** [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [冪等性](./api-design.md#冪等性-idempotency) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [持久化代理執行](../ai-engineering/agent-workflows.md#持久化代理執行-durable-agent-execution)

---

## 命令查詢職責分離（CQRS） (CQRS (Command Query Responsibility Segregation))

將負責驗證業務不變量的寫入模型（Command）與針對查詢最佳化的反正規化讀取模型（Query）分離，讓讀寫兩端能獨立擴展並採用最適合的資料結構。

**Prompt 範例:**

```text
請以 CQRS 重構訂單服務：`PlaceOrder` 與 `CancelOrder` 命令操作正規化寫入資料表，並將領域事件投影至反正規化的 `order_search_views` 讀取模型以加速儀表板查詢。
```

**標籤:** `backend` `architecture` `scalability`

**相關術語:** [事件溯源（Event Sourcing）](./system-architecture.md#事件溯源event-sourcing-event-sourcing) · [實體化檢視表](./database-modeling.md#實體化檢視表-materialized-view) · [唯讀副本路由與複製延遲處理](./database-modeling.md#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling)

---

## 事件溯源（Event Sourcing） (Event Sourcing)

將每一次狀態變更以不可變的領域事件依序寫入僅追加事件流，透過重播事件（搭配定期快照）重建當前狀態，並以流版本號進行樂觀併發控制。

**Prompt 範例:**

```text
請以事件溯源（Event Sourcing）實作 `Subscription` 聚合：建立含 `(stream_id, version)` 唯一約束的 `event_store` 資料表確保樂觀併發控制，並支援每 100 筆事件產生一次快照。
```

**標籤:** `backend` `architecture` `event-driven`

**相關術語:** [命令查詢職責分離（CQRS）](./system-architecture.md#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation) · [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [指令模式輸入與重播](../game-dev/mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays)

---

## 死信佇列（DLQ） (Dead-Letter Queue (DLQ))

用於承接反覆處理失敗或超過重試上限訊息的專屬佇列，附帶錯誤中繼資料，避免毒藥訊息阻塞正常消費流量，同時方便事後檢視與重新投遞。

**Prompt 範例:**

```text
請設定 `order-events` 消費者在失敗 5 次後將訊息路由至 `order-events.dlq`，附上 `x-error-reason`、`x-original-topic` 與 `x-attempt-count` 標頭，並提供檢視後重播 DLQ 訊息的 CLI 指令。
```

**標籤:** `backend` `architecture` `messaging` `resilience`

**相關術語:** [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [Saga 分散式交易模式](./system-architecture.md#saga-分散式交易模式-saga-pattern-orchestration-choreography)

---

## 異動資料擷取（CDC） (Change Data Capture (CDC))

透過 Debezium 等工具直接監聽資料庫預寫日誌（WAL / binlog）以串流已提交的列級新增、修改與刪除，將異動即時同步至搜尋索引、快取或分析管線，無需輪詢查詢。

**Prompt 範例:**

```text
請設計基於 Debezium 與 PostgreSQL 邏輯複製（`pgoutput`）的 CDC 管線，監聽 `outbox_events` 資料表並透過 Outbox Event Router SMT 轉換後將事件發布至 Kafka。
```

**標籤:** `backend` `architecture` `database` `event-driven`

**相關術語:** [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [命令查詢職責分離（CQRS）](./system-architecture.md#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub)

---

## 六角形架構（埠與轉接器） (Hexagonal Architecture (Ports & Adapters))

將核心商業邏輯與框架、資料庫及外部 API 徹底隔離：在領域層定義與技術無關的埠（Port）介面，於系統邊界實作可抽換的轉接器（Adapter）。

**Prompt 範例:**

```text
請以六角形架構（Ports & Adapters）組織帳務模組：在 `domain/` 保留純商業邏輯與 `PaymentGatewayPort`、`InvoiceRepositoryPort` 介面，並將 HTTP 控制器、Postgres 儲存庫與 Stripe 客戶端置於 `adapters/`。
```

**標籤:** `backend` `architecture` `maintainability`

**相關術語:** [模組化單體架構（Modular Monolith）](./system-architecture.md#模組化單體架構modular-monolith-modular-monolith) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [防腐層（Anti-Corruption Layer）](./system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl) · [測試接縫](../testing/test-doubles-and-isolation.md#測試接縫-test-seam)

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

## 絞殺榕模式（Strangler Fig） (Strangler Fig Pattern)

在舊有單體系統前架設路由門面，逐一切片將功能或端點遷移至新服務（常搭配影子流量比對驗證），逐步取代舊系統直至安全下線，避免高風險的一次性重寫。

**Prompt 範例:**

```text
請在舊版單體系統前建立絞殺榕模式（Strangler Fig）反向代理路由：透過百分比功能旗標將 `/v2/pricing/*` 流量漸進導向新服務，並對讀取請求啟用影子流量比對回應差異。
```

**標籤:** `backend` `architecture` `migration`

**相關術語:** [防腐層（Anti-Corruption Layer）](./system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl) · [模組化單體架構（Modular Monolith）](./system-architecture.md#模組化單體架構modular-monolith-modular-monolith) · [擴展與收縮遷移](./database-modeling.md#擴展與收縮遷移-expand-and-contract-migration) · [流量鏡像（影子流量）](../devops/deployment-and-release.md#流量鏡像影子流量-traffic-shadowing) · [金絲雀發佈](../devops/deployment-and-release.md#金絲雀發佈-canary-release)

---

## 旁路快取模式（Cache-Aside） (Cache-Aside (Lazy Loading))

由應用程式先查快取，未命中時回源讀取資料庫並以有限 TTL 回填快取；資料寫入資料庫後則主動刪除對應快取鍵，確保快取故障時仍可降級運作。

**Prompt 範例:**

```text
請為 `getProductById(id)` 實作旁路快取（Cache-Aside）：使用 Redis 並設定 5 分鐘 TTL 加 10% 隨機抖動、於 `updateProduct` 時主動失效快取鍵，並在 Redis 斷線時優雅降級回查 Postgres。
```

**標籤:** `backend` `architecture` `caching` `performance`

**相關術語:** [直寫與回寫快取（Write-Through / Write-Behind）](./system-architecture.md#直寫與回寫快取write-through-write-behind-write-through-write-behind-caching) · [快取擊穿／雪崩防護（Cache Stampede Prevention）](./system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [過期即背景重新驗證（Stale-While-Revalidate）](../frontend/state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [語意快取](../ai-engineering/llm-integration.md#語意快取-semantic-caching) · [Web 快取投毒與快取欺騙](../security/failure-modes-and-anti-patterns.md#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception)

---

## 直寫與回寫快取（Write-Through / Write-Behind） (Write-Through & Write-Behind Caching)

兩種寫入側快取策略：直寫（Write-Through）同步更新快取與資料庫以確保立即一致；回寫（Write-Behind）先將高頻寫入緩衝於快取再非同步批次落盤，大幅提升寫入吞吐量。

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

**相關術語:** [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [速率限制](./api-design.md#速率限制-rate-limiting) · [自動擴縮容驚群與冷啟動震盪](../devops/failure-modes-and-anti-patterns.md#自動擴縮容驚群與冷啟動震盪-autoscaler-thundering-herd-cold-start-oscillation)

---

## 模組化單體架構（Modular Monolith） (Modular Monolith)

在單一可部署後端中劃分嚴格隔離的業務模組，僅透過明確的公開介面通訊、隱藏內部資料表與實作，並以靜態檢查強制限制跨模組匯入，兼顧低耦合與低維運複雜度。

**Prompt 範例:**

```text
請將 `src/modules/{billing,inventory,orders}` 組織為模組化單體（Modular Monolith）：規定跨模組僅能匯入各自的 `index.ts` 公開介面，並加上 dependency-cruiser / ESLint 規則禁止直接引用內部檔案。
```

**標籤:** `backend` `architecture` `maintainability`

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern) · [社交型單元測試](../testing/test-architecture.md#社交型單元測試-sociable-unit-test)

---

## 事件驅動扇出模式（Pub/Sub Fan-Out） (Event-Driven Fan-Out (Pub/Sub))

將領域事件發布至單一主題（Topic），讓多個彼此獨立的訂閱者（寄信、分析、搜尋索引、Webhook）各自接收副本並平行處理，徹底解除生產者與下游服務的耦合。

**Prompt 範例:**

```text
請用事件驅動扇出（Pub/Sub Fan-Out）解耦 `OrderPaid` 後續流程：結帳服務僅發布一次版本化事件 `order.paid.v1`，並分別綁定獨立佇列給收據寄送、點數累積與倉儲出貨消費者。
```

**標籤:** `backend` `architecture` `event-driven` `messaging`

**相關術語:** [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [Webhook](./api-design.md#webhook) · [無界代理扇出與成本暴衝](../ai-engineering/failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion)

---

## 競爭消費者模式（Competing Consumers） (Competing Consumers Pattern)

讓多個無狀態工作者同時從同一條佇列或消費者群組拉取任務，使處理吞吐量能水平擴展，同時確保每則訊息同一時間僅由單一工作者處理。

**Prompt 範例:**

```text
請將 PDF 產製 worker 重構為競爭消費者模式（Competing Consumers），支援可設定的 prefetch 數量、長任務的可見性逾時自動延長，並依 `account_id` 維持同帳號訊息順序。
```

**標籤:** `backend` `architecture` `messaging` `scalability`

**相關術語:** [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [水平 Pod 自動擴縮器（HPA）](../devops/containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [批次推論 API](../ai-engineering/llm-integration.md#批次推論-api-batch-inference-api)

---

## 至少一次投遞與冪等消費者 (At-Least-Once Delivery & Idempotent Consumer)

假設訊息代理在網路抖動或節點當機後必然會重複投遞訊息：僅在狀態安全落盤後才確認（ACK）訊息，並確保所有消費者邏輯重複執行也不會產生錯誤副作用。

**Prompt 範例:**

```text
請審查我們的 SQS/Kafka 消費者以確保符合至少一次投遞（At-Least-Once）安全：僅在資料庫 commit 後才 ACK 訊息、實作冪等狀態轉換，並新增重複投遞同一訊息兩次的測試。
```

**標籤:** `backend` `architecture` `messaging` `reliability`

**相關術語:** [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [冪等性](./api-design.md#冪等性-idempotency) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing)

---

## 防腐層（Anti-Corruption Layer） (Anti-Corruption Layer (ACL))

介於外部系統（或遺留系統）與自身核心領域之間的專屬轉換邊界，將雜亂的外部 API 欄位、狀態碼與資料結構轉譯為乾淨的內部領域模型，防止外部設計缺陷污染整個程式碼庫。

**Prompt 範例:**

```text
請在 `integrations/erp/acl.ts` 建立防腐層（Anti-Corruption Layer），驗證並將舊版 ERP 的 XML 狀態碼與扁平資料轉換為我們強型別的 `FulfillmentStatus` 領域模型。
```

**標籤:** `backend` `architecture` `domain-modeling`

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary)

---

## 雙寫不一致反模式（Dual-Write Problem） (Dual-Write Inconsistency Anti-Pattern)

在應用程式碼中以非原子方式依序寫入兩個獨立的狀態系統（例如 PostgreSQL 與 Kafka，或資料庫與 Elasticsearch），一旦兩次寫入之間發生當機或網路中斷，兩邊資料便會永久不一致。

**Prompt 範例:**

```text
請審查 `CheckoutService` 是否存在雙寫不一致反模式（Dual-Write Problem）：移除 `db.commit()` 之後直接呼叫 `kafka.publish()` 的邏輯，改以交易型發件箱表或 Debezium CDC 串流取代。
```

**標籤:** `backend` `architecture` `distributed-systems` `anti-pattern`

**相關術語:** [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [異動資料擷取（CDC）](./system-architecture.md#異動資料擷取cdc-change-data-capture-cdc) · [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [Saga 分散式交易模式](./system-architecture.md#saga-分散式交易模式-saga-pattern-orchestration-choreography)

---

## 分散式單體反模式（Distributed Monolith） (Distributed Monolith Anti-Pattern)

將系統拆分為跨網路部署的微服務，卻仍透過同步 RPC 長呼叫鏈、共用資料庫資料表或同步綁定發布緊密耦合，既承受了分散式系統的所有延遲與故障成本，又完全喪失獨立部署的優勢。

**Prompt 範例:**

```text
請重構 `orders`、`pricing` 與 `inventory` 服務以消除分散式單體（Distributed Monolith）耦合：禁止跨服務直接 JOIN 共用資料表、以領域事件取代同步 RPC 鏈，或將高度耦合的模組整併為模組化單體。
```

**標籤:** `backend` `architecture` `microservices` `anti-pattern`

**相關術語:** [模組化單體架構（Modular Monolith）](./system-architecture.md#模組化單體架構modular-monolith-modular-monolith) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [防腐層（Anti-Corruption Layer）](./system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern)

---

## 快取穿透與快取雪崩 (Cache Penetration & Cache Avalanche)

單一熱鍵擊穿之外的兩種快取故障模式：快取穿透是指大量查詢不存在的鍵值每次都繞過快取直擊資料庫（以空值快取或布隆過濾器防範）；快取雪崩則是指大量鍵值因相同 TTL 在同一瞬間集體過期而壓垮資料庫（以隨機 TTL 抖動防範）。

**Prompt 範例:**

```text
請強化商品 Redis 快取以防範快取穿透與快取雪崩：對查無資料的 SKU 寫入短效空值標記（`NOT_FOUND`、TTL 60 秒），並為所有快取鍵的 TTL 加入 ±15% 隨機抖動。
```

**標籤:** `backend` `caching` `resilience` `failure-mode`

**相關術語:** [快取擊穿／雪崩防護（Cache Stampede Prevention）](./system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [旁路快取模式（Cache-Aside）](./system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [指數退避與隨機抖動](./concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [速率限制](./api-design.md#速率限制-rate-limiting) · [自動擴縮容驚群與冷啟動震盪](../devops/failure-modes-and-anti-patterns.md#自動擴縮容驚群與冷啟動震盪-autoscaler-thundering-herd-cold-start-oscillation) · [語意快取誤命中（Semantic Cache False Hit）](../ai-engineering/failure-modes-and-anti-patterns.md#語意快取誤命中semantic-cache-false-hit-semantic-cache-false-hit)

---

## 亂序事件投遞與過期狀態覆寫 (Out-of-Order Event Delivery & Stale Overwrite)

在分散式佇列或並行消費者環境中，因重試或網路抖動導致較舊的狀態變更事件晚於較新事件送達；若消費者未檢查單調遞增的版本號（如 `WHERE version < :event_version`），就會將最新狀態誤覆寫為過期舊值。

**Prompt 範例:**

```text
請保護訂單投影消費者免受亂序事件投遞與過期覆寫影響：在每筆事件中帶入單調遞增的 `aggregate_version`，並讓 SQL 更新加上 `WHERE last_applied_version < $event_version` 條件。
```

**標籤:** `backend` `event-driven` `distributed-systems` `edge-case`

**相關術語:** [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [模擬不同步（非確定性漂移）](../game-dev/failure-modes.md#模擬不同步非確定性漂移-simulation-desync-non-determinism-drift)
