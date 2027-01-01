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
- [指令面板 (Command Palette)](#指令面板-command-palette)
- [行內編輯 (Inline Editing)](#行內編輯-inline-editing)
- [情境工具列 (Contextual Toolbar)](#情境工具列-contextual-toolbar)
- [破壞性操作確認 (Destructive Confirmation)](#破壞性操作確認-destructive-confirmation)
- [可復原操作 (Undoable Action)](#可復原操作-undoable-action)
- [直接操作 (Direct Manipulation)](#直接操作-direct-manipulation)
- [智慧預設值 (Smart Defaults)](#智慧預設值-smart-defaults)
- [分面搜尋 (Faceted Search)](#分面搜尋-faceted-search)
- [批次操作 (Bulk Actions)](#批次操作-bulk-actions)
- [情境式引導 (Contextual Onboarding)](#情境式引導-contextual-onboarding)
- [自動儲存與狀態指示 (Autosave with Status Indicator)](#自動儲存與狀態指示-autosave-with-status-indicator)
- [主從檢視模式 (Master-Detail Pattern)](#主從檢視模式-master-detail-pattern)
- [行內驗證 (Inline Validation)](#行內驗證-inline-validation)
- [可行動錯誤狀態 (Actionable Error State)](#可行動錯誤狀態-actionable-error-state)
- [空間連續性 (Spatial Continuity)](#空間連續性-spatial-continuity)
- [工作表停靠點（可調高度底部工作表） (Sheet Detents (Resizable Bottom Sheets))](#工作表停靠點可調高度底部工作表-sheet-detents-resizable-bottom-sheets)
- [容器變形轉場 (Container Transform Transition)](#容器變形轉場-container-transform-transition)
- [共享軸線轉場 (Shared Axis Transition)](#共享軸線轉場-shared-axis-transition)
- [預測式返回導覽 (Predictive Back Navigation)](#預測式返回導覽-predictive-back-navigation)
- [彈簧載入導覽目標 (Spring-Loaded Navigation Targets)](#彈簧載入導覽目標-spring-loaded-navigation-targets)
- [情境式權限引導 (Contextual Permission Priming)](#情境式權限引導-contextual-permission-priming)

---

## 漸進式揭露 (Progressive Disclosure)

先只顯示最核心的選項，等使用者需要時再展開進階設定或細節，避免一次呈現過多資訊造成負擔。

**Prompt 範例:**

```text
請用漸進式揭露（Progressive Disclosure）重構這個設定表單：預設只顯示 3 個基本欄位，將進階選項收在可展開的「進階設定」區塊內。
```

**標籤:** `ux` `information-architecture` `forms`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [空狀態](./interaction-patterns.md#空狀態-empty-state) · [智慧預設值](./interaction-patterns.md#智慧預設值-smart-defaults) · [展開與折疊語意（Disclosure Semantics）](../frontend/accessibility-engineering.md#展開與折疊語意disclosure-semantics-disclosure-accordion-semantics) · [漸進式工具揭露](../ai-engineering/agent-workflows.md#漸進式工具揭露-progressive-tool-disclosure) · [分頁自動與手動啟用模式（Tabs Activation）](../frontend/accessibility-engineering.md#分頁自動與手動啟用模式tabs-activation-tabs-automatic-vs-manual-activation) · [無障礙樹狀檢視與樹狀格線模式（Tree View / Treegrid）](../frontend/accessibility-engineering.md#無障礙樹狀檢視與樹狀格線模式tree-view-treegrid-accessible-tree-view-treegrid-pattern) · [互動時動態載入（Import on Interaction）](../frontend/performance.md#互動時動態載入import-on-interaction-import-on-interaction) · [即時上下文檢索（Just-in-Time Context Retrieval）](../ai-engineering/rag-and-retrieval.md#即時上下文檢索just-in-time-context-retrieval-just-in-time-context-retrieval)

---

## 空狀態 (Empty State)

當清單、儀表板或搜尋結果尚無資料時顯示的引導畫面，用來說明原因並提示使用者的下一步操作。

**Prompt 範例:**

```text
請為專案列表加上空狀態（Empty State）：當沒有任何項目時，顯示簡短說明、柔和圖示，以及一個主要的「建立專案」行動呼籲按鈕。
```

**標籤:** `ux` `onboarding` `feedback`

**相關術語:** [骨架屏](./interaction-patterns.md#骨架屏-skeleton-screen) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [情境式引導](./interaction-patterns.md#情境式引導-contextual-onboarding)

---

## 骨架屏 (Skeleton Screen)

在內容載入期間顯示與最終排版相似的低保真佔位區塊，以降低等待感並避免版面跳動。

**Prompt 範例:**

```text
請將個人檔案頁面的全頁載入轉圈圖示替換成骨架屏（Skeleton Screen），排版需對應頭像、標題區與三欄卡片網格。
```

**標籤:** `ux` `loading` `perceived-performance`

**相關術語:** [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [空狀態](./interaction-patterns.md#空狀態-empty-state) · [累積版面配置位移（CLS）防護](../frontend/performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [Suspense 邊界](../frontend/rendering-and-architecture.md#suspense-邊界-suspense-boundary) · [無障礙無限動態流模式（`role="feed"`）](../frontend/accessibility-engineering.md#無障礙無限動態流模式rolefeed-accessible-infinite-feed-pattern-rolefeed) · [第三方元件外觀模式（Facade）](../frontend/performance.md#第三方元件外觀模式facade-third-party-facade-pattern)

---

## 可供性 (Affordance)

介面元素上的視覺或互動線索，讓使用者一眼就知道該如何操作，例如按鈕陰影、拖曳手把或游標變化。

**Prompt 範例:**

```text
請強化可拖曳看板卡片的可供性（Affordance）：加上低調的拖曳手把圖示、滑鼠懸停時的浮起效果，以及 grab 游標樣式，讓使用者一眼就知道可以重新排序。
```

**標籤:** `ux` `visual-design` `usability`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation)

---

## 微互動 (Micro-interaction)

綁定在單一操作上的細緻動畫或回饋（例如切換開關、複製文字），用來即時確認系統已收到使用者的操作。

**Prompt 範例:**

```text
請為「複製 API 金鑰」按鈕加上細緻的微互動（Micro-interaction）：點擊後將複製圖示短暫轉為勾選圖示，並顯示 1.5 秒的「已複製」提示。
```

**標籤:** `ux` `animation` `feedback`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [GPU 合成層動畫](../frontend/performance.md#gpu-合成層動畫-gpu-composited-animations) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api) · [頓幀](../game-dev/mechanics.md#頓幀-hitstop)

---

## 指令面板 (Command Palette)

透過鍵盤快捷鍵（通常為 Cmd+K / Ctrl+K）喚出的全域搜尋與操作視窗，讓進階使用者無需滑鼠即可快速切換頁面或執行動作。

**Prompt 範例:**

```text
請設計一個 Cmd+K 指令面板（Command Palette），支援模糊搜尋導覽頁面、近期文件與快捷動作，並提供方向鍵選取與快捷鍵提示。
```

**標籤:** `ux` `keyboard-navigation` `productivity`

**相關術語:** [分面搜尋](./interaction-patterns.md#分面搜尋-faceted-search) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [作用域受控的鍵盤快捷鍵](../frontend/accessibility-engineering.md#作用域受控的鍵盤快捷鍵-scoped-keyboard-shortcuts) · [`aria-activedescendant` 虛擬焦點](../frontend/accessibility-engineering.md#aria-activedescendant-虛擬焦點-aria-activedescendant-virtual-focus)

---

## 行內編輯 (Inline Editing)

讓使用者直接在檢視畫面的原位點擊並修改內容，無需跳轉至獨立的編輯頁面或開啟彈出視窗。

**Prompt 範例:**

```text
請為任務詳情頁的標題與截止日期實作行內編輯（Inline Editing）：點擊標題即切換為聚焦的輸入框，按 Enter 儲存、按 Escape 取消。
```

**標籤:** `ux` `forms` `productivity`

**相關術語:** [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [自動儲存與狀態指示](./interaction-patterns.md#自動儲存與狀態指示-autosave-with-status-indicator) · [可供性](./interaction-patterns.md#可供性-affordance) · [輸入法組字邊界問題（IME `isComposing`）](../frontend/failure-modes-and-anti-patterns.md#輸入法組字邊界問題ime-iscomposing-ime-composition-edge-case-iscomposing)

---

## 情境工具列 (Contextual Toolbar)

僅在使用者選取特定物件或文字時浮現於鄰近位置的工具列，取消選取後自動隱藏，維持工作區整潔。

**Prompt 範例:**

```text
請在富文字編輯器中加入情境工具列（Contextual Toolbar）：當使用者反白文字時於選取區上方浮現粗體、斜體、連結與留言按鈕，並確保不會超出視窗邊界。
```

**標籤:** `ux` `editing` `progressive-disclosure`

**相關術語:** [批次操作](./interaction-patterns.md#批次操作-bulk-actions) · [行內編輯](./interaction-patterns.md#行內編輯-inline-editing) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [無障礙選單按鈕模式（Menu Button）](../frontend/accessibility-engineering.md#無障礙選單按鈕模式menu-button-accessible-menu-button-menubar-pattern)

---

## 破壞性操作確認 (Destructive Confirmation)

專為不可逆且高風險動作設計的刻意阻力（如輸入資源名稱或長按確認），防止使用者因習慣性點擊而誤刪重要資料。

**Prompt 範例:**

```text
請為刪除工作區實作破壞性操作確認（Destructive Confirmation）：要求使用者輸入工作區代稱後才啟用紅色的「刪除工作區」按鈕，並清楚列出將永久遺失的資料項目。
```

**標籤:** `ux` `safety` `friction`

**相關術語:** [可復原操作](./interaction-patterns.md#可復原操作-undoable-action) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [進階升級驗證（Step-Up Authentication）](../security/authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [人工介入審批（HITL）](../ai-engineering/agent-workflows.md#人工介入審批hitl-human-in-the-loop-hitl-approval) · [警示對話框（Alert Dialog）與一般彈窗區分](../frontend/accessibility-engineering.md#警示對話框alert-dialog與一般彈窗區分-alert-dialog-vs-standard-modal-dialog)

---

## 可復原操作 (Undoable Action)

對於可逆操作不跳出打斷流程的確認視窗，而是立即執行並搭配一個附帶限時「復原」按鈕的非阻斷提示條。

**Prompt 範例:**

```text
請將封存對話的確認彈窗改為可復原操作（Undoable Action）：點擊後立即封存該對話，並在底部顯示維持 6 秒的提示條與「復原」按鈕，點擊即可還原回原位。
```

**標籤:** `ux` `feedback` `safety`

**相關術語:** [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [微互動](./interaction-patterns.md#微互動-micro-interaction) · [指令模式輸入與重播](../game-dev/mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays)

---

## 直接操作 (Direct Manipulation)

讓使用者透過拖曳、縮放、滑動或排序直接操控畫面上的視覺物件並即時看到變化，而不必透過間接的表單輸入數值。

**Prompt 範例:**

```text
請為行事曆排程加入直接操作（Direct Manipulation）：讓使用者可以直接拖曳行程區塊來改期，並拉動底部邊緣以 15 分鐘為單位調整時長，同時即時預覽時間區間。
```

**標籤:** `ux` `interaction` `usability`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [行內編輯](./interaction-patterns.md#行內編輯-inline-editing) · [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [無障礙滑桿與雙滑塊區間模式（Slider Pattern）](../frontend/accessibility-engineering.md#無障礙滑桿與雙滑塊區間模式slider-pattern-accessible-slider-multi-thumb-range-pattern)

---

## 智慧預設值 (Smart Defaults)

依據使用者情境預先填入最可能的表單欄位、篩選條件或設定值，讓常見任務以最少輸入即可完成。

**Prompt 範例:**

```text
請為發票建立表單套用智慧預設值（Smart Defaults）：自動偵測使用者的幣別與時區、將到期日預設為 30 天後，並自動預填下一個流水發票編號。
```

**標籤:** `ux` `forms` `onboarding`

**相關術語:** [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [行內驗證](./interaction-patterns.md#行內驗證-inline-validation)

---

## 分面搜尋 (Faceted Search)

結合關鍵字搜尋與多維度可組合篩選條件，並在每個選項旁顯示即時符合筆數與可一鍵移除的篩選標籤。

**Prompt 範例:**

```text
請為商品目錄建立分面搜尋（Faceted Search）側邊欄，支援多選分類、價格區間與庫存狀態，在各選項旁顯示即時筆數，並於結果上方列出可單獨移除的篩選膠囊標籤。
```

**標籤:** `ux` `search` `filtering`

**相關術語:** [指令面板](./interaction-patterns.md#指令面板-command-palette) · [空狀態](./interaction-patterns.md#空狀態-empty-state) · [URL 作為狀態來源](../frontend/state-and-data-fetching.md#url-作為狀態來源-url-search-params-as-state) · [結構化查詢篩選與排序](../backend/api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting) · [無障礙組合框模式（Combobox Pattern）](../frontend/accessibility-engineering.md#無障礙組合框模式combobox-pattern-accessible-combobox-pattern)

---

## 批次操作 (Bulk Actions)

支援多筆選取（包含 Shift 連續範圍選取）並搭配浮動操作列，讓使用者能一次大量更新、標記或刪除多個項目。

**Prompt 範例:**

```text
請為通知表格加入批次操作（Bulk Actions）：支援勾選與 Shift 鍵範圍連選，在畫面底部顯示已選筆數的固定操作列，並提供「標為已讀」、「指派」與「封存」功能。
```

**標籤:** `ux` `tables` `productivity`

**相關術語:** [情境工具列](./interaction-patterns.md#情境工具列-contextual-toolbar) · [可復原操作](./interaction-patterns.md#可復原操作-undoable-action) · [批次 API 局部失敗語意](../backend/api-design.md#批次-api-局部失敗語意-partial-failure-in-batch-apis) · [無障礙資料表格語意](../frontend/accessibility-engineering.md#無障礙資料表格語意-accessible-data-table-semantics)

---

## 情境式引導 (Contextual Onboarding)

在使用者實際接觸到某功能時才即時呈現輕量提示或任務清單，取代一登入就強制播放的多頁阻斷式教學彈窗。

**Prompt 範例:**

```text
請將阻斷式的歡迎輪播彈窗改為情境式引導（Contextual Onboarding）：在儀表板顯示可收合的入門任務清單，並在使用者首次開啟自動化建構器時才顯示單行引導提示。
```

**標籤:** `ux` `onboarding` `guidance`

**相關術語:** [空狀態](./interaction-patterns.md#空狀態-empty-state) · [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 自動儲存與狀態指示 (Autosave with Status Indicator)

在背景持續保存使用者修改，同時於介面清楚顯示即時狀態（「儲存中…」、「已儲存」或「離線重試中」），消除資料遺失的焦慮。

**Prompt 範例:**

```text
請為文件編輯器頂部加入自動儲存與狀態指示（Autosave with Status Indicator）：輸入暫停後自動存檔，平順切換「儲存中…」、「已儲存」與「儲存失敗・重試」狀態，並僅在有未同步變更時於關閉頁面前提醒。
```

**標籤:** `ux` `forms` `feedback`

**相關術語:** [行內編輯](./interaction-patterns.md#行內編輯-inline-editing) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [防抖](../frontend/performance.md#防抖-debounce) · [離線變更佇列](../frontend/state-and-data-fetching.md#離線變更佇列-offline-mutation-queue)

---

## 主從檢視模式 (Master-Detail Pattern)

在畫面一側常駐可快速瀏覽的項目清單，另一側同步呈現所選項目的完整詳情，讓使用者不必反覆換頁或遺失捲動位置即可高效切換檢視。

**Prompt 範例:**

```text
請將客服工單收件匣重構為主從檢視模式（Master-Detail Pattern）：左側保留可篩選的工單清單並高亮目前選取列，右側顯示完整對話串，在行動裝置上則自動摺疊為逐層進入視圖。
```

**標籤:** `ux` `navigation` `layout`

**相關術語:** [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [批次操作](./interaction-patterns.md#批次操作-bulk-actions) · [URL 作為狀態來源](../frontend/state-and-data-fetching.md#url-作為狀態來源-url-search-params-as-state)

---

## 行內驗證 (Inline Validation)

在表單欄位旁即時檢查輸入內容，遵循「早獎勵、晚懲罰」原則：於失焦或送出時提示明確錯誤，修正為合法值時則立即清除錯誤狀態。

**Prompt 範例:**

```text
請為註冊表單實作行內驗證（Inline Validation）：在欄位失焦時才檢查電子郵件與密碼規則（不要在剛輸入第一個字時就報錯），於欄位下方提供具體修正建議，並在輸入合規的瞬間立刻消除錯誤提示。
```

**標籤:** `ux` `forms` `feedback`

**相關術語:** [智慧預設值](./interaction-patterns.md#智慧預設值-smart-defaults) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [結構描述驅動表單驗證](../frontend/state-and-data-fetching.md#結構描述驅動表單驗證-schema-driven-form-validation) · [程式化表單錯誤關聯](../frontend/accessibility-engineering.md#程式化表單錯誤關聯-programmatic-error-association)

---

## 可行動錯誤狀態 (Actionable Error State)

以白話說明發生問題的原因、完整保留使用者已輸入的內容，並提供「重試」、「修改」或「聯繫支援」等明確下一步操作的錯誤畫面。

**Prompt 範例:**

```text
請將結帳頁通用的「發生錯誤 (500)」警示改為可行動錯誤狀態（Actionable Error State）：保留已填寫的收件地址、明確告知尚未扣款，並提供一鍵「重新嘗試付款」按鈕。
```

**標籤:** `ux` `feedback` `resilience`

**相關術語:** [行內驗證](./interaction-patterns.md#行內驗證-inline-validation) · [空狀態](./interaction-patterns.md#空狀態-empty-state) · [自動儲存與狀態指示](./interaction-patterns.md#自動儲存與狀態指示-autosave-with-status-indicator) · [錯誤邊界](../frontend/rendering-and-architecture.md#錯誤邊界-error-boundary) · [ARIA 即時區域（Live Region）](../frontend/accessibility-engineering.md#aria-即時區域live-region-aria-live-regions) · [問題詳情格式（RFC 9457）](../backend/api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [結構化拒答處理（Structured Refusal Handling）](../ai-engineering/llm-integration.md#結構化拒答處理structured-refusal-handling-structured-refusal-handling)

---

## 空間連續性 (Spatial Continuity)

在介面切換時維持物件位置的視覺連貫（例如將點擊的卡片平滑展開為詳情頁標頭），讓使用者自然理解新畫面的來源與返回方向。

**Prompt 範例:**

```text
請在開啟相簿項目時套用空間連續性（Spatial Continuity）：讓縮圖從網格原位平滑展開至燈箱檢視，關閉時再收合回原本位置，同時尊重系統的減少動態效果偏好設定。
```

**標籤:** `ux` `animation` `navigation`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## 工作表停靠點（可調高度底部工作表） (Sheet Detents (Resizable Bottom Sheets))

為底部工作表定義離散停靠高度（如預覽、半高、全展開）與頂部拖曳把手，讓使用者自由拉動檢視詳情或收合，並在非模態模式下持續操作背景畫布。

**Prompt 範例:**

```text
請為行動版地圖詳情面板實作工作表停靠點（Sheet Detents）：預設以非模態 40% 中等高度開啟讓上方地圖仍可拖曳，提供清楚的拖曳把手，並支援在 20% 預覽、45% 中等與 92% 全展開之間平滑吸附。
```

**標籤:** `ux` `mobile` `interaction`

**相關術語:** [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [輔助窗格標準版面](./visual-hierarchy-and-layout.md#輔助窗格標準版面-supporting-pane-canonical-layout) · [安全區域內距](./visual-hierarchy-and-layout.md#安全區域內距-safe-area-insets) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](../frontend/accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [焦點陷阱（Focus Trap）](../frontend/accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [捲動穿透與背景捲動外溢（Scroll Chaining & Bleed）](../frontend/failure-modes-and-anti-patterns.md#捲動穿透與背景捲動外溢scroll-chaining-bleed-scroll-chaining-background-scroll-bleed)

---

## 容器變形轉場 (Container Transform Transition)

讓觸發來源的持久容器（如卡片、清單列或浮動操作按鈕）直接平滑變形並展開為目標畫面邊界，使使用者清楚追蹤新視圖的空間來源與返回軌跡。

**Prompt 範例:**

```text
請在點擊筆記卡片或「撰寫」浮動按鈕時套用容器變形轉場（Container Transform Transition）：平滑插值元素的邊界尺寸、圓角與表面層級至完整編輯頁，並在啟用 prefers-reduced-motion 時回退為快速淡入淡出。
```

**標籤:** `ux` `animation` `navigation`

**相關術語:** [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [動態編排](./information-architecture-and-systems.md#動態編排-motion-choreography) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api) · [減少動態效果適配（prefers-reduced-motion）](../frontend/accessibility-engineering.md#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation) · [GPU 合成層動畫](../frontend/performance.md#gpu-合成層動畫-gpu-composited-animations)

---

## 共享軸線轉場 (Shared Axis Transition)

讓具結構關聯的視圖沿同一 X、Y 或 Z 軸協同移動——例如多步驟精靈或同層分頁沿 X 軸滑動、父子層級鑽取沿 Z 軸縮放淡入——藉此強化導覽方向感。

**Prompt 範例:**

```text
請為多步驟引導精靈套用共享軸線轉場（Shared Axis Transition）：前進與返回時讓前後步驟沿 X 軸同步滑動並搭配淡入淡出（返回時反轉方向），同時在系統啟用減少動態偏好時停用位移。
```

**標籤:** `ux` `animation` `navigation`

**相關術語:** [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [動態編排](./information-architecture-and-systems.md#動態編排-motion-choreography) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [減少動態效果適配（prefers-reduced-motion）](../frontend/accessibility-engineering.md#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## 預測式返回導覽 (Predictive Back Navigation)

在使用者從螢幕邊緣滑動返回的過程中即時縮放當前畫面並透出上一頁目標，讓使用者在放開手指前就能預覽返回去向並隨時取消誤觸。

**Prompt 範例:**

```text
請為行動版詳情頁支援預測式返回導覽（Predictive Back Navigation）：將邊緣側滑進度綁定至當前畫面的縮放與位移並即時顯露底層清單頁，滑動超過 35% 門檻才提交返回。
```

**標籤:** `ux` `mobile` `navigation`

**相關術語:** [空間連續性](./interaction-patterns.md#空間連續性-spatial-continuity) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [動態編排](./information-architecture-and-systems.md#動態編排-motion-choreography) · [前進後退快取失效與恢復陷阱（bfcache Invalidation）](../frontend/failure-modes-and-anti-patterns.md#前進後退快取失效與恢復陷阱bfcache-invalidation-backforward-cache-bfcache-invalidation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## 彈簧載入導覽目標 (Spring-Loaded Navigation Targets)

讓資料夾、側邊欄分頁或行事曆區間等目標在使用者拖曳物件懸停片刻後自動展開或切換，省去必須先放下、切換頁面再重新拖曳的繁瑣流程。

**Prompt 範例:**

```text
請為檔案管理員側邊欄加入彈簧載入導覽目標（Spring-Loaded Navigation Targets）：當使用者拖曳文件懸停於摺疊資料夾或工作區分頁達 600ms 時，給予閃爍回饋並自動展開，讓使用者直接拖放至子層。
```

**標籤:** `ux` `interaction` `ergonomics`

**相關術語:** [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [可供性](./interaction-patterns.md#可供性-affordance) · [微互動](./interaction-patterns.md#微互動-micro-interaction)

---

## 情境式權限引導 (Contextual Permission Priming)

將系統或瀏覽器權限請求（相機、通知、定位）延後至使用者實際觸發相關功能的當下，並先以簡短應用內說明清楚呈現好處與可拒絕選項，大幅提升授權率與信任感。

**Prompt 範例:**

```text
請為推播通知實作情境式權限引導（Contextual Permission Priming）：切勿在註冊時就彈出瀏覽器通知授權；改在使用者訂閱部署告警後，先以行內卡片說明通知價值並提供「啟用通知」與「暫不需要」選項。
```

**標籤:** `ux` `onboarding` `trust`

**相關術語:** [情境式引導](./interaction-patterns.md#情境式引導-contextual-onboarding) · [UX 微文案](./information-architecture-and-systems.md#ux-微文案-ux-microcopy) · [反暗黑模式設計](./information-architecture-and-systems.md#反暗黑模式設計-anti-dark-pattern-design) · [進階升級驗證（Step-Up Authentication）](../security/authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication)
