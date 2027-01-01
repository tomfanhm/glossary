---
title: "視覺層級與版面構成"
domain: ui-ux
topic: visual-hierarchy-and-layout
lang: zh-Hant
tags:
  - ui-ux
  - visual-hierarchy-and-layout
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ui-ux/visual-hierarchy-and-layout.md) | **繁體中文** | [日本語](../../ja/ui-ux/visual-hierarchy-and-layout.md)

# 視覺層級與版面構成

> **UI / UX 設計** — 與技術無關的視覺編排、字體節奏與空間配置原則，讓介面從雜亂變為清晰易掃視。

## 本頁術語

- [視覺層級 (Visual Hierarchy)](#視覺層級-visual-hierarchy)
- [F 型與 Z 型掃視模式 (F-Pattern & Z-Pattern Scanning)](#f-型與-z-型掃視模式-f-pattern-z-pattern-scanning)
- [首屏可視區 (Above the Fold)](#首屏可視區-above-the-fold)
- [視覺對齊 (Optical Alignment)](#視覺對齊-optical-alignment)
- [模組化字體比例尺 (Modular Type Scale)](#模組化字體比例尺-modular-type-scale)
- [垂直韻律 (Vertical Rhythm)](#垂直韻律-vertical-rhythm)
- [留白空間 (Negative Space)](#留白空間-negative-space)
- [資訊密度 (Information Density)](#資訊密度-information-density)
- [視覺焦點 (Focal Point)](#視覺焦點-focal-point)
- [層級高度系統 (Elevation Hierarchy)](#層級高度系統-elevation-hierarchy)
- [瞇眼測試 (Squint Test)](#瞇眼測試-squint-test)
- [圖地分離 (Figure-Ground Separation)](#圖地分離-figure-ground-separation)
- [語意化色彩系統 (Semantic Color System)](#語意化色彩系統-semantic-color-system)
- [等寬數字 (Tabular Numerals)](#等寬數字-tabular-numerals)
- [最佳行長 (Optimal Line Length (Measure))](#最佳行長-optimal-line-length-measure)
- [便當盒網格 (Bento Grid)](#便當盒網格-bento-grid)
- [不對稱平衡 (Asymmetric Balance)](#不對稱平衡-asymmetric-balance)
- [介面框架極簡化 (UI Chrome Minimization)](#介面框架極簡化-ui-chrome-minimization)
- [內容優先級重排 (Content Priority Reflow)](#內容優先級重排-content-priority-reflow)
- [色調海拔與表面容器階層 (Tonal Elevation & Surface Container Roles)](#色調海拔與表面容器階層-tonal-elevation-surface-container-roles)
- [安全區域內距 (Safe Area Insets)](#安全區域內距-safe-area-insets)
- [動態字級與自適應重排 (Dynamic Type & Reflow Scaling)](#動態字級與自適應重排-dynamic-type-reflow-scaling)
- [半透明材質與鮮明度自適應 (Translucent Materials & Vibrancy)](#半透明材質與鮮明度自適應-translucent-materials-vibrancy)
- [輔助窗格標準版面 (Supporting Pane Canonical Layout)](#輔助窗格標準版面-supporting-pane-canonical-layout)

---

## 視覺層級 (Visual Hierarchy)

刻意運用尺寸、對比、字重與位置來排列元素權重，引導使用者的視線依序閱讀核心訊息、次要說明與輔助資訊。

**Prompt 範例:**

```text
請強化定價卡片的視覺層級（Visual Hierarchy）：讓月費數字成為最突出的視覺焦點、降低計費週期文字的對比度，並讓主要行動按鈕的對比明顯高於次要連結。
```

**標籤:** `visual-design` `layout` `typography`

**相關術語:** [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point) · [瞇眼測試](./visual-hierarchy-and-layout.md#瞇眼測試-squint-test) · [模組化字體比例尺](./visual-hierarchy-and-layout.md#模組化字體比例尺-modular-type-scale)

---

## F 型與 Z 型掃視模式 (F-Pattern & Z-Pattern Scanning)

依據人眼瀏覽習慣編排版面：資訊密集頁採用靠左標題與重點字詞的 F 型掃視，精簡登陸頁則採用終點落於主要按鈕的 Z 型動線。

**Prompt 範例:**

```text
請依照 Z 型掃視模式（Z-Pattern Scanning）重構這個 SaaS 首屏區塊：左上放品牌標誌、右上放登入與註冊鍵、中央呈現核心價值標語，並將主要行動呼籲按鈕放在右下方視覺落點。
```

**標籤:** `visual-design` `layout` `reading-behavior`

**相關術語:** [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [首屏可視區](./visual-hierarchy-and-layout.md#首屏可視區-above-the-fold) · [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point)

---

## 首屏可視區 (Above the Fold)

使用者在捲動頁面前第一眼看到的視窗範圍，應清楚傳達產品價值與主要操作入口，但避免把過多雜訊硬塞進首屏。

**Prompt 範例:**

```text
請收斂首屏區塊的垂直間距，確保主標題、精簡副標、主要行動按鈕與產品預覽圖都能在 1280x720 桌面視窗的首屏可視區（Above the Fold）內完整呈現。
```

**標籤:** `visual-design` `layout` `conversion`

**相關術語:** [F 型與 Z 型掃視模式](./visual-hierarchy-and-layout.md#f-型與-z-型掃視模式-f-pattern-z-pattern-scanning) · [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point) · [介面框架極簡化](./visual-hierarchy-and-layout.md#介面框架極簡化-ui-chrome-minimization) · [響應式與優先級圖片載入](../frontend/performance.md#響應式與優先級圖片載入-responsive-priority-image-loading) · [LCP 四階段拆解優化](../frontend/performance.md#lcp-四階段拆解優化-lcp-sub-parts-breakdown) · [關鍵渲染路徑與阻塞渲染控制](../frontend/rendering-and-architecture.md#關鍵渲染路徑與阻塞渲染控制-critical-rendering-path-render-blocking-control)

---

## 視覺對齊 (Optical Alignment)

微調元素位置而非死板套用幾何置中，讓三角形播放鍵、圓弧字形或膠囊標籤等不對稱形狀在人眼中看起來真正平衡。

**Prompt 範例:**

```text
請為圓形影片播放按鈕套用視覺對齊（Optical Alignment）：將朝右的三角形圖示向右微調 2px，使其在圓框內看起來真正置中。
```

**標籤:** `visual-design` `precision` `iconography`

**相關術語:** [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [垂直韻律](./visual-hierarchy-and-layout.md#垂直韻律-vertical-rhythm)

---

## 模組化字體比例尺 (Modular Type Scale)

依據固定數學比例（如 1.25 倍大三度）推導出一套和諧的字級階梯，取代隨意挑選像素大小，確保各層級標題具備一致的節奏與對比。

**Prompt 範例:**

```text
請以 16px 內文為基準，用 1.25 比例的模組化字體比例尺（Modular Type Scale）取代零散的標題字級，並為大標題搭配較緊密的行高、內文搭配寬鬆行高。
```

**標籤:** `typography` `visual-design` `design-system`

**相關術語:** [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [垂直韻律](./visual-hierarchy-and-layout.md#垂直韻律-vertical-rhythm) · [最佳行長](./visual-hierarchy-and-layout.md#最佳行長-optimal-line-length-measure)

---

## 垂直韻律 (Vertical Rhythm)

將行高、元件高度與上下邊距統一對齊至單一基礎間距單位（常見為 4px 或 8px）的倍數，讓頁面呈現穩定且有條理的閱讀節奏。

**Prompt 範例:**

```text
請在設定頁面全面落實 8px 垂直韻律（Vertical Rhythm）：將所有區塊間距、表單欄位距離與卡片內距對齊至 4px/8px 倍數，使整體排版一致流暢。
```

**標籤:** `layout` `typography` `spacing`

**相關術語:** [模組化字體比例尺](./visual-hierarchy-and-layout.md#模組化字體比例尺-modular-type-scale) · [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space) · [視覺對齊](./visual-hierarchy-and-layout.md#視覺對齊-optical-alignment)

---

## 留白空間 (Negative Space)

刻意保留在元素周圍與區塊之間的空白區域，用來建立分組關係、引導視覺焦點，並減少多餘的分隔線與層層外框。

**Prompt 範例:**

```text
請移除儀表板卡片之間多餘的灰色邊框，改用充裕的留白空間（Negative Space）——24px 內部留白與 32px 區塊間距——來自然區分資訊群組。
```

**標籤:** `visual-design` `layout` `spacing`

**相關術語:** [垂直韻律](./visual-hierarchy-and-layout.md#垂直韻律-vertical-rhythm) · [資訊密度](./visual-hierarchy-and-layout.md#資訊密度-information-density) · [介面框架極簡化](./visual-hierarchy-and-layout.md#介面框架極簡化-ui-chrome-minimization)

---

## 資訊密度 (Information Density)

依據使用情境調校資料量與留白的比例：讓營運儀表板與後台表格緊湊易掃視，而閱讀頁或行銷頁則保持舒緩開闊。

**Prompt 範例:**

```text
請提高訂單管理表格的資訊密度（Information Density）以符合營運人員需求：將列高收斂至 36px、將狀態標籤行內呈現，並在不產生水平捲軸的前提下顯示關鍵指標。
```

**標籤:** `layout` `dashboards` `usability`

**相關術語:** [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space) · [等寬數字](./visual-hierarchy-and-layout.md#等寬數字-tabular-numerals) · [便當盒網格](./visual-hierarchy-and-layout.md#便當盒網格-bento-grid)

---

## 視覺焦點 (Focal Point)

為每個畫面或區塊指定唯一明確的主要落點，避免多個高飽和按鈕、橫幅與徽章互相爭奪使用者注意力。

**Prompt 範例:**

```text
請為結帳摘要區建立單一視覺焦點（Focal Point）：將「套用優惠碼」與「繼續購物」降級為文字或線框樣式，只讓「完成訂單」按鈕擁有實心強調色。
```

**標籤:** `visual-design` `hierarchy` `conversion`

**相關術語:** [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [瞇眼測試](./visual-hierarchy-and-layout.md#瞇眼測試-squint-test) · [首屏可視區](./visual-hierarchy-and-layout.md#首屏可視區-above-the-fold)

---

## 層級高度系統 (Elevation Hierarchy)

運用一致的表面明度差異、細緻邊線與方向性陰影，清楚區分底層畫布、卡片、固定工具列、下拉選單與彈窗的空間前後關係。

**Prompt 範例:**

```text
請為淺色與深色模式建立四層層級高度系統（Elevation Hierarchy）：第 0 層為底層畫布、第 1 層為細邊框卡片、第 2 層為浮動彈出選單、第 3 層為附帶遮罩的對話框。
```

**標籤:** `visual-design` `depth` `surfaces`

**相關術語:** [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation) · [語意化色彩系統](./visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [可供性](./interaction-patterns.md#可供性-affordance) · [堆疊上下文隔離](../frontend/rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](../frontend/accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer)

---

## 瞇眼測試 (Squint Test)

模擬畫面模糊、看不清細部文字時檢視版面結構，確認主要行動按鈕、區塊邊界與群組關係是否仍能一眼辨識。

**Prompt 範例:**

```text
請以瞇眼測試（Squint Test）檢視這個儀表板版面：強化區塊標題權重、拉開卡片與底層畫布的對比，並確保忽略細節文字時主要操作按鈕依然一目了然。
```

**標籤:** `visual-design` `critique` `hierarchy`

**相關術語:** [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point) · [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation)

---

## 圖地分離 (Figure-Ground Separation)

透過明度與對比度清楚拉開背景畫布（地）與前景卡片、彈窗或互動區塊（圖）的界線，讓使用者瞬間辨識可操作區域。

**Prompt 範例:**

```text
請改善工作區介面的圖地分離（Figure-Ground Separation）：將頁面底層畫布改為柔和中性淺灰，前景互動卡片則維持純白表面並加上俐落的 1px 細邊線。
```

**標籤:** `visual-design` `gestalt` `contrast`

**相關術語:** [層級高度系統](./visual-hierarchy-and-layout.md#層級高度系統-elevation-hierarchy) · [語意化色彩系統](./visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [瞇眼測試](./visual-hierarchy-and-layout.md#瞇眼測試-squint-test)

---

## 語意化色彩系統 (Semantic Color System)

依功能角色（如背景表面、次要文字、強調色、成功、警告、破壞性操作）而非原始色相命名與分配顏色，確保主題切換與無障礙對比一致。

**Prompt 範例:**

```text
請將寫死的十六進位色碼重構為語意化色彩系統（Semantic Color System），定義 canvas、surface、border-subtle、text-primary、text-muted、accent 與 destructive 角色，讓深淺色主題能無縫切換。
```

**標籤:** `visual-design` `color` `design-system`

**相關術語:** [層級高度系統](./visual-hierarchy-and-layout.md#層級高度系統-elevation-hierarchy) · [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation) · [強制色彩與高對比模式支援](../frontend/accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support)

---

## 等寬數字 (Tabular Numerals)

讓所有數字字元佔據相同寬度，確保報表金額、時間戳記與即時跳動計數器能垂直整齊對齊，且數值更新時不會左右晃動。

**Prompt 範例:**

```text
請為財務儀表板中的所有數值欄位、KPI 計數器與倒數計時器套用等寬數字（Tabular Numerals），確保小數點垂直對齊且即時更新時不產生左右抖動。
```

**標籤:** `typography` `data-visualization` `tables`

**相關術語:** [資訊密度](./visual-hierarchy-and-layout.md#資訊密度-information-density) · [模組化字體比例尺](./visual-hierarchy-and-layout.md#模組化字體比例尺-modular-type-scale)

---

## 最佳行長 (Optimal Line Length (Measure))

將連續文章段落限制在每行約 45–75 個英文字元（或約 30–40 個中文字），避免單行過長導致視線換行時迷失位置，或過短造成頻繁斷行疲勞。

**Prompt 範例:**

```text
請將說明文件的內文段落限制在約 65ch 的最佳行長（Optimal Line Length），同時允許較寬的程式碼區塊與資料表格自然延展至完整內容欄寬。
```

**標籤:** `typography` `readability` `layout`

**相關術語:** [模組化字體比例尺](./visual-hierarchy-and-layout.md#模組化字體比例尺-modular-type-scale) · [垂直韻律](./visual-hierarchy-and-layout.md#垂直韻律-vertical-rhythm) · [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space)

---

## 便當盒網格 (Bento Grid)

靈感源自日式便當盒的模組化不對稱卡片排版，將不同型態的功能亮點、數據指標與視覺預覽收納於獨立隔間中，兼具美感與掃視效率。

**Prompt 範例:**

```text
請將產品特色總覽區重設為響應式便當盒網格（Bento Grid）：左側放置跨兩欄兩列的核心功能大卡，右側搭配精巧的數據、整合工具與即時狀態方塊。
```

**標籤:** `layout` `visual-design` `dashboards`

**相關術語:** [資訊密度](./visual-hierarchy-and-layout.md#資訊密度-information-density) · [不對稱平衡](./visual-hierarchy-and-layout.md#不對稱平衡-asymmetric-balance) · [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space) · [容器查詢（Container Queries）](../frontend/rendering-and-architecture.md#容器查詢container-queries-container-queries)

---

## 不對稱平衡 (Asymmetric Balance)

不依賴僵硬的左右鏡像對稱，而是透過留白與視覺權重配比，讓醒目的大標題或視覺主體與輕量文字區塊達成富有張力的平衡。

**Prompt 範例:**

```text
請在案例研究頁首運用不對稱平衡（Asymmetric Balance）：左側以 4 欄寬度呈現編輯風格標題與摘要，右側以 8 欄大幅視覺展示區形成均衡張力。
```

**標籤:** `visual-design` `layout` `composition`

**相關術語:** [便當盒網格](./visual-hierarchy-and-layout.md#便當盒網格-bento-grid) · [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space) · [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point)

---

## 介面框架極簡化 (UI Chrome Minimization)

去除多餘的工具列、裝飾性邊框、厚重陰影與層層外盒，讓使用者真正關注的內容與資料佔據最大視覺空間。

**Prompt 範例:**

```text
請對筆記編輯畫布進行介面框架極簡化（UI Chrome Minimization）：將次要排版工具收納進斜線指令選單、移除巢狀卡片邊框，讓文件內容成為畫面主角。
```

**標籤:** `visual-design` `layout` `clarity`

**相關術語:** [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space) · [首屏可視區](./visual-hierarchy-and-layout.md#首屏可視區-above-the-fold) · [情境工具列](./interaction-patterns.md#情境工具列-contextual-toolbar)

---

## 內容優先級重排 (Content Priority Reflow)

明確定義當螢幕寬度縮小時，哪些欄位、次要資訊或控制項應優先堆疊、收進抽屜或隱藏，而非直接將桌面版等比縮小。

**Prompt 範例:**

```text
請為分析表格設計內容優先級重排（Content Priority Reflow）策略：行動版保留項目名稱與核心 KPI、將次要趨勢欄位收進可展開列詳情，並把篩選器移至底部抽屜。
```

**標籤:** `layout` `responsive-design` `mobile`

**相關術語:** [資訊密度](./visual-hierarchy-and-layout.md#資訊密度-information-density) · [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [首屏可視區](./visual-hierarchy-and-layout.md#首屏可視區-above-the-fold) · [容器查詢（Container Queries）](../frontend/rendering-and-architecture.md#容器查詢container-queries-container-queries)

---

## 色調海拔與表面容器階層 (Tonal Elevation & Surface Container Roles)

透過漸進式的表面色調角色（從最低到最高容器層級）表現前後景深與區塊包含關係，而非只依賴陰影——在陰影容易消失的深色模式中尤為關鍵。

**Prompt 範例:**

```text
請以色調海拔與表面容器階層（Tonal Elevation & Surface Container Roles）重構深色模式儀表板：畫布底層對應 surfaceContainerLowest、卡片對應 surfaceContainer、浮動抽屜對應 surfaceContainerHigh，取代厚重陰影。
```

**標籤:** `visual-design` `color` `design-system`

**相關術語:** [層級高度系統](./visual-hierarchy-and-layout.md#層級高度系統-elevation-hierarchy) · [語意化色彩系統](./visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [設計代幣（設計變數）](./information-architecture-and-systems.md#設計代幣設計變數-design-tokens) · [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation) · [堆疊上下文隔離](../frontend/rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [強制色彩與高對比模式支援](../frontend/accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support)

---

## 安全區域內距 (Safe Area Insets)

在螢幕瀏海、動態島、圓角邊緣與系統主畫面橫條周圍保留保護內距，確保按鈕與文字不被遮擋，同時允許背景與捲動清單延伸至滿版邊緣。

**Prompt 範例:**

```text
請檢查行動版結帳頁的固定底欄與頂部導覽列是否符合安全區域內距（Safe Area Insets）：讓底欄背景滿版延伸，並為 CTA 按鈕加上 env(safe-area-inset-bottom) 內距，避免與系統底部橫條重疊。
```

**標籤:** `layout` `mobile` `ergonomics`

**相關術語:** [拇指熱區人因設計](./information-architecture-and-systems.md#拇指熱區人因設計-thumb-zone-ergonomics) · [固定導覽列與懸浮元件遮擋](./failure-modes-and-anti-patterns.md#固定導覽列與懸浮元件遮擋-sticky-fixed-chrome-obstruction) · [行動裝置視埠高度陷阱（`100vh` vs `100dvh`）](../frontend/failure-modes-and-anti-patterns.md#行動裝置視埠高度陷阱100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh)

---

## 動態字級與自適應重排 (Dynamic Type & Reflow Scaling)

讓字體樣式與容器能隨系統或瀏覽器的使用者偏好字級平滑縮放，當文字放大至 200% 時自動將水平排列重排為垂直堆疊，避免裁切或重疊。

**Prompt 範例:**

```text
請讓帳號設定列支援動態字級縮放（Dynamic Type Scaling）：採用 rem 語意字級與無單位行高、允許文字自然折行，並在使用者字級超過 150% 時將左右鍵值對自動改為上下堆疊。
```

**標籤:** `typography` `accessibility` `responsive-design`

**相關術語:** [模組化字體比例尺](./visual-hierarchy-and-layout.md#模組化字體比例尺-modular-type-scale) · [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [極端邊界介面壓力測試](./information-architecture-and-systems.md#極端邊界介面壓力測試-edge-case-ui-stress-testing) · [最佳行長](./visual-hierarchy-and-layout.md#最佳行長-optimal-line-length-measure) · [物理方向 CSS 與譯文膨脹破版（i18n／RTL 邊界案例）](../frontend/failure-modes-and-anti-patterns.md#物理方向-css-與譯文膨脹破版i18nrtl-邊界案例-physical-css-text-expansion-breakage-i18nrtl-edge-case) · [容器查詢（Container Queries）](../frontend/rendering-and-architecture.md#容器查詢container-queries-container-queries)

---

## 半透明材質與鮮明度自適應 (Translucent Materials & Vibrancy)

在捲動內容上方使用毛玻璃半透明框架材質並搭配自適應高對比前景，藉此保留空間脈絡與景深，同時在使用者開啟「減少透明度」時自動回退為不透明表面。

**Prompt 範例:**

```text
請以半透明材質與鮮明度自適應（Translucent Materials & Vibrancy）設計懸浮媒體工具列：套用背景模糊毛玻璃與高對比前景 Token，並在偵測到 prefers-reduced-transparency 時自動切換為不透明底色。
```

**標籤:** `visual-design` `depth` `accessibility`

**相關術語:** [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation) · [層級高度系統](./visual-hierarchy-and-layout.md#層級高度系統-elevation-hierarchy) · [介面框架極簡化](./visual-hierarchy-and-layout.md#介面框架極簡化-ui-chrome-minimization) · [強制色彩與高對比模式支援](../frontend/accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support)

---

## 輔助窗格標準版面 (Supporting Pane Canonical Layout)

在寬螢幕上將約三分之二寬度分配給主工作區、三分之一給情境輔助窗格（如留言、屬性檢視器、大綱），並在精簡螢幕下收折為可切換抽屜或底部工作表的標準多窗格架構。

**Prompt 範例:**

```text
請採用輔助窗格標準版面（Supporting Pane Layout）規劃文件編輯器：寬螢幕下主畫布佔 70%、留言與屬性檢視窗格佔 30%，視窗小於 840px 時將輔助窗格收折為可開關的底部工作表。
```

**標籤:** `layout` `responsive-design` `information-architecture`

**相關術語:** [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [資訊密度](./visual-hierarchy-and-layout.md#資訊密度-information-density) · [容器查詢（Container Queries）](../frontend/rendering-and-architecture.md#容器查詢container-queries-container-queries) · [語意化地標區域（Landmarks）](../frontend/accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions)
