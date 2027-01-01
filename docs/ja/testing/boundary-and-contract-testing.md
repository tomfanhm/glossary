---
title: "境界・契約・高度な検証テスト"
domain: testing
topic: boundary-and-contract-testing
lang: ja
tags:
  - testing
  - boundary-and-contract-testing
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/testing/boundary-and-contract-testing.md) | [繁體中文](../../zh-Hant/testing/boundary-and-contract-testing.md) | **日本語**

# 境界・契約・高度な検証テスト

> **テスト** — 契約テスト・プロパティベーステスト・ミューテーションテスト・組み合わせテスト・ビジュアル／アクセシビリティ検証など、通常の例示テストでは見逃す欠陥を捕捉する高度な検証手法。

## このページの用語

- [コンシューマー駆動契約テスト（CDCT） (Consumer-Driven Contract Testing (CDCT))](#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct)
- [プロバイダー契約検証 (Provider Contract Verification)](#プロバイダー契約検証-provider-contract-verification)
- [OpenAPI／スキーマ契約検証 (OpenAPI / Schema Contract Validation)](#openapiスキーマ契約検証-openapi-schema-contract-validation)
- [プロパティベーステスト（PBT） (Property-Based Testing (PBT))](#プロパティベーステストpbt-property-based-testing-pbt)
- [反例の縮小（シュリンキング） (Counterexample Shrinking)](#反例の縮小シュリンキング-counterexample-shrinking)
- [メタモルフィックテスト (Metamorphic Testing)](#メタモルフィックテスト-metamorphic-testing)
- [ミューテーションテスト (Mutation Testing)](#ミューテーションテスト-mutation-testing)
- [等価ミュータント (Equivalent Mutant)](#等価ミュータント-equivalent-mutant)
- [境界値分析（BVA） (Boundary Value Analysis (BVA))](#境界値分析bva-boundary-value-analysis-bva)
- [同値分割法 (Equivalence Partitioning)](#同値分割法-equivalence-partitioning)
- [ペアワイズテスト（オールペア法） (Pairwise (All-Pairs) Testing)](#ペアワイズテストオールペア法-pairwise-all-pairs-testing)
- [モデルベース／ステートマシンテスト (Model-Based / State Machine Testing)](#モデルベースステートマシンテスト-model-based-state-machine-testing)
- [差分テスト（Differential Testing） (Differential Testing)](#差分テストdifferential-testing-differential-testing)
- [ラウンドトリップ特性 (Round-Trip Property)](#ラウンドトリップ特性-round-trip-property)
- [べき等性テスト (Idempotency Testing)](#べき等性テスト-idempotency-testing)
- [構造スナップショットテスト (Structural Snapshot Testing)](#構造スナップショットテスト-structural-snapshot-testing)
- [ビジュアルリグレッションテスト (Visual Regression Testing)](#ビジュアルリグレッションテスト-visual-regression-testing)
- [自動アクセシビリティテスト (Automated Accessibility Testing)](#自動アクセシビリティテスト-automated-accessibility-testing)
- [実例による仕様（テスト・アズ・データ） (Specification by Example (Tests as Data))](#実例による仕様テストアズデータ-specification-by-example-tests-as-data)

---

## コンシューマー駆動契約テスト（CDCT） (Consumer-Driven Contract Testing (CDCT))

API利用者（コンシューマー）が実際に依存するエンドポイント・フィールド・ステータスコードを実行可能な契約（Pact等）として定義し、重いE2Eなしで破壊的変更を防止する手法。

**プロンプト例:**

```text
`GET /v1/customers/:id` を呼ぶ `BillingClient` にPactのコンシューマー駆動契約テスト（CDCT）を追加してください。実際に参照する `id`・`currency`・`tax_exempt` のみを検証し、未使用フィールドの進化を妨げないようにしてください。
```

**タグ:** `testing` `contract-testing` `microservices`

**関連用語:** [プロバイダー契約検証](./boundary-and-contract-testing.md#プロバイダー契約検証-provider-contract-verification) · [OpenAPI／スキーマ契約検証](./boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation) · [モックドリフト](./test-doubles-and-isolation.md#モックドリフト-mock-drift) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [意図しない破壊的スキーマ変更](../backend/api-design.md#意図しない破壊的スキーマ変更-accidental-breaking-schema-evolution)

---

## プロバイダー契約検証 (Provider Contract Verification)

コンシューマー側が公開した契約をブローカーから取得し、必要なプロバイダー状態を準備したうえでCI上の実サービスに対してリプレイ検証するサーバー側の契約テスト工程。

**プロンプト例:**

```text
Customer APIのCIにPactのプロバイダー契約検証（Provider Contract Verification）を組み込んでください。`customer exists` と `customer not found` の状態ハンドラーを用意し、プロセス内サーバーで全契約を検証してください。
```

**タグ:** `testing` `contract-testing` `ci`

**関連用語:** [コンシューマー駆動契約テスト（CDCT）](./boundary-and-contract-testing.md#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct) · [OpenAPI／スキーマ契約検証](./boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation) · [テストハーネス](./test-architecture.md#テストハーネス-test-harness)

---

## OpenAPI／スキーマ契約検証 (OpenAPI / Schema Contract Validation)

統合テスト中の実HTTPリクエスト／レスポンスやイベントをOpenAPI・JSON Schema・Protobuf仕様に対して自動検証し、ドキュメントと実装の乖離を機械的に防ぐ手法。

**プロンプト例:**

```text
HTTP統合テストハーネスにOpenAPIレスポンス検証（Schema Contract Validation）を組み込み、すべてのテスト応答を `openapi.yaml` に対してステータスコード・必須項目・enum・余剰プロパティまで自動検証してください。
```

**タグ:** `testing` `contract-testing` `api`

**関連用語:** [コンシューマー駆動契約テスト（CDCT）](./boundary-and-contract-testing.md#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct) · [プロバイダー契約検証](./boundary-and-contract-testing.md#プロバイダー契約検証-provider-contract-verification) · [モックドリフト](./test-doubles-and-isolation.md#モックドリフト-mock-drift) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [意図しない破壊的スキーマ変更](../backend/api-design.md#意図しない破壊的スキーマ変更-accidental-breaking-schema-evolution)

---

## プロパティベーステスト（PBT） (Property-Based Testing (PBT))

手動の例示ではなく、fast-check・Hypothesis・proptest等で数百件のランダム入力を自動生成して普遍的な不変条件（インバリアント）を検証し、想定外の境界バグを発見する手法。

**プロンプト例:**

```text
`fast-check` を使って金額割り勘関数のプロパティベーステスト（PBT）を書いてください。任意の総額（0セント以上）と人数（1人以上）に対し、分配額の合計が常に総額と一致し、各分配額の差が1セント以内であることを検証してください。
```

**タグ:** `testing` `invariants` `generative`

**関連用語:** [反例の縮小（シュリンキング）](./boundary-and-contract-testing.md#反例の縮小シュリンキング-counterexample-shrinking) · [ラウンドトリップ特性](./boundary-and-contract-testing.md#ラウンドトリップ特性-round-trip-property) · [モデルベース／ステートマシンテスト](./boundary-and-contract-testing.md#モデルベースステートマシンテスト-model-based-state-machine-testing) · [決定的ロジックへのオフロード（Deterministic Logic Offloading）](../ai-engineering/llm-integration.md#決定的ロジックへのオフロードdeterministic-logic-offloading-deterministic-logic-offloading) · [陽的オイラー法のエネルギー発散（積分不安定化）](../game-dev/failure-modes.md#陽的オイラー法のエネルギー発散積分不安定化-explicit-euler-energy-blowup-integrator-instability)

---

## 反例の縮小（シュリンキング） (Counterexample Shrinking)

プロパティベーステストで失敗入力が見つかった際、同じバグを再現する最小・最単純な入力まで自動簡約化し、そのまま回帰テスト化できるようにする仕組み。

**プロンプト例:**

```text
ASTノードのカスタム `Arbitrary` 生成器を `.filter()` に頼らず合成可能なコンビネータで実装し、反例の縮小（Counterexample Shrinking）が最小の2ノード構造まで綺麗に縮約できるようにしてください。
```

**タグ:** `testing` `pbt` `debugging`

**関連用語:** [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [シード固定PRNG](./test-doubles-and-isolation.md#シード固定prng-seeded-prng)

---

## メタモルフィックテスト (Metamorphic Testing)

検索ランキング・経路探索・推薦エンジンなど厳密な正解値（オラクル）を定めにくいシステムに対し、入力変換に伴う出力間の必然的な関係式を検証する手法。

**プロンプト例:**

```text
全文検索APIにメタモルフィックテスト（Metamorphic Testing）を追加してください。絞り込み条件を追加してもヒット総数が増えないこと、同義語クエリの語順を入れ替えても上位5件の集合が変わらないことを検証してください。
```

**タグ:** `testing` `invariants` `search-and-ml`

**関連用語:** [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [差分テスト（Differential Testing）](./boundary-and-contract-testing.md#差分テストdifferential-testing-differential-testing) · [LLM-as-a-Judge](../ai-engineering/evaluation-and-guardrails.md#llm-as-a-judge)

---

## ミューテーションテスト (Mutation Testing)

StrykerやPITest等で `<` を `<=` に変える・条件を反転するなど微小な人工バグ（ミュータント）を自動注入し、テストスイートが実際に失敗して検知できるかを測定する手法。

**プロンプト例:**

```text
`src/domain/pricing/` に対してStrykerでミューテーションテスト（Mutation Testing）を実行し、スコア85%以上を基準として生き残った境界条件・分岐ミュータントをすべて撃破するアサーションを追加してください。
```

**タグ:** `testing` `test-quality` `verification`

**関連用語:** [等価ミュータント](./boundary-and-contract-testing.md#等価ミュータント-equivalent-mutant) · [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva)

---

## 等価ミュータント (Equivalent Mutant)

構文は変更されているものの実行時の観測可能な振る舞いが元のコードと完全に同一で、どんなテストでも検知不可能なミュータント。冗長コードの発見や目標スコア調整に役立つ。

**プロンプト例:**

```text
`date-range.ts` で生き残ったミュータントを精査し、真の等価ミュータント（Equivalent Mutant、冗長なガード条件など）を特定して不要分岐を整理し、残るものだけ理由付きで除外設定してください。
```

**タグ:** `testing` `mutation-testing` `analysis`

**関連用語:** [ミューテーションテスト](./boundary-and-contract-testing.md#ミューテーションテスト-mutation-testing)

---

## 境界値分析（BVA） (Boundary Value Analysis (BVA))

`min-1`・`min`・`min+1`・`max-1`・`max`・`max+1` や空・1件など、オフバイワンや不等号ミスが集中する境界付近を体系的に狙い撃ちするブラックボックステスト設計技法。

**プロンプト例:**

```text
ページネーションの `limit`（1..100）とファイルアップロード上限（5 MiB）のバリデータに境界値分析（Boundary Value Analysis）を適用し、`0, 1, 2, 99, 100, 101` および `5MiB±1B` を網羅してください。
```

**タグ:** `testing` `black-box` `edge-cases`

**関連用語:** [同値分割法](./boundary-and-contract-testing.md#同値分割法-equivalence-partitioning) · [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing) · [ミューテーションテスト](./boundary-and-contract-testing.md#ミューテーションテスト-mutation-testing)

---

## 同値分割法 (Equivalence Partitioning)

入力ドメインを同じ処理経路を通るはずの有効・無効な同値クラスに分割し、各クラスから代表値を選んで最小限のテストケースで仕様を網羅する設計技法。

**プロンプト例:**

```text
VAT番号バリデータのテストを同値分割法（Equivalence Partitioning）で設計してください。有効EU形式・非EU国コード・チェックサム不正・接頭辞欠落・空白混入・空値の各クラスから代表ケースを1件ずつ選んでください。
```

**タグ:** `testing` `black-box` `test-design`

**関連用語:** [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva) · [ペアワイズテスト（オールペア法）](./boundary-and-contract-testing.md#ペアワイズテストオールペア法-pairwise-all-pairs-testing) · [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing)

---

## ペアワイズテスト（オールペア法） (Pairwise (All-Pairs) Testing)

任意の2パラメータの値の組み合わせがすべて最低1回出現するテスト集合を生成し、数千通りの直積組み合わせを小さな高検出力マトリクスへ圧縮する組み合わせテスト技法。

**プロンプト例:**

```text
決済設定（通貨: USD/EUR/JPY、決済手段: card/SEPA/ApplePay、税区分: EU/US/exempt、クーポン: none/percent/fixed）に対してペアワイズテスト（Pairwise Testing）マトリクスを生成してください。
```

**タグ:** `testing` `combinatorial` `test-design`

**関連用語:** [同値分割法](./boundary-and-contract-testing.md#同値分割法-equivalence-partitioning) · [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing) · [フィーチャーフラグ負債と組み合わせ爆発（アンチパターン）](../devops/failure-modes-and-anti-patterns.md#フィーチャーフラグ負債と組み合わせ爆発アンチパターン-feature-flag-debt-combinatorial-explosion-anti-pattern)

---

## モデルベース／ステートマシンテスト (Model-Based / State Machine Testing)

状態を持つコマンド列（作成・更新・キャンセル・返金など）をランダム生成して実システムと単純な参照モデルの両方で実行・比較し、不正な状態遷移や順序依存バグを発見する手法。

**プロンプト例:**

```text
`fast-check` で `OrderStateMachine` のモデルベース／ステートマシンテストを実装してください。`addItem`・`applyCoupon`・`submit`・`cancel`・`refund` コマンドを定義し、各遷移後に単純な参照モデルと状態比較してください。
```

**タグ:** `testing` `pbt` `stateful`

**関連用語:** [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [反例の縮小（シュリンキング）](./boundary-and-contract-testing.md#反例の縮小シュリンキング-counterexample-shrinking) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [トラジェクトリ評価（実行軌跡評価）](../ai-engineering/evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [ステートマシン](../game-dev/mechanics.md#ステートマシン-state-machine) · [階層型ステートマシン（HSM）](../game-dev/engine-architecture.md#階層型ステートマシンhsm-hierarchical-state-machine-hsm)

---

## 差分テスト（Differential Testing） (Differential Testing)

旧実装と新実装、あるいは単純な参照実装と最適化実装の2つに同一入力を与え、出力の不一致をバグとして検出する検証手法。リプレイスや最適化の安全検証に極めて有効。

**プロンプト例:**

```text
新しいRust/WASM製Markdownパーサーと旧JSパーサーを比較する差分テスト（Differential Testing）ハーネスを作成し、500件の実データとランダム入力でAST出力が完全一致することを検証してください。
```

**タグ:** `testing` `migration` `verification`

**関連用語:** [メタモルフィックテスト](./boundary-and-contract-testing.md#メタモルフィックテスト-metamorphic-testing) · [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [仕様化テスト（キャラクタリゼーションテスト）](./test-architecture.md#仕様化テストキャラクタリゼーションテスト-characterization-test) · [トラフィックシャドーイング](../devops/deployment-and-release.md#トラフィックシャドーイング-traffic-shadowing) · [ペアワイズ評価](../ai-engineering/evaluation-and-guardrails.md#ペアワイズ評価-pairwise-evaluation)

---

## ラウンドトリップ特性 (Round-Trip Property)

`decode(encode(x)) === x` や `parse(format(ast))` のように互いに逆変換となる処理の往復で情報が欠損・変質しないことを任意入力で検証する代数的テスト不変条件。

**プロンプト例:**

```text
カーソルエンコーダー／デコーダーにラウンドトリップ特性テスト（Round-Trip Property）を追加し、任意のUTF-8文字列・負のタイムスタンプ・最大安全整数で `decodeCursor(encodeCursor(payload))` が元データと完全一致することを検証してください。
```

**タグ:** `testing` `serialization` `invariants`

**関連用語:** [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva)

---

## べき等性テスト (Idempotency Testing)

コマンド・Webhookハンドラー・マイグレーション・APIを同じキーで連続または並列に2回実行しても、1回実行時とシステム状態が同一で重複副作用が起きないことを明示的に検証するテスト。

**プロンプト例:**

```text
Stripeの `invoice.paid` Webhookハンドラーにべき等性テスト（Idempotency Testing）を追加してください。同一ペイロードを連続2回および同時並列2回送信し、仕訳レコードと領収書メールが1件のみ生成されることを検証してください。
```

**タグ:** `testing` `reliability` `invariants`

**関連用語:** [べき等性](../backend/api-design.md#べき等性-idempotency) · [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [トランザクショナルインボックスパターン](../backend/system-architecture.md#トランザクショナルインボックスパターン-transactional-inbox-pattern) · [At-Least-Once配信とべき等コンシューマー](../backend/system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer)

---

## 構造スナップショットテスト (Structural Snapshot Testing)

AST・生成SQL・エラー構造・限定DOMサブツリーなどの小さく決定論的な出力をインラインまたはファイルスナップショットとして固定し、意図しない回帰を検知する手法。

**プロンプト例:**

```text
ページ全体のHTMLスナップショットではなく、クエリビルダーの生成SQL文字列とGraphQLエラー構造に限定して小さなインラインスナップショット（`toMatchInlineSnapshot`）を使ってください。
```

**タグ:** `testing` `regression` `ui`

**関連用語:** [承認テスト（Approval Testing）](./test-architecture.md#承認テストapproval-testing-approval-testing) · [ビジュアルリグレッションテスト](./boundary-and-contract-testing.md#ビジュアルリグレッションテスト-visual-regression-testing) · [リコンシリエーションとキー付き差分更新](../frontend/rendering-and-architecture.md#リコンシリエーションとキー付き差分更新-reconciliation-keyed-diffing)

---

## ビジュアルリグレッションテスト (Visual Regression Testing)

決定論的なブラウザ環境で各ビューポート・テーマのスクリーンショットを取得し、ピクセル／知覚差分でCSSレイアウト崩れ・見切れ・重なりを自動検知する手法。

**プロンプト例:**

```text
価格表コンポーネントにPlaywrightの `toHaveScreenshot` によるビジュアルリグレッションテストを追加してください。デスクトップ（1440px）・モバイル（375px）のライト／ダーク両モードを対象とし、アニメーション無効化と動的日付マスクを行ってください。
```

**タグ:** `testing` `ui` `e2e`

**関連用語:** [構造スナップショットテスト](./boundary-and-contract-testing.md#構造スナップショットテスト-structural-snapshot-testing) · [ページオブジェクトモデル（POM）](./test-architecture.md#ページオブジェクトモデルpom-page-object-model-pom) · [自動アクセシビリティテスト](./boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing) · [CLS（累積レイアウトシフト）対策](../frontend/performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [コンポーネント状態マトリクス](../ui-ux/information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [エッジケースUIストレステスト](../ui-ux/information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [ローディングフリッカー（スピナーのちらつき）](../ui-ux/failure-modes-and-anti-patterns.md#ローディングフリッカースピナーのちらつき-loading-state-flicker-flash-of-spinner)

---

## 自動アクセシビリティテスト (Automated Accessibility Testing)

`axe-core` 等のWCAG／ARIA自動検査に加え、キーボード操作・フォーカストラップ・アクセシブル名の検証をコンポーネント／E2Eテストへ組み込み、CIでa11y退行を防ぐ手法。

**プロンプト例:**

```text
モーダルダイアログのE2Eテストに `@axe-core/playwright` を組み込み、WCAG 2.1 AAの重大違反で失敗させたうえで、TabキーによるフォーカストラップとEscape終了時のフォーカス復帰を検証してください。
```

**タグ:** `testing` `accessibility` `ui`

**関連用語:** [ビジュアルリグレッションテスト](./boundary-and-contract-testing.md#ビジュアルリグレッションテスト-visual-regression-testing) · [ページオブジェクトモデル（POM）](./test-architecture.md#ページオブジェクトモデルpom-page-object-model-pom) · [フォーカストラップ](../frontend/accessibility-engineering.md#フォーカストラップ-focus-trap) · [アクセシブルネームの設計](../frontend/accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [セマンティックランドマーク領域](../frontend/accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [色に依存しないシグニファイア](../ui-ux/information-architecture-and-systems.md#色に依存しないシグニファイア-color-independent-signifiers) · [タッチターゲットサイズ](../ui-ux/information-architecture-and-systems.md#タッチターゲットサイズ-touch-target-sizing) · [DivスープとARIA過剰設計（ARIA第一原則違反）](../frontend/failure-modes-and-anti-patterns.md#divスープとaria過剰設計aria第一原則違反-div-soup-aria-over-engineering-first-rule-of-aria-violation) · [アクセシブルなコンボボックスパターン](../frontend/accessibility-engineering.md#アクセシブルなコンボボックスパターン-accessible-combobox-pattern) · [SPAルート遷移時のフォーカス管理と通知](../frontend/accessibility-engineering.md#spaルート遷移時のフォーカス管理と通知-spa-route-change-focus-announcement)

---

## 実例による仕様（テスト・アズ・データ） (Specification by Example (Tests as Data))

複雑な業務ルールをテスト実行コードから分離した構造化テーブルや宣言的データとして記述し、ドメイン専門家と自動テストが単一の実行可能な仕様を共有する手法。

**プロンプト例:**

```text
累進課税ロジックのテストを実例による仕様（Specification by Example / Tests as Data）へリファクタリングしてください。入力と期待結果のシナリオを宣言的な `tax-scenarios.json` へ分離し、薄い汎用ランナーで検証して新規ルール追加時のテストコード重複をなくしてください。
```

**タグ:** `testing` `specification` `domain-rules`

**関連用語:** [Given-When-Then記法](./test-architecture.md#given-when-then記法-given-when-then) · [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing) · [承認テスト（Approval Testing）](./test-architecture.md#承認テストapproval-testing-approval-testing) · [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva) · [評価駆動開発（Eval-Driven Development）](../ai-engineering/evaluation-and-guardrails.md#評価駆動開発eval-driven-development-eval-driven-development-edd) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design)
