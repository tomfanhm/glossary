---
title: "無障礙前端工程"
domain: frontend
topic: accessibility-engineering
lang: zh-Hant
tags:
  - frontend
  - accessibility-engineering
---

[← 返回詞彙表索引](../README.md) · [English](../../en/frontend/accessibility-engineering.md) | **繁體中文** | [日本語](../../ja/frontend/accessibility-engineering.md)

# 無障礙前端工程

> **前端工程** — 打造符合實務標準的無障礙網頁介面所需的 DOM 語意、鍵盤導覽機制、焦點管理與 ARIA 工程實作模式。

## 本頁術語

- [焦點陷阱（Focus Trap） (Focus Trap)](#焦點陷阱focus-trap-focus-trap)
- [流動 tabindex（Roving tabindex） (Roving tabindex)](#流動-tabindexroving-tabindex-roving-tabindex)
- [`aria-activedescendant` 虛擬焦點 (`aria-activedescendant` Virtual Focus)](#aria-activedescendant-虛擬焦點-aria-activedescendant-virtual-focus)
- [ARIA 即時區域（Live Region） (ARIA Live Regions)](#aria-即時區域live-region-aria-live-regions)
- [跳過導覽連結（Skip Link） (Skip Navigation Link)](#跳過導覽連結skip-link-skip-navigation-link)
- [`:focus-visible` 鍵盤焦點樣式 (`:focus-visible` Focus Ring Styling)](#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling)
- [HTML `inert` 惰性屬性 (HTML `inert` Attribute)](#html-inert-惰性屬性-html-inert-attribute)
- [語意化地標區域（Landmarks） (Semantic Landmark Regions)](#語意化地標區域landmarks-semantic-landmark-regions)
- [無障礙名稱計算（Accessible Name） (Accessible Name Computation)](#無障礙名稱計算accessible-name-accessible-name-computation)
- [展開與折疊語意（Disclosure Semantics） (Disclosure & Accordion Semantics)](#展開與折疊語意disclosure-semantics-disclosure-accordion-semantics)
- [程式化表單錯誤關聯 (Programmatic Error Association)](#程式化表單錯誤關聯-programmatic-error-association)
- [減少動態效果適配（prefers-reduced-motion） (Reduced Motion Adaptation)](#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation)
- [強制色彩與高對比模式支援 (Forced Colors & High Contrast Support)](#強制色彩與高對比模式支援-forced-colors-high-contrast-support)
- [視覺隱藏（`sr-only`）工具樣式 (Visually Hidden (`sr-only`) Utility)](#視覺隱藏sr-only工具樣式-visually-hidden-sr-only-utility)
- [原生 Popover 與 `<dialog>` 頂層（Top Layer） (Native Popover & `<dialog>` Top Layer)](#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer)
- [程式化焦點復原 (Programmatic Focus Restoration)](#程式化焦點復原-programmatic-focus-restoration)
- [作用域受控的鍵盤快捷鍵 (Scoped Keyboard Shortcuts)](#作用域受控的鍵盤快捷鍵-scoped-keyboard-shortcuts)
- [無障礙資料表格語意 (Accessible Data Table Semantics)](#無障礙資料表格語意-accessible-data-table-semantics)

---

## 焦點陷阱（Focus Trap） (Focus Trap)

將 `Tab` 與 `Shift+Tab` 鍵盤焦點限制在開啟中的對話框或抽屜內循環，避免鍵盤與螢幕閱讀器使用者意外切換至背後頁面元素。

**Prompt 範例:**

```text
請在 `<ConfirmDialog>` 內實作焦點陷阱（Focus Trap）：開啟時將焦點移至標題或取消按鈕，限制 `Tab`/`Shift+Tab` 在彈窗內循環，並支援按 `Escape` 關閉。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [HTML `inert` 惰性屬性](./accessibility-engineering.md#html-inert-惰性屬性-html-inert-attribute) · [程式化焦點復原](./accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing)

---

## 流動 tabindex（Roving tabindex） (Roving tabindex)

複合元件（工具列、分頁列、單選群組）的鍵盤模式：僅當前作用中項目設為 `tabindex="0"`，其餘設為 `tabindex="-1"`，以方向鍵在內部移動、按一次 `Tab` 即可離開整個元件。

**Prompt 範例:**

```text
請為 `<TabList>` 實作流動 tabindex（Roving tabindex），讓 `Tab` 只停靠分頁列一次，並支援以 `ArrowLeft`、`ArrowRight`、`Home` 與 `End` 鍵在各分頁間移動焦點。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [`aria-activedescendant` 虛擬焦點](./accessibility-engineering.md#aria-activedescendant-虛擬焦點-aria-activedescendant-virtual-focus) · [無頭元件模式](./rendering-and-architecture.md#無頭元件模式-headless-component-pattern)

---

## `aria-activedescendant` 虛擬焦點 (`aria-activedescendant` Virtual Focus)

將實際 DOM 焦點保留在輸入框或清單容器上，同時動態更新 `aria-activedescendant` 指向高亮選項的 ID，讓螢幕閱讀器在不打斷輸入的情況下朗讀當前選中項目。

**Prompt 範例:**

```text
請在指令面板的搜尋輸入框上使用 `aria-activedescendant`，讓使用者能持續打字，同時按 `ArrowDown`/`ArrowUp` 更新高亮選項 ID 並捲動至可視範圍。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex) · [無頭元件模式](./rendering-and-architecture.md#無頭元件模式-headless-component-pattern) · [指令面板](../ui-ux/interaction-patterns.md#指令面板-command-palette)

---

## ARIA 即時區域（Live Region） (ARIA Live Regions)

預先常駐掛載帶有 `aria-live="polite"`（或 `role="status"`、`role="alert"`）的容器，讓螢幕閱讀器自動朗讀動態更新的吐司通知、搜尋筆數或非同步錯誤。

**Prompt 範例:**

```text
請常駐掛載一個 `aria-live="polite"` 狀態區域，在防抖搜尋完成後朗讀結果筆數（例如「找到 14 筆結果」），並僅在表單送出失敗等緊急錯誤時使用 `role="alert"`。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [視覺隱藏（`sr-only`）工具樣式](./accessibility-engineering.md#視覺隱藏sr-only工具樣式-visually-hidden-sr-only-utility) · [樂觀 UI](./performance.md#樂觀-ui-optimistic-ui) · [可行動錯誤狀態](../ui-ux/interaction-patterns.md#可行動錯誤狀態-actionable-error-state)

---

## 跳過導覽連結（Skip Link） (Skip Navigation Link)

將「跳至主要內容」錨點置於頁面第一個可聚焦元素，平時視覺隱藏、於鍵盤聚焦時顯現，讓鍵盤使用者能一鍵略過重複的頁首導覽列。

**Prompt 範例:**

```text
請在 `<body>` 最開頭加入「跳至主要內容」連結，在 `:focus-visible` 時清楚顯示，點擊後直接將焦點移至 `<main id="main-content" tabindex="-1">`。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [語意化地標區域（Landmarks）](./accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions) · [`:focus-visible` 鍵盤焦點樣式](./accessibility-engineering.md#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling)

---

## `:focus-visible` 鍵盤焦點樣式 (`:focus-visible` Focus Ring Styling)

使用 `:focus-visible` 搭配高對比 `outline` 與 `outline-offset` 繪製鍵盤焦點外框，取代直接移除外框的 `outline: none`，兼顧滑鼠點擊簡潔感與鍵盤可視性。

**Prompt 範例:**

```text
請移除所有 `outline: none`，改為全域 `:focus-visible` 焦點環（`outline: 2px solid var(--focus-ring); outline-offset: 2px;`），確保在淺色與深色背景皆達到 3:1 對比度。
```

**標籤:** `frontend` `accessibility` `css`

**相關術語:** [跳過導覽連結（Skip Link）](./accessibility-engineering.md#跳過導覽連結skip-link-skip-navigation-link) · [強制色彩與高對比模式支援](./accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility)

---

## HTML `inert` 惰性屬性 (HTML `inert` Attribute)

對背景子樹或收合中的側欄套用瀏覽器原生 `inert` 布林屬性，一次性停用指標事件、鍵盤聚焦、文字選取並從無障礙樹中隱藏該區塊。

**Prompt 範例:**

```text
請在全螢幕導覽抽屜開啟期間為 `#app-shell` 加上 `inert` 屬性，讓背景連結同時無法被滑鼠點擊、Tab 鍵聚焦或螢幕閱讀器讀取。
```

**標籤:** `frontend` `accessibility` `dom`

**相關術語:** [焦點陷阱（Focus Trap）](./accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer)

---

## 語意化地標區域（Landmarks） (Semantic Landmark Regions)

使用原生語意地標元素（`<header>`、`<nav>`、`<main>`、`<aside>`、`<footer>`）建構版面，並為重複出現的地標加上獨特 `aria-label`，方便螢幕閱讀器快速跳轉。

**Prompt 範例:**

```text
請將版面中的通用 `<div>` 改為語意化地標（`<header>`、`<main>`、`<footer>`），並為兩個 `<nav>` 分別加上 `aria-label="Primary"` 與 `aria-label="Breadcrumb"`。
```

**標籤:** `frontend` `accessibility` `html`

**相關術語:** [跳過導覽連結（Skip Link）](./accessibility-engineering.md#跳過導覽連結skip-link-skip-navigation-link) · [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing)

---

## 無障礙名稱計算（Accessible Name） (Accessible Name Computation)

確保每個互動元件（尤其是純圖示按鈕、輸入框與對話框）都透過可見 `<label>`、`aria-labelledby` 或 `aria-label` 提供簡潔明確的名稱，並將裝飾性 SVG 標記為 `aria-hidden="true"`。

**Prompt 範例:**

```text
請檢查工具列所有純圖示按鈕，補上明確的 `aria-label`（如「刪除列」）、將內部 `<svg>` 設為 `aria-hidden="true"`，並用 `aria-labelledby` 將每個彈窗關聯至標題。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [語意化地標區域（Landmarks）](./accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions) · [視覺隱藏（`sr-only`）工具樣式](./accessibility-engineering.md#視覺隱藏sr-only工具樣式-visually-hidden-sr-only-utility) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing) · [頁面物件模型（POM）](../testing/test-architecture.md#頁面物件模型pom-page-object-model-pom) · [神秘肉導覽（無標籤純圖示歧義）](../ui-ux/failure-modes-and-anti-patterns.md#神秘肉導覽無標籤純圖示歧義-mystery-meat-navigation-icon-only-ambiguity)

---

## 展開與折疊語意（Disclosure Semantics） (Disclosure & Accordion Semantics)

以原生 `<button type="button">` 搭配動態 `aria-expanded` 與指向內容區塊 ID 的 `aria-controls`（或原生 `<details>`/`<summary>`）實作展開折疊，而非可點擊的 `<div>`。

**Prompt 範例:**

```text
請將常見問題手風琴的觸發器從可點擊 `<div>` 改為包在 `<h3>` 內的原生 `<button type="button">`，並將 `aria-expanded={isOpen}` 與 `aria-controls={panelId}` 連結至折疊面板。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [複合元件模式](./rendering-and-architecture.md#複合元件模式-compound-components) · [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [漸進式揭露](../ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 程式化表單錯誤關聯 (Programmatic Error Association)

透過 `aria-describedby` 將表單欄位與提示文字、錯誤訊息 ID 綁定，並在驗證失敗時設為 `aria-invalid="true"`，讓使用者聚焦欄位時螢幕閱讀器立即朗讀具體錯誤原因。

**Prompt 範例:**

```text
請更新 `<FormField>`：驗證失敗時為輸入框加上 `aria-invalid="true"`，將錯誤訊息 ID 與輔助說明 ID 一併填入 `aria-describedby`，並在送出失敗時自動將焦點移至第一個錯誤欄位。
```

**標籤:** `frontend` `accessibility` `forms`

**相關術語:** [結構描述驅動表單驗證](./state-and-data-fetching.md#結構描述驅動表單驗證-schema-driven-form-validation) · [ARIA 即時區域（Live Region）](./accessibility-engineering.md#aria-即時區域live-region-aria-live-regions) · [行內驗證](../ui-ux/interaction-patterns.md#行內驗證-inline-validation)

---

## 減少動態效果適配（prefers-reduced-motion） (Reduced Motion Adaptation)

透過 `@media (prefers-reduced-motion: reduce)` 與 `window.matchMedia` 尊重系統設定，停用視差捲動、自動輪播與大幅位移轉場，改以柔和淡入淡出取代以防暈眩。

**Prompt 範例:**

```text
請加上 `@media (prefers-reduced-motion: reduce)` 規則將滑動與彈跳動畫改為簡短透明度淡化，並在 JS 中檢查 `matchMedia('(prefers-reduced-motion: reduce)')` 以停用平滑捲動動畫。
```

**標籤:** `frontend` `accessibility` `animation`

**相關術語:** [GPU 合成層動畫](./performance.md#gpu-合成層動畫-gpu-composited-animations) · [View Transitions API](./rendering-and-architecture.md#view-transitions-api) · [動態編排](../ui-ux/information-architecture-and-systems.md#動態編排-motion-choreography)

---

## 強制色彩與高對比模式支援 (Forced Colors & High Contrast Support)

透過為自訂元件保留透明邊框（`border: 1px solid transparent`）、SVG 圖示使用 `currentColor` 並支援 `@media (forced-colors: active)`，確保介面在 Windows 高對比模式下不遺失邊界與狀態。

**Prompt 範例:**

```text
請強化自訂開關與按鈕對強制色彩模式（Forced Colors Mode）的相容性：加上 `border: 1px solid transparent`、圖示筆畫改用 `currentColor`，並在 `@media (forced-colors: active)` 下明確區分選取狀態。
```

**標籤:** `frontend` `accessibility` `css`

**相關術語:** [`:focus-visible` 鍵盤焦點樣式](./accessibility-engineering.md#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling) · [非色彩依賴標示](../ui-ux/information-architecture-and-systems.md#非色彩依賴標示-color-independent-signifiers) · [語意化色彩系統](../ui-ux/visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system)

---

## 視覺隱藏（`sr-only`）工具樣式 (Visually Hidden (`sr-only`) Utility)

以 `clip-path: inset(50%)`、1px 容器與 `overflow: hidden` 在畫面上隱藏輔助文字但保留於無障礙樹中，避免誤用 `display: none` 或 `visibility: hidden` 導致螢幕閱讀器讀不到。

**Prompt 範例:**

```text
請建立採用 `position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;` 的 `.sr-only` 樣式，為價格徽章補充螢幕閱讀器語境文字。
```

**標籤:** `frontend` `accessibility` `css`

**相關術語:** [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [ARIA 即時區域（Live Region）](./accessibility-engineering.md#aria-即時區域live-region-aria-live-regions)

---

## 原生 Popover 與 `<dialog>` 頂層（Top Layer） (Native Popover & `<dialog>` Top Layer)

使用瀏覽器原生 `<dialog>.showModal()` 與 Popover API（`popover="auto"`）將浮層提升至瀏覽器頂層，自動獲得遮罩、`Escape` 關閉、免受 `z-index` 干擾與焦點復原能力。

**Prompt 範例:**

```text
請將自製確認彈窗改寫為原生 `<dialog>` 並以 `showModal()` 開啟，使用 CSS `::backdrop` 設定遮罩，善用瀏覽器頂層（Top Layer）與內建 `cancel` 事件處理。
```

**標籤:** `frontend` `accessibility` `html`

**相關術語:** [焦點陷阱（Focus Trap）](./accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [HTML `inert` 惰性屬性](./accessibility-engineering.md#html-inert-惰性屬性-html-inert-attribute) · [堆疊上下文隔離](./rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [彈窗疊彈窗反模式](../ui-ux/failure-modes-and-anti-patterns.md#彈窗疊彈窗反模式-modal-stacking-modal-on-modal)

---

## 程式化焦點復原 (Programmatic Focus Restoration)

在彈窗或選單關閉後將鍵盤焦點還原至原本的觸發按鈕，或在刪除清單項目後移至下一個合理項目，防止焦點掉回 `document.body` 導致使用者迷失位置。

**Prompt 範例:**

```text
請在通知清單刪除項目後以程式移動焦點至下一筆項目的刪除按鈕（若為最後一筆則移至前一筆，清單清空時則移至空狀態標題），避免焦點重置回 `<body>`。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [焦點陷阱（Focus Trap）](./accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility)

---

## 作用域受控的鍵盤快捷鍵 (Scoped Keyboard Shortcuts)

為全域單鍵快捷鍵（如 `j`/`k`、`/`、`?`）加上防護：當焦點位於 `<input>`、`<textarea>`、`<select>` 或 `contenteditable` 時略過觸發，避免搶佔系統與輔助工具按鍵，並提供停用開關。

**Prompt 範例:**

```text
請實作全域快捷鍵（`/` 聚焦搜尋、`c` 撰寫新訊息），在 `event.target` 為可編輯元素或按住修飾鍵時立即略過，並提供可關閉單鍵快捷鍵的使用者設定。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex) · [訂閱與監聽器清理](./performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [指令面板](../ui-ux/interaction-patterns.md#指令面板-command-palette)

---

## 無障礙資料表格語意 (Accessible Data Table Semantics)

使用語意化 `<table>`、`<caption>`、`<thead>`/`<tbody>`、`<th scope="col|row">` 並在可排序表頭按鈕上維護 `aria-sort`，讓螢幕閱讀器在瀏覽每個儲存格時同步朗讀對應欄列標題。

**Prompt 範例:**

```text
請將以 `<div>` 拼湊的帳單清單重構為語意化 `<table>`，加上視覺隱藏的 `<caption>`、`<th scope="col">` 表頭、動態更新 `aria-sort` 的原生 `<button>` 排序控制，以及 `<th scope="row">` 發票編號。
```

**標籤:** `frontend` `accessibility` `html`

**相關術語:** [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex)
