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

---

## コヨーテタイム (Coyote Time)

キャラクターが足場の端から離れた直後でも、わずかな猶予時間内であれば通常ジャンプを受け付けることで操作の納得感と快適さを高める技法。

**プロンプト例:**

```text
プレイヤーコントローラーに120msのコヨーテタイム（Coyote Time）を追加してください。足場から離れた直後のジャンプ入力でも地上ジャンプを発動させ、着地時にタイマーをリセットしてください。
```

**タグ:** `game-dev` `game-feel` `platformer`

**関連用語:** [先行入力](./mechanics.md#先行入力-input-buffering) · [ステートマシン](./mechanics.md#ステートマシン-state-machine)

---

## 先行入力 (Input Buffering)

着地直前や硬直終了間際など少し早く押されたボタン入力を一定時間保持し、行動可能になった瞬間に自動発動させる仕組み。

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

**プロンプト例:**

```text
弾丸スポーナーを汎用オブジェクトプール（Object Pooling）にリファクタリングしてください。100発分を事前生成し、衝突時は破棄せず非アクティブ化してプールへ戻してください。
```

**タグ:** `game-dev` `performance` `memory`

**関連用語:** [ステートマシン](./mechanics.md#ステートマシン-state-machine) · [メモ化](../frontend/performance.md#メモ化-memoization)

---

## ステートマシン (State Machine)

キャラクターの振る舞いを排他的な状態（待機・走行・ジャンプ・落下など）と明確な遷移ルールに整理し、複雑な真偽値フラグの絡み合いを防ぐ設計パターン。

**プロンプト例:**

```text
プレイヤー移動スクリプトのネストした真偽値フラグ（`isJumping`、`isDashing`、`isWallSliding`）を有限ステートマシン（State Machine）にリファクタリングし、各状態に `enter`・`update`・`exit` フックを持たせてください。
```

**タグ:** `game-dev` `architecture` `controls`

**関連用語:** [コヨーテタイム](./mechanics.md#コヨーテタイム-coyote-time) · [先行入力](./mechanics.md#先行入力-input-buffering)
