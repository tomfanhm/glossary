---
title: "資料庫建模與交易控制"
domain: backend
topic: database-modeling
lang: zh-Hant
tags:
  - backend
  - database-modeling
---

[← 返回詞彙表索引](../README.md) · [English](../../en/backend/database-modeling.md) | **繁體中文** | [日本語](../../ja/backend/database-modeling.md)

# 資料庫建模與交易控制

> **後端工程** — 適用於正式環境後端的高槓桿關聯式與混合式資料建模、索引設計、交易併發控制與零停機遷移模式。

## 本頁術語

- [複合索引（最左前綴原則） (Composite Index (Leftmost Prefix))](#複合索引最左前綴原則-composite-index-leftmost-prefix)
- [覆蓋索引（僅掃描索引） (Covering Index (Index-Only Scan))](#覆蓋索引僅掃描索引-covering-index-index-only-scan)
- [部分索引 (Partial Index)](#部分索引-partial-index)
- [N+1 查詢問題 (N+1 Query Problem)](#n1-查詢問題-n1-query-problem)
- [樂觀鎖 (Optimistic Locking)](#樂觀鎖-optimistic-locking)
- [悲觀鎖（FOR UPDATE / SKIP LOCKED） (Pessimistic Locking (FOR UPDATE / SKIP LOCKED))](#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked)
- [交易隔離層級 (Transaction Isolation Levels)](#交易隔離層級-transaction-isolation-levels)
- [擴展與收縮遷移 (Expand-and-Contract Migration)](#擴展與收縮遷移-expand-and-contract-migration)
- [軟刪除 (Soft Delete)](#軟刪除-soft-delete)
- [僅追加稽核日誌表 (Append-Only Audit Log)](#僅追加稽核日誌表-append-only-audit-log)
- [資料表分區 (Table Partitioning)](#資料表分區-table-partitioning)
- [實體化檢視表 (Materialized View)](#實體化檢視表-materialized-view)
- [連線池管理 (Connection Pooling)](#連線池管理-connection-pooling)
- [原子性寫入更新（Upsert） (Atomic Upsert (ON CONFLICT / MERGE))](#原子性寫入更新upsert-atomic-upsert-on-conflict-merge)
- [唯讀副本路由與複製延遲處理 (Read Replica Routing & Lag Handling)](#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling)
- [關聯與 JSONB 混合結構 (Hybrid Relational-JSONB Schema)](#關聯與-jsonb-混合結構-hybrid-relational-jsonb-schema)
- [複式記帳總帳建模 (Double-Entry Ledger Modeling)](#複式記帳總帳建模-double-entry-ledger-modeling)

---

## 複合索引（最左前綴原則） (Composite Index (Leftmost Prefix))

由多個欄位組成的 B-tree 索引，欄位順序決定查詢能否命中索引；遵循最左前綴原則，應將等值條件欄位放前面、範圍或排序欄位放後面。

**Prompt 範例:**

```text
請遵循最左前綴原則（先等值條件、後範圍與排序）在 `orders(tenant_id, status, created_at DESC)` 建立複合索引（Composite Index），讓儀表板篩選與游標分頁避免額外排序。
```

**標籤:** `backend` `database` `indexing` `performance`

**相關術語:** [覆蓋索引（僅掃描索引）](./database-modeling.md#覆蓋索引僅掃描索引-covering-index-index-only-scan) · [部分索引](./database-modeling.md#部分索引-partial-index) · [游標分頁](./api-design.md#游標分頁-cursor-pagination) · [資料列層級安全性（RLS）](../security/authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [加密欄位盲索引（Blind Indexing）](../security/cryptography-and-secrets.md#加密欄位盲索引blind-indexing-blind-indexing-for-encrypted-fields) · [中繼資料預過濾](../ai-engineering/rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering)

---

## 覆蓋索引（僅掃描索引） (Covering Index (Index-Only Scan))

將查詢所需的所有欄位都包含在索引中（常搭配 `INCLUDE` 子句），讓資料庫直接從索引頁回傳結果而無需回表讀取資料列。

**Prompt 範例:**

```text
請建立覆蓋索引（Covering Index）`CREATE INDEX idx_invoices_lookup ON invoices (account_id, issued_at DESC) INCLUDE (total_cents, status)`，並用 `EXPLAIN ANALYZE` 確認觸發 Index Only Scan。
```

**標籤:** `backend` `database` `indexing` `performance`

**相關術語:** [複合索引（最左前綴原則）](./database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [部分索引](./database-modeling.md#部分索引-partial-index) · [稀疏欄位集](./api-design.md#稀疏欄位集-sparse-fieldsets)

---

## 部分索引 (Partial Index)

僅針對符合特定 `WHERE` 條件的資料列（例如未刪除或待處理的紀錄）建立索引，可大幅縮減索引體積並降低寫入維護成本。

**Prompt 範例:**

```text
請建立部分唯一索引（Partial Index）`CREATE UNIQUE INDEX uniq_active_user_email ON users (email) WHERE deleted_at IS NULL`，讓軟刪除帳號不影響重新註冊並維持索引精簡。
```

**標籤:** `backend` `database` `indexing` `performance`

**相關術語:** [複合索引（最左前綴原則）](./database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [覆蓋索引（僅掃描索引）](./database-modeling.md#覆蓋索引僅掃描索引-covering-index-index-only-scan) · [軟刪除](./database-modeling.md#軟刪除-soft-delete) · [中繼資料預過濾](../ai-engineering/rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering)

---

## N+1 查詢問題 (N+1 Query Problem)

先查出 N 筆主資料後，在迴圈中對每筆資料再各發一次關聯子查詢的效能反模式；應改用單次 JOIN 或批次 `WHERE id IN (...)` 預載。

**Prompt 範例:**

```text
請檢查 `getOrderSummaries()` 是否存在 N+1 查詢問題，改以預先載入（Eager Loading）在最多 2 次批次 SQL 內載入 `lineItems` 與 `customer`，並在整合測試加入查詢次數斷言。
```

**標籤:** `backend` `database` `orm` `performance`

**相關術語:** [DataLoader 批次載入](./api-design.md#dataloader-批次載入-dataloader-batching) · [複合索引（最左前綴原則）](./database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [覆蓋索引（僅掃描索引）](./database-modeling.md#覆蓋索引僅掃描索引-covering-index-index-only-scan)

---

## 樂觀鎖 (Optimistic Locking)

讀取時不鎖定資料列，而是在寫入時透過版本號條件 `UPDATE ... WHERE id = $1 AND version = $2` 檢查是否遭他人修改，若影響列數為 0 則重試或回報衝突。

**Prompt 範例:**

```text
請在 `inventory_items` 新增整數 `version` 欄位並實作樂觀鎖（Optimistic Locking）：更新庫存時加上 `WHERE id = $1 AND version = $2` 並遞增版本，若更新列數為 0 則回傳 HTTP 409 Conflict。
```

**標籤:** `backend` `database` `concurrency`

**相關術語:** [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [ETag 與條件式請求](./api-design.md#etag-與條件式請求-etag-conditional-requests) · [交易隔離層級](./database-modeling.md#交易隔離層級-transaction-isolation-levels) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [確定性併發測試](../testing/reliability-and-test-quality.md#確定性併發測試-deterministic-concurrency-testing)

---

## 悲觀鎖（FOR UPDATE / SKIP LOCKED） (Pessimistic Locking (FOR UPDATE / SKIP LOCKED))

讀取時即透過 `SELECT ... FOR UPDATE` 取得列級獨佔鎖來序列化衝突寫入，或搭配 `SKIP LOCKED` 讓多個併發工作者安全領取互不重疊的待處理列。

**Prompt 範例:**

```text
請在交易內使用 `SELECT id, payload FROM jobs WHERE status = 'pending' ORDER BY run_at LIMIT 10 FOR UPDATE SKIP LOCKED` 實作任務領取查詢，確保多個併發 worker 不會重複領取同一筆任務。
```

**標籤:** `backend` `database` `concurrency`

**相關術語:** [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [交易隔離層級](./database-modeling.md#交易隔離層級-transaction-isolation-levels) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling)

---

## 交易隔離層級 (Transaction Isolation Levels)

依業務一致性需求選擇 SQL 隔離層級（`READ COMMITTED`、`REPEATABLE READ`、`SERIALIZABLE`）以防止不可重複讀或寫入偏斜，並針對序列化失敗（`SQLSTATE 40001`）實作重試迴圈。

**Prompt 範例:**

```text
請將座位預訂交易設為 `SERIALIZABLE` 隔離層級以防止超賣寫入偏斜（Write Skew），並加上有上限的重試包裝器專門處理 Postgres 的 `SQLSTATE 40001` 序列化錯誤。
```

**標籤:** `backend` `database` `transactions` `concurrency`

**相關術語:** [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [交易回滾測試隔離](../testing/test-doubles-and-isolation.md#交易回滾測試隔離-transactional-test-rollback)

---

## 擴展與收縮遷移 (Expand-and-Contract Migration)

零停機資料庫結構變更策略：將破壞性修改拆成安全階段——先新增欄位並雙寫回填、再切換讀取來源，最後於後續部署移除舊欄位，確保滾動部署期間新舊版本相容。

**Prompt 範例:**

```text
請設計零停機的擴展與收縮遷移（Expand-and-Contract）將 `users.full_name` 拆為 `first_name` 與 `last_name`：產出第一階段新增欄位 DDL、雙寫程式邏輯、分批回填腳本，以及第二階段清理 DDL。
```

**標籤:** `backend` `database` `migrations` `reliability`

**相關術語:** [API 版本控制與日落標頭](./api-design.md#api-版本控制與日落標頭-api-versioning-sunset-headers) · [原子性寫入更新（Upsert）](./database-modeling.md#原子性寫入更新upsert-atomic-upsert-on-conflict-merge) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment) · [滾動更新](../devops/deployment-and-release.md#滾動更新-rolling-update) · [藍綠部署](../devops/deployment-and-release.md#藍綠部署-blue-green-deployment) · [臨時測試容器（Testcontainers）](../testing/test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers)

---

## 軟刪除 (Soft Delete)

以可空值的 `deleted_at` 時間戳記標記資料已刪除而非實體移除，保留關聯完整性與復原能力，但須搭配部分唯一索引與預設查詢過濾條件。

**Prompt 範例:**

```text
請為 `projects` 資料表實作軟刪除（Soft Delete）：新增 `deleted_at TIMESTAMPTZ`、將唯一約束改為 `WHERE deleted_at IS NULL` 的部分索引，並在 Repository 層預設過濾已刪除資料。
```

**標籤:** `backend` `database` `modeling`

**相關術語:** [部分索引](./database-modeling.md#部分索引-partial-index) · [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log)

---

## 僅追加稽核日誌表 (Append-Only Audit Log)

不可竄改的歷史紀錄資料表，在與業務狀態變更相同的資料庫交易中寫入操作者、時間與變更前後差異，滿足追蹤與合規稽核需求。

**Prompt 範例:**

```text
請設計僅追加的 `audit_logs` 資料表，記錄 `(id, tenant_id, actor_id, entity_type, entity_id, action, before_json, after_json, created_at)`，並在權限異動的同一資料庫交易中原子性寫入稽核紀錄。
```

**標籤:** `backend` `database` `compliance` `modeling`

**相關術語:** [軟刪除](./database-modeling.md#軟刪除-soft-delete) · [複式記帳總帳建模](./database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [資料表分區](./database-modeling.md#資料表分區-table-partitioning) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging) · [受限權限模擬與稽核軌跡](../security/authentication-and-access-control.md#受限權限模擬與稽核軌跡-scoped-impersonation-audit-trail)

---

## 資料表分區 (Table Partitioning)

依時間範圍、雜湊或清單將巨型資料表拆分為多個實體分區，讓查詢能自動裁剪無關分區，且過期資料清理可直接 `DROP` 舊分區而無須執行昂貴的 `DELETE`。

**Prompt 範例:**

```text
請將 `telemetry_events` 改為依 `occurred_at` 按月範圍分區（Range Partitioning）的 PostgreSQL 資料表，將 `occurred_at` 納入主鍵，並撰寫維護腳本預建下月分區及刪除超過 90 天的舊分區。
```

**標籤:** `backend` `database` `scalability` `performance`

**相關術語:** [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [複合索引（最左前綴原則）](./database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [實體化檢視表](./database-modeling.md#實體化檢視表-materialized-view)

---

## 實體化檢視表 (Materialized View)

將耗時的聚合統計或多表聯結結果實際儲存在磁碟上並建立專屬索引，透過 `REFRESH MATERIALIZED VIEW CONCURRENTLY` 非同步更新，維持穩定的低延遲讀取。

**Prompt 範例:**

```text
請建立實體化檢視表（Materialized View）`daily_revenue_summary` 並在 `(tenant_id, day)` 加上唯一索引，讓排程每 5 分鐘執行 `REFRESH MATERIALIZED VIEW CONCURRENTLY` 而不阻塞儀表板查詢。
```

**標籤:** `backend` `database` `performance` `analytics`

**相關術語:** [資料表分區](./database-modeling.md#資料表分區-table-partitioning) · [唯讀副本路由與複製延遲處理](./database-modeling.md#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling)

---

## 連線池管理 (Connection Pooling)

在應用程式或代理層（如交易模式的 PgBouncer）重用固定上限的資料庫連線，避免高併發時耗盡資料庫連線數並消除重複建立連線與 TLS 交握的開銷。

**Prompt 範例:**

```text
請設定資料庫連線池（Connection Pooling）的明確上限 `max`、`idleTimeoutMillis` 與 `connectionTimeoutMillis`，並確保所有查詢不依賴 session 層級狀態以相容 PgBouncer 交易模式。
```

**標籤:** `backend` `database` `scalability` `reliability`

**相關術語:** [資料列層級安全性（RLS）](../security/authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [唯讀副本路由與複製延遲處理](./database-modeling.md#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling) · [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [USE 監控方法論（使用率、飽和度、錯誤）](../devops/observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [資源請求與上限](../devops/containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [物件池](../game-dev/mechanics.md#物件池-object-pooling)

---

## 原子性寫入更新（Upsert） (Atomic Upsert (ON CONFLICT / MERGE))

以單一原子 SQL 陳述（`INSERT ... ON CONFLICT DO UPDATE` 或 `MERGE`）完成「不存在則新增、存在則更新」，取代容易在併發時發生競態條件的先查後寫邏輯。

**Prompt 範例:**

```text
請將 `syncExternalCustomer()` 的先查後寫邏輯改為原子性 Upsert：`INSERT ... ON CONFLICT (external_id) DO UPDATE SET ... WHERE customers.updated_at < EXCLUDED.updated_at`。
```

**標籤:** `backend` `database` `concurrency`

**相關術語:** [冪等性](./api-design.md#冪等性-idempotency) · [樂觀鎖](./database-modeling.md#樂觀鎖-optimistic-locking) · [確定性併發測試](../testing/reliability-and-test-quality.md#確定性併發測試-deterministic-concurrency-testing)

---

## 唯讀副本路由與複製延遲處理 (Read Replica Routing & Lag Handling)

將大量讀取查詢分流至非同步唯讀副本，同時針對使用者剛寫入後的讀取（Read-Your-Own-Writes）導回主庫或檢查 LSN 水位，避免複製延遲造成讀到舊資料。

**Prompt 範例:**

```text
請在資料庫客戶端實作主從路由（Read Replica Routing）：報表與列表查詢走唯讀副本，但使用者執行寫入後的 5 秒內將其讀取固定導向主庫，確保讀到自己剛寫入的最新資料。
```

**標籤:** `backend` `database` `scalability`

**相關術語:** [連線池管理](./database-modeling.md#連線池管理-connection-pooling) · [實體化檢視表](./database-modeling.md#實體化檢視表-materialized-view)

---

## 關聯與 JSONB 混合結構 (Hybrid Relational-JSONB Schema)

將核心關聯鍵、約束條件與高頻查詢欄位放在強型別 SQL 欄位，而將稀疏、多變的延伸屬性放進具結構驗證與 GIN 或運算式索引的 `JSONB` 欄位。

**Prompt 範例:**

```text
請以關聯與 JSONB 混合結構設計 `catalog_items`：核心欄位 `(id, tenant_id, sku, price_cents)` 使用強型別欄位，多變規格放進 `attributes JSONB` 並加上 `jsonb_path_ops` GIN 索引與驗證約束。
```

**標籤:** `backend` `database` `modeling` `indexing`

**相關術語:** [複合索引（最左前綴原則）](./database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [結構化查詢篩選與排序](./api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting)

---

## 複式記帳總帳建模 (Double-Entry Ledger Modeling)

以不可變的成對借方／貸方分錄紀錄來表達餘額、點數或庫存變動，並確保每筆交易的借貸總和為零，取代容易對帳失敗的單一餘額欄位直接覆寫。

**Prompt 範例:**

```text
請用複式記帳總帳模型（Double-Entry Ledger）實作錢包轉帳：建立 `ledger_transactions` 與不可變的 `ledger_entries`（以最小貨幣單位整數記錄正負金額），並在交易內強制檢查借貸總和為零。
```

**標籤:** `backend` `database` `modeling` `fintech`

**相關術語:** [僅追加稽核日誌表](./database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](./database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [交易隔離層級](./database-modeling.md#交易隔離層級-transaction-isolation-levels) · [冪等性](./api-design.md#冪等性-idempotency) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging)
