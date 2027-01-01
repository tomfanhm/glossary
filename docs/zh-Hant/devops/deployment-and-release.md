---
title: "部署策略與發佈工程"
domain: devops
topic: deployment-and-release
lang: zh-Hant
tags:
  - devops
  - deployment-and-release
---

[← 返回詞彙表索引](../README.md) · [English](../../en/devops/deployment-and-release.md) | **繁體中文** | [日本語](../../ja/devops/deployment-and-release.md)

# 部署策略與發佈工程

> **DevOps 與維運** — 實現零停機部署、漸進式發佈、GitOps 宣告式同步與基礎設施即程式碼（IaC）的安全上線模式。

## 本頁術語

- [藍綠部署 (Blue-Green Deployment)](#藍綠部署-blue-green-deployment)
- [金絲雀發佈 (Canary Release)](#金絲雀發佈-canary-release)
- [滾動更新 (Rolling Update)](#滾動更新-rolling-update)
- [功能開關 (Feature Flags)](#功能開關-feature-flags)
- [不可變基礎設施 (Immutable Infrastructure)](#不可變基礎設施-immutable-infrastructure)
- [基礎設施漂移偵測 (Infrastructure Drift Detection)](#基礎設施漂移偵測-infrastructure-drift-detection)
- [基礎設施即程式碼（IaC） (Infrastructure as Code (IaC))](#基礎設施即程式碼iac-infrastructure-as-code-iac)
- [臨時預覽環境 (Ephemeral Preview Environment)](#臨時預覽環境-ephemeral-preview-environment)
- [自動回滾 (Automated Rollback)](#自動回滾-automated-rollback)
- [零停機部署 (Zero-Downtime Deployment)](#零停機部署-zero-downtime-deployment)
- [環境變數注入設定（Twelve-Factor Config） (Environment-Injected Configuration (12-Factor Config))](#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config)
- [後端支援服務附掛資源化 (Backing Services as Attached Resources)](#後端支援服務附掛資源化-backing-services-as-attached-resources)
- [開發與正式環境一致性（Dev/Prod Parity） (Dev/Prod Environment Parity)](#開發與正式環境一致性devprod-parity-devprod-environment-parity)
- [一次性維運與遷移行程 (One-Off Admin & Migration Processes)](#一次性維運與遷移行程-one-off-admin-migration-processes)

---

## 藍綠部署 (Blue-Green Deployment)

同時維護兩套完全相同的正式環境（藍環境服務中、綠環境待命），在綠環境驗證新版本無誤後再將負載平衡流量一次性切換，發生問題時可瞬間切回。

```mermaid
flowchart LR
  Users["Live Traffic"] --> LB["Load Balancer / Router"]
  LB -->|"100% Current"| Blue["Blue (v1)"]
  LB -.->|"Instant Cutover"| Green["Green (v2 - Tested)"]
```

**Prompt 範例:**

```text
請用 Terraform 與 AWS ALB 設計藍綠部署（Blue-Green Deployment）：建立 `blue` 與 `green` 兩個 Target Group，先在 8443 埠對閒置環境跑冒煙測試，再透過單一變數原子切換正式流量。
```

**標籤:** `devops` `deployment` `zero-downtime` `release`

**相關術語:** [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [零停機部署](./deployment-and-release.md#零停機部署-zero-downtime-deployment) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite) · [嵌入向量漂移與重建索引](../ai-engineering/rag-and-retrieval.md#嵌入向量漂移與重建索引-embedding-drift-index-re-indexing) · [子網域接管（懸空 DNS 紀錄）](../security/failure-modes-and-anti-patterns.md#子網域接管懸空-dns-紀錄-subdomain-takeover-dangling-dns)

---

## 金絲雀發佈 (Canary Release)

先將極小比例的正式流量（如 5% → 25% → 100%）導入新版本並持續監控錯誤率與延遲，確認指標正常後再逐步放量，有效控制故障影響範圍。

```mermaid
flowchart LR
  Users["Live Traffic"] --> LB["Traffic Router"]
  LB -->|"95% Traffic"| Stable["Stable (v1)"]
  LB -->|"5% Traffic"| Canary["Canary (v2)"]
  Canary --> Metrics{"Metrics Healthy?"}
  Metrics -->|Yes| Ramp["Ramp to 100%"]
  Metrics -->|No| Rollback["Rollback to v1"]
```

**Prompt 範例:**

```text
請撰寫 Argo Rollouts 的 `Rollout` 清單實作金絲雀發佈（Canary Release）：透過 NGINX Ingress 依序切換 5% → 20% → 50% → 100% 流量，每階段暫停 5 分鐘並以 Prometheus 錯誤率 `AnalysisTemplate` 驗證。
```

**標籤:** `devops` `deployment` `progressive-delivery` `release`

**相關術語:** [藍綠部署](./deployment-and-release.md#藍綠部署-blue-green-deployment) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite)

---

## 滾動更新 (Rolling Update)

透過受控的 `maxSurge` 與 `maxUnavailable` 配額分批以新版本實例取代舊實例，在維持服務總容量的同時平滑完成全體節點升級。

```mermaid
flowchart LR
  S1["Batch 1: Replace Pod 1 -> v2"] --> S2["Health Check Pass"]
  S2 --> S3["Batch 2: Replace Pod 2 -> v2"]
  S3 --> S4["Batch 3: Replace Pod 3 -> v2"]
```

**Prompt 範例:**

```text
請設定 Kubernetes Deployment 的滾動更新（Rolling Update）策略：將 `maxSurge` 設為 `25%`、`maxUnavailable` 設為 `0`，並加上 `minReadySeconds: 15`，確保新 Pod 通過就緒探針後才終止舊 Pod。
```

**標籤:** `devops` `deployment` `kubernetes` `zero-downtime`

**相關術語:** [零停機部署](./deployment-and-release.md#零停機部署-zero-downtime-deployment) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration) · [舊版部署分塊載入錯誤（Chunk Load Error）](../frontend/failure-modes-and-anti-patterns.md#舊版部署分塊載入錯誤chunk-load-error-stale-deployment-chunk-load-error)

---

## 功能開關 (Feature Flags)

將「程式碼部署」與「功能上線」解耦的執行期動態開關機制，無需重新部署即可即時啟用緊急停用鍵、按比例放量或針對特定使用者群組灰度測試。

```mermaid
flowchart LR
  Deploy["Deploy Code to Prod"] --> Eval{"Flag Enabled for User?"}
  Eval -->|Yes| New["New Feature Path"]
  Eval -->|No| Old["Existing Path"]
```

**Prompt 範例:**

```text
請以 OpenFeature 功能開關（Feature Flags，`new-recommender-v2`）包覆新版推薦引擎，依據使用者 ID 進行確定性分桶，在旗標服務斷線時安全降級回 v1，並支援即時緊急關閉。
```

**標籤:** `devops` `release` `progressive-delivery` `decoupling`

**相關術語:** [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [優雅降級與回退策略](../backend/concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback)

---

## 不可變基礎設施 (Immutable Infrastructure)

禁止透過 SSH 登入或直接修補執行中的伺服器，而是將變更打包成帶版本號的新映像檔並整批替換執行個體，徹底杜絕環境設定漂移與雪花伺服器問題。

**Prompt 範例:**

```text
請將原本就地修補的 Ansible Playbook 改為不可變基礎設施（Immutable Infrastructure）：撰寫 Packer 範本在每次合併至 `main` 時烘焙安全強化後的 AWS AMI，並透過 Auto Scaling Group Instance Refresh 替換節點。
```

**標籤:** `devops` `infrastructure` `reliability` `reproducibility`

**相關術語:** [基礎設施即程式碼（IaC）](./deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac) · [藍綠部署](./deployment-and-release.md#藍綠部署-blue-green-deployment) · [基礎設施漂移偵測](./deployment-and-release.md#基礎設施漂移偵測-infrastructure-drift-detection)

---

## 基礎設施漂移偵測 (Infrastructure Drift Detection)

定期自動比對 IaC 宣告狀態與雲端實際資源的差異，及早揭露未經授權的手動主控台修改，避免隱性組態不一致導致部署失敗或事故。

```mermaid
flowchart LR
  Code["IaC Desired State (Git)"] --> Diff{"Compare State"}
  Live["Live Cloud Resources"] --> Diff
  Diff -->|Match| Ok["In Sync"]
  Diff -->|Mismatch| Alert["Flag Drift & Reconcile"]
```

**Prompt 範例:**

```text
請新增排程 GitHub Actions 工作流程實作基礎設施漂移偵測（Drift Detection）：每晚對正式環境執行 `terraform plan -detailed-exitcode`，若回傳碼為 2 表示偵測到漂移，則將差異摘要發送至 Slack 告警且不自動套用。
```

**標籤:** `devops` `iac` `reliability` `governance`

**相關術語:** [基礎設施即程式碼（IaC）](./deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac)

---

## 基礎設施即程式碼（IaC） (Infrastructure as Code (IaC))

透過受版本控制的宣告式模組來佈建與管理雲端網路、運算與 IAM 權限，使每個環境都能經過程式碼審查、精準重現並完整稽核。

**Prompt 範例:**

```text
請將這套 AWS VPC 與 RDS 架構重構為可重用的 Terraform 基礎設施即程式碼（IaC）模組，加入嚴格的變數驗證規則、明確鎖定 Provider 版本範圍，並移除所有硬編碼的環境 ID。
```

**標籤:** `devops` `iac` `automation` `reproducibility`

**相關術語:** [基礎設施漂移偵測](./deployment-and-release.md#基礎設施漂移偵測-infrastructure-drift-detection) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure)

---

## 臨時預覽環境 (Ephemeral Preview Environment)

針對每個 Pull Request 自動建立的隔離、短生命週期全端環境（含專屬網址與測試資料庫），並在 PR 合併或關閉時自動銷毀，徹底消除共用測試環境的排隊瓶頸。

**Prompt 範例:**

```text
請建立 GitHub Actions 工作流程，為每個 PR 自動佈建臨時預覽環境（Ephemeral Preview Environment）：在 `pr-<number>` 命名空間部署應用與隔離的 Postgres Schema、將預覽網址留言在 PR 上，並在 PR 關閉時自動刪除該命名空間。
```

**標籤:** `devops` `deployment` `preview` `automation`

**相關術語:** [基礎設施即程式碼（IaC）](./deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac) · [寬堆疊測試](../testing/test-architecture.md#寬堆疊測試-broad-stack-test) · [元件測試（服務層級）](../testing/test-architecture.md#元件測試服務層級-component-test) · [自動化資源拆卸](../testing/reliability-and-test-quality.md#自動化資源拆卸-automated-teardown)

---

## 自動回滾 (Automated Rollback)

當即時健康指標（如 5xx 錯誤率、p99 延遲或容器崩潰重啟）突破預設門檻時，系統無需人工介入即自動中止發佈並將流量切回上一個穩定版本。

```mermaid
flowchart LR
  Release["Deploy v2"] --> Monitor["Watch Error Rate & Latency"]
  Monitor --> Check{"SLO Breached?"}
  Check -->|No| Keep["Keep v2"]
  Check -->|Yes| Revert["Auto-Revert to v1"]
```

**Prompt 範例:**

```text
請在 Argo Rollouts 金絲雀流程加入自動回滾（Automated Rollback）：每 60 秒查詢 Prometheus，一旦 5xx 錯誤率超過 1% 或 p99 延遲超過 400ms，立即中止發佈並將流量切回穩定的 ReplicaSet。
```

**標籤:** `devops` `deployment` `reliability` `release`

**相關術語:** [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [藍綠部署](./deployment-and-release.md#藍綠部署-blue-green-deployment) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker)

---

## 零停機部署 (Zero-Downtime Deployment)

串聯就緒探針、連線優雅排空、向後相容資料庫遷移與滾動或藍綠切換的端到端發佈設計，確保系統升級全程不中斷且不丟失任何使用者請求。

```mermaid
flowchart LR
  Start["Start New Instance"] --> Ready["Readiness Probe Passes"]
  Ready --> Route["Shift Traffic to New"]
  Route --> Drain["Drain Old Connections"]
  Drain --> Stop["Terminate Old Instance"]
```

**Prompt 範例:**

```text
請稽核我們的部署流程以達到零停機部署（Zero-Downtime Deployment）：檢查 `readinessProbe`、`preStop` 排空、`maxUnavailable: 0`、HTTP keep-alive 逾時與 ALB 設定對齊，以及資料庫遷移的向後相容性。
```

**標籤:** `devops` `deployment` `availability` `zero-downtime`

**相關術語:** [滾動更新](./deployment-and-release.md#滾動更新-rolling-update) · [藍綠部署](./deployment-and-release.md#藍綠部署-blue-green-deployment) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [零停機機密輪換（Zero-Downtime Secret Rotation）](../security/cryptography-and-secrets.md#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation) · [DDL 鎖佇列放大效應](../backend/database-modeling.md#ddl-鎖佇列放大效應-ddl-lock-queue-amplification) · [Service Worker 快取策略](../frontend/rendering-and-architecture.md#service-worker-快取策略-service-worker-caching-strategies)

---

## 環境變數注入設定（Twelve-Factor Config） (Environment-Injected Configuration (12-Factor Config))

將隨部署環境變動的設定（如資料庫連線字串、外部 API 位址與憑證）與程式碼嚴格分離，於啟動時透過環境變數注入並進行快速失敗的結構驗證，確保同一建置產物無需重編即可跨環境晉升。

**Prompt 範例:**

```text
請將應用程式設定重構為 Twelve-Factor 環境變數注入設定（12-Factor Config）：移除 `config/prod.json` 與依 `NODE_ENV` 分支的常數，並新增啟動時執行的 Zod 結構驗證（`env.ts`），於必要環境變數缺失或格式錯誤時立即以非零狀態碼終止。
```

**標籤:** `devops` `twelve-factor` `configuration` `release-management`

**相關術語:** [單次建置、跨環境晉升](./ci-cd-pipelines.md#單次建置跨環境晉升-build-once-promote-everywhere) · [執行期機密注入（Runtime Secrets Injection）](../security/cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [零停機機密輪換（Zero-Downtime Secret Rotation）](../security/cryptography-and-secrets.md#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation)

---

## 後端支援服務附掛資源化 (Backing Services as Attached Resources)

將所有經網路存取的外部依賴（資料庫、快取、訊息佇列、SMTP、物件儲存）一律視為鬆耦合的附掛資源，僅透過設定中的連線 URL 與憑證掛載，使本機容器與雲端託管服務之間可零程式碼修改無縫切換。

**Prompt 範例:**

```text
請將儲存與佇列層重構為後端支援服務附掛資源化（Attached Backing Services）：移除寫死的 AWS 區域與儲存桶假設，改由標準相容端點（`OBJECT_STORE_URL`）與 `REDIS_URL` 設定注入，讓本機 MinIO/Redis 與雲端託管服務可零改碼互換。
```

**標籤:** `devops` `twelve-factor` `architecture` `cloud-native`

**相關術語:** [環境變數注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [無狀態無共享行程架構](./containers-and-orchestration.md#無狀態無共享行程架構-stateless-share-nothing-process-architecture) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling)

---

## 開發與正式環境一致性（Dev/Prod Parity） (Dev/Prod Environment Parity)

透過在本機執行與正式環境完全相同的資料庫引擎、快取版本與容器執行時期（而非以 SQLite 或記憶體模擬替代），消除開發與正式環境間的工具、時間與底層行為落差，杜絕「本機正常、上線爆雷」的環境專屬缺陷。

**Prompt 範例:**

```text
請在專案中落實開發與正式環境一致性（Dev/Prod Parity）：移除本機 SQLite 與記憶體 Redis 替代方案，改以 `compose.yaml` 釘選與正式環境一致的 PostgreSQL 16 與 Redis 7 映像檔摘要，並配置對應正式 Node.js 版本的 devcontainer。
```

**標籤:** `devops` `twelve-factor` `containers` `developer-experience`

**相關術語:** [後端支援服務附掛資源化](./deployment-and-release.md#後端支援服務附掛資源化-backing-services-as-attached-resources) · [測試資料庫方言落差](../testing/failure-modes-and-anti-patterns.md#測試資料庫方言落差-test-db-dialect-parity-gap) · [臨時預覽環境](./deployment-and-release.md#臨時預覽環境-ephemeral-preview-environment) · [資料庫沙盒隔離](../testing/test-doubles-and-isolation.md#資料庫沙盒隔離-database-sandbox) · [鏈式相依測試](../testing/failure-modes-and-anti-patterns.md#鏈式相依測試-chained-tests-interacting-tests)

---

## 一次性維運與遷移行程 (One-Off Admin & Migration Processes)

將資料庫結構遷移、資料回補與維護腳本以獨立的一次性行程（如 Kubernetes `Job` 或 Helm 升級前掛鉤）執行，使用與正式服務完全相同的發布映像檔與設定，而非 SSH 進入線上容器或在應用程式啟動時併發執行遷移。

**Prompt 範例:**

```text
請依一次性維運行程（One-Off Admin Processes）模式，將 Prisma/Flyway 資料庫遷移移出容器啟動腳本，改為獨立的 Kubernetes `Job`（Helm `pre-upgrade` hook），沿用相同發布映像檔摘要並設定 `backoffLimit: 1` 與 `activeDeadlineSeconds: 600`。
```

**標籤:** `devops` `twelve-factor` `kubernetes` `deployment`

**相關術語:** [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [環境變數注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [冪等背景任務與檢查點續跑](../backend/concurrency-resilience.md#冪等背景任務與檢查點續跑-idempotent-background-jobs-checkpointing)
