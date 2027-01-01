---
title: "ゲームフィールとコアメカニクス"
domain: game-dev
topic: mechanics
lang: ja
tags:
  - game-dev
  - mechanics
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/game-dev/mechanics.md) | [繁體中文](../../zh-Hant/game-dev/mechanics.md) | **日本語**

# ゲームフィールとコアメカニクス

> **ゲーム開発** — 操作感を軽快にし、手触りやヒット感を高め、実行時パフォーマンスを安定させる定番のゲーム開発パターン。

## このページの用語

- [コヨーテタイム (Coyote Time)](#コヨーテタイム-coyote-time)
- [先行入力 (Input Buffering)](#先行入力-input-buffering)
- [ヒットストップ (Hitstop)](#ヒットストップ-hitstop)
- [オブジェクトプール (Object Pooling)](#オブジェクトプール-object-pooling)
- [ステートマシン (State Machine)](#ステートマシン-state-machine)
- [可変ジャンプ高度 (Variable Jump Height)](#可変ジャンプ高度-variable-jump-height)
- [ジャンプ頂点重力補正 (Apex Gravity Modifier)](#ジャンプ頂点重力補正-apex-gravity-modifier)
- [コーナー補正 (Corner Correction)](#コーナー補正-corner-correction)
- [トラウマベース・カメラシェイク (Trauma-Based Screen Shake)](#トラウマベースカメラシェイク-trauma-based-screen-shake)
- [無敵フレーム (Invincibility Frames)](#無敵フレーム-invincibility-frames)
- [ヒットボックスとハートボックスの分離 (Hitbox & Hurtbox Separation)](#ヒットボックスとハートボックスの分離-hitbox-hurtbox-separation)
- [アニメーションキャンセル (Animation Canceling)](#アニメーションキャンセル-animation-canceling)
- [エンティティ・コンポーネント・システム（ECS） (Entity-Component-System (ECS))](#エンティティコンポーネントシステムecs-entity-component-system-ecs)
- [ビヘイビアツリー (Behavior Tree)](#ビヘイビアツリー-behavior-tree)
- [ユーティリティAI (Utility AI)](#ユーティリティai-utility-ai)
- [AIディレクター (AI Director)](#aiディレクター-ai-director)
- [入力・リプレイ向けコマンドパターン (Command Pattern for Input & Replays)](#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays)
- [カメラデッドゾーンとルックアヘッド (Camera Deadzone & Lookahead)](#カメラデッドゾーンとルックアヘッド-camera-deadzone-lookahead)
- [スプリングダンパー補間 (Spring-Damper Smoothing)](#スプリングダンパー補間-spring-damper-smoothing)
- [重み付きルートテーブルと天井システム (Weighted Loot Table & Pity System)](#重み付きルートテーブルと天井システム-weighted-loot-table-pity-system)

---

## コヨーテタイム (Coyote Time)

キャラクターが足場の端から離れた直後でも、わずかな猶予時間内であれば通常ジャンプを受け付けることで操作の納得感と快適さを高める技法。

![Coyote Time](../../../assets/diagrams/coyote-time.svg)

**プロンプト例:**

```text
プレイヤーコントローラーに120msのコヨーテタイム（Coyote Time）を追加してください。足場から離れた直後のジャンプ入力でも地上ジャンプを発動させ、着地時にタイマーをリセットしてください。
```

**タグ:** `game-dev` `game-feel` `platformer`

**関連用語:** [先行入力](./mechanics.md#先行入力-input-buffering) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## 先行入力 (Input Buffering)

着地直前や硬直終了間際など少し早く押されたボタン入力を一定時間保持し、行動可能になった瞬間に自動発動させる仕組み。

![Input Buffering](../../../assets/diagrams/input-buffering.svg)

**プロンプト例:**

```text
キャラクター移動スクリプトに150msのジャンプ先行入力（Input Buffering）を実装してください。着地直前に押されたジャンプ入力を保持し、着地フレームで即座にジャンプを実行してください。
```

**タグ:** `game-dev` `game-feel` `controls`

**関連用語:** [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## ヒットストップ (Hitstop)

攻撃がヒットした瞬間に数十ミリ秒だけ動きを止める演出で、攻撃の重みや爽快感、ヒットの視認性を高める技法。

**プロンプト例:**

```text
設定可能なヒットストップ（Hitstop）マネージャーを追加してください。強攻撃のヒット時に攻撃側と被弾側のアニメーションを60ms停止させつつ、カメラシェイクとヒットパーティクルは再生し続けてください。
```

**タグ:** `game-dev` `game-feel` `combat`

**関連用語:** [マイクロインタラクション](../ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## オブジェクトプール (Object Pooling)

弾丸やパーティクルなど頻繁に生成・破棄されるオブジェクトを事前に確保して再利用し、メモリ確保やGCスパイクによるフレーム落ちを防ぐ手法。

```mermaid
flowchart LR
  Pool["Pre-Allocated Pool"] -->|"Acquire (No GC)"| Active["Active Bullet"]
  Active -->|"On Hit / Expire"| Reset["Reset State"]
  Reset -->|"Return"| Pool
```

**プロンプト例:**

```text
弾丸スポーナーを汎用オブジェクトプール（Object Pooling）にリファクタリングしてください。100発分を事前生成し、衝突時は破棄せず非アクティブ化してプールへ戻してください。
```

**タグ:** `game-dev` `performance` `memory`

**関連用語:** [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [メモ化](../frontend/performance.md#メモ化-memoization) · [リスナー・購読のクリーンアップ](../frontend/performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling)

---

## ステートマシン (State Machine)

キャラクターの振る舞いを排他的な状態（待機・走行・ジャンプ・落下など）と明確な遷移ルールに整理し、複雑な真偽値フラグの絡み合いを防ぐ設計パターン。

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

**プロンプト例:**

```text
プレイヤー移動スクリプトのネストした真偽値フラグ（`isJumping`、`isDashing`、`isWallSliding`）を有限ステートマシン（State Machine）にリファクタリングし、各状態に `enter`・`update`・`exit` フックを持たせてください。
```

**タグ:** `game-dev` `architecture` `controls`

**関連用語:** [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time) · [先行入力](./mechanics.md#先行入力-input-buffering) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [モデルベース／ステートマシンテスト](../testing/boundary-and-contract-testing.md#モデルベースステートマシンテスト-model-based-state-machine-testing) · [型付きステートグラフ](../ai-engineering/agent-workflows.md#型付きステートグラフ-typed-state-graph)

---

## 可変ジャンプ高度 (Variable Jump Height)

ジャンプボタンを早く離した際に上昇速度を減衰または重力を強めることで、小ジャンプと大ジャンプを自在に制御できるようにする手法。

**プロンプト例:**

```text
プレイヤーコントローラーに可変ジャンプ高度（Variable Jump Height）を実装してください。上昇中（`velocity.y > 0`）にジャンプボタンを離したら、`velocity.y` に `0.5` を掛けて軌道をシャープに切り上げてくだい。
```

**タグ:** `game-dev` `game-feel` `platformer`

**関連用語:** [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time) · [先行入力](./mechanics.md#先行入力-input-buffering) · [ジャンプ頂点重力補正](./mechanics.md#ジャンプ頂点重力補正-apex-gravity-modifier)

---

## ジャンプ頂点重力補正 (Apex Gravity Modifier)

ジャンプの頂点付近だけ重力を弱めて滞空感と空中制御を高め、落下時は重力を強めて浮遊感を抑えるプラットフォーム向け調整技法。

**プロンプト例:**

```text
キャラクター物理にジャンプ頂点重力補正（Apex Gravity Modifier）を追加してください。`abs(velocity.y) < apexThreshold` の間は重力を `0.6x`・水平加速度を `1.2x` にし、落下中は重力を `1.6x` にしてください。
```

**タグ:** `game-dev` `game-feel` `platformer`

**関連用語:** [可変ジャンプ高度](./mechanics.md#可変ジャンプ高度-variable-jump-height) · [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time)

---

## コーナー補正 (Corner Correction)

ジャンプ上昇時に頭部の端数ピクセルだけが天井角に引っかかった場合、水平方向にわずかにずらして引っかかりを防ぐ操作補助技法。

**プロンプト例:**

```text
ジャンプコントローラーに天井のコーナー補正（Corner Correction）を追加してください。上昇中にコライダー上端の外側6ピクセルだけが角に当たった場合、垂直速度を0にせず横へスライドさせてください。
```

**タグ:** `game-dev` `game-feel` `platformer`

**関連用語:** [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time) · [可変ジャンプ高度](./mechanics.md#可変ジャンプ高度-variable-jump-height)

---

## トラウマベース・カメラシェイク (Trauma-Based Screen Shake)

時間経過で減衰する `[0, 1]` のトラウマ値の2乗・3乗とパーリンノイズでカメラの揺れ幅を制御し、連続ヒット時も破綻なく自然な振動を重ねる手法。

**プロンプト例:**

```text
トラウマベース・カメラシェイク（Trauma-Based Screen Shake）を実装してください。衝撃時に `addTrauma(amount)` で `[0, 1]` に加算し、線形減衰させながら `trauma * trauma` とパーリンノイズでオフセットと回転を算出してください。
```

**タグ:** `game-dev` `game-feel` `camera`

**関連用語:** [ヒットストップ](./mechanics.md#ヒットストップ-hitstop) · [スプリングダンパー補間](./mechanics.md#スプリングダンパー補間-spring-damper-smoothing) · [視差・モーション軽減対応（prefers-reduced-motion）](../frontend/accessibility-engineering.md#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation)

---

## 無敵フレーム (Invincibility Frames)

回避アクション中や被弾直後に一定時間ダメージ判定を無効化し、連続ヒットによるハメ防止とタイミング回避の爽快感を両立させる仕組み。

**プロンプト例:**

```text
HPと回避システムに無敵フレーム（Invincibility Frames）を追加してください。回避の有効フレーム中は0.35秒、被弾後は1.0秒の無敵時間を設け、12Hzの点滅表示中はダメージ判定を無視してください。
```

**タグ:** `game-dev` `game-feel` `combat`

**関連用語:** [ヒットボックスとハートボックスの分離](./mechanics.md#ヒットボックスとハートボックスの分離-hitbox-hurtbox-separation) · [ヒットストップ](./mechanics.md#ヒットストップ-hitstop) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## ヒットボックスとハートボックスの分離 (Hitbox & Hurtbox Separation)

攻撃判定（ヒットボックス）・被弾判定（ハートボックス）・地形移動用コライダーを分離し、アニメーションフレーム単位で制御することで公平で明快な戦闘判定を実現する設計。

![Hitbox & Hurtbox Separation](../../../assets/diagrams/hurtbox-and-hitbox.svg)

**プロンプト例:**

```text
近接戦闘をリファクタリングし、移動コライダー・ハートボックス・フレーム駆動のヒットボックスを分離してください。攻撃の有効フレーム中のみ武器のヒットボックスを有効化し、1回の振りにつき同一対象への多重ヒットを防いでください。
```

**タグ:** `game-dev` `combat` `collision`

**関連用語:** [無敵フレーム](./mechanics.md#無敵フレーム-invincibility-frames) · [ヒットストップ](./mechanics.md#ヒットストップ-hitstop) · [アニメーションキャンセル](./mechanics.md#アニメーションキャンセル-animation-canceling)

---

## アニメーションキャンセル (Animation Canceling)

攻撃の有効フレーム終了後の硬直（リカバリー）中に、回避・パリィ・コンボ入力でモーションを中断して次の行動へ移行できる応答性向上テクニック。

```mermaid
flowchart LR
  Startup["Startup Frames"] --> Active["Active Hit Frames"]
  Active --> Recovery["Recovery Frames"]
  Recovery -->|"Dash / Guard Input"| Cancel["Cancel Into Next Action Early"]
```

**プロンプト例:**

```text
各攻撃アニメーションを発生（`startup`）・持続（`active`）・硬直（`recovery`）の3区間に分け、先行入力された回避やコンボ入力で硬直フレームを即座にアニメーションキャンセルできるようにしてください。
```

**タグ:** `game-dev` `combat` `game-feel`

**関連用語:** [ヒットボックスとハートボックスの分離](./mechanics.md#ヒットボックスとハートボックスの分離-hitbox-hurtbox-separation) · [先行入力](./mechanics.md#先行入力-input-buffering) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## エンティティ・コンポーネント・システム（ECS） (Entity-Component-System (ECS))

深いクラス継承の代わりに、軽量なエンティティID・純粋なデータコンポーネント・一括処理システムへ分離し、柔軟な構成とキャッシュ効率を両立するアーキテクチャ。

```mermaid
flowchart LR
  E["Entity (ID #42)"] --> C1["Position Component"]
  E --> C2["Velocity Component"]
  Sys["Movement System"] -->|"Iterates Tightly Packed Arrays"| C1
  Sys --> C2
```

**プロンプト例:**

```text
シミュレーション層をエンティティ・コンポーネント・システム（ECS）で設計してください。`Position`・`Velocity`・`Health` を密な配列の純データとして保持し、`MovementSystem` と `DamageSystem` で対象アーキタイプを一括更新してください。
```

**タグ:** `game-dev` `architecture` `performance`

**関連用語:** [オブジェクトプール](./mechanics.md#オブジェクトプール-object-pooling) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## ビヘイビアツリー (Behavior Tree)

セレクター・シーケンス・デコレーターなどの制御ノードと、成功・失敗・実行中を返す葉ノードを階層的に組み合わせ、複雑なNPCのAIをモジュール化する設計手法。

```mermaid
flowchart TD
  Root["Selector (?)"] --> Seq["Sequence (->): Attack"]
  Root --> Patrol["Action: Patrol"]
  Seq --> Check["Condition: Enemy In Range?"]
  Seq --> Fire["Action: Shoot"]
```

**プロンプト例:**

```text
敵の巡回・追跡・視線判定付き攻撃・撤退を制御するため、`Selector`・`Sequence`・`Cooldown` デコレーターおよび `Blackboard` を備えた軽量なビヘイビアツリー（Behavior Tree）を実装してください。
```

**タグ:** `game-dev` `ai` `architecture`

**関連用語:** [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [ユーティリティAI](./mechanics.md#ユーティリティai-utility-ai)

---

## ユーティリティAI (Utility AI)

距離・HP・残弾などの状況変数を正規化した応答曲線で各行動候補のスコアを算出し、最も効用の高い行動を選ぶことで自然で状況適応的なNPC判断を実現する手法。

**プロンプト例:**

```text
ボスの固定分岐をユーティリティAI（Utility AI）に置き換えてください。`MeleeSlash`・`GapCloser`・`Heal`・`Retreat` を `[0, 1]` の応答曲線で評価し、行動の頻繁な切り替わりを防ぐヒステリシスも加えてください。
```

**タグ:** `game-dev` `ai` `architecture`

**関連用語:** [ビヘイビアツリー](./mechanics.md#ビヘイビアツリー-behavior-tree) · [AIディレクター](./mechanics.md#aiディレクター-ai-director)

---

## AIディレクター (AI Director)

プレイヤーのHP・撃破ペース・資源残量などの負荷指標を監視し、敵の出現強度や回復アイテムの供給を動的制御して緩急あるゲーム展開を維持するメタ制御システム。

**プロンプト例:**

```text
`BuildUp`・`Peak`・`Relax` のフェーズを持つAIディレクター（AI Director）を実装してください。プレイヤーの緊張度スコアに応じて敵スポーン予算と回復ドロップ率を動的に調整してください。
```

**タグ:** `game-dev` `ai` `pacing`

**関連用語:** [ユーティリティAI](./mechanics.md#ユーティリティai-utility-ai) · [重み付きルートテーブルと天井システム](./mechanics.md#重み付きルートテーブルと天井システム-weighted-loot-table-pity-system)

---

## 入力・リプレイ向けコマンドパターン (Command Pattern for Input & Replays)

プレイヤー操作を物理キーから分離したシリアライズ可能なコマンドオブジェクトとして表現し、キーコンフィグ・アンドゥ・AI制御・決定論的リプレイを統一的に実現する設計。

**プロンプト例:**

```text
プレイヤー入力をリファクタリングし、tick・アクションID・方向ベクトルを持つ不変の `InputCommand` をコマンドキューへ送る構造にして、通常操作・キー変更・決定論的リプレイを同一ループで扱えるようにしてください。
```

**タグ:** `game-dev` `architecture` `controls`

**関連用語:** [先行入力](./mechanics.md#先行入力-input-buffering) · [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [取り消し可能なアクション](../ui-ux/interaction-patterns.md#取り消し可能なアクション-undoable-action) · [イベントソーシング](../backend/system-architecture.md#イベントソーシング-event-sourcing)

---

## カメラデッドゾーンとルックアヘッド (Camera Deadzone & Lookahead)

中央のデッドゾーン内の微小移動ではカメラを動かさず酔いを抑えつつ、進行方向へ視界を先読みオフセットして前方の障害物や敵を視認しやすくするカメラ設計。

![Camera Deadzone & Lookahead](../../../assets/diagrams/camera-deadzone-and-lookahead.svg)

**プロンプト例:**

```text
設定可能な中央デッドゾーンと速度ベースの前方ルックアヘッドを備えた2D追従カメラを実装してください。急な切り返しでもカメラが跳ねないように滑らかに視界をシフトさせてください。
```

**タグ:** `game-dev` `camera` `game-feel`

**関連用語:** [スプリングダンパー補間](./mechanics.md#スプリングダンパー補間-spring-damper-smoothing) · [トラウマベース・カメラシェイク](./mechanics.md#トラウマベースカメラシェイク-trauma-based-screen-shake)

---

## スプリングダンパー補間 (Spring-Damper Smoothing)

フレームレート依存の単純な `lerp` ではなく臨界減衰・不足減衰のバネ方程式を用いることで、速度の連続性を保ちつつどのFPSでも同一のカメラ・UI追従挙動を実現する手法。

**プロンプト例:**

```text
フレームレート依存の `lerp(camPos, targetPos, 0.1)` を臨界減衰スプリングダンパー関数（`smoothDamp`）に置き換え、30・60・144 FPSのいずれでも同じ追従感になるようにしてください。
```

**タグ:** `game-dev` `camera` `game-feel`

**関連用語:** [カメラデッドゾーンとルックアヘッド](./mechanics.md#カメラデッドゾーンとルックアヘッド-camera-deadzone-lookahead) · [トラウマベース・カメラシェイク](./mechanics.md#トラウマベースカメラシェイク-trauma-based-screen-shake) · [モーションコレオグラフィ（動きの設計）](../ui-ux/information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography)

---

## 重み付きルートテーブルと天井システム (Weighted Loot Table & Pity System)

累積重みテーブルによる抽選に、連続ハズレ回数に応じてレア確率を段階的に引き上げる救済カウンター（天井）を組み合わせ、極端な下振れ体験を防ぐ設計。

**プロンプト例:**

```text
データ駆動の重み付きルートテーブルと永続化された天井カウンター（Pity System）を実装してください。レジェンダリーが5回連続で外れたら毎回重みを `+10%` 増加させ、10回目で確定ドロップしてカウンターをリセットしてください。
```

**タグ:** `game-dev` `economy` `progression`

**関連用語:** [AIディレクター](./mechanics.md#aiディレクター-ai-director) · [シード固定PRNG](../testing/test-doubles-and-isolation.md#シード固定prng-seeded-prng) · [暗号論的擬似乱数生成器（CSPRNG）](../security/cryptography-and-secrets.md#暗号論的擬似乱数生成器csprng-cryptographically-secure-prng-csprng)
