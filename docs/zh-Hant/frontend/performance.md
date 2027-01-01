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

---

## 樂觀 UI (Optimistic UI)

在使用者執行操作後先假設後端請求會成功並立即更新畫面，若請求失敗再平順回滾並提示錯誤。

**Prompt 範例:**

```text
請為留言按讚按鈕實作樂觀 UI（Optimistic UI）：點擊後立即增加讚數並填滿愛心圖示，若 API 請求失敗則回復原狀態並顯示錯誤提示。
```

**標籤:** `frontend` `state-management` `perceived-performance`

**相關術語:** [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) · [微互動](../ui-ux/interaction-patterns.md#微互動-micro-interaction) · [冪等性](../backend/api-design.md#冪等性-idempotency)

---

## 防抖 (Debounce)

在連續快速觸發事件（如輸入文字或縮放視窗）時延後執行函式，直到停止觸發並超過指定時間後才真正執行一次。

**Prompt 範例:**

```text
請為搜尋輸入框加上 300ms 的防抖（Debounce），讓自動補全 API 只在使用者停止輸入後才呼叫，並在元件卸載時取消進行中的請求。
```

**標籤:** `frontend` `events` `network`

**相關術語:** [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling)

---

## 虛擬捲動 (Virtual Scrolling)

只渲染目前出現在可視捲動範圍內的項目（加上少量緩衝區），避免一次掛載數千個 DOM 節點導致畫面卡頓。

**Prompt 範例:**

```text
請將這張有一萬筆資料的稽核日誌表格改為虛擬捲動（Virtual Scrolling），每列固定高度 44px 並保留 10 列緩衝區，讓捲動維持在 60fps。
```

**標籤:** `frontend` `rendering` `lists`

**相關術語:** [游標分頁](../backend/api-design.md#游標分頁-cursor-pagination) · [記憶化](./performance.md#記憶化-memoization)

---

## 程式碼分割 (Code Splitting)

將 JavaScript 打包檔依路由或大型元件拆分為較小的區塊並按需載入，以縮短初次載入時間。

**Prompt 範例:**

```text
請對後台分析儀表板套用路由層級的程式碼分割（Code Splitting），並在使用者進入 `/analytics` 時才延遲載入圖表函式庫。
```

**標籤:** `frontend` `bundling` `loading`

**相關術語:** [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) · [記憶化](./performance.md#記憶化-memoization)

---

## 記憶化 (Memoization)

快取耗時計算或元件渲染的結果，當輸入參數沒有變化時直接重用快取結果，避免不必要的重複運算。

**Prompt 範例:**

```text
請對篩選與排序後的資料集計算加上記憶化（Memoization），確保切換無關的 UI 狀態時不會在每次渲染都重新運算這 5,000 筆資料。
```

**標籤:** `frontend` `rendering` `caching`

**相關術語:** [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [程式碼分割](./performance.md#程式碼分割-code-splitting)
