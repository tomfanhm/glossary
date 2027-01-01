---
title: "前端效能"
domain: frontend
topic: performance
lang: zh-Hant
tags:
  - frontend
  - performance
---

[← 返回詞彙表索引](../README.md) · [English](../../en/frontend/performance.md) | **繁體中文** | [日本語](../../ja/frontend/performance.md)

# 前端效能

> **前端工程** — 讓網頁應用程式保持快速、流暢且不卡頓的實用瀏覽器與前端工程技術。

## 本頁術語

- [樂觀 UI (Optimistic UI)](#樂觀-ui-optimistic-ui)
- [防抖 (Debounce)](#防抖-debounce)
- [虛擬捲動 (Virtual Scrolling)](#虛擬捲動-virtual-scrolling)
- [程式碼分割 (Code Splitting)](#程式碼分割-code-splitting)
- [記憶化 (Memoization)](#記憶化-memoization)
- [節流 (Throttle)](#節流-throttle)
- [排版抖動 (Layout Thrashing)](#排版抖動-layout-thrashing)
- [內容可見性優化 (Content Visibility)](#內容可見性優化-content-visibility)
- [推測性預取 (Speculative Prefetching)](#推測性預取-speculative-prefetching)
- [搖樹優化 (Tree Shaking)](#搖樹優化-tree-shaking)
- [Web Worker 分流 (Web Worker Offloading)](#web-worker-分流-web-worker-offloading)
- [requestAnimationFrame 排程 (requestAnimationFrame Scheduling)](#requestanimationframe-排程-requestanimationframe-scheduling)
- [閒置時間排程 (Idle-Time Scheduling)](#閒置時間排程-idle-time-scheduling)
- [資源提示 (Resource Hints)](#資源提示-resource-hints)
- [累積版面配置位移（CLS）防護 (Cumulative Layout Shift (CLS) Prevention)](#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention)
- [互動至下次繪製（INP）優化 (Interaction to Next Paint (INP) Optimization)](#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization)
- [響應式與優先級圖片載入 (Responsive & Priority Image Loading)](#響應式與優先級圖片載入-responsive-priority-image-loading)
- [字型載入策略 (Font Loading Strategy)](#字型載入策略-font-loading-strategy)
- [GPU 合成層動畫 (GPU-Composited Animations)](#gpu-合成層動畫-gpu-composited-animations)
- [訂閱與監聽器清理 (Subscription & Listener Cleanup)](#訂閱與監聽器清理-subscription-listener-cleanup)
- [主執行緒讓出（`scheduler.yield()`） (Main-Thread Yielding (`scheduler.yield()`))](#主執行緒讓出scheduleryield-main-thread-yielding-scheduleryield)
- [長動畫影格（LoAF）API (Long Animation Frames (LoAF) API)](#長動畫影格loafapi-long-animation-frames-loaf-api)
- [HTTP 103 Early Hints 早期提示 (103 Early Hints)](#http-103-early-hints-早期提示-103-early-hints)
- [預載掃描器可發現性優化 (Preload Scanner Discoverability)](#預載掃描器可發現性優化-preload-scanner-discoverability)
- [LCP 四階段拆解優化 (LCP Sub-Parts Breakdown)](#lcp-四階段拆解優化-lcp-sub-parts-breakdown)
- [第三方元件外觀模式（Facade） (Third-Party Facade Pattern)](#第三方元件外觀模式facade-third-party-facade-pattern)
- [互動時動態載入（Import on Interaction） (Import on Interaction)](#互動時動態載入import-on-interaction-import-on-interaction)
- [可見時動態載入（Import on Visibility） (Import on Visibility)](#可見時動態載入import-on-visibility-import-on-visibility)

---

## 樂觀 UI (Optimistic UI)

在使用者執行操作後先假設後端請求會成功並立即更新畫面，若請求失敗再平順回滾並提示錯誤。

```mermaid
sequenceDiagram
  participant User
  participant UI
  participant Server
  User->>UI: Click "Like"
  UI-->>User: Immediately show Liked (Optimistic)
  UI->>Server: POST /like
  alt Success
    Server-->>UI: 200 OK (Confirm state)
  else Failure
    Server-->>UI: 500 Error
    UI-->>User: Rollback UI + Show Error Toast
  end
```

**Prompt 範例:**

```text
請為留言按讚按鈕實作樂觀 UI（Optimistic UI）：點擊後立即增加讚數並填滿愛心圖示，若 API 請求失敗則回復原狀態並顯示錯誤提示。
```

**標籤:** `frontend` `state-management` `perceived-performance`

**相關術語:** [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) · [微互動](../ui-ux/interaction-patterns.md#微互動-micro-interaction) · [冪等性](../backend/api-design.md#冪等性-idempotency) · [可復原操作](../ui-ux/interaction-patterns.md#可復原操作-undoable-action) · [樂觀鎖](../backend/database-modeling.md#樂觀鎖-optimistic-locking) · [客戶端預測](../game-dev/networking.md#客戶端預測-client-side-prediction) · [混合狀態同步（輸入預測＋權威狀態校正）](../game-dev/networking.md#混合狀態同步輸入預測權威狀態校正-hybrid-state-synchronization-input-authoritative-correction)

---

## 防抖 (Debounce)

在連續快速觸發事件（如輸入文字或縮放視窗）時延後執行函式，直到停止觸發並超過指定時間後才真正執行一次。

```mermaid
flowchart LR
  E1["Keystroke 1"] --> T1["Reset 300ms Timer"]
  E2["Keystroke 2 (100ms later)"] --> T2["Reset 300ms Timer"]
  E3["User Stops Typing"] --> Wait["300ms Quiet Period"]
  Wait --> Fire["Execute Search Once"]
```

**Prompt 範例:**

```text
請為搜尋輸入框加上 300ms 的防抖（Debounce），讓自動補全 API 只在使用者停止輸入後才呼叫，並在元件卸載時取消進行中的請求。
```

**標籤:** `frontend` `events` `network`

**相關術語:** [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [節流](./performance.md#節流-throttle) · [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [自動儲存與狀態指示](../ui-ux/interaction-patterns.md#自動儲存與狀態指示-autosave-with-status-indicator)

---

## 虛擬捲動 (Virtual Scrolling)

只渲染目前出現在可視捲動範圍內的項目（加上少量緩衝區），避免一次掛載數千個 DOM 節點導致畫面卡頓。

![Virtual Scrolling](../../../assets/diagrams/virtual-scrolling.svg)

**Prompt 範例:**

```text
請將這張有一萬筆資料的稽核日誌表格改為虛擬捲動（Virtual Scrolling），每列固定高度 44px 並保留 10 列緩衝區，讓捲動維持在 60fps。
```

**標籤:** `frontend` `rendering` `lists`

**相關術語:** [游標分頁](../backend/api-design.md#游標分頁-cursor-pagination) · [記憶化](./performance.md#記憶化-memoization) · [內容可見性優化](./performance.md#內容可見性優化-content-visibility) · [興趣管理與相關性過濾（AOI）](../game-dev/networking.md#興趣管理與相關性過濾aoi-interest-management-relevancy)

---

## 程式碼分割 (Code Splitting)

將 JavaScript 打包檔依路由或大型元件拆分為較小的區塊並按需載入，以縮短初次載入時間。

```mermaid
flowchart LR
  Entry["Initial Bundle (Core UI)"] --> RouteA["Lazy Chunk: /dashboard"]
  Entry --> RouteB["Lazy Chunk: /settings"]
  Entry --> Modal["Lazy Chunk: Chart Library"]
```

**Prompt 範例:**

```text
請對後台分析儀表板套用路由層級的程式碼分割（Code Splitting），並在使用者進入 `/analytics` 時才延遲載入圖表函式庫。
```

**標籤:** `frontend` `bundling` `loading`

**相關術語:** [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) · [記憶化](./performance.md#記憶化-memoization) · [搖樹優化](./performance.md#搖樹優化-tree-shaking) · [非同步資源串流](../game-dev/rendering.md#非同步資源串流-asynchronous-asset-streaming) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers)

---

## 記憶化 (Memoization)

快取耗時計算或元件渲染的結果，當輸入參數沒有變化時直接重用快取結果，避免不必要的重複運算。

```mermaid
flowchart LR
  Call["fn(args)"] --> Check{"Args in Cache?"}
  Check -->|Hit| Return["Return Cached Result"]
  Check -->|Miss| Compute["Compute -> Save -> Return"]
```

**Prompt 範例:**

```text
請對篩選與排序後的資料集計算加上記憶化（Memoization），確保切換無關的 UI 狀態時不會在每次渲染都重新運算這 5,000 筆資料。
```

**標籤:** `frontend` `rendering` `caching`

**相關術語:** [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [程式碼分割](./performance.md#程式碼分割-code-splitting) · [髒旗標模式（Dirty Flag）](../game-dev/rendering.md#髒旗標模式dirty-flag-dirty-flag-pattern)

---

## 節流 (Throttle)

在捲動或游標移動等高頻率連續事件中，限制函式在每個固定時間區間內最多只執行一次，降低主執行緒負擔。

```mermaid
flowchart LR
  E1["Scroll Event 0ms"] --> Fire1["Run Immediately"]
  E2["Events 10ms–90ms"] --> Drop["Ignore During Cooldown"]
  E3["Event 100ms"] --> Fire2["Run Again"]
```

**Prompt 範例:**

```text
請對捲動進度監聽器套用 100ms 的節流（Throttle）並啟用尾端執行（trailing），確保最終停止的捲動位置一定會正確更新。
```

**標籤:** `frontend` `events` `performance`

**相關術語:** [防抖](./performance.md#防抖-debounce) · [requestAnimationFrame 排程](./performance.md#requestanimationframe-排程-requestanimationframe-scheduling)

---

## 排版抖動 (Layout Thrashing)

在迴圈或單一影格中交替執行 DOM 樣式寫入與幾何屬性讀取（如 `offsetHeight`、`getBoundingClientRect`），迫使瀏覽器反覆同步重排的效能瓶頸。

```mermaid
flowchart LR
  Loop["For each DOM item"] --> Write["Write Style (Invalidates Layout)"]
  Write --> Read["Read offsetHeight (Forces Reflow)"]
  Read --> Loop
```

**Prompt 範例:**

```text
請消除瀑布流版面計算迴圈中的排版抖動（Layout Thrashing）：先批次完成所有 `getBoundingClientRect()` 讀取，再統一寫入 `style.transform`。
```

**標籤:** `frontend` `rendering` `browser-engine`

**相關術語:** [requestAnimationFrame 排程](./performance.md#requestanimationframe-排程-requestanimationframe-scheduling) · [GPU 合成層動畫](./performance.md#gpu-合成層動畫-gpu-composited-animations)

---

## 內容可見性優化 (Content Visibility)

透過 CSS 的 `content-visibility: auto` 搭配 `contain-intrinsic-size`，讓瀏覽器略過可視區域外區塊的排版與繪製，直到接近視窗時才渲染。

**Prompt 範例:**

```text
請為每張長文卡片加上 `content-visibility: auto` 與預估高度 `contain-intrinsic-size: 0 420px`，讓畫面外的區塊不會拖慢初次渲染。
```

**標籤:** `frontend` `rendering` `css`

**相關術語:** [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention)

---

## 推測性預取 (Speculative Prefetching)

根據游標懸停、鍵盤聚焦或 Speculation Rules API 預測使用者下一步要前往的頁面，在點擊完成前先預先載入路由程式碼與資料。

**Prompt 範例:**

```text
請為導覽連結加上推測性預取（Speculative Prefetching），設定 65ms 的 hover/focus 意圖延遲，並在 `navigator.connection.saveData` 為 true 時略過預取以節省流量。
```

**標籤:** `frontend` `network` `loading`

**相關術語:** [資源提示](./performance.md#資源提示-resource-hints) · [程式碼分割](./performance.md#程式碼分割-code-splitting) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [非同步資源串流](../game-dev/rendering.md#非同步資源串流-asynchronous-asset-streaming) · [跨站側通道資訊洩漏（XS-Leaks）](../security/failure-modes-and-anti-patterns.md#跨站側通道資訊洩漏xs-leaks-cross-site-leaks-xs-leaks)

---

## 搖樹優化 (Tree Shaking)

打包工具透過靜態分析 ES 模組的匯入與匯出，在正式環境建置時自動移除未使用的程式碼以縮減體積。

**Prompt 範例:**

```text
請重構圖示的 barrel 匯出檔並確認套件標記 `"sideEffects": false`，讓打包工具的搖樹優化（Tree Shaking）能在正式建置時剔除未使用的圖示。
```

**標籤:** `frontend` `bundling` `optimization`

**相關術語:** [程式碼分割](./performance.md#程式碼分割-code-splitting)

---

## Web Worker 分流 (Web Worker Offloading)

將耗費 CPU 的運算（如大型 CSV 解析、影像壓縮或全文檢索索引）移至背景 Web Worker 並搭配 Transferable Objects，避免阻塞 UI 主執行緒。

```mermaid
sequenceDiagram
  participant Main as Main Thread (UI 60fps)
  participant Worker as Web Worker
  Main->>Worker: postMessage(heavyData)
  Note over Main: UI stays smooth & responsive
  Worker->>Worker: Compute / Parse
  Worker-->>Main: postMessage(result)
```

**Prompt 範例:**

```text
請將 20MB 的 CSV 匯入解析工作移至專屬 Web Worker 分流（Web Worker Offloading），並以 Transferable Object 傳遞 `ArrayBuffer`，確保解析期間上傳視窗不卡頓。
```

**標籤:** `frontend` `concurrency` `browser-engine`

**相關術語:** [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [閒置時間排程](./performance.md#閒置時間排程-idle-time-scheduling) · [事件迴圈飢餓與非同步執行緒阻塞](../backend/concurrency-resilience.md#事件迴圈飢餓與非同步執行緒阻塞-event-loop-starvation-blocking-async-threads) · [跨來源隔離標頭（`COOP`、`COEP`、`CORP`）](../security/web-and-api-defense.md#跨來源隔離標頭coopcoepcorp-cross-origin-isolation-coop-coep-corp)

---

## requestAnimationFrame 排程 (requestAnimationFrame Scheduling)

將 JavaScript 驅動的視覺更新對齊瀏覽器的螢幕更新週期（vsync），避免同一影格重複計算或掉幀。

**Prompt 範例:**

```text
請用 `requestAnimationFrame` 排程包覆拖曳位置更新，將同一影格內多次 `pointermove` 事件合併計算，並在 `pointerup` 時取消尚未執行的影格。
```

**標籤:** `frontend` `rendering` `animation`

**相關術語:** [排版抖動](./performance.md#排版抖動-layout-thrashing) · [GPU 合成層動畫](./performance.md#gpu-合成層動畫-gpu-composited-animations) · [節流](./performance.md#節流-throttle) · [固定時間步長累加器](../game-dev/physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [渲染狀態插值（Alpha 混合）](../game-dev/physics.md#渲染狀態插值alpha-混合-render-state-interpolation-alpha-blending)

---

## 閒置時間排程 (Idle-Time Scheduling)

利用 `requestIdleCallback` 或 `scheduler.yield()` 將非緊急工作（如埋點資料整理或快取預熱）延後至瀏覽器閒置時段執行，確保互動優先。

**Prompt 範例:**

```text
請將分析事件的批次序列化移至閒置時間排程（Idle-Time Scheduling），使用 `requestIdleCallback` 並設定 2000ms 超時備援，避免與使用者互動搶佔主執行緒。
```

**標籤:** `frontend` `scheduling` `performance`

**相關術語:** [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [Web Worker 分流](./performance.md#web-worker-分流-web-worker-offloading)

---

## 資源提示 (Resource Hints)

透過 HTML `<link>` 指令（`preconnect`、`dns-prefetch`、`preload`、`prefetch`）與 `fetchpriority` 屬性，引導瀏覽器網路排程器優先載入關鍵資源。

**Prompt 範例:**

```text
請為 CDN 網域加上 `preconnect`，並對首屏主視覺圖與主要 WOFF2 字型加上 `preload` 與 `fetchpriority="high"`，以縮短 LCP 載入時間。
```

**標籤:** `frontend` `network` `loading`

**相關術語:** [推測性預取](./performance.md#推測性預取-speculative-prefetching) · [響應式與優先級圖片載入](./performance.md#響應式與優先級圖片載入-responsive-priority-image-loading) · [字型載入策略](./performance.md#字型載入策略-font-loading-strategy) · [子資源完整性（SRI）](../security/web-and-api-defense.md#子資源完整性sri-subresource-integrity-sri)

---

## 累積版面配置位移（CLS）防護 (Cumulative Layout Shift (CLS) Prevention)

為非同步載入的圖片、嵌入元件、廣告與網路字型預先保留明確尺寸空間，避免頁面載入過程中畫面突然跳動。

**Prompt 範例:**

```text
請檢查商品列表頁的 CLS 問題：為所有圖片加上明確的 `width`/`height` 或 CSS `aspect-ratio` 容器，並為促銷橫幅預留固定高度。
```

**標籤:** `frontend` `core-web-vitals` `layout`

**相關術語:** [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) · [字型載入策略](./performance.md#字型載入策略-font-loading-strategy) · [內容可見性優化](./performance.md#內容可見性優化-content-visibility) · [視覺回歸測試](../testing/boundary-and-contract-testing.md#視覺回歸測試-visual-regression-testing)

---

## 互動至下次繪製（INP）優化 (Interaction to Next Paint (INP) Optimization)

透過拆分長任務、讓出主執行緒以及縮減 DOM 規模，讓使用者點擊或輸入到下一次畫面更新的延遲維持在 200ms 以內。

**Prompt 範例:**

```text
請優化篩選側欄的 INP：點擊核取方塊後立即更新勾選狀態並讓出主執行緒，再非同步重算篩選計數，並避免同步重繪隱藏中的面板。
```

**標籤:** `frontend` `core-web-vitals` `responsiveness`

**相關術語:** [Web Worker 分流](./performance.md#web-worker-分流-web-worker-offloading) · [閒置時間排程](./performance.md#閒置時間排程-idle-time-scheduling) · [記憶化](./performance.md#記憶化-memoization) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [幀時間預算與火焰圖剖析](../game-dev/rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling)

---

## 響應式與優先級圖片載入 (Responsive & Priority Image Loading)

結合 `srcset`/`sizes`、現代格式（AVIF/WebP），為首屏 LCP 主圖設定 `fetchpriority="high"`，並為折疊線以下圖片加上 `loading="lazy"` 與 `decoding="async"`。

**Prompt 範例:**

```text
請更新 `<HeroImage>` 與 `<CardThumbnail>` 元件：首屏主圖使用響應式 `srcset`/`sizes` 搭配 `fetchpriority="high"` 與立即載入，其餘縮圖則加上 `loading="lazy" decoding="async"`。
```

**標籤:** `frontend` `media` `loading`

**相關術語:** [資源提示](./performance.md#資源提示-resource-hints) · [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention)

---

## 字型載入策略 (Font Loading Strategy)

透過 `font-display: swap` 或 `optional`、字元子集化（unicode-range）與度量對齊的備援字型（`size-adjust`、`ascent-override`），避免文字隱形（FOIT）並降低字型切換時的版面位移。

**Prompt 範例:**

```text
請為 `@font-face` 設定 `font-display: swap` 與語系子集化，並以 `size-adjust` 校正系統備援字型的寬高比例，確保網路字型載入切換時不造成版面跳動。
```

**標籤:** `frontend` `typography` `core-web-vitals`

**相關術語:** [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [資源提示](./performance.md#資源提示-resource-hints)

---

## GPU 合成層動畫 (GPU-Composited Animations)

只對瀏覽器合成器友善的屬性（`transform`、`opacity`、`clip-path`）製作動畫，避免觸發重排的 `top`/`left`/`width`/`height`，並謹慎使用 `will-change`。

**Prompt 範例:**

```text
請將側滑抽屜動畫從修改 `right` 與 `width` 重構為 GPU 合成層動畫（`transform: translate3d()` 與 `opacity`），並移除常駐的 `will-change` 宣告。
```

**標籤:** `frontend` `animation` `rendering`

**相關術語:** [排版抖動](./performance.md#排版抖動-layout-thrashing) · [requestAnimationFrame 排程](./performance.md#requestanimationframe-排程-requestanimationframe-scheduling) · [微互動](../ui-ux/interaction-patterns.md#微互動-micro-interaction) · [動態編排](../ui-ux/information-architecture-and-systems.md#動態編排-motion-choreography) · [幀時間預算與火焰圖剖析](../game-dev/rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling)

---

## 訂閱與監聽器清理 (Subscription & Listener Cleanup)

在元件卸載時明確移除事件監聽器、計時器、Observer 與外部訂閱（可搭配 `AbortController` signal），防止單頁應用程式產生殘留 DOM 樹與記憶體洩漏。

**Prompt 範例:**

```text
請為圖表 Hook 中所有 `window` 與 `document` 事件監聽器傳入共用的 `AbortController.signal`，並在清理函式中呼叫 `controller.abort()` 以杜絕記憶體洩漏。
```

**標籤:** `frontend` `memory` `lifecycle`

**相關術語:** [防抖](./performance.md#防抖-debounce) · [記憶體與資源洩漏測試](../testing/reliability-and-test-quality.md#記憶體與資源洩漏測試-memory-resource-leak-testing) · [物件池](../game-dev/mechanics.md#物件池-object-pooling)

---

## 主執行緒讓出（`scheduler.yield()`） (Main-Thread Yielding (`scheduler.yield()`))

透過 `await scheduler.yield()`（搭配 `setTimeout(0)` 備援）將長任務切分為小區塊，讓瀏覽器能優先處理使用者輸入與畫面繪製，同時保留後續任務的佇列優先權而不被擠到隊尾。

```mermaid
flowchart LR
  T1["Chunk 1 (15ms)"] --> Yield["await scheduler.yield()"]
  Yield --> Paint["Browser Handles Input & Paint"]
  Paint --> T2["Chunk 2 (15ms)"]
```

**Prompt 範例:**

```text
請將耗時 120ms 的表格篩選流程拆分為多個階段，並在階段間呼叫 `await yieldToMain()`（優先使用 `scheduler.yield()` 並提供 `setTimeout` 備援），確保篩選標籤能即時繪製且不拖慢 INP。
```

**標籤:** `frontend` `scheduling` `core-web-vitals`

**相關術語:** [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [閒置時間排程](./performance.md#閒置時間排程-idle-time-scheduling) · [Web Worker 分流](./performance.md#web-worker-分流-web-worker-offloading) · [長動畫影格（LoAF）API](./performance.md#長動畫影格loafapi-long-animation-frames-loaf-api) · [多爾蒂門檻](../ui-ux/ux-psychology.md#多爾蒂門檻-doherty-threshold)

---

## 長動畫影格（LoAF）API (Long Animation Frames (LoAF) API)

取代舊版 Long Tasks API 的現代 `PerformanceObserver` 介面（`long-animation-frame`），能將超過 50ms 的卡頓影格細分至腳本執行、樣式排版與具體來源 URL，精準診斷真實使用者的 INP 瓶頸。

**Prompt 範例:**

```text
請加入訂閱 `long-animation-frame` 的 `PerformanceObserver`，將每筆長影格的 `scripts` 歸因資訊（來源 URL、觸發者與執行時間）關聯至慢速 INP 遙測事件。
```

**標籤:** `frontend` `observability` `core-web-vitals`

**相關術語:** [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [主執行緒讓出（`scheduler.yield()`）](./performance.md#主執行緒讓出scheduleryield-main-thread-yielding-scheduleryield) · [幀時間預算與火焰圖剖析](../game-dev/rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling) · [第三方腳本主執行緒劫持與前端單點故障（Frontend SPOF）](./failure-modes-and-anti-patterns.md#第三方腳本主執行緒劫持與前端單點故障frontend-spof-third-party-script-main-thread-hijacking-frontend-spof)

---

## HTTP 103 Early Hints 早期提示 (103 Early Hints)

在源站伺服器仍在動態組裝 HTML 期間先送出暫時性 HTTP `103` 回應，夾帶 `Link: rel=preload` 與 `rel=preconnect` 標頭，讓瀏覽器利用伺服器等待時間提前抓取關鍵樣式、字型或主視覺圖。

**Prompt 範例:**

```text
請在邊緣代理層設定於 SSR 源站查詢資料庫期間先回傳 HTTP `103 Early Hints`，透過 `Link` 標頭預先對圖片 CDN 執行 `preconnect` 並 `preload` 關鍵樣式表。
```

**標籤:** `frontend` `network` `loading`

**相關術語:** [資源提示](./performance.md#資源提示-resource-hints) · [關鍵渲染路徑與阻塞渲染控制](./rendering-and-architecture.md#關鍵渲染路徑與阻塞渲染控制-critical-rendering-path-render-blocking-control) · [LCP 四階段拆解優化](./performance.md#lcp-四階段拆解優化-lcp-sub-parts-breakdown) · [跨來源隔離標頭（`COOP`、`COEP`、`CORP`）](../security/web-and-api-defense.md#跨來源隔離標頭coopcoepcorp-cross-origin-isolation-coop-coep-corp) · [ETag 與條件式請求](../backend/api-design.md#etag-與條件式請求-etag-conditional-requests)

---

## 預載掃描器可發現性優化 (Preload Scanner Discoverability)

將關鍵 LCP 圖片、樣式表與腳本直接以靜態 URL 呈現於初始 HTML 中，避免藏在 CSS `background-image` 或客戶端 JS 裡，讓瀏覽器的預載掃描器（Preload Scanner）在解析主執行緒前就能提前抓檔。

**Prompt 範例:**

```text
請檢查首屏橫幅的預載掃描器可發現性：將原本寫在 CSS `background-image` 的主視覺圖改為初始 SSR HTML 中的標準 `<img>` 並加上 `fetchpriority="high"`，不須等待 CSSOM 即可開始下載。
```

**標籤:** `frontend` `browser-engine` `loading`

**相關術語:** [資源提示](./performance.md#資源提示-resource-hints) · [響應式與優先級圖片載入](./performance.md#響應式與優先級圖片載入-responsive-priority-image-loading) · [關鍵渲染路徑與阻塞渲染控制](./rendering-and-architecture.md#關鍵渲染路徑與阻塞渲染控制-critical-rendering-path-render-blocking-control) · [LCP 四階段拆解優化](./performance.md#lcp-四階段拆解優化-lcp-sub-parts-breakdown)

---

## LCP 四階段拆解優化 (LCP Sub-Parts Breakdown)

將最大內容繪製（LCP）拆解為四個可量測階段——TTFB、資源載入延遲、資源下載耗時與元素渲染延遲——讓優化精準對準主要瓶頸，而非盲目壓縮圖片。

**Prompt 範例:**

```text
請擴充 web-vitals 收集器以記錄 LCP 的四個子階段（TTFB、資源載入延遲、資源下載耗時、元素渲染延遲），並針對首屏模板消除高達 600ms 的資源載入延遲。
```

**標籤:** `frontend` `core-web-vitals` `observability`

**相關術語:** [預載掃描器可發現性優化](./performance.md#預載掃描器可發現性優化-preload-scanner-discoverability) · [HTTP 103 Early Hints 早期提示](./performance.md#http-103-early-hints-早期提示-103-early-hints) · [響應式與優先級圖片載入](./performance.md#響應式與優先級圖片載入-responsive-priority-image-loading) · [關鍵渲染路徑與阻塞渲染控制](./rendering-and-architecture.md#關鍵渲染路徑與阻塞渲染控制-critical-rendering-path-render-blocking-control) · [首屏可視區](../ui-ux/visual-hierarchy-and-layout.md#首屏可視區-above-the-fold) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance)

---

## 第三方元件外觀模式（Facade） (Third-Party Facade Pattern)

以輕量且無障礙的靜態佔位介面（例如縮圖搭配原生播放按鈕）取代沉重的第三方嵌入元件（如 YouTube 播放器、地圖或客服視窗），直到使用者點擊互動時才真正載入外部 SDK。

**Prompt 範例:**

```text
請將預設載入的 YouTube `<iframe>` 替換為第三方外觀元件（Facade）：先顯示靜態縮圖與無障礙 `<button>` 播放鍵，僅在使用者點擊時才注入真正的播放器 iframe。
```

**標籤:** `frontend` `loading` `performance`

**相關術語:** [第三方腳本主執行緒劫持與前端單點故障（Frontend SPOF）](./failure-modes-and-anti-patterns.md#第三方腳本主執行緒劫持與前端單點故障frontend-spof-third-party-script-main-thread-hijacking-frontend-spof) · [互動時動態載入（Import on Interaction）](./performance.md#互動時動態載入import-on-interaction-import-on-interaction) · [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen)

---

## 互動時動態載入（Import on Interaction） (Import on Interaction)

將非關鍵的重型自製功能模組（如富文本編輯器、表情符號選擇器或 PDF 匯出器）以動態 `import()` 延後載入，直到使用者點擊、聚焦或懸停展現明確意圖時才下載執行。

**Prompt 範例:**

```text
請對留言編輯器的表情符號選擇器套用互動時載入（Import on Interaction）：將其排除在初始套件外，於游標懸停或聚焦時預取，點擊按鈕時再動態 `import()` 掛載。
```

**標籤:** `frontend` `bundling` `loading`

**相關術語:** [程式碼分割](./performance.md#程式碼分割-code-splitting) · [第三方元件外觀模式（Facade）](./performance.md#第三方元件外觀模式facade-third-party-facade-pattern) · [可見時動態載入（Import on Visibility）](./performance.md#可見時動態載入import-on-visibility-import-on-visibility) · [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [漸進式揭露](../ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 可見時動態載入（Import on Visibility） (Import on Visibility)

結合 `IntersectionObserver` 與動態 `import()`，將折疊線以下的互動元件延後至佔位容器進入設定的 `rootMargin` 緩衝區時才下載、解析並掛載，同時以固定高度骨架避免 CLS。

**Prompt 範例:**

```text
請用可見時載入（Import on Visibility）邊界包裹折疊線以下的互動定價圖表，透過 `IntersectionObserver`（`rootMargin: '200px'`）與固定高度骨架屏確保使用者捲動接近前不載入圖表 JS。
```

**標籤:** `frontend` `bundling` `loading`

**相關術語:** [程式碼分割](./performance.md#程式碼分割-code-splitting) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [互動時動態載入（Import on Interaction）](./performance.md#互動時動態載入import-on-interaction-import-on-interaction) · [漸進式水合（Progressive Hydration）](./rendering-and-architecture.md#漸進式水合progressive-hydration-progressive-hydration) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance)
