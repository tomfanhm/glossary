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

- [マルチステージDockerビルド (Multi-Stage Docker Build)](#マルチステージdockerビルド-multi-stage-docker-build)
- [ディストロレスイメージ (Distroless Image)](#ディストロレスイメージ-distroless-image)
- [Dockerレイヤーキャッシュ (Docker Layer Caching)](#dockerレイヤーキャッシュ-docker-layer-caching)
- [非Rootコンテナ実行ユーザー (Non-Root Container User)](#非rootコンテナ実行ユーザー-non-root-container-user)
- [エフェメラルデバッグコンテナ (Ephemeral Debug Container)](#エフェメラルデバッグコンテナ-ephemeral-debug-container)
- [ライブネスプローブ (Liveness Probe)](#ライブネスプローブ-liveness-probe)
- [レディネスプローブ (Readiness Probe)](#レディネスプローブ-readiness-probe)
- [スタートアッププローブ (Startup Probe)](#スタートアッププローブ-startup-probe)
- [Horizontal Pod Autoscaler（HPA） (Horizontal Pod Autoscaler (HPA))](#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa)
- [Pod Disruption Budget（PDB） (Pod Disruption Budget (PDB))](#pod-disruption-budgetpdb-pod-disruption-budget-pdb)
- [リソースリクエストとリミット (Resource Requests and Limits)](#リソースリクエストとリミット-resource-requests-and-limits)
- [サイドカーパターン (Sidecar Pattern)](#サイドカーパターン-sidecar-pattern)
- [Initコンテナ (Init Container)](#initコンテナ-init-container)
- [Podアンチアフィニティ (Pod Anti-Affinity)](#podアンチアフィニティ-pod-anti-affinity)
- [Kubernetes NetworkPolicy](#kubernetes-networkpolicy)
- [イメージダイジェスト固定 (Image Digest Pinning)](#イメージダイジェスト固定-image-digest-pinning)

---

## マルチステージDockerビルド (Multi-Stage Docker Build)

複数の `FROM` ステージを用いてビルド用コンパイラや開発依存関係を最終ランタイムイメージから分離し、本番コンテナを軽量化しつつ攻撃対象面を削減する手法。

**プロンプト例:**

```text
このDockerfileをマルチステージDockerビルド（Multi-Stage Docker Build）にリファクタリングしてください。`node:22-alpine` のビルダーでTypeScriptをコンパイルし、最終ステージには `dist/` と本番用 `node_modules` のみをコピーしてください。
```

**タグ:** `devops` `containers` `docker` `build-optimization`

**関連用語:** [ディストロレスイメージ](./containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [Dockerレイヤーキャッシュ](./containers-and-orchestration.md#dockerレイヤーキャッシュ-docker-layer-caching) · [一時テストコンテナ（Testcontainers）](../testing/test-doubles-and-isolation.md#一時テストコンテナtestcontainers-ephemeral-containers-testcontainers)

---

## ディストロレスイメージ (Distroless Image)

シェルやパッケージマネージャ、OSユーティリティを一切省き、アプリケーションと最小限のランタイム依存のみを含むベースイメージ。CVE削減と侵入後の攻撃手段の排除に有効。

**プロンプト例:**

```text
GoサービスのDockerfileの最終ステージをディストロレスイメージ（Distroless Image）`gcr.io/distroless/static-debian12:nonroot` に変更し、`CGO_ENABLED=0` で静的リンクバイナリをビルドしてください。
```

**タグ:** `devops` `containers` `security` `hardening`

**関連用語:** [マルチステージDockerビルド](./containers-and-orchestration.md#マルチステージdockerビルド-multi-stage-docker-build) · [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [エフェメラルデバッグコンテナ](./containers-and-orchestration.md#エフェメラルデバッグコンテナ-ephemeral-debug-container) · [SeccompとLinuxケーパビリティ削除](../security/hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege)

---

## Dockerレイヤーキャッシュ (Docker Layer Caching)

変更頻度の低い命令から順にDockerfileを記述し、BuildKitの `--mount=type=cache` を活用して未変更の依存関係レイヤーを再利用することでビルド時間を短縮する最適化手法。

**プロンプト例:**

```text
Dockerレイヤーキャッシュ（Docker Layer Caching）を最適化してください。ソースコードより先に `package.json` と `pnpm-lock.yaml` をコピーし、BuildKitの `--mount=type=cache` でpnpmストアをキャッシュして `COPY . .` を最後に配置してください。
```

**タグ:** `devops` `containers` `docker` `build-optimization`

**関連用語:** [マルチステージDockerビルド](./containers-and-orchestration.md#マルチステージdockerビルド-multi-stage-docker-build)

---

## 非Rootコンテナ実行ユーザー (Non-Root Container User)

特権のない数値UID/GIDでコンテナプロセスを実行し、`runAsNonRoot: true` や権限昇格禁止を設定することで、コンテナ脱出時の被害範囲を最小化するセキュリティ対策。

**プロンプト例:**

```text
DockerfileとKubernetes Deploymentを非Rootコンテナ実行ユーザー（UID 10001）で動作するように堅牢化し、`runAsNonRoot: true`、`allowPrivilegeEscalation: false`、および全Linux capabilitiesの削除（`drop: [ALL]`）を設定してください。
```

**タグ:** `devops` `containers` `security` `kubernetes`

**関連用語:** [ディストロレスイメージ](./containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [エフェメラルデバッグコンテナ](./containers-and-orchestration.md#エフェメラルデバッグコンテナ-ephemeral-debug-container) · [SeccompとLinuxケーパビリティ削除](../security/hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege)

---

## エフェメラルデバッグコンテナ (Ephemeral Debug Container)

`kubectl debug` で稼働中Podのプロセス名前空間へ一時的な調査用コンテナをアタッチし、本番イメージにシェルや診断ツールを含めずにディストロレスコンテナをトラブルシュートするKubernetes機能。

**プロンプト例:**

```text
ディストロレス本番Pod向けにエフェメラルデバッグコンテナ（`kubectl debug -it pod/api-1 --image=nicolaka/netshoot --target=api`）を使った障害調査手順と、オンコールSREに限定した `pods/ephemeralcontainers` のRBAC定義を作成してください。
```

**タグ:** `devops` `kubernetes` `containers` `debugging`

**関連用語:** [ディストロレスイメージ](./containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user)

---

## ライブネスプローブ (Liveness Probe)

コンテナプロセスがデッドロックや回復不能な状態に陥っていないかを定期監視し、異常時にKubernetesへ再起動を促すヘルスチェック。連鎖再起動を防ぐため外部DBへの疎通確認は含めないのが鉄則。

**プロンプト例:**

```text
`/healthz/live` に対してHTTPライブネスプローブ（Liveness Probe）を設定してください。PostgreSQLやRedisへの問い合わせは行わずプロセス応答のみを確認し、`periodSeconds: 10`、`failureThreshold: 3` としてください。
```

**タグ:** `devops` `kubernetes` `reliability` `health-checks`

**関連用語:** [レディネスプローブ](./containers-and-orchestration.md#レディネスプローブ-readiness-probe) · [スタートアッププローブ](./containers-and-orchestration.md#スタートアッププローブ-startup-probe)

---

## レディネスプローブ (Readiness Probe)

PodがServiceのエンドポイントに登録され実トラフィックを受信できる状態かを判定するプローブ。ウォームアップ中や過負荷時のPodを再起動せずトラフィックから切り離すために使う。

**プロンプト例:**

```text
DBコネクションプールとキャッシュの初期化完了を確認する `/healthz/ready` エンドポイントとKubernetes `readinessProbe` を実装し、起動直後やシャットダウンのドレイン中は503を返すようにしてください。
```

**タグ:** `devops` `kubernetes` `reliability` `health-checks`

**関連用語:** [ライブネスプローブ](./containers-and-orchestration.md#ライブネスプローブ-liveness-probe) · [スタートアッププローブ](./containers-and-orchestration.md#スタートアッププローブ-startup-probe) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown)

---

## スタートアッププローブ (Startup Probe)

起動に時間がかかるコンテナの初期化完了までライブネスおよびレディネスプローブを保留するプローブ。ライブネス閾値を緩めずに起動途中の強制再起動ループを防げる。

**プロンプト例:**

```text
JVMサービスの起動に最大150秒確保できるよう、`/healthz/live` に `failureThreshold: 30`・`periodSeconds: 5` のスタートアッププローブ（Startup Probe）を設定し、起動完了後に厳格な `livenessProbe` へ切り替わるようにしてください。
```

**タグ:** `devops` `kubernetes` `reliability` `health-checks`

**関連用語:** [ライブネスプローブ](./containers-and-orchestration.md#ライブネスプローブ-liveness-probe) · [レディネスプローブ](./containers-and-orchestration.md#レディネスプローブ-readiness-probe)

---

## Horizontal Pod Autoscaler（HPA） (Horizontal Pod Autoscaler (HPA))

CPU・メモリ使用率やキュー長・RPSなどのカスタムメトリクスに応じてKubernetesのレプリカ数を自動増減し、安定化ウィンドウでフラッピングを防ぐオートスケーラー。

**プロンプト例:**

```text
Worker Deploymentを3〜25レプリカの範囲で自動スケーリングする `autoscaling/v2` のHPAを作成してください。平均CPU使用率70%とカスタムのキュー長メトリクスを基準とし、`scaleDown.stabilizationWindowSeconds` を300秒に設定してください。
```

**タグ:** `devops` `kubernetes` `autoscaling` `capacity`

**関連用語:** [リソースリクエストとリミット](./containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits) · [Pod Disruption Budget（PDB）](./containers-and-orchestration.md#pod-disruption-budgetpdb-pod-disruption-budget-pdb) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure) · [競合コンシューマーパターン（Competing Consumers）](../backend/system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing)

---

## Pod Disruption Budget（PDB） (Pod Disruption Budget (PDB))

ノードのドレインやクラスタアップグレードなどの計画的な停止時に、同時に退避可能なPod数を制限してサービスの最低可用性を保証するKubernetesポリシー。

**プロンプト例:**

```text
最小3レプリカ構成の決済サービス向けに、`minAvailable: 2` を指定したPod Disruption Budget（PDB）を作成し、ノード更新時に全インスタンスが同時に停止しないようにしてください。
```

**タグ:** `devops` `kubernetes` `reliability` `availability`

**関連用語:** [Podアンチアフィニティ](./containers-and-orchestration.md#podアンチアフィニティ-pod-anti-affinity) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [Horizontal Pod Autoscaler（HPA）](./containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa)

---

## リソースリクエストとリミット (Resource Requests and Limits)

スケジューリング時の保証量（`requests`）とcgroupによる上限（`limits`）を宣言し、ノイジーネイバーによるリソース枯渇や予期せぬOOMKill、CPUスロットリングを防ぐ設定。

**プロンプト例:**

```text
Kubernetes Podに明示的なリソースリクエスト（`cpu: 250m`, `memory: 512Mi`）とメモリリミット（`memory: 512Mi`）を設定してください。CFSスロットリングを避けるためCPUリミットは省略し、HPAの基準値が正確に算出されるようにしてください。
```

**タグ:** `devops` `kubernetes` `scheduling` `performance`

**関連用語:** [Horizontal Pod Autoscaler（HPA）](./containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [ストレス／ブレークポイントテスト](../testing/reliability-and-test-quality.md#ストレスブレークポイントテスト-stress-breakpoint-testing)

---

## サイドカーパターン (Sidecar Pattern)

同一Kubernetes Pod内に補助コンテナを同居させ、mTLSプロキシ・ログ転送・シークレット同期などの横断的関心事をアプリコードから分離して担わせる設計パターン。

**プロンプト例:**

```text
Kubernetesネイティブのサイドカーパターン（`initContainers` に `restartPolicy: Always` を指定）を使ってCloud SQL Auth ProxyをAPIコンテナと同居させ、アプリより先に起動しアプリ終了後にクリーンに停止するようにしてください。
```

**タグ:** `devops` `kubernetes` `architecture` `containers`

**関連用語:** [Initコンテナ](./containers-and-orchestration.md#initコンテナ-init-container) · [相互TLS（mTLS）](../security/authentication-and-access-control.md#相互tlsmtls-mutual-tls-mtls) · [ゼロトラストサービス間ネットワーキング](../security/hardening-and-supply-chain.md#ゼロトラストサービス間ネットワーキング-zero-trust-service-to-service-networking)

---

## Initコンテナ (Init Container)

メインのアプリケーションコンテナが起動する前に順次実行され、完了することが保証される専用コンテナ。依存サービスの待機や設定ファイルの生成、シークレット取得などに利用する。

**プロンプト例:**

```text
DeploymentにInitコンテナ（Init Container）を追加し、PostgreSQLへの接続可能を確認したうえで共有 `emptyDir` ボリュームへ設定ファイルを配置してからメインコンテナが起動するようにしてください。
```

**タグ:** `devops` `kubernetes` `lifecycle` `containers`

**関連用語:** [サイドカーパターン](./containers-and-orchestration.md#サイドカーパターン-sidecar-pattern) · [スタートアッププローブ](./containers-and-orchestration.md#スタートアッププローブ-startup-probe) · [ランタイムシークレット注入](../security/cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection)

---

## Podアンチアフィニティ (Pod Anti-Affinity)

同一サービスのレプリカを異なるノードやアベイラビリティゾーンに分散配置するスケジューリング規則。単一ホストやゾーン障害による全停止を防ぐ。

**プロンプト例:**

```text
`topology.kubernetes.io/zone` と `kubernetes.io/hostname` をキーにした `topologySpreadConstraints` と推奨Podアンチアフィニティ（Pod Anti-Affinity）を設定し、APIレプリカが複数ゾーン・ノードに均等分散されるようにしてください。
```

**タグ:** `devops` `kubernetes` `scheduling` `availability`

**関連用語:** [Pod Disruption Budget（PDB）](./containers-and-orchestration.md#pod-disruption-budgetpdb-pod-disruption-budget-pdb) · [リーダー選出（Leader Election）](../backend/concurrency-resilience.md#リーダー選出leader-election-leader-election) · [スプリットブレインと古いリーダーの書き込み](../backend/concurrency-resilience.md#スプリットブレインと古いリーダーの書き込み-split-brain-stale-leader-writes)

---

## Kubernetes NetworkPolicy

Kubernetes上でL3/L4のファイアウォール規則を宣言的に定義し、デフォルト拒否を基本として必要なPod間・外部通信のみを明示的に許可するマイクロセグメンテーション機能。

**プロンプト例:**

```text
`payments` ネームスペース向けにデフォルト拒否のKubernetes NetworkPolicyを作成し、さらに `api-gateway` Podからのポート8080インバウンド通信とDNS・Postgres CIDRへのアウトバウンド通信のみを許可するポリシーを追加してください。
```

**タグ:** `devops` `kubernetes` `security` `networking`

**関連用語:** [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [サイドカーパターン](./containers-and-orchestration.md#サイドカーパターン-sidecar-pattern) · [ゼロトラストサービス間ネットワーキング](../security/hardening-and-supply-chain.md#ゼロトラストサービス間ネットワーキング-zero-trust-service-to-service-networking) · [ネットワークエグレスフィルタリング](../security/hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering)

---

## イメージダイジェスト固定 (Image Digest Pinning)

`:latest` などの可変タグではなく不変のSHA-256ダイジェスト（`image@sha256:...`）でコンテナイメージを参照し、ビルドの再現性確保とタグ差し替え攻撃を防止する手法。

**プロンプト例:**

```text
Dockerfileの全 `FROM` ベースイメージとHelmの `values.yaml` を可変タグから不変のSHA-256イメージダイジェスト固定（Image Digest Pinning、`node:22-alpine@sha256:...` 形式）に変更してください。
```

**タグ:** `devops` `containers` `supply-chain` `reproducibility`

**関連用語:** [ディストロレスイメージ](./containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [ソフトウェア部品表（SBOM）](../security/hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [サイレントモデルドリフト（未固定スナップショット変動）](../ai-engineering/failure-modes-and-anti-patterns.md#サイレントモデルドリフト未固定スナップショット変動-silent-model-drift-unpinned-snapshot-mutation)
