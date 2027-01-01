---
title: "テストアーキテクチャと戦略"
domain: testing
topic: test-architecture
lang: ja
tags:
  - testing
  - test-architecture
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/testing/test-architecture.md) | [繁體中文](../../zh-Hant/testing/test-architecture.md) | **日本語**

# テストアーキテクチャと戦略

> **テスト** — 保守性が高く振る舞い中心のテストスイートをAIコーディングエージェントに設計・実装させるための高レバレッジなテスト戦略と設計パターン。

## このページの用語

- [テスティングトロフィー (Testing Trophy)](#テスティングトロフィー-testing-trophy)
- [Arrange-Act-Assert（AAAパターン） (Arrange-Act-Assert (AAA))](#arrange-act-assertaaaパターン-arrange-act-assert-aaa)
- [Given-When-Then記法 (Given-When-Then)](#given-when-then記法-given-when-then)
- [テストデータビルダー (Test Data Builder)](#テストデータビルダー-test-data-builder)
- [オブジェクトマザー (Object Mother)](#オブジェクトマザー-object-mother)
- [ページオブジェクトモデル（POM） (Page Object Model (POM))](#ページオブジェクトモデルpom-page-object-model-pom)
- [スクリーンプレイパターン (Screenplay Pattern)](#スクリーンプレイパターン-screenplay-pattern)
- [仕様化テスト（キャラクタリゼーションテスト） (Characterization Test)](#仕様化テストキャラクタリゼーションテスト-characterization-test)
- [承認テスト（Approval Testing） (Approval Testing)](#承認テストapproval-testing-approval-testing)
- [テーブル駆動テスト (Table-Driven Testing)](#テーブル駆動テスト-table-driven-testing)
- [ロンドン学派TDD (London School TDD)](#ロンドン学派tdd-london-school-tdd)
- [シカゴ学派TDD (Chicago School TDD)](#シカゴ学派tdd-chicago-school-tdd)
- [協調的単体テスト（Sociable Unit Test） (Sociable Unit Test)](#協調的単体テストsociable-unit-test-sociable-unit-test)
- [孤立的単体テスト（Solitary Unit Test） (Solitary Unit Test)](#孤立的単体テストsolitary-unit-test-solitary-unit-test)
- [テストハーネス (Test Harness)](#テストハーネス-test-harness)
- [密閉テスト（Hermetic Test） (Hermetic Test)](#密閉テストhermetic-test-hermetic-test)
- [テストフィクスチャ分離 (Test Fixture Isolation)](#テストフィクスチャ分離-test-fixture-isolation)
- [バーティカルスライステスト (Vertical Slice Testing)](#バーティカルスライステスト-vertical-slice-testing)
- [アウトサイドインテスト (Outside-In Testing)](#アウトサイドインテスト-outside-in-testing)
- [ハンブルオブジェクトパターン (Humble Object Pattern)](#ハンブルオブジェクトパターン-humble-object-pattern)
- [皮下テスト（サブキューテニアステスト） (Subcutaneous Test)](#皮下テストサブキューテニアステスト-subcutaneous-test)
- [ナロー統合テスト (Narrow Integration Test)](#ナロー統合テスト-narrow-integration-test)
- [ブロードスタックテスト (Broad-Stack Test)](#ブロードスタックテスト-broad-stack-test)
- [コンポーネントテスト (Component Test)](#コンポーネントテスト-component-test)
- [生成メソッド（委譲セットアップ） (Creation Method (Delegated Setup))](#生成メソッド委譲セットアップ-creation-method-delegated-setup)
- [最小フィクスチャ (Minimal Fixture)](#最小フィクスチャ-minimal-fixture)

---

## テスティングトロフィー (Testing Trophy)

静的解析を土台に、最も厚い層として統合テストを重視し、最小限のE2Eテストと狙いを定めた単体テストを組み合わせることで、保守コストあたりの信頼性を最大化するテスト戦略。

**プロンプト例:**

```text
テスティングトロフィー（Testing Trophy）に沿ってテスト構成を設計してください。型チェックは静的解析に任せ、主要フローは実ルーターとサービス層の統合テストで網羅し、E2Eはログインと決済のみに絞ってください。
```

**タグ:** `testing` `strategy` `integration`

**関連用語:** [協調的単体テスト（Sociable Unit Test）](./test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [階層型評価グレーダー（Code・Model・Human）](../ai-engineering/evaluation-and-guardrails.md#階層型評価グレーダーcodemodelhuman-tiered-eval-graders-code-model-human)

---

## Arrange-Act-Assert（AAAパターン） (Arrange-Act-Assert (AAA))

テストを前提準備（Arrange）、対象処理の実行（Act）、結果検証（Assert）の3フェーズに明確分離し、失敗箇所と意図を即座に把握できるようにする構造パターン。

**プロンプト例:**

```text
この請求書計算テストを厳密なArrange-Act-Assert（AAA）構造にリファクタリングしてください。各フェーズを空行で区切り、1テストにつきActは1つだけにしてください。
```

**タグ:** `testing` `structure` `readability`

**関連用語:** [Given-When-Then記法](./test-architecture.md#given-when-then記法-given-when-then) · [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder)

---

## Given-When-Then記法 (Given-When-Then)

前提条件（Given）、ドメイン上のトリガー（When）、観測可能なビジネス結果（Then）をユビキタス言語で記述する振る舞い駆動の仕様表現形式。

**プロンプト例:**

```text
サブスクリプションのプラン変更に関する受け入れテストをGiven-When-Then形式で記述してください。内部メソッド呼び出しではなく日割り精算などの業務状態の遷移を表現してください。
```

**タグ:** `testing` `bdd` `specification`

**関連用語:** [Arrange-Act-Assert（AAAパターン）](./test-architecture.md#arrange-act-assertaaaパターン-arrange-act-assert-aaa) · [アウトサイドインテスト](./test-architecture.md#アウトサイドインテスト-outside-in-testing) · [スクリーンプレイパターン](./test-architecture.md#スクリーンプレイパターン-screenplay-pattern)

---

## テストデータビルダー (Test Data Builder)

妥当なデフォルト値を持つドメインオブジェクトを生成し、各テストではシナリオに関係する属性だけをメソッドチェーンで上書きできるビルダーパターン。

**プロンプト例:**

```text
妥当なデフォルト値（有効な顧客・明細1件・USD通貨）を持つ流暢な `OrderBuilder` テストデータビルダーを作成し、`.withExpiredCoupon()` や `.withShippingCountry('JP')` で差分だけ上書きできるようにしてください。
```

**タグ:** `testing` `fixtures` `maintainability`

**関連用語:** [オブジェクトマザー](./test-architecture.md#オブジェクトマザー-object-mother) · [Arrange-Act-Assert（AAAパターン）](./test-architecture.md#arrange-act-assertaaaパターン-arrange-act-assert-aaa) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation)

---

## オブジェクトマザー (Object Mother)

`suspendedEnterpriseUser()` や `delinquentInvoice()` のように意味のある名前を付けた代表的なドメインフィクスチャを生成するファクトリパターン。

**プロンプト例:**

```text
`AccountBuilder` を基盤にした `AccountMother`（Object Mother）ファクトリを追加し、`trialAccount()`、`pastDueEnterpriseAccount()`、`lockedAccount()` などの代表的なドメイン状態を提供してください。
```

**タグ:** `testing` `fixtures` `domain`

**関連用語:** [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation)

---

## ページオブジェクトモデル（POM） (Page Object Model (POM))

画面やコンポーネントのロケーターとユーザー操作をメソッドとしてカプセル化し、DOM変更の影響からE2Eテストを切り離す設計パターン。

**プロンプト例:**

```text
Playwrightの決済フォーム操作とロケーターを `CheckoutPage` のページオブジェクトモデル（POM）に切り出してください。アクセシビリティのroleロケーターを使い、アサーションはspec側に残してください。
```

**タグ:** `testing` `e2e` `ui-automation`

**関連用語:** [スクリーンプレイパターン](./test-architecture.md#スクリーンプレイパターン-screenplay-pattern) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [アクセシブルネームの設計](../frontend/accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation)

---

## スクリーンプレイパターン (Screenplay Pattern)

巨大なPage Objectを避けるため、Actor（利用者）・Ability（能力）・Task（業務操作）・Question（状態確認）の合成でE2Eテストを構築するSOLID指向のアーキテクチャ。

**プロンプト例:**

```text
複数ロールの承認フローE2Eテストをスクリーンプレイパターン（Screenplay Pattern）にリファクタリングしてください。`Requester` と `Approver` のActor、`SubmitExpense` / `ApproveExpense` タスク、`PendingBalance` クエスチョンに分割してください。
```

**タグ:** `testing` `e2e` `architecture`

**関連用語:** [ページオブジェクトモデル（POM）](./test-architecture.md#ページオブジェクトモデルpom-page-object-model-pom) · [Given-When-Then記法](./test-architecture.md#given-when-then記法-given-when-then)

---

## 仕様化テスト（キャラクタリゼーションテスト） (Characterization Test)

レガシーコードのリファクタリング前に、既存の挙動（仕様外の癖も含む）をそのまま記録・固定して意図しない変化を検知するための安全網テスト。

**プロンプト例:**

```text
`LegacyTaxCalculator` をリファクタリングする前に、現行の地域別エッジケース、端数処理の癖、非課税コードの挙動を固定する仕様化テスト（Characterization Test）を作成してください。
```

**タグ:** `testing` `legacy-code` `refactoring`

**関連用語:** [承認テスト（Approval Testing）](./test-architecture.md#承認テストapproval-testing-approval-testing) · [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing)

---

## 承認テスト（Approval Testing） (Approval Testing)

レポート・SQL・HTMLなどの複雑な出力をシリアライズし、人間が承認したゴールデンファイルとの差分検証を行うことで、脆い大量の手動アサーションを置き換える手法。

**プロンプト例:**

```text
月次請求書ジェネレーターに承認テスト（Approval Testing）を導入してください。タイムスタンプとUUIDをscrubberで正規化したうえで、バージョン管理された `.approved.txt` と差分比較してください。
```

**タグ:** `testing` `golden-master` `regression`

**関連用語:** [仕様化テスト（キャラクタリゼーションテスト）](./test-architecture.md#仕様化テストキャラクタリゼーションテスト-characterization-test) · [テストハーネス](./test-architecture.md#テストハーネス-test-harness) · [ゴールデン評価データセット](../ai-engineering/evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [評価トランスクリプト監査とグレーダー較正（Transcript Review）](../ai-engineering/evaluation-and-guardrails.md#評価トランスクリプト監査とグレーダー較正transcript-review-eval-transcript-review-grader-calibration)

---

## テーブル駆動テスト (Table-Driven Testing)

名前付きの入力と期待結果の配列を単一のテストループで実行するパラメータ化テスト手法。エッジケースを簡潔かつ網羅的に追加・比較できる。

**プロンプト例:**

```text
重複しているcronパーサーのテストをテーブル駆動テスト（Table-Driven Testing）に書き換えてください。ワイルドカード、ステップ間隔、月末境界、うるう年、不正構文を名前付きケースで網羅してください。
```

**タグ:** `testing` `parameterized` `coverage`

**関連用語:** [Arrange-Act-Assert（AAAパターン）](./test-architecture.md#arrange-act-assertaaaパターン-arrange-act-assert-aaa) · [仕様化テスト（キャラクタリゼーションテスト）](./test-architecture.md#仕様化テストキャラクタリゼーションテスト-characterization-test)

---

## ロンドン学派TDD (London School TDD)

境界から外側起点で進め、協調オブジェクトをテストダブルで置き換えることで下位クラス実装前にクリーンなインターフェースと責務分割を設計するモッキスト型TDD。

**プロンプト例:**

```text
`RefundOrchestrator` をロンドン学派TDD（London School TDD）で実装してください。オーケストレーターの契約から着手し、`PaymentGateway` と `LedgerPort` のモックでインターフェースを設計した後に各実装を作ってください。
```

**タグ:** `testing` `tdd` `design`

**関連用語:** [シカゴ学派TDD](./test-architecture.md#シカゴ学派tdd-chicago-school-tdd) · [孤立的単体テスト（Solitary Unit Test）](./test-architecture.md#孤立的単体テストsolitary-unit-test-solitary-unit-test) · [アウトサイドインテスト](./test-architecture.md#アウトサイドインテスト-outside-in-testing)

---

## シカゴ学派TDD (Chicago School TDD)

ドメイン内部から実オブジェクト同士を協調させて最終状態を検証し、テストダブルは外部I/O境界のみに限定することでリファクタリング耐性を高める古典派TDD。

**プロンプト例:**

```text
割引計算エンジンをシカゴ学派TDD（Chicago School TDD）で実装してください。`PricingEngine` を実物の `DiscountRule` や `Money` 値オブジェクトと組み合わせてテストし、内部呼び出しではなく最終金額を検証してください。
```

**タグ:** `testing` `tdd` `design`

**関連用語:** [ロンドン学派TDD](./test-architecture.md#ロンドン学派tdd-london-school-tdd) · [協調的単体テスト（Sociable Unit Test）](./test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test)

---

## 協調的単体テスト（Sociable Unit Test） (Sociable Unit Test)

同一プロセス内の実ドメイン協調クラスをそのまま動かし、DBや外部HTTPなどのプロセス外境界だけを差し替える単体テスト。内部構造への過度な結合を防げる。

**プロンプト例:**

```text
`CartService` の協調的単体テスト（Sociable Unit Test）を書いてください。`TaxCalculator` と `InventoryValidator` は実装をそのまま使い、`ProductRepository` ポートだけをインメモリフェイクに置き換えてください。
```

**タグ:** `testing` `unit-testing` `refactoring`

**関連用語:** [孤立的単体テスト（Solitary Unit Test）](./test-architecture.md#孤立的単体テストsolitary-unit-test-solitary-unit-test) · [シカゴ学派TDD](./test-architecture.md#シカゴ学派tdd-chicago-school-tdd) · [テスティングトロフィー](./test-architecture.md#テスティングトロフィー-testing-trophy) · [DDD集約ルートと不変条件境界](../backend/system-architecture.md#ddd集約ルートと不変条件境界-ddd-aggregate-root-invariant-boundary) · [モジュラーモノリス](../backend/system-architecture.md#モジュラーモノリス-modular-monolith)

---

## 孤立的単体テスト（Solitary Unit Test） (Solitary Unit Test)

対象クラスや関数の直接の依存をすべてテストダブルで置換し、失敗原因をその単体内部に100%限定する単体テスト手法。

**プロンプト例:**

```text
`RetryPolicy` の孤立的単体テスト（Solitary Unit Test）を作成してください。フェイクのスリーパーとスタブ処理を注入し、バックオフ計算とジッター範囲を完全に隔離して検証してください。
```

**タグ:** `testing` `unit-testing` `isolation`

**関連用語:** [協調的単体テスト（Sociable Unit Test）](./test-architecture.md#協調的単体テストsociable-unit-test-sociable-unit-test) · [ロンドン学派TDD](./test-architecture.md#ロンドン学派tdd-london-school-tdd)

---

## テストハーネス (Test Harness)

テスト対象システムの起動、依存スタブや一時DBの注入、入力駆動、高レベル検証と後片付けを共通化する再利用可能なテスト実行基盤。

**プロンプト例:**

```text
再利用可能な `AppTestHarness` テストハーネスを構築してください。空きポートでHTTPサーバーを起動し、分離されたテストDBスキーマとメール送信スタブを接続し、`actAs(user)` と `dispose()` を提供してください。
```

**タグ:** `testing` `infrastructure` `automation`

**関連用語:** [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [長時間実行エージェントハーネス（Agent Harness）](../ai-engineering/agent-workflows.md#長時間実行エージェントハーネスagent-harness-long-running-agent-harness) · [内部開発者プラットフォーム（プラットフォームエンジニアリング／ゴールデンパス）](../devops/deployment-and-release.md#内部開発者プラットフォームプラットフォームエンジニアリングゴールデンパス-internal-developer-platform-platform-engineering-golden-paths)

---

## 密閉テスト（Hermetic Test） (Hermetic Test)

外部ネットワーク・共有ステージング環境・実時刻・ホスト固有の状態に一切依存せず、ローカルでもCIでも常に同一結果を保証する自己完結型テスト。

**プロンプト例:**

```text
Webhook統合テストを完全に密閉テスト（Hermetic Test）化してください。ステージングAPI呼び出しを排除し、時刻を固定してプロセス内モックサーバーに切り替え、外部通信遮断時でも通るようにしてください。
```

**タグ:** `testing` `determinism` `ci`

**関連用語:** [テストハーネス](./test-architecture.md#テストハーネス-test-harness) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [テスティングトロフィー](./test-architecture.md#テスティングトロフィー-testing-trophy) · [ハーメティックビルド](../devops/ci-cd-pipelines.md#ハーメティックビルド-hermetic-build) · [エフェメラルCIランナー](../devops/ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner)

---

## テストフィクスチャ分離 (Test Fixture Isolation)

テストごとのトランザクション・専用スキーマ・一時ディレクトリなどによりテスト間の状態共有を断ち、任意の実行順や並列実行でも結果が変わらないようにする設計原則。

**プロンプト例:**

```text
リポジトリテストで厳格なテストフィクスチャ分離（Test Fixture Isolation）を実装してください。`afterAll` での共有テーブルTRUNCATEをやめ、テスト単位の専用スキーマまたはロールバックに置き換えて並列実行可能にしてください。
```

**タグ:** `testing` `isolation` `database`

**関連用語:** [密閉テスト（Hermetic Test）](./test-architecture.md#密閉テストhermetic-test-hermetic-test) · [テストハーネス](./test-architecture.md#テストハーネス-test-harness) · [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder)

---

## バーティカルスライステスト (Vertical Slice Testing)

HTTPエンドポイントからバリデーション、ドメインロジック、DB永続化まで機能の縦断パス全体を1つの高速なプロセス内テストで検証し、外部サービスのみをモック化する手法。

**プロンプト例:**

```text
`POST /v1/orders` のバーティカルスライステスト（Vertical Slice Testing）を作成してください。実Fastifyルートからバリデーション、ドメイン処理、テスト用Postgresへの保存まで通し、外部Stripe呼び出しだけをモックしてください。
```

**タグ:** `testing` `integration` `architecture`

**関連用語:** [テスティングトロフィー](./test-architecture.md#テスティングトロフィー-testing-trophy) · [アウトサイドインテスト](./test-architecture.md#アウトサイドインテスト-outside-in-testing) · [テストハーネス](./test-architecture.md#テストハーネス-test-harness)

---

## アウトサイドインテスト (Outside-In Testing)

ユーザー視点の失敗する受け入れテストを外側に先に書き、それを満たすために内側の単体テストで実装を駆動していくダブルループ開発手法。

**プロンプト例:**

```text
パスワード再設定フローをアウトサイドインテスト（Outside-In Testing）で実装してください。まずトークン発行〜利用の失敗するAPI受け入れテストを書き、内側のハッシュ検証・有効期限テストで駆動して外側をグリーンにしてください。
```

**タグ:** `testing` `tdd` `acceptance`

**関連用語:** [Given-When-Then記法](./test-architecture.md#given-when-then記法-given-when-then) · [ロンドン学派TDD](./test-architecture.md#ロンドン学派tdd-london-school-tdd) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing)

---

## ハンブルオブジェクトパターン (Humble Object Pattern)

UIフレームワークや非同期ランタイムなどテスト困難な境界から分岐・ドメインロジックをすべて純粋な協調オブジェクトへ抽出し、元の境界をロジックを持たない薄いラッパーにする設計パターン。

**プロンプト例:**

```text
`CheckoutController` をハンブルオブジェクトパターン（Humble Object Pattern）でリファクタリングしてください。割引・税計算・在庫判定を純粋な `CheckoutDecisionEngine` へ移して単体テストを書き、ルートハンドラは薄い委譲だけにしてください。
```

**タグ:** `testing` `architecture` `testability`

**関連用語:** [テストシーム（継ぎ目）](./test-doubles-and-isolation.md#テストシーム継ぎ目-test-seam) · [孤立的単体テスト（Solitary Unit Test）](./test-architecture.md#孤立的単体テストsolitary-unit-test-solitary-unit-test) · [皮下テスト（サブキューテニアステスト）](./test-architecture.md#皮下テストサブキューテニアステスト-subcutaneous-test) · [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](../backend/system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [ヘッドレスコンポーネントパターン](../frontend/rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern)

---

## 皮下テスト（サブキューテニアステスト） (Subcutaneous Test)

UI層のすぐ下（プレゼンター、コントローラー、アプリケーションサービス層）から直接業務フローを検証する機能テスト。ブラウザ操作の脆さや実行コストを避けつつ高い信頼性を得る。

**プロンプト例:**

```text
一括請求承認の遅いPlaywrightテストを皮下テスト（Subcutaneous Test）へ置き換えてください。認証済みコンテキストとテストDBで `InvoiceApplicationService` を直接呼び出し、ブラウザテストは1件のスモーク確認のみに絞ってください。
```

**タグ:** `testing` `architecture` `functional`

**関連用語:** [ハンブルオブジェクトパターン](./test-architecture.md#ハンブルオブジェクトパターン-humble-object-pattern) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [ブロードスタックテスト](./test-architecture.md#ブロードスタックテスト-broad-stack-test) · [ページオブジェクトモデル（POM）](./test-architecture.md#ページオブジェクトモデルpom-page-object-model-pom) · [ヘキサゴナルアーキテクチャ（ポート＆アダプター）](../backend/system-architecture.md#ヘキサゴナルアーキテクチャポートアダプター-hexagonal-architecture-ports-adapters) · [ヘッドレスコンポーネントパターン](../frontend/rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern)

---

## ナロー統合テスト (Narrow Integration Test)

単一の外部境界（1つのリポジトリとローカルDBコンテナ、または1つのHTTPクライアントとローカルスタブなど）だけに範囲を絞り、システム全体を起動せずにSQLやシリアライズ、エラー変換を検証する統合テスト。

**プロンプト例:**

```text
`StripePaymentAdapter` のナロー統合テスト（Narrow Integration Test）を作成してください。APIサーバー全体は起動せず、ローカルのWireMockに対して冪等性ヘッダー、429 Retry-After解析、Webhook署名検証を確認してください。
```

**タグ:** `testing` `integration` `boundary`

**関連用語:** [ブロードスタックテスト](./test-architecture.md#ブロードスタックテスト-broad-stack-test) · [コンポーネントテスト](./test-architecture.md#コンポーネントテスト-component-test) · [一時テストコンテナ（Testcontainers）](./test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [ネットワーク層インターセプトモック](./test-doubles-and-isolation.md#ネットワーク層インターセプトモック-network-interception-mocking) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates)

---

## ブロードスタックテスト (Broad-Stack Test)

UI・API・サービス・永続化層などアプリケーションのほぼ全層を通して実行するフルスタックテスト。層間の結線不具合を検出できる反面、遅く原因特定が難しいため必要最小限に抑える。

**プロンプト例:**

```text
E2Eディレクトリを精査し、冗長なブロードスタックテスト（Broad-Stack Test）を収益直結の5つのユーザージャーニーに絞り込み、入力検証や権限のエッジケースはナロー統合テストやコンポーネントテストへ移してください。
```

**タグ:** `testing` `e2e` `strategy`

**関連用語:** [ナロー統合テスト](./test-architecture.md#ナロー統合テスト-narrow-integration-test) · [コンポーネントテスト](./test-architecture.md#コンポーネントテスト-component-test) · [皮下テスト（サブキューテニアステスト）](./test-architecture.md#皮下テストサブキューテニアステスト-subcutaneous-test) · [テスティングトロフィー](./test-architecture.md#テスティングトロフィー-testing-trophy) · [アイスクリームコーン・アンチパターン](./failure-modes-and-anti-patterns.md#アイスクリームコーンアンチパターン-ice-cream-cone-anti-pattern) · [エフェメラルプレビュー環境](../devops/deployment-and-release.md#エフェメラルプレビュー環境-ephemeral-preview-environment) · [外形監視（シンセティックモニタリング）](../devops/observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring)

---

## コンポーネントテスト (Component Test)

外部の下流サービスをテストダブルに置き換えつつ、1つの凝集したアーキテクチャ単位やマイクロサービスを公開境界越しに丸ごと検証するテスト。振る舞いの忠実さと実行速度を両立する。

**プロンプト例:**

```text
`billing-service` マイクロサービスのプロセス内コンポーネントテスト（Component Test）を追加してください。HTTP APIと実Postgresスキーマを起動し、外部の税計算・メール送信サービスのみローカルスタブに差し替えてください。
```

**タグ:** `testing` `architecture` `microservices`

**関連用語:** [ナロー統合テスト](./test-architecture.md#ナロー統合テスト-narrow-integration-test) · [ブロードスタックテスト](./test-architecture.md#ブロードスタックテスト-broad-stack-test) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [テストダブル](./test-doubles-and-isolation.md#テストダブル-test-double) · [モジュラーモノリス](../backend/system-architecture.md#モジュラーモノリス-modular-monolith) · [エフェメラルプレビュー環境](../devops/deployment-and-release.md#エフェメラルプレビュー環境-ephemeral-preview-environment)

---

## 生成メソッド（委譲セットアップ） (Creation Method (Delegated Setup))

テストシナリオに関係する引数だけを受け取って有効なフィクスチャを生成する意図明示的なヘルパー関数。因果入力を隠さずにコンストラクタやスキーマ変更の波及を1箇所に封じ込める。

**プロンプト例:**

```text
`billing.spec.ts` に散在する20行の `new Subscription(...)` 初期化を、`createActiveSubscription({ plan: 'pro', seats: 5 })` のような生成メソッド（Creation Method）へ集約し、必須引数追加時の修正箇所を1箇所にしてください。
```

**タグ:** `testing` `fixtures` `maintainability`

**関連用語:** [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder) · [オブジェクトマザー](./test-architecture.md#オブジェクトマザー-object-mother) · [最小フィクスチャ](./test-architecture.md#最小フィクスチャ-minimal-fixture) · [ミステリーゲスト・アンチパターン](./failure-modes-and-anti-patterns.md#ミステリーゲストアンチパターン-mystery-guest-anti-pattern)

---

## 最小フィクスチャ (Minimal Fixture)

単一テストケースの実行と検証に厳密に必要な最小限のオブジェクト・レコード・属性だけを構築する方針。テストを高速・自明に保ち、無関係なスキーマ変更の影響を断つ。

**プロンプト例:**

```text
`shipping-rate.spec.ts` のセットアップを最小フィクスチャ（Minimal Fixture）に絞り込んでください。顧客・決済・在庫テーブル一式をシードするのをやめ、送料計算に必要な配送先国と荷物重量だけを構築してください。
```

**タグ:** `testing` `fixtures` `readability`

**関連用語:** [生成メソッド（委譲セットアップ）](./test-architecture.md#生成メソッド委譲セットアップ-creation-method-delegated-setup) · [テストデータビルダー](./test-architecture.md#テストデータビルダー-test-data-builder) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [ミステリーゲスト・アンチパターン](./failure-modes-and-anti-patterns.md#ミステリーゲストアンチパターン-mystery-guest-anti-pattern)
