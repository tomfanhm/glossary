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
- [密封式建置 (Hermetic Build)](#密封式建置-hermetic-build)
- [可重現建置 (Reproducible Build)](#可重現建置-reproducible-build)
- [主幹開發模式 (Trunk-Based Development)](#主幹開發模式-trunk-based-development)
- [合併佇列 (Merge Queue)](#合併佇列-merge-queue)
- [路徑過濾觸發器 (Path-Filtered Triggers)](#路徑過濾觸發器-path-filtered-triggers)
- [OIDC 工作負載身分聯合 (OIDC Workload Identity Federation)](#oidc-工作負載身分聯合-oidc-workload-identity-federation)
- [產物數位簽章 (Artifact Signing)](#產物數位簽章-artifact-signing)
- [單次建置、跨環境晉升 (Build-Once, Promote-Everywhere)](#單次建置跨環境晉升-build-once-promote-everywhere)
- [語意化自動發佈 (Semantic Release Automation)](#語意化自動發佈-semantic-release-automation)
- [一次性 CI 執行器 (Ephemeral CI Runner)](#一次性-ci-執行器-ephemeral-ci-runner)
- [管線併發控制 (Pipeline Concurrency Control)](#管線併發控制-pipeline-concurrency-control)
- [部署環境核准閘道 (Deployment Environment Approval Gate)](#部署環境核准閘道-deployment-environment-approval-gate)
- [Monorepo 受影響目標執行 (Monorepo Affected-Target Execution)](#monorepo-受影響目標執行-monorepo-affected-target-execution)
- [遠端建置快取 (Remote Build Cache)](#遠端建置快取-remote-build-cache)
- [左移管線品質閘道 (Shift-Left Pipeline Quality Gates)](#左移管線品質閘道-shift-left-pipeline-quality-gates)
- [政策即程式碼（OPA / Kyverno 閘道） (Policy as Code (OPA / Kyverno Gates))](#政策即程式碼opa-kyverno-閘道-policy-as-code-opa-kyverno-gates)
- [建置、發布、執行階段嚴格分離 (Strict Build, Release, Run Stage Separation)](#建置發布執行階段嚴格分離-strict-build-release-run-stage-separation)
- [自動化金絲雀分析（ACA） (Automated Canary Analysis (ACA))](#自動化金絲雀分析aca-automated-canary-analysis-aca)
- [綠燈自動發布（Push-on-Green） (Push-on-Green Continuous Release)](#綠燈自動發布push-on-green-push-on-green-continuous-release)

---

## 建置矩陣 (Build Matrix)

將單一 CI 工作定義自動展開為多組執行環境版本、作業系統或架構的平行組合，通常搭配 `fail-fast: false` 以一次收集完整的跨環境相容性報告。

**Prompt 範例:**

```text
請在 GitHub Actions 加入建置矩陣（Build Matrix），平行測試 Node 20 與 22 在 `ubuntu-latest` 和 `macos-latest` 上的表現，設定 `fail-fast: false` 並用 `exclude` 排除不支援的組合。
```

**標籤:** `devops` `ci-cd` `testing` `automation`

**相關術語:** [管線產物與相依快取](./ci-cd-pipelines.md#管線產物與相依快取-pipeline-artifact-dependency-caching) · [路徑過濾觸發器](./ci-cd-pipelines.md#路徑過濾觸發器-path-filtered-triggers) · [平行測試分片](../testing/reliability-and-test-quality.md#平行測試分片-parallel-test-sharding)

---

## 管線產物與相依快取 (Pipeline Artifact & Dependency Caching)

以鎖定檔雜湊值（如 `hashFiles('**/pnpm-lock.yaml')`）作為快取鍵值並搭配 `restore-keys` 備援前綴，在避免快取污染的前提下大幅縮短 CI 相依安裝與編譯時間。

**Prompt 範例:**

```text
請在 GitHub Actions 設定管線產物與相依快取（Pipeline Artifact & Dependency Caching）：以 `${{ runner.os }}-pnpm-${{ hashFiles('**/pnpm-lock.yaml') }}` 作為 `actions/cache@v4` 鍵值，並同時快取 `.next/cache`。
```

**標籤:** `devops` `ci-cd` `performance` `caching`

**相關術語:** [Docker 映像層快取](./containers-and-orchestration.md#docker-映像層快取-docker-layer-caching) · [遠端建置快取](./ci-cd-pipelines.md#遠端建置快取-remote-build-cache) · [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [PRPL 效能架構模式](../frontend/performance.md#prpl-效能架構模式-prpl-pattern)

---

## 密封式建置 (Hermetic Build)

在沙盒環境中明確宣告所有編譯器、工具鏈與相依套件，完全阻斷未宣告的主機檔案與外部網路存取，徹底根除「在我電腦上可以跑」的建置差異。

**Prompt 範例:**

```text
請將專案改為密封式建置（Hermetic Build）：在 `MODULE.bazel` 鎖定 C++ 工具鏈與 Go SDK 版本、在建置動作中停用網路存取，並移除所有對主機 `$PATH` 的隱性依賴。
```

**標籤:** `devops` `ci-cd` `build-engineering` `reproducibility`

**相關術語:** [可重現建置](./ci-cd-pipelines.md#可重現建置-reproducible-build) · [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [遠端建置快取](./ci-cd-pipelines.md#遠端建置快取-remote-build-cache) · [密封式測試](../testing/test-architecture.md#密封式測試-hermetic-test)

---

## 可重現建置 (Reproducible Build)

透過固定時間戳（`SOURCE_DATE_EPOCH`）、排序檔案輸入與正規化建置路徑，確保相同原始碼提交無論何時何地建置都能產出位元層級完全一致的產物，強化供應鏈驗證能力。

**Prompt 範例:**

```text
請調整 Go 與 Docker 管線以達成可重現建置（Reproducible Build）：編譯時加上 `-trimpath` 與 `-buildvcs=false`，以 Git 提交時間設定 `SOURCE_DATE_EPOCH`，並在 BuildKit 啟用 `rewrite-timestamp=true`。
```

**標籤:** `devops` `ci-cd` `supply-chain` `reproducibility`

**相關術語:** [密封式建置](./ci-cd-pipelines.md#密封式建置-hermetic-build) · [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [單次建置、跨環境晉升](./ci-cd-pipelines.md#單次建置跨環境晉升-build-once-promote-everywhere)

---

## 主幹開發模式 (Trunk-Based Development)

鼓勵每日將精簡、短生命週期的功能分支合併回 `main`，未完成功能以功能開關保護，大幅降低合併衝突並讓主幹隨時處於可發佈狀態。

**Prompt 範例:**

```text
請為儲存庫設定符合主幹開發模式（Trunk-Based Development）的分支保護與 CI 規則：要求線性提交歷史、快速 PR 驗證檢查，並在每次合併至 `main` 後自動持續部署至 staging。
```

**標籤:** `devops` `ci-cd` `git-workflow` `release`

**相關術語:** [合併佇列](./ci-cd-pipelines.md#合併佇列-merge-queue) · [功能開關](./deployment-and-release.md#功能開關-feature-flags) · [不穩定測試隔離區](../testing/reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine)

---

## 合併佇列 (Merge Queue)

在已核准的 PR 正式合入前，自動將其與最新 `main` 及前方排隊 PR 合併並執行完整 CI 測試的閘道機制，防止個別通過檢查但互相衝突的變更弄壞主幹分支。

**Prompt 範例:**

```text
請更新 GitHub Actions 工作流程，除了 `pull_request` 外也監聽 `merge_group` 事件，讓 GitHub 合併佇列（Merge Queue）在正式合入前批次驗證多個 PR 與最新 `main` 的整合結果。
```

**標籤:** `devops` `ci-cd` `git-workflow` `reliability`

**相關術語:** [主幹開發模式](./ci-cd-pipelines.md#主幹開發模式-trunk-based-development) · [管線併發控制](./ci-cd-pipelines.md#管線併發控制-pipeline-concurrency-control) · [不穩定測試隔離區](../testing/reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine) · [不穩定測試重試遮蔽](../testing/failure-modes-and-anti-patterns.md#不穩定測試重試遮蔽-flaky-retry-masking)

---

## 路徑過濾觸發器 (Path-Filtered Triggers)

依據異動的檔案路徑決定是否執行特定服務的 CI 工作（同時維持必要狀態檢查回報成功），避免修改文件或其他微服務時浪費大量建置資源與等待時間。

**Prompt 範例:**

```text
請在 Monorepo 工作流程加入路徑過濾觸發器（Path-Filtered Triggers），使用 `dorny/paths-filter` 僅在 `services/billing/**` 或 `packages/shared/**` 異動時執行帳務測試，且確保分支保護所需的狀態檢查仍會通過。
```

**標籤:** `devops` `ci-cd` `monorepo` `optimization`

**相關術語:** [Monorepo 受影響目標執行](./ci-cd-pipelines.md#monorepo-受影響目標執行-monorepo-affected-target-execution) · [建置矩陣](./ci-cd-pipelines.md#建置矩陣-build-matrix) · [測試影響分析（TIA）](../testing/reliability-and-test-quality.md#測試影響分析tia-test-impact-analysis-tia)

---

## OIDC 工作負載身分聯合 (OIDC Workload Identity Federation)

讓 CI/CD 管線透過限定特定儲存庫與分支/環境的短期 OIDC JWT 權杖向 AWS、GCP 或 Azure 驗證身分，徹底淘汰存放在 Secrets 中的靜態長期雲端金鑰。

**Prompt 範例:**

```text
請以 OIDC 工作負載身分聯合（OIDC Workload Identity Federation）取代靜態 `AWS_ACCESS_KEY_ID`：在工作流程宣告 `id-token: write`，透過 `aws-actions/configure-aws-credentials@v4` 扮演 IAM Role，並將信任原則限縮至 `repo:org/app:environment:production`。
```

**標籤:** `devops` `ci-cd` `security` `cloud`

**相關術語:** [一次性 CI 執行器](./ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [產物數位簽章](./ci-cd-pipelines.md#產物數位簽章-artifact-signing) · [CI/CD Action SHA 釘選與 OIDC 聯邦驗證](../security/hardening-and-supply-chain.md#cicd-action-sha-釘選與-oidc-聯邦驗證-cicd-action-sha-pinning-oidc-federation) · [短效期臨時憑證](../security/authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials)

---

## 產物數位簽章 (Artifact Signing)

在 CI 建置階段以加密方式簽署容器映像檔與發佈執行檔（如透過 OIDC 進行無金鑰 Sigstore Cosign 簽署），並在 Kubernetes 准入控制時驗證簽章，阻擋遭竄改或未經授權的產物上線。

**Prompt 範例:**

```text
請在發佈流程加入無金鑰產物數位簽章（Artifact Signing）：使用 `sigstore/cosign-installer` 對推送的映像檔摘要執行 `cosign sign --yes`，並撰寫 Kyverno `ClusterPolicy` 在 Pod 啟動前驗證簽章。
```

**標籤:** `devops` `ci-cd` `supply-chain` `security`

**相關術語:** [OIDC 工作負載身分聯合](./ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [單次建置、跨環境晉升](./ci-cd-pipelines.md#單次建置跨環境晉升-build-once-promote-everywhere) · [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [二進位授權與准入控制（Binary Authorization）](../security/hardening-and-supply-chain.md#二進位授權與准入控制binary-authorization-binary-authorization-admission-control) · [Ed25519 數位簽章](../security/cryptography-and-secrets.md#ed25519-數位簽章-ed25519-digital-signatures) · [LLM 供應鏈漏洞（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llm-供應鏈漏洞owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## 單次建置、跨環境晉升 (Build-Once, Promote-Everywhere)

在 CI 僅建置並打包一次不可變產物（映像檔摘要或執行檔），後續透過執行期注入環境設定，將位元完全一致的同一份產物依序晉升至 dev、staging 與 production，杜絕跨環境重新建置造成的差異。

**Prompt 範例:**

```text
請重構 CD 管線落實單次建置、跨環境晉升（Build-Once, Promote-Everywhere）：合併至 `main` 時僅建置並推送一次不可變映像檔摘要，後續以執行期環境變數將同一個 `@sha256` 摘要從 staging 晉升至 production，不再針對各環境重新編譯。
```

**標籤:** `devops` `ci-cd` `deployment` `reproducibility`

**相關術語:** [產物數位簽章](./ci-cd-pipelines.md#產物數位簽章-artifact-signing) · [可重現建置](./ci-cd-pipelines.md#可重現建置-reproducible-build) · [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [部署環境核准閘道](./ci-cd-pipelines.md#部署環境核准閘道-deployment-environment-approval-gate) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers)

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

**相關術語:** [合併佇列](./ci-cd-pipelines.md#合併佇列-merge-queue) · [遠端狀態鎖定](./deployment-and-release.md#遠端狀態鎖定-remote-state-locking) · [測試執行資源爭奪戰](../testing/failure-modes-and-anti-patterns.md#測試執行資源爭奪戰-test-run-war)

---

## 部署環境核准閘道 (Deployment Environment Approval Gate)

在 CD 管線將產物推進至正式環境等敏感目標前暫停流程，必須通過指定審查人員核准、冷卻等待計時或自動化合規檢查後方可放行，並同步綁定環境專屬密鑰。

**Prompt 範例:**

```text
請將 CD 工作流程拆分為 `deploy-staging` 與 `deploy-production`，為正式環境啟用部署環境核准閘道（Deployment Environment Approval Gate），強制人工審核、限縮正式環境密鑰並僅允許 `main` 分支觸發。
```

**標籤:** `devops` `ci-cd` `governance` `deployment`

**相關術語:** [OIDC 工作負載身分聯合](./ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [評估閘道式 CI/CD](../ai-engineering/evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd)

---

## Monorepo 受影響目標執行 (Monorepo Affected-Target Execution)

依據與 `origin/main` 的 Git 差異計算工作區相依圖，只對異動套件及其間接相依的受影響目標執行檢查、建置與測試，讓大型 Monorepo 維持分鐘級回饋速度。

**Prompt 範例:**

```text
請在 CI 設定 Turborepo 的 Monorepo 受影響目標執行（Monorepo Affected-Target Execution）：搭配 `fetch-depth: 0` 並執行 `turbo run lint test build --filter=...[origin/main...HEAD]`，跳過未受影響的套件。
```

**標籤:** `devops` `ci-cd` `monorepo` `build-optimization`

**相關術語:** [路徑過濾觸發器](./ci-cd-pipelines.md#路徑過濾觸發器-path-filtered-triggers) · [遠端建置快取](./ci-cd-pipelines.md#遠端建置快取-remote-build-cache) · [測試影響分析（TIA）](../testing/reliability-and-test-quality.md#測試影響分析tia-test-impact-analysis-tia)

---

## 遠端建置快取 (Remote Build Cache)

透過內容定址的遠端快取伺服器（如 Turborepo、Nx 或 Bazel Remote Cache）在所有 CI 執行器與開發者本機間共享編譯與測試產物，相同輸入絕不重複建置。

**Prompt 範例:**

```text
請為 CI 中的 Turborepo 啟用基於 S3 的遠端建置快取（Remote Build Cache）：`main` 分支使用可讀寫權杖，未受信任的外部 Fork PR 則僅限唯讀存取以防止快取投毒。
```

**標籤:** `devops` `ci-cd` `monorepo` `caching`

**相關術語:** [Monorepo 受影響目標執行](./ci-cd-pipelines.md#monorepo-受影響目標執行-monorepo-affected-target-execution) · [管線產物與相依快取](./ci-cd-pipelines.md#管線產物與相依快取-pipeline-artifact-dependency-caching) · [密封式建置](./ci-cd-pipelines.md#密封式建置-hermetic-build)

---

## 左移管線品質閘道 (Shift-Left Pipeline Quality Gates)

在耗時的整合測試與部署之前，先於每個 PR 快速執行靜態檢查、型別檢查、密鑰掃描、IaC 合規檢查（Conftest/Checkov）與 SAST，讓問題在最低修復成本階段即被攔截。

**Prompt 範例:**

```text
請為 PR CI 管線設計左移管線品質閘道（Shift-Left Pipeline Quality Gates）：在 2 分鐘內平行執行 `gitleaks`、`tflint`、`checkov` 與 TypeScript 型別檢查作為前置關卡，任一失敗即阻擋後續 Docker 建置。
```

**標籤:** `devops` `ci-cd` `quality` `security`

**相關術語:** [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [軟體物料清單（SBOM）](../security/hardening-and-supply-chain.md#軟體物料清單sbom-software-bill-of-materials-sbom) · [SAST 與 DAST 安全品質關卡](../security/hardening-and-supply-chain.md#sast-與-dast-安全品質關卡-sast-dast-security-gates) · [提交前機密掃描與推送保護](../security/cryptography-and-secrets.md#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection) · [評估閘道式 CI/CD](../ai-engineering/evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation) · [評估驅動開發（Eval-Driven Development）](../ai-engineering/evaluation-and-guardrails.md#評估驅動開發eval-driven-development-eval-driven-development-edd) · [窄範圍整合測試](../testing/test-architecture.md#窄範圍整合測試-narrow-integration-test)

---

## 政策即程式碼（OPA / Kyverno 閘道） (Policy as Code (OPA / Kyverno Gates))

將安全、合規與維運護欄撰寫為受版本控制、可由機器自動評估的政策檔案（如 OPA Rego、Conftest、Kyverno），同時在 CI 階段驗證 Terraform/Kubernetes 清單並於叢集准入階段強制攔截違規部署。

**Prompt 範例:**

```text
請撰寫 OPA Rego 規則以落實政策即程式碼（Policy as Code，於 CI 以 `conftest` 檢查並於叢集以 Gatekeeper/Kyverno 執行）：拒絕任何缺少 `runAsNonRoot: true`、`resources.limits` 或 `@sha256:` 摘要釘選的 Kubernetes Deployment。
```

**標籤:** `devops` `ci-cd` `security` `governance`

**相關術語:** [左移管線品質閘道](./ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates) · [二進位授權與准入控制（Binary Authorization）](../security/hardening-and-supply-chain.md#二進位授權與准入控制binary-authorization-binary-authorization-admission-control) · [基礎設施即程式碼（IaC）](./deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac) · [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege)

---

## 建置、發布、執行階段嚴格分離 (Strict Build, Release, Run Stage Separation)

在將原始碼編譯為建置產物（Build）、結合環境設定產生不可變版本編號的發布（Release）、以及啟動執行行程（Run）之間建立不可變邊界，嚴格禁止在執行階段修改程式碼或線上修補。

**Prompt 範例:**

```text
請重構 CI/CD 流程以落實建置、發布、執行階段嚴格分離（Build, Release, Run Separation）：在 Build 階段編譯並推送不可變 OCI 映像檔、在 Release 階段綁定環境設定產生版本化發布清單，並禁止容器啟動腳本內執行 `npm install` 或編譯資產。
```

**標籤:** `devops` `ci-cd` `twelve-factor` `release-management`

**相關術語:** [單次建置、跨環境晉升](./ci-cd-pipelines.md#單次建置跨環境晉升-build-once-promote-everywhere) · [環境變數注入設定（Twelve-Factor Config）](./deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [密封式建置](./ci-cd-pipelines.md#密封式建置-hermetic-build) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers) · [軟體物料清單（SBOM）](../security/hardening-and-supply-chain.md#軟體物料清單sbom-software-bill-of-materials-sbom)

---

## 自動化金絲雀分析（ACA） (Automated Canary Analysis (ACA))

以自動化統計檢定（如透過 Kayenta 或 Argo Rollouts `AnalysisTemplate` 執行 Mann-Whitney U 檢定）取代人工盯盤，自動比對金絲雀與基準組 Pod 的延遲、錯誤率與飽和度 SLI，客觀決定晉升或中止回滾。

**Prompt 範例:**

```text
請撰寫 Argo Rollouts `AnalysisTemplate` 實作自動化金絲雀分析（Automated Canary Analysis）：每隔 2 分鐘共 5 輪比對金絲雀與基準組的 Prometheus `http_request_duration_seconds` p99 與 5xx 錯誤率，偵測到統計顯著退化即自動中止並回滾。
```

**標籤:** `devops` `ci-cd` `sre` `progressive-delivery`

**相關術語:** [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [漸進式交付](./deployment-and-release.md#漸進式交付-progressive-delivery) · [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [服務水準指標（SLI）](./observability-and-sre.md#服務水準指標sli-service-level-indicator-sli) · [門檻測試（品質閘門）](../testing/reliability-and-test-quality.md#門檻測試品質閘門-threshold-test) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite)

---

## 綠燈自動發布（Push-on-Green） (Push-on-Green Continuous Release)

每當提交通過完整的自動化測試與政策閘道即自動觸發建置、驗證與漸進式上線，將每次發布的變更批量維持在最小尺度，大幅縮短缺陷定位與回滾時間。

**Prompt 範例:**

```text
請在 `main` 分支建置綠燈自動發布（Push-on-Green Release）管線：只要所有 PR 檢查、契約測試與錯誤預算閘道全數綠燈，即自動執行隔離建置並從 staging 漸進式發布至正式環境，移除人工發布列車簽核。
```

**標籤:** `devops` `ci-cd` `sre` `release-engineering`

**相關術語:** [主幹開發模式](./ci-cd-pipelines.md#主幹開發模式-trunk-based-development) · [合併佇列](./ci-cd-pipelines.md#合併佇列-merge-queue) · [密封式建置](./ci-cd-pipelines.md#密封式建置-hermetic-build) · [自動化金絲雀分析（ACA）](./ci-cd-pipelines.md#自動化金絲雀分析aca-automated-canary-analysis-aca) · [錯誤預算政策與自動化發布凍結閘道](./observability-and-sre.md#錯誤預算政策與自動化發布凍結閘道-error-budget-policy-automated-release-freeze) · [冒煙測試套件](../testing/reliability-and-test-quality.md#冒煙測試套件-smoke-test-suite) · [不穩定測試隔離區](../testing/reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine)
