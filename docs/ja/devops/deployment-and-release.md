---
title: "デプロイ戦略とリリースエンジニアリング"
domain: devops
topic: deployment-and-release
lang: ja
tags:
  - devops
  - deployment-and-release
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/devops/deployment-and-release.md) | [繁體中文](../../zh-Hant/devops/deployment-and-release.md) | **日本語**

# デプロイ戦略とリリースエンジニアリング

> **DevOps** — ゼロダウンタイムリリース、プログレッシブデリバリー、GitOpsによる宣言的同期、および安全な本番展開を支えるIaCパターン。

## このページの用語

- [ブルーグリーンデプロイメント (Blue-Green Deployment)](#ブルーグリーンデプロイメント-blue-green-deployment)
- [カナリアリリース (Canary Release)](#カナリアリリース-canary-release)
- [ローリングアップデート (Rolling Update)](#ローリングアップデート-rolling-update)
- [フィーチャーフラグ (Feature Flags)](#フィーチャーフラグ-feature-flags)
- [トラフィックシャドーイング (Traffic Shadowing)](#トラフィックシャドーイング-traffic-shadowing)
- [イミュータブルインフラストラクチャ (Immutable Infrastructure)](#イミュータブルインフラストラクチャ-immutable-infrastructure)
- [GitOps](#gitops)
- [インフラドリフト検知 (Infrastructure Drift Detection)](#インフラドリフト検知-infrastructure-drift-detection)
- [Infrastructure as Code（IaC） (Infrastructure as Code (IaC))](#infrastructure-as-codeiac-infrastructure-as-code-iac)
- [リモートステートロック (Remote State Locking)](#リモートステートロック-remote-state-locking)
- [エフェメラルプレビュー環境 (Ephemeral Preview Environment)](#エフェメラルプレビュー環境-ephemeral-preview-environment)
- [自動ロールバック (Automated Rollback)](#自動ロールバック-automated-rollback)
- [プログレッシブデリバリー (Progressive Delivery)](#プログレッシブデリバリー-progressive-delivery)
- [宣言的リコンシリエーションループ (Declarative Reconciliation Loop)](#宣言的リコンシリエーションループ-declarative-reconciliation-loop)
- [ゼロダウンタイムデプロイメント (Zero-Downtime Deployment)](#ゼロダウンタイムデプロイメント-zero-downtime-deployment)
- [Helmチャートテンプレート化 (Helm Chart Templating)](#helmチャートテンプレート化-helm-chart-templating)
- [Kustomizeオーバーレイ (Kustomize Overlays)](#kustomizeオーバーレイ-kustomize-overlays)
- [環境変数注入設定（Twelve-Factor Config） (Environment-Injected Configuration (12-Factor Config))](#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config)
- [バッキングサービスのアタッチドリソース化 (Backing Services as Attached Resources)](#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources)
- [開発／本番環境パリティ（Dev/Prod Parity） (Dev/Prod Environment Parity)](#開発本番環境パリティdevprod-parity-devprod-environment-parity)
- [ワンオフ管理・マイグレーションプロセス (One-Off Admin & Migration Processes)](#ワンオフ管理マイグレーションプロセス-one-off-admin-migration-processes)
- [内部開発者プラットフォーム（プラットフォームエンジニアリング／ゴールデンパス） (Internal Developer Platform (Platform Engineering Golden Paths))](#内部開発者プラットフォームプラットフォームエンジニアリングゴールデンパス-internal-developer-platform-platform-engineering-golden-paths)

---

## ブルーグリーンデプロイメント (Blue-Green Deployment)

本番同等の2環境（稼働中のBlueと待機中のGreen）を用意し、Greenで新バージョンを検証してからロードバランサーのトラフィックを一括切替することで即時ロールバックを可能にする手法。

**プロンプト例:**

```text
AWS ALBとTerraformでブルーグリーンデプロイメント（Blue-Green Deployment）を構成してください。`blue` と `green` の2つのターゲットグループを用意し、ポート8443でスモークテスト後に単一変数で本番トラフィックを切り替える設計にしてください。
```

**タグ:** `devops` `deployment` `zero-downtime` `release`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [埋め込みドリフトと再インデックス戦略](../ai-engineering/rag-and-retrieval.md#埋め込みドリフトと再インデックス戦略-embedding-drift-index-re-indexing) · [サブドメイン乗っ取り（ダングリングDNS）](../security/failure-modes-and-anti-patterns.md#サブドメイン乗っ取りダングリングdns-subdomain-takeover-dangling-dns)

---

## カナリアリリース (Canary Release)

本番トラフィックのごく一部（5%→25%→100%など）を段階的に新バージョンへ振り分け、エラー率やレイテンシを監視しながら影響範囲を限定して展開するリリース手法。

**プロンプト例:**

```text
NGINX Ingress経由で5%→20%→50%→100%と段階的にトラフィックを移行するArgo Rolloutsのカナリアリリース（Canary Release）マニフェストを作成してください。各ステップで5分待機し、Prometheusのエラー率を検証する `AnalysisTemplate` を組み込んでください。
```

**タグ:** `devops` `deployment` `progressive-delivery` `release`

**関連用語:** [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [プログレッシブデリバリー](./deployment-and-release.md#プログレッシブデリバリー-progressive-delivery) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [ストラングラーフィグパターン](../backend/system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [シャドウ評価（Shadow Evaluation）](../ai-engineering/evaluation-and-guardrails.md#シャドウ評価shadow-evaluation-shadow-evaluation)

---

## ローリングアップデート (Rolling Update)

`maxSurge` と `maxUnavailable` の上限を制御しながら古いインスタンスを新バージョンへ順次入れ替え、サービス容量を維持したまま更新を進めるデプロイ方式。

**プロンプト例:**

```text
Kubernetes Deploymentのローリングアップデート（Rolling Update）戦略を `maxSurge: 25%`、`maxUnavailable: 0`、`minReadySeconds: 15` に設定し、新Podのレディネス確認後にのみ旧Podが終了するようにしてください。
```

**タグ:** `devops` `deployment` `kubernetes` `zero-downtime`

**関連用語:** [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [レディネスプローブ](./containers-and-orchestration.md#レディネスプローブ-readiness-probe) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [古いデプロイのチャンク読み込みエラー（Chunk Load Error）](../frontend/failure-modes-and-anti-patterns.md#古いデプロイのチャンク読み込みエラーchunk-load-error-stale-deployment-chunk-load-error)

---

## フィーチャーフラグ (Feature Flags)

コードのデプロイと機能の公開を分離する実行時トグル機構。再デプロイなしで即時のキルスイッチ、段階的ロールアウト、特定ユーザー群への限定公開を実現する。

**プロンプト例:**

```text
新しいレコメンドエンジンをOpenFeatureのフィーチャーフラグ（`new-recommender-v2`）でラップしてください。ユーザーIDによる決定論的バケット分割、プロバイダ障害時のv1フォールバック、緊急停止用のキルスイッチを実装してください。
```

**タグ:** `devops` `release` `progressive-delivery` `decoupling`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [プログレッシブデリバリー](./deployment-and-release.md#プログレッシブデリバリー-progressive-delivery) · [トラフィックシャドーイング](./deployment-and-release.md#トラフィックシャドーイング-traffic-shadowing) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback)

---

## トラフィックシャドーイング (Traffic Shadowing)

本番リクエストを非同期に複製して待機中の新バージョンへ転送しレスポンスを破棄することで、ユーザーへ一切影響を与えずに実トラフィックでの性能・挙動を検証する手法。

**プロンプト例:**

```text
Istioの `VirtualService` を構成し、本番の `GET /v1/search` リクエストの10%をトラフィックシャドーイング（Traffic Shadowing）で `search-v2` へミラーリングしてください。ミラー側の応答は破棄し、差分メトリクスのみ記録するようにしてください。
```

**タグ:** `devops` `deployment` `testing` `networking`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [プログレッシブデリバリー](./deployment-and-release.md#プログレッシブデリバリー-progressive-delivery) · [ストラングラーフィグパターン](../backend/system-architecture.md#ストラングラーフィグパターン-strangler-fig-pattern) · [差分テスト（Differential Testing）](../testing/boundary-and-contract-testing.md#差分テストdifferential-testing-differential-testing) · [シャドウ評価（Shadow Evaluation）](../ai-engineering/evaluation-and-guardrails.md#シャドウ評価shadow-evaluation-shadow-evaluation)

---

## イミュータブルインフラストラクチャ (Immutable Infrastructure)

稼働中サーバーへのSSHログインやインプレース更新を禁じ、バージョン管理されたマシン・コンテナイメージを毎回新規作成して丸ごと差し替えることで構成の雪片化を防ぐ設計思想。

**プロンプト例:**

```text
インプレース更新のAnsible Playbookを廃止し、イミュータブルインフラストラクチャ（Immutable Infrastructure）へ移行してください。`main` マージ時にPackerで堅牢化済みAWS AMIをビルドし、Auto Scaling Groupのインスタンスリフレッシュで置換する構成にしてください。
```

**タグ:** `devops` `infrastructure` `reliability` `reproducibility`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [デプロイスタンプパターン（セルベースアーキテクチャ）](../backend/system-architecture.md#デプロイスタンプパターンセルベースアーキテクチャ-deployment-stamps-pattern)

---

## GitOps

宣言的なインフラ・アプリ定義の唯一の信頼できる情報源（SSOT）をGitリポジトリに置き、クラスタ内のコントローラが実環境をGitの状態へ継続的に同期する運用モデル。

**プロンプト例:**

```text
プル型同期を行うArgo CD `ApplicationSet` でGitOpsを構成してください。`prune: true` と `selfHeal: true` を有効にし、stagingとproductionで環境オーバーレイを分離してください。
```

**タグ:** `devops` `kubernetes` `deployment` `automation`

**関連用語:** [宣言的リコンシリエーションループ](./deployment-and-release.md#宣言的リコンシリエーションループ-declarative-reconciliation-loop) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [Kustomizeオーバーレイ](./deployment-and-release.md#kustomizeオーバーレイ-kustomize-overlays)

---

## インフラドリフト検知 (Infrastructure Drift Detection)

IaCの宣言状態と実際のクラウドリソースを定期比較し、コンソールからの手動変更などによる意図しない差分を本番障害やデプロイ失敗の前に検出する仕組み。

**プロンプト例:**

```text
本番環境に対して毎晩 `terraform plan -detailed-exitcode` を実行するGitHub Actionsのドリフト検知（Drift Detection）ワークフローを追加してください。終了コード2（差分あり）の場合は自動適用せず差分要約をSlackへ通知してください。
```

**タグ:** `devops` `iac` `reliability` `governance`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [GitOps](./deployment-and-release.md#gitops) · [宣言的リコンシリエーションループ](./deployment-and-release.md#宣言的リコンシリエーションループ-declarative-reconciliation-loop) · [外部構成ストアパターン（External Configuration Store）](../backend/system-architecture.md#外部構成ストアパターンexternal-configuration-store-external-configuration-store-pattern)

---

## Infrastructure as Code（IaC） (Infrastructure as Code (IaC))

クラウドのネットワーク・コンピュート・IAMなどをバージョン管理された宣言的モジュールとして定義・管理し、レビュー可能かつ再現性の高い環境構築を実現するプラクティス。

**プロンプト例:**

```text
このAWS VPCとRDS構成を再利用可能なTerraformのIaCモジュールとして構造化してください。厳格な入力バリデーション、プロバイダバージョンの明示的固定を行い、環境固有IDのハードコードを排除してください。
```

**タグ:** `devops` `iac` `automation` `reproducibility`

**関連用語:** [リモートステートロック](./deployment-and-release.md#リモートステートロック-remote-state-locking) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [デプロイスタンプパターン（セルベースアーキテクチャ）](../backend/system-architecture.md#デプロイスタンプパターンセルベースアーキテクチャ-deployment-stamps-pattern)

---

## リモートステートロック (Remote State Locking)

IaCのステートを暗号化・バージョニングされたリモートバックエンドに保管し、分散排他ロックをかけることで、同時実行されるCIや複数人の作業によるステート破損を防ぐ仕組み。

**プロンプト例:**

```text
TerraformのS3リモートバックエンドにKMSサーバー側暗号化、S3バージョニング、およびネイティブロック（`use_lockfile = true`）によるリモートステートロック（Remote State Locking）を構成し、並列CI実行時のステート破損を防いでください。
```

**タグ:** `devops` `iac` `terraform` `concurrency`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection)

---

## エフェメラルプレビュー環境 (Ephemeral Preview Environment)

プルリクエストごとに専用URLとシード済みDBを備えた独立した一時環境を自動生成し、マージまたはクローズ時に自動破棄することで共有ステージング環境の渋滞を解消する手法。

**プロンプト例:**

```text
PRごとにKubernetesネームスペース `pr-<number>` へエフェメラルプレビュー環境（Ephemeral Preview Environment）を自動構築するGitHub Actionsを作成してください。独立したPostgresスキーマを用意してPRにURLをコメントし、PRクローズ時にネームスペースを削除してください。
```

**タグ:** `devops` `deployment` `preview` `automation`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [GitOps](./deployment-and-release.md#gitops) · [Helmチャートテンプレート化](./deployment-and-release.md#helmチャートテンプレート化-helm-chart-templating) · [一時テストコンテナ（Testcontainers）](../testing/test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [ブロードスタックテスト](../testing/test-architecture.md#ブロードスタックテスト-broad-stack-test) · [コンポーネントテスト](../testing/test-architecture.md#コンポーネントテスト-component-test) · [自動ティアダウン](../testing/reliability-and-test-quality.md#自動ティアダウン-automated-teardown)

---

## 自動ロールバック (Automated Rollback)

5xxエラー率・p99レイテンシ・クラッシュループなどのリアルタイム指標が閾値を超えた瞬間に、人手を介さず自動でロールアウトを中止し直前の正常リビジョンへ切り戻す仕組み。

**プロンプト例:**

```text
Argo Rolloutsのカナリアパイプラインに自動ロールバック（Automated Rollback）を追加してください。60秒ごとにPrometheusを評価し、5xxエラー率が1%超またはp99レイテンシが400ms超になった時点で即座に安定版ReplicaSetへ切り戻してください。
```

**タグ:** `devops` `deployment` `reliability` `release`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [プログレッシブデリバリー](./deployment-and-release.md#プログレッシブデリバリー-progressive-delivery) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker)

---

## プログレッシブデリバリー (Progressive Delivery)

カナリア移行・フィーチャーフラグ・自動メトリクス検証・自動ロールバックを統合し、新機能を段階的かつ制御された範囲でユーザーへ展開していくリリース手法の総称。

**プロンプト例:**

```text
決済API向けにプログレッシブデリバリー（Progressive Delivery）のワークフローを設計してください。フィーチャーフラグ配下でダークデプロイし、社内ユーザーで検証したあと、決済完了率とエラー率をゲートにして10%→50%→100%へ自動拡大してください。
```

**タグ:** `devops` `deployment` `release` `automation`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [フィーチャーフラグ](./deployment-and-release.md#フィーチャーフラグ-feature-flags) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [トラフィックシャドーイング](./deployment-and-release.md#トラフィックシャドーイング-traffic-shadowing) · [ゲートウェイルーティングパターン（Gateway Routing）](../backend/api-design.md#ゲートウェイルーティングパターンgateway-routing-gateway-routing-pattern)

---

## 宣言的リコンシリエーションループ (Declarative Reconciliation Loop)

実環境の現在状態を継続的に監視し、宣言された理想状態との差分を検出してべき等な修復処理を繰り返し適用することで、システムを意図した状態へ収束させる制御ループ。

**プロンプト例:**

```text
Goと `controller-runtime` を用いて、`TenantDatabase` CRD向けのべき等な宣言的リコンシリエーションループ（Declarative Reconciliation Loop）を実装し、クラウドAPIの一時的エラー時は指数バックオフでリキューするOperatorを書いてください。
```

**タグ:** `devops` `kubernetes` `gitops` `automation`

**関連用語:** [GitOps](./deployment-and-release.md#gitops) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [リーダー選出（Leader Election）](../backend/concurrency-resilience.md#リーダー選出leader-election-leader-election) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation)

---

## ゼロダウンタイムデプロイメント (Zero-Downtime Deployment)

レディネスプローブ、接続のグレースフルドレイン、後方互換なDB移行、ローリング/ブルーグリーン切替を統合し、リリース中にユーザーリクエストを一切落とさないデプロイ設計。

**プロンプト例:**

```text
ゼロダウンタイムデプロイメント（Zero-Downtime Deployment）の観点でデプロイ構成を監査してください。`readinessProbe`、`preStop` ドレイン、`maxUnavailable: 0`、ALBとのHTTP keep-aliveタイムアウト整合、およびDBスキーマの後方互換性を検証・修正してください。
```

**タグ:** `devops` `deployment` `availability` `zero-downtime`

**関連用語:** [ローリングアップデート](./deployment-and-release.md#ローリングアップデート-rolling-update) · [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [DDLロックキュー増幅](../backend/database-modeling.md#ddlロックキュー増幅-ddl-lock-queue-amplification) · [ジオードパターン（Geode Pattern）](../backend/system-architecture.md#ジオードパターンgeode-pattern-geode-pattern) · [仮想パッチとエッジ補償統制](../security/hardening-and-supply-chain.md#仮想パッチとエッジ補償統制-virtual-patching-compensating-edge-controls) · [インクリメンタル静的再生成（ISR）](../frontend/rendering-and-architecture.md#インクリメンタル静的再生成isr-incremental-static-regeneration-isr) · [Service Workerキャッシュ戦略](../frontend/rendering-and-architecture.md#service-workerキャッシュ戦略-service-worker-caching-strategies)

---

## Helmチャートテンプレート化 (Helm Chart Templating)

パラメータ化されたKubernetesマニフェストをバージョン管理されたHelmチャートとしてパッケージ化し、`values.schema.json` で設定値を検証することで複数クラスタへ一貫した展開を行う手法。

**プロンプト例:**

```text
APIサービス向けに本番品質のHelmチャート（Helm Chart Templating）を作成してください。`_helpers.tpl` の共通ラベル定義、イメージダイジェストとリソース指定を必須化する `values.schema.json`、および `helm template` の検証を含めてください。
```

**タグ:** `devops` `kubernetes` `packaging` `deployment`

**関連用語:** [Kustomizeオーバーレイ](./deployment-and-release.md#kustomizeオーバーレイ-kustomize-overlays) · [GitOps](./deployment-and-release.md#gitops)

---

## Kustomizeオーバーレイ (Kustomize Overlays)

テンプレート構文を使わずに共通の `base/` マニフェストへ `dev`・`staging`・`prod` などの環境別パッチを階層的に重ね合わせるKubernetes設定管理手法。

**プロンプト例:**

```text
重複したKubernetes YAMLディレクトリをKustomizeオーバーレイ（Kustomize Overlays）に再構成してください。共通のDeployment/Serviceを `k8s/base/` に置き、`k8s/overlays/staging` と `k8s/overlays/prod` でレプリカ数・Ingressホスト・リソース差分をパッチ適用してください。
```

**タグ:** `devops` `kubernetes` `gitops` `configuration`

**関連用語:** [Helmチャートテンプレート化](./deployment-and-release.md#helmチャートテンプレート化-helm-chart-templating) · [GitOps](./deployment-and-release.md#gitops)

---

## 環境変数注入設定（Twelve-Factor Config） (Environment-Injected Configuration (12-Factor Config))

デプロイ環境ごとに変わる設定値（DB接続先・認証情報・ホスト名等）をコードから完全に分離し、環境変数として注入して起動時にスキーマ検証で即座にフェイルファストすることで、同一アーティファクトを全環境へ変更なしで展開する原則。

**プロンプト例:**

```text
アプリ設定をTwelve-Factor環境変数注入設定（12-Factor Config）へリファクタリングしてください。`config/prod.json` や `NODE_ENV` 分岐定数を廃止し、起動時に必須環境変数を検証して不正時に非ゼロ終了するZodスキーマ（`env.ts`）を追加してください。
```

**タグ:** `devops` `twelve-factor` `configuration` `release-management`

**関連用語:** [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere) · [ランタイムシークレット注入](../security/cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [外部構成ストアパターン（External Configuration Store）](../backend/system-architecture.md#外部構成ストアパターンexternal-configuration-store-external-configuration-store-pattern) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation)

---

## バッキングサービスのアタッチドリソース化 (Backing Services as Attached Resources)

DB・キャッシュ・メッセージキュー・SMTP・オブジェクトストレージ等の外部依存をすべて設定URLのみで接続する疎結合なアタッチドリソースとして扱い、コード変更なしでローカルコンテナとクラウドマネージドサービスを差し替え可能にするTwelve-Factor原則。

**プロンプト例:**

```text
ストレージ層とキュー層をバッキングサービスのアタッチドリソース化（Attached Backing Services）へ整理してください。ハードコードされたAWS固有前提を廃し、`OBJECT_STORE_URL`（S3互換エンドポイント）と `REDIS_URL` だけでローカルMinIO/Redisとクラウド本番を無改変で切り替えられるようにしてください。
```

**タグ:** `devops` `twelve-factor` `architecture` `cloud-native`

**関連用語:** [環境変数注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [ステートレス・シェアナッシングプロセス設計](./containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [動的サービスディスカバリとエンドポイント解決](./containers-and-orchestration.md#動的サービスディスカバリとエンドポイント解決-dynamic-service-discovery-endpoint-resolution) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [外部構成ストアパターン（External Configuration Store）](../backend/system-architecture.md#外部構成ストアパターンexternal-configuration-store-external-configuration-store-pattern)

---

## 開発／本番環境パリティ（Dev/Prod Parity） (Dev/Prod Environment Parity)

ローカル開発でSQLiteやインメモリモック等の軽量代替を使わず、本番と同一のDBエンジン・キャッシュバージョン・コンテナランタイムを動かすことで、環境差異に起因する本番限定バグを根絶するTwelve-Factor原則。

**プロンプト例:**

```text
リポジトリに開発／本番環境パリティ（Dev/Prod Parity）を徹底してください。ローカルのSQLiteとインメモリRedisフォールバックを廃止し、本番と同一のPostgreSQL 16およびRedis 7イメージダイジェストを固定した `compose.yaml` と本番同一Node.js版のdevcontainerを整備してください。
```

**タグ:** `devops` `twelve-factor` `containers` `developer-experience`

**関連用語:** [バッキングサービスのアタッチドリソース化](./deployment-and-release.md#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources) · [一時テストコンテナ（Testcontainers）](../testing/test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers) · [テストDB方言ギャップ](../testing/failure-modes-and-anti-patterns.md#テストdb方言ギャップ-test-db-dialect-parity-gap) · [エフェメラルプレビュー環境](./deployment-and-release.md#エフェメラルプレビュー環境-ephemeral-preview-environment) · [データベースサンドボックス](../testing/test-doubles-and-isolation.md#データベースサンドボックス-database-sandbox) · [連鎖テスト（テスト間依存）](../testing/failure-modes-and-anti-patterns.md#連鎖テストテスト間依存-chained-tests-interacting-tests)

---

## ワンオフ管理・マイグレーションプロセス (One-Off Admin & Migration Processes)

DBマイグレーション、データバックフィル、保守スクリプトを本番コンテナへのSSHやアプリ起動時処理で行わず、本番と同一のリリースイメージ・設定を用いる隔離されたワンオフジョブ（Kubernetes `Job` やHelm `pre-upgrade` フック）として実行する原則。

**プロンプト例:**

```text
ワンオフ管理プロセス（One-Off Admin Processes）に従い、Prisma/Flywayマイグレーションをコンテナのエントリポイントから分離してKubernetes `Job`（Helm `pre-upgrade` フック）化してください。同一イメージダイジェストを使い、`backoffLimit: 1` と `activeDeadlineSeconds: 600` を設定してください。
```

**タグ:** `devops` `twelve-factor` `kubernetes` `deployment`

**関連用語:** [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [環境変数注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [Initコンテナ](./containers-and-orchestration.md#initコンテナ-init-container) · [べき等バックグラウンドジョブとチェックポイント再開](../backend/concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)

---

## 内部開発者プラットフォーム（プラットフォームエンジニアリング／ゴールデンパス） (Internal Developer Platform (Platform Engineering Golden Paths))

サービス雛形、事前構成済みCI/CD、可観測性、準拠済みIaCモジュールをセルフサービスの「ゴールデンパス」として提供し、プロダクトチームが低レイヤーのクラウド設定を手組みせず安全に本番運用できる仕組み。

**プロンプト例:**

```text
内部開発者プラットフォーム（Internal Developer Platform）向けにBackstageソフトウェアテンプレートと再利用可能なTerraform/Helmゴールデンパスモジュールを作成し、1フォームからOTel計装・Argo CD GitOps設定・NetworkPolicy・SLOアラート付きの新規マイクロサービスを生成できるようにしてください。
```

**タグ:** `devops` `platform-engineering` `cloud-native` `developer-experience`

**関連用語:** [GitOps](./deployment-and-release.md#gitops) · [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [Helmチャートテンプレート化](./deployment-and-release.md#helmチャートテンプレート化-helm-chart-templating) · [Kubernetes Operatorパターン（CRD＋コントローラー）](./containers-and-orchestration.md#kubernetes-operatorパターンcrdコントローラー-kubernetes-operator-pattern-crd-controller) · [テストハーネス](../testing/test-architecture.md#テストハーネス-test-harness)
