---
title: "テストのエッジケース・失敗モード・アンチパターン"
domain: testing
topic: failure-modes-and-anti-patterns
lang: ja
tags:
  - testing
  - failure-modes-and-anti-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/testing/failure-modes-and-anti-patterns.md) | [繁體中文](../../zh-Hant/testing/failure-modes-and-anti-patterns.md) | **日本語**

# テストのエッジケース・失敗モード・アンチパターン

> **テスト** — テストスイートの信頼性を静かに損ない「偽のグリーンビルド」を生むテストスメル、非同期・時刻の失敗モード、微妙なエッジケースの罠を言語化した用語集。

## このページの用語

- [トートロジーテスト（鏡像アサーション） (Tautological Test (Mirror Assertion))](#トートロジーテスト鏡像アサーション-tautological-test-mirror-assertion)
- [条件分岐テストロジック (Conditional Test Logic)](#条件分岐テストロジック-conditional-test-logic)
- [ミステリーゲスト・アンチパターン (Mystery Guest Anti-Pattern)](#ミステリーゲストアンチパターン-mystery-guest-anti-pattern)
- [イーガーテスト（詰め込みテスト） (Eager Test (Kitchen-Sink Test))](#イーガーテスト詰め込みテスト-eager-test-kitchen-sink-test)
- [アサーション不在テスト（カバレッジ稼ぎ） (Assertion-Free Test (Coverage Theater))](#アサーション不在テストカバレッジ稼ぎ-assertion-free-test-coverage-theater)
- [例外テストのサイレントパス (Silent Exception-Test Pass)](#例外テストのサイレントパス-silent-exception-test-pass)
- [実装詳細への結合 (Implementation-Detail Coupling)](#実装詳細への結合-implementation-detail-coupling)
- [アイスクリームコーン・アンチパターン (Ice-Cream Cone Anti-Pattern)](#アイスクリームコーンアンチパターン-ice-cream-cone-anti-pattern)
- [スナップショットの形骸化（盲目更新） (Snapshot Rubber-Stamping)](#スナップショットの形骸化盲目更新-snapshot-rubber-stamping)
- [テスト専用プロダクションフック (Test-Only Production Hooks)](#テスト専用プロダクションフック-test-only-production-hooks)
- [スリープ依存同期アンチパターン (Sleep-Based Synchronization)](#スリープ依存同期アンチパターン-sleep-based-synchronization)
- [未待機非同期・オープンハンドルリーク (Unawaited Async & Open-Handle Leak)](#未待機非同期オープンハンドルリーク-unawaited-async-open-handle-leak)
- [フェイクタイマー・マイクロタスクデッドロック (Fake-Timer Microtask Deadlock)](#フェイクタイマーマイクロタスクデッドロック-fake-timer-microtask-deadlock)
- [フレーキーリトライ隠蔽 (Flaky Retry Masking)](#フレーキーリトライ隠蔽-flaky-retry-masking)
- [時刻・カレンダー境界フレーク (Clock & Calendar Boundary Flakiness)](#時刻カレンダー境界フレーク-clock-calendar-boundary-flakiness)
- [浮動小数点厳密比較の罠 (Floating-Point Equality Trap)](#浮動小数点厳密比較の罠-floating-point-equality-trap)
- [Unicode・ロケール境界テスト (Unicode & Locale Edge-Case Testing)](#unicodeロケール境界テスト-unicode-locale-edge-case-testing)
- [テストDB方言ギャップ (Test-DB Dialect Parity Gap)](#テストdb方言ギャップ-test-db-dialect-parity-gap)
- [脆いテスト（フラジャイルテスト） (Fragile Test)](#脆いテストフラジャイルテスト-fragile-test)
- [過敏な等価検証（センシティブ・イクオリティ） (Sensitive Equality)](#過敏な等価検証センシティブイクオリティ-sensitive-equality)
- [汎用フィクスチャ（肥大セットアップ） (General Fixture)](#汎用フィクスチャ肥大セットアップ-general-fixture)
- [連鎖テスト（テスト間依存） (Chained Tests (Interacting Tests))](#連鎖テストテスト間依存-chained-tests-interacting-tests)
- [バックドア操作（テストデータ直接操作） (Back Door Manipulation)](#バックドア操作テストデータ直接操作-back-door-manipulation)
- [テスト実行競合（テストラン・ウォー） (Test Run War)](#テスト実行競合テストランウォー-test-run-war)

---

## トートロジーテスト（鏡像アサーション） (Tautological Test (Mirror Assertion))

テストのアサーション内で本番ロジックをそのまま再実装したり、設定したモックの戻り値をそのまま検証したりして、仕様違反が起きても必ずパスしてしまうアンチパターン。

**プロンプト例:**

```text
`pricing.spec.ts` から `calculateDiscount()` の計算式を複製して期待値を作っているトートロジーテスト（Tautological Test）を洗い出し、具体的なドメイン実例と不変条件のアサーションへ書き換えてください。
```

**タグ:** `testing` `anti-pattern` `assertion-quality`

**関連用語:** [テストオラクル設計](./reliability-and-test-quality.md#テストオラクル設計-test-oracle-design) · [ミューテーションテスト](./boundary-and-contract-testing.md#ミューテーションテスト-mutation-testing) · [アサーション不在テスト（カバレッジ稼ぎ）](./failure-modes-and-anti-patterns.md#アサーション不在テストカバレッジ稼ぎ-assertion-free-test-coverage-theater) · [過剰モック（モック起因の脆さ）](./test-doubles-and-isolation.md#過剰モックモック起因の脆さ-over-mocking-mock-induced-fragility) · [プロンプト過学習と評価データ汚染](../ai-engineering/failure-modes-and-anti-patterns.md#プロンプト過学習と評価データ汚染-prompt-overfitting-eval-contamination)

---

## 条件分岐テストロジック (Conditional Test Logic)

テスト本体に `if`/`else` や `switch`、条件付きループを持ち込むことで実行時状態によりアサーションが暗黙にスキップされ、テスト自体にバグが潜むアンチパターン。

**プロンプト例:**

```text
`search.spec.ts` 内の条件分岐テストロジック（`if (items.length > 0)` や `switch` によるアサーション分岐）を排除し、決定的な個別テストケースまたはテーブル駆動テストへ分割してください。
```

**タグ:** `testing` `anti-pattern` `determinism`

**関連用語:** [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing) · [例外テストのサイレントパス](./failure-modes-and-anti-patterns.md#例外テストのサイレントパス-silent-exception-test-pass) · [Arrange-Act-Assert（AAAパターン）](./test-architecture.md#arrange-act-assertaaaパターン-arrange-act-assert-aaa)

---

## ミステリーゲスト・アンチパターン (Mystery Guest Anti-Pattern)

テストの期待結果が外部ファイルや共有シードSQL、離れたセットアップ処理に暗黙依存しており、テスト本文だけ読んでも因果関係が追えないテストスメル。

**プロンプト例:**

```text
`invoice-export.spec.ts` のミステリーゲスト・アンチパターン（Mystery Guest）を解消してください。共有の `fixtures/seed-db.sql` 依存をやめ、アサーションの根拠となる非課税顧客フィールドをインラインの `InvoiceBuilder` で明示してください。
```

**タグ:** `testing` `anti-pattern` `readability`

**関連用語:** [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test)

---

## イーガーテスト（詰め込みテスト） (Eager Test (Kitchen-Sink Test))

1つのテストケース内で無関係な複数機能やライフサイクル遷移を連続検証するアンチパターン。前半の失敗が後続のリグレッションを覆い隠し、壊れた要件の特定を困難にする。

**プロンプト例:**

```text
`account.spec.ts` の180行に及ぶイーガーテスト（Eager Test）`testUserLifecycle` を、独立したフィクスチャで新規登録・メール認証・権限昇格・アカウント停止を個別に検証するテストへ分割してください。
```

**タグ:** `testing` `anti-pattern` `maintainability`

**関連用語:** [アサーションルーレット](./reliability-and-test-quality.md#アサーションルーレット-assertion-roulette) · [Arrange-Act-Assert（AAAパターン）](./test-architecture.md#arrange-act-assertaaaパターン-arrange-act-assert-aaa) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing)

---

## アサーション不在テスト（カバレッジ稼ぎ） (Assertion-Free Test (Coverage Theater))

戻り値・状態変化・副作用を一切検証せず（あるいは例外が出ないことだけ確認し）、行・分岐カバレッジの数値だけを水増しして偽の安心感を生むテスト。

**プロンプト例:**

```text
`tests/services/` からアサーション不在テスト（Assertion-Free Test）や `expect(() => fn()).not.toThrow()` のみのテストを抽出し、具体的な戻り値・永続化状態・発行イベントを検証するよう強化してください。
```

**タグ:** `testing` `anti-pattern` `coverage`

**関連用語:** [ミューテーションテスト](./boundary-and-contract-testing.md#ミューテーションテスト-mutation-testing) · [ブランチ／条件カバレッジ](./reliability-and-test-quality.md#ブランチ条件カバレッジ-branch-condition-coverage) · [トートロジーテスト（鏡像アサーション）](./failure-modes-and-anti-patterns.md#トートロジーテスト鏡像アサーション-tautological-test-mirror-assertion)

---

## 例外テストのサイレントパス (Silent Exception-Test Pass)

`try { await fn(); } catch (err) { expect(err)... }` の形式でエラーを検証した際に `fn()` が成功しても失敗させないため、エラー検証が壊れてもテストが黙ってグリーンになる失敗モード。

**プロンプト例:**

```text
`auth.spec.ts` の `try/catch` による例外検証をすべて `await expect(login(badCreds)).rejects.toThrow(InvalidCredentialsError)` に置き換え、例外が投げられなかった場合にサイレントパス（Silent Exception-Test Pass）しないようにしてください。
```

**タグ:** `testing` `failure-mode` `error-handling`

**関連用語:** [条件分岐テストロジック](./failure-modes-and-anti-patterns.md#条件分岐テストロジック-conditional-test-logic) · [アサーション不在テスト（カバレッジ稼ぎ）](./failure-modes-and-anti-patterns.md#アサーション不在テストカバレッジ稼ぎ-assertion-free-test-coverage-theater) · [未待機非同期・オープンハンドルリーク](./failure-modes-and-anti-patterns.md#未待機非同期オープンハンドルリーク-unawaited-async-open-handle-leak)

---

## 実装詳細への結合 (Implementation-Detail Coupling)

公開された観測可能な振る舞いではなく、privateメソッド・内部状態フィールド・CSSクラス名・厳密な呼び出し順を検証してしまい、安全なリファクタリングで大量のテストが壊れるアンチパターン。

**プロンプト例:**

```text
`CheckoutForm.spec.tsx` の実装詳細への結合（Implementation-Detail Coupling）を解消してください。`.btn-primary-v2` の参照や内部Hook状態の検査をやめ、アクセシブルなロール・ラベル・送信ペイロードで検証してください。
```

**タグ:** `testing` `anti-pattern` `refactoring`

**関連用語:** [過剰モック（モック起因の脆さ）](./test-doubles-and-isolation.md#過剰モックモック起因の脆さ-over-mocking-mock-induced-fragility) · [協調的単体テスト（Sociable Unit Test）](./test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [ページオブジェクトモデル（POM）](./test-architecture.md#ページオブジェクトモデルpom-page-object-model-pom) · [アクセシブルネームの設計](../frontend/accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation)

---

## アイスクリームコーン・アンチパターン (Ice-Cream Cone Anti-Pattern)

遅くて壊れやすいE2Eブラウザテストと手動QAに比重が偏り、高速な単体・統合テスト層が薄い逆三角形のテスト構成。CIの遅延とフレーク増大を招く。

**プロンプト例:**

```text
Playwrightスイートにアイスクリームコーン・アンチパターン（Ice-Cream Cone Anti-Pattern）が起きていないか監査し、フルブラウザ経由でしか検証していないバリデーションや料金計算ルールを高速な統合・単体テストへ押し下げてください。
```

**タグ:** `testing` `anti-pattern` `architecture`

**関連用語:** [テスティングトロフィー](./test-architecture.md#テスティングトロフィー-testing-trophy) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [並列テストシャーディング](./reliability-and-test-quality.md#並列テストシャーディング-parallel-test-sharding) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates)

---

## スナップショットの形骸化（盲目更新） (Snapshot Rubber-Stamping)

肥大化したノイジーな構造スナップショットが無関係な変更のたびに失敗し、開発者が差分を読まずに `--update-snapshots` を実行してリグレッションを承認してしまうアンチパターン。

**プロンプト例:**

```text
`Dashboard.spec.tsx` のスナップショット形骸化（Snapshot Rubber-Stamping）を解消するため、900行のDOM全体スナップショットを削除し、KPI値・エラーバナー・空状態を対象とした明示的なアサーションへ置き換えてください。
```

**タグ:** `testing` `anti-pattern` `snapshot`

**関連用語:** [構造スナップショットテスト](./boundary-and-contract-testing.md#構造スナップショットテスト-structural-snapshot-testing) · [承認テスト（Approval Testing）](./test-architecture.md#承認テストapproval-testing-approval-testing) · [ビジュアルリグレッションテスト](./boundary-and-contract-testing.md#ビジュアルリグレッションテスト-visual-regression-testing)

---

## テスト専用プロダクションフック (Test-Only Production Hooks)

本番コード内に `NODE_ENV === 'test'` 分岐やテスト専用リセットAPI・publicセッターを埋め込むアンチパターン。本番とテストの挙動乖離やセキュリティリスクを生む。

**プロンプト例:**

```text
`rateLimiter.ts` から `if (process.env.NODE_ENV === 'test')` の分岐と `resetCacheForTests()` などのテスト専用プロダクションフック（Test-Only Production Hooks）を削除し、コンストラクタでの依存性注入シームに置き換えてください。
```

**タグ:** `testing` `anti-pattern` `architecture`

**関連用語:** [テストシーム（継ぎ目）](./test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [インメモリフェイク](./test-doubles-and-isolation.md#インメモリフェイク-in-memory-fake) · [フィーチャーフラグ](../devops/deployment-and-release.md#フィーチャーフラグ-feature-flags)

---

## スリープ依存同期アンチパターン (Sleep-Based Synchronization)

非同期処理の完了待ちに固定の `sleep(500)` や `waitForTimeout()` を埋め込むアンチパターン。高速環境ではCI時間を浪費し、高負荷環境では依然としてフレーキーに失敗する。

**プロンプト例:**

```text
`notifications.e2e.ts` から固定の `page.waitForTimeout()` と `setTimeout` によるスリープ依存同期（Sleep-Based Synchronization）をすべて排除し、イベント駆動待機またはトースト要素への有界非同期ポーリングアサーションへ書き換えてください。
```

**タグ:** `testing` `anti-pattern` `flakiness`

**関連用語:** [非同期ポーリングアサーション](./test-doubles-and-isolation.md#非同期ポーリングアサーション-async-polling-assertion-awaitility) · [フェイククロック／決定論的時刻制御](./test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [フレーキーテスト隔離（Quarantine）](./reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine)

---

## 未待機非同期・オープンハンドルリーク (Unawaited Async & Open-Handle Leak)

テスト終了後に未 `await` のPromise、未解除の `setInterval`、未クローズのソケットやコネクションプールが残留し、別テストへのアサーション汚染やCIワーカーのハングを引き起こす失敗モード。

**プロンプト例:**

```text
`worker-queue.spec.ts` でJestがオープンハンドルリーク（Unawaited Async & Open-Handle Leak）を警告する原因を特定し、すべてのバックグラウンドポーリング・Redisクライアント・未完了Promiseを `afterEach` で確実に待機・クローズさせてください。
```

**タグ:** `testing` `failure-mode` `async`

**関連用語:** [共有可変状態のリーク](./test-doubles-and-isolation.md#共有可変状態のリーク-shared-mutable-state-leakage) · [メモリ／リソースリークテスト](./reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [例外テストのサイレントパス](./failure-modes-and-anti-patterns.md#例外テストのサイレントパス-silent-exception-test-pass) · [リスナー・購読のクリーンアップ](../frontend/performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [構造化同時実行（Structured Concurrency）](../backend/concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency)

---

## フェイクタイマー・マイクロタスクデッドロック (Fake-Timer Microtask Deadlock)

フェイククロックと `async/await` を併用した際、タイマーを同期的に進めてPromiseマイクロタスクを取りこぼす、あるいは仮想時刻を進める前にリトライ完了を `await` してテストがハングする失敗モード。

**プロンプト例:**

```text
`backoff-client.spec.ts` のフェイクタイマー・マイクロタスクデッドロック（Fake-Timer Microtask Deadlock）を修正してください。同期の `vi.advanceTimersByTime()` を `await vi.advanceTimersByTimeAsync()` に置き換え、タイマー進行と並行して拒否Promiseを検証してください。
```

**タグ:** `testing` `failure-mode` `async`

**関連用語:** [フェイククロック／決定論的時刻制御](./test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [未待機非同期・オープンハンドルリーク](./failure-modes-and-anti-patterns.md#未待機非同期オープンハンドルリーク-unawaited-async-open-handle-leak) · [決定論的並行テスト](./reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing) · [イベントループ枯渇と非同期スレッドのブロッキング](../backend/concurrency-resilience.md#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads)

---

## フレーキーリトライ隠蔽 (Flaky Retry Masking)

CIランナーで失敗テストを自動リトライ（`retries: 3` 等）してグリーンに見せかけ、フレーク率の計測や根本修正を行わないことで本番の競合バグやリソース枯渇を見逃すアンチパターン。

**プロンプト例:**

```text
フレーキーリトライ隠蔽（Flaky Retry Masking）を防ぐため、単体・統合テストの自動リトライを無効化してください。E2Eのみ最大1回リトライとし、フレーク計測テレメトリと1%超過時の自動Issue起票を組み込んでください。
```

**タグ:** `testing` `anti-pattern` `ci`

**関連用語:** [フレーキーテスト隔離（Quarantine）](./reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine) · [データ競合検出](./reliability-and-test-quality.md#データ競合検出-data-race-detection) · [テスト実行順のランダム化](./reliability-and-test-quality.md#テスト実行順のランダム化-test-order-randomization) · [準安定障害（メタステーブル障害）とリトライ増幅](../devops/failure-modes-and-anti-patterns.md#準安定障害メタステーブル障害とリトライ増幅-metastable-failure-retry-amplification) · [アラート疲れとフラッピング（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#アラート疲れとフラッピングアンチパターン-alert-fatigue-flapping-alerts-anti-pattern)

---

## 時刻・カレンダー境界フレーク (Clock & Calendar Boundary Flakiness)

普段は通るのにUTC日付変更前後、月末（1月31日の1か月後）、閏日（2月29日）、夏時間（DST）切替時にだけ失敗するテスト不具合。実時刻依存や暗黙のローカルタイムゾーン前提が原因。

**プロンプト例:**

```text
`BillingCycle.nextRenewalDate()` に対し、フェイククロックで1月31日・閏年2月29日・DST前後・非UTCタイムゾーン下での23:59:59 UTCを固定した時刻・カレンダー境界テスト（Clock & Calendar Boundary）を追加してください。
```

**タグ:** `testing` `edge-case` `time`

**関連用語:** [フェイククロック／決定論的時刻制御](./test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [クロックスキューと非単調ウォールクロックのバグ](../backend/concurrency-resilience.md#クロックスキューと非単調ウォールクロックのバグ-clock-skew-non-monotonic-wall-clock-bugs) · [クロックスキューと証明書サイレント失効クリフ](../devops/failure-modes-and-anti-patterns.md#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff)

---

## 浮動小数点厳密比較の罠 (Floating-Point Equality Trap)

IEEE 754浮動小数点の演算結果を厳密な `===` で比較する（または `NaN`・`-0`・`Infinity` を考慮しない）ことで、二進丸め誤差による不安定な失敗や金額計算の精度劣化を見逃す罠。

**プロンプト例:**

```text
`analytics.spec.ts` の数値アサーションから浮動小数点厳密比較の罠（Floating-Point Equality Trap）を排除してください。統計比率には許容誤差比較（`toBeCloseTo`）、金額には整数最小単位またはDecimal型を使い、`NaN` と `-0` のエッジケースも追加してください。
```

**タグ:** `testing` `edge-case` `numerics`

**関連用語:** [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva) · [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [ラウンドトリップ特性](./boundary-and-contract-testing.md#ラウンドトリップ特性-round-trip-property) · [浮動小数点精度劣化（原点ジッター）](../game-dev/failure-modes.md#浮動小数点精度劣化原点ジッター-floating-point-precision-drift-origin-jitter) · [複式簿記レジャーモデリング](../backend/database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [陽的オイラー法のエネルギー発散（積分不安定化）](../game-dev/failure-modes.md#陽的オイラー法のエネルギー発散積分不安定化-explicit-euler-energy-blowup-integrator-instability) · [半陰的（シンプレクティック）オイラー法](../game-dev/physics.md#半陰的シンプレクティックオイラー法-semi-implicit-symplectic-euler-integration)

---

## Unicode・ロケール境界テスト (Unicode & Locale Edge-Case Testing)

文字列長・切り詰め・ソート・大小文字変換に対し、サロゲートペア絵文字・ZWJ書記素クラスタ・NFC/NFD正規化・RTL双方向文字・トルコ語 `İ`/`ı` などのロケール固有挙動を明示的に検証する手法。

**プロンプト例:**

```text
`truncateBio()` と `normalizeSlug()` にUnicode・ロケール境界テスト（Unicode & Locale Edge-Case Testing）を追加し、ZWJ結合絵文字・合成発音区別符号（NFC/NFD）・CJK文字・RTLアラビア語・トルコ語 `İ` の大文字小文字変換を検証してください。
```

**タグ:** `testing` `edge-case` `internationalization`

**関連用語:** [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva) · [同値分割法](./boundary-and-contract-testing.md#同値分割法-equivalence-partitioning) · [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [Unicode正規化およびホモグラフバイパス](../security/failure-modes-and-anti-patterns.md#unicode正規化およびホモグラフバイパス-unicode-normalization-homograph-bypass) · [RTL・双方向テキスト（BiDi）レイアウト破綻](../ui-ux/failure-modes-and-anti-patterns.md#rtl双方向テキストbidiレイアウト破綻-rtl-bidirectional-bidi-layout-breakage) · [物理CSSと翻訳テキスト膨張によるレイアウト崩れ（i18n/RTLエッジケース）](../frontend/failure-modes-and-anti-patterns.md#物理cssと翻訳テキスト膨張によるレイアウト崩れi18nrtlエッジケース-physical-css-text-expansion-breakage-i18nrtl-edge-case) · [IME変換中エッジケース（`isComposing`）](../frontend/failure-modes-and-anti-patterns.md#ime変換中エッジケースiscomposing-ime-composition-edge-case-iscomposing)

---

## テストDB方言ギャップ (Test-DB Dialect Parity Gap)

統合テストでインメモリSQLiteやH2などの軽量DBを使いながら本番はPostgresやMySQLで運用することで、行ロック・JSONB演算子・照合順序・分離レベルの本番固有バグを見逃す失敗モード。

**プロンプト例:**

```text
`orders.integration.spec.ts` のテストDB方言ギャップ（Test-DB Dialect Parity Gap）を解消するため、インメモリSQLiteをTestcontainersのPostgres 16へ置き換え、`FOR UPDATE SKIP LOCKED`・部分ユニークインデックス・JSONBクエリを忠実に検証してください。
```

**タグ:** `testing` `failure-mode` `database`

**関連用語:** [一時テストコンテナ（Testcontainers）](./test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [トランザクションロールバック分離](./test-doubles-and-isolation.md#トランザクションロールバック分離-transactional-test-rollback) · [トランザクション分離レベル](../backend/database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](../backend/database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [リレーショナル×JSONBハイブリッドスキーマ](../backend/database-modeling.md#リレーショナルjsonbハイブリッドスキーマ-hybrid-relational-jsonb-schema)

---

## 脆いテスト（フラジャイルテスト） (Fragile Test)

振る舞いを変えないリファクタリングや無関係な変更のたびに壊れてしまうテストスメル。インターフェース・振る舞い・データ・環境への過剰な敏感さが原因となり、安全網ではなく保守負荷になる。

**プロンプト例:**

```text
UI文言の微調整のたびに壊れる `checkout.spec.ts` の脆いテスト（Fragile Test）を改善してください。CSSクラスや完全一致テキストのセレクタをロールベースのアクセシブルクエリに置換し、内部呼び出し回数への結合を解いてください。
```

**タグ:** `testing` `anti-pattern` `maintainability`

**関連用語:** [実装詳細への結合](./failure-modes-and-anti-patterns.md#実装詳細への結合-implementation-detail-coupling) · [過剰モック（モック起因の脆さ）](./test-doubles-and-isolation.md#過剰モックモック起因の脆さ-over-mocking-mock-induced-fragility) · [過敏な等価検証（センシティブ・イクオリティ）](./failure-modes-and-anti-patterns.md#過敏な等価検証センシティブイクオリティ-sensitive-equality) · [状態検証と振る舞い検証](./reliability-and-test-quality.md#状態検証と振る舞い検証-state-vs-behavior-verification) · [コンパウンドコンポーネント](../frontend/rendering-and-architecture.md#コンパウンドコンポーネント-compound-components) · [コンポーネント状態マトリクス](../ui-ux/information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix)

---

## 過敏な等価検証（センシティブ・イクオリティ） (Sensitive Equality)

構造化フィールドではなく `toString()`・整形済みJSON・生HTML・エラー文言全文の完全一致で検証してしまい、無害な書式や文言変更で偽の失敗を起こすテストスメル。

**プロンプト例:**

```text
`error-formatter.spec.ts` の過敏な等価検証（Sensitive Equality）を解消してください。複数行エラー文言の完全一致比較をやめ、構造化された `error.code`・`error.field`・重要ドメイン値のみを検証してください。
```

**タグ:** `testing` `anti-pattern` `assertions`

**関連用語:** [脆いテスト（フラジャイルテスト）](./failure-modes-and-anti-patterns.md#脆いテストフラジャイルテスト-fragile-test) · [スナップショットの形骸化（盲目更新）](./failure-modes-and-anti-patterns.md#スナップショットの形骸化盲目更新-snapshot-rubber-stamping) · [カスタムアサーション](./reliability-and-test-quality.md#カスタムアサーション-custom-assertion) · [実装詳細への結合](./failure-modes-and-anti-patterns.md#実装詳細への結合-implementation-detail-coupling)

---

## 汎用フィクスチャ（肥大セットアップ） (General Fixture)

単一の肥大な `beforeEach` や共有セットアップで全テスト向けの巨大なオブジェクト群を構築してしまい、実行遅延・意図の不透明化・変更時の連鎖破損を招くテストスメル。

**プロンプト例:**

```text
`orders.spec.ts` の140行に及ぶ汎用フィクスチャ（General Fixture）を解体してください。共通初期化を軽量な生成メソッドへ移し、各テストが自身の前提だけを最小フィクスチャで明示する構造にしてください。
```

**タグ:** `testing` `anti-pattern` `fixtures`

**関連用語:** [最小フィクスチャ](./test-architecture.md#最小フィクスチャ-minimal-fixture) · [ミステリーゲスト・アンチパターン](./failure-modes-and-anti-patterns.md#ミステリーゲストアンチパターン-mystery-guest-anti-pattern) · [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder) · [生成メソッド（委譲セットアップ）](./test-architecture.md#生成メソッド委譲セットアップ-creation-method-delegated-setup) · [脆いテスト（フラジャイルテスト）](./failure-modes-and-anti-patterns.md#脆いテストフラジャイルテスト-fragile-test)

---

## 連鎖テスト（テスト間依存） (Chained Tests (Interacting Tests))

前のテストが残した状態変更やレコードに後続テストが依存するアンチパターン。単独実行・並列実行・順序ランダム化を行うと連鎖的に失敗する。

**プロンプト例:**

```text
`project-crud.spec.ts` の連鎖テスト（Chained Tests）を解消してください。`update` と `delete` テストが `create` テストの残した `createdProjectId` に依存しないよう、各テストで独立したレコードを準備してください。
```

**タグ:** `testing` `anti-pattern` `determinism`

**関連用語:** [テスト実行順のランダム化](./reliability-and-test-quality.md#テスト実行順のランダム化-test-order-randomization) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [共有可変状態のリーク](./test-doubles-and-isolation.md#共有可変状態のリーク-shared-mutable-state-leakage) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [開発／本番環境パリティ（Dev/Prod Parity）](../devops/deployment-and-release.md#開発本番環境パリティdevprod-parity-devprod-environment-parity)

---

## バックドア操作（テストデータ直接操作） (Back Door Manipulation)

SUTの公開APIを経由せずDBへ直接レコードを投入したり内部テーブルを直接検証したりする手法。複雑な準備の短縮には有効だが、多用すると内部スキーマへの強い結合とテストの脆さを招く。

**プロンプト例:**

```text
`subscription.integration.spec.ts` の過度なバックドア操作（Back Door Manipulation）を見直してください。レガシー移行の前提投入以外は生SQLをやめ、公開の `SubscriptionService` API経由のセットアップと検証に戻してください。
```

**タグ:** `testing` `fixtures` `coupling`

**関連用語:** [脆いテスト（フラジャイルテスト）](./failure-modes-and-anti-patterns.md#脆いテストフラジャイルテスト-fragile-test) · [実装詳細への結合](./failure-modes-and-anti-patterns.md#実装詳細への結合-implementation-detail-coupling) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [データベースサンドボックス](./test-doubles-and-isolation.md#データベースサンドボックス-database-sandbox)

---

## テスト実行競合（テストラン・ウォー） (Test Run War)

並列ワーカーや同時実行されるCIジョブが固定ポート・共有DBレコード・固定一時ファイルパスを取り合い、非決定的な失敗を引き起こす障害モード。

**プロンプト例:**

```text
`webhook.spec.ts` のテスト実行競合（Test Run War）を解消してください。固定ポート `8085`・固定パス `/tmp/export.csv`・固定メール `admin@example.com` を、動的ポート `0`・`mkdtemp`・テスト毎のUUIDへ置き換えてください。
```

**タグ:** `testing` `concurrency` `flakiness`

**関連用語:** [データベースサンドボックス](./test-doubles-and-isolation.md#データベースサンドボックス-database-sandbox) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [並列テストシャーディング](./reliability-and-test-quality.md#並列テストシャーディング-parallel-test-sharding) · [共有可変状態のリーク](./test-doubles-and-isolation.md#共有可変状態のリーク-shared-mutable-state-leakage) · [フレーキーテスト隔離（Quarantine）](./reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine) · [エフェメラルCIランナー](../devops/ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [パイプライン同時実行制御](../devops/ci-cd-pipelines.md#パイプライン同時実行制御-pipeline-concurrency-control)
