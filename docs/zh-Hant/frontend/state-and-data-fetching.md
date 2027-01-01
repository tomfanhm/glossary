---
title: "狀態管理與資料擷取"
domain: frontend
topic: state-and-data-fetching
lang: zh-Hant
tags:
  - frontend
  - state-and-data-fetching
---

[← 返回詞彙表索引](../README.md) · [English](../../en/frontend/state-and-data-fetching.md) | **繁體中文** | [日本語](../../ja/frontend/state-and-data-fetching.md)

# 狀態管理與資料擷取

> **前端工程** — 經過實戰驗證的前端狀態建模、遠端快取同步、併發請求控制、表單架構與即時／離線容錯模式。

## 本頁術語

- [過期即背景重新驗證（Stale-While-Revalidate） (Stale-While-Revalidate (SWR))](#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr)
- [請求去重 (Request Deduplication)](#請求去重-request-deduplication)
- [請求取消（AbortController） (Request Cancellation (AbortController))](#請求取消abortcontroller-request-cancellation-abortcontroller)
- [正規化狀態結構 (Normalized State Shape)](#正規化狀態結構-normalized-state-shape)
- [衍生狀態 (Derived State)](#衍生狀態-derived-state)
- [UI 狀態機 (UI State Machine)](#ui-狀態機-ui-state-machine)
- [可辨識聯集狀態（Discriminated Union） (Discriminated Union State)](#可辨識聯集狀態discriminated-union-discriminated-union-state)
- [URL 作為狀態來源 (URL Search Params as State)](#url-作為狀態來源-url-search-params-as-state)
- [伺服器狀態與客戶端狀態分離 (Server State vs. Client State Separation)](#伺服器狀態與客戶端狀態分離-server-state-vs-client-state-separation)
- [查詢快取失效策略 (Query Cache Invalidation)](#查詢快取失效策略-query-cache-invalidation)
- [請求瀑布流消除 (Request Waterfall Elimination)](#請求瀑布流消除-request-waterfall-elimination)
- [受控與非受控表單輸入 (Controlled vs. Uncontrolled Inputs)](#受控與非受控表單輸入-controlled-vs-uncontrolled-inputs)
- [結構描述驅動表單驗證 (Schema-Driven Form Validation)](#結構描述驅動表單驗證-schema-driven-form-validation)
- [原子化狀態管理 (Atomic State Management)](#原子化狀態管理-atomic-state-management)
- [選擇器訂閱模式 (Selector-Based Subscriptions)](#選擇器訂閱模式-selector-based-subscriptions)
- [跨分頁狀態同步 (Cross-Tab State Synchronization)](#跨分頁狀態同步-cross-tab-state-synchronization)
- [IndexedDB 本地持久化 (IndexedDB Local Persistence)](#indexeddb-本地持久化-indexeddb-local-persistence)
- [離線變更佇列 (Offline Mutation Queue)](#離線變更佇列-offline-mutation-queue)
- [伺服器推送事件（SSE）串流消費 (Server-Sent Events (SSE) Consumption)](#伺服器推送事件sse串流消費-server-sent-events-sse-consumption)
- [高韌性 WebSocket 客戶端 (Resilient WebSocket Client)](#高韌性-websocket-客戶端-resilient-websocket-client)

---

## 過期即背景重新驗證（Stale-While-Revalidate） (Stale-While-Revalidate (SWR))

在頁面切換或視窗重新聚焦時先立即顯示快取資料，同時在背景靜默重新請求最新資料，若有異動再無縫更新畫面。

```mermaid
sequenceDiagram
  participant UI
  participant Cache
  participant API
  UI->>Cache: Request Data
  Cache-->>UI: Return Stale Data Instantly
  Cache->>API: Background Revalidate
  API-->>Cache: Fresh Data
  Cache-->>UI: Silently Update UI
```

**Prompt 範例:**

```text
請為工作區通知查詢設定 Stale-While-Revalidate 策略（`staleTime: 30_000`、`gcTime: 300_000`），讓使用者切回分頁時立即看到快取項目並在背景靜默刷新。
```

**標籤:** `frontend` `caching` `data-fetching`

**相關術語:** [請求去重](./state-and-data-fetching.md#請求去重-request-deduplication) · [查詢快取失效策略](./state-and-data-fetching.md#查詢快取失效策略-query-cache-invalidation) · [伺服器狀態與客戶端狀態分離](./state-and-data-fetching.md#伺服器狀態與客戶端狀態分離-server-state-vs-client-state-separation) · [ETag 與條件式請求](../backend/api-design.md#etag-與條件式請求-etag-conditional-requests) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [網路層攔截模擬](../testing/test-doubles-and-isolation.md#網路層攔截模擬-network-interception-mocking)

---

## 請求去重 (Request Deduplication)

當多個同時掛載的元件對同一個資源鍵發起相同請求時，合併為單一進行中的網路 Promise 並共享回傳結果，避免重複打 API。

```mermaid
flowchart LR
  C1["Component A: GET /me"] --> Dedup["In-Flight Request Map"]
  C2["Component B: GET /me"] --> Dedup
  Dedup -->|"1 Network Call"| API["Backend API"]
  API -->|"Broadcast Response"| Dedup
```

**Prompt 範例:**

```text
請確保 `useCurrentUser()` 依查詢鍵實作請求去重（Request Deduplication），讓導覽列、側欄與權限元件同時掛載時只送出一次 `GET /api/me` 請求。
```

**標籤:** `frontend` `network` `data-fetching`

**相關術語:** [過期即背景重新驗證（Stale-While-Revalidate）](./state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [請求瀑布流消除](./state-and-data-fetching.md#請求瀑布流消除-request-waterfall-elimination) · [請求合併（Singleflight）](../backend/api-design.md#請求合併singleflight-request-coalescing-singleflight)

---

## 請求取消（AbortController） (Request Cancellation (AbortController))

將 `AbortController.signal` 傳入 `fetch`，在查詢條件變更或元件卸載時中止前一次請求，徹底避免慢速舊回應覆蓋新結果的競態條件。

```mermaid
sequenceDiagram
  participant UI
  participant API
  UI->>API: Fetch("re") [Controller #1]
  UI->>UI: User types "react" -> abort(#1)
  UI->>API: Fetch("react") [Controller #2]
  API-->>UI: Return "react" results (No stale overwrite)
```

**Prompt 範例:**

```text
請在搜尋篩選的 Effect 中接入 `AbortController`，每當條件變更即中止前一個進行中的 `fetch` 並略過 `AbortError`，避免舊回應覆蓋最新結果。
```

**標籤:** `frontend` `network` `concurrency`

**相關術語:** [防抖](./performance.md#防抖-debounce) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [結構化併發（Structured Concurrency）](../backend/concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation)

---

## 正規化狀態結構 (Normalized State Shape)

以 ID 為鍵的扁平對照表（如 `byId` 搭配 `allIds`）儲存關聯實體，取代深層巢狀陣列，讓單筆更新維持 O(1) 且不產生跨視圖的過期副本。

**Prompt 範例:**

```text
請將看板狀態重構為正規化結構（`tasksById`、`columnsById`、`columnOrder`），讓修改任務名稱只需 O(1) 更新單一位置，無需深層複製巢狀陣列。
```

**標籤:** `frontend` `state-management` `architecture`

**相關術語:** [衍生狀態](./state-and-data-fetching.md#衍生狀態-derived-state) · [選擇器訂閱模式](./state-and-data-fetching.md#選擇器訂閱模式-selector-based-subscriptions)

---

## 衍生狀態 (Derived State)

在渲染期間直接由單一真相來源計算相依數值（如購物車總額、篩選後清單或表單有效性），避免用多餘狀態搭配 Effect 手動同步而引發額外渲染與不同步臭蟲。

**Prompt 範例:**

```text
請移除 `filteredItems` 狀態與同步用的 `useEffect`，改將 `filteredItems` 與 `selectedTotal` 作為衍生狀態（Derived State）於渲染期間直接計算。
```

**標籤:** `frontend` `state-management` `rendering`

**相關術語:** [正規化狀態結構](./state-and-data-fetching.md#正規化狀態結構-normalized-state-shape) · [記憶化](./performance.md#記憶化-memoization) · [髒旗標模式（Dirty Flag）](../game-dev/rendering.md#髒旗標模式dirty-flag-dirty-flag-pattern)

---

## UI 狀態機 (UI State Machine)

將多步驟流程（如結帳、檔案上傳或播放器）建模為明確的有限狀態與受控事件轉換，從根本消除 `isLoading && isError` 等不可能的布林旗標組合。

```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> loading: SUBMIT
  loading --> success: RESOLVE
  loading --> error: REJECT
  error --> loading: RETRY
  success --> idle: RESET
```

**Prompt 範例:**

```text
請以明確的 UI 狀態機（`idle -> validating -> processing -> requires3DS -> succeeded | failed`）與具型別的 reducer，取代付款視窗中那五個容易衝突的布林旗標。
```

**標籤:** `frontend` `state-management` `architecture`

**相關術語:** [可辨識聯集狀態（Discriminated Union）](./state-and-data-fetching.md#可辨識聯集狀態discriminated-union-discriminated-union-state) · [元件狀態矩陣](../ui-ux/information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix) · [模型導向／狀態機測試](../testing/boundary-and-contract-testing.md#模型導向狀態機測試-model-based-state-machine-testing) · [狀態機](../game-dev/mechanics.md#狀態機-state-machine) · [階層式狀態機（HSM）](../game-dev/engine-architecture.md#階層式狀態機hsm-hierarchical-state-machine-hsm) · [下推自動機（狀態堆疊）](../game-dev/engine-architecture.md#下推自動機狀態堆疊-pushdown-automaton-state-stack)

---

## 可辨識聯集狀態（Discriminated Union） (Discriminated Union State)

以帶有判別欄位的 TypeScript 聯集型別（如 `{ status: 'success'; data: T } | { status: 'error'; error: Error }`）表達互斥狀態，讓編譯器強制檢查完整分支並保證資料非空。

**Prompt 範例:**

```text
請將發票詳情 Hook 的回傳型別改為以 `status` 區分的可辨識聯集（`idle | loading | success | error`），並搭配窮舉 `switch` 確保成功分支的 `data` 必然非空。
```

**標籤:** `frontend` `typescript` `state-management`

**相關術語:** [UI 狀態機](./state-and-data-fetching.md#ui-狀態機-ui-state-machine) · [元件狀態矩陣](../ui-ux/information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix)

---

## URL 作為狀態來源 (URL Search Params as State)

將搜尋關鍵字、篩選條件、排序、分頁與分頁籤等可分享狀態存入 URL 查詢參數，確保連結可複製分享、重整不遺失且支援瀏覽器上下頁導覽。

**Prompt 範例:**

```text
請將商品目錄的篩選條件（`category`、`sort`、`minPrice`、`page`）以 URL 查詢參數作為單一真相來源，輸入時使用 `replaceState`，點擊篩選與換頁時使用 `pushState`。
```

**標籤:** `frontend` `routing` `state-management`

**相關術語:** [衍生狀態](./state-and-data-fetching.md#衍生狀態-derived-state) · [游標分頁](../backend/api-design.md#游標分頁-cursor-pagination) · [分面搜尋](../ui-ux/interaction-patterns.md#分面搜尋-faceted-search) · [主從檢視模式](../ui-ux/interaction-patterns.md#主從檢視模式-master-detail-pattern) · [結構化查詢篩選與排序](../backend/api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting)

---

## 伺服器狀態與客戶端狀態分離 (Server State vs. Client State Separation)

將遠端非同步擁有的資料交由專屬伺服器快取層管理（負責快取、重試與失效），而非把 API 回應複製進全域客戶端 UI Store，大幅減少樣板程式碼與同步錯誤。

**Prompt 範例:**

```text
請將 `/api/orders` 的請求與快取從全域客戶端 Store 移至專屬的伺服器狀態查詢層，客戶端狀態僅保留 `selectedRowIds` 與 `isFilterDrawerOpen` 等暫時性 UI 狀態。
```

**標籤:** `frontend` `architecture` `state-management`

**相關術語:** [過期即背景重新驗證（Stale-While-Revalidate）](./state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [查詢快取失效策略](./state-and-data-fetching.md#查詢快取失效策略-query-cache-invalidation) · [原子化狀態管理](./state-and-data-fetching.md#原子化狀態管理-atomic-state-management)

---

## 查詢快取失效策略 (Query Cache Invalidation)

以階層式結構設計查詢鍵（如 `['projects', projectId, 'tasks']`），在資料寫入後精準使受影響的快取失效或直接修補，避免整站無差別重新請求。

**Prompt 範例:**

```text
請用查詢鍵工廠（`taskKeys.list(projectId)`、`taskKeys.detail(taskId)`）管理快取，並在新增或封存任務後的 `onSettled` 僅針對 `taskKeys.list(projectId)` 觸發失效刷新。
```

**標籤:** `frontend` `caching` `data-fetching`

**相關術語:** [過期即背景重新驗證（Stale-While-Revalidate）](./state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [樂觀 UI](./performance.md#樂觀-ui-optimistic-ui) · [伺服器狀態與客戶端狀態分離](./state-and-data-fetching.md#伺服器狀態與客戶端狀態分離-server-state-vs-client-state-separation)

---

## 請求瀑布流消除 (Request Waterfall Elimination)

透過將查詢提升至路由載入器、以 `Promise.all` 並行發送獨立請求或在導覽意圖階段預載，避免父元件載完才輪到子元件發請求的串行等待。

```mermaid
flowchart TD
  Bad["Waterfall: Fetch User -> then Fetch Posts -> then Fetch Comments"]
  Good["Parallel: Promise.all([Fetch User, Fetch Posts, Fetch Comments])"]
```

**Prompt 範例:**

```text
請消除 `/projects/:id` 的三層請求瀑布流：將專案基本資料、成員清單與動態紀錄的查詢提升至路由載入器並行觸發，不等子元件掛載才發送。
```

**標籤:** `frontend` `performance` `data-fetching`

**相關術語:** [請求去重](./state-and-data-fetching.md#請求去重-request-deduplication) · [推測性預取](./performance.md#推測性預取-speculative-prefetching)

---

## 受控與非受控表單輸入 (Controlled vs. Uncontrolled Inputs)

依情境選擇框架受控輸入（適合即時格式化與跨欄位連動）或以 DOM ref／`FormData` 運作的非受控輸入（避免大型表單每次按鍵觸發整頁重繪）。

**Prompt 範例:**

```text
請將 60 欄位的報稅表單改為以 ref 註冊與原生 `FormData` 送出的非受控輸入，僅對需要即時千分位格式化的小計欄位保留受控狀態。
```

**標籤:** `frontend` `forms` `performance`

**相關術語:** [結構描述驅動表單驗證](./state-and-data-fetching.md#結構描述驅動表單驗證-schema-driven-form-validation) · [記憶化](./performance.md#記憶化-memoization)

---

## 結構描述驅動表單驗證 (Schema-Driven Form Validation)

使用與後端 API 共用的宣告式結構描述（如 Zod、Valibot）驗證表單，於失焦或送出時顯示欄位錯誤，並在修正過程中即時重新驗證以兼顧體驗與型別安全。

**Prompt 範例:**

```text
請以共用的 Zod schema 實作註冊表單驗證（含跨欄位確認密碼規則），採首次失焦驗證、出錯後於輸入變更時即時重驗的策略。
```

**標籤:** `frontend` `forms` `typescript`

**相關術語:** [受控與非受控表單輸入](./state-and-data-fetching.md#受控與非受控表單輸入-controlled-vs-uncontrolled-inputs) · [行內驗證](../ui-ux/interaction-patterns.md#行內驗證-inline-validation) · [契約優先 API 設計](../backend/api-design.md#契約優先-api-設計-contract-first-api-design) · [情境感知輸出編碼與 HTML 淨化](../security/web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [過早驗證（早獎勵、晚懲罰原則）](../ui-ux/failure-modes-and-anti-patterns.md#過早驗證早獎勵晚懲罰原則-premature-validation-reward-early-punish-late) · [未儲存變更遺失（髒狀態防護）](../ui-ux/failure-modes-and-anti-patterns.md#未儲存變更遺失髒狀態防護-unsaved-changes-loss-dirty-state-guard) · [防範 DOM XSS 的 Trusted Types API](../security/web-and-api-defense.md#防範-dom-xss-的-trusted-types-api-trusted-types-api-for-dom-xss-prevention)

---

## 原子化狀態管理 (Atomic State Management)

將共享的客戶端狀態拆分為細粒度且可組合的原子單元，讓元件只訂閱實際讀取的原子，避免單一大型 Context 變動引發整棵元件樹重繪。

**Prompt 範例:**

```text
請將龐大的畫布 Context 拆解為細粒度原子狀態（`selectedNodeIdsAtom`、`zoomLevelAtom`、`hoveredNodeAtom`），確保游標滑過節點時不會導致右側屬性面板重繪。
```

**標籤:** `frontend` `state-management` `rendering`

**相關術語:** [選擇器訂閱模式](./state-and-data-fetching.md#選擇器訂閱模式-selector-based-subscriptions) · [伺服器狀態與客戶端狀態分離](./state-and-data-fetching.md#伺服器狀態與客戶端狀態分離-server-state-vs-client-state-separation)

---

## 選擇器訂閱模式 (Selector-Based Subscriptions)

透過精確的選擇器函式與淺層相等比較（shallow equality）只訂閱 Store 中的極小切片，避免無關欄位更新時觸發多餘的元件重新渲染。

**Prompt 範例:**

```text
請將 `<CartBadge>` 改為透過精確選擇器 `useCartStore((s) => s.totalItemCount)` 訂閱，而非解構整個 Store 物件，選取多欄位時並搭配 shallow 比較。
```

**標籤:** `frontend` `state-management` `performance`

**相關術語:** [原子化狀態管理](./state-and-data-fetching.md#原子化狀態管理-atomic-state-management) · [正規化狀態結構](./state-and-data-fetching.md#正規化狀態結構-normalized-state-shape) · [記憶化](./performance.md#記憶化-memoization)

---

## 跨分頁狀態同步 (Cross-Tab State Synchronization)

透過 `BroadcastChannel` API（或 `storage` 事件）在同源的多個瀏覽器分頁之間即時同步登出狀態、主題切換或購物車異動，避免分頁資料分裂。

```mermaid
flowchart LR
  Tab1["Tab 1: User Logs Out"] --> BC["BroadcastChannel('auth')"]
  BC --> Tab2["Tab 2: Clears Session"]
  BC --> Tab3["Tab 3: Clears Session"]
```

**Prompt 範例:**

```text
請使用 `BroadcastChannel('auth-sync')` 實作跨分頁狀態同步，當使用者在任一分頁登出或切換工作區時，其他所有開啟中的分頁立即同步登出或導向新工作區。
```

**標籤:** `frontend` `browser-api` `state-management`

**相關術語:** [IndexedDB 本地持久化](./state-and-data-fetching.md#indexeddb-本地持久化-indexeddb-local-persistence) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [PKCE（授權碼交換證明金鑰）](../security/authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [不安全的 `postMessage` 來源驗證](../security/failure-modes-and-anti-patterns.md#不安全的-postmessage-來源驗證-insecure-postmessage-origin-handling)

---

## IndexedDB 本地持久化 (IndexedDB Local Persistence)

以非同步方式將結構化資料集、二進位檔案與離線草稿存入 IndexedDB，避開 `localStorage` 同步阻塞主執行緒與 5MB 容量限制，並規劃明確的版本遷移。

**Prompt 範例:**

```text
請改用 IndexedDB（搭配 `onupgradeneeded` 版本遷移）保存離線文件草稿與圖片附件以取代 `localStorage`，並妥善處理配額不足（QuotaExceededError）錯誤。
```

**標籤:** `frontend` `storage` `offline`

**相關術語:** [離線變更佇列](./state-and-data-fetching.md#離線變更佇列-offline-mutation-queue) · [跨分頁狀態同步](./state-and-data-fetching.md#跨分頁狀態同步-cross-tab-state-synchronization)

---

## 離線變更佇列 (Offline Mutation Queue)

在離線期間將使用者的寫入操作連同客戶端產生的冪等鍵存入本地持久化空間並搭配樂觀 UI，待網路恢復後依先進先出（FIFO）順序搭配退避策略重送。

```mermaid
flowchart LR
  Action["User Saves Offline"] --> Queue[("IndexedDB Queue")]
  Queue --> Online{"Back Online?"}
  Online -->|Yes| Replay["Replay with Idempotency Keys"]
  Replay --> Server["Backend API"]
```

**Prompt 範例:**

```text
請為外勤巡檢應用建立基於 IndexedDB 的離線變更佇列（Offline Mutation Queue）：每筆寫入附上 UUID 冪等鍵並先樂觀更新畫面，在 `online` 事件觸發後依 FIFO 順序重送。
```

**標籤:** `frontend` `offline` `resilience`

**相關術語:** [IndexedDB 本地持久化](./state-and-data-fetching.md#indexeddb-本地持久化-indexeddb-local-persistence) · [樂觀 UI](./performance.md#樂觀-ui-optimistic-ui) · [冪等性](../backend/api-design.md#冪等性-idempotency) · [自動儲存與狀態指示](../ui-ux/interaction-patterns.md#自動儲存與狀態指示-autosave-with-status-indicator) · [網路層攔截模擬](../testing/test-doubles-and-isolation.md#網路層攔截模擬-network-interception-mocking) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing)

---

## 伺服器推送事件（SSE）串流消費 (Server-Sent Events (SSE) Consumption)

以 `EventSource` 或 `fetch` `ReadableStream` 消費單向伺服器串流，妥善處理跨分塊的殘缺幀緩衝、`Last-Event-ID` 斷線續傳與元件卸載時的中止清理。

**Prompt 範例:**

```text
請使用 `fetch`、`ReadableStream` 與 `TextDecoder` 實作支援 POST 的 SSE 串流客戶端，妥善緩衝跨 chunk 的不完整 `data:` 幀、支援 `AbortController` 停止並逐字更新畫面。
```

**標籤:** `frontend` `streaming` `network`

**相關術語:** [請求取消（AbortController）](./state-and-data-fetching.md#請求取消abortcontroller-request-cancellation-abortcontroller) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [伺服器推播事件（SSE）](../backend/api-design.md#伺服器推播事件sse-server-sent-events-sse) · [詞元串流傳輸](../ai-engineering/llm-integration.md#詞元串流傳輸-token-streaming)

---

## 高韌性 WebSocket 客戶端 (Resilient WebSocket Client)

封裝原生 `WebSocket`，補齊心跳檢測（ping/pong）、含隨機抖動的指數退避重連、斷線期間訊息緩衝，以及重連後的序號缺口補齊機制。

```mermaid
stateDiagram-v2
  [*] --> Connecting
  Connecting --> Connected: Open
  Connected --> BackoffWait: Disconnect / Missed Heartbeat
  BackoffWait --> Connecting: Exponential Delay + Jitter
```

**Prompt 範例:**

```text
請為即時委託簿建立高韌性 WebSocket 客戶端：每 15 秒心跳偵測、上限 30 秒的抖動指數退避重連、重連後自動補拉快照同步，並在卸載時乾淨關閉連線。
```

**標籤:** `frontend` `realtime` `resilience`

**相關術語:** [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [離線變更佇列](./state-and-data-fetching.md#離線變更佇列-offline-mutation-queue) · [指數退避與隨機抖動](../backend/concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [可靠 UDP（自訂可靠性傳輸層）](../game-dev/networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [部分失敗與降級狀態介面](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗與降級狀態介面-partial-failure-degraded-state-ui) · [WebSocket 來源驗證與 CSWSH 防禦](../security/web-and-api-defense.md#websocket-來源驗證與-cswsh-防禦-websocket-origin-cswsh-defense)
