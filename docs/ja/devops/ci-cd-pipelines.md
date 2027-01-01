---
title: "CI/CDパイプラインとビルドエンジニアリング"
domain: devops
topic: ci-cd-pipelines
lang: ja
tags:
  - devops
  - ci-cd-pipelines
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/devops/ci-cd-pipelines.md) | [繁體中文](../../zh-Hant/devops/ci-cd-pipelines.md) | **日本語**

# CI/CDパイプラインとビルドエンジニアリング

> **DevOps** — 高速・再現性・サプライチェーン保護を両立するモダンな継続的インテグレーションおよび継続的デリバリーパイプラインの設計パターン。

## このページの用語

- [ビルドマトリックス (Build Matrix)](#ビルドマトリックス-build-matrix)
- [パイプラインキャッシュ戦略 (Pipeline Artifact & Dependency Caching)](#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching)
- [再現可能ビルド (Reproducible Build)](#再現可能ビルド-reproducible-build)
- [トランクベース開発 (Trunk-Based Development)](#トランクベース開発-trunk-based-development)
- [パスフィルタートリガー (Path-Filtered Triggers)](#パスフィルタートリガー-path-filtered-triggers)
- [OIDCワークロードID連携 (OIDC Workload Identity Federation)](#oidcワークロードid連携-oidc-workload-identity-federation)
- [ビルドワン・デプロイエブリウェア（成果物昇格） (Build-Once, Promote-Everywhere)](#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere)
- [セマンティックリリース自動化 (Semantic Release Automation)](#セマンティックリリース自動化-semantic-release-automation)
- [エフェメラルCIランナー (Ephemeral CI Runner)](#エフェメラルciランナー-ephemeral-ci-runner)
- [パイプライン同時実行制御 (Pipeline Concurrency Control)](#パイプライン同時実行制御-pipeline-concurrency-control)
- [デプロイ環境承認ゲート (Deployment Environment Approval Gate)](#デプロイ環境承認ゲート-deployment-environment-approval-gate)
- [モノレポ影響範囲実行 (Monorepo Affected-Target Execution)](#モノレポ影響範囲実行-monorepo-affected-target-execution)
- [シフトレフト品質ゲート (Shift-Left Pipeline Quality Gates)](#シフトレフト品質ゲート-shift-left-pipeline-quality-gates)
- [ビルド・リリース・実行ステージの厳格分離 (Strict Build, Release, Run Stage Separation)](#ビルドリリース実行ステージの厳格分離-strict-build-release-run-stage-separation)
- [プッシュオングリーン継続リリース（Push-on-Green） (Push-on-Green Continuous Release)](#プッシュオングリーン継続リリースpush-on-green-push-on-green-continuous-release)

---

## ビルドマトリックス (Build Matrix)

単一のCIジョブ定義をランタイムバージョン・OS・CPUアーキテクチャの複数組み合わせへ並列展開し、`fail-fast: false` で互換性診断を網羅的に収集する手法。

**プロンプト例:**

```text
Node 20・22と `ubuntu-latest`・`macos-latest` を並列検証するGitHub Actionsのビルドマトリックス（Build Matrix）を作成し、`fail-fast: false` と不要な組み合わせの `exclude` を設定してください。
```

**タグ:** `devops` `ci-cd` `testing` `automation`

**関連用語:** [パイプラインキャッシュ戦略](./ci-cd-pipelines.md#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching) · [パスフィルタートリガー](./ci-cd-pipelines.md#パスフィルタートリガー-path-filtered-triggers)

---

## パイプラインキャッシュ戦略 (Pipeline Artifact & Dependency Caching)

ロックファイルのハッシュ値をキャッシュキーとし、`restore-keys` のフォールバックを併用してパッケージストアやビルド中間生成物を再利用することでCI実行時間を大幅に短縮する手法。

**プロンプト例:**

```text
GitHub Actionsで `actions/cache@v4` を使ったパイプラインキャッシュ（Pipeline Artifact & Dependency Caching）を構成し、`${{ runner.os }}-pnpm-${{ hashFiles('**/pnpm-lock.yaml') }}` をキーにpnpmストアと `.next/cache` をキャッシュしてください。
```

**タグ:** `devops` `ci-cd` `performance` `caching`

**関連用語:** [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning)

---

## 再現可能ビルド (Reproducible Build)

タイムスタンプの固定（`SOURCE_DATE_EPOCH`）・入力ファイル順のソート・ビルドパスの正規化により、同一コミットからビット単位で完全に同一の成果物を生成できるようにするビルド設計。

**プロンプト例:**

```text
GoとDockerのパイプラインを再現可能ビルド（Reproducible Build）対応にしてください。`-trimpath` と `-buildvcs=false` を指定し、Gitコミット時刻を `SOURCE_DATE_EPOCH` に設定してBuildKitで `rewrite-timestamp=true` を有効にしてください。
```

**タグ:** `devops` `ci-cd` `supply-chain` `reproducibility`

**関連用語:** [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere)

---

## トランクベース開発 (Trunk-Based Development)

小さく短命なブランチを毎日 `main` へマージし、未完成機能はフィーチャーフラグで保護することで、マージ競合を最小化し `main` を常にリリース可能に保つ開発モデル。

```mermaid
flowchart LR
  M1["main (c1)"] --> M2["main (c2)"] --> M3["main (c3)"] --> M4["main (c4)"]
  M1 --> B1["short-lived branch"] --> M2
  M2 --> B2["short-lived branch"] --> M3
```

**プロンプト例:**

```text
トランクベース開発（Trunk-Based Development）に合わせてGitHubブランチ保護とCIを構成してください。線形履歴の強制、高速なPRチェック、および `main` マージごとのstaging自動デプロイを設定してください。
```

**タグ:** `devops` `ci-cd` `git-workflow` `release`

**関連用語:** [フィーチャーフラグ](./deployment-and-release.md#フィーチャーフラグ-feature-flags)

---

## パスフィルタートリガー (Path-Filtered Triggers)

変更されたディレクトリに応じて必要なCIワークフローだけを起動し（必須ステータスチェックは軽量パスを維持）、ドキュメント修正や無関係なサービス変更でのCI浪費を防ぐ手法。

**プロンプト例:**

```text
モノレポのワークフローに `dorny/paths-filter` を用いたパスフィルタートリガー（Path-Filtered Triggers）を導入し、`services/billing/**` または `packages/shared/**` の変更時のみ課金テストを実行しつつ必須チェックが通るようにしてください。
```

**タグ:** `devops` `ci-cd` `monorepo` `optimization`

**関連用語:** [モノレポ影響範囲実行](./ci-cd-pipelines.md#モノレポ影響範囲実行-monorepo-affected-target-execution) · [ビルドマトリックス](./ci-cd-pipelines.md#ビルドマトリックス-build-matrix)

---

## OIDCワークロードID連携 (OIDC Workload Identity Federation)

リポジトリ・ブランチ・環境にスコープされた短命なOIDC JWTでCI/CDからAWS/GCP/Azureへ認証し、シークレット内の静的な長期クラウドアクセスキーを撤廃するセキュリティパターン。

```mermaid
sequenceDiagram
  participant CI as CI Runner
  participant IdP as OIDC Provider
  participant Cloud as Cloud IAM
  CI->>IdP: Request Short-Lived JWT
  IdP-->>CI: Signed OIDC Token
  CI->>Cloud: Exchange JWT for Temp Creds
  Cloud-->>CI: Ephemeral Access Token (No Static Keys)
```

**プロンプト例:**

```text
デプロイワークフローの静的 `AWS_ACCESS_KEY_ID` をOIDCワークロードID連携（OIDC Workload Identity Federation）に置き換えてください。`id-token: write` を付与し、`aws-actions/configure-aws-credentials@v4` で `repo:org/app:environment:production` に限定したIAMロールを引き受ける構成にしてください。
```

**タグ:** `devops` `ci-cd` `security` `cloud`

**関連用語:** [エフェメラルCIランナー](./ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [CI/CDアクションのSHA固定とOIDCフェデレーション](../security/hardening-and-supply-chain.md#cicdアクションのsha固定とoidcフェデレーション-cicd-action-sha-pinning-oidc-federation) · [短命エフェメラル認証情報](../security/authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials)

---

## ビルドワン・デプロイエブリウェア（成果物昇格） (Build-Once, Promote-Everywhere)

CIで不変な成果物（コンテナダイジェストやバイナリ）を一度だけビルドし、環境固有の設定は実行時にのみ注入することで、ビット単位で同一の成果物をdev→staging→productionへ昇格させるCD原則。

```mermaid
flowchart LR
  Commit["Git Commit"] --> Build["Build Immutable Artifact (SHA)"]
  Build --> Dev["Deploy + Dev Config"]
  Dev --> Stage["Promote + Staging Config"]
  Stage --> Prod["Promote + Prod Config"]
```

**プロンプト例:**

```text
CDパイプラインをビルドワン・デプロイエブリウェア（Build-Once, Promote-Everywhere）へリファクタリングしてください。`main` マージ時に一度だけ不変イメージダイジェストをビルドし、環境ごとの再ビルドを廃して同一 `@sha256` をstagingからproductionへ昇格させてください。
```

**タグ:** `devops` `ci-cd` `deployment` `reproducibility`

**関連用語:** [再現可能ビルド](./ci-cd-pipelines.md#再現可能ビルド-reproducible-build) · [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [デプロイ環境承認ゲート](./ci-cd-pipelines.md#デプロイ環境承認ゲート-deployment-environment-approval-gate) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

---

## セマンティックリリース自動化 (Semantic Release Automation)

Conventional Commitsの履歴から次のSemVerバージョンを自動算出し、CHANGELOG生成・Gitタグ作成・パッケージ公開までを人手なしで完結させるリリース自動化手法。

**プロンプト例:**

```text
GitHub Actionsに `release-please` を用いたセマンティックリリース自動化（Semantic Release Automation）を導入し、`main` のConventional Commitsから `CHANGELOG.md` 付きリリースPRを自動生成してマージ時にパッケージ公開まで行ってください。
```

**タグ:** `devops` `ci-cd` `release` `versioning`

**関連用語:** [トランクベース開発](./ci-cd-pipelines.md#トランクベース開発-trunk-based-development) · [デプロイ環境承認ゲート](./ci-cd-pipelines.md#デプロイ環境承認ゲート-deployment-environment-approval-gate)

---

## エフェメラルCIランナー (Ephemeral CI Runner)

CIジョブごとにクリーンな使い捨てランナー（VMまたはKubernetes Pod）を起動し、完了と同時に破棄することで、ジョブ間の認証情報漏洩やディスク汚染、永続的な侵害を防ぐ構成。

**プロンプト例:**

```text
Kubernetes上でGitHub Actions Runner Controller（ARC）の `AutoscalingRunnerSet` を構成し、すべてのCIジョブが終了と同時に破棄される独立したエフェメラルCIランナー（Ephemeral CI Runner）で実行されるようにしてください。
```

**タグ:** `devops` `ci-cd` `security` `infrastructure`

**関連用語:** [OIDCワークロードID連携](./ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [短命エフェメラル認証情報](../security/authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials) · [ネットワークエグレスフィルタリング](../security/hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering) · [密閉テスト（Hermetic Test）](../testing/test-architecture.md#密閉テストhermetic-test-hermetic-test) · [信頼できないコードのサンドボックス実行](../security/hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [テスト実行競合（テストラン・ウォー）](../testing/failure-modes-and-anti-patterns.md#テスト実行競合テストランウォー-test-run-war)

---

## パイプライン同時実行制御 (Pipeline Concurrency Control)

ワークフローに同時実行グループを設定し、PR検証では古い実行を自動キャンセル（`cancel-in-progress: true`）してコストを抑えつつ、本番デプロイは直列化（`cancel-in-progress: false`）して競合を防ぐ仕組み。

**プロンプト例:**

```text
GitHub Actionsにパイプライン同時実行制御（Pipeline Concurrency Control）を設定してください。PRテストはブランチ単位で古い実行をキャンセルし、本番デプロイは `group: deploy-prod`・`cancel-in-progress: false` で直列実行させてください。
```

**タグ:** `devops` `ci-cd` `deployment` `reliability`

**関連用語:** [テスト実行競合（テストラン・ウォー）](../testing/failure-modes-and-anti-patterns.md#テスト実行競合テストランウォー-test-run-war)

---

## デプロイ環境承認ゲート (Deployment Environment Approval Gate)

本番など重要環境への昇格前にCDパイプラインを一時停止し、必須レビューアの承認・待機タイマー・自動ポリシー検証を通過した場合のみ実行を許可するガバナンス機構。

```mermaid
flowchart LR
  CI["Tests Pass"] --> Stage["Deploy Staging"]
  Stage --> Gate{"Manual / Policy Approval"}
  Gate -->|Approved| Prod["Deploy Production"]
  Gate -->|Rejected| Halt["Stop Pipeline"]
```

**プロンプト例:**

```text
CDワークフローを `deploy-staging` と `deploy-production` に分離し、GitHub Environmentsのデプロイ環境承認ゲート（`environment: production`）を設定して手動承認・本番限定シークレット・`main` ブランチ制限を強制してください。
```

**タグ:** `devops` `ci-cd` `governance` `deployment`

**関連用語:** [OIDCワークロードID連携](./ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [評価ゲート型CI/CD](../ai-engineering/evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd)

---

## モノレポ影響範囲実行 (Monorepo Affected-Target Execution)

`origin/main` とのGit差分からワークスペース依存グラフを解析し、変更されたパッケージとその推移的依存先のみにlint・ビルド・テストを実行してモノレポCIを高速化する手法。

```mermaid
flowchart LR
  Change["Modified: packages/ui"] --> Graph["Dependency Graph"]
  Graph --> Run1["Test: apps/web (Affected)"]
  Graph -.-> Skip["Skip: apps/api (Unaffected)"]
```

**プロンプト例:**

```text
CIにTurborepoのモノレポ影響範囲実行（Monorepo Affected-Target Execution）を導入してください。`fetch-depth: 0` で履歴を取得し、`turbo run lint test build --filter=...[origin/main...HEAD]` で未影響パッケージをスキップさせてください。
```

**タグ:** `devops` `ci-cd` `monorepo` `build-optimization`

**関連用語:** [パスフィルタートリガー](./ci-cd-pipelines.md#パスフィルタートリガー-path-filtered-triggers)

---

## シフトレフト品質ゲート (Shift-Left Pipeline Quality Gates)

時間のかかる統合テストやデプロイの前に、lint・型チェック・シークレットスキャン・IaCポリシー検証（Checkov等）・SASTをPR段階で高速実行し、欠陥を早期に遮断するCI設計。

```mermaid
flowchart LR
  IDE["Local / Pre-Commit"] --> PR["PR Checks (Lint, Unit, SAST)"]
  PR --> Stage["Staging Integration"]
  Stage --> Prod["Production"]
```

**プロンプト例:**

```text
PR用CIにシフトレフト品質ゲート（Shift-Left Pipeline Quality Gates）を組み込んでください。`gitleaks`・`tflint`・`checkov`・TypeScript型チェックを2分以内の並列プリフライトジョブで実行し、失敗時は後続のDockerビルドをブロックしてください。
```

**タグ:** `devops` `ci-cd` `quality` `security`

**関連用語:** [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [SAST・DASTセキュリティゲート](../security/hardening-and-supply-chain.md#sastdastセキュリティゲート-sast-dast-security-gates) · [プリコミットシークレットスキャンとプッシュ保護](../security/cryptography-and-secrets.md#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection) · [評価ゲート型CI/CD](../ai-engineering/evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation) · [評価駆動開発（Eval-Driven Development）](../ai-engineering/evaluation-and-guardrails.md#評価駆動開発eval-driven-development-eval-driven-development-edd) · [ナロー統合テスト](../testing/test-architecture.md#ナロー統合テスト-narrow-integration-test)

---

## ビルド・リリース・実行ステージの厳格分離 (Strict Build, Release, Run Stage Separation)

ソースからビルド成果物を作る「ビルド」、環境設定と結合して一意の不変バージョンを作る「リリース」、プロセスを起動する「実行」の3段階を厳格に分離し、実行時のコード変更やホットパッチを禁止するTwelve-Factor原則。

```mermaid
flowchart LR
  Code["Code + Deps"] --> Build["1. Build Stage (Immutable Bundle)"]
  Build --> Rel["2. Release Stage (Bundle + Env Config)"]
  Rel --> Run["3. Run Stage (Stateless Process)"]
```

**プロンプト例:**

```text
CI/CDをビルド・リリース・実行ステージの厳格分離（Build, Release, Run Separation）へ再設計してください。Buildジョブで不変OCIイメージを生成し、Releaseジョブで環境ConfigMapと結合してバージョン付きリリースを作成し、コンテナ起動時の `npm install` やビルド処理を禁止してください。
```

**タグ:** `devops` `ci-cd` `twelve-factor` `release-management`

**関連用語:** [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere) · [環境変数注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

---

## プッシュオングリーン継続リリース（Push-on-Green） (Push-on-Green Continuous Release)

自動テストとポリシーゲートをすべて通過したコミットを人手承認なしで自動的にビルド・検証・段階リリースするSREリリース工学プラクティス。変更バッチを極小化し、障害切り分けとロールバックを高速化する。

**プロンプト例:**

```text
`main` ブランチ向けにプッシュオングリーン継続リリース（Push-on-Green Release）パイプラインを構成してください。全PRチェック・コントラクトテスト・エラーバジェットゲートがグリーンなら、手動リリース承認なしでハーメチックビルドとstagingから本番への段階展開を自動実行してください。
```

**タグ:** `devops` `ci-cd` `sre` `release-engineering`

**関連用語:** [トランクベース開発](./ci-cd-pipelines.md#トランクベース開発-trunk-based-development) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite)
