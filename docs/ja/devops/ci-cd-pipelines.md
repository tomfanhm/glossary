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
- [ハーメティックビルド (Hermetic Build)](#ハーメティックビルド-hermetic-build)
- [再現可能ビルド (Reproducible Build)](#再現可能ビルド-reproducible-build)
- [トランクベース開発 (Trunk-Based Development)](#トランクベース開発-trunk-based-development)
- [マージキュー (Merge Queue)](#マージキュー-merge-queue)
- [パスフィルタートリガー (Path-Filtered Triggers)](#パスフィルタートリガー-path-filtered-triggers)
- [OIDCワークロードID連携 (OIDC Workload Identity Federation)](#oidcワークロードid連携-oidc-workload-identity-federation)
- [アーティファクト署名 (Artifact Signing)](#アーティファクト署名-artifact-signing)
- [ビルドワン・デプロイエブリウェア（成果物昇格） (Build-Once, Promote-Everywhere)](#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere)
- [セマンティックリリース自動化 (Semantic Release Automation)](#セマンティックリリース自動化-semantic-release-automation)
- [エフェメラルCIランナー (Ephemeral CI Runner)](#エフェメラルciランナー-ephemeral-ci-runner)
- [パイプライン同時実行制御 (Pipeline Concurrency Control)](#パイプライン同時実行制御-pipeline-concurrency-control)
- [デプロイ環境承認ゲート (Deployment Environment Approval Gate)](#デプロイ環境承認ゲート-deployment-environment-approval-gate)
- [モノレポ影響範囲実行 (Monorepo Affected-Target Execution)](#モノレポ影響範囲実行-monorepo-affected-target-execution)
- [リモートビルドキャッシュ (Remote Build Cache)](#リモートビルドキャッシュ-remote-build-cache)
- [シフトレフト品質ゲート (Shift-Left Pipeline Quality Gates)](#シフトレフト品質ゲート-shift-left-pipeline-quality-gates)
- [Policy as Code（OPA／Kyvernoゲート） (Policy as Code (OPA / Kyverno Gates))](#policy-as-codeopakyvernoゲート-policy-as-code-opa-kyverno-gates)
- [ビルド・リリース・実行ステージの厳格分離 (Strict Build, Release, Run Stage Separation)](#ビルドリリース実行ステージの厳格分離-strict-build-release-run-stage-separation)
- [自動カナリア分析（ACA） (Automated Canary Analysis (ACA))](#自動カナリア分析aca-automated-canary-analysis-aca)
- [プッシュオングリーン継続リリース（Push-on-Green） (Push-on-Green Continuous Release)](#プッシュオングリーン継続リリースpush-on-green-push-on-green-continuous-release)

---

## ビルドマトリックス (Build Matrix)

単一のCIジョブ定義をランタイムバージョン・OS・CPUアーキテクチャの複数組み合わせへ並列展開し、`fail-fast: false` で互換性診断を網羅的に収集する手法。

**プロンプト例:**

```text
Node 20・22と `ubuntu-latest`・`macos-latest` を並列検証するGitHub Actionsのビルドマトリックス（Build Matrix）を作成し、`fail-fast: false` と不要な組み合わせの `exclude` を設定してください。
```

**タグ:** `devops` `ci-cd` `testing` `automation`

**関連用語:** [パイプラインキャッシュ戦略](./ci-cd-pipelines.md#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching) · [パスフィルタートリガー](./ci-cd-pipelines.md#パスフィルタートリガー-path-filtered-triggers) · [並列テストシャーディング](../testing/reliability-and-test-quality.md#並列テストシャーディング-parallel-test-sharding)

---

## パイプラインキャッシュ戦略 (Pipeline Artifact & Dependency Caching)

ロックファイルのハッシュ値をキャッシュキーとし、`restore-keys` のフォールバックを併用してパッケージストアやビルド中間生成物を再利用することでCI実行時間を大幅に短縮する手法。

**プロンプト例:**

```text
GitHub Actionsで `actions/cache@v4` を使ったパイプラインキャッシュ（Pipeline Artifact & Dependency Caching）を構成し、`${{ runner.os }}-pnpm-${{ hashFiles('**/pnpm-lock.yaml') }}` をキーにpnpmストアと `.next/cache` をキャッシュしてください。
```

**タグ:** `devops` `ci-cd` `performance` `caching`

**関連用語:** [Dockerレイヤーキャッシュ](./containers-and-orchestration.md#dockerレイヤーキャッシュ-docker-layer-caching) · [リモートビルドキャッシュ](./ci-cd-pipelines.md#リモートビルドキャッシュ-remote-build-cache) · [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [PRPLパターン](../frontend/performance.md#prplパターン-prpl-pattern)

---

## ハーメティックビルド (Hermetic Build)

すべてのコンパイラ・ツールチェーン・依存関係を明示的に宣言し、未宣言のホストファイルや外部ネットワークへのアクセスを遮断することで環境依存の不具合を排除するサンドボックス型ビルド。

**プロンプト例:**

```text
`MODULE.bazel` でC++ツールチェーンとGo SDKのバージョンを固定し、ビルドアクション内のネットワークアクセスとホスト `$PATH` への暗黙参照を排除してハーメティックビルド（Hermetic Build）を実現してください。
```

**タグ:** `devops` `ci-cd` `build-engineering` `reproducibility`

**関連用語:** [再現可能ビルド](./ci-cd-pipelines.md#再現可能ビルド-reproducible-build) · [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [リモートビルドキャッシュ](./ci-cd-pipelines.md#リモートビルドキャッシュ-remote-build-cache) · [密閉テスト（Hermetic Test）](../testing/test-architecture.md#密閉テストhermetic-test-hermetic-test)

---

## 再現可能ビルド (Reproducible Build)

タイムスタンプの固定（`SOURCE_DATE_EPOCH`）・入力ファイル順のソート・ビルドパスの正規化により、同一コミットからビット単位で完全に同一の成果物を生成できるようにするビルド設計。

**プロンプト例:**

```text
GoとDockerのパイプラインを再現可能ビルド（Reproducible Build）対応にしてください。`-trimpath` と `-buildvcs=false` を指定し、Gitコミット時刻を `SOURCE_DATE_EPOCH` に設定してBuildKitで `rewrite-timestamp=true` を有効にしてください。
```

**タグ:** `devops` `ci-cd` `supply-chain` `reproducibility`

**関連用語:** [ハーメティックビルド](./ci-cd-pipelines.md#ハーメティックビルド-hermetic-build) · [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere)

---

## トランクベース開発 (Trunk-Based Development)

小さく短命なブランチを毎日 `main` へマージし、未完成機能はフィーチャーフラグで保護することで、マージ競合を最小化し `main` を常にリリース可能に保つ開発モデル。

**プロンプト例:**

```text
トランクベース開発（Trunk-Based Development）に合わせてGitHubブランチ保護とCIを構成してください。線形履歴の強制、高速なPRチェック、および `main` マージごとのstaging自動デプロイを設定してください。
```

**タグ:** `devops` `ci-cd` `git-workflow` `release`

**関連用語:** [マージキュー](./ci-cd-pipelines.md#マージキュー-merge-queue) · [フィーチャーフラグ](./deployment-and-release.md#フィーチャーフラグ-feature-flags) · [フレーキーテスト隔離（Quarantine）](../testing/reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine)

---

## マージキュー (Merge Queue)

承認済みPRを最新の `main` および先行待機PRと結合した状態で投機的にCIテストしてからマージすることで、論理的な競合による `main` ブランチの破損を防ぐゲート機構。

**プロンプト例:**

```text
GitHub ActionsのCIワークフローに `pull_request` に加えて `merge_group` トリガーを追加し、GitHubマージキュー（Merge Queue）が複数PRの結合バッチを事前検証してからマージするようにしてください。
```

**タグ:** `devops` `ci-cd` `git-workflow` `reliability`

**関連用語:** [トランクベース開発](./ci-cd-pipelines.md#トランクベース開発-trunk-based-development) · [パイプライン同時実行制御](./ci-cd-pipelines.md#パイプライン同時実行制御-pipeline-concurrency-control) · [フレーキーテスト隔離（Quarantine）](../testing/reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine) · [フレーキーリトライ隠蔽](../testing/failure-modes-and-anti-patterns.md#フレーキーリトライ隠蔽-flaky-retry-masking)

---

## パスフィルタートリガー (Path-Filtered Triggers)

変更されたディレクトリに応じて必要なCIワークフローだけを起動し（必須ステータスチェックは軽量パスを維持）、ドキュメント修正や無関係なサービス変更でのCI浪費を防ぐ手法。

**プロンプト例:**

```text
モノレポのワークフローに `dorny/paths-filter` を用いたパスフィルタートリガー（Path-Filtered Triggers）を導入し、`services/billing/**` または `packages/shared/**` の変更時のみ課金テストを実行しつつ必須チェックが通るようにしてください。
```

**タグ:** `devops` `ci-cd` `monorepo` `optimization`

**関連用語:** [モノレポ影響範囲実行](./ci-cd-pipelines.md#モノレポ影響範囲実行-monorepo-affected-target-execution) · [ビルドマトリックス](./ci-cd-pipelines.md#ビルドマトリックス-build-matrix) · [テスト影響分析（TIA）](../testing/reliability-and-test-quality.md#テスト影響分析tia-test-impact-analysis-tia)

---

## OIDCワークロードID連携 (OIDC Workload Identity Federation)

リポジトリ・ブランチ・環境にスコープされた短命なOIDC JWTでCI/CDからAWS/GCP/Azureへ認証し、シークレット内の静的な長期クラウドアクセスキーを撤廃するセキュリティパターン。

**プロンプト例:**

```text
デプロイワークフローの静的 `AWS_ACCESS_KEY_ID` をOIDCワークロードID連携（OIDC Workload Identity Federation）に置き換えてください。`id-token: write` を付与し、`aws-actions/configure-aws-credentials@v4` で `repo:org/app:environment:production` に限定したIAMロールを引き受ける構成にしてください。
```

**タグ:** `devops` `ci-cd` `security` `cloud`

**関連用語:** [エフェメラルCIランナー](./ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [アーティファクト署名](./ci-cd-pipelines.md#アーティファクト署名-artifact-signing) · [CI/CDアクションのSHA固定とOIDCフェデレーション](../security/hardening-and-supply-chain.md#cicdアクションのsha固定とoidcフェデレーション-cicd-action-sha-pinning-oidc-federation) · [短命エフェメラル認証情報](../security/authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials)

---

## アーティファクト署名 (Artifact Signing)

CIビルド時にコンテナイメージやバイナリへ暗号署名（OIDCによるキーレスSigstore Cosignなど）を付与し、Kubernetesのアドミッション制御で検証することで改ざん・未承認の成果物実行を阻止する仕組み。

**プロンプト例:**

```text
リリースワークフローに `sigstore/cosign-installer` を使ったキーレスのアーティファクト署名（Artifact Signing）を追加し、イメージダイジェストへ署名したうえでPod起動前に検証するKyverno `ClusterPolicy` を作成してください。
```

**タグ:** `devops` `ci-cd` `supply-chain` `security`

**関連用語:** [OIDCワークロードID連携](./ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere) · [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [バイナリ認可とアドミッション制御](../security/hardening-and-supply-chain.md#バイナリ認可とアドミッション制御-binary-authorization-admission-control) · [Ed25519デジタル署名](../security/cryptography-and-secrets.md#ed25519デジタル署名-ed25519-digital-signatures) · [LLMサプライチェーン脆弱性（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llmサプライチェーン脆弱性owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## ビルドワン・デプロイエブリウェア（成果物昇格） (Build-Once, Promote-Everywhere)

CIで不変な成果物（コンテナダイジェストやバイナリ）を一度だけビルドし、環境固有の設定は実行時にのみ注入することで、ビット単位で同一の成果物をdev→staging→productionへ昇格させるCD原則。

**プロンプト例:**

```text
CDパイプラインをビルドワン・デプロイエブリウェア（Build-Once, Promote-Everywhere）へリファクタリングしてください。`main` マージ時に一度だけ不変イメージダイジェストをビルドし、環境ごとの再ビルドを廃して同一 `@sha256` をstagingからproductionへ昇格させてください。
```

**タグ:** `devops` `ci-cd` `deployment` `reproducibility`

**関連用語:** [アーティファクト署名](./ci-cd-pipelines.md#アーティファクト署名-artifact-signing) · [再現可能ビルド](./ci-cd-pipelines.md#再現可能ビルド-reproducible-build) · [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [デプロイ環境承認ゲート](./ci-cd-pipelines.md#デプロイ環境承認ゲート-deployment-environment-approval-gate) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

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

**関連用語:** [マージキュー](./ci-cd-pipelines.md#マージキュー-merge-queue) · [リモートステートロック](./deployment-and-release.md#リモートステートロック-remote-state-locking) · [テスト実行競合（テストラン・ウォー）](../testing/failure-modes-and-anti-patterns.md#テスト実行競合テストランウォー-test-run-war)

---

## デプロイ環境承認ゲート (Deployment Environment Approval Gate)

本番など重要環境への昇格前にCDパイプラインを一時停止し、必須レビューアの承認・待機タイマー・自動ポリシー検証を通過した場合のみ実行を許可するガバナンス機構。

**プロンプト例:**

```text
CDワークフローを `deploy-staging` と `deploy-production` に分離し、GitHub Environmentsのデプロイ環境承認ゲート（`environment: production`）を設定して手動承認・本番限定シークレット・`main` ブランチ制限を強制してください。
```

**タグ:** `devops` `ci-cd` `governance` `deployment`

**関連用語:** [OIDCワークロードID連携](./ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [評価ゲート型CI/CD](../ai-engineering/evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd)

---

## モノレポ影響範囲実行 (Monorepo Affected-Target Execution)

`origin/main` とのGit差分からワークスペース依存グラフを解析し、変更されたパッケージとその推移的依存先のみにlint・ビルド・テストを実行してモノレポCIを高速化する手法。

**プロンプト例:**

```text
CIにTurborepoのモノレポ影響範囲実行（Monorepo Affected-Target Execution）を導入してください。`fetch-depth: 0` で履歴を取得し、`turbo run lint test build --filter=...[origin/main...HEAD]` で未影響パッケージをスキップさせてください。
```

**タグ:** `devops` `ci-cd` `monorepo` `build-optimization`

**関連用語:** [パスフィルタートリガー](./ci-cd-pipelines.md#パスフィルタートリガー-path-filtered-triggers) · [リモートビルドキャッシュ](./ci-cd-pipelines.md#リモートビルドキャッシュ-remote-build-cache) · [テスト影響分析（TIA）](../testing/reliability-and-test-quality.md#テスト影響分析tia-test-impact-analysis-tia)

---

## リモートビルドキャッシュ (Remote Build Cache)

コンテンツアドレス指定のキャッシュサーバー（Turborepo・Nx・Bazelなど）を介してCIランナーや開発者間でビルド・テスト成果物を共有し、同一入力の再ビルドを完全に省く仕組み。

**プロンプト例:**

```text
CIのTurborepo向けにS3バックエンドのリモートビルドキャッシュ（Remote Build Cache）を構成してください。`main` では読み書き権限を使い、外部フォークPRではキャッシュ汚染防止のため読み取り専用に制限してください。
```

**タグ:** `devops` `ci-cd` `monorepo` `caching`

**関連用語:** [モノレポ影響範囲実行](./ci-cd-pipelines.md#モノレポ影響範囲実行-monorepo-affected-target-execution) · [パイプラインキャッシュ戦略](./ci-cd-pipelines.md#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching) · [ハーメティックビルド](./ci-cd-pipelines.md#ハーメティックビルド-hermetic-build)

---

## シフトレフト品質ゲート (Shift-Left Pipeline Quality Gates)

時間のかかる統合テストやデプロイの前に、lint・型チェック・シークレットスキャン・IaCポリシー検証（Checkov等）・SASTをPR段階で高速実行し、欠陥を早期に遮断するCI設計。

**プロンプト例:**

```text
PR用CIにシフトレフト品質ゲート（Shift-Left Pipeline Quality Gates）を組み込んでください。`gitleaks`・`tflint`・`checkov`・TypeScript型チェックを2分以内の並列プリフライトジョブで実行し、失敗時は後続のDockerビルドをブロックしてください。
```

**タグ:** `devops` `ci-cd` `quality` `security`

**関連用語:** [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [ソフトウェア部品表（SBOM）](../security/hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [SAST・DASTセキュリティゲート](../security/hardening-and-supply-chain.md#sastdastセキュリティゲート-sast-dast-security-gates) · [プリコミットシークレットスキャンとプッシュ保護](../security/cryptography-and-secrets.md#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection) · [評価ゲート型CI/CD](../ai-engineering/evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation) · [評価駆動開発（Eval-Driven Development）](../ai-engineering/evaluation-and-guardrails.md#評価駆動開発eval-driven-development-eval-driven-development-edd) · [ナロー統合テスト](../testing/test-architecture.md#ナロー統合テスト-narrow-integration-test)

---

## Policy as Code（OPA／Kyvernoゲート） (Policy as Code (OPA / Kyverno Gates))

セキュリティ・コンプライアンス・運用ガードレールをバージョン管理された機械検証可能なポリシー（OPA Rego・Conftest・Kyverno）としてコード化し、CIでのIaC/マニフェスト検証とクラスタのアドミッション制御の双方で強制する手法。

**プロンプト例:**

```text
Policy as CodeとしてOPA Regoポリシーを作成し、CIの `conftest` とクラスタ内Gatekeeper/Kyvernoの両方で `runAsNonRoot: true`・`resources.limits`・`@sha256:` ダイジェスト固定が欠落したKubernetes Deploymentを拒否してください。
```

**タグ:** `devops` `ci-cd` `security` `governance`

**関連用語:** [シフトレフト品質ゲート](./ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates) · [バイナリ認可とアドミッション制御](../security/hardening-and-supply-chain.md#バイナリ認可とアドミッション制御-binary-authorization-admission-control) · [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege)

---

## ビルド・リリース・実行ステージの厳格分離 (Strict Build, Release, Run Stage Separation)

ソースからビルド成果物を作る「ビルド」、環境設定と結合して一意の不変バージョンを作る「リリース」、プロセスを起動する「実行」の3段階を厳格に分離し、実行時のコード変更やホットパッチを禁止するTwelve-Factor原則。

**プロンプト例:**

```text
CI/CDをビルド・リリース・実行ステージの厳格分離（Build, Release, Run Separation）へ再設計してください。Buildジョブで不変OCIイメージを生成し、Releaseジョブで環境ConfigMapと結合してバージョン付きリリースを作成し、コンテナ起動時の `npm install` やビルド処理を禁止してください。
```

**タグ:** `devops` `ci-cd` `twelve-factor` `release-management`

**関連用語:** [ビルドワン・デプロイエブリウェア（成果物昇格）](./ci-cd-pipelines.md#ビルドワンデプロイエブリウェア成果物昇格-build-once-promote-everywhere) · [環境変数注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [ハーメティックビルド](./ci-cd-pipelines.md#ハーメティックビルド-hermetic-build) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers) · [ソフトウェア部品表（SBOM）](../security/hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom)

---

## 自動カナリア分析（ACA） (Automated Canary Analysis (ACA))

カナリアリリース時の目視ダッシュボード確認を排し、カナリア群とベースライン群のレイテンシ・エラー率・飽和度SLIを統計検定（KayentaやArgo Rolloutsの `AnalysisTemplate` 等）で自動比較して昇格・ロールバックを判定する仕組み。

**プロンプト例:**

```text
自動カナリア分析（Automated Canary Analysis）用のArgo Rollouts `AnalysisTemplate` を作成してください。カナリアとベースラインのPrometheus `http_request_duration_seconds` p99および5xx率を2分間隔で5回比較し、劣化検知時に自動ロールバックするようにしてください。
```

**タグ:** `devops` `ci-cd` `sre` `progressive-delivery`

**関連用語:** [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [プログレッシブデリバリー](./deployment-and-release.md#プログレッシブデリバリー-progressive-delivery) · [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [しきい値テスト（スレッショルドテスト）](../testing/reliability-and-test-quality.md#しきい値テストスレッショルドテスト-threshold-test) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite)

---

## プッシュオングリーン継続リリース（Push-on-Green） (Push-on-Green Continuous Release)

自動テストとポリシーゲートをすべて通過したコミットを人手承認なしで自動的にビルド・検証・段階リリースするSREリリース工学プラクティス。変更バッチを極小化し、障害切り分けとロールバックを高速化する。

**プロンプト例:**

```text
`main` ブランチ向けにプッシュオングリーン継続リリース（Push-on-Green Release）パイプラインを構成してください。全PRチェック・コントラクトテスト・エラーバジェットゲートがグリーンなら、手動リリース承認なしでハーメチックビルドとstagingから本番への段階展開を自動実行してください。
```

**タグ:** `devops` `ci-cd` `sre` `release-engineering`

**関連用語:** [トランクベース開発](./ci-cd-pipelines.md#トランクベース開発-trunk-based-development) · [マージキュー](./ci-cd-pipelines.md#マージキュー-merge-queue) · [ハーメティックビルド](./ci-cd-pipelines.md#ハーメティックビルド-hermetic-build) · [自動カナリア分析（ACA）](./ci-cd-pipelines.md#自動カナリア分析aca-automated-canary-analysis-aca) · [エラーバジェットポリシーと自動リリース凍結ゲート](./observability-and-sre.md#エラーバジェットポリシーと自動リリース凍結ゲート-error-budget-policy-automated-release-freeze) · [スモークテストスイート](../testing/reliability-and-test-quality.md#スモークテストスイート-smoke-test-suite) · [フレーキーテスト隔離（Quarantine）](../testing/reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine)
