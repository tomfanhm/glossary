---
title: "遊戲手感與核心機制"
domain: game-dev
topic: mechanics
lang: zh-Hant
tags:
  - game-dev
  - mechanics
---

[← 返回詞彙表索引](../README.md) · [English](../../en/game-dev/mechanics.md) | **繁體中文** | [日本語](../../ja/game-dev/mechanics.md)

# 遊戲手感與核心機制

> **遊戲開發** — 讓操作手感俐落、打擊回饋紮實且執行效能穩定的經典遊戲工程模式。

## 本頁術語

- [土狼時間 (Coyote Time)](#土狼時間-coyote-time)
- [輸入緩衝 (Input Buffering)](#輸入緩衝-input-buffering)
- [頓幀 (Hitstop)](#頓幀-hitstop)
- [物件池 (Object Pooling)](#物件池-object-pooling)
- [狀態機 (State Machine)](#狀態機-state-machine)
- [可變跳躍高度 (Variable Jump Height)](#可變跳躍高度-variable-jump-height)
- [跳躍頂點重力調整 (Apex Gravity Modifier)](#跳躍頂點重力調整-apex-gravity-modifier)
- [邊角修正 (Corner Correction)](#邊角修正-corner-correction)
- [創傷值鏡頭震動 (Trauma-Based Screen Shake)](#創傷值鏡頭震動-trauma-based-screen-shake)
- [無敵幀 (Invincibility Frames)](#無敵幀-invincibility-frames)
- [攻擊框與受擊框分離 (Hitbox & Hurtbox Separation)](#攻擊框與受擊框分離-hitbox-hurtbox-separation)
- [動畫取消 (Animation Canceling)](#動畫取消-animation-canceling)
- [實體組件系統（ECS） (Entity-Component-System (ECS))](#實體組件系統ecs-entity-component-system-ecs)
- [行為樹 (Behavior Tree)](#行為樹-behavior-tree)
- [效用 AI (Utility AI)](#效用-ai-utility-ai)
- [AI 導演系統 (AI Director)](#ai-導演系統-ai-director)
- [指令模式輸入與重播 (Command Pattern for Input & Replays)](#指令模式輸入與重播-command-pattern-for-input-replays)
- [鏡頭死區與前瞻偏移 (Camera Deadzone & Lookahead)](#鏡頭死區與前瞻偏移-camera-deadzone-lookahead)
- [彈簧阻尼平滑 (Spring-Damper Smoothing)](#彈簧阻尼平滑-spring-damper-smoothing)
- [權重掉落表與保底機制 (Weighted Loot Table & Pity System)](#權重掉落表與保底機制-weighted-loot-table-pity-system)

---

## 土狼時間 (Coyote Time)

角色離開平台邊緣後的極短寬限時間，在此期間按下跳躍仍會判定為有效起跳，讓平台跳躍手感更順手且公平。

![Coyote Time](../../../assets/diagrams/coyote-time.svg)

**Prompt 範例:**

```text
請在玩家控制器中加入 120ms 的土狼時間（Coyote Time），讓角色剛走出平台邊緣時按跳躍仍能正常起跳，並在著地時重設計時器。
```

**標籤:** `game-dev` `game-feel` `platformer`

**相關術語:** [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 輸入緩衝 (Input Buffering)

將玩家稍微提早按下的指令（例如快著地前的跳躍或攻擊）短暫保留，待角色一進入可操作狀態就立刻自動觸發。

![Input Buffering](../../../assets/diagrams/input-buffering.svg)

**Prompt 範例:**

```text
請在角色移動腳本中實作 150ms 的跳躍輸入緩衝（Input Buffering），讓玩家在著地前稍微提早按下的跳躍鍵，於著地當幀立刻觸發起跳。
```

**標籤:** `game-dev` `game-feel` `controls`

**相關術語:** [土狼時間](./mechanics.md#土狼時間-coyote-time) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 頓幀 (Hitstop)

攻擊命中瞬間短暫停格（通常為 30–100ms）的演出技巧，用來強化打擊重量感、力量感與命中辨識度。

**Prompt 範例:**

```text
請實作可設定時間的頓幀（Hitstop）管理器：重攻擊命中時讓攻擊者與目標動畫停格 60ms，但同時保留鏡頭震動與命中粒子效果。
```

**標籤:** `game-dev` `game-feel` `combat`

**相關術語:** [微互動](../ui-ux/interaction-patterns.md#微互動-micro-interaction) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 物件池 (Object Pooling)

預先建立並重複使用高頻生成的物件（如子彈、粒子或敵人），避免不斷建立與銷毀造成的記憶體配置與垃圾回收卡頓。

```mermaid
flowchart LR
  Pool["Pre-Allocated Pool"] -->|"Acquire (No GC)"| Active["Active Bullet"]
  Active -->|"On Hit / Expire"| Reset["Reset State"]
  Reset -->|"Return"| Pool
```

**Prompt 範例:**

```text
請將投射物生成器改用泛型物件池（Object Pooling）：預先建立 100 發子彈，碰撞時只停用並回收至池中，不再重複生成與銷毀實例。
```

**標籤:** `game-dev` `performance` `memory`

**相關術語:** [狀態機](./mechanics.md#狀態機-state-machine) · [記憶化](../frontend/performance.md#記憶化-memoization) · [訂閱與監聽器清理](../frontend/performance.md#訂閱與監聽器清理-subscription-listener-cleanup) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling)

---

## 狀態機 (State Machine)

將實體行為拆分為互斥的離散狀態（如待機、奔跑、跳躍、下落）與明確的轉換規則，避免大量布林旗標交錯導致的狀態錯誤。

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Run: Move Input
  Run --> Idle: Stop
  Idle --> Jump: Jump Input
  Run --> Jump: Jump Input
  Jump --> Fall: VelocityY < 0
  Fall --> Idle: Landed
```

**Prompt 範例:**

```text
請將玩家移動腳本中巢狀的布林旗標（`isJumping`、`isDashing`、`isWallSliding`）重構為有限狀態機（State Machine），每個狀態包含 `enter`、`update` 與 `exit` 生命週期鉤子。
```

**標籤:** `game-dev` `architecture` `controls`

**相關術語:** [土狼時間](./mechanics.md#土狼時間-coyote-time) · [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering) · [UI 狀態機](../frontend/state-and-data-fetching.md#ui-狀態機-ui-state-machine) · [模型導向／狀態機測試](../testing/boundary-and-contract-testing.md#模型導向狀態機測試-model-based-state-machine-testing) · [型別化狀態圖](../ai-engineering/agent-workflows.md#型別化狀態圖-typed-state-graph)

---

## 可變跳躍高度 (Variable Jump Height)

玩家提早放開跳躍鍵時立即衰減上升速度或提高重力，讓短跳與大跳都能精準掌控，提升平台跳躍的可控性。

**Prompt 範例:**

```text
請在玩家控制器中實作可變跳躍高度（Variable Jump Height）：若角色仍在上升階段（`velocity.y > 0`）時玩家放開跳躍鍵，將 `velocity.y` 乘以 `0.5` 以俐落截斷跳躍弧線。
```

**標籤:** `game-dev` `game-feel` `platformer`

**相關術語:** [土狼時間](./mechanics.md#土狼時間-coyote-time) · [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering) · [跳躍頂點重力調整](./mechanics.md#跳躍頂點重力調整-apex-gravity-modifier)

---

## 跳躍頂點重力調整 (Apex Gravity Modifier)

在跳躍最高點附近短暫降低重力以增加滯空與微調空間，並在下落階段提高重力，讓跳躍兼具可控性與俐落的下墜感。

**Prompt 範例:**

```text
請為角色物理加入跳躍頂點重力調整（Apex Gravity Modifier）：當 `abs(velocity.y) < apexThreshold` 時套用 `0.6x` 重力與 `1.2x` 水平加速度，進入下落階段時則改為 `1.6x` 重力。
```

**標籤:** `game-dev` `game-feel` `platformer`

**相關術語:** [可變跳躍高度](./mechanics.md#可變跳躍高度-variable-jump-height) · [土狼時間](./mechanics.md#土狼時間-coyote-time)

---

## 邊角修正 (Corner Correction)

角色起跳上升時若頭頂僅擦到上方平台邊緣的少數像素，自動將角色橫向微移繞過轉角，避免細微誤差導致撞頭中斷跳躍。

**Prompt 範例:**

```text
請在跳躍控制器中加入頭頂邊角修正（Corner Correction）：當上升時僅有碰撞體頂部外側 6 像素撞到牆角，將角色橫向微調滑過邊緣，而非直接歸零垂直速度。
```

**標籤:** `game-dev` `game-feel` `platformer`

**相關術語:** [土狼時間](./mechanics.md#土狼時間-coyote-time) · [可變跳躍高度](./mechanics.md#可變跳躍高度-variable-jump-height)

---

## 創傷值鏡頭震動 (Trauma-Based Screen Shake)

以會隨時間衰減的 `[0, 1]` 創傷值（Trauma）平方或立方搭配平滑雜訊驅動鏡頭位移與旋轉，讓多次衝擊能自然疊加且震動收尾平順。

**Prompt 範例:**

```text
請實作創傷值鏡頭震動（Trauma-Based Screen Shake）模組：衝擊事件呼叫 `addTrauma(amount)` 並限制在 `[0, 1]`，創傷值隨時間線性衰減，鏡頭位移與旋轉則以 `trauma * trauma` 乘上 Perlin 雜訊計算。
```

**標籤:** `game-dev` `game-feel` `camera`

**相關術語:** [頓幀](./mechanics.md#頓幀-hitstop) · [彈簧阻尼平滑](./mechanics.md#彈簧阻尼平滑-spring-damper-smoothing) · [減少動態效果適配（prefers-reduced-motion）](../frontend/accessibility-engineering.md#減少動態效果適配prefers-reduced-motion-reduced-motion-adaptation)

---

## 無敵幀 (Invincibility Frames)

在翻滾閃避或受擊後給予的短暫免疫傷害時間，通常搭配閃爍或半透明視覺提示，防止玩家遭連續硬直秒殺並獎勵精準閃避。

**Prompt 範例:**

```text
請在生命與閃避系統中加入無敵幀（Invincibility Frames）：翻滾有效幀期間提供 0.35 秒無敵，受擊後提供 1.0 秒無敵並以 12Hz 閃爍角色貼圖，期間忽略所有傷害觸發。
```

**標籤:** `game-dev` `game-feel` `combat`

**相關術語:** [攻擊框與受擊框分離](./mechanics.md#攻擊框與受擊框分離-hitbox-hurtbox-separation) · [頓幀](./mechanics.md#頓幀-hitstop) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 攻擊框與受擊框分離 (Hitbox & Hurtbox Separation)

將主動造成傷害的攻擊框（Hitbox）、承受傷害的受擊框（Hurtbox）與移動碰撞體解耦，依動畫幀精確開關判定，讓戰鬥距離感公平且易於判讀。

![Hitbox & Hurtbox Separation](../../../assets/diagrams/hurtbox-and-hitbox.svg)

**Prompt 範例:**

```text
請重構近戰系統，將移動碰撞體、受擊框（Hurtbox）與由動畫幀驅動的攻擊框（Hitbox）分離：僅在攻擊有效幀開啟武器 Hitbox，並記錄每次揮擊已命中的實體 ID 以避免重複扣血。
```

**標籤:** `game-dev` `combat` `collision`

**相關術語:** [無敵幀](./mechanics.md#無敵幀-invincibility-frames) · [頓幀](./mechanics.md#頓幀-hitstop) · [動畫取消](./mechanics.md#動畫取消-animation-canceling)

---

## 動畫取消 (Animation Canceling)

在攻擊有效幀結束後的收招硬直期間，允許透過閃避、格擋或連段指令提前中斷剩餘動畫，使戰鬥手感更靈敏且具操作深度。

```mermaid
flowchart LR
  Startup["Startup Frames"] --> Active["Active Hit Frames"]
  Active --> Recovery["Recovery Frames"]
  Recovery -->|"Dash / Guard Input"| Cancel["Cancel Into Next Action Early"]
```

**Prompt 範例:**

```text
請將每個攻擊動畫拆分為前搖（`startup`）、有效（`active`）與後搖（`recovery`）區間，並允許輸入緩衝中的閃避或連段指令在後搖期間立即觸發動畫取消（Animation Canceling）。
```

**標籤:** `game-dev` `combat` `game-feel`

**相關術語:** [攻擊框與受擊框分離](./mechanics.md#攻擊框與受擊框分離-hitbox-hurtbox-separation) · [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 實體組件系統（ECS） (Entity-Component-System (ECS))

以輕量實體 ID、純資料組件與批次處理系統取代深層類別繼承的遊戲架構模式，兼顧功能組合彈性與記憶體快取區域性。

```mermaid
flowchart LR
  E["Entity (ID #42)"] --> C1["Position Component"]
  E --> C2["Velocity Component"]
  Sys["Movement System"] -->|"Iterates Tightly Packed Arrays"| C1
  Sys --> C2
```

**Prompt 範例:**

```text
請採用實體組件系統（ECS）設計模擬層：將 `Position`、`Velocity` 與 `Health` 存為連續陣列中的純資料組件，並由 `MovementSystem` 與 `DamageSystem` 針對符合的原型批次更新。
```

**標籤:** `game-dev` `architecture` `performance`

**相關術語:** [物件池](./mechanics.md#物件池-object-pooling) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 行為樹 (Behavior Tree)

由控制節點（選擇器、序列、裝飾器）與回傳成功／失敗／執行中的葉節點組成的階層式 AI 決策架構，讓複雜 NPC 行為模組化且易於除錯。

```mermaid
flowchart TD
  Root["Selector (?)"] --> Seq["Sequence (->): Attack"]
  Root --> Patrol["Action: Patrol"]
  Seq --> Check["Condition: Enemy In Range?"]
  Seq --> Fire["Action: Shoot"]
```

**Prompt 範例:**

```text
請實作輕量級行為樹（Behavior Tree），包含 `Selector`、`Sequence`、`Cooldown` 裝飾器與 `Blackboard` 黑板記憶體，用於驅動敵人的巡邏、追擊、視線攻擊與撤退行為。
```

**標籤:** `game-dev` `ai` `architecture`

**相關術語:** [狀態機](./mechanics.md#狀態機-state-machine) · [效用 AI](./mechanics.md#效用-ai-utility-ai)

---

## 效用 AI (Utility AI)

透過標準化的響應曲線評估距離、血量、彈藥等環境因子，為每個候選行動計算效用分數並擇優執行，讓 NPC 決策更自然且具情境感。

**Prompt 範例:**

```text
請將頭目的寫死條件分支改寫為效用 AI（Utility AI）評分器：以 `[0, 1]` 標準化響應曲線評估 `MeleeSlash`、`GapCloser`、`Heal` 與 `Retreat`，並加入遲滯加權防止行動頻繁抖動。
```

**標籤:** `game-dev` `ai` `architecture`

**相關術語:** [行為樹](./mechanics.md#行為樹-behavior-tree) · [AI 導演系統](./mechanics.md#ai-導演系統-ai-director)

---

## AI 導演系統 (AI Director)

持續監測玩家壓力指標（血量、擊殺節奏、資源存量）並動態調整敵人波次、生成時機與補給掉落的總控系統，藉此維持張弛有度的遊戲節奏。

**Prompt 範例:**

```text
請建立包含 `BuildUp`、`Peak` 與 `Relax` 階段的 AI 導演系統（AI Director），根據玩家即時壓力分數動態調節敵人生成預算與補血道具的出現頻率。
```

**標籤:** `game-dev` `ai` `pacing`

**相關術語:** [效用 AI](./mechanics.md#效用-ai-utility-ai) · [權重掉落表與保底機制](./mechanics.md#權重掉落表與保底機制-weighted-loot-table-pity-system)

---

## 指令模式輸入與重播 (Command Pattern for Input & Replays)

將玩家操作封裝為與實體按鍵解耦、具時間戳且可序列化的指令物件，一次支援自訂按鍵、復原操作、AI 控制與確定性重播。

**Prompt 範例:**

```text
請重構玩家輸入層，將操作封裝為不可變的 `InputCommand` 記錄（包含 tick、動作 ID 與方向向量）送入指令佇列，讓同一套模擬迴圈同時支援即時遊玩、按鍵重設與確定性重播。
```

**標籤:** `game-dev` `architecture` `controls`

**相關術語:** [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering) · [狀態機](./mechanics.md#狀態機-state-machine) · [可復原操作](../ui-ux/interaction-patterns.md#可復原操作-undoable-action) · [事件溯源（Event Sourcing）](../backend/system-architecture.md#事件溯源event-sourcing-event-sourcing)

---

## 鏡頭死區與前瞻偏移 (Camera Deadzone & Lookahead)

玩家在畫面中央死區內微調移動時維持鏡頭穩定，並依移動方向或速度將視野向前偏移，讓玩家能提前看清前方地形與威脅。

![Camera Deadzone & Lookahead](../../../assets/diagrams/camera-deadzone-and-lookahead.svg)

**Prompt 範例:**

```text
請實作 2D 跟隨鏡頭，加入可設定尺寸的中央死區（Deadzone）與依速度計算的水平前瞻偏移（Lookahead），讓鏡頭平滑朝行進方向偏移且快速轉身時不生硬跳動。
```

**標籤:** `game-dev` `camera` `game-feel`

**相關術語:** [彈簧阻尼平滑](./mechanics.md#彈簧阻尼平滑-spring-damper-smoothing) · [創傷值鏡頭震動](./mechanics.md#創傷值鏡頭震動-trauma-based-screen-shake)

---

## 彈簧阻尼平滑 (Spring-Damper Smoothing)

以臨界阻尼或欠阻尼彈簧方程式取代依賴幀率的固定係數 `lerp`，為鏡頭跟隨、準星與 UI 動態提供與幀率無關且保留慣性的平滑運動。

**Prompt 範例:**

```text
請將依賴幀率的 `lerp(camPos, targetPos, 0.1)` 替換為臨界阻尼彈簧函式（`smoothDamp`），保留鏡頭移動速度並確保在 30、60 與 144 FPS 下手感完全一致。
```

**標籤:** `game-dev` `camera` `game-feel`

**相關術語:** [鏡頭死區與前瞻偏移](./mechanics.md#鏡頭死區與前瞻偏移-camera-deadzone-lookahead) · [創傷值鏡頭震動](./mechanics.md#創傷值鏡頭震動-trauma-based-screen-shake) · [動態編排](../ui-ux/information-architecture-and-systems.md#動態編排-motion-choreography)

---

## 權重掉落表與保底機制 (Weighted Loot Table & Pity System)

透過累積權重表決定道具掉落，並搭配隨未中獎次數遞增稀有機率的保底計數器，在保留隨機驚喜的同時避免極端非酋體驗。

**Prompt 範例:**

```text
請實作資料驅動的權重掉落表與持久化保底計數器（Pity System）：連續 5 次未抽中傳說道具後每次提升 `+10%` 權重，滿 10 次必定掉落並在成功後歸零計數。
```

**標籤:** `game-dev` `economy` `progression`

**相關術語:** [AI 導演系統](./mechanics.md#ai-導演系統-ai-director) · [固定種子偽隨機產生器](../testing/test-doubles-and-isolation.md#固定種子偽隨機產生器-seeded-prng) · [密碼學安全偽亂數產生器（CSPRNG）](../security/cryptography-and-secrets.md#密碼學安全偽亂數產生器csprng-cryptographically-secure-prng-csprng)
