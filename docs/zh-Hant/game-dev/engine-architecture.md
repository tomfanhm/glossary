---
title: "遊戲引擎架構與資料導向模式"
domain: game-dev
topic: engine-architecture
lang: zh-Hant
tags:
  - game-dev
  - engine-architecture
---

[← 返回詞彙表索引](../README.md) · [English](../../en/game-dev/engine-architecture.md) | **繁體中文** | [日本語](../../ja/game-dev/engine-architecture.md)

# 遊戲引擎架構與資料導向模式

> **遊戲開發** — 解耦遊戲子系統、消除更新順序耦合缺陷並維持每幀 CPU 開銷穩定的結構、行為、時序與快取友善記憶體設計模式。

## 本頁術語

- [階層式狀態機（HSM） (Hierarchical State Machine (HSM))](#階層式狀態機hsm-hierarchical-state-machine-hsm)
- [下推自動機（狀態堆疊） (Pushdown Automaton (State Stack))](#下推自動機狀態堆疊-pushdown-automaton-state-stack)
- [雙緩衝模擬狀態 (Double-Buffered Simulation State)](#雙緩衝模擬狀態-double-buffered-simulation-state)
- [環形緩衝事件佇列與合併去重 (Ring-Buffer Event Queue & Coalescing)](#環形緩衝事件佇列與合併去重-ring-buffer-event-queue-coalescing)
- [類型物件模式（資料驅動原型） (Type Object Pattern (Data-Driven Archetypes))](#類型物件模式資料驅動原型-type-object-pattern-data-driven-archetypes)
- [子類別沙盒模式 (Subclass Sandbox Pattern)](#子類別沙盒模式-subclass-sandbox-pattern)
- [遊戲邏輯位元組碼虛擬機 (Gameplay Bytecode VM)](#遊戲邏輯位元組碼虛擬機-gameplay-bytecode-vm)
- [享元模式：內在與外在狀態拆分 (Flyweight Intrinsic/Extrinsic Split)](#享元模式內在與外在狀態拆分-flyweight-intrinsicextrinsic-split)
- [冷熱資料分離（Hot/Cold Splitting） (Hot/Cold Data Splitting)](#冷熱資料分離hotcold-splitting-hotcold-data-splitting)
- [緊密連續陣列（交換並彈出 Swap-and-Pop） (Contiguous Packed Array (Swap-and-Pop))](#緊密連續陣列交換並彈出-swap-and-pop-contiguous-packed-array-swap-and-pop)
- [侵入式空閒串列（原地池回收） (Intrusive Free List (In-Place Pool Recycling))](#侵入式空閒串列原地池回收-intrusive-free-list-in-place-pool-recycling)
- [服務定位器與空服務（Null Service） (Service Locator with Null Service)](#服務定位器與空服務null-service-service-locator-with-null-service)

---

## 階層式狀態機（HSM） (Hierarchical State Machine (HSM))

將遊戲狀態組織為父狀態與子狀態的樹狀階層，讓共用轉換與輸入處理（例如在 `Grounded` 狀態下均可跳躍或受擊）集中在父狀態實作，避免所有葉狀態重複撰寫相同邏輯。

```mermaid
stateDiagram-v2
  state Grounded {
    [*] --> Idle
    Idle --> Walk
    Walk --> Run
  }
  Grounded --> Airborne: Jump / Walk Off Ledge
  Airborne --> Grounded: Touch Ground
```

**Prompt 範例:**

```text
請將玩家的平面狀態機重構為階層式狀態機（HSM）：把 `Idle`、`Run` 與 `Crouch` 歸入 `Grounded` 父狀態，由父狀態統一處理 `Jump` 與 `Fall` 轉換，未處理事件則沿子狀態向上冒泡。
```

**標籤:** `game-dev` `architecture` `state`

**相關術語:** [狀態機](./mechanics.md#狀態機-state-machine) · [下推自動機（狀態堆疊）](./engine-architecture.md#下推自動機狀態堆疊-pushdown-automaton-state-stack) · [行為樹](./mechanics.md#行為樹-behavior-tree) · [UI 狀態機](../frontend/state-and-data-fetching.md#ui-狀態機-ui-state-machine) · [模型導向／狀態機測試](../testing/boundary-and-contract-testing.md#模型導向狀態機測試-model-based-state-machine-testing)

---

## 下推自動機（狀態堆疊） (Pushdown Automaton (State Stack))

以後進先出（LIFO）堆疊擴充有限狀態機，讓暫停選單、對話框覆蓋或受擊硬直等暫時性中斷狀態可推入頂端並在結束後彈出，精準恢復先前狀態。

```mermaid
flowchart LR
  S1["Stack: [Gameplay]"] -->|"Push Pause"| S2["Stack: [Gameplay, Pause]"]
  S2 -->|"Push Settings"| S3["Stack: [Gameplay, Pause, Settings]"]
  S3 -->|"Pop"| S2
```

**Prompt 範例:**

```text
請為遊戲介面與選單流程實作下推自動機（狀態堆疊）：允許在 `Gameplay` 上推入 `PauseMenu`、再推入 `SettingsModal`，僅將輸入導向堆疊頂端狀態，並可選擇是否繼續繪製底層狀態。
```

**標籤:** `game-dev` `architecture` `state`

**相關術語:** [狀態機](./mechanics.md#狀態機-state-machine) · [階層式狀態機（HSM）](./engine-architecture.md#階層式狀態機hsm-hierarchical-state-machine-hsm) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [UI 狀態機](../frontend/state-and-data-fetching.md#ui-狀態機-ui-state-machine) · [輻射式導覽](../ui-ux/information-architecture-and-systems.md#輻射式導覽-hub-and-spoke-navigation)

---

## 雙緩衝模擬狀態 (Double-Buffered Simulation State)

在單一模擬步進中拆分唯讀的 `current` 與唯寫的 `next` 兩份狀態緩衝區，並於步進結束時原子交換，確保所有實體無論更新先後順序都能讀取到完全一致的世界快照。

```mermaid
flowchart LR
  Read["Current Buffer (Read-Only)"] --> Sim["Simulation Step"]
  Sim --> Write["Next Buffer (Write)"]
  Write -->|"Swap Buffers at Frame End"| Read
```

**Prompt 範例:**

```text
請為 AI 與細胞自動機網格導入雙緩衝模擬狀態（Double-Buffered Simulation）：所有鄰居查詢僅讀取 `currentBuffer`，計算結果一律寫入 `nextBuffer`，待全部更新完成後再交換緩衝區指標以消除順序偏差。
```

**標籤:** `game-dev` `architecture` `simulation`

**相關術語:** [隱性更新順序耦合（腳本執行競態）](./failure-modes.md#隱性更新順序耦合腳本執行競態-implicit-update-order-coupling-script-execution-race) · [交換鏈緩衝與幀節奏控制](./rendering.md#交換鏈緩衝與幀節奏控制-swapchain-buffering-frame-pacing) · [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [命令查詢職責分離（CQRS）](../backend/system-architecture.md#命令查詢職責分離cqrs-cqrs-command-query-responsibility-segregation)

---

## 環形緩衝事件佇列與合併去重 (Ring-Buffer Event Queue & Coalescing)

以固定容量的循環陣列與頭尾索引解耦事件發送與處理時機，達到零堆積配置，並在派發前將同幀重複事件（如多個同時觸發的命中音效）合併為單一最高優先項目。

**Prompt 範例:**

```text
請為音效子系統實作零配置的環形緩衝事件佇列（Ring-Buffer Event Queue）：使用 `head`/`tail` 循環索引，並在待處理區間內合併重複的 `PlaySound(clipId)` 請求，保留最大音量以避免音軌重疊爆音。
```

**標籤:** `game-dev` `architecture` `performance`

**相關術語:** [每幀垃圾回收（GC）卡頓尖峰](./failure-modes.md#每幀垃圾回收gc卡頓尖峰-per-frame-garbage-collection-gc-stutter) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [物件池](./mechanics.md#物件池-object-pooling) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure) · [佇列負載平滑模式（Queue-Based Load Leveling）](../backend/concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern)

---

## 類型物件模式（資料驅動原型） (Type Object Pattern (Data-Driven Archetypes))

以單一執行期類別搭配指向資料定義原型物件（如 `Breed` 或 `ItemDef`）的參考，取代僵化的深層繼承樹，讓企劃可透過 JSON 或資產檔直接新增與熱重載實體類型而不必重編程式碼。

**Prompt 範例:**

```text
請將寫死的敵人繼承樹改為類型物件模式（Type Object Pattern）：以單一 `Enemy` 類別參照從 JSON 載入的不可變 `EnemyBreed` 定義，並支援透過 `parentBreed` 委派繼承預設數值與覆寫。
```

**標籤:** `game-dev` `architecture` `data-driven`

**相關術語:** [實體組件系統（ECS）](./mechanics.md#實體組件系統ecs-entity-component-system-ecs) · [享元模式：內在與外在狀態拆分](./engine-architecture.md#享元模式內在與外在狀態拆分-flyweight-intrinsicextrinsic-split) · [子類別沙盒模式](./engine-architecture.md#子類別沙盒模式-subclass-sandbox-pattern)

---

## 子類別沙盒模式 (Subclass Sandbox Pattern)

在基底類別上封裝一組受控的 `protected` 引擎原語（如 `playSound`、`spawnVfx`、`applyImpulse`），讓大量技能或行為子類別僅實作單一 `activate()` 方法，徹底隔離對外部全域單例與子系統的耦合。

**Prompt 範例:**

```text
請將 25 個技能類別重構為子類別沙盒模式（Subclass Sandbox）：在 `AbilityBase` 注入所需子系統並僅提供 `protected` 操作原語（`spawnProjectile`、`playSfx`、`dealAreaDamage`），禁止各技能子類別直接引入全域管理器。
```

**標籤:** `game-dev` `architecture` `decoupling`

**相關術語:** [類型物件模式（資料驅動原型）](./engine-architecture.md#類型物件模式資料驅動原型-type-object-pattern-data-driven-archetypes) · [服務定位器與空服務（Null Service）](./engine-architecture.md#服務定位器與空服務null-service-service-locator-with-null-service) · [遊戲邏輯位元組碼虛擬機](./engine-architecture.md#遊戲邏輯位元組碼虛擬機-gameplay-bytecode-vm) · [測試專用子類別](../testing/test-doubles-and-isolation.md#測試專用子類別-test-specific-subclass)

---

## 遊戲邏輯位元組碼虛擬機 (Gameplay Bytecode VM)

將法術、卡牌效果或可模組化 AI 行為編碼為精簡的堆疊式位元組碼指令，由引擎內建虛擬機搭配每幀指令上限執行，兼具安全沙盒隔離、熱重載與確定性序列化能力。

**Prompt 範例:**

```text
請為卡牌效果設計極簡堆疊式遊戲位元組碼虛擬機（Gameplay Bytecode VM）：定義 `PUSH_CONST`、`GET_STAT`、`ADD`、`DEAL_DAMAGE`、`BRANCH_IF_ZERO` 等操作碼，並強制加上 `MAX_INSTRUCTIONS_PER_CAST = 256` 上限防止模組無窮迴圈。
```

**標籤:** `game-dev` `architecture` `scripting`

**相關術語:** [子類別沙盒模式](./engine-architecture.md#子類別沙盒模式-subclass-sandbox-pattern) · [類型物件模式（資料驅動原型）](./engine-architecture.md#類型物件模式資料驅動原型-type-object-pattern-data-driven-archetypes) · [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](../security/hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [程式化工具呼叫（Programmatic Tool Calling）](../ai-engineering/agent-workflows.md#程式化工具呼叫programmatic-tool-calling-programmatic-tool-calling)

---

## 享元模式：內在與外在狀態拆分 (Flyweight Intrinsic/Extrinsic Split)

將佔用大量記憶體的不可變共用資源（網格、貼圖、地形移動成本＝內在狀態）與微小的逐實例資料（座標、色偏、耐久度＝外在狀態）分離，讓數十萬格地圖或植被也能輕鬆裝入記憶體。

**Prompt 範例:**

```text
請以享元模式（Flyweight）重構 512x512 地磚地圖：將共用的 `TerrainType`（貼圖 UV、摩擦力、可通行性）抽成不可變內在定義，每個地圖格僅存 1 位元組的 `uint8` 索引與必要的外在動態狀態。
```

**標籤:** `game-dev` `memory` `performance`

**相關術語:** [類型物件模式（資料驅動原型）](./engine-architecture.md#類型物件模式資料驅動原型-type-object-pattern-data-driven-archetypes) · [繪製呼叫批次處理與 GPU 實例化](./rendering.md#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing) · [陣列結構佈局（SoA）](./rendering.md#陣列結構佈局soa-structure-of-arrays-soa)

---

## 冷熱資料分離（Hot/Cold Splitting） (Hot/Cold Data Splitting)

將實體結構拆分為每幀高頻存取的緊密「熱資料」（座標、速度、狀態旗標）與低頻存取的「冷資料」（名稱、劇情、掉落表），避免冷欄位污染 CPU 快取行而拖慢主迴圈遍歷。

**Prompt 範例:**

```text
請對 `NpcActor` 結構套用冷熱資料分離（Hot/Cold Splitting）：將 `pos`、`vel`、`hp` 與 `stateFlags` 緊密排入 32 位元組連續熱陣列供 60 Hz 模擬迴圈遍歷，並把 `displayName`、`dialogueId` 與 `lootTable` 移至以實體 ID 索引的冷資料表。
```

**標籤:** `game-dev` `performance` `memory`

**相關術語:** [陣列結構佈局（SoA）](./rendering.md#陣列結構佈局soa-structure-of-arrays-soa) · [緊密連續陣列（交換並彈出 Swap-and-Pop）](./engine-architecture.md#緊密連續陣列交換並彈出-swap-and-pop-contiguous-packed-array-swap-and-pop) · [幀時間預算與火焰圖剖析](./rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling) · [覆蓋索引（僅掃描索引）](../backend/database-modeling.md#覆蓋索引僅掃描索引-covering-index-index-only-scan)

---

## 緊密連續陣列（交換並彈出 Swap-and-Pop） (Contiguous Packed Array (Swap-and-Pop))

將所有活躍實體或粒子緊密排列於索引 `[0 .. activeCount - 1]`，刪除失效元素時以最後一個活躍元素覆寫該槽位並遞減 `activeCount`，達成 `O(1)` 刪除並徹底消除空洞與 `if (isActive)` 分支誤判。

**Prompt 範例:**

```text
請將粒子陣列重構為緊密連續陣列並採用 Swap-and-Pop 移除：更新迴圈直接遍歷 `0 .. activeCount - 1` 而免除 `isAlive` 判斷，粒子結束時將 `particles[activeCount - 1]` 搬移填補空位並遞減 `activeCount`。
```

**標籤:** `game-dev` `performance` `memory`

**相關術語:** [冷熱資料分離（Hot/Cold Splitting）](./engine-architecture.md#冷熱資料分離hotcold-splitting-hotcold-data-splitting) · [陣列結構佈局（SoA）](./rendering.md#陣列結構佈局soa-structure-of-arrays-soa) · [侵入式空閒串列（原地池回收）](./engine-architecture.md#侵入式空閒串列原地池回收-intrusive-free-list-in-place-pool-recycling)

---

## 侵入式空閒串列（原地池回收） (Intrusive Free List (In-Place Pool Recycling))

直接復用物件池中閒置物件本身的記憶體空間（透過 union 或下一個空閒索引）串成單向空閒鏈表，讓借出與歸還皆為 `O(1)`，無需線性掃描且不佔額外追蹤記憶體。

**Prompt 範例:**

```text
請將固定大小的子彈物件池升級為侵入式空閒串列（Intrusive Free List）：在閒置槽位原地儲存 `nextFreeIndex` 並維護 `firstFree` 頭索引，讓生成與回收皆為嚴格 `O(1)` 且零線性掃描。
```

**標籤:** `game-dev` `memory` `performance`

**相關術語:** [物件池](./mechanics.md#物件池-object-pooling) · [緊密連續陣列（交換並彈出 Swap-and-Pop）](./engine-architecture.md#緊密連續陣列交換並彈出-swap-and-pop-contiguous-packed-array-swap-and-pop) · [每幀垃圾回收（GC）卡頓尖峰](./failure-modes.md#每幀垃圾回收gc卡頓尖峰-per-frame-garbage-collection-gc-stutter)

---

## 服務定位器與空服務（Null Service） (Service Locator with Null Service)

透過抽象介面為音效、遙測、震動等引擎子系統提供解耦存取點，並預設註冊無副作用的空服務（Null Service），消除四散的空指標檢查，同時輕鬆支援無頭伺服器、單元測試與日誌裝飾器。

**Prompt 範例:**

```text
請以 `ServiceLocator<IAudioService>` 取代直接呼叫 `AudioManager.instance`，預設綁定無副作用的 `NullAudioService`，並在除錯建置中透過 `LoggedAudioDecorator` 包裝實際服務而無須更動呼叫端。
```

**標籤:** `game-dev` `architecture` `decoupling`

**相關術語:** [子類別沙盒模式](./engine-architecture.md#子類別沙盒模式-subclass-sandbox-pattern) · [狀態機](./mechanics.md#狀態機-state-machine) · [環形緩衝事件佇列與合併去重](./engine-architecture.md#環形緩衝事件佇列與合併去重-ring-buffer-event-queue-coalescing) · [測試接縫](../testing/test-doubles-and-isolation.md#測試接縫-test-seam) · [啞物件（佔位替身）](../testing/test-doubles-and-isolation.md#啞物件佔位替身-dummy-object) · [六角形架構（埠與轉接器）](../backend/system-architecture.md#六角形架構埠與轉接器-hexagonal-architecture-ports-adapters)
