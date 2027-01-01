---
title: "邊界情境、失效模式與反模式"
domain: ui-ux
topic: failure-modes-and-anti-patterns
lang: zh-Hant
tags:
  - ui-ux
  - failure-modes-and-anti-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ui-ux/failure-modes-and-anti-patterns.md) | **繁體中文** | [日本語](../../ja/ui-ux/failure-modes-and-anti-patterns.md)

# 邊界情境、失效模式與反模式

> **UI / UX 設計** — 在正式環境中容易悄悄破壞可用性、信任感與無障礙體驗的細微 UX 失效模式、互動反模式與邊界陷阱。

## 本頁術語

- [彈窗疊彈窗反模式 (Modal Stacking (Modal-on-Modal))](#彈窗疊彈窗反模式-modal-stacking-modal-on-modal)
- [錯誤可供性 (False Affordance)](#錯誤可供性-false-affordance)
- [通知與吐司訊息疲勞 (Notification & Toast Fatigue)](#通知與吐司訊息疲勞-notification-toast-fatigue)
- [確認疲勞（反射性略過） (Confirmation Fatigue (Reflexive Dismissal))](#確認疲勞反射性略過-confirmation-fatigue-reflexive-dismissal)
- [過早驗證（早獎勵、晚懲罰原則） (Premature Validation (Reward Early, Punish Late))](#過早驗證早獎勵晚懲罰原則-premature-validation-reward-early-punish-late)
- [跳跳桿效應（反覆進出列表） (Pogo-Sticking)](#跳跳桿效應反覆進出列表-pogo-sticking)
- [神秘肉導覽（無標籤純圖示歧義） (Mystery Meat Navigation (Icon-Only Ambiguity))](#神秘肉導覽無標籤純圖示歧義-mystery-meat-navigation-icon-only-ambiguity)
- [自動輪播反模式 (Auto-Advancing Carousel Anti-Pattern)](#自動輪播反模式-auto-advancing-carousel-anti-pattern)
- [載入狀態閃爍（轉圈快閃） (Loading State Flicker (Flash of Spinner))](#載入狀態閃爍轉圈快閃-loading-state-flicker-flash-of-spinner)
- [靜默失敗 (Silent Failure)](#靜默失敗-silent-failure)
- [部分失敗與降級狀態介面 (Partial Failure & Degraded State UI)](#部分失敗與降級狀態介面-partial-failure-degraded-state-ui)
- [樂觀更新回滾錯愕 (Optimistic Rollback Disorientation)](#樂觀更新回滾錯愕-optimistic-rollback-disorientation)
- [未儲存變更遺失（髒狀態防護） (Unsaved Changes Loss (Dirty-State Guard))](#未儲存變更遺失髒狀態防護-unsaved-changes-loss-dirty-state-guard)
- [捲動劫持與捲動陷阱 (Scroll-Jacking & Scroll-Trapping)](#捲動劫持與捲動陷阱-scroll-jacking-scroll-trapping)
- [固定導覽列與懸浮元件遮擋 (Sticky & Fixed Chrome Obstruction)](#固定導覽列與懸浮元件遮擋-sticky-fixed-chrome-obstruction)
- [盲目文字截斷（無法還原的省略號） (Blind Text Truncation (Unrecoverable Ellipsis))](#盲目文字截斷無法還原的省略號-blind-text-truncation-unrecoverable-ellipsis)
- [無說明停用按鈕之謎 (Disabled Control Without Explanation)](#無說明停用按鈕之謎-disabled-control-without-explanation)
- [RTL 與雙向文字排版破版 (RTL & Bidirectional (BiDi) Layout Breakage)](#rtl-與雙向文字排版破版-rtl-bidirectional-bidi-layout-breakage)
- [過度模態化（濫用阻斷式對話框） (Unjustified Modality (Overusing Blocking Dialogs))](#過度模態化濫用阻斷式對話框-unjustified-modality-overusing-blocking-dialogs)
- [過早權限請求牆 (Premature Permission Wall)](#過早權限請求牆-premature-permission-wall)
- [連鎖氣泡彈窗陷阱 (Cascading Popover Trap)](#連鎖氣泡彈窗陷阱-cascading-popover-trap)

---

## 彈窗疊彈窗反模式 (Modal Stacking (Modal-on-Modal))

在既有彈窗上方再開啟第二層彈窗的做法，會破壞 Esc 鍵關閉預期、疊加遮罩黑幕、弄亂焦點還原，並讓行動端使用者陷入多層捲動鎖定。

```mermaid
flowchart LR
  Page["Page"] --> M1["Modal 1"] --> M2["Modal 2"] --> M3["Modal 3 (Lost Context!)"]
```

**Prompt 範例:**

```text
請消除帳單設定中的彈窗疊彈窗反模式（Modal Stacking）：不要在編輯信用卡彈窗上再開一個確認彈窗，改為在同一彈窗內切換至行內確認步驟並提供返回按鈕。
```

**標籤:** `anti-pattern` `modals` `interaction`

**相關術語:** [漸進式揭露](./interaction-patterns.md#漸進式揭露-progressive-disclosure) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [焦點陷阱（Focus Trap）](../frontend/accessibility-engineering.md#焦點陷阱focus-trap-focus-trap) · [程式化焦點復原](../frontend/accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](../frontend/accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [HTML `inert` 惰性屬性](../frontend/accessibility-engineering.md#html-inert-惰性屬性-html-inert-attribute)

---

## 錯誤可供性 (False Affordance)

誤導使用者以為靜態元素可互動的視覺線索（例如加底線的非連結文字、與按鈕長相相同的狀態標籤，或無法點擊卻有懸停浮起效果的卡片），會引發無效連點並損耗信任感。

**Prompt 範例:**

```text
請檢查分析儀表板的錯誤可供性（False Affordance）：讓唯讀狀態標籤與可點擊篩選膠囊在視覺上明確區隔、移除非連結標題的底線，並拿掉不可點擊 KPI 卡片的指標游標。
```

**標籤:** `anti-pattern` `usability` `visual-design`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [非色彩依賴標示](./information-architecture-and-systems.md#非色彩依賴標示-color-independent-signifiers) · [神秘肉導覽（無標籤純圖示歧義）](./failure-modes-and-anti-patterns.md#神秘肉導覽無標籤純圖示歧義-mystery-meat-navigation-icon-only-ambiguity) · [Div 湯與過度 ARIA 化（違反 ARIA 第一原則）](../frontend/failure-modes-and-anti-patterns.md#div-湯與過度-aria-化違反-aria-第一原則-div-soup-aria-over-engineering-first-rule-of-aria-violation)

---

## 通知與吐司訊息疲勞 (Notification & Toast Fatigue)

對每個日常微操作甚至嚴重錯誤都頻繁彈出自動消失的 Toast 通知，不僅會讓使用者養成忽略習慣、遮擋角落按鈕，更會讓關鍵錯誤訊息在讀完前就消失。

**Prompt 範例:**

```text
請改善工作區的通知疲勞（Notification Fatigue）：將「已複製」、「已儲存」等日常提示改為按鈕或標頭的行內微回饋、限制同時最多顯示一則 Toast，並將重要錯誤改以持久橫幅或行內提示呈現而非自動消失的彈窗。
```

**標籤:** `anti-pattern` `feedback` `ux`

**相關術語:** [微互動](./interaction-patterns.md#微互動-micro-interaction) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [橫幅盲視](./ux-psychology.md#橫幅盲視-banner-blindness) · [ARIA 即時區域（Live Region）](../frontend/accessibility-engineering.md#aria-即時區域live-region-aria-live-regions)

---

## 確認疲勞（反射性略過） (Confirmation Fatigue (Reflexive Dismissal))

在日常或可復原操作上過度使用「確定要執行嗎？」對話框，導致使用者養成不讀內容就直接點「確認」的肌肉記憶，反而在真正不可逆的危險操作時失去防護效果。

**Prompt 範例:**

```text
請消除任務看板中的確認疲勞（Confirmation Fatigue）：移除封存與移動卡片等可復原操作的二次確認彈窗，改用即時「復原」提示條，僅將確認對話框保留給永久刪除操作。
```

**標籤:** `anti-pattern` `error-prevention` `psychology`

**相關術語:** [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [可復原操作](./interaction-patterns.md#可復原操作-undoable-action) · [防呆設計](./ux-psychology.md#防呆設計-poka-yoke-error-prevention) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load)

---

## 過早驗證（早獎勵、晚懲罰原則） (Premature Validation (Reward Early, Punish Late))

使用者才剛輸入第一個字元、尚未填完欄位就立刻跳出紅色錯誤訊息，造成版面跳動與焦慮；正確原則為「早獎勵、晚懲罰」：失焦或送出時才顯示新錯誤，一旦修正即於輸入當下立刻消除錯誤。

**Prompt 範例:**

```text
請依「早獎勵、晚懲罰」原則修正註冊表單的過早驗證（Premature Validation）：等到欄位失焦或送出表單時才顯示新的錯誤提示，但使用者修正輸入後要在下一次鍵擊立刻清除該錯誤。
```

**標籤:** `anti-pattern` `forms` `usability`

**相關術語:** [行內驗證](./interaction-patterns.md#行內驗證-inline-validation) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [UX 微文案](./information-architecture-and-systems.md#ux-微文案-ux-microcopy) · [結構描述驅動表單驗證](../frontend/state-and-data-fetching.md#結構描述驅動表單驗證-schema-driven-form-validation) · [輸入法組字邊界問題（IME `isComposing`）](../frontend/failure-modes-and-anti-patterns.md#輸入法組字邊界問題ime-iscomposing-ime-composition-edge-case-iscomposing)

---

## 跳跳桿效應（反覆進出列表） (Pogo-Sticking)

列表項目缺乏足夠判斷資訊，或返回列表時捲動位置與篩選條件被重置，導致使用者不得不在列表頁與詳情頁之間反覆來回切換的導覽失效模式。

```mermaid
flowchart LR
  List["Search Results"] -->|"Click Item 1"| D1["Detail 1 (Wrong)"]
  D1 -->|"Back"| List
  List -->|"Click Item 2"| D2["Detail 2 (Wrong)"]
  D2 -->|"Back"| List
```

**Prompt 範例:**

```text
請避免候選人搜尋清單出現跳跳桿效應（Pogo-Sticking）：在每列直接呈現關鍵判斷欄位（地點、資歷、到職時間）、加入快速預覽側抽屜，並在返回時完整保留 URL 篩選參數與原捲動位置。
```

**標籤:** `failure-mode` `navigation` `search`

**相關術語:** [資訊氣味](./information-architecture-and-systems.md#資訊氣味-information-scent) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [主從檢視模式](./interaction-patterns.md#主從檢視模式-master-detail-pattern) · [分面搜尋](./interaction-patterns.md#分面搜尋-faceted-search) · [URL 作為狀態來源](../frontend/state-and-data-fetching.md#url-作為狀態來源-url-search-params-as-state) · [前進後退快取失效與恢復陷阱（bfcache Invalidation）](../frontend/failure-modes-and-anti-patterns.md#前進後退快取失效與恢復陷阱bfcache-invalidation-backforward-cache-bfcache-invalidation) · [無障礙無限動態流模式（`role="feed"`）](../frontend/accessibility-engineering.md#無障礙無限動態流模式rolefeed-accessible-infinite-feed-pattern-rolefeed)

---

## 神秘肉導覽（無標籤純圖示歧義） (Mystery Meat Navigation (Icon-Only Ambiguity))

使用沒有文字標籤的抽象圖示或隱晦觸發器，迫使使用者必須猜測或滑鼠懸停才知道功能，不僅增加桌面端認知負荷，在觸控裝置上更完全失效。

**Prompt 範例:**

```text
請檢查編輯器工具列與側邊欄是否存在神秘肉導覽（Mystery Meat Navigation）：為非通用圖示補上簡潔可見的文字標籤，僅將純圖示按鈕保留給關閉、搜尋、設定等高度通用符號並附上無障礙標籤與提示。
```

**標籤:** `anti-pattern` `navigation` `usability`

**相關術語:** [可供性](./interaction-patterns.md#可供性-affordance) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [錯誤可供性](./failure-modes-and-anti-patterns.md#錯誤可供性-false-affordance) · [UX 微文案](./information-architecture-and-systems.md#ux-微文案-ux-microcopy) · [無障礙名稱計算（Accessible Name）](../frontend/accessibility-engineering.md#無障礙名稱計算accessible-name-accessible-name-computation)

---

## 自動輪播反模式 (Auto-Advancing Carousel Anti-Pattern)

將重要資訊或行動呼籲藏在自動切換的橫幅輪播中，容易引發橫幅盲視、第一張之後幾乎零點擊、打斷閱讀節奏，且對前庭敏感使用者造成無障礙困擾。

**Prompt 範例:**

```text
請移除首頁的自動輪播反模式（Auto-Advancing Carousel）：改用單一聚焦的主視覺價值主張，並在下方搭配靜態三欄特色卡片網格，讓所有核心賣點不靠自動切換即可一目了然。
```

**標籤:** `anti-pattern` `layout` `accessibility`

**相關術語:** [橫幅盲視](./ux-psychology.md#橫幅盲視-banner-blindness) · [首屏可視區](./visual-hierarchy-and-layout.md#首屏可視區-above-the-fold) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [減少動態效果適配（prefers-reduced-motion）](../frontend/accessibility-engineering.md#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation)

---

## 載入狀態閃爍（轉圈快閃） (Loading State Flicker (Flash of Spinner))

在極快回應（30–80ms）時仍瞬間閃現轉圈或骨架屏，反而造成刺眼雜訊並讓介面顯得卡頓；應設定延遲顯示門檻（如 150–250ms），一旦顯示則維持最短停留時間（約 300ms）避免閃爍。

```mermaid
flowchart LR
  Req["Fast Request (60ms)"] --> Delay{"Took > 150ms?"}
  Delay -->|No| Render["Show Content Directly (No Spinner Flash)"]
  Delay -->|Yes| Spinner["Show Spinner (Min 300ms Display)"]
```

**Prompt 範例:**

```text
請消除搜尋結果面板的載入狀態閃爍（Loading State Flicker）：僅在請求超過 200ms 時才顯示骨架屏，且一旦顯示就至少保留 300ms 後再淡入結果。
```

**標籤:** `edge-case` `loading` `perceived-performance`

**相關術語:** [骨架屏](./interaction-patterns.md#骨架屏-skeleton-screen) · [多爾蒂門檻](./ux-psychology.md#多爾蒂門檻-doherty-threshold) · [感知效能](./ux-psychology.md#感知效能-perceived-performance) · [元件狀態矩陣](./information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix) · [主題與權限閃爍（Theme & Auth Flicker）](../frontend/failure-modes-and-anti-patterns.md#主題與權限閃爍theme-auth-flicker-theme-auth-flicker-client-only-hydration-flash) · [首字延遲時間（TTFT）](../ai-engineering/llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft)

---

## 靜默失敗 (Silent Failure)

當使用者操作失敗（網路逾時、權限不足、剪貼簿被拒或儲存中斷）時介面卻毫無任何回饋的嚴重失效模式，導致使用者誤以為操作已成功，或困惑地反覆點擊。

**Prompt 範例:**

```text
請消除所有資料變更按鈕與複製功能的靜默失敗（Silent Failure）：確保每次請求失敗、離線狀態或權限錯誤都能呈現明確且可採取行動的錯誤提示與重試途徑。
```

**標籤:** `failure-mode` `feedback` `resilience`

**相關術語:** [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [樂觀更新回滾錯愕](./failure-modes-and-anti-patterns.md#樂觀更新回滾錯愕-optimistic-rollback-disorientation) · [自動儲存與狀態指示](./interaction-patterns.md#自動儲存與狀態指示-autosave-with-status-indicator) · [元件狀態矩陣](./information-architecture-and-systems.md#元件狀態矩陣-component-state-matrix)

---

## 部分失敗與降級狀態介面 (Partial Failure & Degraded State UI)

在多區塊儀表板或批次操作中，當單一子請求或部分項目失敗時，仍保持其餘正常區塊可用，並為失敗區塊或失敗項目提供隔離錯誤提示與「僅重試失敗項目」控制項。

**Prompt 範例:**

```text
請為多區塊儀表板與批次邀請流程設計部分失敗介面（Partial Failure UI）：讓每個卡片各自隔離錯誤並提供單獨重試，避免單一 API 失敗弄白整頁；批次邀請則回報「18 筆成功、2 筆失敗」並提供「重試失敗的 2 筆」按鈕。
```

**標籤:** `edge-case` `resilience` `feedback`

**相關術語:** [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [批次操作](./interaction-patterns.md#批次操作-bulk-actions) · [錯誤邊界](../frontend/rendering-and-architecture.md#錯誤邊界-error-boundary) · [靜默失敗](./failure-modes-and-anti-patterns.md#靜默失敗-silent-failure) · [批次 API 局部失敗語意](../backend/api-design.md#批次-api-局部失敗語意-partial-failure-in-batch-apis)

---

## 樂觀更新回滾錯愕 (Optimistic Rollback Disorientation)

樂觀更新在幾秒後因伺服器失敗而靜靜彈回原狀的突兀體驗——此時使用者往往已捲走或切換任務，輸入內容卻憑空消失且不知原因；應保留草稿、標示回滾對象並提供一鍵重試。

**Prompt 範例:**

```text
請強化留言輸入框與看板拖曳功能，避免樂觀更新回滾錯愕（Optimistic Rollback Disorientation）：當伺服器拒絕變更時，完整保留使用者剛輸入的草稿或高亮彈回的卡片，並附上明確錯誤說明與一鍵重試按鈕。
```

**標籤:** `failure-mode` `feedback` `state`

**相關術語:** [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [靜默失敗](./failure-modes-and-anti-patterns.md#靜默失敗-silent-failure) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [可復原操作](./interaction-patterns.md#可復原操作-undoable-action) · [樂觀更新回滾不同步（Optimistic Rollback Desync）](../frontend/failure-modes-and-anti-patterns.md#樂觀更新回滾不同步optimistic-rollback-desync-optimistic-update-rollback-desync) · [重複提交競態（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#重複提交競態double-submit-race-double-submit-duplicate-mutation-race)

---

## 未儲存變更遺失（髒狀態防護） (Unsaved Changes Loss (Dirty-State Guard))

在手動儲存的表單或編輯器中，因誤點遮罩背景、點擊側邊導覽或重新整理而直接遺失大量編輯內容；同時須精準追蹤實際變更，避免未修改或已儲存後仍誤跳警告。

```mermaid
flowchart LR
  Dirty["Form Has Unsaved Edits"] --> Nav["User Clicks Leave / Back"]
  Nav --> Guard{"Dirty-State Guard"}
  Guard -->|Stay| Dirty
  Guard -->|Discard| Leave["Navigate Away"]
```

**Prompt 範例:**

```text
請為設定編輯器與側邊抽屜表單加上髒狀態防護，避免未儲存變更遺失（Unsaved Changes Loss）：精準追蹤欄位是否真的有異動，有未儲存內容時攔截誤點背景關閉與路由跳轉，並在儲存成功或重設後立即解除警告。
```

**標籤:** `edge-case` `forms` `error-prevention`

**相關術語:** [自動儲存與狀態指示](./interaction-patterns.md#自動儲存與狀態指示-autosave-with-status-indicator) · [破壞性操作確認](./interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [防呆設計](./ux-psychology.md#防呆設計-poka-yoke-error-prevention) · [UI 狀態機](../frontend/state-and-data-fetching.md#ui-狀態機-ui-state-machine)

---

## 捲動劫持與捲動陷阱 (Scroll-Jacking & Scroll-Trapping)

強行覆寫瀏覽器原生捲動速度與物理慣性，或在頁面中嵌入會吞掉滑鼠滾輪與觸控手勢的地圖、程式碼區塊或巢狀捲動容器，導致使用者被困在該區塊無法繼續往下捲動。

**Prompt 範例:**

```text
請移除產品頁面的捲動劫持與捲動陷阱（Scroll-Jacking & Scroll-Trapping）：恢復瀏覽器原生捲動手感、讓嵌入式地圖需先點擊或按住 Cmd/Ctrl 才啟用滾輪縮放，並避免巢狀容器在邊界卡住整頁捲動。
```

**標籤:** `anti-pattern` `interaction` `accessibility`

**相關術語:** [動態編排](./information-architecture-and-systems.md#動態編排-motion-choreography) · [減少動態效果適配（prefers-reduced-motion）](../frontend/accessibility-engineering.md#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation) · [拇指熱區人因設計](./information-architecture-and-systems.md#拇指熱區人因設計-thumb-zone-ergonomics) · [固定導覽列與懸浮元件遮擋](./failure-modes-and-anti-patterns.md#固定導覽列與懸浮元件遮擋-sticky-fixed-chrome-obstruction) · [阻塞捲動的非被動監聽器（Non-Passive Listeners）](../frontend/failure-modes-and-anti-patterns.md#阻塞捲動的非被動監聽器non-passive-listeners-scroll-blocking-non-passive-listeners) · [捲動穿透與背景捲動外溢（Scroll Chaining & Bleed）](../frontend/failure-modes-and-anti-patterns.md#捲動穿透與背景捲動外溢scroll-chaining-bleed-scroll-chaining-background-scroll-bleed)

---

## 固定導覽列與懸浮元件遮擋 (Sticky & Fixed Chrome Obstruction)

固定標頭、黏性底部操作列、懸浮客服氣泡或 Cookie 橫幅遮住錨點跳轉後的標題與鍵盤聚焦元件，或在行動端與橫向短螢幕上佔據超過三分之一可視高度的版面邊界問題。

**Prompt 範例:**

```text
請修正文件頁與結帳頁的固定元件遮擋問題（Sticky Header Obstruction）：為所有錨點標題與可聚焦欄位加上對應標頭高度的 scroll-margin-top、在矮螢幕下收合黏性工具列，並確保懸浮按鈕絕不遮蓋主要 CTA。
```

**標籤:** `edge-case` `layout` `responsive`

**相關術語:** [介面框架極簡化](./visual-hierarchy-and-layout.md#介面框架極簡化-ui-chrome-minimization) · [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [鍵盤動線與焦點可見性](./information-architecture-and-systems.md#鍵盤動線與焦點可見性-keyboard-flow-focus-visibility) · [累積版面配置位移（CLS）防護](../frontend/performance.md#累積版面配置位移cls防護-cumulative-layout-shift-cls-prevention) · [行動裝置視埠高度陷阱（`100vh` vs `100dvh`）](../frontend/failure-modes-and-anti-patterns.md#行動裝置視埠高度陷阱100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh)

---

## 盲目文字截斷（無法還原的省略號） (Blind Text Truncation (Unrecoverable Ellipsis))

未經思考就在表格、下拉選單或麵包屑全面套用單行省略號且不提供完整檢視途徑，導致副檔名、環境名稱或編號等關鍵尾端資訊被無聲切掉。

**Prompt 範例:**

```text
請修正部署清單與檔案選擇器的盲目文字截斷（Blind Text Truncation）：主標題改為允許最多兩行折行、長檔名改用中間截斷以保留副檔名，並提供鍵盤可達的完整文字提示或展開檢視。
```

**標籤:** `anti-pattern` `typography` `edge-case`

**相關術語:** [極端邊界介面壓力測試](./information-architecture-and-systems.md#極端邊界介面壓力測試-edge-case-ui-stress-testing) · [視覺層級](./visual-hierarchy-and-layout.md#視覺層級-visual-hierarchy) · [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [UX 微文案](./information-architecture-and-systems.md#ux-微文案-ux-microcopy)

---

## 無說明停用按鈕之謎 (Disabled Control Without Explanation)

直接以原生 disabled 屬性將送出或操作按鈕反灰卻不說明原因，迫使使用者在長表單中盲目尋找漏填條件，同時讓鍵盤與螢幕閱讀器使用者完全無法聚焦得知限制原因。

**Prompt 範例:**

```text
請消除發票表單中的無說明停用按鈕問題（Disabled Button Mystery）：保持「寄出發票」按鈕可聚焦（或使用 aria-disabled 並於按鈕下方明示缺少條件），點擊時自動捲動聚焦至第一個未填必填欄位並顯示清楚行內說明。
```

**標籤:** `anti-pattern` `forms` `accessibility`

**相關術語:** [行內驗證](./interaction-patterns.md#行內驗證-inline-validation) · [可行動錯誤狀態](./interaction-patterns.md#可行動錯誤狀態-actionable-error-state) · [防呆設計](./ux-psychology.md#防呆設計-poka-yoke-error-prevention) · [程式化表單錯誤關聯](../frontend/accessibility-engineering.md#程式化表單錯誤關聯-programmatic-error-association)

---

## RTL 與雙向文字排版破版 (RTL & Bidirectional (BiDi) Layout Breakage)

介面切換為由右至左語系（阿拉伯文、希伯來文）或在其中混排 LTR 字串（網址、電話、程式碼）時出現的排版與圖示錯亂——主因包括寫死物理 left/right 樣式、方向箭頭未鏡像，或誤將時鐘與勾選等非方向圖示翻轉。

**Prompt 範例:**

```text
請檢查訊息介面的 RTL 與雙向排版破版風險（Bidirectional Layout Breakage）：將物理 left/right 邊距改為 CSS 邏輯屬性（margin-inline-start、inset-inline-end），僅鏡像方向性箭頭而不翻轉勾選或播放圖示，並對行內電話與網址加上 unicode-bidi 隔離。
```

**標籤:** `edge-case` `internationalization` `layout`

**相關術語:** [極端邊界介面壓力測試](./information-architecture-and-systems.md#極端邊界介面壓力測試-edge-case-ui-stress-testing) · [視覺對齊](./visual-hierarchy-and-layout.md#視覺對齊-optical-alignment) · [尋路引導](./information-architecture-and-systems.md#尋路引導-wayfinding) · [內容優先級重排](./visual-hierarchy-and-layout.md#內容優先級重排-content-priority-reflow) · [物理方向 CSS 與譯文膨脹破版（i18n／RTL 邊界案例）](../frontend/failure-modes-and-anti-patterns.md#物理方向-css-與譯文膨脹破版i18nrtl-邊界案例-physical-css-text-expansion-breakage-i18nrtl-edge-case) · [Unicode 與語系邊界測試](../testing/failure-modes-and-anti-patterns.md#unicode-與語系邊界測試-unicode-locale-edge-case-testing)

---

## 過度模態化（濫用阻斷式對話框） (Unjustified Modality (Overusing Blocking Dialogs))

對日常、非關鍵或可復原的操作（例如封存項目或顯示一般通知）濫用會鎖定背景的模態警告框或遮罩視窗，強行打斷使用者節奏，而未採用非模態工作表、行內回饋或可復原提示條。

**Prompt 範例:**

```text
請消除收件匣與設定流程中的過度模態化（Unjustified Modality）：將「確定封存信件？」與「儲存成功！」等阻斷式彈窗改為即時更新並搭配可復原提示條，僅對不可逆的高風險操作保留模態警告。
```

**標籤:** `anti-pattern` `interaction` `ux`

**相關術語:** [彈窗疊彈窗反模式](./failure-modes-and-anti-patterns.md#彈窗疊彈窗反模式-modal-stacking-modal-on-modal) · [確認疲勞（反射性略過）](./failure-modes-and-anti-patterns.md#確認疲勞反射性略過-confirmation-fatigue-reflexive-dismissal) · [工作表停靠點（可調高度底部工作表）](./interaction-patterns.md#工作表停靠點可調高度底部工作表-sheet-detents-resizable-bottom-sheets) · [可復原操作](./interaction-patterns.md#可復原操作-undoable-action) · [警示對話框（Alert Dialog）與一般彈窗區分](../frontend/accessibility-engineering.md#警示對話框alert-dialog與一般彈窗區分-alert-dialog-vs-standard-modal-dialog) · [HTML `inert` 惰性屬性](../frontend/accessibility-engineering.md#html-inert-惰性屬性-html-inert-attribute)

---

## 過早權限請求牆 (Premature Permission Wall)

在使用者首次開啟應用、尚未體驗核心價值或理解用途前就連續彈出系統權限要求（通知、定位、相機、聯絡人），導致使用者反射性拒絕且後續極難從系統設定重新引導開啟。

**Prompt 範例:**

```text
請移除應用首次啟動時的過早權限請求牆（Premature Permission Wall）：允許使用者在不授權通知與定位的情況下先瀏覽核心功能，僅於使用者主動點擊「附近據點」或「訂閱提醒」時再進行情境式權限引導。
```

**標籤:** `anti-pattern` `onboarding` `mobile`

**相關術語:** [情境式權限引導](./interaction-patterns.md#情境式權限引導-contextual-permission-priming) · [反暗黑模式設計](./information-architecture-and-systems.md#反暗黑模式設計-anti-dark-pattern-design) · [情境式引導](./interaction-patterns.md#情境式引導-contextual-onboarding) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege)

---

## 連鎖氣泡彈窗陷阱 (Cascading Popover Trap)

從已開啟的氣泡彈窗（Popover）內部再觸發第二個浮動氣泡或選單，導致點擊外部關閉錯亂、邊緣裁切與鍵盤焦點還原失效；應在單一彈窗內切換子視圖或升級為專用工作表。

**Prompt 範例:**

```text
請修正表格欄標題選單的連鎖氣泡彈窗陷阱（Cascading Popover Trap）：不要在篩選氣泡內再開啟第二個浮動日期選擇器，改為在同一個氣泡容器內切換附帶返回列表的子視圖，並確保按 Escape 能正確還原焦點。
```

**標籤:** `anti-pattern` `interaction` `layout`

**相關術語:** [彈窗疊彈窗反模式](./failure-modes-and-anti-patterns.md#彈窗疊彈窗反模式-modal-stacking-modal-on-modal) · [工作表停靠點（可調高度底部工作表）](./interaction-patterns.md#工作表停靠點可調高度底部工作表-sheet-detents-resizable-bottom-sheets) · [原生 Popover 與 `<dialog>` 頂層（Top Layer）](../frontend/accessibility-engineering.md#原生-popover-與-dialog-頂層top-layer-native-popover-dialog-top-layer) · [程式化焦點復原](../frontend/accessibility-engineering.md#程式化焦點復原-programmatic-focus-restoration) · [堆疊上下文隔離](../frontend/rendering-and-architecture.md#堆疊上下文隔離-stacking-context-isolation) · [無障礙選單按鈕模式（Menu Button）](../frontend/accessibility-engineering.md#無障礙選單按鈕模式menu-button-accessible-menu-button-menubar-pattern)
