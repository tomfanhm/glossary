---
title: "DevOpsの障害モード・エッジケースとアンチパターン"
domain: devops
topic: failure-modes-and-anti-patterns
lang: ja
tags:
  - devops
  - failure-modes-and-anti-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/devops/failure-modes-and-anti-patterns.md) | [繁體中文](../../zh-Hant/devops/failure-modes-and-anti-patterns.md) | **日本語**

# DevOpsの障害モード・エッジケースとアンチパターン

> **DevOps** — 放置すると本番障害を引き起こす微妙な障害モード、Kubernetesランタイムの落とし穴、インフラのアンチパターン、CI/CDのエッジケース。

## このページの用語

- [CFS CPUスロットリング (CFS CPU Throttling)](#cfs-cpuスロットリング-cfs-cpu-throttling)
- [OOMKill（終了コード137）とメモリ上限スラッシング (OOMKill (Exit Code 137) & Memory Limit Thrashing)](#oomkill終了コード137とメモリ上限スラッシング-oomkill-exit-code-137-memory-limit-thrashing)
- [PID 1シグナル処理とゾンビプロセス回収 (PID 1 Signal Handling & Zombie Process Reaping)](#pid-1シグナル処理とゾンビプロセス回収-pid-1-signal-handling-zombie-process-reaping)
- [Pod終了とエンドポイント切り離しの競合状態 (Pod Termination & Endpoint Drain Race Condition)](#pod終了とエンドポイント切り離しの競合状態-pod-termination-endpoint-drain-race-condition)
- [Livenessプローブのデススパイラル（アンチパターン） (Liveness Probe Death Spiral (Anti-Pattern))](#livenessプローブのデススパイラルアンチパターン-liveness-probe-death-spiral-anti-pattern)
- [Conntrack枯渇と `ndots:5` DNS増幅 (Conntrack Exhaustion & `ndots:5` DNS Amplification)](#conntrack枯渇と-ndots5-dns増幅-conntrack-exhaustion-ndots5-dns-amplification)
- [準安定障害（メタステーブル障害）とリトライ増幅 (Metastable Failure & Retry Amplification)](#準安定障害メタステーブル障害とリトライ増幅-metastable-failure-retry-amplification)
- [グレー障害（部分的・非対称劣化） (Grey Failure (Partial / Asymmetric Degradation))](#グレー障害部分的非対称劣化-grey-failure-partial-asymmetric-degradation)
- [アラート疲れとフラッピング（アンチパターン） (Alert Fatigue & Flapping Alerts (Anti-Pattern))](#アラート疲れとフラッピングアンチパターン-alert-fatigue-flapping-alerts-anti-pattern)
- [オートスケーラーのサンダリングハードとコールドスタート振動 (Autoscaler Thundering Herd & Cold-Start Oscillation)](#オートスケーラーのサンダリングハードとコールドスタート振動-autoscaler-thundering-herd-cold-start-oscillation)
- [PodDisruptionBudget（PDB）ドレインデッドロック (PodDisruptionBudget (PDB) Drain Deadlock)](#poddisruptionbudgetpdbドレインデッドロック-poddisruptionbudget-pdb-drain-deadlock)
- [スノーフレークサーバーと設定ドリフト（アンチパターン） (Snowflake Server & Configuration Drift (Anti-Pattern))](#スノーフレークサーバーと設定ドリフトアンチパターン-snowflake-server-configuration-drift-anti-pattern)
- [モノリシックIaCステートの影響範囲肥大化（アンチパターン） (Monolithic IaC State Blast Radius (Anti-Pattern))](#モノリシックiacステートの影響範囲肥大化アンチパターン-monolithic-iac-state-blast-radius-anti-pattern)
- [フィーチャーフラグ負債と組み合わせ爆発（アンチパターン） (Feature Flag Debt & Combinatorial Explosion (Anti-Pattern))](#フィーチャーフラグ負債と組み合わせ爆発アンチパターン-feature-flag-debt-combinatorial-explosion-anti-pattern)
- [後方非互換ロールバック（スキーマ・バージョン不整合） (Non-Backward-Compatible Rollback (Schema & Version Skew))](#後方非互換ロールバックスキーマバージョン不整合-non-backward-compatible-rollback-schema-version-skew)
- [可変タグドリフト（`:latest` アンチパターン） (Mutable Tag Drift (`:latest` Anti-Pattern))](#可変タグドリフトlatest-アンチパターン-mutable-tag-drift-latest-anti-pattern)
- [CIビルドキャッシュ汚染とブランチ間混入 (CI Build Cache Poisoning & Cross-Branch Contamination)](#ciビルドキャッシュ汚染とブランチ間混入-ci-build-cache-poisoning-cross-branch-contamination)
- [クロックスキューと証明書サイレント失効クリフ (Clock Skew & Silent Certificate Expiry Cliff)](#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff)
- [カスケード過負荷障害（ドミノ崩壊） (Cascading Overload Failure (Domino Collapse))](#カスケード過負荷障害ドミノ崩壊-cascading-overload-failure-domino-collapse)
- [スティッキーセッション・ローカルディスク状態結合（アンチパターン） (Sticky-Session & Local-Disk State Coupling (Anti-Pattern))](#スティッキーセッションローカルディスク状態結合アンチパターン-sticky-session-local-disk-state-coupling-anti-pattern)
- [低速起動・非使い捨てプロセスアンチパターン (Slow Startup & Non-Disposable Process Anti-Pattern)](#低速起動非使い捨てプロセスアンチパターン-slow-startup-non-disposable-process-anti-pattern)
- [フルメッシュ接続爆発（`M × N` スケーリング障壁） (Full-Mesh Connection Explosion (`M × N` Scaling Wall))](#フルメッシュ接続爆発m-n-スケーリング障壁-full-mesh-connection-explosion-m-n-scaling-wall)

---

## CFS CPUスロットリング (CFS CPU Throttling)

Kubernetesの `limits.cpu` を厳しく設定しすぎると、ホストノードに空きCPUがあってもLinuxのCFSが100msのクォータ期間終了まで全スレッドを停止させ、深刻なp99テールレイテンシ悪化を引き起こす現象。

**プロンプト例:**

```text
Kubernetes DeploymentのCFS CPUスロットリング（CFS CPU Throttling）を監査し、レイテンシ重視のNode.js/Goサービスでは正確な `requests.cpu` を維持しつつ過度な `limits.cpu` を削除し、`container_cpu_cfs_throttled_periods_total` の割合が25%を超えたら発報するPrometheusアラートを追加してください。
```

**タグ:** `devops` `kubernetes` `containers` `performance` `failure-mode`

**関連用語:** [リソースリクエストとリミット](./containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits) · [レイテンシヒストグラム分位点（p50/p95/p99）](./observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99) · [Horizontal Pod Autoscaler（HPA）](./containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [USEメソッド（Utilization・Saturation・Errors）](./observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [イベントループ枯渇と非同期スレッドのブロッキング](../backend/concurrency-resilience.md#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads) · [ストレス／ブレークポイントテスト](../testing/reliability-and-test-quality.md#ストレスブレークポイントテスト-stress-breakpoint-testing)

---

## OOMKill（終了コード137）とメモリ上限スラッシング (OOMKill (Exit Code 137) & Memory Limit Thrashing)

コンテナのcgroupメモリ使用量（コンテナ上限を認識しないランタイムヒープを含む）が `limits.memory` を超えると、Linuxカーネルが `SIGKILL`（終了コード137）で即座に強制終了し、グレースフルシャットダウンをバイパスして処理中リクエストを切断する障害。

**プロンプト例:**

```text
GoとNode.jsのPodで発生するOOMKill（終了コード137）ループを解消してください。Kubernetes Downward API経由で `GOMEMLIMIT` を `limits.memory` の80%に設定し、Node.jsには `--max-old-space-size` を指定して `OOMKilled` 検知アラートを追加してください。
```

**タグ:** `devops` `kubernetes` `containers` `reliability` `failure-mode`

**関連用語:** [リソースリクエストとリミット](./containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [ライブネスプローブ](./containers-and-orchestration.md#ライブネスプローブ-liveness-probe) · [メモリ／リソースリークテスト](../testing/reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [無制限レスポンスとペイロード増幅](../backend/api-design.md#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification)

---

## PID 1シグナル処理とゾンビプロセス回収 (PID 1 Signal Handling & Zombie Process Reaping)

アプリやシェルラッパーをコンテナのPID 1として直接起動すると、`SIGTERM` が無視されて30秒後の `SIGKILL` まで待機する羽目になり、さらに孤児プロセスが回収されずホストのPIDテーブルが枯渇する問題。

**プロンプト例:**

```text
DockerfileのPID 1シグナル処理とゾンビプロセス回収（PID 1 Signal Handling & Zombie Process Reaping）を修正してください。シェル形式の `CMD npm start` をexec形式の `ENTRYPOINT ["/sbin/tini", "--", "node", "dist/server.js"]` に変更してください。
```

**タグ:** `devops` `containers` `docker` `linux` `failure-mode`

**関連用語:** [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [マルチステージDockerビルド](./containers-and-orchestration.md#マルチステージdockerビルド-multi-stage-docker-build) · [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user)

---

## Pod終了とエンドポイント切り離しの競合状態 (Pod Termination & Endpoint Drain Race Condition)

KubernetesのPod終了時、`SIGTERM` 送信と `EndpointSlice`・kube-proxy・Ingressの非同期更新が並行して走るため、`preStop` による待機バッファがないと進行中のリクエストが閉じたポートへ到達し502/503エラーが発生する問題。

**プロンプト例:**

```text
ローリングアップデート中の502エラーを解消するため、Pod終了とエンドポイント切り離しの競合状態（Pod Termination & Endpoint Drain Race Condition）を対策してください。10秒待機する `lifecycle.preStop` フックと `terminationGracePeriodSeconds: 45` を設定してください。
```

**タグ:** `devops` `kubernetes` `deployment` `zero-downtime` `failure-mode`

**関連用語:** [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [レディネスプローブ](./containers-and-orchestration.md#レディネスプローブ-readiness-probe) · [ローリングアップデート](./deployment-and-release.md#ローリングアップデート-rolling-update)

---

## Livenessプローブのデススパイラル（アンチパターン） (Liveness Probe Death Spiral (Anti-Pattern))

Kubernetesの `livenessProbe` にPostgreSQLやRedisなど外部依存の疎通確認を組み込むと、一時的な依存先の瞬断で正常な全Podが一斉再起動され、部分障害が全面障害へ連鎖拡大するアンチパターン。

**プロンプト例:**

```text
Livenessプローブのデススパイラル（Liveness Probe Death Spiral）を防ぐためヘルスチェックを分離してください。`/healthz`（liveness）は外部I/Oなしの軽量なプロセス内チェックのみとし、DBやRedisの疎通確認は短いタイムアウト付きで `/readyz`（readiness）へ移してください。
```

**タグ:** `devops` `kubernetes` `reliability` `anti-pattern`

**関連用語:** [ライブネスプローブ](./containers-and-orchestration.md#ライブネスプローブ-liveness-probe) · [レディネスプローブ](./containers-and-orchestration.md#レディネスプローブ-readiness-probe) · [スタートアッププローブ](./containers-and-orchestration.md#スタートアッププローブ-startup-probe) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback) · [コネクションプール枯渇とネスト取得デッドロック](../backend/database-modeling.md#コネクションプール枯渇とネスト取得デッドロック-connection-pool-exhaustion-nested-checkout-deadlock)

---

## Conntrack枯渇と `ndots:5` DNS増幅 (Conntrack Exhaustion & `ndots:5` DNS Amplification)

Kubernetesのデフォルト `/etc/resolv.conf` の `ndots:5` により外部ホスト名解決が4回以上のサーチドメインUDPクエリへ増幅され、CoreDNS過負荷とLinux `nf_conntrack` テーブル枯渇を引き起こし、断続的な5秒DNSタイムアウトを招く障害。

**プロンプト例:**

```text
高QPS APIのDeploymentでConntrack枯渇と `ndots:5` DNS増幅を対策してください。`dnsConfig.options` に `ndots:2` と `single-request-reopen` を設定し、外部FQDNの末尾ドット利用と `node_nf_conntrack_entries` 飽和アラートを追加してください。
```

**タグ:** `devops` `kubernetes` `networking` `performance` `failure-mode`

**関連用語:** [Kubernetes NetworkPolicy](./containers-and-orchestration.md#kubernetes-networkpolicy) · [レイテンシヒストグラム分位点（p50/p95/p99）](./observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99) · [USEメソッド（Utilization・Saturation・Errors）](./observability-and-sre.md#useメソッドutilizationsaturationerrors-use-method-utilization-saturation-errors) · [4つのゴールデンシグナル](./observability-and-sre.md#4つのゴールデンシグナル-four-golden-signals) · [ヘッドオブライン（HoL）ブロッキング](../backend/concurrency-resilience.md#ヘッドオブラインholブロッキング-head-of-line-hol-blocking)

---

## 準安定障害（メタステーブル障害）とリトライ増幅 (Metastable Failure & Retry Amplification)

キャッシュフラッシュや一時的な遅延スパイクなどの引き金が去った後も、リトライストームやキュー滞留・スレッドプール枯渇が過負荷を自己維持し、システムが自力回復できなくなる障害状態。

**プロンプト例:**

```text
決済ゲートウェイを準安定障害とリトライ増幅（Metastable Failure & Retry Amplification）から守る設計にしてください。10%のリトライバジェット上限、非冪等POSTの自動リトライ無効化、p99遅延500ms超での適応的ロードシェディングを実装してください。
```

**タグ:** `devops` `sre` `resilience` `distributed-systems` `failure-mode`

**関連用語:** [リトライバジェット（Retry Budget）](../backend/concurrency-resilience.md#リトライバジェットretry-budget-retry-budget) · [ジッター付き指数バックオフ](../backend/concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [カオスエンジニアリング](./observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [コネクションプール枯渇とネスト取得デッドロック](../backend/database-modeling.md#コネクションプール枯渇とネスト取得デッドロック-connection-pool-exhaustion-nested-checkout-deadlock) · [無制限エージェントファンアウト（コスト爆発）](../ai-engineering/failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion)

---

## グレー障害（部分的・非対称劣化） (Grey Failure (Partial / Asymmetric Degradation))

特定AZの不調・単一NICのパケットロス・低速ディスクなど、コントロールプレーンのヘルスチェックは正常（緑）のまま一部の実ユーザーだけがエラーやタイムアウトを経験する曖昧な部分障害。

**プロンプト例:**

```text
マルチAZサービスにグレー障害（Grey Failure）検知を追加してください。可用性とp99レイテンシのSLIを `availability_zone` と `node_name` 別に分割し、他AZ比でエラー率が3倍以上乖離したら発報するアラートと単一AZ退避ランブックを作成してください。
```

**タグ:** `devops` `sre` `observability` `resilience` `failure-mode`

**関連用語:** [外形監視（シンセティックモニタリング）](./observability-and-sre.md#外形監視シンセティックモニタリング-synthetic-monitoring) · [サービスレベル指標（SLI）](./observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [レディネスプローブ](./containers-and-orchestration.md#レディネスプローブ-readiness-probe) · [カオスエンジニアリング](./observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [スプリットブレインと古いリーダーの書き込み](../backend/concurrency-resilience.md#スプリットブレインと古いリーダーの書き込み-split-brain-stale-leader-writes)

---

## アラート疲れとフラッピング（アンチパターン） (Alert Fatigue & Flapping Alerts (Anti-Pattern))

一時的なCPUスパイクなどノイズの多い原因ベースの閾値で、`for` 継続時間やヒステリシスなしにオンコールを鳴らし続けることで、発報と復旧が頻発し担当者が麻痺して重大障害を見落とすアンチパターン。

**プロンプト例:**

```text
Prometheus Alertmanagerルールを監査し、アラート疲れとフラッピング（Alert Fatigue & Flapping Alerts）を解消してください。CPU/メモリ通知をSLOバーンレート基準へ移行し、`for: 5m` と `keep_firing_for: 10m`、および上流障害時の抑制ルールを設定してください。
```

**タグ:** `devops` `sre` `observability` `alerting` `anti-pattern`

**関連用語:** [マルチウィンドウ・バーンレートアラート](./observability-and-sre.md#マルチウィンドウバーンレートアラート-multi-window-burn-rate-alerting) · [サービスレベル目標（SLO）](./observability-and-sre.md#サービスレベル目標slo-service-level-objective-slo) · [ランブック自動化](./observability-and-sre.md#ランブック自動化-actionable-runbook-automation) · [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [通知・トースト疲れ](../ui-ux/failure-modes-and-anti-patterns.md#通知トースト疲れ-notification-toast-fatigue)

---

## オートスケーラーのサンダリングハードとコールドスタート振動 (Autoscaler Thundering Herd & Cold-Start Oscillation)

デプロイやトラフィック急増時に急激なスケールイン・アウトの振動や多数の新規Podの同時コールドスタートが発生し、共有DBやキャッシュへ一斉に負荷が集中して遅延悪化とさらなるスケールアウトを誘発する現象。

**プロンプト例:**

```text
HPAマニフェストでオートスケーラーのサンダリングハードとコールドスタート振動を防止してください。`behavior.scaleDown.stabilizationWindowSeconds: 300` と1分あたり25%の `scaleUp` 上限を設定し、30秒のスロースタート導入とキャッシュ予熱のジッターを追加してください。
```

**タグ:** `devops` `kubernetes` `scaling` `performance` `failure-mode`

**関連用語:** [Horizontal Pod Autoscaler（HPA）](./containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [スタートアッププローブ](./containers-and-orchestration.md#スタートアッププローブ-startup-probe) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [キャッシュスタンピード対策](../backend/system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention) · [キャッシュ貫通とキャッシュ雪崩](../backend/system-architecture.md#キャッシュ貫通とキャッシュ雪崩-cache-penetration-cache-avalanche) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing)

---

## PodDisruptionBudget（PDB）ドレインデッドロック (PodDisruptionBudget (PDB) Drain Deadlock)

Kubernetesで `maxUnavailable: 0` の `PodDisruptionBudget` や単一レプリカDeploymentへの `minAvailable: 1` を設定すると自発的退避が永久にブロックされ、`kubectl drain`・ノードOS更新・Cluster Autoscalerのスケールインが無期限に停止する障害。

**プロンプト例:**

```text
すべての `PodDisruptionBudget` マニフェストを監査してPDBドレインデッドロック（PodDisruptionBudget Drain Deadlock）を排除してください。`maxUnavailable: 0` や `minAvailable >= replicas` を禁止し、PDB対象は2レプリカ以上を必須化し、`kube_poddisruptionbudget_status_pod_disruptions_allowed == 0` が15分以上続いたら発報するアラートを追加してください。
```

**タグ:** `devops` `kubernetes` `reliability` `anti-pattern` `failure-mode`

**関連用語:** [Pod Disruption Budget（PDB）](./containers-and-orchestration.md#pod-disruption-budgetpdb-pod-disruption-budget-pdb) · [Podアンチアフィニティ](./containers-and-orchestration.md#podアンチアフィニティ-pod-anti-affinity) · [ローリングアップデート](./deployment-and-release.md#ローリングアップデート-rolling-update) · [Horizontal Pod Autoscaler（HPA）](./containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa)

---

## スノーフレークサーバーと設定ドリフト（アンチパターン） (Snowflake Server & Configuration Drift (Anti-Pattern))

SSHログインやクラウドコンソールからの手動変更が積み重なった長期稼働サーバーが、誰も再現できない一点物（雪の結晶）となり、障害復旧やリージョン切り替え時に再構築できなくなるアンチパターン。

**プロンプト例:**

```text
本番・ステージング環境のスノーフレークサーバー（Snowflake Server）を撲滅してください。セキュリティグループでSSHを閉じ、手動のNGINX・sysctl設定をPacker AMIとTerraformモジュールへコード化し、日常のコンソール権限を閲覧専用にしてください。
```

**タグ:** `devops` `infrastructure` `iac` `anti-pattern`

**関連用語:** [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [GitOps](./deployment-and-release.md#gitops) · [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac)

---

## モノリシックIaCステートの影響範囲肥大化（アンチパターン） (Monolithic IaC State Blast Radius (Anti-Pattern))

VPCネットワーク・DB・IAM・アプリ基盤を1つの巨大なTerraform/OpenTofuステートファイルに詰め込むことで、planの極端な遅延・ロック競合・1回の誤applyによる全インフラ破壊リスクを招くアンチパターン。

**プロンプト例:**

```text
IaCステートの影響範囲（Monolithic IaC State Blast Radius）を縮小するため、モノリシックなTerraformリポジトリをライフサイクルと環境別の独立ステート（`network`・`data-stores`・`compute-prod`・`compute-staging`）に分割し、ステートフル資源へ `prevent_destroy = true` を設定してください。
```

**タグ:** `devops` `iac` `terraform` `architecture` `anti-pattern`

**関連用語:** [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac) · [リモートステートロック](./deployment-and-release.md#リモートステートロック-remote-state-locking) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [GitOps](./deployment-and-release.md#gitops)

---

## フィーチャーフラグ負債と組み合わせ爆発（アンチパターン） (Feature Flag Debt & Combinatorial Explosion (Anti-Pattern))

一時的なリリース用フラグを本番コードへ放置し続けることで、未テストのフラグ組み合わせが `2^N` 通りへ爆発し、評価ペイロード肥大化や古いフラグの誤操作による想定外障害を引き起こすアンチパターン。

**プロンプト例:**

```text
フィーチャーフラグ負債と組み合わせ爆発（Feature Flag Debt & Combinatorial Explosion）を防ぐガバナンスを導入してください。フラグ定義に `owner`・`type`・`expires_at` を必須化し、100%展開済みで期限切れの `release` フラグを検知してCIを落とすチェックを追加してください。
```

**タグ:** `devops` `release-engineering` `maintainability` `anti-pattern`

**関連用語:** [フィーチャーフラグ](./deployment-and-release.md#フィーチャーフラグ-feature-flags) · [プログレッシブデリバリー](./deployment-and-release.md#プログレッシブデリバリー-progressive-delivery) · [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard)

---

## 後方非互換ロールバック（スキーマ・バージョン不整合） (Non-Backward-Compatible Rollback (Schema & Version Skew))

失敗した新バージョンが破壊的DBマイグレーションを実行済み、または旧バージョン（N-1）が解釈できない新形式のキャッシュ／キューデータを書き込んだために、ロールバック後に旧版がクラッシュする障害。

**プロンプト例:**

```text
スキーマ・バージョン不整合による後方非互換ロールバック（Non-Backward-Compatible Rollback）を防いでください。アプリ変更と同一PRでの `DROP COLUMN` やリネームを禁止するCIチェック、Redisキーのスキーマバージョン付与、およびマイグレーション後DBに対するN-1版互換テストを追加してください。
```

**タグ:** `devops` `deployment` `database` `release-engineering` `failure-mode`

**関連用語:** [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [意図しない破壊的スキーマ変更](../backend/api-design.md#意図しない破壊的スキーマ変更-accidental-breaking-schema-evolution) · [コンシューマー駆動契約テスト（CDCT）](../testing/boundary-and-contract-testing.md#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct)

---

## 可変タグドリフト（`:latest` アンチパターン） (Mutable Tag Drift (`:latest` Anti-Pattern))

コンテナの浮動タグ（`:latest` や `:22-alpine`）や未固定のCIアクションブランチ（`@main`）を参照することで、同一コミットでもビルドやPod再起動のたびに破壊的変更や改ざんバイナリを暗黙に引き込んでしまうアンチパターン。

**プロンプト例:**

```text
リポジトリ全体から可変タグドリフト（Mutable Tag Drift）を排除してください。すべてのDockerfile `FROM` とHelm値を不変な `@sha256:...` ダイジェストへ固定し、GitHub Actionsを40文字のコミットSHAで固定し、`:latest` を拒否するCIリンターを追加してください。
```

**タグ:** `devops` `containers` `ci-cd` `supply-chain` `anti-pattern`

**関連用語:** [イメージダイジェスト固定](./containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning) · [再現可能ビルド](./ci-cd-pipelines.md#再現可能ビルド-reproducible-build) · [CI/CDアクションのSHA固定とOIDCフェデレーション](../security/hardening-and-supply-chain.md#cicdアクションのsha固定とoidcフェデレーション-cicd-action-sha-pinning-oidc-federation) · [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [サイレントモデルドリフト（未固定スナップショット変動）](../ai-engineering/failure-modes-and-anti-patterns.md#サイレントモデルドリフト未固定スナップショット変動-silent-model-drift-unpinned-snapshot-mutation)

---

## CIビルドキャッシュ汚染とブランチ間混入 (CI Build Cache Poisoning & Cross-Branch Contamination)

信頼されていないPull Requestと保護されたリリースブランチで書き込み可能なビルド／依存キャッシュを共有すると、PR由来の破損アーティファクトや古いロック解決結果・悪意あるコードが本番ビルドへ暗黙に混入する障害・脆弱性。

**プロンプト例:**

```text
GitHub ActionsとTurborepoリモートキャッシュをCIビルドキャッシュ汚染（CI Build Cache Poisoning）から保護してください。PRワークフローには読み取り専用トークンを付与し、ブランチ信頼階層とlockfileハッシュでキーを分離し、書き込みは保護された `main` とリリースタグのみに制限してください。
```

**タグ:** `devops` `ci-cd` `security` `caching` `failure-mode`

**関連用語:** [パイプラインキャッシュ戦略](./ci-cd-pipelines.md#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching) · [リモートビルドキャッシュ](./ci-cd-pipelines.md#リモートビルドキャッシュ-remote-build-cache) · [ハーメティックビルド](./ci-cd-pipelines.md#ハーメティックビルド-hermetic-build) · [エフェメラルCIランナー](./ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [依存関係混乱（Dependency Confusion）対策](../security/hardening-and-supply-chain.md#依存関係混乱dependency-confusion対策-dependency-confusion-defense) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

---

## クロックスキューと証明書サイレント失効クリフ (Clock Skew & Silent Certificate Expiry Cliff)

ノード間の時刻ずれや未監視のTLS/mTLS証明書期限切れにより、正常なJWT/OIDCトークン（`nbf`/`exp`）の拒否やTLSハンドシェイク失敗が全ノード同時に発生し、突発的な全面障害を引き起こす現象。

**プロンプト例:**

```text
クロックスキューと証明書サイレント失効クリフ（Clock Skew & Silent Certificate Expiry Cliff）を対策してください。`abs(node_timex_offset_seconds) > 0.1` のNTP監視アラート、cert-managerによる30日前自動更新、および残存14日未満でのオンコール発報を設定してください。
```

**タグ:** `devops` `sre` `security` `tls` `failure-mode`

**関連用語:** [相互TLS（mTLS）](../security/authentication-and-access-control.md#相互tlsmtls-mutual-tls-mtls) · [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [OIDCワークロードID連携](./ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [クロックスキューと非単調ウォールクロックのバグ](../backend/concurrency-resilience.md#クロックスキューと非単調ウォールクロックのバグ-clock-skew-non-monotonic-wall-clock-bugs) · [時刻・カレンダー境界フレーク](../testing/failure-modes-and-anti-patterns.md#時刻カレンダー境界フレーク-clock-calendar-boundary-flakiness)

---

## カスケード過負荷障害（ドミノ崩壊） (Cascading Overload Failure (Domino Collapse))

1レプリカや1アベイラビリティゾーンの障害で残存ノードへトラフィックが集中し、飽和点を超えて無制限なキュー滞留・スレッド/GC枯渇を誘発してフリート全体が連鎖崩壊するSRE代表的障害パターン。

**プロンプト例:**

```text
注文処理層をカスケード過負荷障害（Cascading Overload Failure）から防御してください。メモリ内リクエストキューに上限を設けて超過時は即時HTTP 503を返し、厳格なRPCデッドライン伝播とクライアント側アダプティブスロットリング、N+2ゾーン冗長容量を実装してください。
```

**タグ:** `devops` `sre` `resilience` `overload-protection` `failure-mode`

**関連用語:** [準安定障害（メタステーブル障害）とリトライ増幅](./failure-modes-and-anti-patterns.md#準安定障害メタステーブル障害とリトライ増幅-metastable-failure-retry-amplification) · [ロードシェディング（負荷制限・間引き）](../backend/concurrency-resilience.md#ロードシェディング負荷制限間引き-load-shedding) · [クライアント側アダプティブスロットリング](./observability-and-sre.md#クライアント側アダプティブスロットリング-client-side-adaptive-throttling) · [リクエスト重要度ティアと優先度ベース負荷制限](./observability-and-sre.md#リクエスト重要度ティアと優先度ベース負荷制限-request-criticality-tiers-priority-shedding) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation) · [キューベース負荷平準化パターン（Queue-Based Load Leveling）](../backend/concurrency-resilience.md#キューベース負荷平準化パターンqueue-based-load-leveling-queue-based-load-leveling-pattern) · [バルクヘッド分離パターン（Bulkhead）](../backend/concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern) · [リトライバジェット（Retry Budget）](../backend/concurrency-resilience.md#リトライバジェットretry-budget-retry-budget)

---

## スティッキーセッション・ローカルディスク状態結合（アンチパターン） (Sticky-Session & Local-Disk State Coupling (Anti-Pattern))

ログインセッション・アップロード一時ファイル・プロセス内ロックをコンテナのメモリやローカルディスクに保存すると、ロードバランサーのスティッキー設定が必須になり、Podのスケールイン・再起動・退避のたびに強制ログアウトやデータ消失、負荷偏りが発生する。

**プロンプト例:**

```text
Webバックエンドのスティッキーセッション・ローカルディスク状態結合（Sticky-Session & Local-Disk State Coupling）を解消してください。IngressのCookieアフィニティ設定を削除し、`multer` のローカル保存とインメモリレート制限をS3とRedisへ移行して、ローリング再起動時にセッション断が起きないことを確認してください。
```

**タグ:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**関連用語:** [ステートレス・シェアナッシングプロセス設計](./containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [バッキングサービスのアタッチドリソース化](./deployment-and-release.md#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources) · [Horizontal Pod Autoscaler（HPA）](./containers-and-orchestration.md#horizontal-pod-autoscalerhpa-horizontal-pod-autoscaler-hpa) · [ローリングアップデート](./deployment-and-release.md#ローリングアップデート-rolling-update) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [分散ロックとフェンシングトークン](../backend/concurrency-resilience.md#分散ロックとフェンシングトークン-distributed-lock-fencing-tokens)

---

## 低速起動・非使い捨てプロセスアンチパターン (Slow Startup & Non-Disposable Process Anti-Pattern)

起動時にDBマイグレーションや巨大キャッシュの同期ウォームアップを行って数分かかるプロセスや `SIGTERM` を無視するアプリは、オートスケーリング追従を阻害し、ローリングデプロイを遅延させ、ノードドレイン時に処理中リクエストを強制切断する。

**プロンプト例:**

```text
低速起動・非使い捨てプロセスアンチパターン（Slow Startup & Non-Disposable Process）を修正してください。DBマイグレーションをデプロイ前 `Job` へ分離し、巨大キャッシュを非同期ロード化し、`SIGTERM` 受信後15秒以内に新規受付停止と処理中リクエスト完了を行う終了処理を実装してください。
```

**タグ:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**関連用語:** [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [スタートアッププローブ](./containers-and-orchestration.md#スタートアッププローブ-startup-probe) · [Pod終了とエンドポイント切り離しの競合状態](./failure-modes-and-anti-patterns.md#pod終了とエンドポイント切り離しの競合状態-pod-termination-endpoint-drain-race-condition) · [ワンオフ管理・マイグレーションプロセス](./deployment-and-release.md#ワンオフ管理マイグレーションプロセス-one-off-admin-migration-processes) · [オートスケーラーのサンダリングハードとコールドスタート振動](./failure-modes-and-anti-patterns.md#オートスケーラーのサンダリングハードとコールドスタート振動-autoscaler-thundering-herd-cold-start-oscillation) · [正常性エンドポイント監視パターン（Health Endpoint Monitoring）](../backend/api-design.md#正常性エンドポイント監視パターンhealth-endpoint-monitoring-health-endpoint-monitoring-pattern)

---

## フルメッシュ接続爆発（`M × N` スケーリング障壁） (Full-Mesh Connection Explosion (`M × N` Scaling Wall))

すべてのクライアントPodが全バックエンドレプリカへ永続的なHTTP/2・gRPC・DB接続を張る構成では、双方のスケールに伴いソケット数・TLSメモリ・ヘルスチェック負荷が二乗（`M × N`）で増大し、ファイルディスクリプタ枯渇とサービス障害を引き起こす。

**プロンプト例:**

```text
300台のAPI Podと250台のバックエンドPod間で起きているフルメッシュ接続爆発（Full-Mesh Connection Explosion）を解消してください。gRPC/Envoyクライアントに決定的バックエンドサブセッティング（`subsetSize = 25`）を導入し、PostgreSQL前段にトランザクションプールモードのPgBouncerを配置してください。
```

**タグ:** `devops` `sre` `networking` `scalability` `failure-mode`

**関連用語:** [決定的バックエンドサブセッティング](./containers-and-orchestration.md#決定的バックエンドサブセッティング-deterministic-backend-subsetting) · [動的サービスディスカバリとエンドポイント解決](./containers-and-orchestration.md#動的サービスディスカバリとエンドポイント解決-dynamic-service-discovery-endpoint-resolution) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [コネクションプール枯渇とネスト取得デッドロック](../backend/database-modeling.md#コネクションプール枯渇とネスト取得デッドロック-connection-pool-exhaustion-nested-checkout-deadlock)
