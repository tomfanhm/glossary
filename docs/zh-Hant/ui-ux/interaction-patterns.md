---
title: "互動模式"
domain: ui-ux
topic: interaction-patterns
lang: zh-Hant
tags:
  - ui-ux
  - interaction-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ui-ux/interaction-patterns.md) | **繁體中文** | [日本語](../../ja/ui-ux/interaction-patterns.md)

# 互動模式

> **UI / UX 設計** — 讓介面更清晰、流暢且直覺的高槓桿 UI/UX 互動模式。

## 本頁術語

- [漸進式揭露 (Progressive Disclosure)](#漸進式揭露-progressive-disclosure)
- [空狀態 (Empty State)](#空狀態-empty-state)
- [骨架屏 (Skeleton Screen)](#骨架屏-skeleton-screen)
- [可供性 (Affordance)](#可供性-affordance)
- [微互動 (Micro-interaction)](#微互動-micro-interaction)

---

## 漸進式揭露 (Progressive Disclosure)

先只顯示最核心的選項，等使用者需要時再展開進階設定或細節，避免一次呈現過多資訊造成負擔。

**Prompt 範例:**

```text
請用漸進式揭露（Progressive Disclosure）重構這個設定表單：預設只顯示 3 個基本欄位，將進階選項收在可展開的「進階設定」區塊內。
```

**標籤:** `ux` `information-architecture` `forms`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [空狀態](./interaction-patterns.md#空狀態-empty-state)

---

## 空狀態 (Empty State)

當清單、儀表板或搜尋結果尚無資料時顯示的引導畫面，用來說明原因並提示使用者的下一步操作。

**Prompt 範例:**

```text
請為專案列表加上空狀態（Empty State）：當沒有任何項目時，顯示簡短說明、柔和圖示，以及一個主要的「建立專案」行動呼籲按鈕。
```

**標籤:** `ux` `onboarding` `feedback`

**相關術語:** [骨架屏](./interaction-patterns.md#骨架屏-skeleton-screen) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 骨架屏 (Skeleton Screen)

在內容載入期間顯示與最終排版相似的低保真佔位區塊，以降低等待感並避免版面跳動。

**Prompt 範例:**

```text
請將個人檔案頁面的全頁載入轉圈圖示替換成骨架屏（Skeleton Screen），排版需對應頭像、標題區與三欄卡片網格。
```

**標籤:** `ux` `loading` `perceived-performance`

**相關術語:** [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [空狀態](./interaction-patterns.md#空狀態-empty-state)

---

## 可供性 (Affordance)

介面元素上的視覺或互動線索，讓使用者一眼就知道該如何操作，例如按鈕陰影、拖曳手把或游標變化。

**Prompt 範例:**

```text
請強化可拖曳看板卡片的可供性（Affordance）：加上低調的拖曳手把圖示、滑鼠懸停時的浮起效果，以及 grab 游標樣式，讓使用者一眼就知道可以重新排序。
```

**標籤:** `ux` `visual-design` `usability`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 微互動 (Micro-interaction)

綁定在單一操作上的細緻動畫或回饋（例如切換開關、複製文字），用來即時確認系統已收到使用者的操作。

**Prompt 範例:**

```text
請為「複製 API 金鑰」按鈕加上細緻的微互動（Micro-interaction）：點擊後將複製圖示短暫轉為勾選圖示，並顯示 1.5 秒的「已複製」提示。
```

**標籤:** `ux` `animation` `feedback`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui)
