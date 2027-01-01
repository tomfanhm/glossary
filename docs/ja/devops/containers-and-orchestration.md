---
title: "コンテナとオーケストレーション"
domain: devops
topic: containers-and-orchestration
lang: ja
tags:
  - devops
  - containers-and-orchestration
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/devops/containers-and-orchestration.md) | [繁體中文](../../zh-Hant/devops/containers-and-orchestration.md) | **日本語**

# コンテナとオーケストレーション

> **DevOps** — 軽量なイメージ構築、耐障害性の高いスケジューリング、堅牢なランタイムライフサイクルを実現するための本番コンテナおよびKubernetesオーケストレーションパターン。

## このページの用語

- [ディストロレスイメージ (Distroless Image)](#ディストロレスイメージ-distroless-image)
- [非Rootコンテナ実行ユーザー (Non-Root Container User)](#非rootコンテナ実行ユーザー-non-root-container-user)
- [イメージダイジェスト固定 (Image Digest Pinning)](#イメージダイジェスト固定-image-digest-pinning)
- [ステートレス・シェアナッシングプロセス設計 (Stateless Share-Nothing Process Architecture)](#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture)

---

## ディストロレスイメージ (Distroless Image)

シェルやパッケージマネージャ、OSユーティリティを一切省き、アプリケーションと最小限のランタイム依存のみを含むベースイメージ。CVE削減と侵入後の攻撃手段の排除に有効。

**プロンプト例:**

```text
GoサービスのDockerfileの最終ステージをディストロレスイメージ（Distroless Image）`gcr.io/distroless/static-debian12:nonroot` に変更し、`CGO_ENABLED=0` で静的リンクバイナリをビルドしてください。
```

**タグ:** `devops` `containers` `security` `hardening`

**関連用語:** [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [SeccompとLinuxケーパビリティ削除](../security/hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [サーバー側ドキュメント・メディアレンダラーのサンドボックス化](../security/hardening-and-supply-chain.md#サーバー側ドキュメントメディアレンダラーのサンドボックス化-server-side-document-media-renderer-sandboxing)

---

## 非Rootコンテナ実行ユーザー (Non-Root Container User)

特権のない数値UID/GIDでコンテナプロセスを実行し、`runAsNonRoot: true` や権限昇格禁止を設定することで、コンテナ脱出時の被害範囲を最小化するセキュリティ対策。

**プロンプト例:**

```text
DockerfileとKubernetes Deploymentを非Rootコンテナ実行ユーザー（UID 10001）で動作するように堅牢化し、`runAsNonRoot: true`、`allowPrivilegeEscalation: false`、および全Linux capabilitiesの削除（`drop: [ALL]`）を設定してください。
```

**タグ:** `devops` `containers` `security` `kubernetes`

**関連用語:** [ディストロレスイメージ](./containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [SeccompとLinuxケーパビリティ削除](../security/hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [サーバー側ドキュメント・メディアレンダラーのサンドボックス化](../security/hardening-and-supply-chain.md#サーバー側ドキュメントメディアレンダラーのサンドボックス化-server-side-document-media-renderer-sandboxing)

---

## イメージダイジェスト固定 (Image Digest Pinning)

`:latest` などの可変タグではなく不変のSHA-256ダイジェスト（`image@sha256:...`）でコンテナイメージを参照し、ビルドの再現性確保とタグ差し替え攻撃を防止する手法。

**プロンプト例:**

```text
Dockerfileの全 `FROM` ベースイメージとHelmの `values.yaml` を可変タグから不変のSHA-256イメージダイジェスト固定（Image Digest Pinning、`node:22-alpine@sha256:...` 形式）に変更してください。
```

**タグ:** `devops` `containers` `supply-chain` `reproducibility`

**関連用語:** [ディストロレスイメージ](./containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [サイレントモデルドリフト（未固定スナップショット変動）](../ai-engineering/failure-modes-and-anti-patterns.md#サイレントモデルドリフト未固定スナップショット変動-silent-model-drift-unpinned-snapshot-mutation) · [LLMサプライチェーン脆弱性（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llmサプライチェーン脆弱性owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## ステートレス・シェアナッシングプロセス設計 (Stateless Share-Nothing Process Architecture)

セッション情報・アップロードファイル・再起動をまたぐキャッシュをコンテナ内のメモリやローカルディスクに一切保持せず、永続状態をすべて外部バッキングサービスへ逃がすことで、任意のレプリカを即座に増減・置換可能にするTwelve-Factor原則。

**プロンプト例:**

```text
Express APIをステートレス・シェアナッシングプロセス設計（Stateless Share-Nothing Process）へリファクタリングしてください。`express-session` をRedisへ移行し、ファイルアップロードを `/tmp` 経由からS3署名付きURL直転送へ変更したうえで `readOnlyRootFilesystem: true` を有効化してください。
```

**タグ:** `devops` `twelve-factor` `containers` `scalability`

**関連用語:** [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)
