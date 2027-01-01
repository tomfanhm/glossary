---
title: "テスト信頼性・並行性・スイート健全性"
domain: testing
topic: reliability-and-test-quality
lang: ja
tags:
  - testing
  - reliability-and-test-quality
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/testing/reliability-and-test-quality.md) | [繁體中文](../../zh-Hant/testing/reliability-and-test-quality.md) | **日本語**

# テスト信頼性・並行性・スイート健全性

> **テスト** — フレーキーテストの排除、競合状態・リークの検出、負荷耐性の検証、そしてCIテストスイートを高速かつ高信頼に保つためのエンジニアリング用語集。

## このページの用語

- [フレーキーテスト隔離（Quarantine） (Flaky Test Quarantine)](#フレーキーテスト隔離quarantine-flaky-test-quarantine)
- [テスト実行順のランダム化 (Test Order Randomization)](#テスト実行順のランダム化-test-order-randomization)
- [決定論的並行テスト (Deterministic Concurrency Testing)](#決定論的並行テスト-deterministic-concurrency-testing)
- [データ競合検出 (Data Race Detection)](#データ競合検出-data-race-detection)
- [ソーク（耐久）テスト (Soak (Endurance) Testing)](#ソーク耐久テスト-soak-endurance-testing)
- [スパイクテスト (Spike Testing)](#スパイクテスト-spike-testing)
- [ストレス／ブレークポイントテスト (Stress & Breakpoint Testing)](#ストレスブレークポイントテスト-stress-breakpoint-testing)
- [ブランチ／条件カバレッジ (Branch & Condition Coverage)](#ブランチ条件カバレッジ-branch-condition-coverage)
- [テスト影響分析（TIA） (Test Impact Analysis (TIA))](#テスト影響分析tia-test-impact-analysis-tia)
- [並列テストシャーディング (Parallel Test Sharding)](#並列テストシャーディング-parallel-test-sharding)
- [スモークテストスイート (Smoke Test Suite)](#スモークテストスイート-smoke-test-suite)
- [回帰テストガード (Regression Test Guard)](#回帰テストガード-regression-test-guard)
- [テストオラクル設計 (Test Oracle Design)](#テストオラクル設計-test-oracle-design)
- [アサーションルーレット (Assertion Roulette)](#アサーションルーレット-assertion-roulette)
- [メモリ／リソースリークテスト (Memory & Resource Leak Testing)](#メモリリソースリークテスト-memory-resource-leak-testing)

---

## フレーキーテスト隔離（Quarantine） (Flaky Test Quarantine)

非決定的に失敗するテストを修正期限付きでマージ非ブロッキングの隔離スイートへ退避し、CIへの信頼低下や思考停止のリラン習慣を防ぐ運用パターン。

**プロンプト例:**

```text
断続的に落ちるWebSocket再接続テストに `@quarantine` とIssue #482を付与し、CIでは非ブロッキングジョブで失敗率を集計しつつ20回連続実行して根本原因を特定してください。
```

**タグ:** `testing` `flakiness` `ci`

**関連用語:** [テスト実行順のランダム化](./reliability-and-test-quality.md#テスト実行順のランダム化-test-order-randomization) · [非同期ポーリングアサーション](./test-doubles-and-isolation.md#非同期ポーリングアサーション-async-polling-assertion-awaitility) · [共有可変状態のリーク](./test-doubles-and-isolation.md#共有可変状態のリーク-shared-mutable-state-leakage) · [マージキュー](../devops/ci-cd-pipelines.md#マージキュー-merge-queue) · [トランクベース開発](../devops/ci-cd-pipelines.md#トランクベース開発-trunk-based-development) · [Pass@k と Pass^k 信頼性指標](../ai-engineering/evaluation-and-guardrails.md#passk-と-passk-信頼性指標-passk-passk-reliability)

---

## テスト実行順のランダム化 (Test Order Randomization)

ログに記録されるシード値でテストの実行順序を毎回シャッフルし、暗黙のテスト間依存や共有状態汚染を即座に炙り出す検証手法。

**プロンプト例:**

```text
Vitestでテスト実行順のランダム化（`sequence.shuffle: true`）を有効にし、CIログへシード値を出力して `--sequence.seed` でローカル再現できるようにしてください。
```

**タグ:** `testing` `isolation` `determinism`

**関連用語:** [共有可変状態のリーク](./test-doubles-and-isolation.md#共有可変状態のリーク-shared-mutable-state-leakage) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [シード固定PRNG](./test-doubles-and-isolation.md#シード固定prng-seeded-prng)

---

## 決定論的並行テスト (Deterministic Concurrency Testing)

バリア・ラッチ・Rust Loom・制御付きPromiseゲートなどを使い、運任せではなく意図したスレッド／非同期インターリーブを確実に再現して競合バグを検証する手法。

**プロンプト例:**

```text
`InventoryReservation` に対し、遅延バリアゲートを用いた決定論的並行テストを書いてください。2つの `reserve(sku, 1)` が両方ともコミット前に `stock = 1` を読むタイミングを強制再現し、楽観ロックで過剰引当を防げることを証明してください。
```

**タグ:** `testing` `concurrency` `determinism`

**関連用語:** [データ競合検出](./reliability-and-test-quality.md#データ競合検出-data-race-detection) · [べき等性テスト](./boundary-and-contract-testing.md#べき等性テスト-idempotency-testing) · [楽観的ロック](../backend/database-modeling.md#楽観的ロック-optimistic-locking) · [デッドロック防止と正規ロック順序](../backend/concurrency-resilience.md#デッドロック防止と正規ロック順序-deadlock-prevention-canonical-lock-ordering) · [原子的Upsert（ON CONFLICT / MERGE）](../backend/database-modeling.md#原子的upserton-conflict-merge-atomic-upsert-on-conflict-merge) · [TOCTOU（検査と使用の時間差）競合状態](../security/failure-modes-and-anti-patterns.md#toctou検査と使用の時間差競合状態-toctou-time-of-check-to-time-of-use-race-condition) · [ライトスキュー異常（Write Skew）](../backend/database-modeling.md#ライトスキュー異常write-skew-write-skew-anomaly) · [二重送信レース（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#二重送信レースdouble-submit-race-double-submit-duplicate-mutation-race)

---

## データ競合検出 (Data Race Detection)

`go test -race` やThreadSanitizer（TSan）などの動的計装下でテストを実行し、同期されていない並行メモリアクセスを確実に検出する検証手法。

**プロンプト例:**

```text
インメモリキャッシュとワーカープールを対象に `go test -race -count=3 ./...` を実行するCIジョブを追加し、未同期の並行読み書きを検知したら即座にビルド失敗にしてください。
```

**タグ:** `testing` `concurrency` `memory-safety`

**関連用語:** [決定論的並行テスト](./reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing) · [ソーク（耐久）テスト](./reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing)

---

## ソーク（耐久）テスト (Soak (Endurance) Testing)

数分ではなく数時間にわたり本番相当の負荷を継続印加し、短時間ベンチマークでは見逃すメモリリーク・コネクションプール枯渇・FDリーク・GC劣化を炙り出す手法。

**プロンプト例:**

```text
ステージング環境へ200 RPSを4時間維持するk6ソークテスト（Soak Testing）スクリプトを作成してください。p95レイテンシ150ms未満・エラー率0.1%未満・RSSメモリが単調増加しないことを検証してください。
```

**タグ:** `testing` `performance` `reliability`

**関連用語:** [メモリ／リソースリークテスト](./reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [スパイクテスト](./reliability-and-test-quality.md#スパイクテスト-spike-testing) · [ストレス／ブレークポイントテスト](./reliability-and-test-quality.md#ストレスブレークポイントテスト-stress-breakpoint-testing) · [カオスエンジニアリング](../devops/observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [レイテンシヒストグラム分位点（p50/p95/p99）](../devops/observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99) · [コネクションプール枯渇とネスト取得デッドロック](../backend/database-modeling.md#コネクションプール枯渇とネスト取得デッドロック-connection-pool-exhaustion-nested-checkout-deadlock)

---

## スパイクテスト (Spike Testing)

数秒で平常時の10倍といった急激なトラフィック急増と急減を発生させ、レート制限・バックプレッシャー・オートスケール追従・スパイク後の正常復帰を検証する負荷テスト。

**プロンプト例:**

```text
10秒で50 VUから1,000 VUへ急増させ2分維持した後に50 VUへ戻すk6スパイクテストを作成し、HTTP 429の負荷制限が適切に働き、終了後30秒以内にp95レイテンシが回復することを検証してください。
```

**タグ:** `testing` `performance` `scalability`

**関連用語:** [ソーク（耐久）テスト](./reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing) · [ストレス／ブレークポイントテスト](./reliability-and-test-quality.md#ストレスブレークポイントテスト-stress-breakpoint-testing) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [Horizontal Pod Autoscaler（HPA）](../devops/containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [4つのゴールデンシグナル](../devops/observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure)

---

## ストレス／ブレークポイントテスト (Stress & Breakpoint Testing)

想定キャパシティを超えてSLA違反や障害が発生するまで負荷を段階的に増やし続け、飽和上限・最初のボトルネック資源・破綻時の挙動を特定する負荷テスト。

**プロンプト例:**

```text
100 RPSから3,000 RPSまで段階的に増加させ、`p99 > 1000ms` または `error_rate > 2%` で `abortOnFail: true` 停止するk6ブレークポイントテストを作成し、現行APIの飽和上限を特定してください。
```

**タグ:** `testing` `performance` `capacity`

**関連用語:** [ソーク（耐久）テスト](./reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing) · [スパイクテスト](./reliability-and-test-quality.md#スパイクテスト-spike-testing) · [USEメソッド（Utilization・Saturation・Errors）](../devops/observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [リソースリクエストとリミット](../devops/containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits)

---

## ブランチ／条件カバレッジ (Branch & Condition Coverage)

単なる行カバレッジではなく、すべての条件分岐と短絡評価（`&&`/`||`）の真偽両方の経路が実行されたかを計測する、はるかに実効性の高いカバレッジ指標。

**プロンプト例:**

```text
Vitest／Istanbulのカバレッジ閾値で `src/domain/` に90%以上のブランチカバレッジ（Branch Coverage）を強制し、すべての三項演算子と `&&`/`||` ガードの真偽両経路をカバーするテストを追加してください。
```

**タグ:** `testing` `coverage` `test-quality`

**関連用語:** [ミューテーションテスト](./boundary-and-contract-testing.md#ミューテーションテスト-mutation-testing) · [境界値分析（BVA）](./boundary-and-contract-testing.md#境界値分析bva-boundary-value-analysis-bva)

---

## テスト影響分析（TIA） (Test Impact Analysis (TIA))

依存グラフやテスト別カバレッジマップを用いて差分から影響を受けるテストだけを選別実行し、PRのCIフィードバックを大幅に高速化する手法（mainでは全件実行を維持）。

**プロンプト例:**

```text
PRチェックにVitestの `--changed origin/main` によるテスト影響分析（TIA）を導入して影響範囲のみ高速検証し、マージキューと夜間ビルドでは全テストを実行する構成にしてください。
```

**タグ:** `testing` `ci` `performance`

**関連用語:** [並列テストシャーディング](./reliability-and-test-quality.md#並列テストシャーディング-parallel-test-sharding) · [スモークテストスイート](./reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [モノレポ影響範囲実行](../devops/ci-cd-pipelines.md#モノレポ影響範囲実行-monorepo-affected-target-execution) · [パスフィルタートリガー](../devops/ci-cd-pipelines.md#パスフィルタートリガー-path-filtered-triggers)

---

## 並列テストシャーディング (Parallel Test Sharding)

大規模テストスイートを（過去の実行時間などで均等化して）複数CIワーカーへ分割並列実行し、テストを間引かずにCIの壁時計時間を線形に短縮する手法。

**プロンプト例:**

```text
PlaywrightのE2Eスイートを `--shard=${{ matrix.shard }}/4` で4つの並列シャードに分割し、完了後にblobレポートを統合しつつ各シャードが独立したテストテナントを使うようにしてください。
```

**タグ:** `testing` `ci` `scalability`

**関連用語:** [テスト影響分析（TIA）](./reliability-and-test-quality.md#テスト影響分析tia-test-impact-analysis-tia) · [テストフィクスチャ分離](./test-architecture.md#テストフィクスチャ分離-test-fixture-isolation) · [ビルドマトリックス](../devops/ci-cd-pipelines.md#ビルドマトリックス-build-matrix)

---

## スモークテストスイート (Smoke Test Suite)

デプロイ直後に本番トラフィックを流す前に実行する超軽量・高速（60秒未満）な疎通テスト群。起動・設定読込・DB接続・主要エンドポイント応答の致命的破綻を即座に検知する。

**プロンプト例:**

```text
30秒以内に完了するデプロイ後スモークテストスイートを作成してください。`/healthz`・`/readyz`（DB/Redis接続）・トークン検証・読み取り専用の `GET /v1/catalog` を確認してください。
```

**タグ:** `testing` `deployment` `ci`

**関連用語:** [外形監視（シンセティックモニタリング）](../devops/observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring) · [バーティカルスライステスト](./test-architecture.md#バーティカルスライステスト-vertical-slice-testing) · [ブルーグリーンデプロイメント](../devops/deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [カナリアリリース](../devops/deployment-and-release.md#カナリアリリース-canary-release)

---

## 回帰テストガード (Regression Test Guard)

バグ修正の実装前に、その不具合を最小構成で確実に再現して失敗するテストを先に書き、修正後にグリーンにすることで同一バグの再発を永久に防ぐ開発規律。

**プロンプト例:**

```text
夏時間切替時の二重課金バグ（#914）を修正する前に、`America/New_York` の `2026-11-01T01:30:00-04:00` で確実に失敗する回帰テストガードを先に書き、失敗確認後に修正を実装してください。
```

**タグ:** `testing` `bug-fix` `workflow`

**関連用語:** [仕様化テスト（キャラクタリゼーションテスト）](./test-architecture.md#仕様化テストキャラクタリゼーションテスト-characterization-test) · [反例の縮小（シュリンキング）](./boundary-and-contract-testing.md#反例の縮小シュリンキング-counterexample-shrinking) · [評価ゲート型CI/CD](../ai-engineering/evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd)

---

## テストオラクル設計 (Test Oracle Design)

テスト内に本番と同じ計算式をコピーする循環検証を避け、独立した正解基準（検証済み標準表・代数的不変条件・単純な参照実装）を意図的に設計する原則。

**プロンプト例:**

```text
`amortization.spec.ts` の循環検証を解消してください。本番の計算式をテストに複製するのをやめ、検証済みの償還表データと最終残高ゼロの不変条件による独立したテストオラクルを設計してください。
```

**タグ:** `testing` `specification` `verification`

**関連用語:** [メタモルフィックテスト](./boundary-and-contract-testing.md#メタモルフィックテスト-metamorphic-testing) · [差分テスト（Differential Testing）](./boundary-and-contract-testing.md#差分テストdifferential-testing-differential-testing) · [プロパティベーステスト（PBT）](./boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt) · [ゴールデン評価データセット](../ai-engineering/evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [LLM-as-a-Judge](../ai-engineering/evaluation-and-guardrails.md#llm-as-a-judge) · [LLM評価者バイアス（位置・冗長性・自己選好）](../ai-engineering/failure-modes-and-anti-patterns.md#llm評価者バイアス位置冗長性自己選好-llm-judge-biases-position-verbosity-self-preference)

---

## アサーションルーレット (Assertion Roulette)

1つのテストに無関係または説明不足なアサーションを大量に詰め込み、CI失敗時にどの仕様が壊れたか即座に特定できず後続検証もスキップされてしまうテストスメル。

**プロンプト例:**

```text
`user-onboarding.test.ts` のアサーションルーレット（Assertion Roulette）を解消してください。無関係なシナリオを別テストに分割し、同一概念は `toMatchObject` で一括検証し、ループ内アサーションには識別可能な失敗メッセージを付けてください。
```

**タグ:** `testing` `anti-pattern` `diagnostics`

**関連用語:** [Arrange-Act-Assert（AAAパターン）](./test-architecture.md#arrange-act-assertaaaパターン-arrange-act-assert-aaa) · [テーブル駆動テスト](./test-architecture.md#テーブル駆動テスト-table-driven-testing)

---

## メモリ／リソースリークテスト (Memory & Resource Leak Testing)

コンポーネント・リスナー・接続の生成と破棄を反復実行し、ヒープ増加の上限・参照残留ゼロ・未解放タイマーやソケットハンドルがないことを自動検証するテスト手法。

**プロンプト例:**

```text
`EventStreamClient` にメモリ／リソースリークテストを追加してください。接続・購読・1,000件配信・クローズを50回繰り返し、残留リスナーゼロ・未解放ソケットゼロ・GC後のヒープ使用量が横ばいであることを検証してください。
```

**タグ:** `testing` `memory` `reliability`

**関連用語:** [ソーク（耐久）テスト](./reliability-and-test-quality.md#ソーク耐久テスト-soak-endurance-testing) · [テストハーネス](./test-architecture.md#テストハーネス-test-harness) · [リスナー・購読のクリーンアップ](../frontend/performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [デタッチドDOMツリーメモリリーク](../frontend/failure-modes-and-anti-patterns.md#デタッチドdomツリーメモリリーク-detached-dom-tree-memory-leak) · [OOMKill（終了コード137）とメモリ上限スラッシング](../devops/failure-modes-and-anti-patterns.md#oomkill終了コード137とメモリ上限スラッシング-oomkill-exit-code-137-memory-limit-thrashing)
