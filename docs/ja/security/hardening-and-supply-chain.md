---
title: "ハードニングとサプライチェーンセキュリティ"
domain: security
topic: hardening-and-supply-chain
lang: ja
tags:
  - security
  - hardening-and-supply-chain
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/security/hardening-and-supply-chain.md) | [繁體中文](../../zh-Hant/security/hardening-and-supply-chain.md) | **日本語**

# ハードニングとサプライチェーンセキュリティ

> **セキュリティ** — 本番システム向けのランタイム隔離、コンテナ・ネットワーク強化、ソフトウェアサプライチェーン完全性、プロアクティブな脅威モデリングの実践パターン。

## このページの用語

- [最小権限の原則（Principle of Least Privilege） (Principle of Least Privilege)](#最小権限の原則principle-of-least-privilege-principle-of-least-privilege)
- [多層防御（Defense in Depth） (Defense in Depth)](#多層防御defense-in-depth-defense-in-depth)
- [ソフトウェア部品表（SBOM） (Software Bill of Materials (SBOM))](#ソフトウェア部品表sbom-software-bill-of-materials-sbom)
- [厳格なロックファイルとハッシュ固定 (Strict Lockfile & Hash Pinning)](#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning)
- [SeccompとLinuxケーパビリティ削除 (Seccomp & Linux Capabilities Dropping)](#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping)
- [安全なデシリアライズとフォーマット強化 (Safe Deserialization & Format Hardening)](#安全なデシリアライズとフォーマット強化-safe-deserialization-format-hardening)
- [バイナリ認可とアドミッション制御 (Binary Authorization & Admission Control)](#バイナリ認可とアドミッション制御-binary-authorization-admission-control)
- [SAST・DASTセキュリティゲート (SAST & DAST Security Gates)](#sastdastセキュリティゲート-sast-dast-security-gates)
- [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging） (Tamper-Evident Audit Logging)](#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging)
- [ゼロトラストサービス間ネットワーキング (Zero-Trust Service-to-Service Networking)](#ゼロトラストサービス間ネットワーキング-zero-trust-service-to-service-networking)
- [ネットワークエグレスフィルタリング (Network Egress Filtering)](#ネットワークエグレスフィルタリング-network-egress-filtering)
- [信頼できないコードのサンドボックス実行 (Sandboxed Untrusted Code Execution)](#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution)
- [STRIDE脅威モデリング (STRIDE Threat Modeling)](#stride脅威モデリング-stride-threat-modeling)
- [脆弱性開示ポリシーとsecurity.txt (Vulnerability Disclosure & security.txt)](#脆弱性開示ポリシーとsecuritytxt-vulnerability-disclosure-securitytxt)
- [依存関係混乱（Dependency Confusion）対策 (Dependency Confusion Defense)](#依存関係混乱dependency-confusion対策-dependency-confusion-defense)
- [ReDoS対策と有界正規表現 (ReDoS Prevention & Bounded Regex)](#redos対策と有界正規表現-redos-prevention-bounded-regex)
- [CI/CDアクションのSHA固定とOIDCフェデレーション (CI/CD Action SHA Pinning & OIDC Federation)](#cicdアクションのsha固定とoidcフェデレーション-cicd-action-sha-pinning-oidc-federation)
- [サーバー側ドキュメント・メディアレンダラーのサンドボックス化 (Server-Side Document & Media Renderer Sandboxing)](#サーバー側ドキュメントメディアレンダラーのサンドボックス化-server-side-document-media-renderer-sandboxing)
- [gRPCトランスポート・メッセージサイズ・ストリーム強化 (gRPC Transport, Message-Size & Stream Hardening)](#grpcトランスポートメッセージサイズストリーム強化-grpc-transport-message-size-stream-hardening)
- [クレデンシャルスタッフィングおよび自動化悪用対策 (Credential Stuffing & Automated Abuse Defense)](#クレデンシャルスタッフィングおよび自動化悪用対策-credential-stuffing-automated-abuse-defense)
- [仮想パッチとエッジ補償統制 (Virtual Patching & Compensating Edge Controls)](#仮想パッチとエッジ補償統制-virtual-patching-compensating-edge-controls)

---

## 最小権限の原則（Principle of Least Privilege） (Principle of Least Privilege)

すべてのサービス・DBロール・IAMアイデンティティ・コンテナに業務遂行上の必要最小限の権限のみを付与し、ワイルドカード（`*`）やスーパーユーザー権限を排除して侵害時の影響範囲を限定する原則。

**プロンプト例:**

```text
ワーカーサービスに最小権限の原則（Principle of Least Privilege）を適用してください。`s3:*` を特定バケット・プレフィックスARNの `s3:GetObject`/`s3:PutObject` に絞り、PostgreSQLも必要テーブルへの `SELECT`/`INSERT` のみを持つ専用ロールを作成してください。
```

**タグ:** `security` `architecture` `iam`

**関連用語:** [ロールベースアクセス制御（RBAC）](./authentication-and-access-control.md#ロールベースアクセス制御rbac-role-based-access-control-rbac) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [多層防御（Defense in Depth）](./hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [ディストロレスイメージ](../devops/containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [非Rootコンテナ実行ユーザー](../devops/containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [プロンプトインジェクション防御](../ai-engineering/evaluation-and-guardrails.md#プロンプトインジェクション防御-prompt-injection-defense) · [モデルコンテキストプロトコル（MCP）](../ai-engineering/agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [早すぎる権限リクエストの壁](../ui-ux/failure-modes-and-anti-patterns.md#早すぎる権限リクエストの壁-premature-permission-wall) · [Policy as Code（OPA／Kyvernoゲート）](../devops/ci-cd-pipelines.md#policy-as-codeopakyvernoゲート-policy-as-code-opa-kyverno-gates) · [過剰なエージェンシー（OWASP LLM06）](../ai-engineering/failure-modes-and-anti-patterns.md#過剰なエージェンシーowasp-llm06-excessive-agency-owasp-llm06)

---

## 多層防御（Defense in Depth） (Defense in Depth)

ネットワーク・アプリケーション・データベース・ランタイムの各境界に独立したセキュリティ制御を重層配置し、単一のバグや設定ミスによる全面侵害を防ぐ設計思想。

**プロンプト例:**

```text
多層防御（Defense in Depth）でマルチテナントデータ保護を設計してください。APIミドルウェアでのJWTテナント認可、全リポジトリクエリの `tenant_id` 絞り込み、DB層でのPostgreSQL RLS、機密カラムのテナント別KMS暗号化を組み合わせてください。
```

**タグ:** `security` `architecture` `hardening`

**関連用語:** [最小権限の原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [行レベルセキュリティ（RLS）](./authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [プロンプトインジェクション防御](../ai-engineering/evaluation-and-guardrails.md#プロンプトインジェクション防御-prompt-injection-defense) · [ゲートキーパーパターン（Gatekeeper）](../backend/api-design.md#ゲートキーパーパターンgatekeeper-gatekeeper-pattern) · [システムプロンプト漏洩（OWASP LLM07）](../ai-engineering/failure-modes-and-anti-patterns.md#システムプロンプト漏洩owasp-llm07-system-prompt-leakage-owasp-llm07) · [UDP増幅攻撃と送信元偽装フラッド脆弱性](../game-dev/failure-modes.md#udp増幅攻撃と送信元偽装フラッド脆弱性-udp-amplification-spoofed-source-flood)

---

## ソフトウェア部品表（SBOM） (Software Bill of Materials (SBOM))

ビルド成果物に含まれる直接・間接依存パッケージやOSライブラリと厳密なバージョンをCycloneDX/SPDX形式で出力し、ゼロデイ脆弱性発生時の影響調査を即座に行えるようにする仕組み。

**プロンプト例:**

```text
リリースCIにSyftを組み込み、Node.jsアプリとDockerイメージのCycloneDX JSON形式SBOMを生成してリリース成果物に添付し、GrypeでスキャンしてCritical CVE検出時にビルドを失敗させてください。
```

**タグ:** `security` `supply-chain` `compliance`

**関連用語:** [厳格なロックファイルとハッシュ固定](./hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [バイナリ認可とアドミッション制御](./hardening-and-supply-chain.md#バイナリ認可とアドミッション制御-binary-authorization-admission-control) · [SAST・DASTセキュリティゲート](./hardening-and-supply-chain.md#sastdastセキュリティゲート-sast-dast-security-gates) · [イメージダイジェスト固定](../devops/containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates) · [ビルド・リリース・実行ステージの厳格分離](../devops/ci-cd-pipelines.md#ビルドリリース実行ステージの厳格分離-strict-build-release-run-stage-separation) · [LLMサプライチェーン脆弱性（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llmサプライチェーン脆弱性owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## 厳格なロックファイルとハッシュ固定 (Strict Lockfile & Hash Pinning)

CIやビルドで暗号学的完全性ハッシュ付きロックファイル（`npm ci`・`pnpm --frozen-lockfile`・`pip --require-hashes`）を強制し、`--ignore-scripts` で不正なライフサイクルスクリプト実行を遮断する対策。

**プロンプト例:**

```text
DockerfileとCIの依存関係インストールを強化してください。`npm ci --ignore-scripts`（または `pnpm install --frozen-lockfile --ignore-scripts`）でロックファイルハッシュを検証し、審査済みネイティブバイナリのみ明示的にビルドしてください。
```

**タグ:** `security` `supply-chain` `ci-cd`

**関連用語:** [ソフトウェア部品表（SBOM）](./hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [依存関係混乱（Dependency Confusion）対策](./hardening-and-supply-chain.md#依存関係混乱dependency-confusion対策-dependency-confusion-defense) · [CI/CDアクションのSHA固定とOIDCフェデレーション](./hardening-and-supply-chain.md#cicdアクションのsha固定とoidcフェデレーション-cicd-action-sha-pinning-oidc-federation) · [ハーメティックビルド](../devops/ci-cd-pipelines.md#ハーメティックビルド-hermetic-build) · [パイプラインキャッシュ戦略](../devops/ci-cd-pipelines.md#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates) · [LLMサプライチェーン脆弱性（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llmサプライチェーン脆弱性owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## SeccompとLinuxケーパビリティ削除 (Seccomp & Linux Capabilities Dropping)

コンテナからすべてのLinuxケーパビリティ（`ALL`）を削除し、`allowPrivilegeEscalation: false` と `RuntimeDefault` 等のSeccompシステムコールフィルタを適用してコンテナ脱出を防ぐ対策。

**プロンプト例:**

```text
Kubernetes Deploymentの全コンテナの `securityContext` を強化してください。`runAsNonRoot: true`、`allowPrivilegeEscalation: false`、`capabilities.drop: ['ALL']`、`seccompProfile.type: RuntimeDefault` を設定してください。
```

**タグ:** `security` `containers` `kernel`

**関連用語:** [ディストロレスイメージ](../devops/containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [信頼できないコードのサンドボックス実行](./hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [最小権限の原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [非Rootコンテナ実行ユーザー](../devops/containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [ツール実行サンドボックス隔離](../ai-engineering/agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [eBPFカーネルレベル可観測性とネットワーキング](../devops/observability-and-sre.md#ebpfカーネルレベル可観測性とネットワーキング-ebpf-kernel-level-observability-networking)

---

## 安全なデシリアライズとフォーマット強化 (Safe Deserialization & Format Hardening)

信頼できないデータに対して実行可能なオブジェクトデシリアライザ（`pickle`・`yaml.load`・Java `ObjectInputStream` 等）を一切使わず、JSON/Protobuf等のデータ専用形式と厳格なスキーマ・深度制限を適用する対策。

**プロンプト例:**

```text
全ペイロードパーサーとジョブキューの安全でないデシリアライズを監査してください。`pickle` や `yaml.load` を `json` や `yaml.safe_load` へ置き換え、厳格なスキーマ検証と最大ネスト深度（16）制限を強制してください。
```

**タグ:** `security` `hardening` `parsing`

**関連用語:** [プロトタイプ汚染対策](./web-and-api-defense.md#プロトタイプ汚染対策-prototype-pollution-defense) · [マスアサインメント対策](./web-and-api-defense.md#マスアサインメント対策-mass-assignment-protection) · [信頼できないコードのサンドボックス実行](./hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [プロパティベーステスト（PBT）](../testing/boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt)

---

## バイナリ認可とアドミッション制御 (Binary Authorization & Admission Control)

クラスタへのデプロイ時点（Kyverno・OPA Gatekeeper・Binary Authorization）で暗号署名・脆弱性スキャン証明・ダイジェスト固定を強制検証し、未検証の成果物が本番起動するのを防ぐ制御。

**プロンプト例:**

```text
本番名前空間向けにバイナリ認可（Binary Authorization）を強制するKyverno `ClusterPolicy` を作成してください。`@sha256:` ダイジェスト固定と自社GitHub OIDC発行者に対するキーレスSigstore Cosign署名を必須とし、CVEスキャン証明のないイメージを拒否してください。
```

**タグ:** `security` `supply-chain` `zero-trust`

**関連用語:** [ソフトウェア部品表（SBOM）](./hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [Ed25519デジタル署名](./cryptography-and-secrets.md#ed25519デジタル署名-ed25519-digital-signatures) · [CI/CDアクションのSHA固定とOIDCフェデレーション](./hardening-and-supply-chain.md#cicdアクションのsha固定とoidcフェデレーション-cicd-action-sha-pinning-oidc-federation) · [アーティファクト署名](../devops/ci-cd-pipelines.md#アーティファクト署名-artifact-signing) · [可変タグドリフト（`:latest` アンチパターン）](../devops/failure-modes-and-anti-patterns.md#可変タグドリフトlatest-アンチパターン-mutable-tag-drift-latest-anti-pattern) · [Policy as Code（OPA／Kyvernoゲート）](../devops/ci-cd-pipelines.md#policy-as-codeopakyvernoゲート-policy-as-code-opa-kyverno-gates)

---

## SAST・DASTセキュリティゲート (SAST & DAST Security Gates)

ソースコードを解析するSAST（Semgrep/CodeQL）と、稼働中ステージング環境を検証するDAST（OWASP ZAP/Nuclei）をCIへ統合し、実装バグと実行時設定ミスの双方を自動検知する仕組み。

**プロンプト例:**

```text
PRのブロッキングチェックとしてSemgrep（OWASP Top 10およびカスタムテイントルール）とCodeQLによるSASTを実行し、エフェメラルなプレビュー環境へ認証付きOWASP ZAPベースラインDASTを走らせるCIワークフローを構築してください。
```

**タグ:** `security` `devsecops` `ci-cd`

**関連用語:** [ソフトウェア部品表（SBOM）](./hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [プリコミットシークレットスキャンとプッシュ保護](./cryptography-and-secrets.md#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection) · [STRIDE脅威モデリング](./hardening-and-supply-chain.md#stride脅威モデリング-stride-threat-modeling) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates) · [自動レッドチーミング](../ai-engineering/evaluation-and-guardrails.md#自動レッドチーミング-automated-red-teaming)

---

## 改ざん検知可能な監査ログ（Tamper-Evident Audit Logging） (Tamper-Evident Audit Logging)

ログイン・権限変更・シークレット参照・データ出力などの重要イベントを追記専用かつハッシュチェーン化またはWORM（`S3 Object Lock`）保護されたストアへ保存し、侵害後の証跡隠滅を防ぐ仕組み。

**プロンプト例:**

```text
`{ timestamp, actorId, tenantId, action, resourceId, ip, outcome, prevHash, entryHash }` をSHA-256ハッシュチェーンで連結する追記専用監査ログサービスを実装し、ComplianceモードのS3 Object Lockバケットへアーカイブしてください。
```

**タグ:** `security` `auditing` `compliance`

**関連用語:** [スコープ限定なりすましと監査証跡](./authentication-and-access-control.md#スコープ限定なりすましと監査証跡-scoped-impersonation-audit-trail) · [構造化ログのPII・シークレットマスキング](./cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [追記専用監査ログテーブル](../backend/database-modeling.md#追記専用監査ログテーブル-append-only-audit-log) · [複式簿記レジャーモデリング](../backend/database-modeling.md#複式簿記レジャーモデリング-double-entry-ledger-modeling) · [ログストリーム分離（非バッファ `stdout`/`stderr` 出力）](../devops/observability-and-sre.md#ログストリーム分離非バッファ-stdoutstderr-出力-log-stream-decoupling-unbuffered-stdoutstderr) · [データおよびモデルポイズニング（OWASP LLM04）](../ai-engineering/failure-modes-and-anti-patterns.md#データおよびモデルポイズニングowasp-llm04-data-model-poisoning-owasp-llm04)

---

## ゼロトラストサービス間ネットワーキング (Zero-Trust Service-to-Service Networking)

VPCやクラスタ内部の通信であっても暗黙に信頼せず、mTLS/SPIFFEによるワークロードID検証とデフォルト拒否のネットワークポリシーで全サービス間呼び出しを明示的に認証・認可する設計。

**プロンプト例:**

```text
Kubernetes名前空間にゼロトラストネットワーキングを適用してください。全Ingress/Egressをデフォルト拒否する `NetworkPolicy` を配置し、文書化された依存関係のみPodセレクタで許可し、サービスメッシュの `PeerAuthentication` で厳格mTLSを強制してください。
```

**タグ:** `security` `network` `zero-trust`

**関連用語:** [相互TLS（mTLS）](./authentication-and-access-control.md#相互tlsmtls-mutual-tls-mtls) · [ネットワークエグレスフィルタリング](./hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering) · [多層防御（Defense in Depth）](./hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [Kubernetes NetworkPolicy](../devops/containers-and-orchestration.md#kubernetes-networkpolicy) · [サイドカーパターン](../devops/containers-and-orchestration.md#サイドカーパターン-sidecar-pattern) · [eBPFカーネルレベル可観測性とネットワーキング](../devops/observability-and-sre.md#ebpfカーネルレベル可観測性とネットワーキング-ebpf-kernel-level-observability-networking)

---

## ネットワークエグレスフィルタリング (Network Egress Filtering)

アプリサーバーやCIランナーからの外部送信通信を必要なドメイン・IPの許可リストのみに制限し、侵害時のデータ持ち出しやC2サーバーへのコールバックを遮断する対策。

**プロンプト例:**

```text
本番APIサブネットとKubernetes Podにデフォルト拒否のエグレスフィルタリングを設定し、DB VPCエンドポイント・KMS・明示的許可リスト（`api.stripe.com`、`api.sendgrid.com`）経由のエグレスプロキシへのTCP 443のみを許可してください。
```

**タグ:** `security` `network` `hardening`

**関連用語:** [ゼロトラストサービス間ネットワーキング](./hardening-and-supply-chain.md#ゼロトラストサービス間ネットワーキング-zero-trust-service-to-service-networking) · [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [Kubernetes NetworkPolicy](../devops/containers-and-orchestration.md#kubernetes-networkpolicy) · [エフェメラルCIランナー](../devops/ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [ツール実行サンドボックス隔離](../ai-engineering/agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing)

---

## 信頼できないコードのサンドボックス実行 (Sandboxed Untrusted Code Execution)

ユーザー定義プラグインやAI生成コードをNode.jsの `vm` や `eval` ではなく、Firecracker・gVisor・WebAssembly（WASI）・独立V8 Isolateなどの強固な隔離環境でCPU/メモリ/時間制限・無ネットワークで実行する手法。

**プロンプト例:**

```text
ユーザースクリプト実行基盤のNode.js `vm.runInNewContext` を廃止し、WebAssembly（WASI）またはgVisor上の隔離ワーカーへ置き換えてください。CPU 50ms制限・メモリ32MB上限・FS/ネットワーク遮断を強制し、境界間はJSONデータのみ受け渡してください。
```

**タグ:** `security` `isolation` `runtime`

**関連用語:** [SeccompとLinuxケーパビリティ削除](./hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping) · [ネットワークエグレスフィルタリング](./hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering) · [最小権限の原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [ツール実行サンドボックス隔離](../ai-engineering/agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [プログラマティックツール呼び出し（Programmatic Tool Calling）](../ai-engineering/agent-workflows.md#プログラマティックツール呼び出しprogrammatic-tool-calling-programmatic-tool-calling) · [ゲームプレイ・バイトコードVM](../game-dev/engine-architecture.md#ゲームプレイバイトコードvm-gameplay-bytecode-vm)

---

## STRIDE脅威モデリング (STRIDE Threat Modeling)

実装着手前にデータフロー図と信頼境界に対して、なりすまし・改ざん・否認・情報漏洩・サービス拒否・権限昇格の6分類で体系的に脅威を洗い出し対策を設計する手法。

**プロンプト例:**

```text
Webhookおよび課金アーキテクチャの実装前に、すべての信頼境界（ブラウザ→API、API→Postgres、API→Stripe、ワーカー→外部Webhook URL）でSTRIDE脅威モデリングを実施し、各脅威への具体的対策と回帰テスト要件を洗い出してください。
```

**タグ:** `security` `architecture` `threat-modeling`

**関連用語:** [多層防御（Defense in Depth）](./hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [SAST・DASTセキュリティゲート](./hardening-and-supply-chain.md#sastdastセキュリティゲート-sast-dast-security-gates) · [自動レッドチーミング](../ai-engineering/evaluation-and-guardrails.md#自動レッドチーミング-automated-red-teaming) · [データおよびモデルポイズニング（OWASP LLM04）](../ai-engineering/failure-modes-and-anti-patterns.md#データおよびモデルポイズニングowasp-llm04-data-model-poisoning-owasp-llm04)

---

## 脆弱性開示ポリシーとsecurity.txt (Vulnerability Disclosure & security.txt)

RFC 9116に準拠した `/.well-known/security.txt` でセキュリティ連絡先・PGP鍵・開示ポリシー・有効期限を公開し、研究者が安全かつ迅速に脆弱性を報告できる窓口を整備する慣行。

**プロンプト例:**

```text
RFC 9116準拠の `/.well-known/security.txt` をHTTPS・`Content-Type: text/plain; charset=utf-8` で配信するルートを追加してください。`Contact`・`Encryption`・`Policy`・`Preferred-Languages`・`Canonical` と、CIで期限監視する `Expires` を含めてください。
```

**タグ:** `security` `governance` `web`

**関連用語:** [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](./hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging)

---

## 依存関係混乱（Dependency Confusion）対策 (Dependency Confusion Defense)

取得済みの組織スコープ（`@myorg/` 等）の利用、`.npmrc` でのスコープ別プライベートレジストリ固定、厳格なロックファイル検証により、公開レジストリ上の同名パッケージ乗っ取りを防ぐ対策。

**プロンプト例:**

```text
モノレポに依存関係混乱（Dependency Confusion）対策を適用してください。全内部パッケージを所有済み `@acme/` スコープ配下に統一し、`.npmrc` で `@acme:registry` を認証必須のプライベートレジストリへ固定し、スコープなし内部参照をCIで禁止してください。
```

**タグ:** `security` `supply-chain` `packages`

**関連用語:** [厳格なロックファイルとハッシュ固定](./hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [ソフトウェア部品表（SBOM）](./hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [可変タグドリフト（`:latest` アンチパターン）](../devops/failure-modes-and-anti-patterns.md#可変タグドリフトlatest-アンチパターン-mutable-tag-drift-latest-anti-pattern)

---

## ReDoS対策と有界正規表現 (ReDoS Prevention & Bounded Regex)

入れ子量指定子による指数関数的バックトラック（ReDoS）を防ぐため、入力長上限の事前検証、非バックトラック表現への書き換え、あるいはRE2等の線形時間正規表現エンジンの採用を徹底する手法。

**プロンプト例:**

```text
`src/validators/` の全正規表現をReDoS観点で監査してください。マッチ前に入力長上限を強制し、`(a+)+` のような入れ子量指定子を排除し、複雑なメール・URL検証は `re2` や標準 `URL` パーサーへ置き換え、50KBの悪意入力テストを追加してください。
```

**タグ:** `security` `api` `denial-of-service`

**関連用語:** [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [GraphQLクエリ深度・複雑度制限](./web-and-api-defense.md#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting) · [イベントループ枯渇と非同期スレッドのブロッキング](../backend/concurrency-resilience.md#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads)

---

## CI/CDアクションのSHA固定とOIDCフェデレーション (CI/CD Action SHA Pinning & OIDC Federation)

サードパーティCI/CDアクションを可変タグ（`@v4`）ではなく不変の40文字コミットSHAに固定し、トップレベル `permissions: {}` で最小権限化し、静的クラウド鍵をOIDCフェデレーションへ置き換える対策。

**プロンプト例:**

```text
`.github/workflows/*.yml` をハードニングしてください。全サードパーティアクションを40文字の完全コミットSHAで固定し、トップレベルに `permissions: {}` を設定し、`${{ github.event.* }}` は `env:` 経由で渡してインジェクションを防ぎ、静的クラウド鍵をOIDCへ移行してください。
```

**タグ:** `security` `ci-cd` `supply-chain`

**関連用語:** [バイナリ認可とアドミッション制御](./hardening-and-supply-chain.md#バイナリ認可とアドミッション制御-binary-authorization-admission-control) · [短命エフェメラル認証情報](./authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials) · [最小権限の原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [OIDCワークロードID連携](../devops/ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [CIビルドキャッシュ汚染とブランチ間混入](../devops/failure-modes-and-anti-patterns.md#ciビルドキャッシュ汚染とブランチ間混入-ci-build-cache-poisoning-cross-branch-contamination)

---

## サーバー側ドキュメント・メディアレンダラーのサンドボックス化 (Server-Side Document & Media Renderer Sandboxing)

信頼できないHTML→PDF・SVG・Office・画像・動画変換エンジン（Headless Chromium・ImageMagick・Ghostscript・FFmpeg等）を、外部通信遮断・ローカルファイル参照無効・厳格なCPU/メモリ/時間上限付きの一時サンドボックスへ隔離し、SSRFやパーサーRCEを防ぐ手法。

**プロンプト例:**

```text
HTML→PDF生成と画像処理ワーカーをサンドボックス化してください。Headless ChromiumとImageMagickを外部通信・メタデータ遮断の一時コンテナで実行し、リクエスト遮断と厳格な `policy.xml` で `file://`・外部URL取得を禁止し、読み取り専用ルートFSと10秒タイムアウト・512MB上限を強制してください。
```

**タグ:** `security` `sandboxing` `infrastructure`

**関連用語:** [信頼できないコードのサンドボックス実行](./hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [安全なファイルアップロード検証とサンドボックス化](./web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [ネットワークエグレスフィルタリング](./hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering) · [SeccompとLinuxケーパビリティ削除](./hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping) · [検疫パターン（Quarantine Pattern）](../backend/system-architecture.md#検疫パターンquarantine-pattern-quarantine-pattern) · [非Rootコンテナ実行ユーザー](../devops/containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [ディストロレスイメージ](../devops/containers-and-orchestration.md#ディストロレスイメージ-distroless-image)

---

## gRPCトランスポート・メッセージサイズ・ストリーム強化 (gRPC Transport, Message-Size & Stream Hardening)

従来のHTTP WAFが効かないgRPCサービスに対し、TLS/mTLSの強制、UnaryとStreaming両方のフェイルクローズ認可インターセプタ、`MaxRecvMsgSize`・同時ストリーム数上限、Protobuf検証、本番環境でのリフレクション無効化を徹底する手法。

**プロンプト例:**

```text
gRPCサーバーをハードニングしてください。mTLSを強制し、Unary・Stream両方のインターセプタで呼び出し元認証とメソッド単位の認可を検証し、`MaxRecvMsgSize` を2MB・`MaxConcurrentStreams` を100に制限し、全RPCにデッドラインと `protovalidate` 検証を必須化、本番ではリフレクションを無効化してください。
```

**タグ:** `security` `grpc` `api`

**関連用語:** [相互TLS（mTLS）](./authentication-and-access-control.md#相互tlsmtls-mutual-tls-mtls) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [gRPCストリーミング](../backend/api-design.md#grpcストリーミング-grpc-streaming) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure)

---

## クレデンシャルスタッフィングおよび自動化悪用対策 (Credential Stuffing & Automated Abuse Defense)

分散型ボットネットによるリスト型攻撃に対し、アカウント・IP・サブネット単位のスライディングウィンドウ制限、段階的遅延、漏洩パスワード検査、TLS/クライアント指紋分析、MFA/パスキーを多層適用し、正規ユーザーのロックアウトDoSを避けつつ防御する設計。

**プロンプト例:**

```text
`POST /auth/login` に多層クレデンシャルスタッフィング対策を実装してください。永久ロックアウトを避けて `(ip, subnet, normalized_email)` 単位のスライディングウィンドウ制限と指数バックオフを適用し、異常なASN・端末指紋ではMFA/WebAuthnを要求し、k-匿名性漏洩パスワード拒否と構造化メトリクスを追加してください。
```

**タグ:** `security` `authentication` `anti-abuse`

**関連用語:** [アカウント列挙対策](./web-and-api-defense.md#アカウント列挙対策-account-enumeration-defense) · [k-匿名性による漏洩パスワード検査](./cryptography-and-secrets.md#k-匿名性による漏洩パスワード検査-k-anonymity-breached-password-screening) · [WebAuthnとパスキー（Passkeys）](./authentication-and-access-control.md#webauthnとパスキーpasskeys-webauthn-passkeys) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [Kubernetes Ingress・Gateway APIルーティング](../devops/containers-and-orchestration.md#kubernetes-ingressgateway-apiルーティング-kubernetes-ingress-gateway-api-routing)

---

## 仮想パッチとエッジ補償統制 (Virtual Patching & Compensating Edge Controls)

新規公表された脆弱性（CVE）の根本修正を開発・検証・展開する間、WAF・APIゲートウェイ・リバースプロキシへ限定的な一時検査ルールを即時適用して悪用を遮断し、必ず失効チケットを紐付けて技術的負債化を防ぐ運用手法。

**プロンプト例:**

```text
`/api/v1/export` のCVE-YYYY-NNNN悪用を遮断するCloudflare WAF／Envoy向け仮想パッチルールを作成してください。攻撃シグネチャに合致する不正 `template` パラメータをまず `log` モードと擬似攻撃テストで検証してから `block` へ切り替え、根本修正PRに紐づく削除期限を付与してください。
```

**タグ:** `security` `waf` `incident-response`

**関連用語:** [多層防御（Defense in Depth）](./hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [SAST・DASTセキュリティゲート](./hardening-and-supply-chain.md#sastdastセキュリティゲート-sast-dast-security-gates) · [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [ゲートキーパーパターン（Gatekeeper）](../backend/api-design.md#ゲートキーパーパターンgatekeeper-gatekeeper-pattern) · [Kubernetes Ingress・Gateway APIルーティング](../devops/containers-and-orchestration.md#kubernetes-ingressgateway-apiルーティング-kubernetes-ingress-gateway-api-routing) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment)
