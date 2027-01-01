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

- [OOMKill（終了コード137）とメモリ上限スラッシング (OOMKill (Exit Code 137) & Memory Limit Thrashing)](#oomkill終了コード137とメモリ上限スラッシング-oomkill-exit-code-137-memory-limit-thrashing)
- [PID 1シグナル処理とゾンビプロセス回収 (PID 1 Signal Handling & Zombie Process Reaping)](#pid-1シグナル処理とゾンビプロセス回収-pid-1-signal-handling-zombie-process-reaping)
- [アラート疲れとフラッピング（アンチパターン） (Alert Fatigue & Flapping Alerts (Anti-Pattern))](#アラート疲れとフラッピングアンチパターン-alert-fatigue-flapping-alerts-anti-pattern)
- [スノーフレークサーバーと設定ドリフト（アンチパターン） (Snowflake Server & Configuration Drift (Anti-Pattern))](#スノーフレークサーバーと設定ドリフトアンチパターン-snowflake-server-configuration-drift-anti-pattern)
- [フィーチャーフラグ負債と組み合わせ爆発（アンチパターン） (Feature Flag Debt & Combinatorial Explosion (Anti-Pattern))](#フィーチャーフラグ負債と組み合わせ爆発アンチパターン-feature-flag-debt-combinatorial-explosion-anti-pattern)
- [後方非互換ロールバック（スキーマ・バージョン不整合） (Non-Backward-Compatible Rollback (Schema & Version Skew))](#後方非互換ロールバックスキーマバージョン不整合-non-backward-compatible-rollback-schema-version-skew)
- [可変タグドリフト（`:latest` アンチパターン） (Mutable Tag Drift (`:latest` Anti-Pattern))](#可変タグドリフトlatest-アンチパターン-mutable-tag-drift-latest-anti-pattern)
- [CIビルドキャッシュ汚染とブランチ間混入 (CI Build Cache Poisoning & Cross-Branch Contamination)](#ciビルドキャッシュ汚染とブランチ間混入-ci-build-cache-poisoning-cross-branch-contamination)
- [クロックスキューと証明書サイレント失効クリフ (Clock Skew & Silent Certificate Expiry Cliff)](#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff)
- [スティッキーセッション・ローカルディスク状態結合（アンチパターン） (Sticky-Session & Local-Disk State Coupling (Anti-Pattern))](#スティッキーセッションローカルディスク状態結合アンチパターン-sticky-session-local-disk-state-coupling-anti-pattern)
- [低速起動・非使い捨てプロセスアンチパターン (Slow Startup & Non-Disposable Process Anti-Pattern)](#低速起動非使い捨てプロセスアンチパターン-slow-startup-non-disposable-process-anti-pattern)

---

## OOMKill（終了コード137）とメモリ上限スラッシング (OOMKill (Exit Code 137) & Memory Limit Thrashing)

コンテナのcgroupメモリ使用量（コンテナ上限を認識しないランタイムヒープを含む）が `limits.memory` を超えると、Linuxカーネルが `SIGKILL`（終了コード137）で即座に強制終了し、グレースフルシャットダウンをバイパスして処理中リクエストを切断する障害。

**プロンプト例:**

```text
GoとNode.jsのPodで発生するOOMKill（終了コード137）ループを解消してください。Kubernetes Downward API経由で `GOMEMLIMIT` を `limits.memory` の80%に設定し、Node.jsには `--max-old-space-size` を指定して `OOMKilled` 検知アラートを追加してください。
```

**タグ:** `devops` `kubernetes` `containers` `reliability` `failure-mode`

**関連用語:** [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [メモリ／リソースリークテスト](../testing/reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [無制限レスポンスとペイロード増幅](../backend/api-design.md#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification)

---

## PID 1シグナル処理とゾンビプロセス回収 (PID 1 Signal Handling & Zombie Process Reaping)

アプリやシェルラッパーをコンテナのPID 1として直接起動すると、`SIGTERM` が無視されて30秒後の `SIGKILL` まで待機する羽目になり、さらに孤児プロセスが回収されずホストのPIDテーブルが枯渇する問題。

**プロンプト例:**

```text
DockerfileのPID 1シグナル処理とゾンビプロセス回収（PID 1 Signal Handling & Zombie Process Reaping）を修正してください。シェル形式の `CMD npm start` をexec形式の `ENTRYPOINT ["/sbin/tini", "--", "node", "dist/server.js"]` に変更してください。
```

**タグ:** `devops` `containers` `docker` `linux` `failure-mode`

**関連用語:** [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [非Rootコンテナ実行ユーザー](./containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user)

---

## アラート疲れとフラッピング（アンチパターン） (Alert Fatigue & Flapping Alerts (Anti-Pattern))

一時的なCPUスパイクなどノイズの多い原因ベースの閾値で、`for` 継続時間やヒステリシスなしにオンコールを鳴らし続けることで、発報と復旧が頻発し担当者が麻痺して重大障害を見落とすアンチパターン。

**プロンプト例:**

```text
Prometheus Alertmanagerルールを監査し、アラート疲れとフラッピング（Alert Fatigue & Flapping Alerts）を解消してください。CPU/メモリ通知をSLOバーンレート基準へ移行し、`for: 5m` と `keep_firing_for: 10m`、および上流障害時の抑制ルールを設定してください。
```

**タグ:** `devops` `sre` `observability` `alerting` `anti-pattern`

**関連用語:** [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [通知・トースト疲れ](../ui-ux/failure-modes-and-anti-patterns.md#通知トースト疲れ-notification-toast-fatigue)

---

## スノーフレークサーバーと設定ドリフト（アンチパターン） (Snowflake Server & Configuration Drift (Anti-Pattern))

SSHログインやクラウドコンソールからの手動変更が積み重なった長期稼働サーバーが、誰も再現できない一点物（雪の結晶）となり、障害復旧やリージョン切り替え時に再構築できなくなるアンチパターン。

**プロンプト例:**

```text
本番・ステージング環境のスノーフレークサーバー（Snowflake Server）を撲滅してください。セキュリティグループでSSHを閉じ、手動のNGINX・sysctl設定をPacker AMIとTerraformモジュールへコード化し、日常のコンソール権限を閲覧専用にしてください。
```

**タグ:** `devops` `infrastructure` `iac` `anti-pattern`

**関連用語:** [イミュータブルインフラストラクチャ](./deployment-and-release.md#イミュータブルインフラストラクチャ-immutable-infrastructure) · [インフラドリフト検知](./deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [Infrastructure as Code（IaC）](./deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac)

---

## フィーチャーフラグ負債と組み合わせ爆発（アンチパターン） (Feature Flag Debt & Combinatorial Explosion (Anti-Pattern))

一時的なリリース用フラグを本番コードへ放置し続けることで、未テストのフラグ組み合わせが `2^N` 通りへ爆発し、評価ペイロード肥大化や古いフラグの誤操作による想定外障害を引き起こすアンチパターン。

**プロンプト例:**

```text
フィーチャーフラグ負債と組み合わせ爆発（Feature Flag Debt & Combinatorial Explosion）を防ぐガバナンスを導入してください。フラグ定義に `owner`・`type`・`expires_at` を必須化し、100%展開済みで期限切れの `release` フラグを検知してCIを落とすチェックを追加してください。
```

**タグ:** `devops` `release-engineering` `maintainability` `anti-pattern`

**関連用語:** [フィーチャーフラグ](./deployment-and-release.md#フィーチャーフラグ-feature-flags) · [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard)

---

## 後方非互換ロールバック（スキーマ・バージョン不整合） (Non-Backward-Compatible Rollback (Schema & Version Skew))

失敗した新バージョンが破壊的DBマイグレーションを実行済み、または旧バージョン（N-1）が解釈できない新形式のキャッシュ／キューデータを書き込んだために、ロールバック後に旧版がクラッシュする障害。

```mermaid
flowchart LR
  V2["Deploy v2 + Destructive Column Drop"] --> Bug["v2 Fails in Prod"]
  Bug --> Rollback["Rollback Code to v1"]
  Rollback --> Crash["v1 Crashes: Missing Column!"]
```

**プロンプト例:**

```text
スキーマ・バージョン不整合による後方非互換ロールバック（Non-Backward-Compatible Rollback）を防いでください。アプリ変更と同一PRでの `DROP COLUMN` やリネームを禁止するCIチェック、Redisキーのスキーマバージョン付与、およびマイグレーション後DBに対するN-1版互換テストを追加してください。
```

**タグ:** `devops` `deployment` `database` `release-engineering` `failure-mode`

**関連用語:** [自動ロールバック](./deployment-and-release.md#自動ロールバック-automated-rollback) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration) · [ゼロダウンタイムデプロイメント](./deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [カナリアリリース](./deployment-and-release.md#カナリアリリース-canary-release) · [意図しない破壊的スキーマ変更](../backend/api-design.md#意図しない破壊的スキーマ変更-accidental-breaking-schema-evolution)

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

**関連用語:** [パイプラインキャッシュ戦略](./ci-cd-pipelines.md#パイプラインキャッシュ戦略-pipeline-artifact-dependency-caching) · [エフェメラルCIランナー](./ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [依存関係混乱（Dependency Confusion）対策](../security/hardening-and-supply-chain.md#依存関係混乱dependency-confusion対策-dependency-confusion-defense) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

---

## クロックスキューと証明書サイレント失効クリフ (Clock Skew & Silent Certificate Expiry Cliff)

ノード間の時刻ずれや未監視のTLS/mTLS証明書期限切れにより、正常なJWT/OIDCトークン（`nbf`/`exp`）の拒否やTLSハンドシェイク失敗が全ノード同時に発生し、突発的な全面障害を引き起こす現象。

**プロンプト例:**

```text
クロックスキューと証明書サイレント失効クリフ（Clock Skew & Silent Certificate Expiry Cliff）を対策してください。`abs(node_timex_offset_seconds) > 0.1` のNTP監視アラート、cert-managerによる30日前自動更新、および残存14日未満でのオンコール発報を設定してください。
```

**タグ:** `devops` `sre` `security` `tls` `failure-mode`

**関連用語:** [デッドマンズスイッチ（ウォッチドッグアラート）](./observability-and-sre.md#デッドマンズスイッチウォッチドッグアラート-dead-mans-switch-watchdog-alert) · [ゼロダウンタイムシークレットローテーション](../security/cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [OIDCワークロードID連携](./ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [クロックスキューと非単調ウォールクロックのバグ](../backend/concurrency-resilience.md#クロックスキューと非単調ウォールクロックのバグ-clock-skew-non-monotonic-wall-clock-bugs) · [時刻・カレンダー境界フレーク](../testing/failure-modes-and-anti-patterns.md#時刻カレンダー境界フレーク-clock-calendar-boundary-flakiness)

---

## スティッキーセッション・ローカルディスク状態結合（アンチパターン） (Sticky-Session & Local-Disk State Coupling (Anti-Pattern))

ログインセッション・アップロード一時ファイル・プロセス内ロックをコンテナのメモリやローカルディスクに保存すると、ロードバランサーのスティッキー設定が必須になり、Podのスケールイン・再起動・退避のたびに強制ログアウトやデータ消失、負荷偏りが発生する。

**プロンプト例:**

```text
Webバックエンドのスティッキーセッション・ローカルディスク状態結合（Sticky-Session & Local-Disk State Coupling）を解消してください。IngressのCookieアフィニティ設定を削除し、`multer` のローカル保存とインメモリレート制限をS3とRedisへ移行して、ローリング再起動時にセッション断が起きないことを確認してください。
```

**タグ:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**関連用語:** [ステートレス・シェアナッシングプロセス設計](./containers-and-orchestration.md#ステートレスシェアナッシングプロセス設計-stateless-share-nothing-process-architecture) · [バッキングサービスのアタッチドリソース化](./deployment-and-release.md#バッキングサービスのアタッチドリソース化-backing-services-as-attached-resources) · [ローリングアップデート](./deployment-and-release.md#ローリングアップデート-rolling-update) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)

---

## 低速起動・非使い捨てプロセスアンチパターン (Slow Startup & Non-Disposable Process Anti-Pattern)

起動時にDBマイグレーションや巨大キャッシュの同期ウォームアップを行って数分かかるプロセスや `SIGTERM` を無視するアプリは、オートスケーリング追従を阻害し、ローリングデプロイを遅延させ、ノードドレイン時に処理中リクエストを強制切断する。

**プロンプト例:**

```text
低速起動・非使い捨てプロセスアンチパターン（Slow Startup & Non-Disposable Process）を修正してください。DBマイグレーションをデプロイ前 `Job` へ分離し、巨大キャッシュを非同期ロード化し、`SIGTERM` 受信後15秒以内に新規受付停止と処理中リクエスト完了を行う終了処理を実装してください。
```

**タグ:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**関連用語:** [グレースフルシャットダウン](../backend/concurrency-resilience.md#グレースフルシャットダウン-graceful-shutdown) · [ワンオフ管理・マイグレーションプロセス](./deployment-and-release.md#ワンオフ管理マイグレーションプロセス-one-off-admin-migration-processes) · [正常性エンドポイント監視パターン（Health Endpoint Monitoring）](../backend/api-design.md#正常性エンドポイント監視パターンhealth-endpoint-monitoring-health-endpoint-monitoring-pattern)
