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

---

## 土狼時間 (Coyote Time)

角色離開平台邊緣後的極短寬限時間，在此期間按下跳躍仍會判定為有效起跳，讓平台跳躍手感更順手且公平。

**Prompt 範例:**

```text
請在玩家控制器中加入 120ms 的土狼時間（Coyote Time），讓角色剛走出平台邊緣時按跳躍仍能正常起跳，並在著地時重設計時器。
```

**標籤:** `game-dev` `game-feel` `platformer`

**相關術語:** [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 輸入緩衝 (Input Buffering)

將玩家稍微提早按下的指令（例如快著地前的跳躍或攻擊）短暫保留，待角色一進入可操作狀態就立刻自動觸發。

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

**Prompt 範例:**

```text
請將投射物生成器改用泛型物件池（Object Pooling）：預先建立 100 發子彈，碰撞時只停用並回收至池中，不再重複生成與銷毀實例。
```

**標籤:** `game-dev` `performance` `memory`

**相關術語:** [狀態機](./mechanics.md#狀態機-state-machine) · [記憶化](../frontend/performance.md#記憶化-memoization)

---

## 狀態機 (State Machine)

將實體行為拆分為互斥的離散狀態（如待機、奔跑、跳躍、下落）與明確的轉換規則，避免大量布林旗標交錯導致的狀態錯誤。

**Prompt 範例:**

```text
請將玩家移動腳本中巢狀的布林旗標（`isJumping`、`isDashing`、`isWallSliding`）重構為有限狀態機（State Machine），每個狀態包含 `enter`、`update` 與 `exit` 生命週期鉤子。
```

**標籤:** `game-dev` `architecture` `controls`

**相關術語:** [土狼時間](./mechanics.md#土狼時間-coyote-time) · [輸入緩衝](./mechanics.md#輸入緩衝-input-buffering)
