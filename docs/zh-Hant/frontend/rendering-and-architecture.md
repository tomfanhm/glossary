---
title: "渲染機制與前端架構"
domain: frontend
topic: rendering-and-architecture
lang: zh-Hant
tags:
  - frontend
  - rendering-and-architecture
---

[← 返回詞彙表索引](../README.md) · [English](../../en/frontend/rendering-and-architecture.md) | **繁體中文** | [日本語](../../ja/frontend/rendering-and-architecture.md)

# 渲染機制與前端架構

> **前端工程** — 決定前端可維護性與渲染效能的現代渲染模型、水合策略、元件組合模式，以及 CSS 與 DOM 隔離機制。

## 本頁術語

- [水合 (Hydration)](#水合-hydration)
- [選擇性水合 (Selective Hydration)](#選擇性水合-selective-hydration)
- [串流伺服器端渲染（Streaming SSR） (Streaming SSR)](#串流伺服器端渲染streaming-ssr-streaming-ssr)
- [群島架構 (Islands Architecture)](#群島架構-islands-architecture)
- [伺服器元件（Server Components） (Server Components)](#伺服器元件server-components-server-components)
- [協調與鍵值比對（Reconciliation） (Reconciliation & Keyed Diffing)](#協調與鍵值比對reconciliation-reconciliation-keyed-diffing)
- [傳送門渲染（Portal） (Portal Rendering)](#傳送門渲染portal-portal-rendering)
- [錯誤邊界 (Error Boundary)](#錯誤邊界-error-boundary)
- [Suspense 邊界 (Suspense Boundary)](#suspense-邊界-suspense-boundary)
- [複合元件模式 (Compound Components)](#複合元件模式-compound-components)
- [無頭元件模式 (Headless Component Pattern)](#無頭元件模式-headless-component-pattern)
- [Shadow DOM 封裝 (Shadow DOM Encapsulation)](#shadow-dom-封裝-shadow-dom-encapsulation)
- [堆疊上下文隔離 (Stacking Context Isolation)](#堆疊上下文隔離-stacking-context-isolation)
- [CSS 侷限化（Containment） (CSS Containment)](#css-侷限化containment-css-containment)
- [容器查詢（Container Queries） (Container Queries)](#容器查詢container-queries-container-queries)
- [CSS 層疊圖層（Cascade Layers） (CSS Cascade Layers)](#css-層疊圖層cascade-layers-css-cascade-layers)
- [View Transitions API](#view-transitions-api)
- [Intersection Observer](#intersection-observer)
- [Resize Observer](#resize-observer)
- [Mutation Observer](#mutation-observer)
- [漸進式水合（Progressive Hydration） (Progressive Hydration)](#漸進式水合progressive-hydration-progressive-hydration)
- [可恢復性渲染（Resumability） (Resumability)](#可恢復性渲染resumability-resumability)
- [增量靜態生成（ISR） (Incremental Static Regeneration (ISR))](#增量靜態生成isr-incremental-static-regeneration-isr)
- [關鍵渲染路徑與阻塞渲染控制 (Critical Rendering Path & Render-Blocking Control)](#關鍵渲染路徑與阻塞渲染控制-critical-rendering-path-render-blocking-control)
- [Render Props（控制反轉模式） (Render Props (Inversion of Control))](#render-props控制反轉模式-render-props-inversion-of-control)
- [Service Worker 快取策略 (Service Worker Caching Strategies)](#service-worker-快取策略-service-worker-caching-strategies)

---

## 水合 (Hydration)

在瀏覽器端將事件監聽器與框架狀態接軌至伺服器預先渲染的 HTML 上，同時避免重建 DOM 或產生前後端標記不一致（hydration mismatch）。

**Prompt 範例:**

```text
請修復 `<Timestamp>` 的水合不一致（Hydration mismatch）：伺服器端先渲染固定的 ISO 日期，待客戶端掛載完成後再轉成使用者本地時區，不要全域關閉警告。
```

**標籤:** `frontend` `ssr` `rendering`

**相關術語:** [選擇性水合](./rendering-and-architecture.md#選擇性水合-selective-hydration) · [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [群島架構](./rendering-and-architecture.md#群島架構-islands-architecture) · [搭配 Nonce 的內容安全政策（CSP）](../security/web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces)

---

## 選擇性水合 (Selective Hydration)

將包裹在 Suspense 邊界內的獨立子樹以非阻塞方式分段水合，並在使用者點擊特定區域時自動優先水合該子樹。

**Prompt 範例:**

```text
請將互動留言抽屜與相關文章側欄分別包裹在獨立的 `<Suspense>` 邊界中，讓選擇性水合（Selective Hydration）確保使用者在重型元件完成前就能操作導覽列。
```

**標籤:** `frontend` `ssr` `concurrency`

**相關術語:** [水合](./rendering-and-architecture.md#水合-hydration) · [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [Suspense 邊界](./rendering-and-architecture.md#suspense-邊界-suspense-boundary)

---

## 串流伺服器端渲染（Streaming SSR） (Streaming SSR)

透過分段 HTTP 回應先將頁面外殼 HTML 立即送達瀏覽器，待較慢的資料查詢完成後再非同步串流補上對應區塊，顯著降低 TTFB。

**Prompt 範例:**

```text
請將商品詳情頁改為串流 SSR（Streaming SSR）：先立即輸出頁首、商品圖集與價格，並將個人化推薦區塊放進 `<Suspense>` 內串流載入。
```

**標籤:** `frontend` `ssr` `loading`

**相關術語:** [水合](./rendering-and-architecture.md#水合-hydration) · [選擇性水合](./rendering-and-architecture.md#選擇性水合-selective-hydration) · [Suspense 邊界](./rendering-and-architecture.md#suspense-邊界-suspense-boundary) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [常數記憶體串流 I/O](../backend/concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io)

---

## 群島架構 (Islands Architecture)

頁面主體以零 JavaScript 的靜態 HTML 輸出，僅針對個別互動元件（「島嶼」）依載入、閒置或進入可視範圍等條件獨立水合。

**Prompt 範例:**

```text
請以群島架構（Islands Architecture）規劃文件站：正文與版面維持純靜態 HTML，只針對互動式定價計算器在進入可視範圍時進行水合。
```

**標籤:** `frontend` `architecture` `performance`

**相關術語:** [水合](./rendering-and-architecture.md#水合-hydration) · [程式碼分割](./performance.md#程式碼分割-code-splitting)

---

## 伺服器元件（Server Components） (Server Components)

僅在伺服器端執行的元件，可直接存取資料庫或大型解析器，並將序列化後的 UI 樹傳給瀏覽器，而不將其相依套件打包進前端 JS。

**Prompt 範例:**

```text
請將 Markdown 解析器與語法高亮留在伺服器元件（Server Component）內，並把 `'use client'` 邊界下推到僅包含「複製程式碼」按鈕，避免把高亮套件打包給瀏覽器。
```

**標籤:** `frontend` `architecture` `bundling`

**相關術語:** [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [程式碼分割](./performance.md#程式碼分割-code-splitting) · [Suspense 邊界](./rendering-and-architecture.md#suspense-邊界-suspense-boundary) · [前端專屬後端（BFF）](../backend/api-design.md#前端專屬後端bff-backend-for-frontend-bff)

---

## 協調與鍵值比對（Reconciliation） (Reconciliation & Keyed Diffing)

框架透過穩定的 `key` 屬性在前後次渲染間比對節點，以保留 DOM 焦點與元件內部狀態，或在需要時藉由變更 `key` 乾淨重設整個子樹狀態。

**Prompt 範例:**

```text
請將可拖曳排序清單中的陣列索引 key 換成穩定的 `item.id` 以保留輸入框焦點，並為編輯表單加上 `key={selectedUserId}` 讓切換對象時自動重設草稿狀態。
```

**標籤:** `frontend` `rendering` `state-management`

**相關術語:** [記憶化](./performance.md#記憶化-memoization) · [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [結構化快照測試](../testing/boundary-and-contract-testing.md#結構化快照測試-structural-snapshot-testing)

---

## 傳送門渲染（Portal） (Portal Rendering)

將元件的 DOM 子樹掛載到外部容器（如 `document.body`），藉此脫離父層 `overflow: hidden` 裁切或堆疊上下文限制，同時保留框架的 Context 與事件傳遞。

**Prompt 範例:**

```text
請透過 Portal 將表格列的操作選單渲染到專屬的 `#overlay-root` 容器中，避免被可捲動表格的 `overflow: hidden` 裁切。
```

**標籤:** `frontend` `dom` `layout`

**相關術語:** [堆疊上下文隔離](./rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation)

---

## 錯誤邊界 (Error Boundary)

攔截子元件樹在渲染階段拋出的執行期錯誤、上報遙測紀錄並顯示局部降級畫面與重試按鈕，防止單一模組崩潰導致整頁白屏。

**Prompt 範例:**

```text
請為儀表板中的每個卡片小工具包上獨立的錯誤邊界（Error Boundary），提供精簡的重試卡片與錯誤上報，確保單一圖表資料異常不會讓整個儀表板白屏。
```

**標籤:** `frontend` `resilience` `architecture`

**相關術語:** [Suspense 邊界](./rendering-and-architecture.md#suspense-邊界-suspense-boundary) · [可行動錯誤狀態](../ui-ux/interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [靜默失敗](../ui-ux/failure-modes-and-anti-patterns.md#靜默失敗-silent-failure) · [部分失敗與降級狀態介面](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗與降級狀態介面-partial-failure-degraded-state-ui)

---

## Suspense 邊界 (Suspense Boundary)

以宣告式協調非同步程式碼分割模組或資料請求的載入過渡畫面，將相關區塊一併呈現，避免畫面上同時出現零散跳動的載入圖示。

**Prompt 範例:**

```text
請將個人資料頁首與簡介放在同一個 `<Suspense>` 邊界搭配骨架屏，動態消息則放在獨立的邊界內，讓基本資料無需等待動態查詢就能立即顯示。
```

**標籤:** `frontend` `async-ui` `rendering`

**相關術語:** [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [選擇性水合](./rendering-and-architecture.md#選擇性水合-selective-hydration) · [錯誤邊界](./rendering-and-architecture.md#錯誤邊界-error-boundary) · [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) · [載入狀態閃爍（轉圈快閃）](../ui-ux/failure-modes-and-anti-patterns.md#載入狀態閃爍轉圈快閃-loading-state-flicker-flash-of-spinner)

---

## 複合元件模式 (Compound Components)

由父容器透過 Context 隱含共享狀態給多個可自由組合的子元件（如 `<Tabs.List>`、`<Tabs.Trigger>`、`<Tabs.Panel>`），取代龐大且僵化的設定 props。

**Prompt 範例:**

```text
請將 `<Accordion>` 從傳入 `items` 設定陣列重構為複合元件模式（`<Accordion>`、`<Accordion.Item>`、`<Accordion.Trigger>`、`<Accordion.Content>`），並以 Context 共享展開狀態。
```

**標籤:** `frontend` `component-design` `architecture`

**相關術語:** [無頭元件模式](./rendering-and-architecture.md#無頭元件模式-headless-component-pattern) · [脆弱測試](../testing/failure-modes-and-anti-patterns.md#脆弱測試-fragile-test)

---

## 無頭元件模式 (Headless Component Pattern)

將複雜的 UI 狀態管理、鍵盤導覽與 ARIA 屬性抽離成不綁定樣式的 Hook 或基礎元件，讓使用端能完全掌控 HTML 結構與視覺風格。

**Prompt 範例:**

```text
請將下拉搜尋框的篩選邏輯、鍵盤選取與 ARIA 屬性產生器抽離為無頭 Hook `useCombobox`，讓頂部搜尋列與指令面板能各自渲染完全不同的外觀。
```

**標籤:** `frontend` `component-design` `accessibility`

**相關術語:** [複合元件模式](./rendering-and-architecture.md#複合元件模式-compound-components) · [皮下測試](../testing/test-architecture.md#皮下測試-subcutaneous-test) · [謙卑物件模式](../testing/test-architecture.md#謙卑物件模式-humble-object-pattern)

---

## Shadow DOM 封裝 (Shadow DOM Encapsulation)

將隔離的影子 DOM 樹掛載到自訂元素上，阻隔宿主頁面的全域 CSS 滲透，同時防止嵌入式小工具的樣式汙染宿主網站。

**Prompt 範例:**

```text
請將可嵌入的客服聊天小工具封裝為 Web Component，使用 open Shadow DOM 與 `adoptedStyleSheets`，確保宿主網站的 CSS reset 絕不會破壞小工具版面。
```

**標籤:** `frontend` `web-components` `isolation`

**相關術語:** [CSS 層疊圖層（Cascade Layers）](./rendering-and-architecture.md#css-層疊圖層cascade-layers-css-cascade-layers) · [堆疊上下文隔離](./rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [防範 DOM XSS 的 Trusted Types API](../security/web-and-api-defense.md#防範-dom-xss-的-trusted-types-api-trusted-types-api-for-dom-xss-prevention)

---

## 堆疊上下文隔離 (Stacking Context Isolation)

利用 `isolation: isolate` 建立獨立且可預測的 `z-index` 邊界，防止元件內部圖層意外穿透並覆蓋外部的彈窗、浮層或黏性導覽列。

**Prompt 範例:**

```text
請在 `<Card>` 根容器加上 `isolation: isolate`，確保內部的徽章（`z-index: 10`）作用域僅限卡片內，不會蓋過全域黏性導覽列。
```

**標籤:** `frontend` `css` `layout`

**相關術語:** [傳送門渲染（Portal）](./rendering-and-architecture.md#傳送門渲染portal-portal-rendering) · [CSS 侷限化（Containment）](./rendering-and-architecture.md#css-侷限化containment-css-containment) · [連鎖氣泡彈窗陷阱](../ui-ux/failure-modes-and-anti-patterns.md#連鎖氣泡彈窗陷阱-cascading-popover-trap) · [色調海拔與表面容器階層](../ui-ux/visual-hierarchy-and-layout.md#色調海拔與表面容器階層-tonal-elevation-surface-container-roles)

---

## CSS 侷限化（Containment） (CSS Containment)

透過 CSS `contain` 屬性（`layout`、`paint`、`style`、`size`）向瀏覽器保證子樹內部變動不會影響頁面其他區域，縮小重排與重繪範圍。

**Prompt 範例:**

```text
請為每個即時股價資訊卡片加上 `contain: layout paint`，讓高頻率的價格文字更新只重繪單一卡片，不會觸發整張網格的版面重算。
```

**標籤:** `frontend` `css` `browser-engine`

**相關術語:** [內容可見性優化](./performance.md#內容可見性優化-content-visibility) · [堆疊上下文隔離](./rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [排版抖動](./performance.md#排版抖動-layout-thrashing)

---

## 容器查詢（Container Queries） (Container Queries)

以 `@container` 依據元件最近 `container-type: inline-size` 父容器的尺寸調整樣式，而非依賴整個視窗寬度，讓元件能跨版面真正複用。

**Prompt 範例:**

```text
請用 CSS 容器查詢（`container-type: inline-size` 與 `@container (min-width: 360px)`）重構 `<ProductCard>`，讓它在側欄或主網格中都能依容器寬度自動切換直式與橫式排版。
```

**標籤:** `frontend` `css` `responsive-design`

**相關術語:** [CSS 侷限化（Containment）](./rendering-and-architecture.md#css-侷限化containment-css-containment) · [內容優先級重排](../ui-ux/visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [便當盒網格](../ui-ux/visual-hierarchy-and-layout.md#便當盒網格-bento-grid) · [視窗尺寸分級（自適應斷點）](../ui-ux/information-architecture-and-systems.md#視窗尺寸分級自適應斷點-window-size-classes-adaptive-breakpoints) · [動態字級與自適應重排](../ui-ux/visual-hierarchy-and-layout.md#動態字級與自適應重排-dynamic-type-reflow-scaling) · [輔助窗格標準版面](../ui-ux/visual-hierarchy-and-layout.md#輔助窗格標準版面-supporting-pane-canonical-layout)

---

## CSS 層疊圖層（Cascade Layers） (CSS Cascade Layers)

透過 `@layer reset, tokens, base, components, utilities;` 明確宣告樣式優先階層，無需仰賴 `!important` 或權重疊加即可確保覆寫順序一致。

**Prompt 範例:**

```text
請在全域 CSS 入口使用 `@layer reset, third-party, base, components, utilities;` 分層，並將第三方套件樣式包進 `@layer third-party`，確保設計系統的 utility 類別能穩定覆寫。
```

**標籤:** `frontend` `css` `architecture`

**相關術語:** [Shadow DOM 封裝](./rendering-and-architecture.md#shadow-dom-封裝-shadow-dom-encapsulation) · [設計代幣（設計變數）](../ui-ux/information-architecture-and-systems.md#設計代幣設計變數-design-tokens)

---

## View Transitions API

瀏覽器原生的 `document.startViewTransition()` API，能擷取 DOM 變更前後快照，在狀態切換或頁面導覽時流暢過渡共享元素。

**Prompt 範例:**

```text
請以 View Transitions API 強化圖庫進入詳情頁的轉場：為點擊的縮圖與詳情主圖指定相同的 `view-transition-name`，並在瀏覽器不支援時優雅降級為直接切換。
```

**標籤:** `frontend` `animation` `browser-api`

**相關術語:** [GPU 合成層動畫](./performance.md#gpu-合成層動畫-gpu-composited-animations) · [微互動](../ui-ux/interaction-patterns.md#微互動-micro-interaction) · [空間連續性](../ui-ux/interaction-patterns.md#空間連續性-spatial-continuity) · [容器變形轉場](../ui-ux/interaction-patterns.md#容器變形轉場-container-transform-transition) · [共享軸線轉場](../ui-ux/interaction-patterns.md#共享軸線轉場-shared-axis-transition) · [預測式返回導覽](../ui-ux/interaction-patterns.md#預測式返回導覽-predictive-back-navigation)

---

## Intersection Observer

非同步偵測元素進出視窗或指定捲動容器的瀏覽器原生 API，無需在主執行緒輪詢 `scroll` 事件與幾何屬性，適用於無限捲動、延遲載入與曝光追蹤。

**Prompt 範例:**

```text
請在清單底部的哨兵元素上使用 `IntersectionObserver`（設定 `rootMargin: '200px 0px'`），在使用者滑到底前預先載入下一頁游標資料，並在卸載時呼叫 `disconnect()`。
```

**標籤:** `frontend` `browser-api` `performance`

**相關術語:** [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [推測性預取](./performance.md#推測性預取-speculative-prefetching) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup)

---

## Resize Observer

監聽單一 DOM 元素尺寸變化的瀏覽器 API，即使尺寸變動來自側欄收合或動態內容（而非視窗縮放）也能精準通知，避免強制重排。

**Prompt 範例:**

```text
請在圖表外層容器掛載 `ResizeObserver`，當側欄收合導致寬度改變時直接讀取 `entry.contentRect` 重設畫布尺寸，不要呼叫 `getBoundingClientRect()`。
```

**標籤:** `frontend` `browser-api` `layout`

**相關術語:** [排版抖動](./performance.md#排版抖動-layout-thrashing) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [視窗尺寸分級（自適應斷點）](../ui-ux/information-architecture-and-systems.md#視窗尺寸分級自適應斷點-window-size-classes-adaptive-breakpoints)

---

## Mutation Observer

以微任務批次監聽 DOM 子樹的屬性、子節點或文字變動的瀏覽器 API，常用於整合無法直接控制的第三方腳本、主題切換或富文本編輯器。

**Prompt 範例:**

```text
請在 `document.documentElement` 上建立精確範圍的 `MutationObserver`（僅監聽 `attributes: true` 與 `attributeFilter: ['data-theme']`），在宿主切換主題時同步更新嵌入式圖表配色。
```

**標籤:** `frontend` `browser-api` `dom`

**相關術語:** [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [Shadow DOM 封裝](./rendering-and-architecture.md#shadow-dom-封裝-shadow-dom-encapsulation)

---

## 漸進式水合（Progressive Hydration） (Progressive Hydration)

不一次性水合整棵 DOM 樹，而是依優先順序分批水合伺服器渲染的 HTML：先啟用首屏關鍵互動元件，將次要區塊延後至進入可視範圍、瀏覽器閒置或使用者互動時才水合。

**Prompt 範例:**

```text
請為商品頁導入漸進式水合（Progressive Hydration）：讓頁首與加入購物車按鈕立即水合，將折疊線以下的評論與問答區塊延後至進入可視範圍時再水合。
```

**標籤:** `frontend` `ssr` `hydration`

**相關術語:** [水合](./rendering-and-architecture.md#水合-hydration) · [選擇性水合](./rendering-and-architecture.md#選擇性水合-selective-hydration) · [群島架構](./rendering-and-architecture.md#群島架構-islands-architecture) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [程式碼分割](./performance.md#程式碼分割-code-splitting) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance) · [多爾蒂門檻](../ui-ux/ux-psychology.md#多爾蒂門檻-doherty-threshold)

---

## 可恢復性渲染（Resumability） (Resumability)

免除整頁水合步驟的渲染架構：由伺服器將應用狀態、元件邊界與延遲事件處理器參照直接序列化至 HTML 中，讓瀏覽器在頁面載入時零執行，直到使用者真正互動才按需恢復執行。

**Prompt 範例:**

```text
請以可恢復性（Resumability）架構設計商店外殼：由伺服器將初始購物車狀態與事件監聽器參照序列化至 HTML 屬性中，確保在使用者點擊互動元件前不下載也不執行元件 JavaScript。
```

**標籤:** `frontend` `ssr` `architecture`

**相關術語:** [水合](./rendering-and-architecture.md#水合-hydration) · [群島架構](./rendering-and-architecture.md#群島架構-islands-architecture) · [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance)

---

## 增量靜態生成（ISR） (Incremental Static Regeneration (ISR))

直接從邊緣快取提供預先生成的靜態頁面，同時依時間間隔或透過按需 Webhook 在背景單獨重新生成過期頁面，兼顧靜態速度與內容即時性而無須整站重建。

**Prompt 範例:**

```text
請為商品目錄路由設定增量靜態生成（ISR）：為靜態 HTML 設定 300 秒重新驗證週期，並提供經簽章驗證的 Webhook 端點在庫存異動時觸發按需快取標籤失效。
```

**標籤:** `frontend` `ssr` `caching`

**相關術語:** [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [過期即背景重新驗證（Stale-While-Revalidate）](./state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [查詢快取失效策略](./state-and-data-fetching.md#查詢快取失效策略-query-cache-invalidation) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment)

---

## 關鍵渲染路徑與阻塞渲染控制 (Critical Rendering Path & Render-Blocking Control)

縮短瀏覽器將 HTML、CSS 與 JS 轉換為首批像素的鏈路：內嵌首屏關鍵 CSS、為非關鍵樣式表加上條件 `media` 屬性、延後阻塞解析的腳本，並僅在必要時謹慎使用 `blocking="render"`。

**Prompt 範例:**

```text
請針對關鍵渲染路徑（Critical Rendering Path）優化文件 `<head>`：內嵌首屏關鍵 CSS、非同步載入列印與彈窗樣式、將應用腳本標記為 `defer` 或 `type="module"`，並移除阻塞渲染的第三方樣式表。
```

**標籤:** `frontend` `rendering` `browser-engine`

**相關術語:** [資源提示](./performance.md#資源提示-resource-hints) · [累積版面配置位移（CLS）防護](./performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [字型載入策略](./performance.md#字型載入策略-font-loading-strategy) · [串流伺服器端渲染（Streaming SSR）](./rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [首屏可視區](../ui-ux/visual-hierarchy-and-layout.md#首屏可視區-above-the-fold) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance)

---

## Render Props（控制反轉模式） (Render Props (Inversion of Control))

透過函式型別的 prop（或 function-as-children）將渲染決定權交回呼叫端，讓元件在不產生 HOC 屬性命名衝突的前提下，重用封裝好的狀態、鍵盤綁定或尺寸量測邏輯。

**Prompt 範例:**

```text
請為 `<ComboboxField>` 提供 Render Props 介面，將 `{ inputProps, listProps, highlightedIndex, isOpen }` 傳給子函式，讓設計系統使用者可自由客製選項列外觀而無須重寫 ARIA 狀態。
```

**標籤:** `frontend` `component-design` `architecture`

**相關術語:** [複合元件模式](./rendering-and-architecture.md#複合元件模式-compound-components) · [無頭元件模式](./rendering-and-architecture.md#無頭元件模式-headless-component-pattern)

---

## Service Worker 快取策略 (Service Worker Caching Strategies)

在 Service Worker 中依資源特性指定明確的 Cache Storage 策略：帶雜湊值的靜態套件採 Cache-First、HTML 與 API 採含逾時備援的 Network-First，頭像或動態圖片則採 Stale-While-Revalidate。

**Prompt 範例:**

```text
請設定 Service Worker 路由快取策略：含雜湊的 `/assets/*` 採 Cache-First 並清理舊版快取、頁面導覽文件採 3 秒逾時備援的 Network-First，使用者頭像則採 Stale-While-Revalidate。
```

**標籤:** `frontend` `caching` `network`

**相關術語:** [過期即背景重新驗證（Stale-While-Revalidate）](./state-and-data-fetching.md#過期即背景重新驗證stale-while-revalidate-stale-while-revalidate-swr) · [離線變更佇列](./state-and-data-fetching.md#離線變更佇列-offline-mutation-queue) · [IndexedDB 本地持久化](./state-and-data-fetching.md#indexeddb-本地持久化-indexeddb-local-persistence) · [ETag 與條件式請求](../backend/api-design.md#etag-與條件式請求-etag-conditional-requests) · [Fetch Metadata 資源隔離（`Sec-Fetch-*`）](../security/web-and-api-defense.md#fetch-metadata-資源隔離sec-fetch--fetch-metadata-resource-isolation-sec-fetch-) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment)
