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
- [無障礙組合框模式（Combobox Pattern） (Accessible Combobox Pattern)](#無障礙組合框模式combobox-pattern-accessible-combobox-pattern)
- [分頁自動與手動啟用模式（Tabs Activation） (Tabs: Automatic vs. Manual Activation)](#分頁自動與手動啟用模式tabs-activation-tabs-automatic-vs-manual-activation)
- [無障礙樹狀檢視與樹狀格線模式（Tree View / Treegrid） (Accessible Tree View & Treegrid Pattern)](#無障礙樹狀檢視與樹狀格線模式tree-view-treegrid-accessible-tree-view-treegrid-pattern)
- [無障礙選單按鈕模式（Menu Button） (Accessible Menu Button & Menubar Pattern)](#無障礙選單按鈕模式menu-button-accessible-menu-button-menubar-pattern)
- [警示對話框（Alert Dialog）與一般彈窗區分 (Alert Dialog vs. Standard Modal Dialog)](#警示對話框alert-dialog與一般彈窗區分-alert-dialog-vs-standard-modal-dialog)
- [無障礙無限動態流模式（`role="feed"`） (Accessible Infinite Feed Pattern (`role="feed"`))](#無障礙無限動態流模式rolefeed-accessible-infinite-feed-pattern-rolefeed)
- [鍵盤輸入跳轉選取（Type-Ahead） (Keyboard Type-Ahead Selection)](#鍵盤輸入跳轉選取type-ahead-keyboard-type-ahead-selection)
- [無障礙滑桿與雙滑塊區間模式（Slider Pattern） (Accessible Slider & Multi-Thumb Range Pattern)](#無障礙滑桿與雙滑塊區間模式slider-pattern-accessible-slider-multi-thumb-range-pattern)
- [SPA 路由切換焦點與朗讀管理 (SPA Route-Change Focus & Announcement)](#spa-路由切換焦點與朗讀管理-spa-route-change-focus-announcement)
- [目前項目語意標示（`aria-current`） (Current Item Indication (`aria-current`))](#目前項目語意標示aria-current-current-item-indication-aria-current)

---

## 焦點陷阱（Focus Trap） (Focus Trap)

將 `Tab` 與 `Shift+Tab` 鍵盤焦點限制在開啟中的對話框或抽屜內循環，避免鍵盤與螢幕閱讀器使用者意外切換至背後頁面元素。

**Prompt 範例:**

```text
請在 `<ConfirmDialog>` 內實作焦點陷阱（Focus Trap）：開啟時將焦點移至標題或取消按鈕，限制 `Tab`/`Shift+Tab` 在彈窗內循環，並支援按 `Escape` 關閉。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [HTML `inert` 惰性屬性](./accessibility-engineering.md#html-inert-惰性屬性-html-inert-attribute) · [程式化焦點復原](./accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing) · [工作表停靠點（可調高度底部工作表）](../ui-ux/interaction-patterns.md#工作表停靠點可調高度底部工作表-sheet-detents-resizable-bottom-sheets)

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

**相關術語:** [跳過導覽連結（Skip Link）](./accessibility-engineering.md#跳過導覽連結skip-link-skip-navigation-link) · [強制色彩與高對比模式支援](./accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [狀態圖層疊加](../ui-ux/information-architecture-and-systems.md#狀態圖層疊加-state-layer-overlays)

---

## HTML `inert` 惰性屬性 (HTML `inert` Attribute)

對背景子樹或收合中的側欄套用瀏覽器原生 `inert` 布林屬性，一次性停用指標事件、鍵盤聚焦、文字選取並從無障礙樹中隱藏該區塊。

**Prompt 範例:**

```text
請在全螢幕導覽抽屜開啟期間為 `#app-shell` 加上 `inert` 屬性，讓背景連結同時無法被滑鼠點擊、Tab 鍵聚焦或螢幕閱讀器讀取。
```

**標籤:** `frontend` `accessibility` `dom`

**相關術語:** [焦點陷阱（Focus Trap）](./accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [過度模態化（濫用阻斷式對話框）](../ui-ux/failure-modes-and-anti-patterns.md#過度模態化濫用阻斷式對話框-unjustified-modality-overusing-blocking-dialogs)

---

## 語意化地標區域（Landmarks） (Semantic Landmark Regions)

使用原生語意地標元素（`<header>`、`<nav>`、`<main>`、`<aside>`、`<footer>`）建構版面，並為重複出現的地標加上獨特 `aria-label`，方便螢幕閱讀器快速跳轉。

**Prompt 範例:**

```text
請將版面中的通用 `<div>` 改為語意化地標（`<header>`、`<main>`、`<footer>`），並為兩個 `<nav>` 分別加上 `aria-label="Primary"` 與 `aria-label="Breadcrumb"`。
```

**標籤:** `frontend` `accessibility` `html`

**相關術語:** [跳過導覽連結（Skip Link）](./accessibility-engineering.md#跳過導覽連結skip-link-skip-navigation-link) · [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing) · [自適應導覽軌](../ui-ux/information-architecture-and-systems.md#自適應導覽軌-adaptive-navigation-rail) · [輔助窗格標準版面](../ui-ux/visual-hierarchy-and-layout.md#輔助窗格標準版面-supporting-pane-canonical-layout)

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

**相關術語:** [`:focus-visible` 鍵盤焦點樣式](./accessibility-engineering.md#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling) · [非色彩依賴標示](../ui-ux/information-architecture-and-systems.md#非色彩依賴標示-color-independent-signifiers) · [語意化色彩系統](../ui-ux/visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [狀態圖層疊加](../ui-ux/information-architecture-and-systems.md#狀態圖層疊加-state-layer-overlays) · [動態色彩與色階調色盤](../ui-ux/information-architecture-and-systems.md#動態色彩與色階調色盤-dynamic-color-tonal-palettes) · [色調海拔與表面容器階層](../ui-ux/visual-hierarchy-and-layout.md#色調海拔與表面容器階層-tonal-elevation-surface-container-roles)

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

**相關術語:** [焦點陷阱（Focus Trap）](./accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [HTML `inert` 惰性屬性](./accessibility-engineering.md#html-inert-惰性屬性-html-inert-attribute) · [堆疊上下文隔離](./rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [彈窗疊彈窗反模式](../ui-ux/failure-modes-and-anti-patterns.md#彈窗疊彈窗反模式-modal-stacking-modal-on-modal) · [工作表停靠點（可調高度底部工作表）](../ui-ux/interaction-patterns.md#工作表停靠點可調高度底部工作表-sheet-detents-resizable-bottom-sheets) · [點擊劫持與雙擊劫持防禦](../security/web-and-api-defense.md#點擊劫持與雙擊劫持防禦-clickjacking-doubleclickjacking-defense)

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

---

## 無障礙組合框模式（Combobox Pattern） (Accessible Combobox Pattern)

依 WAI-ARIA APG 實作可輸入或純選取的自動補全元件：在輸入框上維護 `role="combobox"`、`aria-expanded`、`aria-controls`、`aria-autocomplete` 與 `aria-activedescendant`，並完整支援方向鍵、`Enter`、`Escape` 與 `Alt+ArrowDown` 鍵盤互動。

**Prompt 範例:**

```text
請依 WAI-ARIA APG Combobox 模式實作指派對象選擇器：在輸入框設定 `role="combobox"`、`aria-expanded`、`aria-controls`、`aria-autocomplete="list"` 與 `aria-activedescendant`，並支援方向鍵、`Enter` 選取與 `Escape` 關閉。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [`aria-activedescendant` 虛擬焦點](./accessibility-engineering.md#aria-activedescendant-虛擬焦點-aria-activedescendant-virtual-focus) · [鍵盤輸入跳轉選取（Type-Ahead）](./accessibility-engineering.md#鍵盤輸入跳轉選取type-ahead-keyboard-type-ahead-selection) · [無頭元件模式](./rendering-and-architecture.md#無頭元件模式-headless-component-pattern) · [輸入法組字邊界問題（IME `isComposing`）](./failure-modes-and-anti-patterns.md#輸入法組字邊界問題ime-iscomposing-ime-composition-edge-case-iscomposing) · [分面搜尋](../ui-ux/interaction-patterns.md#分面搜尋-faceted-search) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing)

---

## 分頁自動與手動啟用模式（Tabs Activation） (Tabs: Automatic vs. Manual Activation)

依內容載入成本決定分頁鍵盤行為：本機即時內容採「自動啟用」（方向鍵移動焦點即切換面板），若切換會觸發網路請求或重度渲染則採「手動啟用」（方向鍵只移焦點，按 `Enter`/`Space` 才切換）。

**Prompt 範例:**

```text
由於分析儀表板的每個分頁都會請求大型圖表 API，請依 WAI-ARIA APG 實作手動啟用模式（Manual Activation）：方向鍵僅在 `role="tab"` 間移動流動焦點，按下 `Enter` 或 `Space` 才切換 `aria-selected="true"` 並載入面板。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex) · [複合元件模式](./rendering-and-architecture.md#複合元件模式-compound-components) · [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [漸進式揭露](../ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 無障礙樹狀檢視與樹狀格線模式（Tree View / Treegrid） (Accessible Tree View & Treegrid Pattern)

使用 `role="tree"`/`treeitem`/`treegrid` 搭配 `aria-expanded`、`aria-level`、`aria-posinset` 與 `aria-setsize` 表達階層結構，並實作 `ArrowRight` 展開或進入子節點、`ArrowLeft` 收合或跳回父節點的鍵盤操作。

**Prompt 範例:**

```text
請依 WAI-ARIA APG Tree View 模式重構檔案總管側欄：設定 `role="tree"`、`role="treeitem"`、`aria-expanded` 與 `aria-level`，並讓 `ArrowRight` 展開或移至首個子項、`ArrowLeft` 收合或返回父節點。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex) · [展開與折疊語意（Disclosure Semantics）](./accessibility-engineering.md#展開與折疊語意disclosure-semantics-disclosure-accordion-semantics) · [鍵盤輸入跳轉選取（Type-Ahead）](./accessibility-engineering.md#鍵盤輸入跳轉選取type-ahead-keyboard-type-ahead-selection) · [無障礙資料表格語意](./accessibility-engineering.md#無障礙資料表格語意-accessible-data-table-semantics) · [資訊架構](../ui-ux/information-architecture-and-systems.md#資訊架構-information-architecture) · [漸進式揭露](../ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 無障礙選單按鈕模式（Menu Button） (Accessible Menu Button & Menubar Pattern)

將 `role="menu"` 與 `role="menuitem"` 嚴格限定於由 `aria-haspopup="menu"` 按鈕觸發的應用程式動作選單（支援方向鍵與 `Escape` 關閉），切勿誤用於一般網站導覽列連結。

**Prompt 範例:**

```text
請依 WAI-ARIA APG Menu Button 模式實作資料列操作下拉選單（`aria-haspopup="menu"`、`aria-expanded`、`role="menu"`、`role="menuitem"`、方向鍵與 `Escape` 復原焦點），並維持頁首導覽列為標準 `<nav>` 連結。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex) · [程式化焦點復原](./accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [鍵盤輸入跳轉選取（Type-Ahead）](./accessibility-engineering.md#鍵盤輸入跳轉選取type-ahead-keyboard-type-ahead-selection) · [Div 湯與過度 ARIA 化（違反 ARIA 第一原則）](./failure-modes-and-anti-patterns.md#div-湯與過度-aria-化違反-aria-第一原則-div-soup-aria-over-engineering-first-rule-of-aria-violation) · [情境工具列](../ui-ux/interaction-patterns.md#情境工具列-contextual-toolbar) · [連鎖氣泡彈窗陷阱](../ui-ux/failure-modes-and-anti-patterns.md#連鎖氣泡彈窗陷阱-cascading-popover-trap)

---

## 警示對話框（Alert Dialog）與一般彈窗區分 (Alert Dialog vs. Standard Modal Dialog)

將 `role="alertdialog"` 搭配 `aria-labelledby` 與 `aria-describedby` 專用於需立即確認的緊急中斷操作（如永久刪除），並將初始焦點放在最安全的非破壞性按鈕（如「取消」）上。

**Prompt 範例:**

```text
請將永久刪除工作區的確認彈窗改為 `role="alertdialog"` 並加上 `aria-modal="true"`，以 `aria-labelledby` 連結標題、`aria-describedby` 連結警告說明，且開啟時將初始焦點置於「取消」按鈕。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [焦點陷阱（Focus Trap）](./accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [程式化焦點復原](./accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](./accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [破壞性操作確認](../ui-ux/interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [過度模態化（濫用阻斷式對話框）](../ui-ux/failure-modes-and-anti-patterns.md#過度模態化濫用阻斷式對話框-unjustified-modality-overusing-blocking-dialogs)

---

## 無障礙無限動態流模式（`role="feed"`） (Accessible Infinite Feed Pattern (`role="feed"`))

使用 `role="feed"` 讓動態載入的無限捲動清單可被輔助科技順暢瀏覽：抓資料時切換 `aria-busy="true"`、為每張卡片加上 `role="article"` 與 `aria-posinset`/`aria-setsize`，並支援 `PageUp`/`PageDown` 跨則跳轉。

**Prompt 範例:**

```text
請依 WAI-ARIA APG Feed 模式升級動態時間軸：外層加上 `role="feed"` 與 `aria-busy={isFetching}`，每則可聚焦 `<article>` 補齊 `aria-labelledby`、`aria-posinset` 與 `aria-setsize`，並支援 `PageDown`/`PageUp` 跳轉。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [ARIA 即時區域（Live Region）](./accessibility-engineering.md#aria-即時區域live-region-aria-live-regions) · [虛擬捲動](./performance.md#虛擬捲動-virtual-scrolling) · [作用域受控的鍵盤快捷鍵](./accessibility-engineering.md#作用域受控的鍵盤快捷鍵-scoped-keyboard-shortcuts) · [跳跳桿效應（反覆進出列表）](../ui-ux/failure-modes-and-anti-patterns.md#跳跳桿效應反覆進出列表-pogo-sticking) · [骨架屏](../ui-ux/interaction-patterns.md#骨架屏-skeleton-screen)

---

## 鍵盤輸入跳轉選取（Type-Ahead） (Keyboard Type-Ahead Selection)

在清單框、選單、樹狀檢視或純選取組合框中暫存連續可列印字元（約 500ms 無輸入後重置），讓鍵盤使用者可直接打字跳轉至符合的選項，不必反覆按數十次方向鍵。

**Prompt 範例:**

```text
請為自訂 `<Select>` 清單加上鍵盤輸入跳轉（Type-Ahead）：在 500ms 視窗內累加按鍵字元進行不分大小寫前綴比對，且連續按同一字母時依序循環符合的選項。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [流動 tabindex（Roving tabindex）](./accessibility-engineering.md#流動-tabindexroving-tabindex-roving-tabindex) · [無障礙組合框模式（Combobox Pattern）](./accessibility-engineering.md#無障礙組合框模式combobox-pattern-accessible-combobox-pattern) · [無障礙選單按鈕模式（Menu Button）](./accessibility-engineering.md#無障礙選單按鈕模式menu-button-accessible-menu-button-menubar-pattern) · [無障礙樹狀檢視與樹狀格線模式（Tree View / Treegrid）](./accessibility-engineering.md#無障礙樹狀檢視與樹狀格線模式tree-view-treegrid-accessible-tree-view-treegrid-pattern) · [辨識優於回憶](../ui-ux/ux-psychology.md#辨識優於回憶-recognition-over-recall) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility)

---

## 無障礙滑桿與雙滑塊區間模式（Slider Pattern） (Accessible Slider & Multi-Thumb Range Pattern)

自訂單滑塊或雙滑塊範圍選擇器時（單滑塊優先用原生 `<input type="range">`），維護 `role="slider"`、`aria-valuemin`/`max`/`now`、易讀的 `aria-valuetext`（如 `"$50"`），並支援方向鍵、`PageUp`/`PageDown` 與 `Home`/`End`。

**Prompt 範例:**

```text
請依 WAI-ARIA APG Multi-Thumb Slider 模式實作雙滑塊價格篩選器：每個滑塊設為 `role="slider"`、動態更新不互越的上下界、以貨幣格式提供 `aria-valuetext`，並支援 `PageUp`/`PageDown` 十倍步進。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [`:focus-visible` 鍵盤焦點樣式](./accessibility-engineering.md#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [直接操作](../ui-ux/interaction-patterns.md#直接操作-direct-manipulation) · [觸控目標尺寸](../ui-ux/information-architecture-and-systems.md#觸控目標尺寸-touch-target-sizing)

---

## SPA 路由切換焦點與朗讀管理 (SPA Route-Change Focus & Announcement)

由於單頁應用的前端路由切換不會觸發瀏覽器整頁重載，切換路由後必須主動更新 `document.title`，並將焦點程式化移至新頁面的 `<h1>` 或 `<main tabindex="-1">`（或透過即時區域朗讀新頁面名稱）。

**Prompt 範例:**

```text
請在前端路由器加入導覽後副作用：每次路由切換時更新 `document.title`、將焦點程式化移至新頁面的 `<main tabindex="-1">`（且不對滑鼠顯示焦點外框），並透過 `aria-live="polite"` 朗讀新頁面標題。
```

**標籤:** `frontend` `accessibility` `keyboard`

**相關術語:** [程式化焦點復原](./accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [ARIA 即時區域（Live Region）](./accessibility-engineering.md#aria-即時區域live-region-aria-live-regions) · [跳過導覽連結（Skip Link）](./accessibility-engineering.md#跳過導覽連結skip-link-skip-navigation-link) · [語意化地標區域（Landmarks）](./accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions) · [尋路引導](../ui-ux/information-architecture-and-systems.md#尋路引導-wayfinding) · [鍵盤動線與焦點可見性](../ui-ux/information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing)

---

## 目前項目語意標示（`aria-current`） (Current Item Indication (`aria-current`))

在導覽選單、麵包屑、分頁列、日曆或步驟條中，使用 `aria-current="page"`、`"step"` 或 `"date"` 程式化標示目前所在項目，而非僅依賴視覺上的 active CSS 樣式。

**Prompt 範例:**

```text
請更新側欄導覽、麵包屑與結帳步驟條：除了視覺樣式外，為目前路由連結加上 `aria-current="page"`，為進行中的步驟加上 `aria-current="step"`。
```

**標籤:** `frontend` `accessibility` `aria`

**相關術語:** [語意化地標區域（Landmarks）](./accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions) · [無障礙名稱計算（Accessible Name）](./accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation) · [尋路引導](../ui-ux/information-architecture-and-systems.md#尋路引導-wayfinding) · [自適應導覽軌](../ui-ux/information-architecture-and-systems.md#自適應導覽軌-adaptive-navigation-rail)
