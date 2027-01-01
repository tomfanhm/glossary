---
title: "ゲーム開発の障害モード・エッジケース・アンチパターン"
domain: game-dev
topic: failure-modes
lang: ja
tags:
  - game-dev
  - failure-modes
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/game-dev/failure-modes.md) | [繁體中文](../../zh-Hant/game-dev/failure-modes.md) | **日本語**

# ゲーム開発の障害モード・エッジケース・アンチパターン

> **ゲーム開発** — フレームペース・操作感・マルチプレイの公平性を損なう物理バグ、GPUアーティファクト、同期ズレ、設計アンチパターンと、それらを解消する実践的対策。

## このページの用語

- [デススパイラル（シミュレーション遅延連鎖） (Spiral of Death (Simulation Catch-Up Collapse))](#デススパイラルシミュレーション遅延連鎖-spiral-of-death-simulation-catch-up-collapse)
- [ゴーストコリジョン（内部エッジ引っかかり） (Ghost Collisions (Internal Edge Catching))](#ゴーストコリジョン内部エッジ引っかかり-ghost-collisions-internal-edge-catching)
- [浮動小数点精度劣化（原点ジッター） (Floating-Point Precision Drift (Origin Jitter))](#浮動小数点精度劣化原点ジッター-floating-point-precision-drift-origin-jitter)
- [ジンバルロック（オイラー角軸縮退） (Gimbal Lock (Euler Axis Collapse))](#ジンバルロックオイラー角軸縮退-gimbal-lock-euler-axis-collapse)
- [物理ソルバー発散と深貫通ジッター (Solver Explosion & Deep-Penetration Jitter)](#物理ソルバー発散と深貫通ジッター-solver-explosion-deep-penetration-jitter)
- [Zファイティングと深度バッファ精度劣化 (Z-Fighting & Depth Buffer Precision Collapse)](#zファイティングと深度バッファ精度劣化-z-fighting-depth-buffer-precision-collapse)
- [シャドウアクネとピーターパン現象 (Shadow Acne & Peter Panning)](#シャドウアクネとピーターパン現象-shadow-acne-peter-panning)
- [半透明オーバードローとアルファソート破綻 (Transparency Overdraw & Alpha-Sorting Artifacts)](#半透明オーバードローとアルファソート破綻-transparency-overdraw-alpha-sorting-artifacts)
- [アトラス滲み（テクスチャブリーディング）とサブピクセルシマー (Texture Atlas Bleeding & Sub-Pixel Shimmer)](#アトラス滲みテクスチャブリーディングとサブピクセルシマー-texture-atlas-bleeding-sub-pixel-shimmer)
- [TAAゴースティングとディスオクルージョン滲み (TAA Ghosting & Disocclusion Smearing)](#taaゴースティングとディスオクルージョン滲み-taa-ghosting-disocclusion-smearing)
- [ラバーバンディング（巻き戻しワープ） (Rubber-Banding & Reconciliation Snap)](#ラバーバンディング巻き戻しワープ-rubber-banding-reconciliation-snap)
- [ピーカーズアドバンテージと遮蔽後被弾ズレ (Peeker's Advantage & Shot-Behind-Cover Desync)](#ピーカーズアドバンテージと遮蔽後被弾ズレ-peekers-advantage-shot-behind-cover-desync)
- [シミュレーション同期ズレ（非決定性ドリフト） (Simulation Desync (Non-Determinism Drift))](#シミュレーション同期ズレ非決定性ドリフト-simulation-desync-non-determinism-drift)
- [スナップショットMTU分割と帯域フラッディング (Snapshot MTU Fragmentation & Bandwidth Flooding)](#スナップショットmtu分割と帯域フラッディング-snapshot-mtu-fragmentation-bandwidth-flooding)
- [毎フレームGCアロケーションによるスパイク (Per-Frame Garbage Collection (GC) Stutter)](#毎フレームgcアロケーションによるスパイク-per-frame-garbage-collection-gc-stutter)
- [暗黙の更新順序結合（スクリプト実行レース） (Implicit Update-Order Coupling (Script Execution Race))](#暗黙の更新順序結合スクリプト実行レース-implicit-update-order-coupling-script-execution-race)
- [フレームレート依存ロジック（デルタタイム未分離アンチパターン） (Frame-Rate-Dependent Gameplay (Uncoupled Delta-Time Anti-Pattern))](#フレームレート依存ロジックデルタタイム未分離アンチパターン-frame-rate-dependent-gameplay-uncoupled-delta-time-anti-pattern)
- [進行不能ソフトロックと地形外抜け（OoB） (Progression Softlock & Geometry Out-of-Bounds Clip)](#進行不能ソフトロックと地形外抜けoob-progression-softlock-geometry-out-of-bounds-clip)
- [陽的オイラー法のエネルギー発散（積分不安定化） (Explicit Euler Energy Blowup (Integrator Instability))](#陽的オイラー法のエネルギー発散積分不安定化-explicit-euler-energy-blowup-integrator-instability)
- [UDP増幅攻撃と送信元偽装フラッド脆弱性 (UDP Amplification & Spoofed-Source Flood)](#udp増幅攻撃と送信元偽装フラッド脆弱性-udp-amplification-spoofed-source-flood)

---

## デススパイラル（シミュレーション遅延連鎖） (Spiral of Death (Simulation Catch-Up Collapse))

固定タイムステップのゲームループで1回の物理更新が固定ステップ幅を超過し、アキュムレータが無限に増大してサブステップ数が雪だるま式に増え続け、最終的にフリーズする正のフィードバック現象。

**プロンプト例:**

```text
固定タイムステップループにデススパイラル対策を追加してください。`frameDelta` を最大 `0.25s` にクランプし、1描画フレームあたりの物理更新を `MAX_SUBSTEPS = 4` 回までに制限して、超過分は破棄しつつ警告ログを出力してください。
```

**タグ:** `game-dev` `failure-modes` `physics` `simulation`

**関連用語:** [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [フレーム予算とフレームグラフプロファイリング](./rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling) · [フレームレート依存ロジック（デルタタイム未分離アンチパターン）](./failure-modes.md#フレームレート依存ロジックデルタタイム未分離アンチパターン-frame-rate-dependent-gameplay-uncoupled-delta-time-anti-pattern) · [イベントループ枯渇と非同期スレッドのブロッキング](../backend/concurrency-resilience.md#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding)

---

## ゴーストコリジョン（内部エッジ引っかかり） (Ghost Collisions (Internal Edge Catching))

同一平面上に並んだタイルやメッシュ三角形の上を滑らかに移動しているにもかかわらず、共有された内部エッジに対して誤った壁法線が検出され、キャラクターが突然引っかかったり跳ねたりする物理エッジケース。

**プロンプト例:**

```text
2Dタイルマップのゴーストコリジョンを解消してください。チャンク読み込み時に連続する床タイルを複合コライダーへ結合するか、速度解決前に隣接エッジ情報を参照して内部シームの不正な接触法線を除外してください。
```

**タグ:** `game-dev` `failure-modes` `physics` `collision`

**関連用語:** [キネマティック・キャラクターコントローラー](./physics.md#キネマティックキャラクターコントローラー-kinematic-character-controller) · [スイープAABB衝突判定](./physics.md#スイープaabb衝突判定-swept-aabb-collision) · [コーナー補正](./mechanics.md#コーナー補正-corner-correction)

---

## 浮動小数点精度劣化（原点ジッター） (Floating-Point Precision Drift (Origin Jitter))

ワールド原点 `(0, 0, 0)` から大きく離れた座標で32ビットIEEE 754浮動小数点の仮数部精度が不足し、頂点の震え、シャドウの揺らぎ、物理判定の不安定化を引き起こす現象。

**プロンプト例:**

```text
オープンワールドでの原点ジッターを解消してください。ワールド座標は64ビット倍精度で保持し、プレイヤーがローカル原点から `2048m` 以上移動したタイミングで、カメラ基準のフローティング原点リベースを物理・描画座標へ適用してください。
```

**タグ:** `game-dev` `failure-modes` `physics` `rendering`

**関連用語:** [Zファイティングと深度バッファ精度劣化](./failure-modes.md#zファイティングと深度バッファ精度劣化-z-fighting-depth-buffer-precision-collapse) · [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [カメラデッドゾーンとルックアヘッド](./mechanics.md#カメラデッドゾーンとルックアヘッド-camera-deadzone-lookahead) · [浮動小数点厳密比較の罠](../testing/failure-modes-and-anti-patterns.md#浮動小数点厳密比較の罠-floating-point-equality-trap)

---

## ジンバルロック（オイラー角軸縮退） (Gimbal Lock (Euler Axis Collapse))

3D回転をオイラー角（ピッチ・ヨー・ロール）で合成した際、中央の軸が±90°に達すると他の2軸が重なって1自由度を失い、カメラの急反転や補間破綻を引き起こす数学的障害モード。

**プロンプト例:**

```text
6自由度宇宙船カメラコントローラーのジンバルロックを解消してください。オイラー角の加算を単位クォータニオン乗算（`q = q * deltaQ`）へ置き換え、定期的に正規化しつつ向き補間には `slerp` を使用してください。
```

**タグ:** `game-dev` `failure-modes` `physics` `math`

**関連用語:** [スプリングダンパー補間](./mechanics.md#スプリングダンパー補間-spring-damper-smoothing) · [インバースキネマティクス（IK）](./physics.md#インバースキネマティクスik-inverse-kinematics-ik) · [アクティブラグドールとポーズブレンド](./physics.md#アクティブラグドールとポーズブレンド-active-ragdoll-pose-blending)

---

## 物理ソルバー発散と深貫通ジッター (Solver Explosion & Deep-Penetration Jitter)

過剰な貫通補正インパルス、極端な質量比（10:1超）、または反復回数不足により、積み上げた箱やラグドール関節が激しく吹き飛んだり延々と微振動し続けたりする物理不安定現象。

**プロンプト例:**

```text
積み上げた箱とラグドールの物理ソルバー発散を抑制してください。貫通補正をスプリットインパルスによる位置投影へ切り替え、接続剛体間の質量比を `8:1` 以下に制限し、低速時のスリープ閾値を有効化してください。
```

**タグ:** `game-dev` `failure-modes` `physics` `collision`

**関連用語:** [ベルレ積分（Verlet Integration）](./physics.md#ベルレ積分verlet-integration-verlet-integration) · [アクティブラグドールとポーズブレンド](./physics.md#アクティブラグドールとポーズブレンド-active-ragdoll-pose-blending) · [連続衝突判定（CCD）](./physics.md#連続衝突判定ccd-continuous-collision-detection-ccd)

---

## Zファイティングと深度バッファ精度劣化 (Z-Fighting & Depth Buffer Precision Collapse)

透視投影における深度バッファの非線形量子化により遠クリップ面付近の精度が枯渇し、同一平面や遠景のポリゴン同士が縞状にちらつき合う描画アーティファクト。

**プロンプト例:**

```text
遠景のZファイティングを解消してください。32ビット浮動小数点深度バッファを用いたReverse-Z（`near = 1.0`、`far = 0.0`、比較演算 `GREATER_OR_EQUAL`）へ投影行列を移行し、近クリップ面を `0.01m` から `0.2m` へ押し出してください。
```

**タグ:** `game-dev` `failure-modes` `rendering` `gpu`

**関連用語:** [デプスプリパス（Early-Z）](./rendering.md#デプスプリパスearly-z-depth-prepass-early-z) · [浮動小数点精度劣化（原点ジッター）](./failure-modes.md#浮動小数点精度劣化原点ジッター-floating-point-precision-drift-origin-jitter) · [Forward+とディファードシェーディング](./rendering.md#forwardとディファードシェーディング-forward-deferred-shading)

---

## シャドウアクネとピーターパン現象 (Shadow Acne & Peter Panning)

シャドウマップ参照時のトレードオフ障害。深度バイアス不足で表面に縞状の自己影（シャドウアクネ）が発生し、逆に固定バイアスを上げすぎると影が接地部から離れて浮いて見える（ピーターパン現象）。

**プロンプト例:**

```text
ディレクショナルシャドウパスのシャドウアクネとピーターパン現象を同時に解消してください。固定深度バイアスを廃止し、傾斜スケールバイアスとワールド法線オフセットバイアス（`normalOffset = texelSize * sin(theta)`）を組み合わせてください。
```

**タグ:** `game-dev` `failure-modes` `rendering` `shaders`

**関連用語:** [Zファイティングと深度バッファ精度劣化](./failure-modes.md#zファイティングと深度バッファ精度劣化-z-fighting-depth-buffer-precision-collapse) · [Forward+とディファードシェーディング](./rendering.md#forwardとディファードシェーディング-forward-deferred-shading) · [フラスタムカリングとオクルージョンカリング](./rendering.md#フラスタムカリングとオクルージョンカリング-frustum-occlusion-culling)

---

## 半透明オーバードローとアルファソート破綻 (Transparency Overdraw & Alpha-Sorting Artifacts)

煙や草木・UIなどの半透明クワッドが幾重にも重なってGPUフィルレートが逼迫する性能障害と、オブジェクト原点のみで前後ソートした際に交差する半透明メッシュの描画順が急変する視覚破綻。

**プロンプト例:**

```text
パーティクルと植生描画の半透明オーバードローを削減してください。不透明領域に沿ったタイトな凸メッシュへスプライトを切り抜き、二値透過の葉はAlpha-to-Coverageへ移行し、重なる煙にはWeighted Blended OITを導入してください。
```

**タグ:** `game-dev` `failure-modes` `rendering` `performance`

**関連用語:** [ドローコールバッチングとGPUインスタンシング](./rendering.md#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing) · [デプスプリパス（Early-Z）](./rendering.md#デプスプリパスearly-z-depth-prepass-early-z) · [GPUコンピュートパーティクル](./rendering.md#gpuコンピュートパーティクル-gpu-compute-particles)

---

## アトラス滲み（テクスチャブリーディング）とサブピクセルシマー (Texture Atlas Bleeding & Sub-Pixel Shimmer)

テクスチャアトラス上でバイリニア補間やミップマップ縮小がUV境界を跨ぐことで隣のスプライト色が縁へ滲み出す現象と、小数カメラ座標によりドット絵の輪郭がちらつくシマー現象。

**プロンプト例:**

```text
2Dタイルマップ描画のテクスチャブリーディングとピクセルシマーを解消してください。各タイル周囲に2pxのエッジ延長パディングを追加し、UVを0.5テクセル内側にクランプしたうえで、最終描画カメラ座標を整数ピクセルへスナップしてください。
```

**タグ:** `game-dev` `failure-modes` `rendering` `2d`

**関連用語:** [テクスチャアトラスとスプライトパッキング](./rendering.md#テクスチャアトラスとスプライトパッキング-texture-atlas-sprite-packing) · [ミップマップと異方性フィルタリング](./rendering.md#ミップマップと異方性フィルタリング-mipmapping-anisotropic-filtering) · [カメラデッドゾーンとルックアヘッド](./mechanics.md#カメラデッドゾーンとルックアヘッド-camera-deadzone-lookahead)

---

## TAAゴースティングとディスオクルージョン滲み (TAA Ghosting & Disocclusion Smearing)

Temporal Anti-Aliasing（TAA）において速度ベクトルの欠落や履歴クランプの緩さが原因で、高速移動する物体の背後に残像が尾を引いたり、遮蔽から露出した背景が滲んだりする時間軸アーティファクト。

**プロンプト例:**

```text
アニメキャラと植生のTAAゴースティングを解消してください。前フレームのスキニング頂点位置からピクセル単位の速度ベクトルを出力し、YCoCg分散クリッピングAABBで履歴クランプを厳格化しつつ、深度ディスオクルージョン時は履歴を破棄してください。
```

**タグ:** `game-dev` `failure-modes` `rendering` `post-processing`

**関連用語:** [テンポラルアンチエイリアシング（TAA）](./rendering.md#テンポラルアンチエイリアシングtaa-temporal-anti-aliasing-taa) · [ポストプロセススタックとレンダーターゲット](./rendering.md#ポストプロセススタックとレンダーターゲット-post-processing-stack-render-targets) · [レンダーグラフ（フレームグラフ）](./rendering.md#レンダーグラフフレームグラフ-render-graph-frame-graph)

---

## ラバーバンディング（巻き戻しワープ） (Rubber-Banding & Reconciliation Snap)

パケット損失や未予測の衝突、クライアント・サーバー間の移動計算不一致によって予測状態が権威状態と乖離し、キャラクターが突然後方へ引き戻される不快なワープ現象。

**プロンプト例:**

```text
サーバー調停時のラバーバンディングを軽減してください。クライアントとサーバーで移動ステップ関数を完全共有し、`0.02m` 未満の誤差は無視、超過時はメッシュ座標を即座にスナップせず `100ms` かけて指数減衰で視覚補正してください。
```

**タグ:** `game-dev` `failure-modes` `networking` `multiplayer`

**関連用語:** [クライアント側予測](./networking.md#クライアント側予測-client-side-prediction) · [サーバー調停（リコンシリエーション）](./networking.md#サーバー調停リコンシリエーション-server-reconciliation) · [エンティティ補間](./networking.md#エンティティ補間-entity-interpolation) · [楽観的更新のロールバック不整合](../frontend/failure-modes-and-anti-patterns.md#楽観的更新のロールバック不整合-optimistic-update-rollback-desync) · [楽観的更新ロールバック時の混乱](../ui-ux/failure-modes-and-anti-patterns.md#楽観的更新ロールバック時の混乱-optimistic-rollback-disorientation)

---

## ピーカーズアドバンテージと遮蔽後被弾ズレ (Peeker's Advantage & Shot-Behind-Cover Desync)

ラグ補償付きシューターで、角から飛び出す攻撃側が静止した防衛側より先に視認できる非対称遅延と、高遅延クライアントのサーバー巻き戻しによって「自画面では壁裏に隠れた後に被弾する」不公平感を生む現象。

**プロンプト例:**

```text
ピーカーズアドバンテージと壁裏被弾の不満を緩和してください。サーバーのラグ補償巻き戻し上限を `150ms` に制限し、上限超えのクライアントからは遮蔽直後のターゲットへの命中を無効化しつつ、巻き戻し幅のヒストグラムを記録してください。
```

**タグ:** `game-dev` `failure-modes` `networking` `multiplayer`

**関連用語:** [ラグ補償（サーバー巻き戻し）](./networking.md#ラグ補償サーバー巻き戻し-lag-compensation-server-rewind) · [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [サーバーティックレートと送信レート](./networking.md#サーバーティックレートと送信レート-server-tick-rate-snapshot-send-rate) · [レイテンシヒストグラム分位点（p50/p95/p99）](../devops/observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99)

---

## シミュレーション同期ズレ（非決定性ドリフト） (Simulation Desync (Non-Determinism Drift))

ロックステップやロールバック通信において、未シード乱数、ハッシュマップの反復順序、プラットフォーム固有の浮動小数点演算（三角関数・FMA）、未初期化メモリなどにより、端末間でゲーム状態が静かに分岐していく致命的障害。

**プロンプト例:**

```text
ロックステップ／ロールバック基盤に同期ズレ検知を実装してください。10 tickごとに正規化ソート済みエンティティ状態の `xxHash32` チェックサムを算出してピアと照合し、不一致時は該当tickの全状態スナップショットと入力ログをダンプしてください。
```

**タグ:** `game-dev` `failure-modes` `networking` `simulation`

**関連用語:** [決定論的ロックステップ](./networking.md#決定論的ロックステップ-deterministic-lockstep) · [ロールバックネットコード](./networking.md#ロールバックネットコード-rollback-netcode) · [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [シード固定PRNG](../testing/test-doubles-and-isolation.md#シード固定prng-seeded-prng) · [差分テスト（Differential Testing）](../testing/boundary-and-contract-testing.md#差分テストdifferential-testing-differential-testing)

---

## スナップショットMTU分割と帯域フラッディング (Snapshot MTU Fragmentation & Bandwidth Flooding)

状態スナップショットが経路MTU（約1,200バイト）を超過してIPフラグメンテーションが発生し、1断片の欠損だけでデータグラム全体が破棄されて深刻なパケロスと遅延スパイクを招く通信アンチパターン。

**プロンプト例:**

```text
レプリケーション層でのUDP MTU分割を防いでください。送信データグラムを `1,200` バイト以下に厳格制限し、クライアントごとの優先度アキュムレータで重要エンティティから詰めて、予算超過分は次tickへ繰り越してください。
```

**タグ:** `game-dev` `failure-modes` `networking` `performance`

**関連用語:** [スナップショット差分圧縮](./networking.md#スナップショット差分圧縮-snapshot-delta-compression) · [インタレスト管理と関連性フィルタリング（AOI）](./networking.md#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy) · [ビットパッキングと量子化](./networking.md#ビットパッキングと量子化-bit-packing-quantization) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [無制限レスポンスとペイロード増幅](../backend/api-design.md#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure)

---

## 毎フレームGCアロケーションによるスパイク (Per-Frame Garbage Collection (GC) Stutter)

C#/UnityやJS/WebGLなどのマネージド環境で、`Update`／`Render` のホットパス内にクロージャ・LINQ・ボックス化・文字列結合によるヒープ確保が混入し、定期的なStop-the-World GC停止でフレーム落ちを招く性能障害。

**プロンプト例:**

```text
戦闘 `Update()` とHUD描画ループの毎フレームGC確保を監査してください。LINQやラムダクロージャを事前確保済みリストへ置換し、イベント通知での値型ボックス化を排除して、プロファイラ上で0 bytes/frameを確認してください。
```

**タグ:** `game-dev` `failure-modes` `performance` `memory`

**関連用語:** [オブジェクトプール](./mechanics.md#オブジェクトプール-object-pooling) · [配列の構造体（SoA）](./rendering.md#配列の構造体soa-structure-of-arrays-soa) · [フレーム予算とフレームグラフプロファイリング](./rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling) · [メモリ／リソースリークテスト](../testing/reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [リスナー・購読のクリーンアップ](../frontend/performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup)

---

## 暗黙の更新順序結合（スクリプト実行レース） (Implicit Update-Order Coupling (Script Execution Race))

スクリプトやエンティティの実行順が暗黙任せになっているせいで、1フレーム古い座標の参照、カメラ追従のガタつき、未初期化参照などの再現しにくい不具合を生む設計アンチパターン。

**プロンプト例:**

```text
暗黙の更新順序結合を排除するため、コンポーネント登録順に依存する設計を廃止し、`Input -> FixedPhysics -> GameplayLogic -> Animation -> CameraLateUpdate -> RenderSync` の明示的なフェーズ実行パイプラインへ再構成してください。
```

**タグ:** `game-dev` `anti-patterns` `architecture`

**関連用語:** [エンティティ・コンポーネント・システム（ECS）](./mechanics.md#エンティティコンポーネントシステムecs-entity-component-system-ecs) · [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [カメラデッドゾーンとルックアヘッド](./mechanics.md#カメラデッドゾーンとルックアヘッド-camera-deadzone-lookahead)

---

## フレームレート依存ロジック（デルタタイム未分離アンチパターン） (Frame-Rate-Dependent Gameplay (Uncoupled Delta-Time Anti-Pattern))

移動速度・ジャンプ軌道・クールダウン・減衰補間（`lerp(a, b, 0.1)`）をフレーム単位の加算や非線形減衰への誤った `dt` 乗算で実装してしまい、30FPSと144FPSで挙動や難易度が変わってしまう定番アンチパターン。

**プロンプト例:**

```text
キャラとカメラのフレームレート依存ロジックを修正してください。`lerp(curr, target, 0.15)` をフレームレート非依存の指数減衰 `lerp(curr, target, 1 - Math.exp(-lambda * dt))` へ置き換え、重力積分は固定タイムステップへ移してください。
```

**タグ:** `game-dev` `anti-patterns` `simulation` `game-feel`

**関連用語:** [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [デススパイラル（シミュレーション遅延連鎖）](./failure-modes.md#デススパイラルシミュレーション遅延連鎖-spiral-of-death-simulation-catch-up-collapse) · [スプリングダンパー補間](./mechanics.md#スプリングダンパー補間-spring-damper-smoothing) · [requestAnimationFrameスケジューリング](../frontend/performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling) · [クロックスキューと非単調ウォールクロックのバグ](../backend/concurrency-resilience.md#クロックスキューと非単調ウォールクロックのバグ-clock-skew-non-monotonic-wall-clock-bugs)

---

## 進行不能ソフトロックと地形外抜け（OoB） (Progression Softlock & Geometry Out-of-Bounds Clip)

クラッシュしていないにもかかわらず、即死ループ直前でのオートセーブ、一度きりトリガーの不発、壁抜けによるマップ外落下などで進行が永久に詰んでしまう回復不能なエッジケース。

**プロンプト例:**

```text
クエストとチェックポイントにソフトロック対策を実装してください。クエスト条件を冪等にしてロード時に再評価し、空中・戦闘中・ダメージ領域内でのオートセーブを禁止したうえで、マップ外検知時に直前の安全な接地座標へ復帰させてください。
```

**タグ:** `game-dev` `failure-modes` `mechanics` `edge-cases`

**関連用語:** [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [連続衝突判定（CCD）](./physics.md#連続衝突判定ccd-continuous-collision-detection-ccd) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [モデルベース／ステートマシンテスト](../testing/boundary-and-contract-testing.md#モデルベースステートマシンテスト-model-based-state-machine-testing) · [べき等性](../backend/api-design.md#べき等性-idempotency)

---

## 陽的オイラー法のエネルギー発散（積分不安定化） (Explicit Euler Energy Blowup (Integrator Instability))

バネや軌道・高剛性力の計算で更新前の速度から位置を進める陽的オイラー法（`x += v * dt; v += a * dt`）を使うと毎ステップ系に人工的なエネルギーが注入され、振動が指数関数的に増大して `NaN` や無限大へ破綻する不具合。

**プロンプト例:**

```text
サスペンションやロープの振動発散を修正してください。陽的オイラー法（`x += v * dt; v += a * dt`）を固定ステップ内の半陰的オイラー法（`v += a * dt; x += v * dt`）またはベルレ法へ置き換え、復元力の上限もクランプしてください。
```

**タグ:** `game-dev` `failure-modes` `physics` `simulation`

**関連用語:** [半陰的（シンプレクティック）オイラー法](./physics.md#半陰的シンプレクティックオイラー法-semi-implicit-symplectic-euler-integration) · [4次ルンゲ＝クッタ法（RK4）](./physics.md#4次ルンゲクッタ法rk4-runge-kutta-4th-order-rk4-integration) · [物理ソルバー発散と深貫通ジッター](./failure-modes.md#物理ソルバー発散と深貫通ジッター-solver-explosion-deep-penetration-jitter) · [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [プロパティベーステスト（PBT）](../testing/boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [浮動小数点厳密比較の罠](../testing/failure-modes-and-anti-patterns.md#浮動小数点厳密比較の罠-floating-point-equality-trap)

---

## UDP増幅攻撃と送信元偽装フラッド脆弱性 (UDP Amplification & Spoofed-Source Flood)

独自UDPゲームサーバーが未認証の小さな要求に対してより大きなハンドシェイク応答や情報パケットを返すと、攻撃者が送信元IPを偽装してDDoS反射増幅器として悪用したり、セッション枠を枯渇させたりできるセキュリティ障害モード。

**プロンプト例:**

```text
ゲームサーバーのUDP増幅とスロット枯渇を防止してください。`1200` バイト未満の未認証接続要求を破棄して応答より要求を大きく保ち、ステートレスなチャレンジ検証が完了するまでクライアント用メモリを確保しないでください。
```

**タグ:** `game-dev` `failure-modes` `networking` `security`

**関連用語:** [UDP接続トークンとチャレンジレスポンス・ハンドシェイク](./networking.md#udp接続トークンとチャレンジレスポンスハンドシェイク-udp-connect-token-challenge-response-handshake) · [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [スナップショットMTU分割と帯域フラッディング](./failure-modes.md#スナップショットmtu分割と帯域フラッディング-snapshot-mtu-fragmentation-bandwidth-flooding) · [プロキシヘッダーIP偽装（`X-Forwarded-For` の盲信）](../security/failure-modes-and-anti-patterns.md#プロキシヘッダーip偽装x-forwarded-for-の盲信-proxy-header-spoofing-x-forwarded-for-trust) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [多層防御（Defense in Depth）](../security/hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth)
