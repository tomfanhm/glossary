---
title: "CI/CD 管線與建置工程"
domain: devops
topic: ci-cd-pipelines
lang: zh-Hant
tags:
  - devops
  - ci-cd-pipelines
---

[← 返回詞彙表索引](../README.md) · [English](../../en/devops/ci-cd-pipelines.md) | **繁體中文** | [日本語](../../ja/devops/ci-cd-pipelines.md)

# CI/CD 管線與建置工程

> **DevOps 與維運** — 打造高速、可重現且具軟體供應鏈防護的現代化持續整合與持續交付管線模式。

## 本頁術語

- [建置矩陣 (Build Matrix)](#建置矩陣-build-matrix)
- [管線產物與相依快取 (Pipeline Artifact & Dependency Caching)](#管線產物與相依快取-pipeline-artifact-dependency-caching)
- [可重現建置 (Reproducible Build)](#可重現建置-reproducible-build)
- [主幹開發模式 (Trunk-Based Development)](#主幹開發模式-trunk-based-development)
- [路徑過濾觸發器 (Path-Filtered Triggers)](#路徑過濾觸發器-path-filtered-triggers)
- [OIDC 工作負載身分聯合 (OIDC Workload Identity Federation)](#oidc-工作負載身分聯合-oidc-workload-identity-federation)
- [單次建置、跨環境晉升 (Build-Once, Promote-Everywhere)](#單次建置跨環境晉升-build-once-promote-everywhere)
- [語意化自動發佈 (Semantic Release Automation)](#語意化自動發佈-semantic-release-automation)
- [一次性 CI 執行器 (Ephemeral CI Runner)](#一次性-ci-執行器-ephemeral-ci-runner)
- [管線併發控制 (Pipeline Concurrency Control)](#管線併發控制-pipeline-concurrency-control)
- [部署環境核准閘道 (Deployment Environment Approval Gate)](#部署環境核准閘道-deployment-environment-approval-gate)
- [Monorepo 受影響目標執行 (Monorepo Affected-Target Execution)](#monorepo-受影響目標執行-monorepo-affected-target-execution)
- [左移管線品質閘道 (Shift-Left Pipeline Quality Gates)](#左移管線品質閘道-shift-left-pipeline-quality-gates)
- [建置、發布、執行階段嚴格分離 (Strict Build, Release, Run Stage Separation)](#建置發布執行階段嚴格分離-strict-build-release-run-stage-separation)
- [綠燈自動發布（Push-on-Green） (Push-on-Green Continuous Release)](#綠燈自動發布push-on-green-push-on-green-continuous-release)

---

## 建置矩陣 (Build Matrix)

將單一 CI 工作定義自動展開為多組執行環境版本、作業系統或架構的平行組合，通常搭配 `fail-fast: false` 以一次收集完整的跨環境相容性報告。

**Prompt 範例:**

```text
請在 GitHub Actions 加入建置矩陣（Build Matrix），平行測試 Node 20 與 22 在 `ubuntu-latest` 和 `macos-latest` 上的表現，設定 `fail-fast: false` 並用 `exclude` 排除不支援的組合。
```

**標籤:** `devops` `ci-cd` `testing` `automation`

**相關術語:** [管線產物與相依快取](./ci-cd-pipelines.md#管線產物與相依快取-pipeline-artifact-dependency-caching) · [路徑過濾觸發器](./ci-cd-pipelines.md#路徑過濾觸發器-path-filtered-triggers)

---

## 管線產物與相依快取 (Pipeline Artifact & Dependency Caching)

以鎖定檔雜湊值（如 `hashFiles('**/pnpm-lock.yaml')`）作為快取鍵值並搭配 `restore-keys` 備援前綴，在避免快取污染的前提下大幅縮短 CI 相依安裝與編譯時間。

**Prompt 範例:**

```text
請在 GitHub Actions 設定管線產物與相依快取（Pipeline Artifact & Dependency Caching）：以 `${{ runner.os }}-pnpm-${{ hashFiles('**/pnpm-lock.yaml') }}` 作為 `actions/cache@v4` 鍵值，並同時快取 `.next/cache`。
```

**標籤:** `devops` `ci-cd` `performance` `caching`

**相關術語:** [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning)

---

## 可重現建置 (Reproducible Build)

透過固定時間戳（`SOURCE_DATE_EPOCH`）、排序檔案輸入與正規化建置路徑，確保相同原始碼提交無論何時何地建置都能產出位元層級完全一致的產物，強化供應鏈驗證能力。

**Prompt 範例:**

```text
請調整 Go 與 Docker 管線以達成可重現建置（Reproducible Build）：編譯時加上 `-trimpath` 與 `-buildvcs=false`，以 Git 提交時間設定 `SOURCE_DATE_EPOCH`，並在 BuildKit 啟用 `rewrite-timestamp=true`。
```

**標籤:** `devops` `ci-cd` `supply-chain` `reproducibility`

**相關術語:** [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [單次建置、跨環境晉升](./ci-cd-pipelines.md#單次建置跨環境晉升-build-once-promote-everywhere)

---

## 主幹開發模式 (Trunk-Based Development)

鼓勵每日將精簡、短生命週期的功能分支合併回 `main`，未完成功能以功能開關保護，大幅降低合併衝突並讓主幹隨時處於可發佈狀態。

```mermaid
flowchart LR
  M1["main (c1)"] --> M2["main (c2)"] --> M3["main (c3)"] --> M4["main (c4)"]
  M1 --> B1["short-lived branch"] --> M2
  M2 --> B2["short-lived branch"] --> M3
```

**Prompt 範例:**

```text
請為儲存庫設定符合主幹開發模式（Trunk-Based Development）的分支保護與 CI 規則：要求線性提交歷史、快速 PR 驗證檢查，並在每次合併至 `main` 後自動持續部署至 staging。
```

**標籤:** `devops` `ci-cd` `git-workflow` `release`

**相關術語:** [功能開關](./deployment-and-release.md#功能開關-feature-flags)

---

## 路徑過濾觸發器 (Path-Filtered Triggers)

依據異動的檔案路徑決定是否執行特定服務的 CI 工作（同時維持必要狀態檢查回報成功），避免修改文件或其他微服務時浪費大量建置資源與等待時間。

**Prompt 範例:**

```text
請在 Monorepo 工作流程加入路徑過濾觸發器（Path-Filtered Triggers），使用 `dorny/paths-filter` 僅在 `services/billing/**` 或 `packages/shared/**` 異動時執行帳務測試，且確保分支保護所需的狀態檢查仍會通過。
```

**標籤:** `devops` `ci-cd` `monorepo` `optimization`

**相關術語:** [Monorepo 受影響目標執行](./ci-cd-pipelines.md#monorepo-受影響目標執行-monorepo-affected-target-execution) · [建置矩陣](./ci-cd-pipelines.md#建置矩陣-build-matrix)

---

## OIDC 工作負載身分聯合 (OIDC Workload Identity Federation)

讓 CI/CD 管線透過限定特定儲存庫與分支/環境的短期 OIDC JWT 權杖向 AWS、GCP 或 Azure 驗證身分，徹底淘汰存放在 Secrets 中的靜態長期雲端金鑰。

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

**Prompt 範例:**

```text
請以 OIDC 工作負載身分聯合（OIDC Workload Identity Federation）取代靜態 `AWS_ACCESS_KEY_ID`：在工作流程宣告 `id-token: write`，透過 `aws-actions/configure-aws-credentials@v4` 扮演 IAM Role，並將信任原則限縮至 `repo:org/app:environment:production`。
```

**標籤:** `devops` `ci-cd` `security` `cloud`

**相關術語:** [一次性 CI 執行器](./ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [CI/CD Action SHA 釘選與 OIDC 聯邦驗證](../security/hardening-and-supply-chain.md#cicd-action-sha-釘選與-oidc-聯邦驗證-cicd-action-sha-pinning-oidc-federation) · [短效期臨時憑證](../security/authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials)

---

## 單次建置、跨環境晉升 (Build-Once, Promote-Everywhere)

在 CI 僅建置並打包一次不可變產物（映像檔摘要或執行檔），後續透過執行期注入環境設定，將位元完全一致的同一份產物依序晉升至 dev、staging 與 production，杜絕跨環境重新建置造成的差異。

```mermaid
flowchart LR
  Commit["Git Commit"] --> Build["Build Immutable Artifact (SHA)"]
  Build --> Dev["Deploy + Dev Config"]
  Dev --> Stage["Promote + Staging Config"]
  Stage --> Prod["Promote + Prod Config"]
```

**Prompt 範例:**

```text
請重構 CD 管線落實單次建置、跨環境晉升（Build-Once, Promote-Everywhere）：合併至 `main` 時僅建置並推送一次不可變映像檔摘要，後續以執行期環境變數將同一個 `@sha256` 摘要從 staging 晉升至 production，不再針對各環境重新編譯。
```

**標籤:** `devops` `ci-cd` `deployment` `reproducibility`

**相關術語:** [可重現建置](./ci-cd-pipelines.md#可重現建置-reproducible-build) · [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [部署環境核准閘道](./ci-cd-pipelines.md#部署環境核准閘道-deployment-environment-approval-gate) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers)

---

## 語意化自動發佈 (Semantic Release Automation)

依據約定式提交（Conventional Commits）訊息自動計算下一個 SemVer 版本號、產生變更日誌、建立 Git 標籤與發佈套件，完全消除人工改版號的失誤。

**Prompt 範例:**

```text
請在 GitHub Actions 設定語意化自動發佈（Semantic Release Automation，如 `release-please`）：解析 `main` 上的約定式提交訊息、自動維護含 `CHANGELOG.md` 的發佈 PR，並在合併時自動打標籤與發佈套件。
```

**標籤:** `devops` `ci-cd` `release` `versioning`

**相關術語:** [主幹開發模式](./ci-cd-pipelines.md#主幹開發模式-trunk-based-development) · [部署環境核准閘道](./ci-cd-pipelines.md#部署環境核准閘道-deployment-environment-approval-gate)

---

## 一次性 CI 執行器 (Ephemeral CI Runner)

為每個 CI 工作動態建立乾淨且僅使用一次的執行器（VM 或 Kubernetes Pod），任務結束後立即銷毀，徹底防範跨工作憑證殘留、磁碟空間污染與持久化惡意植入。

**Prompt 範例:**

```text
請在 Kubernetes 上以 `AutoscalingRunnerSet` 部署 GitHub Actions Runner Controller（ARC），讓每個 CI 任務都在隔離的一次性 CI 執行器（Ephemeral CI Runner）Pod 中執行，結束後立即銷毀。
```

**標籤:** `devops` `ci-cd` `security` `infrastructure`

**相關術語:** [OIDC 工作負載身分聯合](./ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [短效期臨時憑證](../security/authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [網路出站過濾（Network Egress Filtering）](../security/hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering) · [密封式測試](../testing/test-architecture.md#密封式測試-hermetic-test) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](../security/hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [測試執行資源爭奪戰](../testing/failure-modes-and-anti-patterns.md#測試執行資源爭奪戰-test-run-war)

---

## 管線併發控制 (Pipeline Concurrency Control)

透過併發群組精準管理管線執行：對同分支的 PR 測試啟用自動取消舊任務（`cancel-in-progress: true`）以節省算力，對正式環境部署則改為循序排隊（`cancel-in-progress: false`）避免競態條件。

**Prompt 範例:**

```text
請為 GitHub Actions 工作流程加上管線併發控制（Pipeline Concurrency Control）：PR 測試依分支自動取消過時執行（`cancel-in-progress: true`），但正式環境部署固定為 `group: deploy-prod` 且 `cancel-in-progress: false` 循序執行。
```

**標籤:** `devops` `ci-cd` `deployment` `reliability`

**相關術語:** [測試執行資源爭奪戰](../testing/failure-modes-and-anti-patterns.md#測試執行資源爭奪戰-test-run-war)

---

## 部署環境核准閘道 (Deployment Environment Approval Gate)

在 CD 管線將產物推進至正式環境等敏感目標前暫停流程，必須通過指定審查人員核准、冷卻等待計時或自動化合規檢查後方可放行，並同步綁定環境專屬密鑰。

```mermaid
flowchart LR
  CI["Tests Pass"] --> Stage["Deploy Staging"]
  Stage --> Gate{"Manual / Policy Approval"}
  Gate -->|Approved| Prod["Deploy Production"]
  Gate -->|Rejected| Halt["Stop Pipeline"]
```

**Prompt 範例:**

```text
請將 CD 工作流程拆分為 `deploy-staging` 與 `deploy-production`，為正式環境啟用部署環境核准閘道（Deployment Environment Approval Gate），強制人工審核、限縮正式環境密鑰並僅允許 `main` 分支觸發。
```

**標籤:** `devops` `ci-cd` `governance` `deployment`

**相關術語:** [OIDC 工作負載身分聯合](./ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [評估閘道式 CI/CD](../ai-engineering/evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd)

---

## Monorepo 受影響目標執行 (Monorepo Affected-Target Execution)

依據與 `origin/main` 的 Git 差異計算工作區相依圖，只對異動套件及其間接相依的受影響目標執行檢查、建置與測試，讓大型 Monorepo 維持分鐘級回饋速度。

```mermaid
flowchart LR
  Change["Modified: packages/ui"] --> Graph["Dependency Graph"]
  Graph --> Run1["Test: apps/web (Affected)"]
  Graph -.-> Skip["Skip: apps/api (Unaffected)"]
```

**Prompt 範例:**

```text
請在 CI 設定 Turborepo 的 Monorepo 受影響目標執行（Monorepo Affected-Target Execution）：搭配 `fetch-depth: 0` 並執行 `turbo run lint test build --filter=...[origin/main...HEAD]`，跳過未受影響的套件。
```

**標籤:** `devops` `ci-cd` `monorepo` `build-optimization`

**相關術語:** [路徑過濾觸發器](./ci-cd-pipelines.md#路徑過濾觸發器-path-filtered-triggers)

---

## 左移管線品質閘道 (Shift-Left Pipeline Quality Gates)

在耗時的整合測試與部署之前，先於每個 PR 快速執行靜態檢查、型別檢查、密鑰掃描、IaC 合規檢查（Conftest/Checkov）與 SAST，讓問題在最低修復成本階段即被攔截。

```mermaid
flowchart LR
  IDE["Local / Pre-Commit"] --> PR["PR Checks (Lint, Unit, SAST)"]
  PR --> Stage["Staging Integration"]
  Stage --> Prod["Production"]
```

**Prompt 範例:**

```text
請為 PR CI 管線設計左移管線品質閘道（Shift-Left Pipeline Quality Gates）：在 2 分鐘內平行執行 `gitleaks`、`tflint`、`checkov` 與 TypeScript 型別檢查作為前置關卡，任一失敗即阻擋後續 Docker 建置。
```

**標籤:** `devops` `ci-cd` `quality` `security`

**相關術語:** [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [SAST 與 DAST 安全品質關卡](../security/hardening-and-supply-chain.md#sast-與-dast-安全品質關卡-sast-dast-security-gates) · [提交前機密掃描與推送保護](../security/cryptography-and-secrets.md#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection) · [評估閘道式 CI/CD](../ai-engineering/evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation) · [評估驅動開發（Eval-Driven Development）](../ai-engineering/evaluation-and-guardrails.md#評估驅動開發eval-driven-development-eval-driven-development-edd) · [窄範圍整合測試](../testing/test-architecture.md#窄範圍整合測試-narrow-integration-test)

---

## 建置、發布、執行階段嚴格分離 (Strict Build, Release, Run Stage Separation)

在將原始碼編譯為建置產物（Build）、結合環境設定產生不可變版本編號的發布（Release）、以及啟動執行行程（Run）之間建立不可變邊界，嚴格禁止在執行階段修改程式碼或線上修補。

```mermaid
flowchart LR
  Code["Code + Deps"] --> Build["1. Build Stage (Immutable Bundle)"]
  Build --> Rel["2. Release Stage (Bundle + Env Config)"]
  Rel --> Run["3. Run Stage (Stateless Process)"]
```

**Prompt 範例:**

```text
請重構 CI/CD 流程以落實建置、發布、執行階段嚴格分離（Build, Release, Run Separation）：在 Build 階段編譯並推送不可變 OCI 映像檔、在 Release 階段綁定環境設定產生版本化發布清單，並禁止容器啟動腳本內執行 `npm install` 或編譯資產。
```

**標籤:** `devops` `ci-cd` `twelve-factor` `release-management`

**相關術語:** [單次建置、跨環境晉升](./ci-cd-pipelines.md#單次建置跨環境晉升-build-once-promote-everywhere) · [環境變數注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers)

---

## 綠燈自動發布（Push-on-Green） (Push-on-Green Continuous Release)

每當提交通過完整的自動化測試與政策閘道即自動觸發建置、驗證與漸進式上線，將每次發布的變更批量維持在最小尺度，大幅縮短缺陷定位與回滾時間。

**Prompt 範例:**

```text
請在 `main` 分支建置綠燈自動發布（Push-on-Green Release）管線：只要所有 PR 檢查、契約測試與錯誤預算閘道全數綠燈，即自動執行隔離建置並從 staging 漸進式發布至正式環境，移除人工發布列車簽核。
```

**標籤:** `devops` `ci-cd` `sre` `release-engineering`

**相關術語:** [主幹開發模式](./ci-cd-pipelines.md#主幹開發模式-trunk-based-development) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite)
