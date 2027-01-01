---
title: "テストダブル・モックと環境分離"
domain: testing
topic: test-doubles-and-isolation
lang: ja
tags:
  - testing
  - test-doubles-and-isolation
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/testing/test-doubles-and-isolation.md) | [繁體中文](../../zh-Hant/testing/test-doubles-and-isolation.md) | **日本語**

# テストダブル・モックと環境分離

> **テスト** — 依存の差し替え、時刻・乱数の制御、ネットワーク境界のインターセプト、脆いモックや共有状態リークの排除を的確に指示するためのテスト用語集。

## このページの用語

- [テストダブル (Test Double)](#テストダブル-test-double)
- [インメモリフェイク (In-Memory Fake)](#インメモリフェイク-in-memory-fake)
- [テストスタブ (Test Stub)](#テストスタブ-test-stub)
- [テストスパイ (Test Spy)](#テストスパイ-test-spy)
- [モックオブジェクト (Mock Object)](#モックオブジェクト-mock-object)
- [テストシーム（継ぎ目） (Test Seam)](#テストシーム継ぎ目-test-seam)
- [フェイククロック／決定論的時刻制御 (Fake Clock / Deterministic Time)](#フェイククロック決定論的時刻制御-fake-clock-deterministic-time)
- [シード固定PRNG (Seeded PRNG)](#シード固定prng-seeded-prng)
- [ネットワーク層インターセプトモック (Network Interception Mocking)](#ネットワーク層インターセプトモック-network-interception-mocking)
- [レコード＆リプレイ（VCR） (Record-and-Replay (VCR))](#レコードリプレイvcr-record-and-replay-vcr)
- [一時テストコンテナ（Testcontainers） (Ephemeral Containers (Testcontainers))](#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers)
- [トランザクションロールバック分離 (Transactional Test Rollback)](#トランザクションロールバック分離-transactional-test-rollback)
- [過剰モック（モック起因の脆さ） (Over-Mocking (Mock-Induced Fragility))](#過剰モックモック起因の脆さ-over-mocking-mock-induced-fragility)
- [モックドリフト (Mock Drift)](#モックドリフト-mock-drift)
- [共有可変状態のリーク (Shared Mutable State Leakage)](#共有可変状態のリーク-shared-mutable-state-leakage)
- [サンドボックス／仮想ファイルシステムテスト (Sandboxed / Virtual Filesystem Testing)](#サンドボックス仮想ファイルシステムテスト-sandboxed-virtual-filesystem-testing)
- [非同期ポーリングアサーション (Async Polling Assertion (Awaitility))](#非同期ポーリングアサーション-async-polling-assertion-awaitility)
- [フォールトインジェクションダブル (Fault Injection Double)](#フォールトインジェクションダブル-fault-injection-double)
- [自己初期化フェイク (Self-Initializing Fake)](#自己初期化フェイク-self-initializing-fake)
- [ダミーオブジェクト (Dummy Object)](#ダミーオブジェクト-dummy-object)
- [テスト専用サブクラス (Test-Specific Subclass)](#テスト専用サブクラス-test-specific-subclass)
- [設定可能テストダブル (Configurable Test Double)](#設定可能テストダブル-configurable-test-double)
- [テーブル切り捨てティアダウン (Table Truncation Teardown)](#テーブル切り捨てティアダウン-table-truncation-teardown)
- [データベースサンドボックス (Database Sandbox)](#データベースサンドボックス-database-sandbox)

---

## テストダブル (Test Double)

テスト時に本番依存を置き換える代役の総称。ダミー・スタブ・スパイ・モック・フェイクを明確に使い分けることで脆いテストを防ぐ。

**プロンプト例:**

```text
`billing.spec.ts` のテストダブル（Test Double）を見直し、戻り値や最終状態のみを検証すれば十分な箇所は厳密なモックから軽量スタブやインメモリフェイクへ置き換えてください。
```

**タグ:** `testing` `mocking` `isolation`

**関連用語:** [インメモリフェイク](./test-doubles-and-isolation.md#インメモリフェイク-in-memory-fake) · [テストスタブ](./test-doubles-and-isolation.md#テストスタブ-test-stub) · [テストスパイ](./test-doubles-and-isolation.md#テストスパイ-test-spy) · [モックオブジェクト](./test-doubles-and-isolation.md#モックオブジェクト-mock-object)

---

## インメモリフェイク (In-Memory Fake)

`Map` ベースの `FakeUserRepository` のように、ディスクやネットワークを使わずに本番インターフェースの意味論を忠実に再現する軽量な動作実装。

**プロンプト例:**

```text
注文IDの一意性制約やPostgres版と同じ検索フィルターを備えた `InMemoryOrderRepository` インメモリフェイク（In-Memory Fake）を実装し、共通のコントラクトテストで両実装を検証してください。
```

**タグ:** `testing` `test-double` `repository`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [協調的単体テスト（Sociable Unit Test）](./test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [モックドリフト](./test-doubles-and-isolation.md#モックドリフト-mock-drift)

---

## テストスタブ (Test Stub)

為替レートや機能フラグなどの間接入力に対してあらかじめ定めた値を返すテストダブル。呼び出し回数や順序の検証は行わない。

**プロンプト例:**

```text
`CurrencyConverter` のテストに `1 USD = 150 JPY` を返す `FixedExchangeRateStub` テストスタブ（Test Stub）を注入し、呼び出し回数ではなく変換後の金額のみを検証してください。
```

**タグ:** `testing` `test-double` `state-verification`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [テストスパイ](./test-doubles-and-isolation.md#テストスパイ-test-spy) · [フォールトインジェクションダブル](./test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double)

---

## テストスパイ (Test Spy)

協調オブジェクトへの呼び出し履歴・引数・回数を記録（必要に応じて実処理へ委譲）し、Actフェーズ後に間接的な副作用を検証できるようにするテストダブル。

**プロンプト例:**

```text
`AuditLogger` を実装した `AuditLogSpy` テストスパイ（Test Spy）を使い、ログインテスト中に発行されたセキュリティイベントを記録して、想定ユーザーIDの `PASSWORD_LOCKED` イベントが記録されたことを検証してください。
```

**タグ:** `testing` `test-double` `observability`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [テストスタブ](./test-doubles-and-isolation.md#テストスタブ-test-stub) · [モックオブジェクト](./test-doubles-and-isolation.md#モックオブジェクト-mock-object)

---

## モックオブジェクト (Mock Object)

期待されるメソッド呼び出し・引数・回数を事前定義し、その相互作用プロトコルが守られなければテストを失敗させる厳密な検証用テストダブル。

**プロンプト例:**

```text
外部送信境界の `EmailSender` に限定してモックオブジェクト（Mock Object）を使い、決済成功時に `sendReceipt` が顧客メール宛に1回だけ呼ばれ、失敗時は0回であることを検証してください。
```

**タグ:** `testing` `test-double` `interaction-testing`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [過剰モック（モック起因の脆さ）](./test-doubles-and-isolation.md#過剰モックモック起因の脆さ-over-mocking-mock-induced-fragility) · [ロンドン学派TDD](./test-architecture.md#ロンドン学派tdd-london-school-tdd)

---

## テストシーム（継ぎ目） (Test Seam)

テスト対象の実装コードを書き換えずに振る舞いを差し替えられる構造上の境界（コンストラクタ注入・ポートインターフェース・関数引数など）。

**プロンプト例:**

```text
`SessionManager` にテストシーム（Test Seam）を導入してください。本番デフォルト付きの `clock` と `tokenGenerator` をコンストラクタ引数で受け取る設計にし、テストでのモジュール書き換えを廃止してください。
```

**タグ:** `testing` `refactoring` `dependency-injection`

**関連用語:** [フェイククロック／決定論的時刻制御](./test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [仕様化テスト（キャラクタリゼーションテスト）](./test-architecture.md#仕様化テストキャラクタリゼーションテスト-characterization-test) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](../backend/system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [サービスロケータとNullサービス](../game-dev/engine-architecture.md#サービスロケータとnullサービス-service-locator-with-null-service)

---

## フェイククロック／決定論的時刻制御 (Fake Clock / Deterministic Time)

実時間やタイマーを制御可能な仮想クロックに置き換え、TTL期限切れ・リトライ・定期ジョブを実待機ゼロかつ完全に再現可能にテストする手法。

**プロンプト例:**

```text
注入した `FakeClock`（または `vi.useFakeTimers()`）で15分間のJWTリフレッシュ期限をテストしてください。仮想時刻を14分59秒進めて有効を確認し、さらに2秒進めて失効を実スリープなしで検証してください。
```

**タグ:** `testing` `determinism` `time`

**関連用語:** [テストシーム（継ぎ目）](./test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [非同期ポーリングアサーション](./test-doubles-and-isolation.md#非同期ポーリングアサーション-async-polling-assertion-awaitility) · [決定論的固定小数点シミュレーション](../game-dev/physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation)

---

## シード固定PRNG (Seeded PRNG)

ジッター計算・シャッフル・サンプリングなどのランダム処理に固定シードの疑似乱数生成器を注入し、失敗時の再現性を100%保証する手法。

**プロンプト例:**

```text
バックオフジッターとA/Bバケット割り当てにシード固定PRNG（Seeded PRNG）を注入し、テスト失敗時にシードをログ出力したうえでシード `421337` 固定の回帰テストを追加してください。
```

**タグ:** `testing` `determinism` `randomness`

**関連用語:** [フェイククロック／決定論的時刻制御](./test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [決定論的固定小数点シミュレーション](../game-dev/physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation)

---

## ネットワーク層インターセプトモック (Network Interception Mocking)

`fetch` やHTTPクライアント関数を直接モックするのではなく、MSWやWireMockで通信境界を横取りし、シリアライズ・ヘッダー・リトライ処理まで実コードのまま検証する手法。

**プロンプト例:**

```text
`axios.get` の直接モックをMSWによるネットワーク層インターセプトモック（Network Interception Mocking）に置き換え、実際のシリアライズ・認証ヘッダー付与・429リトライ処理が動作することを検証してください。
```

**タグ:** `testing` `http` `integration`

**関連用語:** [レコード＆リプレイ（VCR）](./test-doubles-and-isolation.md#レコードリプレイvcr-record-and-replay-vcr) · [フォールトインジェクションダブル](./test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [Stale-While-Revalidate（SWR）](../frontend/state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [オフラインミューテーションキュー](../frontend/state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue)

---

## レコード＆リプレイ（VCR） (Record-and-Replay (VCR))

外部APIとの実HTTP通信を機密情報マスク付きでカセットファイルに録画し、CIではオフライン再生することでリアルなペイロードと高速・決定論的実行を両立する手法。

**プロンプト例:**

```text
GitHub GraphQL連携テストにレコード＆リプレイ（VCR）を導入してください。保存前に `Authorization` ヘッダーとトークンをマスクし、CI実行時は外部通信を禁止設定にしてください。
```

**タグ:** `testing` `http` `fixtures`

**関連用語:** [ネットワーク層インターセプトモック](./test-doubles-and-isolation.md#ネットワーク層インターセプトモック-network-interception-mocking) · [モックドリフト](./test-doubles-and-isolation.md#モックドリフト-mock-drift) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test)

---

## 一時テストコンテナ（Testcontainers） (Ephemeral Containers (Testcontainers))

テスト実行中だけ使い捨ての本番同等コンテナ（Postgres・Redis・Kafka等）をプログラムから起動し、SQL方言・マイグレーション・ロック挙動を実エンジンで検証する手法。

**プロンプト例:**

```text
インメモリSQLiteでの代用テストを廃止し、Postgres 16のTestcontainersハーネスに置き換えてください。スイート開始時に本番マイグレーションを適用し、終了時に自動破棄してください。
```

**タグ:** `testing` `integration` `database`

**関連用語:** [トランザクションロールバック分離](./test-doubles-and-isolation.md#トランザクションロールバック分離-transactional-test-rollback) · [テストハーネス](./test-architecture.md#テストハーネス-test-harness) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [エフェメラルプレビュー環境](../devops/deployment-and-release.md#エフェメラルプレビュー環境-ephemeral-preview-environment) · [マルチステージDockerビルド](../devops/containers-and-orchestration.md#マルチステージdockerビルド-multi-stage-docker-build) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration)

---

## トランザクションロールバック分離 (Transactional Test Rollback)

各DBテストをトランザクション（またはセーブポイント）で包み、終了時に無条件ロールバックすることで、実RDBMS上でミリ秒単位の高速な状態初期化と分離を実現する手法。

**プロンプト例:**

```text
リポジトリ統合テストの各ケース開始前にPostgreSQLトランザクションを開始してサービスに渡し、`afterEach` で必ずロールバックして高速に状態分離してください。
```

**タグ:** `testing` `database` `isolation`

**関連用語:** [一時テストコンテナ（Testcontainers）](./test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [トランザクション分離レベル](../backend/database-modeling.md#トランザクション分離レベル-transaction-isolation-levels)

---

## 過剰モック（モック起因の脆さ） (Over-Mocking (Mock-Induced Fragility))

内部クラスや呼び出し手順まで細かくモック化しすぎるアンチパターン。安全なリファクタリングで大量に壊れる一方、実際の結合バグを見逃す原因になる。

**プロンプト例:**

```text
`order-service.test.ts` の過剰モック（Over-Mocking）を解消してください。内部ヘルパー（`calculateTax`、`formatAddress`）のモックを削除し、呼び出し検証ではなく永続化された注文状態を検証してください。
```

**タグ:** `testing` `anti-pattern` `refactoring`

**関連用語:** [モックオブジェクト](./test-doubles-and-isolation.md#モックオブジェクト-mock-object) · [協調的単体テスト（Sociable Unit Test）](./test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [モックドリフト](./test-doubles-and-isolation.md#モックドリフト-mock-drift)

---

## モックドリフト (Mock Drift)

手書きのモックやフェイク実装が、進化する本物の下流APIのスキーマやエラー仕様から静かに乖離し、テストが偽陽性（偽のグリーン）になる現象。

**プロンプト例:**

```text
Stripe決済スタブのモックドリフト（Mock Drift）を防ぐため、テストセットアップ時に全モックフィクスチャを公式Stripe OpenAPIスキーマで検証するガードを追加してください。
```

**タグ:** `testing` `mocking` `reliability`

**関連用語:** [過剰モック（モック起因の脆さ）](./test-doubles-and-isolation.md#過剰モックモック起因の脆さ-over-mocking-mock-induced-fragility) · [インメモリフェイク](./test-doubles-and-isolation.md#インメモリフェイク-in-memory-fake) · [レコード＆リプレイ（VCR）](./test-doubles-and-isolation.md#レコードリプレイvcr-record-and-replay-vcr)

---

## 共有可変状態のリーク (Shared Mutable State Leakage)

モジュールレベルのシングルトン・環境変数・グローバルキャッシュの変更が後続テストへ漏れ出し、実行順依存の失敗を引き起こすテスト汚染問題。

**プロンプト例:**

```text
認証テストスイートの共有可変状態リーク（Shared Mutable State Leakage）を解消してください。`afterEach` で `process.env` を復元し、テストごとにJWKSキャッシュをクリアし、デフォルト設定オブジェクトの直接破壊をやめてください。
```

**タグ:** `testing` `isolation` `flakiness`

**関連用語:** [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test)

---

## サンドボックス／仮想ファイルシステムテスト (Sandboxed / Virtual Filesystem Testing)

ファイルI/Oテストをテスト専用の一時ディレクトリ（`mkdtemp`）やインメモリFS上で実行し、リポジトリ汚染・並列衝突・ゴミファイル残留を防ぐ手法。

**プロンプト例:**

```text
CLIスキャフォルダーのテストを各ケース専用の `fs.mkdtemp` サンドボックスディレクトリ上で実行するようリファクタリングし、生成ファイル検証後に `afterEach` で確実に削除してください。
```

**タグ:** `testing` `filesystem` `isolation`

**関連用語:** [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation)

---

## 非同期ポーリングアサーション (Async Polling Assertion (Awaitility))

結果整合性や非同期イベントのテストで固定の `sleep()` を廃止し、上限付きポーリングで条件成立と同時に通過させ、タイムアウト時は最新状態を診断出力する検証手法。

**プロンプト例:**

```text
ワーカーキューテスト内の `await sleep(2000)` をすべて `waitForCondition` 非同期ポーリングアサーション（50ms間隔・最大5秒）に置き換え、タイムアウト時に最新のキュー状態を出力してください。
```

**タグ:** `testing` `async` `flakiness`

**関連用語:** [フェイククロック／決定論的時刻制御](./test-doubles-and-isolation.md#フェイククロック決定論的時刻制御-fake-clock-deterministic-time) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test)

---

## フォールトインジェクションダブル (Fault Injection Double)

接続リセット・HTTP 503・タイムアウト・破損JSONなどの障害モードを意図的に発生させ、リトライ・フォールバック・サーキットブレーカーの動作を検証するテストダブル。

**プロンプト例:**

```text
下流の在庫API向けにフォールトインジェクションダブル（Fault Injection Double）を追加してください。最初の2回はHTTP 503で失敗し3回目で成功するケースと、ソケットタイムアウトでサーキットブレーカーが開くケースを検証してください。
```

**タグ:** `testing` `resilience` `error-handling`

**関連用語:** [テストスタブ](./test-doubles-and-isolation.md#テストスタブ-test-stub) · [ネットワーク層インターセプトモック](./test-doubles-and-isolation.md#ネットワーク層インターセプトモック-network-interception-mocking) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker) · [カオスエンジニアリング](../devops/observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [ジッター付き指数バックオフ](../backend/concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [ポイズンピル対策（Poison Pill Handling）](../backend/concurrency-resilience.md#ポイズンピル対策poison-pill-handling-poison-pill-handling)

---

## 自己初期化フェイク (Self-Initializing Fake)

初回呼び出し時のみ実外部サービスへ問い合わせて応答をローカルに永続化し、2回目以降は保存済み応答を返すテストダブル。実データに基づく高速で決定的なテストを実現する。

**プロンプト例:**

```text
`GeoCodingClient` に自己初期化フェイク（Self-Initializing Fake）を実装してください。ローカルJSONが存在しない初回のみ実APIを呼び出して `tests/fixtures/geocode/` に保存し、以降のCI実行ではオフライン再生してください。
```

**タグ:** `testing` `test-doubles` `caching`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [インメモリフェイク](./test-doubles-and-isolation.md#インメモリフェイク-in-memory-fake) · [レコード＆リプレイ（VCR）](./test-doubles-and-isolation.md#レコードリプレイvcr-record-and-replay-vcr) · [コンシューマー駆動契約テスト（CDCT）](./boundary-and-contract-testing.md#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct) · [腐敗防止層（Anti-Corruption Layer / ACL）](../backend/system-architecture.md#腐敗防止層anti-corruption-layer-acl-anti-corruption-layer-acl)

---

## ダミーオブジェクト (Dummy Object)

メソッドの引数型や非null制約を満たすためだけに渡され、テスト中に一度も呼ばれないプレースホルダー。その依存がこのテストケースに無関係であることを読み手に明示する。

**プロンプト例:**

```text
`price-calculator.spec.ts` の過剰な `AuditLogger` モックを、どのメソッドが呼ばれても例外を投げる `DummyAuditLogger`（ダミーオブジェクト）に置き換え、価格計算がログ出力に依存しないことを明示してください。
```

**タグ:** `testing` `test-doubles` `readability`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [テストスタブ](./test-doubles-and-isolation.md#テストスタブ-test-stub) · [テストスパイ](./test-doubles-and-isolation.md#テストスパイ-test-spy) · [モックオブジェクト](./test-doubles-and-isolation.md#モックオブジェクト-mock-object) · [サービスロケータとNullサービス](../game-dev/engine-architecture.md#サービスロケータとnullサービス-service-locator-with-null-service)

---

## テスト専用サブクラス (Test-Specific Subclass)

レガシーコードで完全なDIリファクタリングがまだ安全でない場合に、テスト側でSUTを継承して非決定的な外部呼び出しメソッドだけをオーバーライドしテスト可能にする手法。

**プロンプト例:**

```text
レガシーな `ReportGenerator` の公開コンストラクタを変えずに仕様化テストを書くため、`fetchExchangeRates()` をprotectedメソッドに抽出し、テスト専用サブクラス（Test-Specific Subclass）`TestableReportGenerator` で差し替えてください。
```

**タグ:** `testing` `legacy-code` `test-doubles`

**関連用語:** [テストシーム（継ぎ目）](./test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam) · [ハンブルオブジェクトパターン](./test-architecture.md#ハンブルオブジェクトパターン-humble-object-pattern) · [仕様化テスト（キャラクタリゼーションテスト）](./test-architecture.md#仕様化テストキャラクタリゼーションテスト-characterization-test) · [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [サブクラスサンドボックス・パターン](../game-dev/engine-architecture.md#サブクラスサンドボックスパターン-subclass-sandbox-pattern)

---

## 設定可能テストダブル (Configurable Test Double)

テストごとに別クラスを増殖させるのではなく、各テストのArrangeフェーズで戻り値・例外・期待挙動をインライン設定できる再利用可能なテストダブル。

**プロンプト例:**

```text
`AlwaysAllowAuthStub`・`ExpiredTokenAuthStub`・`RateLimitedAuthStub` を単一の設定可能テストダブル（Configurable Test Double）`FakeAuthGateway` に統合し、各テスト内で `.respondWith({ status })` を明示指定してください。
```

**タグ:** `testing` `test-doubles` `maintainability`

**関連用語:** [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [テストスタブ](./test-doubles-and-isolation.md#テストスタブ-test-stub) · [モックオブジェクト](./test-doubles-and-isolation.md#モックオブジェクト-mock-object) · [フォールトインジェクションダブル](./test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double)

---

## テーブル切り捨てティアダウン (Table Truncation Teardown)

外側トランザクションのロールバックではなく `TRUNCATE ... RESTART IDENTITY CASCADE` で変更テーブルを初期化してテスト間の分離を保つ手法。SUTが独自コミットや別接続を使う場合に必須となる。

**プロンプト例:**

```text
バックグラウンドワーカーが別接続プールからコミット済み行を読むため、`outbox-worker.integration.spec.ts` をロールバック方式からテーブル切り捨てティアダウン（Table Truncation Teardown）へ変更し、`beforeEach` で `TRUNCATE TABLE orders, outbox_events RESTART IDENTITY CASCADE` を実行してください。
```

**タグ:** `testing` `database` `isolation`

**関連用語:** [トランザクションロールバック分離](./test-doubles-and-isolation.md#トランザクションロールバック分離-transactional-test-rollback) · [一時テストコンテナ（Testcontainers）](./test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration)

---

## データベースサンドボックス (Database Sandbox)

単一の共有テストDBを使い回すのではなく、開発者や並列CIワーカーごとに独立したDBインスタンスまたは専用スキーマを割り当て、データ競合とマイグレーション衝突を根絶する分離手法。

**プロンプト例:**

```text
Vitestのグローバルセットアップを変更し、ワーカーごとに独立したデータベースサンドボックス（`test_db_worker_${VITEST_POOL_ID}`）とマイグレーションを割り当て、並列統合テスト同士が衝突しないようにしてください。
```

**タグ:** `testing` `database` `concurrency`

**関連用語:** [一時テストコンテナ（Testcontainers）](./test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [テーブル切り捨てティアダウン](./test-doubles-and-isolation.md#テーブル切り捨てティアダウン-table-truncation-teardown) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [並列テストシャーディング](./reliability-and-test-quality.md#並列テストシャーディング-parallel-test-sharding) · [トランザクション分離レベル](../backend/database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [開発／本番環境パリティ（Dev/Prod Parity）](../devops/deployment-and-release.md#開発本番環境パリティdevprod-parity-devprod-environment-parity)
