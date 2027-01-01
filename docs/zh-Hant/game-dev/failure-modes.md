---
title: "遊戲工程失效模式、邊界案例與反模式"
domain: game-dev
topic: failure-modes
lang: zh-Hant
tags:
  - game-dev
  - failure-modes
---

[← 返回詞彙表索引](../README.md) · [English](../../en/game-dev/failure-modes.md) | **繁體中文** | [日本語](../../ja/game-dev/failure-modes.md)

# 遊戲工程失效模式、邊界案例與反模式

> **遊戲開發** — 破壞幀時間穩定、操作手感或多人公平性的隱蔽物理缺陷、GPU 渲染瑕疵、網路不同步與架構反模式，以及對應的根治實務。

## 本頁術語

- [死亡螺旋（模擬追趕崩潰） (Spiral of Death (Simulation Catch-Up Collapse))](#死亡螺旋模擬追趕崩潰-spiral-of-death-simulation-catch-up-collapse)
- [幽靈碰撞（內部接縫卡點） (Ghost Collisions (Internal Edge Catching))](#幽靈碰撞內部接縫卡點-ghost-collisions-internal-edge-catching)
- [浮點精度漂移（遠離原點抖動） (Floating-Point Precision Drift (Origin Jitter))](#浮點精度漂移遠離原點抖動-floating-point-precision-drift-origin-jitter)
- [萬向節鎖死（歐拉角軸塌縮） (Gimbal Lock (Euler Axis Collapse))](#萬向節鎖死歐拉角軸塌縮-gimbal-lock-euler-axis-collapse)
- [物理求解器爆炸與深穿透抖動 (Solver Explosion & Deep-Penetration Jitter)](#物理求解器爆炸與深穿透抖動-solver-explosion-deep-penetration-jitter)
- [深度衝突（Z-Fighting）與深度緩衝精度崩潰 (Z-Fighting & Depth Buffer Precision Collapse)](#深度衝突z-fighting與深度緩衝精度崩潰-z-fighting-depth-buffer-precision-collapse)
- [陰影痤瘡（Shadow Acne）與彼得潘懸浮效應 (Shadow Acne & Peter Panning)](#陰影痤瘡shadow-acne與彼得潘懸浮效應-shadow-acne-peter-panning)
- [半透明過度繪製與 Alpha 排序破面 (Transparency Overdraw & Alpha-Sorting Artifacts)](#半透明過度繪製與-alpha-排序破面-transparency-overdraw-alpha-sorting-artifacts)
- [圖集紋理溢色與次像素閃爍 (Texture Atlas Bleeding & Sub-Pixel Shimmer)](#圖集紋理溢色與次像素閃爍-texture-atlas-bleeding-sub-pixel-shimmer)
- [TAA 殘影與解遮擋拖影 (TAA Ghosting & Disocclusion Smearing)](#taa-殘影與解遮擋拖影-taa-ghosting-disocclusion-smearing)
- [橡皮筋回彈（校正瞬移） (Rubber-Banding & Reconciliation Snap)](#橡皮筋回彈校正瞬移-rubber-banding-reconciliation-snap)
- [探頭優勢與掩體後中彈不同步 (Peeker's Advantage & Shot-Behind-Cover Desync)](#探頭優勢與掩體後中彈不同步-peekers-advantage-shot-behind-cover-desync)
- [模擬不同步（非確定性漂移） (Simulation Desync (Non-Determinism Drift))](#模擬不同步非確定性漂移-simulation-desync-non-determinism-drift)
- [快照 MTU 分片與頻寬洪泛 (Snapshot MTU Fragmentation & Bandwidth Flooding)](#快照-mtu-分片與頻寬洪泛-snapshot-mtu-fragmentation-bandwidth-flooding)
- [每幀垃圾回收（GC）卡頓尖峰 (Per-Frame Garbage Collection (GC) Stutter)](#每幀垃圾回收gc卡頓尖峰-per-frame-garbage-collection-gc-stutter)
- [隱性更新順序耦合（腳本執行競態） (Implicit Update-Order Coupling (Script Execution Race))](#隱性更新順序耦合腳本執行競態-implicit-update-order-coupling-script-execution-race)
- [幀率相依邏輯（未解耦時間步長反模式） (Frame-Rate-Dependent Gameplay (Uncoupled Delta-Time Anti-Pattern))](#幀率相依邏輯未解耦時間步長反模式-frame-rate-dependent-gameplay-uncoupled-delta-time-anti-pattern)
- [進度軟鎖（Softlock）與穿牆脫出邊界 (Progression Softlock & Geometry Out-of-Bounds Clip)](#進度軟鎖softlock與穿牆脫出邊界-progression-softlock-geometry-out-of-bounds-clip)
- [顯式歐拉能量爆炸（積分器發散） (Explicit Euler Energy Blowup (Integrator Instability))](#顯式歐拉能量爆炸積分器發散-explicit-euler-energy-blowup-integrator-instability)
- [UDP 反射放大與偽造來源洪泛漏洞 (UDP Amplification & Spoofed-Source Flood)](#udp-反射放大與偽造來源洪泛漏洞-udp-amplification-spoofed-source-flood)

---

## 死亡螺旋（模擬追趕崩潰） (Spiral of Death (Simulation Catch-Up Collapse))

在固定時間步長迴圈中，單次物理步進耗時超過步長本身，導致時間累加器無限膨脹並於每幀觸發越來越多子步進，最終使遊戲完全卡死的正回饋惡性循環。

**Prompt 範例:**

```text
請為固定時間步長主迴圈加上死亡螺旋防護（Spiral of Death）：將每幀傳入的 `frameDelta` 夾限在 `0.25s` 以內，限制單一渲染幀最多執行 `MAX_SUBSTEPS = 4` 次物理步進，超出時捨棄多餘累積時間並記錄效能警告。
```

**標籤:** `game-dev` `failure-modes` `physics` `simulation`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [幀時間預算與火焰圖剖析](./rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling) · [幀率相依邏輯（未解耦時間步長反模式）](./failure-modes.md#幀率相依邏輯未解耦時間步長反模式-frame-rate-dependent-gameplay-uncoupled-delta-time-anti-pattern) · [事件迴圈飢餓與非同步執行緒阻塞](../backend/concurrency-resilience.md#事件迴圈飢餓與非同步執行緒阻塞-event-loop-starvation-blocking-async-threads) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding)

---

## 幽靈碰撞（內部接縫卡點） (Ghost Collisions (Internal Edge Catching))

角色或剛體在共平面的相鄰地磚或網格三角形上平滑滑動時，因物理引擎對共享內部邊界誤判出側向牆面法線，導致角色在平坦地面無故卡住或彈起的邊界缺陷。

**Prompt 範例:**

```text
請消除 2D 磚塊地圖上的幽靈碰撞（Ghost Collisions）：在區塊載入時將相鄰的實心磚塊合併為連續複合碰撞箱，或在速度解算前依據相鄰邊資訊過濾掉內部接縫產生的錯誤碰撞法線。
```

**標籤:** `game-dev` `failure-modes` `physics` `collision`

**相關術語:** [運動學角色控制器](./physics.md#運動學角色控制器-kinematic-character-controller) · [掃描軸對齊包圍盒碰撞（Swept AABB）](./physics.md#掃描軸對齊包圍盒碰撞swept-aabb-swept-aabb-collision) · [邊角修正](./mechanics.md#邊角修正-corner-correction)

---

## 浮點精度漂移（遠離原點抖動） (Floating-Point Precision Drift (Origin Jitter))

當場景物體遠離世界原點 `(0, 0, 0)` 時，32 位元 IEEE 754 浮點數因尾數精度不足而喪失次毫米解析度，導致模型頂點顫抖、陰影閃爍與物理碰撞不穩定的現象。

**Prompt 範例:**

```text
請修復開放世界中的遠離原點抖動（Floating-Origin Jitter）：以 64 位元雙精度浮點數儲存權威世界座標，並在玩家距離局部原點超過 `2048m` 時，將所有渲染與物理物件重新平移基準至目前相機區域。
```

**標籤:** `game-dev` `failure-modes` `physics` `rendering`

**相關術語:** [深度衝突（Z-Fighting）與深度緩衝精度崩潰](./failure-modes.md#深度衝突z-fighting與深度緩衝精度崩潰-z-fighting-depth-buffer-precision-collapse) · [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [鏡頭死區與前瞻偏移](./mechanics.md#鏡頭死區與前瞻偏移-camera-deadzone-lookahead) · [浮點數精確相等陷阱](../testing/failure-modes-and-anti-patterns.md#浮點數精確相等陷阱-floating-point-equality-trap)

---

## 萬向節鎖死（歐拉角軸塌縮） (Gimbal Lock (Euler Axis Collapse))

使用 3D 歐拉角（俯仰、偏航、滾轉）組合旋轉時，當中間軸轉至 ±90° 會使另外兩軸重合而喪失一個旋轉自由度，造成相機瞬間翻轉或動畫插值失控的數學失效模式。

**Prompt 範例:**

```text
請消除六自由度太空船相機控制器中的萬向節鎖死（Gimbal Lock）：將歐拉角累加改為單位四元數相乘（`q = q * deltaQ`），定期正規化以防止數值漂移，並使用 `slerp` 進行朝向插值。
```

**標籤:** `game-dev` `failure-modes` `physics` `math`

**相關術語:** [彈簧阻尼平滑](./mechanics.md#彈簧阻尼平滑-spring-damper-smoothing) · [反向運動學（IK）](./physics.md#反向運動學ik-inverse-kinematics-ik) · [主動布娃娃與姿態混合](./physics.md#主動布娃娃與姿態混合-active-ragdoll-pose-blending)

---

## 物理求解器爆炸與深穿透抖動 (Solver Explosion & Deep-Penetration Jitter)

堆疊剛體、布娃娃關節或約束物件因過大的穿透修復衝量（Baumgarte）、懸殊質量比（>10:1）或迭代次數不足，導致物體劇烈彈飛或永無止盡震動的不穩定現象。

**Prompt 範例:**

```text
請修復堆疊箱子與布娃娃系統的物理求解器爆炸（Solver Explosion）：將穿透校正改為分離衝量（Split Impulse）位置投影，將相連剛體的質量比限制在 `<= 8:1`，並啟用低速休眠閾值以消除靜止抖動。
```

**標籤:** `game-dev` `failure-modes` `physics` `collision`

**相關術語:** [韋爾萊積分（Verlet Integration）](./physics.md#韋爾萊積分verlet-integration-verlet-integration) · [主動布娃娃與姿態混合](./physics.md#主動布娃娃與姿態混合-active-ragdoll-pose-blending) · [連續碰撞檢測（CCD）](./physics.md#連續碰撞檢測ccd-continuous-collision-detection-ccd)

---

## 深度衝突（Z-Fighting）與深度緩衝精度崩潰 (Z-Fighting & Depth Buffer Precision Collapse)

因透視投影下深度緩衝呈非線性分布，遠裁面附近的深度精度嚴重不足，導致共平面或遠處表面出現閃爍條紋與交錯破面的渲染瑕疵。

**Prompt 範例:**

```text
請消除遠景的深度衝突（Z-Fighting）：將投影矩陣與深度清除改為 32 位元浮點 Reverse-Z（`near = 1.0`、`far = 0.0`、比較函式 `GREATER_OR_EQUAL`），並將近裁面距離從 `0.01m` 調高至 `0.2m`。
```

**標籤:** `game-dev` `failure-modes` `rendering` `gpu`

**相關術語:** [深度預渲染（Z-Prepass / Early-Z）](./rendering.md#深度預渲染z-prepass-early-z-depth-prepass-early-z) · [浮點精度漂移（遠離原點抖動）](./failure-modes.md#浮點精度漂移遠離原點抖動-floating-point-precision-drift-origin-jitter) · [Forward+ 與延遲著色](./rendering.md#forward-與延遲著色-forward-deferred-shading)

---

## 陰影痤瘡（Shadow Acne）與彼得潘懸浮效應 (Shadow Acne & Peter Panning)

陰影貼圖採樣中彼此拉扯的雙重瑕疵：深度偏移不足會使表面產生條紋狀自我遮蔽（陰影痤瘡），而固定偏移過大則會讓陰影與物體脫離，看起來像懸浮在空中（彼得潘效應）。

**Prompt 範例:**

```text
請同時修復平行光陰影通道中的陰影痤瘡（Shadow Acne）與彼得潘效應（Peter Panning）：移除固定深度偏移，改用斜率縮放偏移搭配世界空間法線偏移（`normalOffset = texelSize * sin(theta)`），並收緊級聯陰影視錐邊界。
```

**標籤:** `game-dev` `failure-modes` `rendering` `shaders`

**相關術語:** [深度衝突（Z-Fighting）與深度緩衝精度崩潰](./failure-modes.md#深度衝突z-fighting與深度緩衝精度崩潰-z-fighting-depth-buffer-precision-collapse) · [Forward+ 與延遲著色](./rendering.md#forward-與延遲著色-forward-deferred-shading) · [視錐剔除與遮擋剔除](./rendering.md#視錐剔除與遮擋剔除-frustum-occlusion-culling)

---

## 半透明過度繪製與 Alpha 排序破面 (Transparency Overdraw & Alpha-Sorting Artifacts)

大量重疊的半透明四邊形（煙霧、草葉、UI 層）造成 GPU 像素填充率崩潰，且僅依物件樞軸點排序相交的透明網格時，會隨視角轉動產生突兀的前後遮擋跳變。

**Prompt 範例:**

```text
請降低粒子與植被渲染的半透明過度繪製（Overdraw）：將粒子貼圖裁切為緊貼非透明像素的凸多邊形網格，將二值植被改用 Alpha-to-Coverage，並對重疊煙霧實作加權混合無序透明（Weighted Blended OIT）。
```

**標籤:** `game-dev` `failure-modes` `rendering` `performance`

**相關術語:** [繪製呼叫批次處理與 GPU 實例化](./rendering.md#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing) · [深度預渲染（Z-Prepass / Early-Z）](./rendering.md#深度預渲染z-prepass-early-z-depth-prepass-early-z) · [GPU 計算粒子系統](./rendering.md#gpu-計算粒子系統-gpu-compute-particles)

---

## 圖集紋理溢色與次像素閃爍 (Texture Atlas Bleeding & Sub-Pixel Shimmer)

在紋理圖集中因雙線性過濾或 Mipmap 降採樣跨越 UV 接縫，導致相鄰精靈邊緣顏色滲漏出雜邊；以及相機座標停在非整數位置引發像素美術邊緣蠕動閃爍（Shimmer）的瑕疵。

**Prompt 範例:**

```text
請修復 2D 磚塊渲染器的圖集溢色與像素閃爍：在圖集打包時為每個磚塊外擴 2px 邊緣延展留白（Gutter），將 UV 座標向內縮半個紋素，並在最終渲染階段將相機座標對齊至整數像素格。
```

**標籤:** `game-dev` `failure-modes` `rendering` `2d`

**相關術語:** [貼圖圖集與精靈打包](./rendering.md#貼圖圖集與精靈打包-texture-atlas-sprite-packing) · [多級漸遠貼圖與非等向性過濾](./rendering.md#多級漸遠貼圖與非等向性過濾-mipmapping-anisotropic-filtering) · [鏡頭死區與前瞻偏移](./mechanics.md#鏡頭死區與前瞻偏移-camera-deadzone-lookahead)

---

## TAA 殘影與解遮擋拖影 (TAA Ghosting & Disocclusion Smearing)

在時間性抗鋸齒（TAA）中，因缺少動態物件速度向量或歷史幀夾限過寬，導致快速移動物體背後殘留鬼影，或剛從遮擋後方露出的背景像素出現模糊拖影。

**Prompt 範例:**

```text
請消除動態角色與植被上的 TAA 殘影（Ghosting）：為蒙皮動畫頂點輸出前後幀差值的逐像素速度向量，改用 YCoCg 變異數裁剪包圍盒收緊歷史樣本夾限，並在深度解遮擋處直接捨棄舊歷史。
```

**標籤:** `game-dev` `failure-modes` `rendering` `post-processing`

**相關術語:** [時間性抗鋸齒（TAA）](./rendering.md#時間性抗鋸齒taa-temporal-anti-aliasing-taa) · [後製管線與離屏渲染目標](./rendering.md#後製管線與離屏渲染目標-post-processing-stack-render-targets) · [渲染圖（Render Graph / Frame Graph）](./rendering.md#渲染圖render-graph-frame-graph-render-graph-frame-graph)

---

## 橡皮筋回彈（校正瞬移） (Rubber-Banding & Reconciliation Snap)

當客戶端預測因封包遺失、未預測碰撞或前後端移動邏輯不一致而偏離伺服器權威狀態時，角色畫面突然被硬生生拉回舊位置的突兀拉扯現象。

**Prompt 範例:**

```text
請消除伺服器校正時的橡皮筋回彈（Rubber-Banding）：確保客戶端與伺服器共用完全一致的移動步進函式，忽略 `0.02m` 以下的微小誤差，並將超過閾值的視覺偏差在 `100ms` 內以指數衰減平滑吸收，避免模型瞬間回彈。
```

**標籤:** `game-dev` `failure-modes` `networking` `multiplayer`

**相關術語:** [客戶端預測](./networking.md#客戶端預測-client-side-prediction) · [伺服器校正（重播對帳）](./networking.md#伺服器校正重播對帳-server-reconciliation) · [實體插值](./networking.md#實體插值-entity-interpolation) · [樂觀更新回滾不同步（Optimistic Rollback Desync）](../frontend/failure-modes-and-anti-patterns.md#樂觀更新回滾不同步optimistic-rollback-desync-optimistic-update-rollback-desync) · [樂觀更新回滾錯愕](../ui-ux/failure-modes-and-anti-patterns.md#樂觀更新回滾錯愕-optimistic-rollback-disorientation)

---

## 探頭優勢與掩體後中彈不同步 (Peeker's Advantage & Shot-Behind-Cover Desync)

在具延遲補償的射擊遊戲中，主動拉出掩體的攻擊者能比靜止防守者更早看見對方；而過長的伺服器時間回溯則會讓高延遲玩家擊中「本地畫面已躲回牆後」的目標，引發強烈不公感。

**Prompt 範例:**

```text
請緩解探頭優勢（Peeker's Advantage）與掩體後中彈爭議：將伺服器延遲補償的最大回溯上限鎖定在 `150ms`，對超過上限的高延遲封包不再回溯已進入掩體的目標，並記錄回溯時間分布直方圖供平衡調校。
```

**標籤:** `game-dev` `failure-modes` `networking` `multiplayer`

**相關術語:** [延遲補償（伺服器回溯）](./networking.md#延遲補償伺服器回溯-lag-compensation-server-rewind) · [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [伺服器模擬頻率與快照發送率](./networking.md#伺服器模擬頻率與快照發送率-server-tick-rate-snapshot-send-rate) · [延遲直方圖百分位數（p50/p95/p99）](../devops/observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99)

---

## 模擬不同步（非確定性漂移） (Simulation Desync (Non-Determinism Drift))

在鎖步或回滾連線架構中，因未固定種子的隨機數、雜湊表走訪順序不固定、跨平台浮點三角函式／FMA 差異或未初始化記憶體，導致各端遊戲世界悄悄分歧成完全不同局面的致命錯誤。

**Prompt 範例:**

```text
請為鎖步／回滾引擎加入不同步偵測（Desync Detection）：每 10 個 tick 將已排序的實體權威狀態計算 `xxHash32` 校驗碼並與對手比對，一旦發現分歧立即傾印該 tick 的完整狀態快照與輸入紀錄以便離線比對。
```

**標籤:** `game-dev` `failure-modes` `networking` `simulation`

**相關術語:** [確定性鎖步同步](./networking.md#確定性鎖步同步-deterministic-lockstep) · [回滾網路代碼（Rollback Netcode）](./networking.md#回滾網路代碼rollback-netcode-rollback-netcode) · [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [固定種子偽隨機產生器](../testing/test-doubles-and-isolation.md#固定種子偽隨機產生器-seeded-prng) · [差分測試](../testing/boundary-and-contract-testing.md#差分測試-differential-testing)

---

## 快照 MTU 分片與頻寬洪泛 (Snapshot MTU Fragmentation & Bandwidth Flooding)

單次傳送的遊戲狀態快照超過網路路徑 MTU（約 1,200 位元組）而觸發 IP 層分片，只要遺失任一小片就會導致整包資料報廢棄，引發連鎖丟包與延遲暴增的連線反模式。

**Prompt 範例:**

```text
請在狀態複製層防止 UDP MTU 分片：將每個外發封包嚴格限制在 `1,200` 位元組以內，透過逐客戶端優先權累加器挑選最急迫的實體進行打包，超出本幀預算的更新則順延至下一個 tick 傳送。
```

**標籤:** `game-dev` `failure-modes` `networking` `performance`

**相關術語:** [快照差異壓縮](./networking.md#快照差異壓縮-snapshot-delta-compression) · [興趣管理與相關性過濾（AOI）](./networking.md#興趣管理與相關性過濾aoi-interest-management-relevancy) · [位元打包與數值量化](./networking.md#位元打包與數值量化-bit-packing-quantization) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [無界回應集合與負載放大](../backend/api-design.md#無界回應集合與負載放大-unbounded-collection-payload-amplification) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure)

---

## 每幀垃圾回收（GC）卡頓尖峰 (Per-Frame Garbage Collection (GC) Stutter)

在託管執行環境（如 C#/Unity、JS/WebGL）的熱路徑 `Update`／`Render` 迴圈內持續產生短期堆積配置（如閉包、LINQ、裝箱或字串串接），定期觸發全局暫停式垃圾回收而導致畫面周期性卡頓。

**Prompt 範例:**

```text
請稽核戰鬥 `Update()` 與 HUD 渲染迴圈的每幀 GC 記憶體配置：將 LINQ 查詢與 Lambda 閉包改為預先配置的可重用清單，消除事件分派中的數值型別裝箱（Boxing），並在剖析器中驗證熱路徑達成 0 bytes/frame 配置。
```

**標籤:** `game-dev` `failure-modes` `performance` `memory`

**相關術語:** [物件池](./mechanics.md#物件池-object-pooling) · [陣列結構佈局（SoA）](./rendering.md#陣列結構佈局soa-structure-of-arrays-soa) · [幀時間預算與火焰圖剖析](./rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling) · [記憶體與資源洩漏測試](../testing/reliability-and-test-quality.md#記憶體與資源洩漏測試-memory-resource-leak-testing) · [訂閱與監聽器清理](../frontend/performance.md#訂閱與監聽器清理-subscription-listener-cleanup)

---

## 隱性更新順序耦合（腳本執行競態） (Implicit Update-Order Coupling (Script Execution Race))

因各腳本或實體的執行順序未明文排程，導致系統悄悄讀到落後一幀的座標、產生抖動的相機追蹤或未初始化參照的脆弱架構反模式。

**Prompt 範例:**

```text
請重構主迴圈以消除隱性更新順序耦合（Update-Order Coupling）：改以明確的確定性階段排程（`Input -> FixedPhysics -> GameplayLogic -> Animation -> CameraLateUpdate -> RenderSync`）驅動系統，不再依賴元件註冊順序。
```

**標籤:** `game-dev` `anti-patterns` `architecture`

**相關術語:** [實體組件系統（ECS）](./mechanics.md#實體組件系統ecs-entity-component-system-ecs) · [狀態機](./mechanics.md#狀態機-state-machine) · [鏡頭死區與前瞻偏移](./mechanics.md#鏡頭死區與前瞻偏移-camera-deadzone-lookahead)

---

## 幀率相依邏輯（未解耦時間步長反模式） (Frame-Rate-Dependent Gameplay (Uncoupled Delta-Time Anti-Pattern))

移動速度、跳躍拋物線、冷卻時間或平滑插值（如 `lerp(a, b, 0.1)`）因直接以「每幀累加」或錯誤線性縮放實作，導致在 30 FPS 與 144 FPS 裝置上遊戲手感與難度截然不同的經典反模式。

**Prompt 範例:**

```text
請修復角色與相機腳本中的幀率相依邏輯：將 `lerp(curr, target, 0.15)` 替換為幀率無關的指數衰減公式 `lerp(curr, target, 1 - Math.exp(-lambda * dt))`，並將重力積分移入固定時間步長中執行。
```

**標籤:** `game-dev` `anti-patterns` `simulation` `game-feel`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [死亡螺旋（模擬追趕崩潰）](./failure-modes.md#死亡螺旋模擬追趕崩潰-spiral-of-death-simulation-catch-up-collapse) · [彈簧阻尼平滑](./mechanics.md#彈簧阻尼平滑-spring-damper-smoothing) · [requestAnimationFrame 排程](../frontend/performance.md#requestanimationframe-排程-requestanimationframe-scheduling) · [時鐘偏移與非單調系統時間缺陷](../backend/concurrency-resilience.md#時鐘偏移與非單調系統時間缺陷-clock-skew-non-monotonic-wall-clock-bugs)

---

## 進度軟鎖（Softlock）與穿牆脫出邊界 (Progression Softlock & Geometry Out-of-Bounds Clip)

遊戲尚未當機但玩家已永久無法推進流程的不可逆狀態，例如在必死瞬間觸發自動存檔、一次性任務觸發器失效或穿模掉出地圖邊界，迫使玩家重開存檔。

**Prompt 範例:**

```text
請為任務與存檔點系統加上防進度軟鎖（Softlock）防護：讓任務觸發條件具備冪等性且載入時自動重驗，禁止在角色滯空、戰鬥或危險區域內觸發自動存檔，並加入邊界外偵測區將穿牆玩家安全傳回最後一個著地安全點。
```

**標籤:** `game-dev` `failure-modes` `mechanics` `edge-cases`

**相關術語:** [狀態機](./mechanics.md#狀態機-state-machine) · [連續碰撞檢測（CCD）](./physics.md#連續碰撞檢測ccd-continuous-collision-detection-ccd) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [模型導向／狀態機測試](../testing/boundary-and-contract-testing.md#模型導向狀態機測試-model-based-state-machine-testing) · [冪等性](../backend/api-design.md#冪等性-idempotency)

---

## 顯式歐拉能量爆炸（積分器發散） (Explicit Euler Energy Blowup (Integrator Instability))

在彈簧、軌道或高剛性力場中使用顯式歐拉積分（先以舊速度推進位置再更新速度：`x += v * dt; v += a * dt`），導致每步人為注入額外能量，最終使振幅指數發散並炸出 `NaN` 或無限大。

**Prompt 範例:**

```text
請修復車輛懸吊彈簧與繩索振盪發散問題：將固定步長內的顯式歐拉（`x += v * dt; v += a * dt`）改為半隱式歐拉（`v += a * dt; x += v * dt`）或 Verlet 積分，並對每個子步的最大回復力做上限夾限。
```

**標籤:** `game-dev` `failure-modes` `physics` `simulation`

**相關術語:** [半隱式（辛）歐拉積分](./physics.md#半隱式辛歐拉積分-semi-implicit-symplectic-euler-integration) · [四階龍格-庫塔積分（RK4）](./physics.md#四階龍格-庫塔積分rk4-runge-kutta-4th-order-rk4-integration) · [物理求解器爆炸與深穿透抖動](./failure-modes.md#物理求解器爆炸與深穿透抖動-solver-explosion-deep-penetration-jitter) · [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [性質導向測試（PBT）](../testing/boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt) · [浮點數精確相等陷阱](../testing/failure-modes-and-anti-patterns.md#浮點數精確相等陷阱-floating-point-equality-trap)

---

## UDP 反射放大與偽造來源洪泛漏洞 (UDP Amplification & Spoofed-Source Flood)

自訂 UDP 遊戲伺服器若對微小的未驗證請求回覆較大的交握或狀態封包，攻擊者即可偽造受害者 IP 將伺服器當成 DDoS 反射放大器，或迅速耗盡伺服器連線槽位的安全失效模式。

**Prompt 範例:**

```text
請修補遊戲伺服器的 UDP 反射放大與連線槽耗盡漏洞：拒收小於 `1200` 位元組的未驗證連線請求（強制客戶端封包大於伺服器任何回應），並在驗證無狀態挑戰權杖通過前禁止配置任何客戶端記憶體。
```

**標籤:** `game-dev` `failure-modes` `networking` `security`

**相關術語:** [UDP 連線權杖與挑戰回應交握](./networking.md#udp-連線權杖與挑戰回應交握-udp-connect-token-challenge-response-handshake) · [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [快照 MTU 分片與頻寬洪泛](./failure-modes.md#快照-mtu-分片與頻寬洪泛-snapshot-mtu-fragmentation-bandwidth-flooding) · [代理標頭 IP 偽造（盲信 `X-Forwarded-For`）](../security/failure-modes-and-anti-patterns.md#代理標頭-ip-偽造盲信-x-forwarded-for-proxy-header-spoofing-x-forwarded-for-trust) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [縱深防禦（Defense in Depth）](../security/hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth)
