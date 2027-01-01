---
title: "前端失效模式、邊界案例與反模式"
domain: frontend
topic: failure-modes-and-anti-patterns
lang: zh-Hant
tags:
  - frontend
  - failure-modes-and-anti-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/frontend/failure-modes-and-anti-patterns.md) | **繁體中文** | [日本語](../../ja/frontend/failure-modes-and-anti-patterns.md)

# 前端失效模式、邊界案例與反模式

> **前端工程** — 容易在線上環境引發隱性缺陷的執行期失效模式、瀏覽器邊界行為、併發陷阱與前端反模式。

## 本頁術語

- [過期閉包（Stale Closure） (Stale Closure)](#過期閉包stale-closure-stale-closure)
- [併發渲染畫面撕裂（Concurrent UI Tearing） (Concurrent UI Tearing)](#併發渲染畫面撕裂concurrent-ui-tearing-concurrent-ui-tearing)
- [Effect 連鎖更新（Effect Cascade） (Effect Cascade (Render-Effect Waterfall))](#effect-連鎖更新effect-cascade-effect-cascade-render-effect-waterfall)
- [渲染內聯元件定義反模式（Inline Component Definition） (Inline Component Definition Anti-Pattern)](#渲染內聯元件定義反模式inline-component-definition-inline-component-definition-anti-pattern)
- [Context 重繪爆炸半徑（Context Blast Radius） (Context Re-Render Blast Radius)](#context-重繪爆炸半徑context-blast-radius-context-re-render-blast-radius)
- [殭屍子元件問題（Zombie Child Problem） (Zombie Child Problem)](#殭屍子元件問題zombie-child-problem-zombie-child-problem)
- [樂觀更新回滾不同步（Optimistic Rollback Desync） (Optimistic Update Rollback Desync)](#樂觀更新回滾不同步optimistic-rollback-desync-optimistic-update-rollback-desync)
- [重複提交競態（Double-Submit Race） (Double-Submit & Duplicate Mutation Race)](#重複提交競態double-submit-race-double-submit-duplicate-mutation-race)
- [舊版部署分塊載入錯誤（Chunk Load Error） (Stale Deployment Chunk Load Error)](#舊版部署分塊載入錯誤chunk-load-error-stale-deployment-chunk-load-error)
- [前進後退快取失效與恢復陷阱（bfcache Invalidation） (Back/Forward Cache (bfcache) Invalidation)](#前進後退快取失效與恢復陷阱bfcache-invalidation-backforward-cache-bfcache-invalidation)
- [游離 DOM 樹記憶體洩漏（Detached DOM Leak） (Detached DOM Tree Memory Leak)](#游離-dom-樹記憶體洩漏detached-dom-leak-detached-dom-tree-memory-leak)
- [阻塞捲動的非被動監聽器（Non-Passive Listeners） (Scroll-Blocking Non-Passive Listeners)](#阻塞捲動的非被動監聽器non-passive-listeners-scroll-blocking-non-passive-listeners)
- [輸入法組字邊界問題（IME `isComposing`） (IME Composition Edge Case (`isComposing`))](#輸入法組字邊界問題ime-iscomposing-ime-composition-edge-case-iscomposing)
- [行動裝置視埠高度陷阱（`100vh` vs `100dvh`） (Mobile Viewport Height Trap (`100vh` vs `100dvh`))](#行動裝置視埠高度陷阱100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh)
- [捲動穿透與背景捲動外溢（Scroll Chaining & Bleed） (Scroll Chaining & Background Scroll Bleed)](#捲動穿透與背景捲動外溢scroll-chaining-bleed-scroll-chaining-background-scroll-bleed)
- [主題與權限閃爍（Theme & Auth Flicker） (Theme & Auth Flicker (Client-Only Hydration Flash))](#主題與權限閃爍theme-auth-flicker-theme-auth-flicker-client-only-hydration-flash)
- [跨 Portal 合成事件冒泡洩漏（Portal Event Bubbling Leak） (Synthetic Event Bubbling Across Portals)](#跨-portal-合成事件冒泡洩漏portal-event-bubbling-leak-synthetic-event-bubbling-across-portals)
- [Div 湯與過度 ARIA 化（違反 ARIA 第一原則） (Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation))](#div-湯與過度-aria-化違反-aria-第一原則-div-soup-aria-over-engineering-first-rule-of-aria-violation)
- [第三方腳本主執行緒劫持與前端單點故障（Frontend SPOF） (Third-Party Script Main-Thread Hijacking & Frontend SPOF)](#第三方腳本主執行緒劫持與前端單點故障frontend-spof-third-party-script-main-thread-hijacking-frontend-spof)
- [物理方向 CSS 與譯文膨脹破版（i18n／RTL 邊界案例） (Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case))](#物理方向-css-與譯文膨脹破版i18nrtl-邊界案例-physical-css-text-expansion-breakage-i18nrtl-edge-case)

---

## 過期閉包（Stale Closure） (Stale Closure)

事件監聽器、計時器、WebSocket 回呼或 Effect 捕獲了前一次渲染時的舊狀態或屬性參考，導致後續執行時靜默使用過期資料的缺陷。

**Prompt 範例:**

```text
請檢查 `useAutoSave` 是否存在過期閉包（Stale Closure）：將 `setInterval` 回呼中直接讀取 `draftContent` 的寫法改為同步的 ref 或函式式更新器，避免自動存檔用初始快照覆蓋最新編輯內容。
```

**標籤:** `frontend` `state-management` `failure-mode`

**相關術語:** [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [請求取消（AbortController）](./state-and-data-fetching.md#請求取消abortcontroller-request-cancellation-abortcontroller) · [Effect 連鎖更新（Effect Cascade）](./failure-modes-and-anti-patterns.md#effect-連鎖更新effect-cascade-effect-cascade-render-effect-waterfall)

---

## 併發渲染畫面撕裂（Concurrent UI Tearing） (Concurrent UI Tearing)

在可中斷的併發渲染過程中，外部可變狀態於渲染中途被修改，導致同一個提交畫面中不同元件顯示出彼此矛盾的狀態版本。

**Prompt 範例:**

```text
請修正自訂狀態 Hook 的併發渲染畫面撕裂（Concurrent UI Tearing）：將手動的 `subscribe` 搭配 `useState` 改寫為 `useSyncExternalStore`，並提供快取的不可變快照與穩定的 `getServerSnapshot`。
```

**標籤:** `frontend` `concurrency` `failure-mode`

**相關術語:** [選擇性水合](./rendering-and-architecture.md#選擇性水合-selective-hydration) · [選擇器訂閱模式](./state-and-data-fetching.md#選擇器訂閱模式-selector-based-subscriptions) · [原子化狀態管理](./state-and-data-fetching.md#原子化狀態管理-atomic-state-management)

---

## Effect 連鎖更新（Effect Cascade） (Effect Cascade (Render-Effect Waterfall))

在 Effect 中同步衍生狀態或串接多次 `setState`，迫使框架跨越數個提交週期重複渲染，造成多餘重繪、短暫不一致畫面甚至無限迴圈的反模式。

**Prompt 範例:**

```text
請重構 `CheckoutForm` 以消除 Effect 連鎖更新（Effect Cascade）：移除用來同步 `subtotal`、`tax` 與 `isEligible` 的三個串聯 `useEffect`，改在渲染期間直接計算衍生狀態。
```

**標籤:** `frontend` `rendering` `anti-pattern`

**相關術語:** [衍生狀態](./state-and-data-fetching.md#衍生狀態-derived-state) · [過期閉包（Stale Closure）](./failure-modes-and-anti-patterns.md#過期閉包stale-closure-stale-closure) · [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization)

---

## 渲染內聯元件定義反模式（Inline Component Definition） (Inline Component Definition Anti-Pattern)

在父元件的渲染函式內部宣告子元件，導致每次渲染都產生新的函式參考，迫使框架整個卸載並重建子樹，進而遺失輸入焦點、內部狀態與 CSS 轉場效果。

**Prompt 範例:**

```text
請修復 `SettingsModal` 每次輸入就遺失焦點的問題：將定義在渲染函式內部的 `FieldRow` 元件提升至模組頂層（避免 Inline Component Definition），改以 props 傳入回呼以保留 DOM 節點識別。
```

**標籤:** `frontend` `rendering` `anti-pattern`

**相關術語:** [協調與鍵值比對（Reconciliation）](./rendering-and-architecture.md#協調與鍵值比對reconciliation-reconciliation-keyed-diffing) · [程式化焦點復原](./accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [記憶化](./performance.md#記憶化-memoization)

---

## Context 重繪爆炸半徑（Context Blast Radius） (Context Re-Render Blast Radius)

將互不相關或高頻變動的狀態（如游標座標、表單草稿與登入資訊）塞進單一未拆分的 Context Provider，導致任一欄位更新就觸發所有訂閱子樹全面重繪的反模式。

**Prompt 範例:**

```text
請縮小 `AppProvider` 的 Context 重繪爆炸半徑（Context Blast Radius）：將穩定的 dispatch 函式與高頻變動狀態拆分為獨立 Provider 並記憶化 value，或將 `activeTab` 等熱點欄位改用選擇器訂閱。
```

**標籤:** `frontend` `state-management` `anti-pattern`

**相關術語:** [選擇器訂閱模式](./state-and-data-fetching.md#選擇器訂閱模式-selector-based-subscriptions) · [原子化狀態管理](./state-and-data-fetching.md#原子化狀態管理-atomic-state-management) · [記憶化](./performance.md#記憶化-memoization)

---

## 殭屍子元件問題（Zombie Child Problem） (Zombie Child Problem)

在外部狀態訂閱中，當某筆實體遭刪除時，子元件的監聽器早於父元件將其卸載前先一步執行，導致子元件以過期 props 查詢已不存在的資料而拋出例外。

**Prompt 範例:**

```text
請為 `TaskCard` 的狀態選擇器防範殭屍子元件問題（Zombie Child Problem）：當刪除任務提交期間 `state.tasksById[props.taskId]` 已不存在時，安全回傳 `null` 而非直接存取 `task.title`。
```

**標籤:** `frontend` `state-management` `failure-mode`

**相關術語:** [正規化狀態結構](./state-and-data-fetching.md#正規化狀態結構-normalized-state-shape) · [選擇器訂閱模式](./state-and-data-fetching.md#選擇器訂閱模式-selector-based-subscriptions) · [併發渲染畫面撕裂（Concurrent UI Tearing）](./failure-modes-and-anti-patterns.md#併發渲染畫面撕裂concurrent-ui-tearing-concurrent-ui-tearing)

---

## 樂觀更新回滾不同步（Optimistic Rollback Desync） (Optimistic Update Rollback Desync)

當多個樂觀更新併發重疊且先發出的請求失敗時，若直接還原請求前的整份狀態快照，會意外覆蓋後續已成功的合法變更或殘留幽靈暫時 ID。

**Prompt 範例:**

```text
請修復 `useToggleBookmark` 的樂觀更新回滾不同步（Optimistic Rollback Desync）：改以項目 ID 追蹤單筆變更並套用精準反向補丁或於 settle 時重新驗證快取，不要直接覆寫整份舊清單快照。
```

**標籤:** `frontend` `state-management` `failure-mode`

**相關術語:** [樂觀 UI](./performance.md#樂觀-ui-optimistic-ui) · [重複提交競態（Double-Submit Race）](./failure-modes-and-anti-patterns.md#重複提交競態double-submit-race-double-submit-duplicate-mutation-race) · [冪等性](../backend/api-design.md#冪等性-idempotency) · [樂觀更新回滾錯愕](../ui-ux/failure-modes-and-anti-patterns.md#樂觀更新回滾錯愕-optimistic-rollback-disorientation) · [樂觀鎖](../backend/database-modeling.md#樂觀鎖-optimistic-locking)

---

## 重複提交競態（Double-Submit Race） (Double-Submit & Duplicate Mutation Race)

快速連點、長按 Enter 鍵或不穩網路重試在非同步狀態尚未停用按鈕前就送出多筆非冪等請求，導致重複建立訂單或重複扣款的競態缺陷。

**Prompt 範例:**

```text
請在結帳按鈕防範重複提交競態（Double-Submit Race）：在呼叫 `submitOrder` 前先以同步 ref 鎖定送出狀態、為每次嘗試附上穩定的 `Idempotency-Key` 標頭，並以 `aria-disabled="true"` 保留鍵盤焦點。
```

**標籤:** `frontend` `concurrency` `failure-mode`

**相關術語:** [冪等性](../backend/api-design.md#冪等性-idempotency) · [樂觀更新回滾不同步（Optimistic Rollback Desync）](./failure-modes-and-anti-patterns.md#樂觀更新回滾不同步optimistic-rollback-desync-optimistic-update-rollback-desync) · [UI 狀態機](./state-and-data-fetching.md#ui-狀態機-ui-state-machine) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing) · [無說明停用按鈕之謎](../ui-ux/failure-modes-and-anti-patterns.md#無說明停用按鈕之謎-disabled-control-without-explanation)

---

## 舊版部署分塊載入錯誤（Chunk Load Error） (Stale Deployment Chunk Load Error)

新版本部署並替換內容雜湊檔名後，仍開啟舊分頁的使用者觸發延遲載入路由，向已失效的舊 JS 分塊發出請求而收到 404 或 HTML 回退回應，導致頁面導覽崩潰。

**Prompt 範例:**

```text
請為舊版部署分塊載入錯誤（Chunk Load Error）加入有上限的自動恢復機制：在路由 Error Boundary 攔截動態 import 失敗，透過 `sessionStorage` 限制單次工作階段最多自動重整一次，若仍失敗則顯示手動重新整理提示。
```

**標籤:** `frontend` `bundling` `failure-mode`

**相關術語:** [程式碼分割](./performance.md#程式碼分割-code-splitting) · [錯誤邊界](./rendering-and-architecture.md#錯誤邊界-error-boundary) · [Suspense 邊界](./rendering-and-architecture.md#suspense-邊界-suspense-boundary) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment) · [不可向後相容的回滾（結構與版本偏移）](../devops/failure-modes-and-anti-patterns.md#不可向後相容的回滾結構與版本偏移-non-backward-compatible-rollback-schema-version-skew)

---

## 前進後退快取失效與恢復陷阱（bfcache Invalidation） (Back/Forward Cache (bfcache) Invalidation)

綁定 `unload` 事件、未關閉的 WebSocket／IndexedDB 交易或 `Cache-Control: no-store` 會導致瀏覽器無法啟用即時前進後退快取（bfcache）；而從 bfcache 恢復時不會重觸 `load`，可能喚醒過期的認證與計時器狀態。

**Prompt 範例:**

```text
請讓儀表板相容瀏覽器 bfcache：將 `unload` 改為 `pagehide` 並在離開時關閉 WebSocket，同時監聽 `pageshow` 檢查 `event.persisted`，在快取恢復時重新驗證登入狀態並重連。
```

**標籤:** `frontend` `browser` `edge-case`

**相關術語:** [高韌性 WebSocket 客戶端](./state-and-data-fetching.md#高韌性-websocket-客戶端-resilient-websocket-client) · [IndexedDB 本地持久化](./state-and-data-fetching.md#indexeddb-本地持久化-indexeddb-local-persistence) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [預測式返回導覽](../ui-ux/interaction-patterns.md#預測式返回導覽-predictive-back-navigation) · [跨站側通道資訊洩漏（XS-Leaks）](../security/failure-modes-and-anti-patterns.md#跨站側通道資訊洩漏xs-leaks-cross-site-leaks-xs-leaks)

---

## 游離 DOM 樹記憶體洩漏（Detached DOM Leak） (Detached DOM Tree Memory Leak)

DOM 節點雖已從文件移除，卻仍被全域 `Map`、閉包或未釋放的第三方圖表／編輯器實例持有參考，導致整棵游離子樹無法被垃圾回收的記憶體洩漏。

**Prompt 範例:**

```text
請修復 `ChartWidget` 的游離 DOM 樹記憶體洩漏（Detached DOM Leak）：將模組層級的 `Map<HTMLElement, Chart>` 快取改為 `WeakMap`，並在清理階段呼叫 `chart.dispose()` 讓卸載的 canvas 節點得以回收。
```

**標籤:** `frontend` `memory` `failure-mode`

**相關術語:** [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [記憶體與資源洩漏測試](../testing/reliability-and-test-quality.md#記憶體與資源洩漏測試-memory-resource-leak-testing) · [未等待非同步與開啟控制碼洩漏](../testing/failure-modes-and-anti-patterns.md#未等待非同步與開啟控制碼洩漏-unawaited-async-open-handle-leak)

---

## 阻塞捲動的非被動監聽器（Non-Passive Listeners） (Scroll-Blocking Non-Passive Listeners)

註冊 `touchstart`、`touchmove` 或 `wheel` 監聽器時未標註 `{ passive: true }`，迫使瀏覽器合成執行緒必須等待主執行緒確認是否呼叫 `preventDefault()` 才能開始捲動，造成明顯卡頓。

**Prompt 範例:**

```text
請全面檢查 `InfiniteCarousel` 中的 `wheel` 與 `touchstart` 監聽器：凡不需呼叫 `preventDefault()` 者皆加上 `{ passive: true }`，並改用 CSS `touch-action: pan-y` 取代以 JavaScript 攔截觸控事件。
```

**標籤:** `frontend` `events` `failure-mode`

**相關術語:** [互動至下次繪製（INP）優化](./performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [排版抖動](./performance.md#排版抖動-layout-thrashing) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [捲動劫持與捲動陷阱](../ui-ux/failure-modes-and-anti-patterns.md#捲動劫持與捲動陷阱-scroll-jacking-scroll-trapping)

---

## 輸入法組字邊界問題（IME `isComposing`） (IME Composition Edge Case (`isComposing`))

在 `keydown` 處理 `Enter` 或 `Backspace` 時未檢查 `event.isComposing`（與 Safari 的 `keyCode === 229` 差異），導致中日韓使用者按 Enter 選字確認時意外送出表單、發出未完成訊息或誤刪標籤。

**Prompt 範例:**

```text
請修復 `ChatComposer` 的輸入法組字邊界問題（IME Composition）：在 `Enter` 送出的 `keydown` 處理函式開頭加入 `if (event.nativeEvent.isComposing || event.keyCode === 229) return;`，確保中／日文輸入法選字確認不會誤送半成品訊息。
```

**標籤:** `frontend` `i18n` `edge-case`

**相關術語:** [作用域受控的鍵盤快捷鍵](./accessibility-engineering.md#作用域受控的鍵盤快捷鍵-scoped-keyboard-shortcuts) · [受控與非受控表單輸入](./state-and-data-fetching.md#受控與非受控表單輸入-controlled-vs-uncontrolled-inputs) · [極端邊界介面壓力測試](../ui-ux/information-architecture-and-systems.md#極端邊界介面壓力測試-edge-case-ui-stress-testing) · [Unicode 與語系邊界測試](../testing/failure-modes-and-anti-patterns.md#unicode-與語系邊界測試-unicode-locale-edge-case-testing)

---

## 行動裝置視埠高度陷阱（`100vh` vs `100dvh`） (Mobile Viewport Height Trap (`100vh` vs `100dvh`))

在行動瀏覽器使用 `100vh` 會把動態網址列、底部工具列與虛擬鍵盤排除在外，導致底部固定按鈕或聊天輸入框遭裁切；應搭配 `100dvh`/`100svh`、`env(safe-area-inset-bottom)` 與 `visualViewport` API 處理。

**Prompt 範例:**

```text
請修復全螢幕抽屜在 iOS Safari 底部按鈕被裁切的問題：將 `height: 100vh` 改為 `min-height: 100dvh`、補上 `padding-bottom: env(safe-area-inset-bottom)`，並確保網址列收合時不產生版面跳動。
```

**標籤:** `frontend` `layout` `edge-case`

**相關術語:** [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [捲動穿透與背景捲動外溢（Scroll Chaining & Bleed）](./failure-modes-and-anti-patterns.md#捲動穿透與背景捲動外溢scroll-chaining-bleed-scroll-chaining-background-scroll-bleed) · [極端邊界介面壓力測試](../ui-ux/information-architecture-and-systems.md#極端邊界介面壓力測試-edge-case-ui-stress-testing) · [固定導覽列與懸浮元件遮擋](../ui-ux/failure-modes-and-anti-patterns.md#固定導覽列與懸浮元件遮擋-sticky-fixed-chrome-obstruction) · [安全區域內距](../ui-ux/visual-hierarchy-and-layout.md#安全區域內距-safe-area-insets)

---

## 捲動穿透與背景捲動外溢（Scroll Chaining & Bleed） (Scroll Chaining & Background Scroll Bleed)

在彈窗、抽屜或下拉選單捲動至頂部或底部時，慣性捲動繼續傳遞並捲動底層頁面；若直接隱藏 `body` 捲軸又常引發水平版面位移。

**Prompt 範例:**

```text
請解決 `FilterDrawer` 的捲動穿透與背景捲動外溢（Scroll Chaining）：在內部捲動區域加上 `overscroll-behavior: contain`，並搭配 `scrollbar-gutter: stable` 鎖定背景捲動而不造成頁面水平跳動。
```

**標籤:** `frontend` `layout` `edge-case`

**相關術語:** [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [行動裝置視埠高度陷阱（`100vh` vs `100dvh`）](./failure-modes-and-anti-patterns.md#行動裝置視埠高度陷阱100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh) · [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [彈窗疊彈窗反模式](../ui-ux/failure-modes-and-anti-patterns.md#彈窗疊彈窗反模式-modal-stacking-modal-on-modal) · [工作表停靠點（可調高度底部工作表）](../ui-ux/interaction-patterns.md#工作表停靠點可調高度底部工作表-sheet-detents-resizable-bottom-sheets)

---

## 主題與權限閃爍（Theme & Auth Flicker） (Theme & Auth Flicker (Client-Only Hydration Flash))

因深色模式偏好（`localStorage`）或登入權限重導僅在客戶端初次繪製後才執行，導致畫面短暫閃出錯誤佈景主題或洩漏受保護頁面的外框 UI。

**Prompt 範例:**

```text
請消除深色模式主題閃爍與權限頁閃現（Theme & Auth Flicker）：在 `<head>` 放入極小的同步阻斷腳本於首次繪製前設定 `data-theme` 與 `color-scheme`，並將未登入重導移至伺服器中介軟體而非客戶端 `useEffect`。
```

**標籤:** `frontend` `ssr` `failure-mode`

**相關術語:** [水合](./rendering-and-architecture.md#水合-hydration) · [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [載入狀態閃爍（轉圈快閃）](../ui-ux/failure-modes-and-anti-patterns.md#載入狀態閃爍轉圈快閃-loading-state-flicker-flash-of-spinner) · [動態色彩與色階調色盤](../ui-ux/information-architecture-and-systems.md#動態色彩與色階調色盤-dynamic-color-tonal-palettes) · [Cookie 前綴強化（`__Host-` 與 `__Secure-`）](../security/web-and-api-defense.md#cookie-前綴強化host--與-secure--cookie-prefixes-host--secure-)

---

## 跨 Portal 合成事件冒泡洩漏（Portal Event Bubbling Leak） (Synthetic Event Bubbling Across Portals)

即使彈窗或浮層已透過 Portal 渲染到 `document.body`，框架的合成事件仍會沿著虛擬元件樹向上冒泡，意外觸發外層卡片點擊跳轉或關閉監聽器的邊界陷阱。

**Prompt 範例:**

```text
請修復點擊透過 Portal 渲染的 `ConfirmDeleteDialog` 卻誤觸父層 `ProjectCard` 跳轉的問題：在對話框根節點阻斷合成事件冒泡，或將 Portal 移出卡片的 `onClick` 容器。
```

**標籤:** `frontend` `events` `edge-case`

**相關術語:** [傳送門渲染（Portal）](./rendering-and-architecture.md#傳送門渲染portal-portal-rendering) · [堆疊上下文隔離](./rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [連鎖氣泡彈窗陷阱](../ui-ux/failure-modes-and-anti-patterns.md#連鎖氣泡彈窗陷阱-cascading-popover-trap)

---

## Div 湯與過度 ARIA 化（違反 ARIA 第一原則） (Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation))

以 `<div onClick>` 搭配手寫 `role` 與 `tabIndex` 重造原生互動元件卻遺漏鍵盤與表單語意，或濫用 `role="application"`，反而破壞螢幕閱讀器與鍵盤操作的無障礙反模式。

**Prompt 範例:**

```text
請重構 `ActionMenu` 以消除 Div 湯與過度 ARIA 化（First Rule of ARIA Violation）：將所有 `<div role="button" onClick>` 替換為原生 `<button type="button">` 或 `<a href>`，移除多餘的 `tabIndex={0}`，僅保留 `aria-expanded` 等必要狀態屬性。
```

**標籤:** `frontend` `accessibility` `anti-pattern`

**相關術語:** [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [展開與折疊語意（Disclosure Semantics）](./accessibility-engineering.md#展開與折疊語意disclosure-semantics-disclosure-accordion-semantics) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing) · [錯誤可供性](../ui-ux/failure-modes-and-anti-patterns.md#錯誤可供性-false-affordance)

---

## 第三方腳本主執行緒劫持與前端單點故障（Frontend SPOF） (Third-Party Script Main-Thread Hijacking & Frontend SPOF)

未隔離或同步載入的第三方腳本（分析工具、客服視窗、A/B 測試）在廠商斷線時拖垮整頁載入、長時間霸佔主執行緒，甚至擅自修改 DOM 導致水合失敗的線上失效模式。

**Prompt 範例:**

```text
請消除客服視窗與分析腳本造成的前端單點故障（Frontend SPOF）：改在水合完成後非同步載入或以輕量外觀元件（Facade）延遲啟動，盡可能將追蹤腳本隔離至 Web Worker，並以 CSP 與 SRI 限制來源。
```

**標籤:** `frontend` `performance` `failure-mode`

**相關術語:** [Web Worker 分流](./performance.md#web-worker-分流-web-worker-offloading) · [搭配 Nonce 的內容安全政策（CSP）](../security/web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [子資源完整性（SRI）](../security/web-and-api-defense.md#子資源完整性sri-subresource-integrity-sri) · [DOM 覆寫攻擊（DOM Clobbering）](../security/failure-modes-and-anti-patterns.md#dom-覆寫攻擊dom-clobbering-dom-clobbering)

---

## 物理方向 CSS 與譯文膨脹破版（i18n／RTL 邊界案例） (Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case))

寫死物理方向屬性（如 `margin-left`、`text-align: right`）與固定寬度按鈕，導致在阿拉伯文等 RTL 語系鏡像錯位，或在德文、芬蘭文譯文膨脹 30–50% 時發生溢位與文字裁切。

**Prompt 範例:**

```text
請強化 `PricingCard` 以避免多語系與 RTL 破版：將物理屬性 `margin-left`/`padding-right`/`border-left` 全面改為 CSS 邏輯屬性（`margin-inline-start`、`padding-inline-end`），移除按鈕固定像素寬度，並以偽在地化與 `dir="rtl"` 驗證。
```

**標籤:** `frontend` `i18n` `edge-case`

**相關術語:** [CSS 層疊圖層（Cascade Layers）](./rendering-and-architecture.md#css-層疊圖層cascade-layers-css-cascade-layers) · [CSS 侷限化（Containment）](./rendering-and-architecture.md#css-侷限化containment-css-containment) · [極端邊界介面壓力測試](../ui-ux/information-architecture-and-systems.md#極端邊界介面壓力測試-edge-case-ui-stress-testing) · [RTL 與雙向文字排版破版](../ui-ux/failure-modes-and-anti-patterns.md#rtl-與雙向文字排版破版-rtl-bidirectional-bidi-layout-breakage) · [Unicode 與語系邊界測試](../testing/failure-modes-and-anti-patterns.md#unicode-與語系邊界測試-unicode-locale-edge-case-testing) · [動態字級與自適應重排](../ui-ux/visual-hierarchy-and-layout.md#動態字級與自適應重排-dynamic-type-reflow-scaling)
