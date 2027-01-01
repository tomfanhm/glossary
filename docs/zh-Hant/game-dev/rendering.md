---
title: "渲染管線、著色器與幀率優化"
domain: game-dev
topic: rendering
lang: zh-Hant
tags:
  - game-dev
  - rendering
---

[← 返回詞彙表索引](../README.md) · [English](../../en/game-dev/rendering.md) | **繁體中文** | [日本語](../../ja/game-dev/rendering.md)

# 渲染管線、著色器與幀率優化

> **遊戲開發** — 消除繪製呼叫瓶頸、穩定幀時間預算的 GPU 渲染管線技術、剔除策略、記憶體佈局與效能剖析實務。

## 本頁術語

- [繪製呼叫批次處理與 GPU 實例化 (Draw Call Batching & GPU Instancing)](#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing)
- [視錐剔除與遮擋剔除 (Frustum & Occlusion Culling)](#視錐剔除與遮擋剔除-frustum-occlusion-culling)
- [多層次細節（LOD） (Level of Detail (LOD))](#多層次細節lod-level-of-detail-lod)
- [貼圖圖集與精靈打包 (Texture Atlas & Sprite Packing)](#貼圖圖集與精靈打包-texture-atlas-sprite-packing)
- [有號距離場（SDF） (Signed Distance Field (SDF))](#有號距離場sdf-signed-distance-field-sdf)
- [Forward+ 與延遲著色 (Forward+ & Deferred Shading)](#forward-與延遲著色-forward-deferred-shading)
- [後製管線與離屏渲染目標 (Post-Processing Stack & Render Targets)](#後製管線與離屏渲染目標-post-processing-stack-render-targets)
- [多級漸遠貼圖與非等向性過濾 (Mipmapping & Anisotropic Filtering)](#多級漸遠貼圖與非等向性過濾-mipmapping-anisotropic-filtering)
- [著色器變體裁剪與 PSO 預熱 (Shader Variant Stripping & PSO Prewarming)](#著色器變體裁剪與-pso-預熱-shader-variant-stripping-pso-prewarming)
- [深度預渲染（Z-Prepass / Early-Z） (Depth Prepass (Early-Z))](#深度預渲染z-prepass-early-z-depth-prepass-early-z)
- [GPU 計算粒子系統 (GPU Compute Particles)](#gpu-計算粒子系統-gpu-compute-particles)
- [時間性抗鋸齒（TAA） (Temporal Anti-Aliasing (TAA))](#時間性抗鋸齒taa-temporal-anti-aliasing-taa)
- [交換鏈緩衝與幀節奏控制 (Swapchain Buffering & Frame Pacing)](#交換鏈緩衝與幀節奏控制-swapchain-buffering-frame-pacing)
- [陣列結構佈局（SoA） (Structure of Arrays (SoA))](#陣列結構佈局soa-structure-of-arrays-soa)
- [幀時間預算與火焰圖剖析 (Frame Budget & Flamegraph Profiling)](#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling)
- [非同步資源串流 (Asynchronous Asset Streaming)](#非同步資源串流-asynchronous-asset-streaming)
- [髒旗標模式（Dirty Flag） (Dirty Flag Pattern)](#髒旗標模式dirty-flag-dirty-flag-pattern)

---

## 繪製呼叫批次處理與 GPU 實例化 (Draw Call Batching & GPU Instancing)

合併共用材質的靜態網格，或透過逐實例緩衝區以單次 GPU Instancing 繪製數千個重複物件（如草木、碎屑、子彈），大幅降低 CPU 驅動層開銷。

**Prompt 範例:**

```text
請將 3,000 個草木場景物件從逐一繪製改為 GPU 實例化（`drawElementsInstanced`）：將各實例的變換矩陣與色偏打包進單一頂點緩衝區，並僅在區塊載入時上傳更新。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [貼圖圖集與精靈打包](./rendering.md#貼圖圖集與精靈打包-texture-atlas-sprite-packing) · [視錐剔除與遮擋剔除](./rendering.md#視錐剔除與遮擋剔除-frustum-occlusion-culling) · [多層次細節（LOD）](./rendering.md#多層次細節lod-level-of-detail-lod)

---

## 視錐剔除與遮擋剔除 (Frustum & Occlusion Culling)

在提交著色前，先剔除包圍體位於相機六個視錐平面之外的物件，並透過階層深度緩衝（Hi-Z）或傳送門剔除完全被不透明牆體遮擋的物件。

![Frustum & Occlusion Culling](../../../assets/diagrams/frustum-and-occlusion-culling.svg)

**Prompt 範例:**

```text
請在建立渲染佇列前加入 CPU 視錐剔除（Frustum Culling）：以相機擷取出的 6 個裁剪平面測試每個網格的世界空間 AABB，並將保留的不透明繪製呼叫由近到遠排序。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [包圍體階層樹（BVH）](./physics.md#包圍體階層樹bvh-bounding-volume-hierarchy-bvh) · [繪製呼叫批次處理與 GPU 實例化](./rendering.md#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing) · [深度預渲染（Z-Prepass / Early-Z）](./rendering.md#深度預渲染z-prepass-early-z-depth-prepass-early-z)

---

## 多層次細節（LOD） (Level of Detail (LOD))

依據物件在螢幕上的占比或與相機距離，自動將高面數模型與複雜著色器切換為簡化網格或看板替身（Impostor），並加入遲滯區間避免來回閃爍。

![Level of Detail (LOD)](../../../assets/diagrams/level-of-detail.svg)

**Prompt 範例:**

```text
請為場景模型加入 3 階 LOD 系統（`LOD0` < 25m、`LOD1` < 75m、>= 75m 切換為看板替身），並設定 `3m` 遲滯緩衝或抖動淡入淡出，避免相機停在門檻邊緣時畫面突變閃爍。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [繪製呼叫批次處理與 GPU 實例化](./rendering.md#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing) · [視錐剔除與遮擋剔除](./rendering.md#視錐剔除與遮擋剔除-frustum-occlusion-culling)

---

## 貼圖圖集與精靈打包 (Texture Atlas & Sprite Packing)

將多張精靈圖、地塊或 UI 圖示合併進單張大貼圖並加上邊緣外擴填充，讓數百個元素能合併為單次繪製且在雙線性過濾下不產生接縫滲色。

![Texture Atlas & Sprite Packing](../../../assets/diagrams/texture-atlas.svg)

**Prompt 範例:**

```text
請將所有瓦片地圖與 HUD 精靈打包為單張 2048x2048 貼圖圖集（Texture Atlas），每個圖塊外擴 2px 邊緣填充，並依產生的 JSON 清單對應 UV 座標以消除雙線性過濾造成的接縫滲色。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [繪製呼叫批次處理與 GPU 實例化](./rendering.md#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing) · [多級漸遠貼圖與非等向性過濾](./rendering.md#多級漸遠貼圖與非等向性過濾-mipmapping-anisotropic-filtering)

---

## 有號距離場（SDF） (Signed Distance Field (SDF))

在貼圖或解析函式中儲存每個點到形狀邊界的有號距離，讓字體、向量 UI、描邊與外發光在任意縮放倍率下都保持銳利清晰。

**Prompt 範例:**

```text
請將點陣 HUD 字體改為 MSDF（多通道有號距離場）片元著色器，利用 `fwidth` 螢幕空間導數計算抗鋸齒邊緣，並在單一 Pass 中同時支援可調式描邊寬度與陰影。
```

**標籤:** `game-dev` `rendering` `shaders`

**相關術語:** [貼圖圖集與精靈打包](./rendering.md#貼圖圖集與精靈打包-texture-atlas-sprite-packing) · [後製管線與離屏渲染目標](./rendering.md#後製管線與離屏渲染目標-post-processing-stack-render-targets)

---

## Forward+ 與延遲著色 (Forward+ & Deferred Shading)

在延遲著色（以 G-Buffer 分離幾何與光照）與分塊／分簇 Forward+（先將光源剔除至螢幕格塊再著色）間做取捨，以支援數十盞動態光源同時兼顧透明材質與 MSAA。

```mermaid
flowchart LR
  Geom["Geometry Pass"] --> GBuffer["G-Buffer (Albedo, Normal, Depth)"]
  GBuffer --> Light["Lighting Pass (Screen-Space Lights)"]
  Light --> Final["Final Lit Image"]
```

**Prompt 範例:**

```text
請將基礎前向光照升級為分塊 Forward+ 管線：先執行深度預渲染，再以 Compute Shader 將點光源與聚光燈分配到 16x16 螢幕區塊，片元著色器僅遍歷所屬區塊的光源清單。
```

**標籤:** `game-dev` `rendering` `shaders`

**相關術語:** [深度預渲染（Z-Prepass / Early-Z）](./rendering.md#深度預渲染z-prepass-early-z-depth-prepass-early-z)

---

## 後製管線與離屏渲染目標 (Post-Processing Stack & Render Targets)

先將場景渲染至 HDR 離屏幀緩衝區，再透過雙緩衝（Ping-Pong）渲染目標串聯輝光（Bloom）、ACES 色調映射與暗角等全螢幕著色器，最後輸出至螢幕。

**Prompt 範例:**

```text
請使用 `RGBA16F` Ping-Pong 幀緩衝區實作 HDR 後製管線：擷取亮度高於 `1.0` 的像素執行 5 層 Dual-Kawase Bloom 降採樣／升採樣，並在最終合成 Pass 套用 ACES 電影級色調映射。
```

**標籤:** `game-dev` `rendering` `shaders`

**相關術語:** [時間性抗鋸齒（TAA）](./rendering.md#時間性抗鋸齒taa-temporal-anti-aliasing-taa)

---

## 多級漸遠貼圖與非等向性過濾 (Mipmapping & Anisotropic Filtering)

預先生成逐級縮小過濾的貼圖金字塔（Mipmap）並搭配斜角非等向性過濾，同時消除遠景貼圖閃爍鋸齒並大幅提升 GPU 貼圖快取命中率。

**Prompt 範例:**

```text
請為所有 3D 場景貼圖產生 Mipmap，啟用 `LINEAR_MIPMAP_LINEAR` 縮放過濾與最高 `8x` 非等向性過濾；同時關閉像素風 UI 精靈的 Mipmap 並保留最近鄰採樣以維持銳利邊緣。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [貼圖圖集與精靈打包](./rendering.md#貼圖圖集與精靈打包-texture-atlas-sprite-packing) · [時間性抗鋸齒（TAA）](./rendering.md#時間性抗鋸齒taa-temporal-anti-aliasing-taa)

---

## 著色器變體裁剪與 PSO 預熱 (Shader Variant Stripping & PSO Prewarming)

在建置期裁剪未使用的著色器巨集排列組合，並於載入畫面預先編譯管線狀態物件（PSO），徹底消除遊玩過程中首度遇見特效時的編譯卡頓。

**Prompt 範例:**

```text
請在載入畫面加入著色器預熱步驟，離屏預編譯所有使用中的材質與渲染 Pass 管線狀態物件（PSO），並在建置清單中裁剪未使用的霧效與陰影級聯變體。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [幀時間預算與火焰圖剖析](./rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling) · [非同步資源串流](./rendering.md#非同步資源串流-asynchronous-asset-streaming)

---

## 深度預渲染（Z-Prepass / Early-Z） (Depth Prepass (Early-Z))

先關閉色彩寫入僅將不透明幾何繪製到深度緩衝區，讓主著色階段能藉由硬體 Early-Z 提前捨棄被遮擋像素，避免昂貴的 PBR 光照計算白白浪費。

```mermaid
flowchart LR
  Pass1["1. Depth-Only Pass (Cheap)"] --> ZBuf[("Depth Buffer Filled")]
  ZBuf --> Pass2["2. Shading Pass (Early-Z Discards Hidden Pixels)"]
```

**Prompt 範例:**

```text
請在 PBR 光照 Pass 之前加入純深度 Z-Prepass（`colorMask = false`、`depthWrite = true`、`depthFunc = LESS`），接著在主渲染 Pass 切換為 `depthWrite = false` 與 `depthFunc = EQUAL`。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [視錐剔除與遮擋剔除](./rendering.md#視錐剔除與遮擋剔除-frustum-occlusion-culling) · [Forward+ 與延遲著色](./rendering.md#forward-與延遲著色-forward-deferred-shading)

---

## GPU 計算粒子系統 (GPU Compute Particles)

將粒子狀態存放於 GPU 儲存緩衝區，完全在 Compute Shader 內更新物理、擾流與發射，並以間接繪製（Indirect Draw）輸出數十萬粒子而無須 CPU 回讀。

**Prompt 範例:**

```text
請將 10 萬顆粒子的天氣與爆炸系統移至 GPU Compute 管線：在 SSBO 中維護閒置與存活索引緩衝區，於 Compute Shader 更新粒子狀態並以 `drawIndirect` 直接繪製。
```

**標籤:** `game-dev` `rendering` `shaders` `performance`

**相關術語:** [繪製呼叫批次處理與 GPU 實例化](./rendering.md#繪製呼叫批次處理與-gpu-實例化-draw-call-batching-gpu-instancing) · [物件池](./mechanics.md#物件池-object-pooling) · [GPU 合成層動畫](../frontend/performance.md#gpu-合成層動畫-gpu-composited-animations)

---

## 時間性抗鋸齒（TAA） (Temporal Anti-Aliasing (TAA))

每幀對相機投影矩陣施加子像素 Halton 抖動，並透過螢幕速度緩衝重投影歷史畫面且以鄰域色彩裁切防鬼影，以極低效能成本消除鋸齒與高光閃爍。

**Prompt 範例:**

```text
請實作時間性抗鋸齒（TAA）解析 Pass：以 8 點 Halton 序列抖動投影矩陣，利用逐像素速度緩衝重投影上一幀，並將歷史色彩裁切至當前 3x3 YCoCg 鄰域範圍以消除移動鬼影。
```

**標籤:** `game-dev` `rendering` `shaders`

**相關術語:** [後製管線與離屏渲染目標](./rendering.md#後製管線與離屏渲染目標-post-processing-stack-render-targets) · [多級漸遠貼圖與非等向性過濾](./rendering.md#多級漸遠貼圖與非等向性過濾-mipmapping-anisotropic-filtering)

---

## 交換鏈緩衝與幀節奏控制 (Swapchain Buffering & Frame Pacing)

協調前後幀緩衝區（如 FIFO 垂直同步、Mailbox 三重緩衝與最大並行幀數上限），在消除畫面撕裂的同時防止 GPU 佇列積壓導致操作輸入延遲飆升。

```mermaid
flowchart LR
  GPU["GPU Renders Back Buffer"] --> Swap["VSync Swap"]
  Swap --> Display["Front Buffer Shown on Monitor"]
```

**Prompt 範例:**

```text
請優先將交換鏈設定為 Mailbox 三重緩衝（不支援時降級為 FIFO VSync），並以同步柵欄（Fence）將最大並行幀數（max frames-in-flight）限制為 `2`，避免 GPU 滿載時輸入延遲暴增。
```

**標籤:** `game-dev` `rendering` `performance`

**相關術語:** [幀時間預算與火焰圖剖析](./rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling) · [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [requestAnimationFrame 排程](../frontend/performance.md#requestanimationframe-排程-requestanimationframe-scheduling)

---

## 陣列結構佈局（SoA） (Structure of Arrays (SoA))

將高頻存取的實體欄位拆分存放於各自連續的型別陣列（如 `posX[]`、`posY[]`、`velX[]`），取代傳統物件陣列（AoS），大幅提升 CPU L1 快取命中率並利於 SIMD 向量化。

```mermaid
flowchart TD
  AoS["Array of Structs: [Pos,Vel,HP], [Pos,Vel,HP] (Cache Misses)"]
  SoA["Struct of Arrays: [Pos,Pos,Pos] | [Vel,Vel,Vel] (Cache-Line Friendly)"]
```

**Prompt 範例:**

```text
請將粒子與投射物資料從物件陣列（AoS）重構為陣列結構（SoA），使用預先配置的 `Float32Array` 分別儲存 `x`、`y`、`vx`、`vy` 與 `ttl`，讓更新迴圈能連續線性掃描快取。
```

**標籤:** `game-dev` `performance` `memory`

**相關術語:** [實體組件系統（ECS）](./mechanics.md#實體組件系統ecs-entity-component-system-ecs) · [物件池](./mechanics.md#物件池-object-pooling) · [幀時間預算與火焰圖剖析](./rendering.md#幀時間預算與火焰圖剖析-frame-budget-flamegraph-profiling)

---

## 幀時間預算與火焰圖剖析 (Frame Budget & Flamegraph Profiling)

在 16.6ms（60 FPS）或 8.3ms（120 FPS）總預算內為物理、AI、剔除與渲染劃分嚴格毫秒額度，並透過區段剖析標記監控 P99 幀時間以消滅微卡頓。

**Prompt 範例:**

```text
請加入輕量級 CPU／GPU 區段效能標記（`Physics`、`AI`、`Culling`、`Render`、`GC`），並在除錯疊加層中顯示相對於 16.6ms 預算線的平均幀時、P99 幀時與繪製呼叫次數。
```

**標籤:** `game-dev` `performance` `tooling`

**相關術語:** [陣列結構佈局（SoA）](./rendering.md#陣列結構佈局soa-structure-of-arrays-soa) · [交換鏈緩衝與幀節奏控制](./rendering.md#交換鏈緩衝與幀節奏控制-swapchain-buffering-frame-pacing) · [著色器變體裁剪與 PSO 預熱](./rendering.md#著色器變體裁剪與-pso-預熱-shader-variant-stripping-pso-prewarming) · [互動至下次繪製（INP）優化](../frontend/performance.md#互動至下次繪製inp優化-interaction-to-next-paint-inp-optimization) · [GPU 合成層動畫](../frontend/performance.md#gpu-合成層動畫-gpu-composited-animations) · [長動畫影格（LoAF）API](../frontend/performance.md#長動畫影格loafapi-long-animation-frames-loaf-api)

---

## 非同步資源串流 (Asynchronous Asset Streaming)

依玩家位置在背景執行緒非同步載入與卸載世界區塊、高解析貼圖與音效庫，並搭配參考計數與記憶體上限，讓大世界無縫探索且不觸發載入卡頓。

**Prompt 範例:**

```text
請實作基於距離的區塊資源串流器（Asset Streamer）：在背景執行緒非同步預取鄰近世界區塊、每幀限額（最多 2ms/幀）分批上傳已解碼貼圖，並以 LRU 策略卸載無參考區塊。
```

**標籤:** `game-dev` `performance` `memory`

**相關術語:** [多層次細節（LOD）](./rendering.md#多層次細節lod-level-of-detail-lod) · [著色器變體裁剪與 PSO 預熱](./rendering.md#著色器變體裁剪與-pso-預熱-shader-variant-stripping-pso-prewarming) · [程式碼分割](../frontend/performance.md#程式碼分割-code-splitting) · [推測性預取](../frontend/performance.md#推測性預取-speculative-prefetching)

---

## 髒旗標模式（Dirty Flag） (Dirty Flag Pattern)

當父節點或屬性變動時僅標記衍生資料（如場景圖世界變換矩陣或 UI 排版）為已過期，並延遲到實際讀取時才重新計算，避免靜止物件每幀白白重算。

```mermaid
flowchart LR
  Mut["Move Parent Transform"] --> Flag["Mark Children Dirty"]
  Flag --> Read["Need World Matrix?"]
  Read --> Check{"Is Dirty?"}
  Check -->|Yes| Recalc["Recompute Once & Clear Flag"]
  Check -->|No| Cached["Return Cached Matrix"]
```

**Prompt 範例:**

```text
請為場景圖的 `Transform` 節點加入 `dirty` 髒旗標：僅在局部位置、旋轉或縮放變動時標記自身與子孫節點為髒，並於渲染前延遲重算世界變換矩陣。
```

**標籤:** `game-dev` `architecture` `performance`

**相關術語:** [陣列結構佈局（SoA）](./rendering.md#陣列結構佈局soa-structure-of-arrays-soa) · [記憶化](../frontend/performance.md#記憶化-memoization) · [衍生狀態](../frontend/state-and-data-fetching.md#衍生狀態-derived-state)
