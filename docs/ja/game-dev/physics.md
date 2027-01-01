---
title: "物理シミュレーションと空間クエリ"
domain: game-dev
topic: physics
lang: ja
tags:
  - game-dev
  - physics
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/game-dev/physics.md) | [繁體中文](../../zh-Hant/game-dev/physics.md) | **日本語**

# 物理シミュレーションと空間クエリ

> **ゲーム開発** — ゲーム物理の安定性・衝突精度・検索速度を支えるシミュレーションループ、衝突判定アルゴリズム、空間分割構造、移動制御技術。

## このページの用語

- [固定タイムステップ・アキュムレータ (Fixed Timestep Accumulator)](#固定タイムステップアキュムレータ-fixed-timestep-accumulator)
- [連続衝突判定（CCD） (Continuous Collision Detection (CCD))](#連続衝突判定ccd-continuous-collision-detection-ccd)
- [空間ハッシュグリッド (Spatial Hash Grid)](#空間ハッシュグリッド-spatial-hash-grid)
- [四分木・八分木 (Quadtree & Octree)](#四分木八分木-quadtree-octree)
- [バウンディングボリューム階層（BVH） (Bounding Volume Hierarchy (BVH))](#バウンディングボリューム階層bvh-bounding-volume-hierarchy-bvh)
- [分離軸定理（SAT） (Separating Axis Theorem (SAT))](#分離軸定理sat-separating-axis-theorem-sat)
- [GJK・EPA衝突アルゴリズム (GJK & EPA Collision)](#gjkepa衝突アルゴリズム-gjk-epa-collision)
- [スイープAABB衝突判定 (Swept AABB Collision)](#スイープaabb衝突判定-swept-aabb-collision)
- [ベルレ積分（Verlet Integration） (Verlet Integration)](#ベルレ積分verlet-integration-verlet-integration)
- [インバースキネマティクス（IK） (Inverse Kinematics (IK))](#インバースキネマティクスik-inverse-kinematics-ik)
- [アクティブラグドールとポーズブレンド (Active Ragdoll & Pose Blending)](#アクティブラグドールとポーズブレンド-active-ragdoll-pose-blending)
- [ステアリングビヘイビアとボイド (Steering Behaviors & Boids)](#ステアリングビヘイビアとボイド-steering-behaviors-boids)
- [ナビゲーションメッシュ（NavMesh） (Navigation Mesh (NavMesh))](#ナビゲーションメッシュnavmesh-navigation-mesh-navmesh)
- [フローフィールド経路探索 (Flow Field Pathfinding)](#フローフィールド経路探索-flow-field-pathfinding)
- [レイキャストとシェイプキャスト (Raycast & Shapecast Queries)](#レイキャストとシェイプキャスト-raycast-shapecast-queries)
- [コリジョンレイヤーとビットマスク (Collision Layers & Bitmasks)](#コリジョンレイヤーとビットマスク-collision-layers-bitmasks)
- [キネマティック・キャラクターコントローラー (Kinematic Character Controller)](#キネマティックキャラクターコントローラー-kinematic-character-controller)
- [決定論的固定小数点シミュレーション (Deterministic Fixed-Point Simulation)](#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation)

---

## 固定タイムステップ・アキュムレータ (Fixed Timestep Accumulator)

経過時間を蓄積して一定間隔（例：1/60秒）で物理更新を回し、余剰時間の割合で描画座標を補間することで、可変フレームレートでも安定した物理挙動を保つループ設計。

**プロンプト例:**

```text
ゲームループを固定タイムステップ・アキュムレータ（`FIXED_DT = 1 / 60`、最大フレームデルタ `0.25s` にクランプ）へリファクタリングし、描画位置は `accumulator / FIXED_DT` で前回と今回の変換を補間してください。
```

**タグ:** `game-dev` `physics` `simulation`

**関連用語:** [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [スプリングダンパー補間](./mechanics.md#スプリングダンパー補間-spring-damper-smoothing) · [requestAnimationFrameスケジューリング](../frontend/performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling) · [フェイククロック／決定論的時刻制御](../testing/test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time)

---

## 連続衝突判定（CCD） (Continuous Collision Detection (CCD))

フレーム間の移動軌跡に沿ってコライダーをスイープして正確な衝突時刻を求めることで、高速な弾丸やダッシュ中のキャラが薄い壁をすり抜けるトンネリングを防ぐ手法。

**プロンプト例:**

```text
高速弾に連続衝突判定（CCD）を導入してください。各物理ステップで `prevPosition` から `nextPosition` へカプセルスイープを行い、1タイル厚の壁をすり抜けないようにしてください。
```

**タグ:** `game-dev` `physics` `collision`

**関連用語:** [スイープAABB衝突判定](./physics.md#スイープaabb衝突判定-swept-aabb-collision) · [レイキャストとシェイプキャスト](./physics.md#レイキャストとシェイプキャスト-raycast-shapecast-queries)

---

## 空間ハッシュグリッド (Spatial Hash Grid)

2D/3D空間を均等なセルに分割してハッシュテーブルで管理し、多数の動的エンティティに対する広域衝突判定や近傍探索をほぼO(1)で処理するデータ構造。

**プロンプト例:**

```text
O(n²)の敵同士の総当たり衝突ループを2D空間ハッシュグリッド（Spatial Hash Grid）に置き換えてください。セル幅は最大エンティティ径の2倍とし、毎tick周囲9セルのみを照会してください。
```

**タグ:** `game-dev` `physics` `spatial-indexing` `performance`

**関連用語:** [四分木・八分木](./physics.md#四分木八分木-quadtree-octree) · [バウンディングボリューム階層（BVH）](./physics.md#バウンディングボリューム階層bvh-bounding-volume-hierarchy-bvh)

---

## 四分木・八分木 (Quadtree & Octree)

オブジェクトが集中する領域だけを2Dなら4分割、3Dなら8分割で再帰的に細分化し、密度に偏りがある広大なワールドの範囲検索やカリングを高速化する木構造。

**プロンプト例:**

```text
2Dオープンワールドマップ向けにルーズ四分木（Quadtree）を実装してください。ノード容量上限を8エンティティ・最大深度を6とし、範囲検索や視界カリングで画面外を走査しないようにしてください。
```

**タグ:** `game-dev` `physics` `spatial-indexing`

**関連用語:** [空間ハッシュグリッド](./physics.md#空間ハッシュグリッド-spatial-hash-grid) · [バウンディングボリューム階層（BVH）](./physics.md#バウンディングボリューム階層bvh-bounding-volume-hierarchy-bvh)

---

## バウンディングボリューム階層（BVH） (Bounding Volume Hierarchy (BVH))

シーン内のオブジェクトを入れ子の境界ボックス（AABB）二分木として整理し、レイキャストや広域衝突判定で不要な部分木を対数時間で枝刈りする空間構造。

**プロンプト例:**

```text
速度に応じた余白を持つファットAABBを使った動的BVH（AABBツリー）を構築してください。移動するコライダーがファットAABBから出たときだけ再挿入するようにしてください。
```

**タグ:** `game-dev` `physics` `spatial-indexing`

**関連用語:** [四分木・八分木](./physics.md#四分木八分木-quadtree-octree) · [レイキャストとシェイプキャスト](./physics.md#レイキャストとシェイプキャスト-raycast-shapecast-queries)

---

## 分離軸定理（SAT） (Separating Axis Theorem (SAT))

2つの凸多角形・凸多面体を各辺の法線軸へ射影し、隙間がある軸が1つでもあれば非衝突、なければ最小重なり軸から最小移動ベクトル（MTV）を算出する衝突判定法。

**プロンプト例:**

```text
回転バウンディングボックス（OBB）と凸多角形間の2D分離軸定理（SAT）を実装し、衝突有無とめり込み解消用の最小移動ベクトル（MTV）を返すようにしてください。
```

**タグ:** `game-dev` `physics` `collision`

**関連用語:** [GJK・EPA衝突アルゴリズム](./physics.md#gjkepa衝突アルゴリズム-gjk-epa-collision) · [スイープAABB衝突判定](./physics.md#スイープaabb衝突判定-swept-aabb-collision)

---

## GJK・EPA衝突アルゴリズム (GJK & EPA Collision)

ミンコフスキー差上のサポート関数を使って任意の凸形状の交差を高速判定するGJKと、衝突時に正確なめり込み深度・接触法線を求めるEPAの組み合わせ。

**プロンプト例:**

```text
カプセル・球・凸包の `support(dir)` 関数を用いた3D GJK交差判定を実装し、衝突が確定した場合のみEPAを呼び出して貫通法線と深度を取得してください。
```

**タグ:** `game-dev` `physics` `collision`

**関連用語:** [分離軸定理（SAT）](./physics.md#分離軸定理sat-separating-axis-theorem-sat) · [連続衝突判定（CCD）](./physics.md#連続衝突判定ccd-continuous-collision-detection-ccd)

---

## スイープAABB衝突判定 (Swept AABB Collision)

ミンコフスキー和を利用して移動する軸並行バウンディングボックスと静的タイルの正確な接触時刻・法線を算出し、壁や床に沿った引っかかりのないスライド移動を実現する手法。

**プロンプト例:**

```text
2Dタイルマップ向けにスイープAABB衝突解決を実装してください。衝突候補タイルを最早接触時刻（`tEntry`）順にソートし、残余速度を接触法線に沿ってスライドさせてください。
```

**タグ:** `game-dev` `physics` `collision`

**関連用語:** [連続衝突判定（CCD）](./physics.md#連続衝突判定ccd-continuous-collision-detection-ccd) · [キネマティック・キャラクターコントローラー](./physics.md#キネマティックキャラクターコントローラー-kinematic-character-controller)

---

## ベルレ積分（Verlet Integration） (Verlet Integration)

速度を明示的に持たず現在位置と前フレーム位置の差分から次位置を更新する数値積分法。距離制約や固定ピンとの相性が極めて良く、マント・布・ロープ表現に多用される。

**プロンプト例:**

```text
ベルレ積分（Verlet Integration）で2Dマントとロープの物理ソルバーを実装してください。固定ステップごとに6回の距離制約緩和を回し、上端頂点をキャラクターの肩にピン固定してください。
```

**タグ:** `game-dev` `physics` `simulation`

**関連用語:** [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [インバースキネマティクス（IK）](./physics.md#インバースキネマティクスik-inverse-kinematics-ik)

---

## インバースキネマティクス（IK） (Inverse Kinematics (IK))

手先や足先などのエンドエフェクタ目標位置から各関節の回転角を逆算（2ボーン解析IKやFABRIK等）し、坂道への自然な接地や正確な把持を実現する技術。

**プロンプト例:**

```text
2ボーン解析インバースキネマティクス（IK）による足接地処理を追加してください。各足首から下方へレイキャストして地形高さと法線を取得し、腰オフセットと膝ポールベクトルを調整してください。
```

**タグ:** `game-dev` `animation` `physics`

**関連用語:** [アクティブラグドールとポーズブレンド](./physics.md#アクティブラグドールとポーズブレンド-active-ragdoll-pose-blending) · [レイキャストとシェイプキャスト](./physics.md#レイキャストとシェイプキャスト-raycast-shapecast-queries)

---

## アクティブラグドールとポーズブレンド (Active Ragdoll & Pose Blending)

物理シミュレーションされたラグドール関節をバネモーターでキーフレーム姿勢へ追従させたり、物理とアニメのボーン変換をブレンドして自然な被弾反応や起き上がりを実現する技法。

**プロンプト例:**

```text
上半身の被弾リアクション用に部分ラグドール・ポーズブレンドを実装してください。背骨と腕のジョイントをPDトルクバネでアニメ姿勢へ追従させ、`0.4s` かけてラグドール重みを `1.0` から `0.0` へ戻してください。
```

**タグ:** `game-dev` `animation` `physics`

**関連用語:** [インバースキネマティクス（IK）](./physics.md#インバースキネマティクスik-inverse-kinematics-ik) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## ステアリングビヘイビアとボイド (Steering Behaviors & Boids)

追跡・到着・逃避・分離・整列・結合・障害物回避といった局所的な操舵力を合成し、自律エージェントや群れに滑らかで自然な移動を生み出す手法。

**プロンプト例:**

```text
群れで動く敵にReynoldsのステアリングビヘイビアを実装してください。プレイヤーへの `arrive`、空間ハッシュグリッドで取得した近傍との `separation`、レイによる `obstacleAvoidance` を合成し `maxForce` でクランプしてください。
```

**タグ:** `game-dev` `ai` `locomotion`

**関連用語:** [空間ハッシュグリッド](./physics.md#空間ハッシュグリッド-spatial-hash-grid) · [フローフィールド経路探索](./physics.md#フローフィールド経路探索-flow-field-pathfinding)

---

## ナビゲーションメッシュ（NavMesh） (Navigation Mesh (NavMesh))

歩行可能領域を連結した凸多角形グラフとして表現し、グリッドよりはるかに少ないノード数でA*探索を行い、ファネルアルゴリズムで自然な最短経路へ平滑化する手法。

**プロンプト例:**

```text
2D凸多角形のナビゲーションメッシュ（NavMesh）上でA*経路探索を実装し、さらにファネルアルゴリズム（Simple Stupid Funnel Algorithm）でポータル通過点を滑らかな最短ウェイポイントへ変換してください。
```

**タグ:** `game-dev` `ai` `pathfinding`

**関連用語:** [フローフィールド経路探索](./physics.md#フローフィールド経路探索-flow-field-pathfinding) · [ステアリングビヘイビアとボイド](./physics.md#ステアリングビヘイビアとボイド-steering-behaviors-boids)

---

## フローフィールド経路探索 (Flow Field Pathfinding)

共通の目的地に対してダイクストラ統合コスト場と正規化方向ベクトル場を1回だけ計算し、数百〜数千体のRTS・大群ユニットがO(1)のセル参照で移動できる経路探索手法。

**プロンプト例:**

```text
タワーディフェンスの個別A*探索をフローフィールド（Flow Field）に置き換えてください。タレット配置時に拠点からダイクストラ統合場と各タイルの方向ベクトルを1回生成し、全敵ユニットが現在セルのベクトルを参照して移動するようにしてください。
```

**タグ:** `game-dev` `ai` `pathfinding` `performance`

**関連用語:** [ナビゲーションメッシュ（NavMesh）](./physics.md#ナビゲーションメッシュnavmesh-navigation-mesh-navmesh) · [ステアリングビヘイビアとボイド](./physics.md#ステアリングビヘイビアとボイド-steering-behaviors-boids)

---

## レイキャストとシェイプキャスト (Raycast & Shapecast Queries)

視線判定やヒットスキャン用の直線レイ、あるいは接地判定や太さのある攻撃判定用の球・カプセル掃引（シェイプキャスト）を特定レイヤーに対して発行する空間クエリ。

**プロンプト例:**

```text
単一の下向き接地レイキャストを、`GROUND` レイヤーのみを対象とする短い下向きスフィアキャスト（半径 `colliderRadius * 0.9`）に置き換え、足場の端でも安定して接地判定できるようにしてください。
```

**タグ:** `game-dev` `physics` `collision`

**関連用語:** [連続衝突判定（CCD）](./physics.md#連続衝突判定ccd-continuous-collision-detection-ccd) · [コリジョンレイヤーとビットマスク](./physics.md#コリジョンレイヤーとビットマスク-collision-layers-bitmasks) · [バウンディングボリューム階層（BVH）](./physics.md#バウンディングボリューム階層bvh-bounding-volume-hierarchy-bvh)

---

## コリジョンレイヤーとビットマスク (Collision Layers & Bitmasks)

各コライダーに所属カテゴリ（レイヤー）と衝突対象ビットマスクを設定し、単一のビットAND演算で無関係なペア（味方弾と味方など）を狭域判定前に除外する仕組み。

**プロンプト例:**

```text
`WORLD`・`PLAYER`・`ENEMY`・`PLAYER_BULLET`・`ENEMY_BULLET`・`TRIGGER` のビットマスク列挙型を定義し、狭域判定の前に `(a.layer & b.mask) !== 0 && (b.layer & a.mask) !== 0` でフィルタリングしてください。
```

**タグ:** `game-dev` `physics` `collision` `performance`

**関連用語:** [レイキャストとシェイプキャスト](./physics.md#レイキャストとシェイプキャスト-raycast-shapecast-queries) · [ヒットボックスとハートボックスの分離](./mechanics.md#ヒットボックスとハートボックスの分離-hitbox-hurtbox-separation)

---

## キネマティック・キャラクターコントローラー (Kinematic Character Controller)

動的リジッドボディではなく独自の反復スイープ＆スライド衝突解決でプレイヤーを動かし、登坂角度制限・段差乗り越え・接地スナップを明示制御して跳ね返りや坂の滑りを排除する設計。

**プロンプト例:**

```text
動的リジッドボディのプレイヤーをキネマティック・キャラクターコントローラーへ置き換えてください。`moveAndSlide(velocity, maxIterations = 4)` を実装し、歩行可能傾斜45度・段差乗り越え0.3m・下り坂スナップに対応させてください。
```

**タグ:** `game-dev` `physics` `controls`

**関連用語:** [スイープAABB衝突判定](./physics.md#スイープaabb衝突判定-swept-aabb-collision) · [コーナー補正](./mechanics.md#コーナー補正-corner-correction) · [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time)

---

## 決定論的固定小数点シミュレーション (Deterministic Fixed-Point Simulation)

整数ベースの固定小数点演算・シード固定PRNG・エンティティ更新順序の正規化によりCPU間の浮動小数点誤差を排除し、同一入力から常にビット単位で同一の結果を得る設計。

**プロンプト例:**

```text
コア戦闘シミュレーションを決定論的にしてください。`Math.random()` をシード付き `xoshiro128**` に置き換え、各固定ステップ前にエンティティID順でソートし、衝突計算にQ16.16固定小数点座標を使用してください。
```

**タグ:** `game-dev` `physics` `simulation`

**関連用語:** [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [シード固定PRNG](../testing/test-doubles-and-isolation.md#シード固定prng-seeded-prng) · [フェイククロック／決定論的時刻制御](../testing/test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time)
