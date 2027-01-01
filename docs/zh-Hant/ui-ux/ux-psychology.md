---
title: "UX 心理學與認知法則"
domain: ui-ux
topic: ux-psychology
lang: zh-Hant
tags:
  - ui-ux
  - ux-psychology
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ui-ux/ux-psychology.md) | **繁體中文** | [日本語](../../ja/ui-ux/ux-psychology.md)

# UX 心理學與認知法則

> **UI / UX 設計** — 基於認知心理學與經典 UX 法則的設計原則，協助 AI 打造低阻力流程、清晰選擇與高信任度的產品體驗。

## 本頁術語

- [希克定律 (Hick's Law)](#希克定律-hicks-law)
- [費茨定律 (Fitts's Law)](#費茨定律-fittss-law)
- [認知負荷 (Cognitive Load)](#認知負荷-cognitive-load)
- [組塊化 (Chunking)](#組塊化-chunking)
- [辨識優於回憶 (Recognition Over Recall)](#辨識優於回憶-recognition-over-recall)
- [多爾蒂門檻 (Doherty Threshold)](#多爾蒂門檻-doherty-threshold)
- [雅各布定律 (Jakob's Law)](#雅各布定律-jakobs-law)
- [接近性原則 (Law of Proximity)](#接近性原則-law-of-proximity)
- [共同區域原則 (Law of Common Region)](#共同區域原則-law-of-common-region)
- [馮·雷斯托夫效應（孤立效應） (Von Restorff Effect)](#馮雷斯托夫效應孤立效應-von-restorff-effect)
- [峰終定律 (Peak-End Rule)](#峰終定律-peak-end-rule)
- [蔡格尼克效應 (Zeigarnik Effect)](#蔡格尼克效應-zeigarnik-effect)
- [特斯勒定律（複雜性守恆定律） (Tesler's Law)](#特斯勒定律複雜性守恆定律-teslers-law)
- [防呆設計 (Poka-Yoke (Error Prevention))](#防呆設計-poka-yoke-error-prevention)
- [心智模型對齊 (Mental Model Alignment)](#心智模型對齊-mental-model-alignment)
- [感知效能 (Perceived Performance)](#感知效能-perceived-performance)
- [橫幅盲視 (Banner Blindness)](#橫幅盲視-banner-blindness)
- [選擇過載 (Choice Overload)](#選擇過載-choice-overload)
- [美感可用性效應 (Aesthetic-Usability Effect)](#美感可用性效應-aesthetic-usability-effect)
- [目標趨近效應 (Goal-Gradient Effect)](#目標趨近效應-goal-gradient-effect)
- [序列位置效應 (Serial Position Effect)](#序列位置效應-serial-position-effect)
- [一致連通法則 (Law of Uniform Connectedness)](#一致連通法則-law-of-uniform-connectedness)
- [簡潔法則（完形法則） (Law of Prägnanz (Good Figure))](#簡潔法則完形法則-law-of-prägnanz-good-figure)
- [相似性法則 (Law of Similarity)](#相似性法則-law-of-similarity)
- [主動使用者悖論 (Paradox of the Active User)](#主動使用者悖論-paradox-of-the-active-user)
- [米勒定律 (Miller's Law)](#米勒定律-millers-law)

---

## 希克定律 (Hick's Law)

使用者做決策所需的時間會隨選項數量與複雜度呈對數增長；應精簡選單、引導步驟與操作群組以加快決策。

**Prompt 範例:**

```text
請以希克定律（Hick's Law）精簡頂部導覽列：將 11 個頂層連結整併為 5 個清楚分類，並只在標頭保留 1 個主要行動呼籲按鈕。
```

**標籤:** `ux-psychology` `decision-making` `navigation`

**相關術語:** [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [選擇過載](./ux-psychology.md#選擇過載-choice-overload) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load)

---

## 費茨定律 (Fitts's Law)

移動到目標並點擊所需的時間取決於目標距離與尺寸；高頻主要操作應面積夠大且靠近游標或拇指，破壞性操作則應拉開距離。

**Prompt 範例:**

```text
請依據費茨定律（Fitts's Law）調整彈窗底部與行動版工具列：放大主要「儲存變更」按鈕的可點擊區域並置於順手處，同時將「刪除」按鈕移至對側邊緣拉開距離。
```

**標籤:** `ux-psychology` `ergonomics` `interaction`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation)

---

## 認知負荷 (Cognitive Load)

使用者理解並操作介面時消耗的工作記憶總量；移除多餘視覺雜訊、術語與不必要步驟，讓心智資源專注在目標任務而非解讀介面。

**Prompt 範例:**

```text
請降低結帳頁面的認知負荷（Cognitive Load）：移除促銷側邊欄、將配送與帳單資訊明確分區，並將內部錯誤代碼改寫為清楚易懂的說明。
```

**標籤:** `ux-psychology` `usability` `clarity`

**相關術語:** [希克定律](./ux-psychology.md#希克定律-hicks-law) · [組塊化](./ux-psychology.md#組塊化-chunking) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 組塊化 (Chunking)

將冗長資訊、大型表單或連續數字（如卡號、電話或設定項目）拆解為每組 3–5 項的語意群組，符合人類短期記憶的處理極限。

**Prompt 範例:**

```text
請將 18 個欄位的註冊問卷進行組塊化（Chunking）：拆分為 3 個聚焦步驟、每步 4–6 個相關欄位，並在輸入信用卡號與電話時自動以空白分段顯示。
```

**標籤:** `ux-psychology` `information-architecture` `forms`

**相關術語:** [認知負荷](./ux-psychology.md#認知負荷-cognitive-load) · [接近性原則](./ux-psychology.md#接近性原則-law-of-proximity) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy)

---

## 辨識優於回憶 (Recognition Over Recall)

直接在介面呈現可選項目、近期紀錄、視覺預覽與行內提示，避免要求使用者憑記憶背出指令語法、代碼或上一頁的資訊。

**Prompt 範例:**

```text
請以辨識優於回憶（Recognition Over Recall）原則設計篩選列：提供近期搜尋紀錄、可點選的欄位與運算子建議，並顯示成員頭像與姓名，而非要求輸入原始語法或 ID。
```

**標籤:** `ux-psychology` `usability` `search`

**相關術語:** [指令面板](./interaction-patterns.md#指令面板-command-palette) · [智慧預設值](./interaction-patterns.md#智慧預設值-smart-defaults) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load) · [鍵盤輸入跳轉選取（Type-Ahead）](../frontend/accessibility-engineering.md#鍵盤輸入跳轉選取type-ahead-keyboard-type-ahead-selection)

---

## 多爾蒂門檻 (Doherty Threshold)

當系統在約 400 毫秒內給予可見回饋時，使用者的專注度與操作效率最高；若實際處理較耗時，應立即提供樂觀回饋、骨架屏或進度指示。

**Prompt 範例:**

```text
請讓互動回饋符合多爾蒂門檻（Doherty Threshold，<400ms）：切換儀表板分頁時立即呈現按壓回饋與骨架過渡，對於超過 1 秒的匯出作業則顯示明確進度條。
```

**標籤:** `ux-psychology` `perceived-performance` `feedback`

**相關術語:** [骨架屏](./interaction-patterns.md#骨架屏-skeleton-screen) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [感知效能](./ux-psychology.md#感知效能-perceived-performance) · [互動至下次繪製（INP）優化](../frontend/performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [首字延遲時間（TTFT）](../ai-engineering/llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [漸進式水合（Progressive Hydration）](../frontend/rendering-and-architecture.md#漸進式水合progressive-hydration-progressive-hydration) · [主執行緒讓出（`scheduler.yield()`）](../frontend/performance.md#主執行緒讓出scheduleryield-main-thread-yielding-scheduleryield) · [推理力度調校（Reasoning Effort Tuning）](../ai-engineering/llm-integration.md#推理力度調校reasoning-effort-tuning-reasoning-effort-tuning)

---

## 雅各布定律 (Jakob's Law)

使用者大部分時間都在使用其他網站與應用，因此期待你的產品符合既有的慣例；應在核心價值上創新，而非重新發明導覽、搜尋或結帳互動。

**Prompt 範例:**

```text
請依雅各布定律（Jakob's Law）設計電商標頭：左上角放回首頁的品牌標誌、中央放搜尋框、右上角放帳號與購物車徽章，不要將它們藏在標新立異的放射選單內。
```

**標籤:** `ux-psychology` `mental-models` `navigation`

**相關術語:** [心智模型對齊](./ux-psychology.md#心智模型對齊-mental-model-alignment) · [可供性](./interaction-patterns.md#可供性-affordance)

---

## 接近性原則 (Law of Proximity)

距離越接近的元素越容易被大腦視為同一群組；透過較緊密的組內間距（如標籤與輸入框 6px）與較寬的組間距（如欄位間 20px），不需邊框即可明確歸屬。

**Prompt 範例:**

```text
請依據接近性原則（Law of Proximity）修正表單間距：將標籤與對應輸入框的距離縮短為 6px，並將不同欄位間的間距拉開至 20px，讓每個標籤的歸屬一目了然。
```

**標籤:** `ux-psychology` `gestalt` `spacing`

**相關術語:** [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space) · [共同區域原則](./ux-psychology.md#共同區域原則-law-of-common-region) · [組塊化](./ux-psychology.md#組塊化-chunking)

---

## 共同區域原則 (Law of Common Region)

被包覆在相同明確邊界（如卡片、淺色底塊或細框容器）內的元素會被立即視為同一功能群組，即使內部包含多種資訊型態。

**Prompt 範例:**

```text
請運用共同區域原則（Law of Common Region），將帳單地址、付款方式與發票信箱收納在同一個淡色背景區塊內，讓使用者一眼明白這三項設定皆屬於同一筆訂閱。
```

**標籤:** `ux-psychology` `gestalt` `layout`

**相關術語:** [接近性原則](./ux-psychology.md#接近性原則-law-of-proximity) · [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation) · [便當盒網格](./visual-hierarchy-and-layout.md#便當盒網格-bento-grid)

---

## 馮·雷斯托夫效應（孤立效應） (Von Restorff Effect)

在多個相似項目中，視覺上與眾不同的那一個最容易被注意並記住；應克制地用於突顯推薦方案或主要操作，避免同級元素互相搶戲。

**Prompt 範例:**

```text
請在三階定價表套用馮·雷斯托夫效應（Von Restorff Effect）：讓入門版與企業版保持中性樣式，只針對「專業版」加上強調色邊框、微浮起陰影與「最受歡迎」標籤。
```

**標籤:** `ux-psychology` `visual-design` `conversion`

**相關術語:** [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point) · [選擇過載](./ux-psychology.md#選擇過載-choice-overload) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy)

---

## 峰終定律 (Peak-End Rule)

人們對整體體驗的評價高度取決於情緒最高點（峰）與結尾時刻（終）；精心打磨完成畫面、成功確認與錯誤復原流程，能顯著提升整體好感與信任。

**Prompt 範例:**

```text
請依峰終定律（Peak-End Rule）設計訂單完成頁：呈現俐落的確認微動畫、清楚的預計送達日期摘要、即時收據下載按鈕，以及實用的後續引導卡片。
```

**標籤:** `ux-psychology` `emotional-design` `onboarding`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state)

---

## 蔡格尼克效應 (Zeigarnik Effect)

人類對尚未完成的任務比已完成的事印象更深且更具完成動力；透過進度條與明確的剩餘步驟清單，可自然引導使用者完成設定流程。

**Prompt 範例:**

```text
請在工作區入門流程運用蔡格尼克效應（Zeigarnik Effect）：顯示「已完成 3 / 5 項設定（60%）」進度條，標示已勾選項目並為剩餘兩項提供直達設定的連結。
```

**標籤:** `ux-psychology` `onboarding` `motivation`

**相關術語:** [情境式引導](./interaction-patterns.md#情境式引導-contextual-onboarding) · [組塊化](./ux-psychology.md#組塊化-chunking)

---

## 特斯勒定律（複雜性守恆定律） (Tesler's Law)

任何系統都存在無法徹底消除的固有複雜度，只能決定由誰承擔；應將複雜邏輯吸收進系統的智慧自動化中，而非轉嫁給使用者手動處理。

**Prompt 範例:**

```text
請依特斯勒定律（Tesler's Law）重設 CSV 匯入流程：不要要求使用者逐欄手動對應與指定日期格式，改由系統自動偵測分隔符號與推斷欄位對應，僅請使用者確認有歧義的欄位。
```

**標籤:** `ux-psychology` `complexity` `system-design`

**相關術語:** [智慧預設值](./interaction-patterns.md#智慧預設值-smart-defaults) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load)

---

## 防呆設計 (Poka-Yoke (Error Prevention))

透過主動約束機制（如停用過去日期、輸入遮罩或禁止無效組合）從源頭阻斷誤操作，讓使用者在犯錯前就被優雅引導至正確路徑。

**Prompt 範例:**

```text
請為訂房日期區間選擇器加入防呆設計（Poka-Yoke）：自動停用今天以前的日期、禁止選擇早於入住日的退房日，並將入住人數上限鎖定在房型容量內。
```

**標籤:** `ux-psychology` `safety` `forms`

**相關術語:** [行內驗證](./interaction-patterns.md#行內驗證-inline-validation) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [智慧預設值](./interaction-patterns.md#智慧預設值-smart-defaults) · [重複提交競態（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#重複提交競態double-submit-race-double-submit-duplicate-mutation-race)

---

## 心智模型對齊 (Mental Model Alignment)

依照使用者對領域任務的自然理解來設計導覽、術語與流程，而非直接把後端資料表結構、微服務名稱或公司組織圖照搬到介面上。

**Prompt 範例:**

```text
請以心智模型對齊（Mental Model Alignment）檢視側邊欄導覽：將「Ledger Entities」與「Webhook Sinks」等後端內部名詞改寫為「發票管理」與「外部整合」，並依日常工作流程分組。
```

**標籤:** `ux-psychology` `information-architecture` `terminology`

**相關術語:** [雅各布定律](./ux-psychology.md#雅各布定律-jakobs-law) · [辨識優於回憶](./ux-psychology.md#辨識優於回憶-recognition-over-recall)

---

## 感知效能 (Perceived Performance)

無論實際伺服器延遲為何，介面在使用者主觀感受上的流暢速度；可透過即時點擊回饋、骨架屏、分階段內容呈現與明確進度階段顯著提升。

**Prompt 範例:**

```text
請提升 AI 報表產生器的感知效能（Perceived Performance）：先立即渲染報表標頭、隨生成進度串流呈現段落大綱，並以分階段狀態提示（「彙整資料中」→「撰寫洞察中」）取代單調轉圈動畫。
```

**標籤:** `ux-psychology` `loading` `feedback`

**相關術語:** [多爾蒂門檻](./ux-psychology.md#多爾蒂門檻-doherty-threshold) · [骨架屏](./interaction-patterns.md#骨架屏-skeleton-screen) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [互動至下次繪製（INP）優化](../frontend/performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [推測性預取](../frontend/performance.md#推測性預取-speculative-prefetching) · [串流伺服器端渲染（Streaming SSR）](../frontend/rendering-and-architecture.md#串流伺服器端渲染streaming-ssr-streaming-ssr) · [LCP 四階段拆解優化](../frontend/performance.md#lcp-四階段拆解優化-lcp-sub-parts-breakdown) · [第三方元件外觀模式（Facade）](../frontend/performance.md#第三方元件外觀模式facade-third-party-facade-pattern) · [漸進式水合（Progressive Hydration）](../frontend/rendering-and-architecture.md#漸進式水合progressive-hydration-progressive-hydration) · [關鍵渲染路徑與阻塞渲染控制](../frontend/rendering-and-architecture.md#關鍵渲染路徑與阻塞渲染控制-critical-rendering-path-render-blocking-control) · [可見時動態載入（Import on Visibility）](../frontend/performance.md#可見時動態載入import-on-visibility-import-on-visibility) · [可恢復性渲染（Resumability）](../frontend/rendering-and-architecture.md#可恢復性渲染resumability-resumability) · [PRPL 效能架構模式](../frontend/performance.md#prpl-效能架構模式-prpl-pattern) · [預測性輸出（Predicted Outputs）](../ai-engineering/llm-integration.md#預測性輸出predicted-outputs-predicted-outputs)

---

## 橫幅盲視 (Banner Blindness)

使用者會下意識忽略外觀酷似廣告或全寬促銷條的頂部橫幅；重要系統警告應採用克制的功能性樣式，並直接置於受影響操作附近。

**Prompt 範例:**

```text
為避免橫幅盲視（Banner Blindness），請不要把 API 金鑰即將過期的警告做成頁頂彩色全寬橫幅，改在金鑰清單正上方放置簡潔的行內警示並附上「輪換金鑰」按鈕。
```

**標籤:** `ux-psychology` `visual-design` `alerts`

**相關術語:** [視覺焦點](./visual-hierarchy-and-layout.md#視覺焦點-focal-point) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state)

---

## 選擇過載 (Choice Overload)

一次呈現過多難以區分的選項會引發決策癱瘓與流失；應收斂首見選項數量、標註推薦方案，並將小眾選項收在次要檢視中。

**Prompt 範例:**

```text
請解決範本庫的選擇過載（Choice Overload）：首頁依目標精選 6 個常用範本並標註「SaaS 推薦」，將其餘 40 個社群範本收納至可搜尋的「瀏覽全部」頁面。
```

**標籤:** `ux-psychology` `decision-making` `conversion`

**相關術語:** [希克定律](./ux-psychology.md#希克定律-hicks-law) · [馮·雷斯托夫效應（孤立效應）](./ux-psychology.md#馮雷斯托夫效應孤立效應-von-restorff-effect) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 美感可用性效應 (Aesthetic-Usability Effect)

視覺精緻且協調的介面會讓使用者主觀感到更可信、更易用，對微小摩擦的容忍度也更高；但視覺打磨必須建立在紮實的可用性之上而非掩蓋缺陷。

**Prompt 範例:**

```text
請運用美感可用性效應（Aesthetic-Usability Effect）打磨開發者入門儀表板：統一圖示線條粗細、精修卡片邊線與留白節奏，並細緻化懸停與聚焦過渡，同時維持高掃視效率。
```

**標籤:** `ux-psychology` `visual-design` `trust`

**相關術語:** [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [微互動](./interaction-patterns.md#微互動-micro-interaction) · [留白空間](./visual-hierarchy-and-layout.md#留白空間-negative-space)

---

## 目標趨近效應 (Goal-Gradient Effect)

使用者感知自己越接近目標時，完成任務的動力與速度會越快；將冗長流程拆為可見里程碑並預先計入初始進度（如帳號已建立），可顯著提升完成率。

**Prompt 範例:**

```text
請在 4 步驟工作區設定清單中運用目標趨近效應（Goal-Gradient Effect）：預先勾選第 1 步「已建立帳號」讓進度條從 25% 起跳、凸顯下一個具體里程碑，並在最後一步提供明確完成回饋。
```

**標籤:** `ux-psychology` `onboarding` `motivation`

**相關術語:** [蔡格尼克效應](./ux-psychology.md#蔡格尼克效應-zeigarnik-effect) · [感知效能](./ux-psychology.md#感知效能-perceived-performance) · [情境式引導](./interaction-patterns.md#情境式引導-contextual-onboarding)

---

## 序列位置效應 (Serial Position Effect)

使用者最容易記住並定位序列中的第一項與最後一項（首因與近因效應）；應將最高優先級的入口或操作錨定在導覽列與清單的頭尾兩端。

**Prompt 範例:**

```text
請依據序列位置效應（Serial Position Effect）重排 5 個項目的行動版底部導覽列：將「首頁」放在最左側第一格、核心「個人帳號」放在最右側最後一格，並將低頻檢視置於中間位置。
```

**標籤:** `ux-psychology` `navigation` `memory`

**相關術語:** [希克定律](./ux-psychology.md#希克定律-hicks-law) · [馮·雷斯托夫效應（孤立效應）](./ux-psychology.md#馮雷斯托夫效應孤立效應-von-restorff-effect) · [導覽深度平衡](./information-architecture-and-systems.md#導覽深度平衡-navigation-depth-balance)

---

## 一致連通法則 (Law of Uniform Connectedness)

透過線段、步驟軌道或括號導線等明確視覺連接串聯的元素，其關聯性在知覺上遠強於單靠距離或外觀相似所建立的分組。

**Prompt 範例:**

```text
請在 CI/CD 部署時間軸套用一致連通法則（Law of Uniform Connectedness）：以連續的垂直軌道與狀態節點串起相依的管線階段，讓使用者一眼辨識執行順序與因果關聯。
```

**標籤:** `ux-psychology` `gestalt` `visual-design`

**相關術語:** [接近性原則](./ux-psychology.md#接近性原則-law-of-proximity) · [共同區域原則](./ux-psychology.md#共同區域原則-law-of-common-region) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy)

---

## 簡潔法則（完形法則） (Law of Prägnanz (Good Figure))

人眼會自動將複雜或模糊的視覺解讀為最簡單、對稱的形態以節省心智耗損；介面圖示、圖表標記與複合元件應採用簡潔明確的幾何形狀，避免繁複裝飾。

**Prompt 範例:**

```text
請對分析圖表圖例與自訂狀態徽章套用簡潔法則（Law of Prägnanz）：以辨識度高的基礎幾何形狀（圓形、三角形、方形）取代繁雜的多層圖示，確保縮小後仍能瞬間分辨資料序列。
```

**標籤:** `ux-psychology` `gestalt` `visual-design`

**相關術語:** [認知負荷](./ux-psychology.md#認知負荷-cognitive-load) · [圖地分離](./visual-hierarchy-and-layout.md#圖地分離-figure-ground-separation) · [介面框架極簡化](./visual-hierarchy-and-layout.md#介面框架極簡化-ui-chrome-minimization)

---

## 相似性法則 (Law of Similarity)

共享顏色、形狀、圓角或字體等視覺特徵的元素，即使空間相距甚遠也會被視為同類功能群組；因此可互動控制項必須與靜態標籤維持明確的視覺區隔。

**Prompt 範例:**

```text
請修正任務卡片中違反相似性法則（Law of Similarity）的設計：讓唯讀狀態膠囊採用柔和底色，將實心填色與描邊樣式專留給可點擊的篩選按鈕，避免使用者誤點靜態標籤。
```

**標籤:** `ux-psychology` `gestalt` `visual-design`

**相關術語:** [接近性原則](./ux-psychology.md#接近性原則-law-of-proximity) · [共同區域原則](./ux-psychology.md#共同區域原則-law-of-common-region) · [可供性](./interaction-patterns.md#可供性-affordance)

---

## 主動使用者悖論 (Paradox of the Active User)

使用者幾乎不看說明書或冗長的新手教學彈窗，而是會直接動手嘗試操作；應以直覺控制項、可編輯範例範本與即時行內提示取代前置文字牆。

**Prompt 範例:**

```text
請針對主動使用者悖論（Paradox of the Active User）重設流程編輯器：移除 5 頁式歡迎教學彈窗，改為直接載入可執行的範例管線，並在使用者首次互動節點時顯示即時行內提示。
```

**標籤:** `ux-psychology` `onboarding` `usability`

**相關術語:** [情境式引導](./interaction-patterns.md#情境式引導-contextual-onboarding) · [智慧預設值](./interaction-patterns.md#智慧預設值-smart-defaults) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 米勒定律 (Miller's Law)

人類工作記憶一次大約只能容納 7（±2）個有意義的資訊區塊；應限制單一選單或儀表板區塊的未分組項目數，並將長識別碼（如卡號、驗證碼）以空白分段提升可讀性。

**Prompt 範例:**

```text
請以米勒定律（Miller's Law）優化帳單與安全設定：將 16 碼卡號輸入與雙因素備用碼自動分為每 4 字元一組，並將 14 個未分類側邊欄連結整併為 3 個各有 4–5 項的具名群組。
```

**標籤:** `ux-psychology` `memory` `information-architecture`

**相關術語:** [組塊化](./ux-psychology.md#組塊化-chunking) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load) · [希克定律](./ux-psychology.md#希克定律-hicks-law)
