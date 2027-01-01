---
title: "資訊架構與設計系統"
domain: ui-ux
topic: information-architecture-and-systems
lang: zh-Hant
tags:
  - ui-ux
  - information-architecture-and-systems
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ui-ux/information-architecture-and-systems.md) | **繁體中文** | [日本語](../../ja/ui-ux/information-architecture-and-systems.md)

# 資訊架構與設計系統

> **UI / UX 設計** — 涵蓋導覽結構、設計系統擴展、介面微文案與包容性體驗的系統層級 UI/UX 核心概念。

## 本頁術語

- [資訊架構 (Information Architecture)](#資訊架構-information-architecture)
- [設計代幣（設計變數） (Design Tokens)](#設計代幣設計變數-design-tokens)
- [元件狀態矩陣 (Component State Matrix)](#元件狀態矩陣-component-state-matrix)
- [尋路引導 (Wayfinding)](#尋路引導-wayfinding)
- [輻射式導覽 (Hub-and-Spoke Navigation)](#輻射式導覽-hub-and-spoke-navigation)
- [導覽深度平衡 (Navigation Depth Balance)](#導覽深度平衡-navigation-depth-balance)
- [UX 微文案 (UX Microcopy)](#ux-微文案-ux-microcopy)
- [資訊氣味 (Information Scent)](#資訊氣味-information-scent)
- [拇指熱區人因設計 (Thumb Zone Ergonomics)](#拇指熱區人因設計-thumb-zone-ergonomics)
- [非色彩依賴標示 (Color-Independent Signifiers)](#非色彩依賴標示-color-independent-signifiers)
- [鍵盤動線與焦點可見性 (Keyboard Flow & Focus Visibility)](#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility)
- [觸控目標尺寸 (Touch Target Sizing)](#觸控目標尺寸-touch-target-sizing)
- [動態編排 (Motion Choreography)](#動態編排-motion-choreography)
- [介面密度模式 (Density Modes)](#介面密度模式-density-modes)
- [內容編舞 (Content Choreography)](#內容編舞-content-choreography)
- [原子設計層級 (Atomic Design Hierarchy)](#原子設計層級-atomic-design-hierarchy)
- [啟發式評估 (Heuristic Evaluation)](#啟發式評估-heuristic-evaluation)
- [極端邊界介面壓力測試 (Edge-Case UI Stress Testing)](#極端邊界介面壓力測試-edge-case-ui-stress-testing)
- [反暗黑模式設計 (Anti-Dark-Pattern Design)](#反暗黑模式設計-anti-dark-pattern-design)
- [視窗尺寸分級（自適應斷點） (Window Size Classes (Adaptive Breakpoints))](#視窗尺寸分級自適應斷點-window-size-classes-adaptive-breakpoints)
- [自適應導覽軌 (Adaptive Navigation Rail)](#自適應導覽軌-adaptive-navigation-rail)
- [狀態圖層疊加 (State Layer Overlays)](#狀態圖層疊加-state-layer-overlays)
- [動態色彩與色階調色盤 (Dynamic Color & Tonal Palettes)](#動態色彩與色階調色盤-dynamic-color-tonal-palettes)
- [語意觸覺回饋 (Semantic Haptic Feedback)](#語意觸覺回饋-semantic-haptic-feedback)

---

## 資訊架構 (Information Architecture)

有系統地組織、分類與命名應用程式中的內容與功能層級，讓使用者不必四處摸索就能準確預期資訊所在的位置。

**Prompt 範例:**

```text
在動手寫介面程式碼前，請先重構這個 SaaS 後台的資訊架構（Information Architecture）：規劃清楚的網站地圖，將功能歸類至互不重疊的「工作區」、「營運」、「分析」與「設定」分類下。
```

**標籤:** `information-architecture` `navigation` `structure`

**相關術語:** [心智模型對齊](./ux-psychology.md#心智模型對齊-mental-model-alignment) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [導覽深度平衡](./information-architecture-and-systems.md#導覽深度平衡-navigation-depth-balance) · [無障礙樹狀檢視與樹狀格線模式（Tree View / Treegrid）](../frontend/accessibility-engineering.md#無障礙樹狀檢視與樹狀格線模式tree-view-treegrid-accessible-tree-view-treegrid-pattern)

---

## 設計代幣（設計變數） (Design Tokens)

跨平台儲存視覺決策（色彩、間距、圓角、字體與動態）的具名變數作為單一真實來源，確保主題切換與品牌更新在所有元件一致生效。

**Prompt 範例:**

```text
在撰寫元件樣式前，請先建立分層的設計代幣（Design Tokens：基礎層 → 語意層 → 元件層），涵蓋色彩、間距、圓角與陰影高度，確保深淺色主題完全同步。
```

**標籤:** `design-system` `consistency` `theming`

**相關術語:** [語意化色彩系統](./visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [模組化字體比例尺](./visual-hierarchy-and-layout.md#模組化字體比例尺-modular-type-scale) · [垂直韻律](./visual-hierarchy-and-layout.md#垂直韻律-vertical-rhythm) · [CSS 層疊圖層（Cascade Layers）](../frontend/rendering-and-architecture.md#css-層疊圖層cascade-layers-css-cascade-layers)

---

## 元件狀態矩陣 (Component State Matrix)

系統性地規劃每個元件的所有互動與資料狀態（預設、懸停、聚焦、按壓、停用、載入、空值與錯誤），避免未定義的破綻流向正式環境。

**Prompt 範例:**

```text
請依完整的元件狀態矩陣（Component State Matrix）實作付款送出按鈕與卡片清單：明確設計預設、懸停、鍵盤聚焦、載入中、停用、空狀態與行內錯誤等全部狀態。
```

**標籤:** `design-system` `states` `edge-cases`

**相關術語:** [空狀態](./interaction-patterns.md#空狀態-empty-state) · [骨架屏](./interaction-patterns.md#骨架屏-skeleton-screen) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [UI 狀態機](../frontend/state-and-data-fetching.md#ui-狀態機-ui-state-machine) · [可辨識聯集狀態（Discriminated Union）](../frontend/state-and-data-fetching.md#可辨識聯集狀態discriminated-union-discriminated-union-state) · [視覺回歸測試](../testing/boundary-and-contract-testing.md#視覺回歸測試-visual-regression-testing) · [脆弱測試](../testing/failure-modes-and-anti-patterns.md#脆弱測試-fragile-test)

---

## 尋路引導 (Wayfinding)

透過麵包屑導覽、當前選單高亮、清晰頁標題與步驟指示等空間線索，持續回答使用者「我在哪裡」、「我怎麼來的」以及「下一步能去哪」。

**Prompt 範例:**

```text
請強化多層專案設定頁的尋路引導（Wayfinding）：加入可點擊的麵包屑路徑、在側邊欄同時高亮父層與當前子項目，並於標頭常駐目前專案切換器。
```

**標籤:** `navigation` `information-architecture` `orientation`

**相關術語:** [資訊架構](./information-architecture-and-systems.md#資訊架構-information-architecture) · [資訊氣味](./information-architecture-and-systems.md#資訊氣味-information-scent) · [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [語意化地標區域（Landmarks）](../frontend/accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions) · [SPA 路由切換焦點與朗讀管理](../frontend/accessibility-engineering.md#spa-路由切換焦點與朗讀管理-spa-route-change-focus-announcement) · [目前項目語意標示（`aria-current`）](../frontend/accessibility-engineering.md#目前項目語意標示aria-current-current-item-indication-aria-current)

---

## 輻射式導覽 (Hub-and-Spoke Navigation)

讓使用者從中央總覽畫面（樞紐）進入專注無干擾的獨立任務頁面（輻條），完成後再俐落返回中央總覽，特別適合各任務彼此獨立的應用。

**Prompt 範例:**

```text
請為行動銀行應用採用輻射式導覽（Hub-and-Spoke Navigation）：以首頁總覽為樞紐呈現轉帳、卡片與帳單入口，每個子功能開啟專注流程並提供明確的返回首頁動線。
```

**標籤:** `navigation` `information-architecture` `mobile`

**相關術語:** [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [導覽深度平衡](./information-architecture-and-systems.md#導覽深度平衡-navigation-depth-balance) · [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [下推自動機（狀態堆疊）](../game-dev/engine-architecture.md#下推自動機狀態堆疊-pushdown-automaton-state-stack)

---

## 導覽深度平衡 (Navigation Depth Balance)

在頂層選單廣度與巢狀點擊深度之間取得平衡，讓核心任務維持在 2–3 步內可達，既不把所有連結攤平成壓迫長清單，也不埋進迷宮般的多層子選單。

**Prompt 範例:**

```text
請重新調整管理後台的導覽深度平衡（Navigation Depth Balance）：將 5 層巢狀設定壓平為 2 層側邊欄搭配分頁詳情，確保所有核心設定最多 2 次點擊即可抵達。
```

**標籤:** `information-architecture` `navigation` `usability`

**相關術語:** [資訊架構](./information-architecture-and-systems.md#資訊架構-information-architecture) · [希克定律](./ux-psychology.md#希克定律-hicks-law) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding)

---

## UX 微文案 (UX Microcopy)

介面中簡短而精準的文字（按鈕動詞、欄位提示、空狀態與錯誤訊息），以使用者視角與明確動作撰寫，消除決策瞬間的猶豫與歧義。

**Prompt 範例:**

```text
請重寫這個確認視窗的 UX 微文案（UX Microcopy）：將模糊的「確定 / 取消」改為具體動詞標籤「捨棄草稿 / 繼續編輯」，並加上一行提示說明捨棄後將無法復原。
```

**標籤:** `content-design` `ux` `clarity`

**相關術語:** [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [資訊氣味](./information-architecture-and-systems.md#資訊氣味-information-scent)

---

## 資訊氣味 (Information Scent)

透過精準的連結標題、摘要片段、分類標記與筆數預覽，讓使用者點擊前就能清楚預期目標頁內容，避免盲目點擊與反覆返回。

**Prompt 範例:**

```text
請強化說明文件首頁卡片的資訊氣味（Information Scent）：移除籠統的「了解更多」連結，改用描述性標題、一句話成果摘要與預估閱讀時間。
```

**標籤:** `information-architecture` `navigation` `content-design`

**相關術語:** [UX 微文案](./information-architecture-and-systems.md#ux-微文案-ux-microcopy) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [辨識優於回憶](./ux-psychology.md#辨識優於回憶-recognition-over-recall) · [引用溯源錨定](../ai-engineering/rag-and-retrieval.md#引用溯源錨定-citation-grounding)

---

## 拇指熱區人因設計 (Thumb Zone Ergonomics)

將行動裝置的高頻操作與主要導覽置於單手拇指自然觸及的螢幕中下方區域，並把破壞性或低頻設定移至不易誤觸的頂部角落。

**Prompt 範例:**

```text
請依拇指熱區人因設計（Thumb Zone Ergonomics）重構行動版介面：將主要導覽與「新增貼文」置於底部工具列、以底部抽屜取代頂部下拉選單，並將「登出」收納在設定頁內。
```

**標籤:** `mobile` `ergonomics` `layout`

**相關術語:** [費茨定律](./ux-psychology.md#費茨定律-fittss-law) · [觸控目標尺寸](./information-architecture-and-systems.md#觸控目標尺寸-touch-target-sizing) · [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow)

---

## 非色彩依賴標示 (Color-Independent Signifiers)

絕不單獨仰賴色相來傳達狀態、錯誤或圖表分類；務必將色彩搭配不同圖示、文字標籤、形狀或線條紋理，確保色覺障礙者與低對比環境下也能完整辨識。

**Prompt 範例:**

```text
請為狀態徽章與折線圖加入非色彩依賴標示（Color-Independent Signifiers）：紅黃綠狀態標籤需搭配專屬圖示與明確文字，折線圖則同時以實線、虛線與點線區分資料序列。
```

**標籤:** `accessibility` `visual-design` `inclusive-design`

**相關術語:** [語意化色彩系統](./visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [可供性](./interaction-patterns.md#可供性-affordance) · [行內驗證](./interaction-patterns.md#行內驗證-inline-validation) · [強制色彩與高對比模式支援](../frontend/accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing)

---

## 鍵盤動線與焦點可見性 (Keyboard Flow & Focus Visibility)

設計符合視覺閱讀順序的 Tab 移動路徑、高對比的焦點外框，以及關閉彈窗後的合理焦點歸位，讓純鍵盤與效率使用者始終清楚當前操作位置。

**Prompt 範例:**

```text
請檢視篩選抽屜的鍵盤動線與焦點可見性（Keyboard Flow & Focus Visibility）：確保所有互動控制項在鍵盤導覽時都有高對比焦點外框、開啟抽屜時自動聚焦內部，按 Escape 關閉後焦點回到原觸發按鈕。
```

**標籤:** `accessibility` `keyboard-navigation` `usability`

**相關術語:** [指令面板](./interaction-patterns.md#指令面板-command-palette) · [元件狀態矩陣](./information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix) · [可供性](./interaction-patterns.md#可供性-affordance) · [`:focus-visible` 鍵盤焦點樣式](../frontend/accessibility-engineering.md#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling) · [程式化焦點復原](../frontend/accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [焦點陷阱（Focus Trap）](../frontend/accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [無障礙組合框模式（Combobox Pattern）](../frontend/accessibility-engineering.md#無障礙組合框模式combobox-pattern-accessible-combobox-pattern) · [分頁自動與手動啟用模式（Tabs Activation）](../frontend/accessibility-engineering.md#分頁自動與手動啟用模式tabs-activation-tabs-automatic-vs-manual-activation) · [鍵盤輸入跳轉選取（Type-Ahead）](../frontend/accessibility-engineering.md#鍵盤輸入跳轉選取type-ahead-keyboard-type-ahead-selection) · [SPA 路由切換焦點與朗讀管理](../frontend/accessibility-engineering.md#spa-路由切換焦點與朗讀管理-spa-route-change-focus-announcement)

---

## 觸控目標尺寸 (Touch Target Sizing)

確保每個可點擊區域符合人因最小標準（至少 44x44pt 或 48x48dp）並與相鄰按鈕保持適當間距，即使視覺圖示較小也應擴大實際感應範圍以防止誤觸。

**Prompt 範例:**

```text
請修正行動版工具列與表格列動作的觸控目標尺寸（Touch Target Sizing）：視覺圖示維持俐落的 20px，但每個按鈕的可點擊感應區至少擴大至 44x44px，相鄰目標間至少保留 8px 間距。
```

**標籤:** `accessibility` `mobile` `ergonomics`

**相關術語:** [拇指熱區人因設計](./information-architecture-and-systems.md#拇指熱區人因設計-thumb-zone-ergonomics) · [費茨定律](./ux-psychology.md#費茨定律-fittss-law) · [自動化無障礙測試](../testing/boundary-and-contract-testing.md#自動化無障礙測試-automated-accessibility-testing) · [無障礙滑桿與雙滑塊區間模式（Slider Pattern）](../frontend/accessibility-engineering.md#無障礙滑桿與雙滑塊區間模式slider-pattern-accessible-slider-multi-thumb-range-pattern)

---

## 動態編排 (Motion Choreography)

以有目的的時長分級、自然緩動曲線、方向連貫性與減少動態替代方案協調進出場與狀態轉換，讓動畫成為釐清介面變化的工具而非拖慢操作的裝飾。

**Prompt 範例:**

```text
請為應用程式制定動態編排（Motion Choreography）規範：微互動採用 150ms ease-out、抽屜與彈窗採用 250ms、退場略快於進場，並在開啟減少動態設定時切換為即時淡入淡出。
```

**標籤:** `animation` `design-system` `ux`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [設計代幣（設計變數）](./information-architecture-and-systems.md#設計代幣設計變數-design-tokens) · [減少動態效果適配（prefers-reduced-motion）](../frontend/accessibility-engineering.md#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation) · [GPU 合成層動畫](../frontend/performance.md#gpu-合成層動畫-gpu-composited-animations) · [彈簧阻尼平滑](../game-dev/mechanics.md#彈簧阻尼平滑-spring-damper-smoothing) · [渲染狀態插值（Alpha 混合）](../game-dev/physics.md#渲染狀態插值alpha-混合-render-state-interpolation-alpha-blending)

---

## 介面密度模式 (Density Modes)

透過間距變數提供結構化的排版密度預設（如緊湊、舒適、寬鬆），讓桌面重度使用者能一次瀏覽更多資料列，觸控使用者則享有寬裕點擊空間。

**Prompt 範例:**

```text
請透過間距代幣為議題追蹤系統支援「緊湊」與「舒適」兩種介面密度模式（Density Modes）：從單一偏好設定即可同步切換列高、儲存格內距與字級比例，且不破壞對齊。
```

**標籤:** `design-system` `layout` `personalization`

**相關術語:** [資訊密度](./visual-hierarchy-and-layout.md#資訊密度-information-density) · [垂直韻律](./visual-hierarchy-and-layout.md#垂直韻律-vertical-rhythm) · [設計代幣（設計變數）](./information-architecture-and-systems.md#設計代幣設計變數-design-tokens)

---

## 內容編舞 (Content Choreography)

跨螢幕斷點時刻意重排、整併或轉換內容區塊順序，確保敘事脈絡與任務優先級在各種裝置上都維持最佳狀態，而非機械式地把多欄直接由上往下堆疊。

**Prompt 範例:**

```text
請為商品詳情頁套用內容編舞（Content Choreography）：桌面版將購買框置於右側固定欄；行動版則把價格與固定「加入購物車」按鈕拉到次要規格之前，避免被埋在長串評論下方。
```

**標籤:** `responsive-design` `layout` `information-architecture`

**相關術語:** [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [首屏可視區](./visual-hierarchy-and-layout.md#首屏可視區-above-the-fold)

---

## 原子設計層級 (Atomic Design Hierarchy)

將介面系統依序拆解為原子（基礎元素）、分子（簡易組合）、組織（完整區塊）、範本（版面骨架）與頁面（真實內容實例）五個層次，最大化元件重用性與一致性。

**Prompt 範例:**

```text
請以原子設計層級（Atomic Design Hierarchy）規劃這套新介面元件庫：先建立 Badge 與 Input 原子、組合成 SearchBar 分子、裝配 Header 與 FilterPanel 組織，最後套入真實資料於 Dashboard 範本中驗證。
```

**標籤:** `design-system` `architecture` `reusability`

**相關術語:** [設計代幣（設計變數）](./information-architecture-and-systems.md#設計代幣設計變數-design-tokens) · [元件狀態矩陣](./information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix) · [複合元件模式](../frontend/rendering-and-architecture.md#複合元件模式-compound-components) · [無頭元件模式](../frontend/rendering-and-architecture.md#無頭元件模式-headless-component-pattern)

---

## 啟發式評估 (Heuristic Evaluation)

依據經驗證的可用性原則（如尼爾森十大可用性原則：系統狀態可見性、使用者控制與自由、一致性、錯誤預防等）系統化檢核介面，在開發早期找出關鍵體驗缺陷。

**Prompt 範例:**

```text
請依尼爾森十大可用性原則對這個結帳流程進行啟發式評估（Heuristic Evaluation）：按嚴重程度列出前 5 項違規問題、說明對使用者的影響，並提出具體介面修正方案。
```

**標籤:** `usability` `critique` `ux`

**相關術語:** [辨識優於回憶](./ux-psychology.md#辨識優於回憶-recognition-over-recall) · [防呆設計](./ux-psychology.md#防呆設計-poka-yoke-error-prevention) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state)

---

## 極端邊界介面壓力測試 (Edge-Case UI Stress Testing)

刻意以真實世界的極端資料（如超長姓名、零值或十億級數字、缺圖頭像、慢速網路與多語系長字串）檢驗版面，確保設計離開理想假資料後依然穩固不破版。

**Prompt 範例:**

```text
請對團隊成員卡片進行極端邊界介面壓力測試（Edge-Case UI Stress Testing）：確認 60 字元長姓名與信箱能優雅截斷並附帶懸停提示、頭像缺圖時顯示清晰縮寫，且切換為較長語系文案時不發生溢出破版。
```

**標籤:** `resilience` `usability` `design-system`

**相關術語:** [元件狀態矩陣](./information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix) · [空狀態](./interaction-patterns.md#空狀態-empty-state) · [等寬數字](./visual-hierarchy-and-layout.md#等寬數字-tabular-numerals) · [視覺回歸測試](../testing/boundary-and-contract-testing.md#視覺回歸測試-visual-regression-testing) · [Unicode 與語系邊界測試](../testing/failure-modes-and-anti-patterns.md#unicode-與語系邊界測試-unicode-locale-edge-case-testing)

---

## 反暗黑模式設計 (Anti-Dark-Pattern Design)

打造透明且尊重使用者的互動流程，拒絕情緒勒索文案、預設勾選加購或刻意隱藏退訂入口等操弄手法，以建立長期品牌信任並符合法規要求。

**Prompt 範例:**

```text
請以反暗黑模式設計（Anti-Dark-Pattern Design）檢視訂閱取消與 Cookie 同意彈窗：給予「接受」與「拒絕」同等視覺權重、移除情緒勒索文案，並提供清晰透明的一鍵自助取消流程。
```

**標籤:** `ethics` `trust` `ux`

**相關術語:** [UX 微文案](./information-architecture-and-systems.md#ux-微文案-ux-microcopy) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [美感可用性效應](./ux-psychology.md#美感可用性效應-aesthetic-usability-effect) · [點擊劫持與雙擊劫持防禦](../security/web-and-api-defense.md#點擊劫持與雙擊劫持防禦-clickjacking-doubleclickjacking-defense)

---

## 視窗尺寸分級（自適應斷點） (Window Size Classes (Adaptive Breakpoints))

將視窗寬高歸類為具結構意義的標準分級（如精簡 <600px、中等 600–839px、展開 840px+），藉此切換整套導覽模式與多窗格架構，而非針對特定機型零散微調。

**Prompt 範例:**

```text
請以視窗尺寸分級（Window Size Classes）重構應用外殼：Compact（<600px）顯示底部導覽列與單窗格、Medium（600–839px）切換為側邊導覽軌、Expanded（840px+）啟用雙窗格清單詳情版面。
```

**標籤:** `responsive-design` `layout` `design-system`

**相關術語:** [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [輔助窗格標準版面](./visual-hierarchy-and-layout.md#輔助窗格標準版面-supporting-pane-canonical-layout) · [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [自適應導覽軌](./information-architecture-and-systems.md#自適應導覽軌-adaptive-navigation-rail) · [容器查詢（Container Queries）](../frontend/rendering-and-architecture.md#容器查詢container-queries-container-queries) · [Resize Observer](../frontend/rendering-and-architecture.md#resize-observer)

---

## 自適應導覽軌 (Adaptive Navigation Rail)

在中等至寬螢幕視窗中固定於起始側的窄型垂直導覽條（容納 3–7 個頂層入口與選配主要操作按鈕），用以承接行動版底部導覽列並為內容區保留最大橫向寬度。

**Prompt 範例:**

```text
請在平板與桌面視窗（>=600px）將底部導覽列切換為自適應導覽軌（Adaptive Navigation Rail）：在左側固定 5 個含圖示與文字的頂層入口，並將「新增文件」主要按鈕置於導覽軌頂端。
```

**標籤:** `navigation` `responsive-design` `layout`

**相關術語:** [視窗尺寸分級（自適應斷點）](./information-architecture-and-systems.md#視窗尺寸分級自適應斷點-window-size-classes-adaptive-breakpoints) · [導覽深度平衡](./information-architecture-and-systems.md#導覽深度平衡-navigation-depth-balance) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [拇指熱區人因設計](./information-architecture-and-systems.md#拇指熱區人因設計-thumb-zone-ergonomics) · [語意化地標區域（Landmarks）](../frontend/accessibility-engineering.md#語意化地標區域landmarks-semantic-landmark-regions) · [目前項目語意標示（`aria-current`）](../frontend/accessibility-engineering.md#目前項目語意標示aria-current-current-item-indication-aria-current)

---

## 狀態圖層疊加 (State Layer Overlays)

以統一透明度的前景同色半透明圖層（如懸停 8%、聚焦與按壓 10%、拖曳 16%）表達元件互動狀態，免去為每個底色手工維護狀態色票，同時維持一致對比度。

**Prompt 範例:**

```text
請為所有按鈕、清單列與標籤晶片套用狀態圖層疊加（State Layer Overlays）：改用 currentColor 半透明疊層（懸停 8%、聚焦與按壓 10%、拖曳 16%），取代逐一硬編碼的懸停色碼。
```

**標籤:** `design-system` `interaction` `color`

**相關術語:** [元件狀態矩陣](./information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix) · [設計代幣（設計變數）](./information-architecture-and-systems.md#設計代幣設計變數-design-tokens) · [色調海拔與表面容器階層](./visual-hierarchy-and-layout.md#色調海拔與表面容器階層-tonal-elevation-surface-container-roles) · [鍵盤動線與焦點可見性](./information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [`:focus-visible` 鍵盤焦點樣式](../frontend/accessibility-engineering.md#focus-visible-鍵盤焦點樣式-focus-visible-focus-ring-styling) · [強制色彩與高對比模式支援](../frontend/accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support)

---

## 動態色彩與色階調色盤 (Dynamic Color & Tonal Palettes)

從單一品牌或使用者種子色以演算法生成涵蓋 0–100 校準明度的色階調色盤，並自動映射亮暗主題的語意前景與容器角色，確保自訂主題天然符合對比度標準。

**Prompt 範例:**

```text
請以動態色彩與色階調色盤（Dynamic Color & Tonal Palettes）建立工作區主題系統：由租戶品牌種子色演算出完整明度色階，並映射到 primary、primaryContainer 與 onPrimaryContainer，自動保證通過 WCAG AA 對比度。
```

**標籤:** `design-system` `color` `accessibility`

**相關術語:** [語意化色彩系統](./visual-hierarchy-and-layout.md#語意化色彩系統-semantic-color-system) · [設計代幣（設計變數）](./information-architecture-and-systems.md#設計代幣設計變數-design-tokens) · [色調海拔與表面容器階層](./visual-hierarchy-and-layout.md#色調海拔與表面容器階層-tonal-elevation-surface-container-roles) · [非色彩依賴標示](./information-architecture-and-systems.md#非色彩依賴標示-color-independent-signifiers) · [強制色彩與高對比模式支援](../frontend/accessibility-engineering.md#強制色彩與高對比模式支援-forced-colors-high-contrast-support) · [主題與權限閃爍（Theme & Auth Flicker）](../frontend/failure-modes-and-anti-patterns.md#主題與權限閃爍theme-auth-flicker-theme-auth-flicker-client-only-hydration-flash)

---

## 語意觸覺回饋 (Semantic Haptic Feedback)

為高價值觸控事件（如選項吸附、開關切換、臨界點鎖定與警示錯誤）配對克制且具辨識度的震動回饋，強化實體操作手感而不過度干擾使用者。

**Prompt 範例:**

```text
請為行動版計時器與結帳控制項加入語意觸覺回饋（Semantic Haptic Feedback）：捲動選擇器刻度時觸發輕微選取震動、下拉重整達臨界點時給中等回饋，驗證失敗時觸發警示震動模式。
```

**標籤:** `mobile` `ergonomics` `feedback`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [觸控目標尺寸](./information-architecture-and-systems.md#觸控目標尺寸-touch-target-sizing)
