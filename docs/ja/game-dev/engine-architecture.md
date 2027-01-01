---
title: "ゲームエンジン設計とデータ指向パターン"
domain: game-dev
topic: engine-architecture
lang: ja
tags:
  - game-dev
  - engine-architecture
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/game-dev/engine-architecture.md) | [繁體中文](../../zh-Hant/game-dev/engine-architecture.md) | **日本語**

# ゲームエンジン設計とデータ指向パターン

> **ゲーム開発** — ゲームプレイサブシステムの疎結合化、更新順序バグの排除、キャッシュ効率に優れたメモリ配置によって毎フレームのCPU負荷を安定させる設計パターン。

## このページの用語

- [階層型ステートマシン（HSM） (Hierarchical State Machine (HSM))](#階層型ステートマシンhsm-hierarchical-state-machine-hsm)
- [プッシュダウンオートマトン（ステートスタック） (Pushdown Automaton (State Stack))](#プッシュダウンオートマトンステートスタック-pushdown-automaton-state-stack)
- [ダブルバッファ・シミュレーション状態 (Double-Buffered Simulation State)](#ダブルバッファシミュレーション状態-double-buffered-simulation-state)
- [リングバッファ・イベントキューと統合（Coalescing） (Ring-Buffer Event Queue & Coalescing)](#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing)
- [タイプオブジェクト・パターン（データ駆動アーキタイプ） (Type Object Pattern (Data-Driven Archetypes))](#タイプオブジェクトパターンデータ駆動アーキタイプ-type-object-pattern-data-driven-archetypes)
- [サブクラスサンドボックス・パターン (Subclass Sandbox Pattern)](#サブクラスサンドボックスパターン-subclass-sandbox-pattern)
- [ゲームプレイ・バイトコードVM (Gameplay Bytecode VM)](#ゲームプレイバイトコードvm-gameplay-bytecode-vm)
- [フライウェイト（固有状態と外部状態の分離） (Flyweight Intrinsic/Extrinsic Split)](#フライウェイト固有状態と外部状態の分離-flyweight-intrinsicextrinsic-split)
- [ホット／コールドデータ分離 (Hot/Cold Data Splitting)](#ホットコールドデータ分離-hotcold-data-splitting)
- [密配列とスワップ＆ポップ削除 (Contiguous Packed Array (Swap-and-Pop))](#密配列とスワップポップ削除-contiguous-packed-array-swap-and-pop)
- [侵入型フリーリスト（インプレース回収） (Intrusive Free List (In-Place Pool Recycling))](#侵入型フリーリストインプレース回収-intrusive-free-list-in-place-pool-recycling)
- [サービスロケータとNullサービス (Service Locator with Null Service)](#サービスロケータとnullサービス-service-locator-with-null-service)

---

## 階層型ステートマシン（HSM） (Hierarchical State Machine (HSM))

状態を親（スーパーステート）と子（サブステート）の階層で構造化し、`Grounded` 状態共通のジャンプや被弾遷移などを親状態に集約することで、状態爆発と遷移ロジックの重複を防ぐ設計。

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

**プロンプト例:**

```text
プレイヤーのフラットなFSMを階層型ステートマシン（HSM）へリファクタリングしてください。`Idle`・`Run`・`Crouch` を `Grounded` 親状態の下にまとめ、未処理イベントを親へバブリングさせて `Jump` と `Fall` 遷移を一箇所で処理してください。
```

**タグ:** `game-dev` `architecture` `state`

**関連用語:** [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [プッシュダウンオートマトン（ステートスタック）](./engine-architecture.md#プッシュダウンオートマトンステートスタック-pushdown-automaton-state-stack) · [ビヘイビアツリー](./mechanics.md#ビヘイビアツリー-behavior-tree) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [モデルベース／ステートマシンテスト](../testing/boundary-and-contract-testing.md#モデルベースステートマシンテスト-model-based-state-machine-testing)

---

## プッシュダウンオートマトン（ステートスタック） (Pushdown Automaton (State Stack))

有限状態機械にLIFOスタックを組み合わせ、ポーズメニュー・ダイアログ・怯みなどの一時的な割り込み状態を積んで処理し、終了時にポップして直前の状態へ正確に復帰させる設計。

```mermaid
flowchart LR
  S1["Stack: [Gameplay]"] -->|"Push Pause"| S2["Stack: [Gameplay, Pause]"]
  S2 -->|"Push Settings"| S3["Stack: [Gameplay, Pause, Settings]"]
  S3 -->|"Pop"| S2
```

**プロンプト例:**

```text
ゲームのUI・画面遷移にプッシュダウンオートマトン（ステートスタック）を実装してください。`Gameplay` の上に `PauseMenu`、`SettingsModal` を順にプッシュし、入力は最上位状態のみへ転送しつつ下層状態の描画有無を切り替えられるようにしてください。
```

**タグ:** `game-dev` `architecture` `state`

**関連用語:** [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [階層型ステートマシン（HSM）](./engine-architecture.md#階層型ステートマシンhsm-hierarchical-state-machine-hsm) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [ハブ＆スポーク型ナビゲーション](../ui-ux/information-architecture-and-systems.md#ハブスポーク型ナビゲーション-hub-and-spoke-navigation)

---

## ダブルバッファ・シミュレーション状態 (Double-Buffered Simulation State)

シミュレーション更新中に読み取り専用の `current` と書き込み専用の `next` バッファを分離し、ティック末尾で一括スワップすることで、エンティティの更新順序による結果の偏りを完全に排除する手法。

```mermaid
flowchart LR
  Read["Current Buffer (Read-Only)"] --> Sim["Simulation Step"]
  Sim --> Write["Next Buffer (Write)"]
  Write -->|"Swap Buffers at Frame End"| Read
```

**プロンプト例:**

```text
AIやセルオートマトンの更新順序依存バグを解消するため、グリッド状態をダブルバッファ化してください。近傍参照は必ず `currentBuffer` から読み、結果は `nextBuffer` へ書き込んで全更新完了後に参照をスワップしてください。
```

**タグ:** `game-dev` `architecture` `simulation`

**関連用語:** [暗黙の更新順序結合（スクリプト実行レース）](./failure-modes.md#暗黙の更新順序結合スクリプト実行レース-implicit-update-order-coupling-script-execution-race) · [スワップチェーンバッファリングとフレームペーシング](./rendering.md#スワップチェーンバッファリングとフレームペーシング-swapchain-buffering-frame-pacing) · [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [CQRS（コマンドクエリ責務分離）](../backend/system-architecture.md#cqrsコマンドクエリ責務分離-cqrs-command-query-responsibility-segregation)

---

## リングバッファ・イベントキューと統合（Coalescing） (Ring-Buffer Event Queue & Coalescing)

固定長循環配列と先頭・末尾インデックスでイベント発行と処理をゼロアロケーションで疎結合化し、同一フレーム内の重複イベント（同時ヒット音など）をディスパッチ前に1件へ統合するパターン。

**プロンプト例:**

```text
オーディオサブシステム向けにゼロアロケーションのリングバッファ・イベントキューを実装してください。`head`/`tail` インデックスで循環管理し、未処理の重複 `PlaySound(clipId)` は最大音量を採用して1件に統合してください。
```

**タグ:** `game-dev` `architecture` `performance`

**関連用語:** [毎フレームGCアロケーションによるスパイク](./failure-modes.md#毎フレームgcアロケーションによるスパイク-per-frame-garbage-collection-gc-stutter) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [オブジェクトプール](./mechanics.md#オブジェクトプール-object-pooling) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure) · [キューベース負荷平準化パターン（Queue-Based Load Leveling）](../backend/concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern)

---

## タイプオブジェクト・パターン（データ駆動アーキタイプ） (Type Object Pattern (Data-Driven Archetypes))

深いクラス継承（`FireGoblin extends Goblin` など）の代わりに、単一の実行時クラスがデータ定義のアーキタイプ（`Breed` 等）を参照する構造とし、コード再コンパイルなしでJSON等から新種別を追加・ホットリロードできるようにする設計。

**プロンプト例:**

```text
ハードコードされた敵クラスの継承階層をタイプオブジェクト・パターンへ置き換えてください。単一の `Enemy` クラスがJSONから読み込んだ不変の `EnemyBreed` を参照し、`parentBreed` による差分継承をサポートしてください。
```

**タグ:** `game-dev` `architecture` `data-driven`

**関連用語:** [エンティティ・コンポーネント・システム（ECS）](./mechanics.md#エンティティコンポーネントシステムecs-entity-component-system-ecs) · [フライウェイト（固有状態と外部状態の分離）](./engine-architecture.md#フライウェイト固有状態と外部状態の分離-flyweight-intrinsicextrinsic-split) · [サブクラスサンドボックス・パターン](./engine-architecture.md#サブクラスサンドボックスパターン-subclass-sandbox-pattern)

---

## サブクラスサンドボックス・パターン (Subclass Sandbox Pattern)

基底クラスに厳選された `protected` 操作群（`playSound`・`spawnVfx`・`applyImpulse` など）を提供し、多数のスキルや行動サブクラスが単一の `activate()` 実装だけで完結するようにしてエンジン全体との密結合を防ぐ設計。

**プロンプト例:**

```text
25種類のスキルクラスをサブクラスサンドボックス・パターンへリファクタリングしてください。`AbilityBase` にサブシステム参照を集約し、`protected` な操作メソッドのみを公開してサブクラスからグローバルマネージャへの直接依存を排除してください。
```

**タグ:** `game-dev` `architecture` `decoupling`

**関連用語:** [タイプオブジェクト・パターン（データ駆動アーキタイプ）](./engine-architecture.md#タイプオブジェクトパターンデータ駆動アーキタイプ-type-object-pattern-data-driven-archetypes) · [サービスロケータとNullサービス](./engine-architecture.md#サービスロケータとnullサービス-service-locator-with-null-service) · [ゲームプレイ・バイトコードVM](./engine-architecture.md#ゲームプレイバイトコードvm-gameplay-bytecode-vm) · [テスト専用サブクラス](../testing/test-doubles-and-isolation.md#テスト専用サブクラス-test-specific-subclass)

---

## ゲームプレイ・バイトコードVM (Gameplay Bytecode VM)

魔法・カード効果・MOD向けAI挙動をコンパクトなスタック型バイトコード命令列として表現し、実行命令数上限付きのエンジン内仮想マシンで解釈することで、安全なサンドボックス化・ホットリロード・決定論的シリアライズを実現する設計。

**プロンプト例:**

```text
カード効果用の最小スタック型バイトコードVMを実装してください。`PUSH_CONST`・`GET_STAT`・`ADD`・`DEAL_DAMAGE`・`BRANCH_IF_ZERO` 命令を定義し、無限ループMODを防ぐため `MAX_INSTRUCTIONS_PER_CAST = 256` の上限を設けてください。
```

**タグ:** `game-dev` `architecture` `scripting`

**関連用語:** [サブクラスサンドボックス・パターン](./engine-architecture.md#サブクラスサンドボックスパターン-subclass-sandbox-pattern) · [タイプオブジェクト・パターン（データ駆動アーキタイプ）](./engine-architecture.md#タイプオブジェクトパターンデータ駆動アーキタイプ-type-object-pattern-data-driven-archetypes) · [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [信頼できないコードのサンドボックス実行](../security/hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [プログラマティックツール呼び出し（Programmatic Tool Calling）](../ai-engineering/agent-workflows.md#プログラマティックツール呼び出しprogrammatic-tool-calling-programmatic-tool-calling)

---

## フライウェイト（固有状態と外部状態の分離） (Flyweight Intrinsic/Extrinsic Split)

メモリ消費の大きい不変の共有データ（メッシュ・テクスチャ・地形コスト＝固有状態）と、個体ごとの軽量な文脈データ（座標・色味・耐久値＝外部状態）を分離し、数十万単位のタイルやプロップを省メモリで扱う手法。

**プロンプト例:**

```text
512x512のタイルマップをフライウェイトパターンで最適化してください。共有の `TerrainType`（UV・摩擦・通行可否）を不変の固有データとして定義し、各セルは `uint8` インデックスと最小限の外部状態のみ保持してください。
```

**タグ:** `game-dev` `memory` `performance`

**関連用語:** [タイプオブジェクト・パターン（データ駆動アーキタイプ）](./engine-architecture.md#タイプオブジェクトパターンデータ駆動アーキタイプ-type-object-pattern-data-driven-archetypes) · [ドローコールバッチングとGPUインスタンシング](./rendering.md#ドローコールバッチングとgpuインスタンシング-draw-call-batching-gpu-instancing) · [配列の構造体（SoA）](./rendering.md#配列の構造体soa-structure-of-arrays-soa)

---

## ホット／コールドデータ分離 (Hot/Cold Data Splitting)

毎フレーム参照される高頻度フィールド（位置・速度・フラグ）を密に詰めた「ホット」構造体と、滅多に触れないメタデータ（表示名・説明文・ドロップ表）の「コールド」領域に分離し、CPUキャッシュラインの汚染を防ぐ最適化。

**プロンプト例:**

```text
`NpcActor` にホット／コールドデータ分離を適用してください。60Hz更新で読む `pos`・`vel`・`hp`・`stateFlags` を32バイト単位の連続ホット配列にまとめ、`displayName` や `lootTable` はID参照のコールドテーブルへ分離してください。
```

**タグ:** `game-dev` `performance` `memory`

**関連用語:** [配列の構造体（SoA）](./rendering.md#配列の構造体soa-structure-of-arrays-soa) · [密配列とスワップ＆ポップ削除](./engine-architecture.md#密配列とスワップポップ削除-contiguous-packed-array-swap-and-pop) · [フレーム予算とフレームグラフプロファイリング](./rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling) · [カバリングインデックス（Index-Only Scan）](../backend/database-modeling.md#カバリングインデックスindex-only-scan-covering-index-index-only-scan)

---

## 密配列とスワップ＆ポップ削除 (Contiguous Packed Array (Swap-and-Pop))

アクティブな要素を常に `[0 .. activeCount - 1]` に隙間なく詰め、削除時は末尾のアクティブ要素を空きスロットへ上書き移動して `activeCount` を減らすことで、`O(1)` 削除と `if (isActive)` 分岐の排除を両立するデータ構造。

**プロンプト例:**

```text
パーティクル配列をスワップ＆ポップ方式の密配列へリファクタリングしてください。更新ループは `0 .. activeCount - 1` を分岐なしで走査し、寿命切れの要素は `particles[activeCount - 1]` で上書きして `activeCount` をデクリメントしてください。
```

**タグ:** `game-dev` `performance` `memory`

**関連用語:** [ホット／コールドデータ分離](./engine-architecture.md#ホットコールドデータ分離-hotcold-data-splitting) · [配列の構造体（SoA）](./rendering.md#配列の構造体soa-structure-of-arrays-soa) · [侵入型フリーリスト（インプレース回収）](./engine-architecture.md#侵入型フリーリストインプレース回収-intrusive-free-list-in-place-pool-recycling)

---

## 侵入型フリーリスト（インプレース回収） (Intrusive Free List (In-Place Pool Recycling))

オブジェクトプール内の未使用スロット自身のメモリ領域（共用体や次インデックス）を使って空きスロットの単方向リストを構成し、追加メモリなし・線形探索なしの `O(1)` で確保と返却を行う手法。

**プロンプト例:**

```text
固定サイズの弾丸オブジェクトプールに侵入型フリーリストを導入してください。非アクティブスロット内に `nextFreeIndex` を保持し、`firstFree` 先頭インデックス経由で確保・返却を完全 `O(1)` 化してください。
```

**タグ:** `game-dev` `memory` `performance`

**関連用語:** [オブジェクトプール](./mechanics.md#オブジェクトプール-object-pooling) · [密配列とスワップ＆ポップ削除](./engine-architecture.md#密配列とスワップポップ削除-contiguous-packed-array-swap-and-pop) · [毎フレームGCアロケーションによるスパイク](./failure-modes.md#毎フレームgcアロケーションによるスパイク-per-frame-garbage-collection-gc-stutter)

---

## サービスロケータとNullサービス (Service Locator with Null Service)

オーディオや解析などのエンジン機能へ抽象インターフェース経由でアクセスする窓口を用意し、初期値に何もしないNullサービスを登録することで、呼び出し側のnullチェックを排除しつつヘッドレス実行やログ用デコレータ差し替えを容易にする設計。

**プロンプト例:**

```text
`AudioManager.instance` の直接参照を `ServiceLocator<IAudioService>` に置き換えてください。初期登録を `NullAudioService` とし、デバッグビルド時のみ呼び出し側を変えずに `LoggedAudioDecorator` でラップできるようにしてください。
```

**タグ:** `game-dev` `architecture` `decoupling`

**関連用語:** [サブクラスサンドボックス・パターン](./engine-architecture.md#サブクラスサンドボックスパターン-subclass-sandbox-pattern) · [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [リングバッファ・イベントキューと統合（Coalescing）](./engine-architecture.md#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing) · [テストシーム（継ぎ目）](../testing/test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam) · [ダミーオブジェクト](../testing/test-doubles-and-isolation.md#ダミーオブジェクト-dummy-object) · [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](../backend/system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters)
