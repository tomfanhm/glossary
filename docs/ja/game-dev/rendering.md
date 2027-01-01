---
title: "レンダリング・シェーダー・フレーム最適化"
domain: game-dev
topic: rendering
lang: ja
tags:
  - game-dev
  - rendering
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/game-dev/rendering.md) | [繁體中文](../../zh-Hant/game-dev/rendering.md) | **日本語**

# レンダリング・シェーダー・フレーム最適化

> **ゲーム開発** — ドローコール負荷を削減し安定したフレーム予算を達成するためのGPUパイプライン技術、カリング戦略、メモリ配置、プロファイリング手法。

## このページの用語

- [ドローコールバッチングとGPUインスタンシング (Draw Call Batching & GPU Instancing)](#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing)
- [フラスタムカリングとオクルージョンカリング (Frustum & Occlusion Culling)](#フラスタムカリングとオクルージョンカリング-frustum-occlusion-culling)
- [レベルオブディテール（LOD） (Level of Detail (LOD))](#レベルオブディテールlod-level-of-detail-lod)
- [テクスチャアトラスとスプライトパッキング (Texture Atlas & Sprite Packing)](#テクスチャアトラスとスプライトパッキング-texture-atlas-sprite-packing)
- [符号付き距離場（SDF） (Signed Distance Field (SDF))](#符号付き距離場sdf-signed-distance-field-sdf)
- [Forward+とディファードシェーディング (Forward+ & Deferred Shading)](#forwardとディファードシェーディング-forward-deferred-shading)
- [ポストプロセススタックとレンダーターゲット (Post-Processing Stack & Render Targets)](#ポストプロセススタックとレンダーターゲット-post-processing-stack-render-targets)
- [ミップマップと異方性フィルタリング (Mipmapping & Anisotropic Filtering)](#ミップマップと異方性フィルタリング-mipmapping-anisotropic-filtering)
- [シェーダーバリアント削減とPSOプリウォーム (Shader Variant Stripping & PSO Prewarming)](#シェーダーバリアント削減とpsoプリウォーム-shader-variant-stripping-pso-prewarming)
- [デプスプリパス（Early-Z） (Depth Prepass (Early-Z))](#デプスプリパスearly-z-depth-prepass-early-z)
- [GPUコンピュートパーティクル (GPU Compute Particles)](#gpuコンピュートパーティクル-gpu-compute-particles)
- [テンポラルアンチエイリアシング（TAA） (Temporal Anti-Aliasing (TAA))](#テンポラルアンチエイリアシングtaa-temporal-anti-aliasing-taa)
- [スワップチェーンバッファリングとフレームペーシング (Swapchain Buffering & Frame Pacing)](#スワップチェーンバッファリングとフレームペーシング-swapchain-buffering-frame-pacing)
- [配列の構造体（SoA） (Structure of Arrays (SoA))](#配列の構造体soa-structure-of-arrays-soa)
- [フレーム予算とフレームグラフプロファイリング (Frame Budget & Flamegraph Profiling)](#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling)
- [非同期アセットストリーミング (Asynchronous Asset Streaming)](#非同期アセットストリーミング-asynchronous-asset-streaming)
- [ダーティフラグパターン (Dirty Flag Pattern)](#ダーティフラグパターン-dirty-flag-pattern)

---

## ドローコールバッチングとGPUインスタンシング (Draw Call Batching & GPU Instancing)

同一マテリアルの静的メッシュを結合したり、草木や弾丸などの大量の同一メッシュをインスタンス用バッファ経由の単一ドローコールで描画し、CPUドライバ負荷を激減させる手法。

**プロンプト例:**

```text
3,000個の草木プロップの個別描画をGPUインスタンシング（`drawElementsInstanced`）へ移行してください。各インスタンスの変換行列と色味を単一の頂点バッファへまとめ、チャンク読み込み時のみ更新してください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [テクスチャアトラスとスプライトパッキング](./rendering.md#テクスチャアトラスとスプライトパッキング-texture-atlas-sprite-packing) · [フラスタムカリングとオクルージョンカリング](./rendering.md#フラスタムカリングとオクルージョンカリング-frustum-occlusion-culling) · [レベルオブディテール（LOD）](./rendering.md#レベルオブディテールlod-level-of-detail-lod)

---

## フラスタムカリングとオクルージョンカリング (Frustum & Occlusion Culling)

カメラの6つの視錐台平面の外にあるオブジェクトや、不透明な壁の背後に完全に隠れたオブジェクト（Hi-Zやポータル利用）をシェーディング前に描画対象から除外する最適化。

![Frustum & Occlusion Culling](../../../assets/diagrams/frustum-and-occlusion-culling.svg)

**プロンプト例:**

```text
レンダーキュー構築前に、カメラの6つのクリップ平面と各メッシュのワールドAABBを用いたCPUフラスタムカリングを追加し、残った不透明ドローコールを手前から奥へソートしてください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [バウンディングボリューム階層（BVH）](./physics.md#バウンディングボリューム階層bvh-bounding-volume-hierarchy-bvh) · [ドローコールバッチングとGPUインスタンシング](./rendering.md#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing) · [デプスプリパス（Early-Z）](./rendering.md#デプスプリパスearly-z-depth-prepass-early-z)

---

## レベルオブディテール（LOD） (Level of Detail (LOD))

画面占有率やカメラ距離に応じて高ポリゴンモデルを低ポリゴン版やビルボード・インポスターへ自動切替し、ヒステリシスやディザフェードで切り替わり時のポッピングを抑える手法。

![Level of Detail (LOD)](../../../assets/diagrams/level-of-detail.svg)

**プロンプト例:**

```text
3段階のLODシステム（`LOD0` < 25m、`LOD1` < 75m、75m以上はビルボード・インポスター）を実装してください。境界付近でのチラつきを防ぐため `3m` のヒステリシス帯またはディザクロスフェードを入れてください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [ドローコールバッチングとGPUインスタンシング](./rendering.md#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing) · [フラスタムカリングとオクルージョンカリング](./rendering.md#フラスタムカリングとオクルージョンカリング-frustum-occlusion-culling)

---

## テクスチャアトラスとスプライトパッキング (Texture Atlas & Sprite Packing)

複数のスプライトやUIアイコンをエッジパディング付きで1枚のテクスチャへ統合し、テクスチャ切替を減らしてバッチ描画を可能にしつつ境界のにじみを防ぐ技法。

![Texture Atlas & Sprite Packing](../../../assets/diagrams/texture-atlas.svg)

**プロンプト例:**

```text
タイルマップとHUDの全スプライトを2pxのエッジ押し出しパディング付きで1枚の2048x2048テクスチャアトラスへ統合し、生成したJSONマニフェストからUV座標を参照してバイリニア補間時の継ぎ目にじみを防いでください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [ドローコールバッチングとGPUインスタンシング](./rendering.md#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing) · [ミップマップと異方性フィルタリング](./rendering.md#ミップマップと異方性フィルタリング-mipmapping-anisotropic-filtering)

---

## 符号付き距離場（SDF） (Signed Distance Field (SDF))

形状境界までの符号付き距離をテクスチャや数式で保持し、任意の拡大率でも輪郭が滲まないフォント描画・UIベクター・アウトライン・発光エフェクトを実現する技術。

**プロンプト例:**

```text
ビットマップHUDフォントをMSDF（マルチチャネル符号付き距離場）フラグメントシェーダーへ置き換えてください。`fwidth` によるスクリーン空間微分でアンチエイリアスを行い、1パスでアウトライン幅とドロップシャドウを制御できるようにしてください。
```

**タグ:** `game-dev` `rendering` `shaders`

**関連用語:** [テクスチャアトラスとスプライトパッキング](./rendering.md#テクスチャアトラスとスプライトパッキング-texture-atlas-sprite-packing) · [ポストプロセススタックとレンダーターゲット](./rendering.md#ポストプロセススタックとレンダーターゲット-post-processing-stack-render-targets)

---

## Forward+とディファードシェーディング (Forward+ & Deferred Shading)

Gバッファでジオメトリとライティングを分離するディファード方式か、画面タイル単位で光源をカリングするForward+方式を選択し、多数の動的ライトを破綻なく描画する設計。

```mermaid
flowchart LR
  Geom["Geometry Pass"] --> GBuffer["G-Buffer (Albedo, Normal, Depth)"]
  GBuffer --> Light["Lighting Pass (Screen-Space Lights)"]
  Light --> Final["Final Lit Image"]
```

**プロンプト例:**

```text
単純なフォワードライティングをタイル型Forward+へアップグレードしてください。デプスプリパス後にコンピュートシェーダーで点光源・スポットライトを16x16タイルへ振り分け、フラグメントシェーダーでは該当タイルのライト一覧のみを評価してください。
```

**タグ:** `game-dev` `rendering` `shaders`

**関連用語:** [デプスプリパス（Early-Z）](./rendering.md#デプスプリパスearly-z-depth-prepass-early-z)

---

## ポストプロセススタックとレンダーターゲット (Post-Processing Stack & Render Targets)

シーンをHDRオフスクリーンフレームバッファへ描画し、ピンポン方式のレンダーターゲットでブルーム・ACESトーンマッピング・ビネットなどの全画面パスを連結する描画構成。

**プロンプト例:**

```text
`RGBA16F` のピンポンフレームバッファでHDRポストプロセスを実装してください。輝度 `1.0` 超のピクセルを抽出して5段階のDual-Kawaseブルームを掛け、最終合成パスでACESフィルミックトーンマッピングを適用してください。
```

**タグ:** `game-dev` `rendering` `shaders`

**関連用語:** [テンポラルアンチエイリアシング（TAA）](./rendering.md#テンポラルアンチエイリアシングtaa-temporal-anti-aliasing-taa)

---

## ミップマップと異方性フィルタリング (Mipmapping & Anisotropic Filtering)

事前フィルタ済みの縮小テクスチャ階層（ミップマップ）と斜め視点向けの異方性フィルタリングを組み合わせ、遠景のちらつきを防ぎつつGPUテクスチャキャッシュ効率を高める手法。

**プロンプト例:**

```text
全ワールドテクスチャにミップマップを生成し、`LINEAR_MIPMAP_LINEAR` と最大 `8x` の異方性フィルタリングを有効化してください。ドット絵UIスプライトではミップマップを無効にしてニアレスト補間を維持してください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [テクスチャアトラスとスプライトパッキング](./rendering.md#テクスチャアトラスとスプライトパッキング-texture-atlas-sprite-packing) · [テンポラルアンチエイリアシング（TAA）](./rendering.md#テンポラルアンチエイリアシングtaa-temporal-anti-aliasing-taa)

---

## シェーダーバリアント削減とPSOプリウォーム (Shader Variant Stripping & PSO Prewarming)

ビルド時に未使用のシェーダーキーワード組み合わせを削除し、ロード画面でパイプラインステートオブジェクト（PSO）を事前コンパイルしてプレイ中のシェーダーコンパイル引っかかりを防ぐ手法。

**プロンプト例:**

```text
ロード画面にシェーダープリウォーム工程を追加し、使用中の全マテリアル・レンダーパスのPSOをオフスクリーンで事前コンパイルしてください。また未使用のフォグやシャドウカスケードのバリアントをビルドから除外してください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [フレーム予算とフレームグラフプロファイリング](./rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling) · [非同期アセットストリーミング](./rendering.md#非同期アセットストリーミング-asynchronous-asset-streaming)

---

## デプスプリパス（Early-Z） (Depth Prepass (Early-Z))

カラー書き込みを無効にして不透明ジオメトリを先に深度バッファへ描画し、メインパスではGPUのEarly-Zで遮蔽ピクセルを破棄して高負荷なPBRフラグメントシェーダー実行を省く手法。

```mermaid
flowchart LR
  Pass1["1. Depth-Only Pass (Cheap)"] --> ZBuf[("Depth Buffer Filled")]
  ZBuf --> Pass2["2. Shading Pass (Early-Z Discards Hidden Pixels)"]
```

**プロンプト例:**

```text
PBRライティングパスの前に不透明メッシュ専用のZプリパス（`colorMask = false`・`depthWrite = true`・`depthFunc = LESS`）を追加し、メインパスは `depthWrite = false`・`depthFunc = EQUAL` で描画してください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [フラスタムカリングとオクルージョンカリング](./rendering.md#フラスタムカリングとオクルージョンカリング-frustum-occlusion-culling) · [Forward+とディファードシェーディング](./rendering.md#forwardとディファードシェーディング-forward-deferred-shading)

---

## GPUコンピュートパーティクル (GPU Compute Particles)

パーティクル状態をGPUストレージバッファに保持し、放出・物理更新・乱流計算をコンピュートシェーダー内で完結させ、CPU読み戻しなしに間接描画で数十万粒子を描く手法。

**プロンプト例:**

```text
10万粒子の天候・爆発エフェクトをGPUコンピュートパイプラインへ移行してください。SSBO上に未使用・生存インデックスバッファを持ち、コンピュートシェーダーで更新して `drawIndirect` で描画してください。
```

**タグ:** `game-dev` `rendering` `shaders` `performance`

**関連用語:** [ドローコールバッチングとGPUインスタンシング](./rendering.md#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing) · [オブジェクトプール](./mechanics.md#オブジェクトプール-object-pooling) · [GPUコンポジットアニメーション](../frontend/performance.md#gpuコンポジットアニメーション-gpu-composited-animations)

---

## テンポラルアンチエイリアシング（TAA） (Temporal Anti-Aliasing (TAA))

毎フレーム投影行列をサブピクセル単位でジッターさせ、モーションベクトルで前フレームを再投影しつつ近傍クランプで残像を抑えて低負荷にジャギーとちらつきを消す手法。

**プロンプト例:**

```text
テンポラルアンチエイリアシング（TAA）リゾルブパスを実装してください。8サンプルのHalton列で投影行列をジッターし、速度バッファで前フレームを再投影したうえで3x3 YCoCg近傍クランプによりゴーストを防止してください。
```

**タグ:** `game-dev` `rendering` `shaders`

**関連用語:** [ポストプロセススタックとレンダーターゲット](./rendering.md#ポストプロセススタックとレンダーターゲット-post-processing-stack-render-targets) · [ミップマップと異方性フィルタリング](./rendering.md#ミップマップと異方性フィルタリング-mipmapping-anisotropic-filtering)

---

## スワップチェーンバッファリングとフレームペーシング (Swapchain Buffering & Frame Pacing)

FIFO VSyncやメールボックス型トリプルバッファリング、同時進行フレーム数制限を適切に制御し、ティアリングを防ぎつつ入力から表示までの遅延を最小限に抑える手法。

```mermaid
flowchart LR
  GPU["GPU Renders Back Buffer"] --> Swap["VSync Swap"]
  Swap --> Display["Front Buffer Shown on Monitor"]
```

**プロンプト例:**

```text
利用可能ならメールボックス型トリプルバッファリング（非対応時はFIFO VSync）でスワップチェーンを構成し、フェンスで max frames-in-flight を `2` に制限してGPU律速時の入力遅延増大を防いでください。
```

**タグ:** `game-dev` `rendering` `performance`

**関連用語:** [フレーム予算とフレームグラフプロファイリング](./rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling) · [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [requestAnimationFrameスケジューリング](../frontend/performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling)

---

## 配列の構造体（SoA） (Structure of Arrays (SoA))

ホットなエンティティ属性をオブジェクト配列（AoS）ではなく個別の連続配列（`posX[]`・`velX[]` 等）として配置し、CPU L1キャッシュ効率とSIMDベクトル化を最大化するデータ指向レイアウト。

```mermaid
flowchart TD
  AoS["Array of Structs: [Pos,Vel,HP], [Pos,Vel,HP] (Cache Misses)"]
  SoA["Struct of Arrays: [Pos,Pos,Pos] | [Vel,Vel,Vel] (Cache-Line Friendly)"]
```

**プロンプト例:**

```text
パーティクルと弾丸の保持構造をオブジェクト配列（AoS）から配列の構造体（SoA）へリファクタリングしてください。事前確保した `Float32Array` で `x`・`y`・`vx`・`vy`・`ttl` を保持し、更新ループがキャッシュを線形走査するようにしてください。
```

**タグ:** `game-dev` `performance` `memory`

**関連用語:** [エンティティ・コンポーネント・システム（ECS）](./mechanics.md#エンティティコンポーネントシステムecs-entity-component-system-ecs) · [オブジェクトプール](./mechanics.md#オブジェクトプール-object-pooling) · [フレーム予算とフレームグラフプロファイリング](./rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling)

---

## フレーム予算とフレームグラフプロファイリング (Frame Budget & Flamegraph Profiling)

16.6ms（60 FPS）や8.3ms（120 FPS）の枠内で物理・AI・カリング・描画に厳密なミリ秒予算を割り当て、スコープ付きマーカーでP99フレーム時間を監視してマイクロスタッターを根絶する実務。

**プロンプト例:**

```text
`Physics`・`AI`・`Culling`・`Render`・`GC` の軽量なスコープ付きCPU/GPUプロファイラマーカーを追加し、16.6ms予算線に対する移動平均・P99フレーム時間・ドローコール数をデバッグオーバーレイに表示してください。
```

**タグ:** `game-dev` `performance` `tooling`

**関連用語:** [配列の構造体（SoA）](./rendering.md#配列の構造体soa-structure-of-arrays-soa) · [スワップチェーンバッファリングとフレームペーシング](./rendering.md#スワップチェーンバッファリングとフレームペーシング-swapchain-buffering-frame-pacing) · [シェーダーバリアント削減とPSOプリウォーム](./rendering.md#シェーダーバリアント削減とpsoプリウォーム-shader-variant-stripping-pso-prewarming) · [INP（Interaction to Next Paint）最適化](../frontend/performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [GPUコンポジットアニメーション](../frontend/performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [Long Animation Frames（LoAF）API](../frontend/performance.md#long-animation-framesloafapi-long-animation-frames-loaf-api)

---

## 非同期アセットストリーミング (Asynchronous Asset Streaming)

ワールドチャンク・高解像度テクスチャ・音声バンクをバックグラウンドスレッドで非同期に読み込み／解放し、参照カウントとメモリ上限で管理してシームレスな探索を実現する仕組み。

**プロンプト例:**

```text
距離ベースのチャンクアセットストリーマーを実装してください。隣接セルをワーカースレッドで非同期先読みし、デコード済みテクスチャを1フレーム最大2msで分割アップロードしつつ、未参照チャンクをLRUで解放してください。
```

**タグ:** `game-dev` `performance` `memory`

**関連用語:** [レベルオブディテール（LOD）](./rendering.md#レベルオブディテールlod-level-of-detail-lod) · [シェーダーバリアント削減とPSOプリウォーム](./rendering.md#シェーダーバリアント削減とpsoプリウォーム-shader-variant-stripping-pso-prewarming) · [コード分割](../frontend/performance.md#コード分割-code-splitting) · [投機的プリフェッチ](../frontend/performance.md#投機的プリフェッチ-speculative-prefetching)

---

## ダーティフラグパターン (Dirty Flag Pattern)

入力が変化した際だけ派生値（シーングラフのワールド変換行列やUIレイアウト等）にダーティフラグを立て、実際に参照されるまで再計算を遅延して毎フレームの無駄な計算を省くパターン。

```mermaid
flowchart LR
  Mut["Move Parent Transform"] --> Flag["Mark Children Dirty"]
  Flag --> Read["Need World Matrix?"]
  Read --> Check{"Is Dirty?"}
  Check -->|Yes| Recalc["Recompute Once & Clear Flag"]
  Check -->|No| Cached["Return Cached Matrix"]
```

**プロンプト例:**

```text
シーングラフの `Transform` ノードに `dirty` フラグを追加してください。ローカルの位置・回転・スケールが変化したときだけ自身と子孫をダーティにし、描画パス時に遅延でワールド行列を再計算してください。
```

**タグ:** `game-dev` `architecture` `performance`

**関連用語:** [配列の構造体（SoA）](./rendering.md#配列の構造体soa-structure-of-arrays-soa) · [メモ化](../frontend/performance.md#メモ化-memoization) · [派生状態（Derived State）](../frontend/state-and-data-fetching.md#派生状態derived-state-derived-state)
