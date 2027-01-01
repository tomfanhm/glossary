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
- [大使模式（Ambassador Pattern） (Ambassador Pattern)](#大使模式ambassador-pattern-ambassador-pattern)
- [領取單模式（Claim-Check Pattern） (Claim-Check Pattern)](#領取單模式claim-check-pattern-claim-check-pattern)
- [補償交易模式（Compensating Transaction） (Compensating Transaction Pattern)](#補償交易模式compensating-transaction-compensating-transaction-pattern)
- [運算資源整合模式（Compute Resource Consolidation） (Compute Resource Consolidation Pattern)](#運算資源整合模式compute-resource-consolidation-compute-resource-consolidation-pattern)
- [部署印記模式（Deployment Stamps／單元架構） (Deployment Stamps Pattern)](#部署印記模式deployment-stamps單元架構-deployment-stamps-pattern)
- [外部組態存放區模式（External Configuration Store） (External Configuration Store Pattern)](#外部組態存放區模式external-configuration-store-external-configuration-store-pattern)
- [晶洞模式（Geode Pattern／全球雙活架構） (Geode Pattern)](#晶洞模式geode-pattern全球雙活架構-geode-pattern)
- [訊息橋接器模式（Messaging Bridge） (Messaging Bridge Pattern)](#訊息橋接器模式messaging-bridge-messaging-bridge-pattern)
- [管線與過濾器模式（Pipes and Filters） (Pipes and Filters Pattern)](#管線與過濾器模式pipes-and-filters-pipes-and-filters-pattern)
- [隔離檢疫模式（Quarantine Pattern） (Quarantine Pattern)](#隔離檢疫模式quarantine-pattern-quarantine-pattern)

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

**相關術語:** [事件溯源（Event Sourcing）](./system-architecture.md#事件溯源event-sourcing-event-sourcing) · [實體化檢視表](./database-modeling.md#實體化檢視表-materialized-view) · [唯讀副本路由與複製延遲處理](./database-modeling.md#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling) · [雙緩衝模擬狀態](../game-dev/engine-architecture.md#雙緩衝模擬狀態-double-buffered-simulation-state)

---

## 事件溯源（Event Sourcing） (Event Sourcing)

將每一次狀態變更以不可變的領域事件依序寫入僅追加事件流，透過重播事件（搭配定期快照）重建當前狀態，並以流版本號進行樂觀併發控制。

**Prompt 範例:**

```text
請以事件溯源（Event Sourcing）實作 `Subscription` 聚合：建立含 `(stream_id, version)` 唯一約束的 `event_store` 資料表確保樂觀併發控制，並支援每 100 筆事件產生一次快照。
```

**標籤:** `backend` `architecture` `event-driven`

**相關術語:** [命令查詢職責分離（CQRS）](./system-architecture.md#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation) · [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [指令模式輸入與重播](../game-dev/mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [混合狀態同步（輸入預測＋權威狀態校正）](../game-dev/networking.md#混合狀態同步輸入預測權威狀態校正-hybrid-state-synchronization-input-authoritative-correction)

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

**相關術語:** [直寫與回寫快取（Write-Through / Write-Behind）](./system-architecture.md#直寫與回寫快取write-through-write-behind-write-through-write-behind-caching) · [快取擊穿／雪崩防護（Cache Stampede Prevention）](./system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [請求合併（Singleflight）](./api-design.md#請求合併singleflight-request-coalescing-singleflight) · [過期即背景重新驗證（Stale-While-Revalidate）](../frontend/state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [語意快取](../ai-engineering/llm-integration.md#語意快取-semantic-caching) · [Web 快取投毒與快取欺騙](../security/failure-modes-and-anti-patterns.md#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception) · [無狀態無共享行程架構](../devops/containers-and-orchestration.md#無狀態無共享行程架構-stateless-share-nothing-process-architecture) · [黏性工作階段與本機磁碟狀態耦合（反模式）](../devops/failure-modes-and-anti-patterns.md#黏性工作階段與本機磁碟狀態耦合反模式-sticky-session-local-disk-state-coupling-anti-pattern) · [即時上下文檢索（Just-in-Time Context Retrieval）](../ai-engineering/rag-and-retrieval.md#即時上下文檢索just-in-time-context-retrieval-just-in-time-context-retrieval) · [增量靜態生成（ISR）](../frontend/rendering-and-architecture.md#增量靜態生成isr-incremental-static-regeneration-isr)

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

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern) · [社交型單元測試](../testing/test-architecture.md#社交型單元測試-sociable-unit-test) · [元件測試（服務層級）](../testing/test-architecture.md#元件測試服務層級-component-test)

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

**相關術語:** [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [冪等性](./api-design.md#冪等性-idempotency) · [死信佇列（DLQ）](./system-architecture.md#死信佇列dlq-dead-letter-queue-dlq) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing) · [確認位元欄（Ack Bitfield）與序號回繞](../game-dev/networking.md#確認位元欄ack-bitfield與序號回繞-ack-bitfield-sequence-wraparound)

---

## 防腐層（Anti-Corruption Layer） (Anti-Corruption Layer (ACL))

介於外部系統（或遺留系統）與自身核心領域之間的專屬轉換邊界，將雜亂的外部 API 欄位、狀態碼與資料結構轉譯為乾淨的內部領域模型，防止外部設計缺陷污染整個程式碼庫。

**Prompt 範例:**

```text
請在 `integrations/erp/acl.ts` 建立防腐層（Anti-Corruption Layer），驗證並將舊版 ERP 的 XML 狀態碼與扁平資料轉換為我們強型別的 `FulfillmentStatus` 領域模型。
```

**標籤:** `backend` `architecture` `domain-modeling`

**相關術語:** [六角形架構（埠與轉接器）](./system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern) · [DDD 聚合根與不變量邊界](./system-architecture.md#ddd-聚合根與不變量邊界-ddd-aggregate-root-invariant-boundary) · [自我初始化假物件](../testing/test-doubles-and-isolation.md#自我初始化假物件-self-initializing-fake)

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

**相關術語:** [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [交易型收件箱模式（Transactional Inbox）](./system-architecture.md#交易型收件箱模式transactional-inbox-transactional-inbox-pattern) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [模擬不同步（非確定性漂移）](../game-dev/failure-modes.md#模擬不同步非確定性漂移-simulation-desync-non-determinism-drift) · [固定大小封包序號緩衝區](../game-dev/networking.md#固定大小封包序號緩衝區-fixed-size-packet-sequence-buffer)

---

## 大使模式（Ambassador Pattern） (Ambassador Pattern)

將重試、斷路器、mTLS、服務探索與遙測等對外網路職責卸載至與應用同機部署的獨立代理進程，讓舊系統或多語言服務無需各別實作 SDK 即可獲得一致的網路韌性。

**Prompt 範例:**

```text
請在舊版 PHP 計費 worker 旁部署 Envoy 大使代理（Ambassador），讓所有連往金流 API 的外部呼叫自動具備 mTLS、針對 503 的指數退避重試與 OpenTelemetry 追蹤，無需修改 PHP 程式碼。
```

**標籤:** `backend` `architecture` `resilience` `distributed-systems`

**相關術語:** [邊車模式](../devops/containers-and-orchestration.md#邊車模式-sidecar-pattern) · [斷路器](./api-design.md#斷路器-circuit-breaker) · [指數退避與隨機抖動](./concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [閘道卸載模式（Gateway Offloading）](./api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [防腐層（Anti-Corruption Layer）](./system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl) · [服務網格（控制平面與資料平面）](../devops/containers-and-orchestration.md#服務網格控制平面與資料平面-service-mesh-control-plane-data-plane)

---

## 領取單模式（Claim-Check Pattern） (Claim-Check Pattern)

將過大的訊息負載先寫入外部物件儲存，僅透過訊息佇列傳遞輕量參照權杖（領取單），避免觸發訊息代理的大小上限並防止消費者記憶體暴漲。

**Prompt 範例:**

```text
請在 PDF 發票處理管線套用領取單模式（Claim-Check）：先將原始 PDF 上傳至 S3，只在 Kafka 發布 `{ invoiceId, s3Uri, sha256 }`，讓下游 worker 按需讀取並透過生命週期規則清理過期檔案。
```

**標籤:** `backend` `architecture` `event-driven` `performance`

**相關術語:** [代客泊車金鑰模式（Valet Key）](./api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub) · [競爭消費者模式（Competing Consumers）](./system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [佇列負載平滑模式（Queue-Based Load Leveling）](./concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern) · [無界回應集合與負載放大](./api-design.md#無界回應集合與負載放大-unbounded-collection-payload-amplification) · [安全檔案上傳驗證與沙箱隔離](../security/web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [搭配 KMS 的信封加密（Envelope Encryption）](../security/cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [產物參照傳遞（Artifact Pass-by-Reference）](../ai-engineering/agent-workflows.md#產物參照傳遞artifact-pass-by-reference-artifact-pass-by-reference)

---

## 補償交易模式（Compensating Transaction） (Compensating Transaction Pattern)

在最終一致性的分散式流程中，不依賴 ACID 回滾，而是透過明確且具冪等性的反向業務操作來撤銷先前已提交的步驟，同時完整保留原始操作與沖銷紀錄的稽核軌跡。

**Prompt 範例:**

```text
請為機加酒預訂流程實作具冪等性的補償交易：若機票開立成功但飯店確認失敗，先寫入 `REFUND_REVERSAL` 帳本沖銷紀錄，再以原 `booking_id` 呼叫航空退票 API。
```

**標籤:** `backend` `architecture` `distributed-systems` `reliability`

**相關術語:** [Saga 分散式交易模式](./system-architecture.md#saga-分散式交易模式-saga-pattern-orchestration-choreography) · [排程器－代理－監督者模式（Scheduler Agent Supervisor）](./concurrency-resilience.md#排程器代理監督者模式scheduler-agent-supervisor-scheduler-agent-supervisor-pattern) · [冪等性](./api-design.md#冪等性-idempotency) · [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling)

---

## 運算資源整合模式（Compute Resource Consolidation） (Compute Resource Consolidation Pattern)

將多個低使用率或互補的背景任務合併部署於同一個運算單元或進程中，以減少閒置基礎設施成本、冷啟動與網路序列化開銷，同時透過內部 worker 池維持故障隔離。

**Prompt 範例:**

```text
請對五個低流量的排程微服務套用運算資源整合模式：將它們整併為單一 worker 部署，內部以獨立的有上限併發池與個別作業 Prometheus 指標維持隔離，藉此大幅降低閒置 Pod 成本。
```

**標籤:** `backend` `architecture` `performance`

**相關術語:** [模組化單體架構（Modular Monolith）](./system-architecture.md#模組化單體架構modular-monolith-modular-monolith) · [分散式單體反模式（Distributed Monolith）](./system-architecture.md#分散式單體反模式distributed-monolith-distributed-monolith-anti-pattern) · [艙壁隔離模式（Bulkhead）](./concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [有界工作者池（信號量併發上限）](./concurrency-resilience.md#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency) · [資源請求與上限](../devops/containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [水平 Pod 自動擴縮器（HPA）](../devops/containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa)

---

## 部署印記模式（Deployment Stamps／單元架構） (Deployment Stamps Pattern)

複製多組彼此獨立、自給自足的完整應用堆疊（Stamp 或 Cell），每組僅服務固定上限的租戶或特定區域，藉此突破單一叢集擴展瓶頸、滿足資料落地合規並將故障爆炸半徑限制在單一單元內。

**Prompt 範例:**

```text
請為 B2B SaaS 設計部署印記（Deployment Stamps／單元式）架構：每個印記包含獨立的 API 叢集、佇列與 Postgres 實例並限制承載 500 個租戶，前端由全域租戶對印記路由表導流。
```

**標籤:** `backend` `architecture` `scalability` `distributed-systems`

**相關術語:** [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [水平分片模式（Horizontal Sharding）](./database-modeling.md#水平分片模式horizontal-sharding-horizontal-sharding-pattern) · [晶洞模式（Geode Pattern／全球雙活架構）](./system-architecture.md#晶洞模式geode-pattern全球雙活架構-geode-pattern) · [艙壁隔離模式（Bulkhead）](./concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [閘道路由模式（Gateway Routing）](./api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [基礎設施即程式碼（IaC）](../devops/deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac) · [不可變基礎設施](../devops/deployment-and-release.md#不可變基礎設施-immutable-infrastructure)

---

## 外部組態存放區模式（External Configuration Store） (External Configuration Store Pattern)

將非機密的執行期組態從應用部署套件抽離至集中式且具版本控制的組態存放區，搭配本地快取與動態重載機制，讓跨節點設定調整無需重新建置或重新部署。

**Prompt 範例:**

```text
請將寫死的逾時與限流門檻遷移至外部組態存放區：啟動時載入具版本號的 JSON 組態，每 30 秒輪詢或接收推送更新並做結構驗證；若組態服務不可達則回退至最近一次有效的本地快取。
```

**標籤:** `backend` `architecture` `reliability`

**相關術語:** [功能開關](../devops/deployment-and-release.md#功能開關-feature-flags) · [執行期機密注入（Runtime Secrets Injection）](../security/cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection) · [雪花伺服器與組態漂移（反模式）](../devops/failure-modes-and-anti-patterns.md#雪花伺服器與組態漂移反模式-snowflake-server-configuration-drift-anti-pattern) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment) · [環境變數注入設定（Twelve-Factor Config）](../devops/deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [基礎設施漂移偵測](../devops/deployment-and-release.md#基礎設施漂移偵測-infrastructure-drift-detection) · [後端支援服務附掛資源化](../devops/deployment-and-release.md#後端支援服務附掛資源化-backing-services-as-attached-resources)

---

## 晶洞模式（Geode Pattern／全球雙活架構） (Geode Pattern)

將無狀態後端服務部署於遍布全球的多個雙活地理節點（Geode），底層搭配全球複寫資料庫，使每位使用者的請求皆由最近區域就近服務，達成低延遲且單一區域故障零切換停機。

**Prompt 範例:**

```text
請設計橫跨 `us-east`、`eu-west` 與 `ap-northeast` 的晶洞（Geode）全球多活架構：透過 Anycast/GeoDNS 將請求導向最近的無狀態 API 節點，底層使用多區域複寫資料庫並定義明確的寫入衝突解決規則。
```

**標籤:** `backend` `architecture` `distributed-systems` `scalability`

**相關術語:** [部署印記模式（Deployment Stamps／單元架構）](./system-architecture.md#部署印記模式deployment-stamps單元架構-deployment-stamps-pattern) · [水平分片模式（Horizontal Sharding）](./database-modeling.md#水平分片模式horizontal-sharding-horizontal-sharding-pattern) · [唯讀副本路由與複製延遲處理](./database-modeling.md#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling) · [閘道路由模式（Gateway Routing）](./api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [動態服務探索與端點解析](../devops/containers-and-orchestration.md#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment)

---

## 訊息橋接器模式（Messaging Bridge） (Messaging Bridge Pattern)

透過專屬橋接元件連接採用不同訊息代理（如舊版 JMS 與雲端 Kafka 或 SQS）的異質系統，負責轉換訊息封包、結構與確認語意，同時確保冪等性與防迴圈機制。

**Prompt 範例:**

```text
請在舊版 RabbitMQ 訂單交換器與 Kafka `orders.v2` 之間建立訊息橋接器：轉換標頭與 Avro 結構、僅在 Kafka 寫入確認後才提交 RabbitMQ ack，並加上 `x-bridge-origin` 標頭防止訊息回聲迴圈。
```

**標籤:** `backend` `architecture` `event-driven` `distributed-systems`

**相關術語:** [防腐層（Anti-Corruption Layer）](./system-architecture.md#防腐層anti-corruption-layer-anti-corruption-layer-acl) · [絞殺榕模式（Strangler Fig）](./system-architecture.md#絞殺榕模式strangler-fig-strangler-fig-pattern) · [交易型發件箱模式（Transactional Outbox）](./system-architecture.md#交易型發件箱模式transactional-outbox-transactional-outbox-pattern) · [至少一次投遞與冪等消費者](./system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer) · [事件驅動扇出模式（Pub/Sub Fan-Out）](./system-architecture.md#事件驅動扇出模式pubsub-fan-out-event-driven-fan-out-pubsub)

---

## 管線與過濾器模式（Pipes and Filters） (Pipes and Filters Pattern)

將複雜的多階段資料處理流程拆解為獨立且無狀態的過濾器階段，彼此以非同步管線（佇列或串流）銜接，使每個階段都能獨立擴縮、重排、重試或替換。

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

**相關術語:** [安全檔案上傳驗證與沙箱隔離](../security/web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](../security/hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [代客泊車金鑰模式（Valet Key）](./api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern) · [縱深防禦（Defense in Depth）](../security/hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth) · [管線與過濾器模式（Pipes and Filters）](./system-architecture.md#管線與過濾器模式pipes-and-filters-pipes-and-filters-pattern) · [伺服器端文件與媒體算繪沙盒化](../security/hardening-and-supply-chain.md#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing) · [Zip Slip 路徑穿越與解壓縮炸彈](../security/failure-modes-and-anti-patterns.md#zip-slip-路徑穿越與解壓縮炸彈-zip-slip-decompression-bombs) · [資料與模型下毒（OWASP LLM04）](../ai-engineering/failure-modes-and-anti-patterns.md#資料與模型下毒owasp-llm04-data-model-poisoning-owasp-llm04)
