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
- [イミュータブルインフラストラクチャ (Immutable Infrastructure)](#イミュータブルインフラストラクチャ-immutable-infrastructure)
- [インフラドリフト検知 (Infrastructure Drift Detection)](#インフラドリフト検知-infrastructure-drift-detection)
- [Infrastructure as Code（IaC） (Infrastructure as Code (IaC))](#infrastructure-as-codeiac-infrastructure-as-code-iac)
- [エフェメラルプレビュー環境 (Ephemeral Preview Environment)](#エフェメラルプレビュー環境-ephemeral-preview-environment)
- [自動ロールバック (Automated Rollback)](#自動ロールバック-automated-rollback)
- [ゼロダウンタイムデプロイメント (Zero-Downtime Deployment)](#ゼロダウンタイムデプロイメント-zero-downtime-deployment)
- [環境変数注入設定（Twelve-Factor Config） (Environment-Injected Configuration (12-Factor Config))](#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config)
- [バッキングサービスのアタッチドリソース化 (Backing Services as Attached Resources)](#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources)
- [開発／本番環境パリティ（Dev/Prod Parity） (Dev/Prod Environment Parity)](#開発本番環境パリティdevprod-parity-devprod-environment-parity)
- [ワンオフ管理・マイグレーションプロセス (One-Off Admin & Migration Processes)](#ワンオフ管理マイグレーションプロセス-one-off-admin-migration-processes)

---

## ブルーグリーンデプロイメント (Blue-Green Deployment)

本番同等の2環境（稼働中のBlueと待機中のGreen）を用意し、Greenで新バージョンを検証してからロードバランサーのトラフィックを一括切替することで即時ロールバックを可能にする手法。

```mermaid
flowchart LR
  Users["Live Traffic"] --> LB["Load Balancer / Router"]
  LB -->|"100% Current"| Blue["Blue (v1)"]
  LB -.->|"Instant Cutover"| Green["Green (v2 - Tested)"]
```

**プロンプト例:**

```text
AWS ALBとTerraformでブルーグリーンデプロイメント（Blue-Green Deployment）を構成してください。`blue` と `green` の2つのターゲットグループを用意し、ポート8443でスモークテスト後に単一変数で本番トラフィックを切り替える設計にしてください。
```

**タグ:** `devops` `deployment` `zero-downtime` `release`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [埋め込みドリフトと再インデックス戦略](../ai-engineering/rag-and-retrieval.md#埋め込みドリフトと再インデックス戦略-embedding-drift-index-re-indexing) · [サブドメイン乗っ取り（ダングリングDNS）](../security/failure-modes-and-anti-patterns.md#サブドメイン乗っ取りダングリングdns-subdomain-takeover-dangling-dns)

---

## カナリアリリース (Canary Release)

本番トラフィックのごく一部（5%→25%→100%など）を段階的に新バージョンへ振り分け、エラー率やレイテンシを監視しながら影響範囲を限定して展開するリリース手法。

```mermaid
flowchart LR
  Users["Live Traffic"] --> LB["Traffic Router"]
  LB -->|"95% Traffic"| Stable["Stable (v1)"]
  LB -->|"5% Traffic"| Canary["Canary (v2)"]
  Canary --> Metrics{"Metrics Healthy?"}
  Metrics -->|Yes| Ramp["Ramp to 100%"]
  Metrics -->|No| Rollback["Rollback to v1"]
```

**プロンプト例:**

```text
NGINX Ingress経由で5%→20%→50%→100%と段階的にトラフィックを移行するArgo Rolloutsのカナリアリリース（Canary Release）マニフェストを作成してください。各ステップで5分待機し、Prometheusのエラー率を検証する `AnalysisTemplate` を組み込んでください。
```

**タグ:** `devops` `deployment` `progressive-delivery` `release`

**関連用語:** [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite)

---

## ローリングアップデート (Rolling Update)

`maxSurge` と `maxUnavailable` の上限を制御しながら古いインスタンスを新バージョンへ順次入れ替え、サービス容量を維持したまま更新を進めるデプロイ方式。

```mermaid
flowchart LR
  S1["Batch 1: Replace Pod 1 -> v2"] --> S2["Health Check Pass"]
  S2 --> S3["Batch 2: Replace Pod 2 -> v2"]
  S3 --> S4["Batch 3: Replace Pod 3 -> v2"]
```

**プロンプト例:**

```text
Kubernetes Deploymentのローリングアップデート（Rolling Update）戦略を `maxSurge: 25%`、`maxUnavailable: 0`、`minReadySeconds: 15` に設定し、新Podのレディネス確認後にのみ旧Podが終了するようにしてください。
```

**タグ:** `devops` `deployment` `kubernetes` `zero-downtime`

**関連用語:** [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [古いデプロイのチャンク読み込みエラー（Chunk Load Error）](../frontend/failure-modes-and-anti-patterns.md#古いデプロイのチャンク読み込みエラーchunk-load-error-stale-deployment-chunk-load-error)

---

## フィーチャーフラグ (Feature Flags)

コードのデプロイと機能の公開を分離する実行時トグル機構。再デプロイなしで即時のキルスイッチ、段階的ロールアウト、特定ユーザー群への限定公開を実現する。

```mermaid
flowchart LR
  Deploy["Deploy Code to Prod"] --> Eval{"Flag Enabled for User?"}
  Eval -->|Yes| New["New Feature Path"]
  Eval -->|No| Old["Existing Path"]
```

**プロンプト例:**

```text
新しいレコメンドエンジンをOpenFeatureのフィーチャーフラグ（`new-recommender-v2`）でラップしてください。ユーザーIDによる決定論的バケット分割、プロバイダ障害時のv1フォールバック、緊急停止用のキルスイッチを実装してください。
```

**タグ:** `devops` `release` `progressive-delivery` `decoupling`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback)

---

## イミュータブルインフラストラクチャ (Immutable Infrastructure)

稼働中サーバーへのSSHログインやインプレース更新を禁じ、バージョン管理されたマシン・コンテナイメージを毎回新規作成して丸ごと差し替えることで構成の雪片化を防ぐ設計思想。

**プロンプト例:**

```text
インプレース更新のAnsible Playbookを廃止し、イミュータブルインフラストラクチャ（Immutable Infrastructure）へ移行してください。`main` マージ時にPackerで堅牢化済みAWS AMIをビルドし、Auto Scaling Groupのインスタンスリフレッシュで置換する構成にしてください。
```

**タグ:** `devops` `infrastructure` `reliability` `reproducibility`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection)

---

## インフラドリフト検知 (Infrastructure Drift Detection)

IaCの宣言状態と実際のクラウドリソースを定期比較し、コンソールからの手動変更などによる意図しない差分を本番障害やデプロイ失敗の前に検出する仕組み。

```mermaid
flowchart LR
  Code["IaC Desired State (Git)"] --> Diff{"Compare State"}
  Live["Live Cloud Resources"] --> Diff
  Diff -->|Match| Ok["In Sync"]
  Diff -->|Mismatch| Alert["Flag Drift & Reconcile"]
```

**プロンプト例:**

```text
本番環境に対して毎晩 `terraform plan -detailed-exitcode` を実行するGitHub Actionsのドリフト検知（Drift Detection）ワークフローを追加してください。終了コード2（差分あり）の場合は自動適用せず差分要約をSlackへ通知してください。
```

**タグ:** `devops` `iac` `reliability` `governance`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac)

---

## Infrastructure as Code（IaC） (Infrastructure as Code (IaC))

クラウドのネットワーク・コンピュート・IAMなどをバージョン管理された宣言的モジュールとして定義・管理し、レビュー可能かつ再現性の高い環境構築を実現するプラクティス。

**プロンプト例:**

```text
このAWS VPCとRDS構成を再利用可能なTerraformのIaCモジュールとして構造化してください。厳格な入力バリデーション、プロバイダバージョンの明示的固定を行い、環境固有IDのハードコードを排除してください。
```

**タグ:** `devops` `iac` `automation` `reproducibility`

**関連用語:** [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure)

---

## エフェメラルプレビュー環境 (Ephemeral Preview Environment)

プルリクエストごとに専用URLとシード済みDBを備えた独立した一時環境を自動生成し、マージまたはクローズ時に自動破棄することで共有ステージング環境の渋滞を解消する手法。

**プロンプト例:**

```text
PRごとにKubernetesネームスペース `pr-<number>` へエフェメラルプレビュー環境（Ephemeral Preview Environment）を自動構築するGitHub Actionsを作成してください。独立したPostgresスキーマを用意してPRにURLをコメントし、PRクローズ時にネームスペースを削除してください。
```

**タグ:** `devops` `deployment` `preview` `automation`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [ブロードスタックテスト](../testing/test-architecture.md#ブロードスタックテスト-broad-stack-test) · [コンポーネントテスト](../testing/test-architecture.md#コンポーネントテスト-component-test) · [自動ティアダウン](../testing/reliability-and-test-quality.md#自動ティアダウン-automated-teardown)

---

## 自動ロールバック (Automated Rollback)

5xxエラー率・p99レイテンシ・クラッシュループなどのリアルタイム指標が閾値を超えた瞬間に、人手を介さず自動でロールアウトを中止し直前の正常リビジョンへ切り戻す仕組み。

```mermaid
flowchart LR
  Release["Deploy v2"] --> Monitor["Watch Error Rate & Latency"]
  Monitor --> Check{"SLO Breached?"}
  Check -->|No| Keep["Keep v2"]
  Check -->|Yes| Revert["Auto-Revert to v1"]
```

**プロンプト例:**

```text
Argo Rolloutsのカナリアパイプラインに自動ロールバック（Automated Rollback）を追加してください。60秒ごとにPrometheusを評価し、5xxエラー率が1%超またはp99レイテンシが400ms超になった時点で即座に安定版ReplicaSetへ切り戻してください。
```

**タグ:** `devops` `deployment` `reliability` `release`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker)

---

## ゼロダウンタイムデプロイメント (Zero-Downtime Deployment)

レディネスプローブ、接続のグレースフルドレイン、後方互換なDB移行、ローリング/ブルーグリーン切替を統合し、リリース中にユーザーリクエストを一切落とさないデプロイ設計。

```mermaid
flowchart LR
  Start["Start New Instance"] --> Ready["Readiness Probe Passes"]
  Ready --> Route["Shift Traffic to New"]
  Route --> Drain["Drain Old Connections"]
  Drain --> Stop["Terminate Old Instance"]
```

**プロンプト例:**

```text
ゼロダウンタイムデプロイメント（Zero-Downtime Deployment）の観点でデプロイ構成を監査してください。`readinessProbe`、`preStop` ドレイン、`maxUnavailable: 0`、ALBとのHTTP keep-aliveタイムアウト整合、およびDBスキーマの後方互換性を検証・修正してください。
```

**タグ:** `devops` `deployment` `availability` `zero-downtime`

**関連用語:** [ローリングアップデート](./deployment-and-release.md#ローリングアップデート-rolling-update) · [ブルーグリーンデプロイメント](./deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [DDLロックキュー増幅](../backend/database-modeling.md#ddlロックキュー増幅-ddl-lock-queue-amplification) · [Service Workerキャッシュ戦略](../frontend/rendering-and-architecture.md#service-workerキャッシュ戦略-service-worker-caching-strategies)

---

## 環境変数注入設定（Twelve-Factor Config） (Environment-Injected Configuration (12-Factor Config))

デプロイ環境ごとに変わる設定値（DB接続先・認証情報・ホスト名等）をコードから完全に分離し、環境変数として注入して起動時にスキーマ検証で即座にフェイルファストすることで、同一アーティファクトを全環境へ変更なしで展開する原則。

**プロンプト例:**

```text
アプリ設定をTwelve-Factor環境変数注入設定（12-Factor Config）へリファクタリングしてください。`config/prod.json` や `NODE_ENV` 分岐定数を廃止し、起動時に必須環境変数を検証して不正時に非ゼロ終了するZodスキーマ（`env.ts`）を追加してください。
```

**タグ:** `devops` `twelve-factor` `configuration` `release-management`

**関連用語:** [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere) · [ランタイムシークレット注入](../security/cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation)

---

## バッキングサービスのアタッチドリソース化 (Backing Services as Attached Resources)

DB・キャッシュ・メッセージキュー・SMTP・オブジェクトストレージ等の外部依存をすべて設定URLのみで接続する疎結合なアタッチドリソースとして扱い、コード変更なしでローカルコンテナとクラウドマネージドサービスを差し替え可能にするTwelve-Factor原則。

**プロンプト例:**

```text
ストレージ層とキュー層をバッキングサービスのアタッチドリソース化（Attached Backing Services）へ整理してください。ハードコードされたAWS固有前提を廃し、`OBJECT_STORE_URL`（S3互換エンドポイント）と `REDIS_URL` だけでローカルMinIO/Redisとクラウド本番を無改変で切り替えられるようにしてください。
```

**タグ:** `devops` `twelve-factor` `architecture` `cloud-native`

**関連用語:** [環境変数注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [ステートレス・シェアナッシングプロセス設計](./containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling)

---

## 開発／本番環境パリティ（Dev/Prod Parity） (Dev/Prod Environment Parity)

ローカル開発でSQLiteやインメモリモック等の軽量代替を使わず、本番と同一のDBエンジン・キャッシュバージョン・コンテナランタイムを動かすことで、環境差異に起因する本番限定バグを根絶するTwelve-Factor原則。

**プロンプト例:**

```text
リポジトリに開発／本番環境パリティ（Dev/Prod Parity）を徹底してください。ローカルのSQLiteとインメモリRedisフォールバックを廃止し、本番と同一のPostgreSQL 16およびRedis 7イメージダイジェストを固定した `compose.yaml` と本番同一Node.js版のdevcontainerを整備してください。
```

**タグ:** `devops` `twelve-factor` `containers` `developer-experience`

**関連用語:** [バッキングサービスのアタッチドリソース化](./deployment-and-release.md#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources) · [テストDB方言ギャップ](../testing/failure-modes-and-anti-patterns.md#テストdb方言ギャップ-test-db-dialect-parity-gap) · [エフェメラルプレビュー環境](./deployment-and-release.md#エフェメラルプレビュー環境-ephemeral-preview-environment) · [データベースサンドボックス](../testing/test-doubles-and-isolation.md#データベースサンドボックス-database-sandbox) · [連鎖テスト（テスト間依存）](../testing/failure-modes-and-anti-patterns.md#連鎖テストテスト間依存-chained-tests-interacting-tests)

---

## ワンオフ管理・マイグレーションプロセス (One-Off Admin & Migration Processes)

DBマイグレーション、データバックフィル、保守スクリプトを本番コンテナへのSSHやアプリ起動時処理で行わず、本番と同一のリリースイメージ・設定を用いる隔離されたワンオフジョブ（Kubernetes `Job` やHelm `pre-upgrade` フック）として実行する原則。

**プロンプト例:**

```text
ワンオフ管理プロセス（One-Off Admin Processes）に従い、Prisma/Flywayマイグレーションをコンテナのエントリポイントから分離してKubernetes `Job`（Helm `pre-upgrade` フック）化してください。同一イメージダイジェストを使い、`backoffLimit: 1` と `activeDeadlineSeconds: 600` を設定してください。
```

**タグ:** `devops` `twelve-factor` `kubernetes` `deployment`

**関連用語:** [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [環境変数注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [べき等バックグラウンドジョブとチェックポイント再開](../backend/concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)
