---
title: "物理模擬與空間查詢"
domain: game-dev
topic: physics
lang: zh-Hant
tags:
  - game-dev
  - physics
---

[← 返回詞彙表索引](../README.md) · [English](../../en/game-dev/physics.md) | **繁體中文** | [日本語](../../ja/game-dev/physics.md)

# 物理模擬與空間查詢

> **遊戲開發** — 確保遊戲物理穩定、碰撞精確且查詢高速的模擬迴圈、碰撞演算法、空間索引結構與移動技術。

## 本頁術語

- [固定時間步長累加器 (Fixed Timestep Accumulator)](#固定時間步長累加器-fixed-timestep-accumulator)
- [連續碰撞檢測（CCD） (Continuous Collision Detection (CCD))](#連續碰撞檢測ccd-continuous-collision-detection-ccd)
- [空間雜湊網格 (Spatial Hash Grid)](#空間雜湊網格-spatial-hash-grid)
- [四叉樹與八叉樹 (Quadtree & Octree)](#四叉樹與八叉樹-quadtree-octree)
- [包圍體階層樹（BVH） (Bounding Volume Hierarchy (BVH))](#包圍體階層樹bvh-bounding-volume-hierarchy-bvh)
- [分離軸定理（SAT） (Separating Axis Theorem (SAT))](#分離軸定理sat-separating-axis-theorem-sat)
- [GJK 與 EPA 碰撞演算法 (GJK & EPA Collision)](#gjk-與-epa-碰撞演算法-gjk-epa-collision)
- [掃描軸對齊包圍盒碰撞（Swept AABB） (Swept AABB Collision)](#掃描軸對齊包圍盒碰撞swept-aabb-swept-aabb-collision)
- [韋爾萊積分（Verlet Integration） (Verlet Integration)](#韋爾萊積分verlet-integration-verlet-integration)
- [反向運動學（IK） (Inverse Kinematics (IK))](#反向運動學ik-inverse-kinematics-ik)
- [主動布娃娃與姿態混合 (Active Ragdoll & Pose Blending)](#主動布娃娃與姿態混合-active-ragdoll-pose-blending)
- [轉向行為與群聚演算法（Boids） (Steering Behaviors & Boids)](#轉向行為與群聚演算法boids-steering-behaviors-boids)
- [導航網格（NavMesh） (Navigation Mesh (NavMesh))](#導航網格navmesh-navigation-mesh-navmesh)
- [流場尋路（Flow Field） (Flow Field Pathfinding)](#流場尋路flow-field-flow-field-pathfinding)
- [射線與形狀掃描查詢 (Raycast & Shapecast Queries)](#射線與形狀掃描查詢-raycast-shapecast-queries)
- [碰撞層與位元遮罩 (Collision Layers & Bitmasks)](#碰撞層與位元遮罩-collision-layers-bitmasks)
- [運動學角色控制器 (Kinematic Character Controller)](#運動學角色控制器-kinematic-character-controller)
- [確定性定點數模擬 (Deterministic Fixed-Point Simulation)](#確定性定點數模擬-deterministic-fixed-point-simulation)
- [半隱式（辛）歐拉積分 (Semi-Implicit (Symplectic) Euler Integration)](#半隱式辛歐拉積分-semi-implicit-symplectic-euler-integration)
- [四階龍格-庫塔積分（RK4） (Runge-Kutta 4th-Order (RK4) Integration)](#四階龍格-庫塔積分rk4-runge-kutta-4th-order-rk4-integration)
- [渲染狀態插值（Alpha 混合） (Render State Interpolation (Alpha Blending))](#渲染狀態插值alpha-混合-render-state-interpolation-alpha-blending)
- [慣性張量與角動量積分 (Inertia Tensor & Angular Momentum Integration)](#慣性張量與角動量積分-inertia-tensor-angular-momentum-integration)
- [衝量碰撞響應與庫侖摩擦 (Impulse-Based Collision & Coulomb Friction)](#衝量碰撞響應與庫侖摩擦-impulse-based-collision-coulomb-friction)

---

## 固定時間步長累加器 (Fixed Timestep Accumulator)

透過累加每幀耗時、以固定步長（如 1/60 秒）推進物理模擬，並以剩餘時間比例插值渲染位置，徹底解除物理行為對浮動幀率的依賴。

```mermaid
flowchart LR
  DT["Frame deltaTime (Clamped)"] --> Acc["accumulator += dt"]
  Acc --> Loop{"accumulator >= fixedStep?"}
  Loop -->|Yes| Step["PhysicsStep(fixedStep); acc -= fixedStep"] --> Loop
  Loop -->|No| Render["Render(alpha = acc / fixedStep)"]
```

**Prompt 範例:**

```text
請將遊戲主迴圈重構為固定時間步長累加器（`FIXED_DT = 1 / 60`，單幀上限 `0.25s`）來驅動物理更新，並以 `accumulator / FIXED_DT` 在 `prevTransform` 與 `currTransform` 之間插值繪製畫面。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [彈簧阻尼平滑](./mechanics.md#彈簧阻尼平滑-spring-damper-smoothing) · [requestAnimationFrame 排程](../frontend/performance.md#requestanimationframe-排程-requestanimationframe-scheduling) · [虛擬時鐘／確定性時間](../testing/test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time)

---

## 連續碰撞檢測（CCD） (Continuous Collision Detection (CCD))

沿著物體在兩幀之間的移動軌跡掃描碰撞體以找出精確撞擊時間，防止高速子彈或衝刺角色直接穿透薄牆（穿模）。

![Continuous Collision Detection (CCD)](../../../assets/diagrams/continuous-collision-detection.svg)

**Prompt 範例:**

```text
請為高速投射物實作連續碰撞檢測（CCD）：每次物理步進時從 `prevPosition` 到 `nextPosition` 進行膠囊體掃描，確保子彈不會穿透單格厚度的牆面。
```

**標籤:** `game-dev` `physics` `collision`

**相關術語:** [掃描軸對齊包圍盒碰撞（Swept AABB）](./physics.md#掃描軸對齊包圍盒碰撞swept-aabb-swept-aabb-collision) · [射線與形狀掃描查詢](./physics.md#射線與形狀掃描查詢-raycast-shapecast-queries)

---

## 空間雜湊網格 (Spatial Hash Grid)

將 2D 或 3D 世界劃分為均勻格網並以雜湊表索引，讓數千個動態實體的粗略碰撞篩選與鄰近查詢接近 O(1) 時間複雜度。

![Spatial Hash Grid](../../../assets/diagrams/spatial-hash-grid.svg)

**Prompt 範例:**

```text
請將 O(n²) 的敵人兩兩碰撞迴圈替換為 2D 空間雜湊網格（Spatial Hash Grid），格網邊長設為最大實體直徑的 2 倍，每幀僅查詢周圍 9 宮格內的候選實體。
```

**標籤:** `game-dev` `physics` `spatial-indexing` `performance`

**相關術語:** [四叉樹與八叉樹](./physics.md#四叉樹與八叉樹-quadtree-octree) · [包圍體階層樹（BVH）](./physics.md#包圍體階層樹bvh-bounding-volume-hierarchy-bvh)

---

## 四叉樹與八叉樹 (Quadtree & Octree)

僅在物件密集區域遞迴細分 2D（四象限）或 3D（八卦限）空間的階層樹狀結構，適合加速分布不均的大世界範圍查詢與視錐剔除。

![Quadtree & Octree](../../../assets/diagrams/quadtree-and-octree.svg)

**Prompt 範例:**

```text
請為 2D 開放世界地圖實作寬鬆四叉樹（Loose Quadtree），設定單節點上限 8 個實體、最大深度 6，讓範圍查詢與視野剔除無須掃描畫面外的區域。
```

**標籤:** `game-dev` `physics` `spatial-indexing`

**相關術語:** [空間雜湊網格](./physics.md#空間雜湊網格-spatial-hash-grid) · [包圍體階層樹（BVH）](./physics.md#包圍體階層樹bvh-bounding-volume-hierarchy-bvh)

---

## 包圍體階層樹（BVH） (Bounding Volume Hierarchy (BVH))

將場景幾何組織為緊密嵌套的軸對齊包圍盒二元樹，讓射線檢測、粗略碰撞篩選與可見性測試能以對數時間快速剔除整個子樹。

![Bounding Volume Hierarchy (BVH)](../../../assets/diagrams/bounding-volume-hierarchy.svg)

**Prompt 範例:**

```text
請實作動態 AABB 包圍體階層樹（BVH），為移動碰撞體加上依速度擴張的寬裕包圍盒（Fat AABB），僅在實體移出寬裕邊界時才重新插入節點。
```

**標籤:** `game-dev` `physics` `spatial-indexing`

**相關術語:** [四叉樹與八叉樹](./physics.md#四叉樹與八叉樹-quadtree-octree) · [射線與形狀掃描查詢](./physics.md#射線與形狀掃描查詢-raycast-shapecast-queries)

---

## 分離軸定理（SAT） (Separating Axis Theorem (SAT))

將兩個凸多邊形或凸多面體投影到所有候選邊法線上檢查是否出現空隙；若無空隙則必定重疊，且最小重疊軸即為推出所需的最小平移向量（MTV）。

![Separating Axis Theorem (SAT)](../../../assets/diagrams/separating-axis-theorem.svg)

**Prompt 範例:**

```text
請實作 2D 分離軸定理（SAT）以檢測旋轉包圍盒（OBB）與凸多邊形的碰撞，並同時回傳是否碰撞以及用於解除穿透的最小平移向量（MTV）。
```

**標籤:** `game-dev` `physics` `collision`

**相關術語:** [GJK 與 EPA 碰撞演算法](./physics.md#gjk-與-epa-碰撞演算法-gjk-epa-collision) · [掃描軸對齊包圍盒碰撞（Swept AABB）](./physics.md#掃描軸對齊包圍盒碰撞swept-aabb-swept-aabb-collision)

---

## GJK 與 EPA 碰撞演算法 (GJK & EPA Collision)

利用支撐函式在閔可夫斯基差上以 GJK 演算法高速判定任意凸體是否相交，並在確認相交後以擴展多胞體演算法（EPA）求得精確穿透深度與接觸法線。

**Prompt 範例:**

```text
請使用形狀的 `support(dir)` 支撐函式實作 3D GJK 相交檢測（支援膠囊體、球體與凸包），並僅在確認碰撞時呼叫 EPA 計算穿透法線與深度。
```

**標籤:** `game-dev` `physics` `collision`

**相關術語:** [分離軸定理（SAT）](./physics.md#分離軸定理sat-separating-axis-theorem-sat) · [連續碰撞檢測（CCD）](./physics.md#連續碰撞檢測ccd-continuous-collision-detection-ccd)

---

## 掃描軸對齊包圍盒碰撞（Swept AABB） (Swept AABB Collision)

透過閔可夫斯基和擴張計算移動中軸對齊包圍盒撞擊靜態地塊的精確接觸時間與法線，讓角色沿牆面與地面平滑滑動且不卡角。

**Prompt 範例:**

```text
請為 2D 瓦片地圖實作 Swept AABB 碰撞解析：依最早撞擊時間（`tEntry`）排序候選地塊，並將剩餘速度沿撞擊面法線投影以實現平滑貼牆滑動。
```

**標籤:** `game-dev` `physics` `collision`

**相關術語:** [連續碰撞檢測（CCD）](./physics.md#連續碰撞檢測ccd-continuous-collision-detection-ccd) · [運動學角色控制器](./physics.md#運動學角色控制器-kinematic-character-controller)

---

## 韋爾萊積分（Verlet Integration） (Verlet Integration)

直接以當前與上一幀位置推導新位置而不顯式儲存速度，讓多輪距離約束與錨點固定極為穩定，廣泛用於布料、披風與繩索模擬。

**Prompt 範例:**

```text
請使用韋爾萊積分（Verlet Integration）實作 2D 披風與繩索物理：每個固定步長執行 6 次距離約束鬆弛迭代，並將頂端錨點固定於角色肩膀。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [反向運動學（IK）](./physics.md#反向運動學ik-inverse-kinematics-ik)

---

## 反向運動學（IK） (Inverse Kinematics (IK))

從末端效應器（手或腳）的目標位置反推各關節旋轉角度（如兩段解析 IK 或 FABRIK），讓角色雙腳自然貼合斜坡與階梯、雙手精準抓握物件。

**Prompt 範例:**

```text
請加入兩段解析反向運動學（2-Bone IK）腳部貼地系統：從左右腳踝向下發射射線取得地形高度與法線，再調整骨盆偏移與膝蓋極向量使雙腳自然踩在斜坡上。
```

**標籤:** `game-dev` `animation` `physics`

**相關術語:** [主動布娃娃與姿態混合](./physics.md#主動布娃娃與姿態混合-active-ragdoll-pose-blending) · [射線與形狀掃描查詢](./physics.md#射線與形狀掃描查詢-raycast-shapecast-queries)

---

## 主動布娃娃與姿態混合 (Active Ragdoll & Pose Blending)

以彈簧馬達驅動物理布娃娃關節貼近關鍵幀動畫，或在物理與動畫骨架間平滑混合權重，打造自然的受擊踉蹌與倒地起身過渡。

**Prompt 範例:**

```text
請實作上半身受擊反應的部分布娃娃姿態混合（Ragdoll Blending）：以 PD 力矩彈簧驅動脊椎與手臂關節朝向動畫姿態，並在 `0.4s` 內將布娃娃權重從 `1.0` 平滑過渡回 `0.0`。
```

**標籤:** `game-dev` `animation` `physics`

**相關術語:** [反向運動學（IK）](./physics.md#反向運動學ik-inverse-kinematics-ik) · [狀態機](./mechanics.md#狀態機-state-machine)

---

## 轉向行為與群聚演算法（Boids） (Steering Behaviors & Boids)

組合尋標、減速抵達、逃離、分離、對齊、凝聚與避障等局部轉向力向量，讓敵人群體與 NPC 呈現自然流暢、不互相重疊的移動軌跡。

**Prompt 範例:**

```text
請為群聚敵人實作 Reynolds 轉向行為（Steering Behaviors）：結合朝向玩家的 `arrive`、透過空間雜湊網格計算鄰居的 `separation` 以及射線觸鬚 `obstacleAvoidance`，並以 `maxForce` 限制合力。
```

**標籤:** `game-dev` `ai` `locomotion`

**相關術語:** [空間雜湊網格](./physics.md#空間雜湊網格-spatial-hash-grid) · [流場尋路（Flow Field）](./physics.md#流場尋路flow-field-flow-field-pathfinding)

---

## 導航網格（NavMesh） (Navigation Mesh (NavMesh))

將可行走區域表達為相連的凸多邊形圖結構，大幅減少 A* 尋路節點數量，並結合漏斗演算法拉直路徑，產生自然貼角的移動路線。

**Prompt 範例:**

```text
請在 2D 凸多邊形導航網格（NavMesh）上實作 A* 尋路，並套用漏斗演算法（Funnel Algorithm）將穿越多邊形門戶的節點拉直為最短貼角路徑點。
```

**標籤:** `game-dev` `ai` `pathfinding`

**相關術語:** [流場尋路（Flow Field）](./physics.md#流場尋路flow-field-flow-field-pathfinding) · [轉向行為與群聚演算法（Boids）](./physics.md#轉向行為與群聚演算法boids-steering-behaviors-boids)

---

## 流場尋路（Flow Field） (Flow Field Pathfinding)

針對共同目標預先計算一次 Dijkstra 整合代價場與單位方向向量場，讓數百至數千個塔防或即時戰略單位皆能以 O(1) 查表完成尋路。

**Prompt 範例:**

```text
請將塔防波次的單體 A* 尋路改為流場尋路（Flow Field）：僅在建造砲塔時從玩家基地計算一次 Dijkstra 整合場並產生每格單位方向向量，讓所有敵人直接取樣所在格向量移動。
```

**標籤:** `game-dev` `ai` `pathfinding` `performance`

**相關術語:** [導航網格（NavMesh）](./physics.md#導航網格navmesh-navigation-mesh-navmesh) · [轉向行為與群聚演算法（Boids）](./physics.md#轉向行為與群聚演算法boids-steering-behaviors-boids)

---

## 射線與形狀掃描查詢 (Raycast & Shapecast Queries)

向指定碰撞層投射數學射線（用於即時命中武器與視線檢查）或掃描球體／膠囊體等體積形狀（用於寬容著地檢測與粗體積攻擊判定）。

**Prompt 範例:**

```text
請將單條向下的著地射線檢測改為短距離向下球體掃描（SphereCast，半徑為角色碰撞半徑的 `0.9` 倍）並僅過濾 `GROUND` 層，確保角色站在窄平台邊緣時也能穩定判定為著地。
```

**標籤:** `game-dev` `physics` `collision`

**相關術語:** [連續碰撞檢測（CCD）](./physics.md#連續碰撞檢測ccd-continuous-collision-detection-ccd) · [碰撞層與位元遮罩](./physics.md#碰撞層與位元遮罩-collision-layers-bitmasks) · [包圍體階層樹（BVH）](./physics.md#包圍體階層樹bvh-bounding-volume-hierarchy-bvh)

---

## 碰撞層與位元遮罩 (Collision Layers & Bitmasks)

為每個碰撞體指定所屬類別位元（Layer）與可互動遮罩（Mask），在精細檢測前僅需一次位元 AND 運算即可濾除無關配對（如玩家子彈忽略友軍）。

**Prompt 範例:**

```text
請定義位元遮罩列舉（`WORLD`、`PLAYER`、`ENEMY`、`PLAYER_BULLET`、`ENEMY_BULLET`、`TRIGGER`），並在精細碰撞前以 `(a.layer & b.mask) !== 0 && (b.layer & a.mask) !== 0` 快速過濾無關配對。
```

**標籤:** `game-dev` `physics` `collision` `performance`

**相關術語:** [射線與形狀掃描查詢](./physics.md#射線與形狀掃描查詢-raycast-shapecast-queries) · [攻擊框與受擊框分離](./mechanics.md#攻擊框與受擊框分離-hitbox-hurtbox-separation)

---

## 運動學角色控制器 (Kinematic Character Controller)

不依賴動態剛體，而是透過自訂迭代掃描與貼面滑動（Move-and-Slide）處理角色位移，明確控制最大爬坡角度、台階自動跨步與貼地吸附，徹底消除意外彈跳與斜坡滑動。

**Prompt 範例:**

```text
請將動態剛體玩家改為運動學角色控制器（Kinematic Character Controller），實作 `moveAndSlide(velocity, maxIterations = 4)`，並支援 `45°` 最大可行走坡度、`0.3m` 台階跨步與下坡貼地吸附。
```

**標籤:** `game-dev` `physics` `controls`

**相關術語:** [掃描軸對齊包圍盒碰撞（Swept AABB）](./physics.md#掃描軸對齊包圍盒碰撞swept-aabb-swept-aabb-collision) · [邊角修正](./mechanics.md#邊角修正-corner-correction) · [土狼時間](./mechanics.md#土狼時間-coyote-time)

---

## 確定性定點數模擬 (Deterministic Fixed-Point Simulation)

透過整數定點數運算、固定種子偽隨機數與規範化的實體更新順序，消除不同 CPU 與編譯器的浮點數誤差，確保相同輸入必然產生逐位元一致的模擬結果。

**Prompt 範例:**

```text
請將核心戰鬥模擬改為確定性實作：以帶種子的 `xoshiro128**` 取代 `Math.random()`、每個固定步長前依實體數字 ID 排序，並在碰撞計算中使用 Q16.16 定點數座標。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [固定種子偽隨機產生器](../testing/test-doubles-and-isolation.md#固定種子偽隨機產生器-seeded-prng) · [虛擬時鐘／確定性時間](../testing/test-doubles-and-isolation.md#虛擬時鐘確定性時間-fake-clock-deterministic-time)

---

## 半隱式（辛）歐拉積分 (Semi-Implicit (Symplectic) Euler Integration)

先以加速度更新速度、再以更新後的新速度推進位置（`v += a * dt; x += v * dt`）；以與顯式歐拉相同的 `O(1)` 成本提供辛積分能量有界穩定性，是即時遊戲物理引擎最常用的標準積分器。

**Prompt 範例:**

```text
請將剛體與彈簧阻尼的數值積分器由顯式歐拉改為半隱式歐拉積分（Semi-Implicit Euler）：在固定時間步長迴圈內先計算 `velocity += acceleration * dt`，再以新速度更新 `position += velocity * dt`。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [韋爾萊積分（Verlet Integration）](./physics.md#韋爾萊積分verlet-integration-verlet-integration) · [四階龍格-庫塔積分（RK4）](./physics.md#四階龍格-庫塔積分rk4-runge-kutta-4th-order-rk4-integration) · [浮點數精確相等陷阱](../testing/failure-modes-and-anti-patterns.md#浮點數精確相等陷阱-floating-point-equality-trap)

---

## 四階龍格-庫塔積分（RK4） (Runge-Kutta 4th-Order (RK4) Integration)

在每個時間步長內於起點、兩次中點與終點共取樣四次導數並以 `(a + 2b + 2c + d) / 6` 加權平均的四階數值積分器，適用於彈道預測、軌道力學與高精度的連續力場模擬。

**Prompt 範例:**

```text
請為太空船軌道與長距離彈道預覽線實作四階龍格-庫塔積分（RK4），在不需極小微步長的情況下，確保數秒飛行後的落點預測依然精準無漂移。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [半隱式（辛）歐拉積分](./physics.md#半隱式辛歐拉積分-semi-implicit-symplectic-euler-integration) · [韋爾萊積分（Verlet Integration）](./physics.md#韋爾萊積分verlet-integration-verlet-integration) · [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator)

---

## 渲染狀態插值（Alpha 混合） (Render State Interpolation (Alpha Blending))

在固定頻率物理步進前後保存 `previousState` 與 `currentState`，並於每個繪製幀以 `alpha = accumulator / fixedDt` 進行插值繪製，徹底消除 60 Hz 物理模擬在 120 Hz、144 Hz 或可變更新率螢幕上的微卡頓。

**Prompt 範例:**

```text
請實作渲染狀態插值（Render State Interpolation）以消除高更新率螢幕微卡頓：每次 60 Hz 物理步進前備份 `prevTransform`，繪製時以 `alpha = accumulator / FIXED_DT` 對位置做 `lerp`、對旋轉四元數做 `slerp`。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [實體插值](./networking.md#實體插值-entity-interpolation) · [雙緩衝模擬狀態](./engine-architecture.md#雙緩衝模擬狀態-double-buffered-simulation-state) · [requestAnimationFrame 排程](../frontend/performance.md#requestanimationframe-排程-requestanimationframe-scheduling) · [動態編排](../ui-ux/information-architecture-and-systems.md#動態編排-motion-choreography)

---

## 慣性張量與角動量積分 (Inertia Tensor & Angular Momentum Integration)

在 3D 剛體模擬中以角動量（`L`）作為主狀態累積力矩，每步將局部逆慣性張量轉至世界空間（`I^-1 = R * I_body^-1 * R^T`）再導出角速度（`w = I^-1 * L`）以更新旋轉四元數，實現真實的非對稱翻滾力學。

**Prompt 範例:**

```text
請以角動量積分實作 3D 剛體旋轉動力學：每步計算 `worldInvInertia = R * bodyInvInertia * transpose(R)`、由 `angularVelocity = worldInvInertia * angularMomentum` 取得角速度，並透過四元數導數 `dq/dt = 0.5 * (0, w) * q` 更新朝向後正規化。
```

**標籤:** `game-dev` `physics` `simulation`

**相關術語:** [半隱式（辛）歐拉積分](./physics.md#半隱式辛歐拉積分-semi-implicit-symplectic-euler-integration) · [萬向節鎖死（歐拉角軸塌縮）](./failure-modes.md#萬向節鎖死歐拉角軸塌縮-gimbal-lock-euler-axis-collapse) · [衝量碰撞響應與庫侖摩擦](./physics.md#衝量碰撞響應與庫侖摩擦-impulse-based-collision-coulomb-friction)

---

## 衝量碰撞響應與庫侖摩擦 (Impulse-Based Collision & Coulomb Friction)

在剛體接觸瞬間施加法向恢復衝量（`j_n`）消除穿透，並施加受限於庫侖摩擦錐（`|j_t| <= mu * j_n`）的切向摩擦衝量以區分靜摩擦與動摩擦，避免罰函數彈簧造成的軟彈與滑動抖動。

**Prompt 範例:**

```text
請在剛體解算器中實作衝量碰撞響應與庫侖摩擦（Coulomb Friction）：先依恢復係數 `e`（低於靜止速度閾值時歸零）計算並施加法向衝量 `j_n`，再依靜／動摩擦係數將切向衝量夾限在 `±mu * j_n` 內。
```

**標籤:** `game-dev` `physics` `collision`

**相關術語:** [慣性張量與角動量積分](./physics.md#慣性張量與角動量積分-inertia-tensor-angular-momentum-integration) · [GJK 與 EPA 碰撞演算法](./physics.md#gjk-與-epa-碰撞演算法-gjk-epa-collision) · [物理求解器爆炸與深穿透抖動](./failure-modes.md#物理求解器爆炸與深穿透抖動-solver-explosion-deep-penetration-jitter)
