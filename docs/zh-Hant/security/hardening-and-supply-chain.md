---
title: "系統強化與供應鏈安全"
domain: security
topic: hardening-and-supply-chain
lang: zh-Hant
tags:
  - security
  - hardening-and-supply-chain
---

[← 返回詞彙表索引](../README.md) · [English](../../en/security/hardening-and-supply-chain.md) | **繁體中文** | [日本語](../../ja/security/hardening-and-supply-chain.md)

# 系統強化與供應鏈安全

> **資訊安全** — 涵蓋執行期隔離、容器與網路強化、軟體供應鏈完整性與主動威脅建模的正式環境防護實踐。

## 本頁術語

- [最小權限原則（Principle of Least Privilege） (Principle of Least Privilege)](#最小權限原則principle-of-least-privilege-principle-of-least-privilege)
- [縱深防禦（Defense in Depth） (Defense in Depth)](#縱深防禦defense-in-depth-defense-in-depth)
- [嚴格鎖定檔與雜湊釘選 (Strict Lockfile & Hash Pinning)](#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning)
- [Seccomp 系統呼叫過濾與 Linux 權能移除 (Seccomp & Linux Capabilities Dropping)](#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping)
- [安全反序列化與格式強化 (Safe Deserialization & Format Hardening)](#安全反序列化與格式強化-safe-deserialization-format-hardening)
- [SAST 與 DAST 安全品質關卡 (SAST & DAST Security Gates)](#sast-與-dast-安全品質關卡-sast-dast-security-gates)
- [防竄改稽核日誌（Tamper-Evident Audit Logging） (Tamper-Evident Audit Logging)](#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging)
- [網路出站過濾（Network Egress Filtering） (Network Egress Filtering)](#網路出站過濾network-egress-filtering-network-egress-filtering)
- [不可信程式碼沙箱執行（Sandboxed Code Execution） (Sandboxed Untrusted Code Execution)](#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution)
- [漏洞揭露政策與 security.txt (Vulnerability Disclosure & security.txt)](#漏洞揭露政策與-securitytxt-vulnerability-disclosure-securitytxt)
- [相依性混淆防禦（Dependency Confusion Defense） (Dependency Confusion Defense)](#相依性混淆防禦dependency-confusion-defense-dependency-confusion-defense)
- [正規表示式阻斷服務（ReDoS）防護 (ReDoS Prevention & Bounded Regex)](#正規表示式阻斷服務redos防護-redos-prevention-bounded-regex)
- [CI/CD Action SHA 釘選與 OIDC 聯邦驗證 (CI/CD Action SHA Pinning & OIDC Federation)](#cicd-action-sha-釘選與-oidc-聯邦驗證-cicd-action-sha-pinning-oidc-federation)
- [伺服器端文件與媒體算繪沙盒化 (Server-Side Document & Media Renderer Sandboxing)](#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing)
- [撞庫攻擊與自動化濫用防禦 (Credential Stuffing & Automated Abuse Defense)](#撞庫攻擊與自動化濫用防禦-credential-stuffing-automated-abuse-defense)

---

## 最小權限原則（Principle of Least Privilege） (Principle of Least Privilege)

僅授予每個服務、資料庫角色、IAM 身分與容器執行其任務所需的絕對最小權限——嚴禁使用萬用字元（`*`）或超級管理員角色——以限縮入侵後的爆炸半徑。

**Prompt 範例:**

```text
請對背景工作服務落實最小權限原則（Principle of Least Privilege）：將 `s3:*` 與 `rds:*` 的 IAM 政策縮小為指定儲存桶前綴 ARN 與 `s3:GetObject`/`s3:PutObject`，並建立專用 PostgreSQL 角色僅授予必要資料表的 `SELECT`/`INSERT`（禁用 `DDL` 與 `SUPERUSER`）。
```

**標籤:** `security` `architecture` `iam`

**相關術語:** [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [縱深防禦（Defense in Depth）](./hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth) · [無發行版極簡映像檔](../devops/containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [非 Root 容器執行身分](../devops/containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [提示注入防禦](../ai-engineering/evaluation-and-guardrails.md#提示注入防禦-prompt-injection-defense) · [模型上下文協定（MCP）](../ai-engineering/agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [過早權限請求牆](../ui-ux/failure-modes-and-anti-patterns.md#過早權限請求牆-premature-permission-wall) · [過度代理權限（OWASP LLM06）](../ai-engineering/failure-modes-and-anti-patterns.md#過度代理權限owasp-llm06-excessive-agency-owasp-llm06)

---

## 縱深防禦（Defense in Depth） (Defense in Depth)

在網路、應用程式、資料庫與執行期邊界堆疊多層彼此獨立的安全控制措施，確保任何單一漏洞或設定失誤都不會導致整個系統淪陷。

```mermaid
flowchart LR
  Req["Request"] --> L1["1. Edge WAF & Rate Limit"]
  L1 --> L2["2. Auth & RBAC"]
  L2 --> L3["3. Input Validation"]
  L3 --> L4["4. Parameterized DB & RLS"]
```

**Prompt 範例:**

```text
請以縱深防禦（Defense in Depth）設計多租戶資料保護：API 中介軟體強制驗證 JWT 租戶授權、Repository 查詢一律加上 `tenant_id` 條件、資料庫層啟用 PostgreSQL RLS 作為最後防線，並對敏感欄位套用每租戶專屬 KMS 加密。
```

**標籤:** `security` `architecture` `hardening`

**相關術語:** [最小權限原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [資料列層級安全性（RLS）](./authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [提示注入防禦](../ai-engineering/evaluation-and-guardrails.md#提示注入防禦-prompt-injection-defense) · [系統提示詞外洩（OWASP LLM07）](../ai-engineering/failure-modes-and-anti-patterns.md#系統提示詞外洩owasp-llm07-system-prompt-leakage-owasp-llm07)

---

## 嚴格鎖定檔與雜湊釘選 (Strict Lockfile & Hash Pinning)

在 CI 與建置環境強制依據提交的鎖定檔與加密完整性雜湊安裝套件（如 `npm ci`、`pnpm --frozen-lockfile`、`pip --require-hashes`），並停用未審查的安裝生命週期腳本（`--ignore-scripts`）以防供應鏈木馬。

**Prompt 範例:**

```text
請強化 Dockerfile 與 CI 的套件安裝安全性：全面改用 `npm ci --ignore-scripts`（或 `pnpm install --frozen-lockfile --ignore-scripts`）驗證鎖定檔雜湊，且僅對經審查的原生二進位套件明確執行白名單建置步驟。
```

**標籤:** `security` `supply-chain` `ci-cd`

**相關術語:** [相依性混淆防禦（Dependency Confusion Defense）](./hardening-and-supply-chain.md#相依性混淆防禦dependency-confusion-defense-dependency-confusion-defense) · [CI/CD Action SHA 釘選與 OIDC 聯邦驗證](./hardening-and-supply-chain.md#cicd-action-sha-釘選與-oidc-聯邦驗證-cicd-action-sha-pinning-oidc-federation) · [管線產物與相依快取](../devops/ci-cd-pipelines.md#管線產物與相依快取-pipeline-artifact-dependency-caching) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates) · [LLM 供應鏈漏洞（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llm-供應鏈漏洞owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Seccomp 系統呼叫過濾與 Linux 權能移除 (Seccomp & Linux Capabilities Dropping)

在容器執行期移除所有 Linux 核心權能（`drop: ALL`）、禁止提權（`allowPrivilegeEscalation: false`）並套用 `RuntimeDefault` 或自訂 Seccomp 系統呼叫過濾器，防範容器逃逸。

**Prompt 範例:**

```text
請強化 Kubernetes Deployment 的 `securityContext`：為所有容器設定 `runAsNonRoot: true`、`allowPrivilegeEscalation: false`、`capabilities.drop: ['ALL']` 以及 `seccompProfile.type: RuntimeDefault`。
```

**標籤:** `security` `containers` `kernel`

**相關術語:** [無發行版極簡映像檔](../devops/containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](./hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [最小權限原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [非 Root 容器執行身分](../devops/containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [工具執行沙箱隔離](../ai-engineering/agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing)

---

## 安全反序列化與格式強化 (Safe Deserialization & Format Hardening)

絕不對不可信資料使用可執行物件反序列化器（如 `pickle`、`yaml.load`、Java `ObjectInputStream`）；改用純資料格式（JSON、Protobuf）並搭配嚴格結構驗證與巢狀深度／大小上限。

**Prompt 範例:**

```text
請稽核所有載荷解析器與任務佇列的不安全反序列化風險：將 Python `pickle` 與 `yaml.load` 替換為 `json` 或 `yaml.safe_load`，強制套用嚴格結構驗證與最大巢狀深度（16），並拒絕未預期的多型類型標籤。
```

**標籤:** `security` `hardening` `parsing`

**相關術語:** [原型鏈汙染防禦（Prototype Pollution Defense）](./web-and-api-defense.md#原型鏈汙染防禦prototype-pollution-defense-prototype-pollution-defense) · [大量指派防護（Mass Assignment Protection）](./web-and-api-defense.md#大量指派防護mass-assignment-protection-mass-assignment-protection) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](./hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [性質導向測試（PBT）](../testing/boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt)

---

## SAST 與 DAST 安全品質關卡 (SAST & DAST Security Gates)

在 CI 流程中結合靜態應用程式安全測試（以 Semgrep／CodeQL 掃描原始碼）與動態安全測試（以 OWASP ZAP／Nuclei 掃描預備環境），同時攔截程式碼漏洞與執行期設定疏失。

```mermaid
flowchart LR
  Code["Source Code"] --> SAST["SAST (Static Code Analysis)"]
  SAST --> Build["Build & Deploy Staging"]
  Build --> DAST["DAST (Dynamic Running App Probing)"]
```

**Prompt 範例:**

```text
請建立安全 CI 工作流程：在 PR 階段以 Semgrep（含 OWASP Top 10 與自訂汙點追蹤規則）與 CodeQL 作為阻斷式 SAST 檢查，並針對臨時預覽環境執行具登入態的 OWASP ZAP 基準 DAST 掃描。
```

**標籤:** `security` `devsecops` `ci-cd`

**相關術語:** [提交前機密掃描與推送保護](./cryptography-and-secrets.md#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates) · [自動化紅隊演練](../ai-engineering/evaluation-and-guardrails.md#自動化紅隊演練-automated-red-teaming)

---

## 防竄改稽核日誌（Tamper-Evident Audit Logging） (Tamper-Evident Audit Logging)

將安全關鍵事件（登入、權限變更、機密存取、資料匯出）寫入僅能附加、具雜湊鏈結或 WORM 唯寫鎖定（如 `S3 Object Lock`）的儲存區，確保即使管理員帳號淪陷也無法無聲抹除歷史紀錄。

```mermaid
flowchart LR
  E1["Entry 1 (Hash H1)"] --> E2["Entry 2 (Prev: H1 -> Hash H2)"]
  E2 --> E3["Entry 3 (Prev: H2 -> Hash H3)"]
```

**Prompt 範例:**

```text
請實作僅可附加的防竄改稽核日誌服務，記錄 `{ timestamp, actorId, tenantId, action, resourceId, ip, outcome, prevHash, entryHash }` 並以 SHA-256 鏈結前一筆摘要，同時串流寫入啟用合規模式 Object Lock 的 S3 儲存桶。
```

**標籤:** `security` `auditing` `compliance`

**相關術語:** [受限權限模擬與稽核軌跡](./authentication-and-access-control.md#受限權限模擬與稽核軌跡-scoped-impersonation-audit-trail) · [結構化日誌個資與機密遮罩](./cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [僅追加稽核日誌表](../backend/database-modeling.md#僅追加稽核日誌表-append-only-audit-log) · [複式記帳總帳建模](../backend/database-modeling.md#複式記帳總帳建模-double-entry-ledger-modeling) · [日誌串流解耦（無緩衝 `stdout`/`stderr` 輸出）](../devops/observability-and-sre.md#日誌串流解耦無緩衝-stdoutstderr-輸出-log-stream-decoupling-unbuffered-stdoutstderr)

---

## 網路出站過濾（Network Egress Filtering） (Network Egress Filtering)

限制應用程式伺服器與 CI 執行器的對外連線僅能存取明確白名單中的必要網域與 IP，防止遭入侵的工作負載向外滲透資料或回連攻擊者控制伺服器（C2）。

**Prompt 範例:**

```text
請為正式環境 API 子網路與 Kubernetes Pod 設定預設拒絕的出站過濾規則（Network Egress Filtering），僅允許對外 TCP 443 流量連線至資料庫 VPC 端點、KMS 與明確白名單（`api.stripe.com`、`api.sendgrid.com`）的出站代理。
```

**標籤:** `security` `network` `hardening`

**相關術語:** [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [一次性 CI 執行器](../devops/ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [工具執行沙箱隔離](../ai-engineering/agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing)

---

## 不可信程式碼沙箱執行（Sandboxed Code Execution） (Sandboxed Untrusted Code Execution)

將使用者外掛、自訂腳本或 AI 產生的程式碼嚴格隔離於硬體／微虛擬機層級沙箱（Firecracker、gVisor、WebAssembly WASI 或獨立 V8 Isolate）中，強制限制 CPU、記憶體、逾時與斷網，絕不使用 Node.js `vm` 或 `eval`。

```mermaid
flowchart LR
  Untrusted["Untrusted User Code"] --> Sandbox["Isolated MicroVM / Container (No Net, Low Mem, Timeout)"]
  Sandbox -->|"Validated Stdout Only"| Host["Host App"]
```

**Prompt 範例:**

```text
請將使用者腳本執行器中的 Node.js `vm.runInNewContext` 替換為沙箱化的 WebAssembly（WASI）或 `isolated-vm` 搭配 gVisor 工作節點：強制 50 ms CPU 逾時、32 MB 記憶體上限、完全禁止檔案系統與網路存取，跨邊界僅傳遞 JSON 序列化資料。
```

**標籤:** `security` `isolation` `runtime`

**相關術語:** [Seccomp 系統呼叫過濾與 Linux 權能移除](./hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [網路出站過濾（Network Egress Filtering）](./hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering) · [最小權限原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [工具執行沙箱隔離](../ai-engineering/agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [程式化工具呼叫（Programmatic Tool Calling）](../ai-engineering/agent-workflows.md#程式化工具呼叫programmatic-tool-calling-programmatic-tool-calling) · [遊戲邏輯位元組碼虛擬機](../game-dev/engine-architecture.md#遊戲邏輯位元組碼虛擬機-gameplay-bytecode-vm)

---

## 漏洞揭露政策與 security.txt (Vulnerability Disclosure & security.txt)

依 RFC 9116 標準於 `/.well-known/security.txt` 發佈資安聯絡方式、PGP 加密公鑰、安全港政策連結與效期，讓資安研究人員能安全、快速地通報潛在漏洞。

**Prompt 範例:**

```text
請新增符合 RFC 9116 標準的 `/.well-known/security.txt` 路由，以 HTTPS 與 `Content-Type: text/plain; charset=utf-8` 提供，包含 `Contact`、`Encryption`（PGP 公鑰網址）、`Policy`、`Preferred-Languages`、`Canonical` 以及由 CI 監控提醒的 `Expires` 日期。
```

**標籤:** `security` `governance` `web`

**相關術語:** [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](./hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging)

---

## 相依性混淆防禦（Dependency Confusion Defense） (Dependency Confusion Defense)

透過已註冊的組織命名空間（如 `@myorg/`）、在 `.npmrc` 明確指定私有套件庫路由，並搭配嚴格鎖定檔驗證，防止攻擊者在公開套件庫搶註內部套件名稱以注入惡意程式碼。

**Prompt 範例:**

```text
請為 Monorepo 加入相依性混淆防禦（Dependency Confusion Defense）：將所有內部套件改為已註冊的 `@acme/` 命名空間，於 `.npmrc` 設定 `@acme:registry` 僅指向需驗證的私有套件庫，並加入 CI 檢查拒絕未加前綴的內部套件參照。
```

**標籤:** `security` `supply-chain` `packages`

**相關術語:** [嚴格鎖定檔與雜湊釘選](./hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [可變標籤漂移（`:latest` 反模式）](../devops/failure-modes-and-anti-patterns.md#可變標籤漂移latest-反模式-mutable-tag-drift-latest-anti-pattern)

---

## 正規表示式阻斷服務（ReDoS）防護 (ReDoS Prevention & Bounded Regex)

透過避免巢狀量詞導致的災難性回溯、在比對前限制輸入字串長度，或改用線性時間引擎（如 RE2）處理使用者輸入，徹底消除正規表示式阻斷服務（ReDoS）漏洞。

**Prompt 範例:**

```text
請稽核 `src/validators/` 中所有正規表示式的 ReDoS 風險：比對前強制限制最大字串長度、移除 `(a+)+` 類型的巢狀量詞、將複雜的 Email／URL 正規表示式改用 `re2` 或標準 `URL` 解析器，並加上 50 KB 惡意輸入的效能回歸測試。
```

**標籤:** `security` `api` `denial-of-service`

**相關術語:** [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [事件迴圈飢餓與非同步執行緒阻塞](../backend/concurrency-resilience.md#事件迴圈飢餓與非同步執行緒阻塞-event-loop-starvation-blocking-async-threads)

---

## CI/CD Action SHA 釘選與 OIDC 聯邦驗證 (CI/CD Action SHA Pinning & OIDC Federation)

將所有第三方 CI/CD Action 釘選至不可變的 40 碼完整提交 SHA（而非可變標籤 `@v4`），在工作流程頂層最小化 `permissions`，並以 OIDC 聯邦驗證取代長期靜態雲端金鑰。

**Prompt 範例:**

```text
請強化 `.github/workflows/*.yml`：將所有第三方 Action 釘選為完整 40 碼 Commit SHA 並加上版本註解、頂層設定 `permissions: {}` 僅於各 Job 授予最小權限、將 `${{ github.event.* }}` 改透過 `env:` 傳遞以防腳本注入，並以 OIDC 取代靜態雲端金鑰。
```

**標籤:** `security` `ci-cd` `supply-chain`

**相關術語:** [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [最小權限原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [OIDC 工作負載身分聯合](../devops/ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [CI 建置快取投毒與跨分支汙染](../devops/failure-modes-and-anti-patterns.md#ci-建置快取投毒與跨分支汙染-ci-build-cache-poisoning-cross-branch-contamination)

---

## 伺服器端文件與媒體算繪沙盒化 (Server-Side Document & Media Renderer Sandboxing)

將處理不可信 HTML 轉 PDF、SVG、Office、圖片與影音的轉換引擎（如 Headless Chromium、WeasyPrint、ImageMagick、Ghostscript 或 FFmpeg）隔離於無對外網路、停用本機檔案讀取且具嚴格資源上限的短生命週期沙盒中，阻斷 SSRF、本機讀檔與解析器遠端程式碼執行。

**Prompt 範例:**

```text
請將 HTML 轉 PDF 與圖片處理工作程序沙盒化：將 Headless Chromium 與 ImageMagick 移至無外網與無雲端中繼資料存取權的獨立短效容器，透過請求攔截與嚴格 `policy.xml` 禁用 `file://` 與外部網址抓取、掛載唯讀根檔案系統，並強制設定 10 秒逾時與 512 MB 記憶體上限。
```

**標籤:** `security` `sandboxing` `infrastructure`

**相關術語:** [不可信程式碼沙箱執行（Sandboxed Code Execution）](./hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [安全檔案上傳驗證與沙箱隔離](./web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [網路出站過濾（Network Egress Filtering）](./hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering) · [Seccomp 系統呼叫過濾與 Linux 權能移除](./hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [隔離檢疫模式（Quarantine Pattern）](../backend/system-architecture.md#隔離檢疫模式quarantine-pattern-quarantine-pattern) · [非 Root 容器執行身分](../devops/containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [無發行版極簡映像檔](../devops/containers-and-orchestration.md#無發行版極簡映像檔-distroless-image)

---

## 撞庫攻擊與自動化濫用防禦 (Credential Stuffing & Automated Abuse Defense)

針對分散式撞庫機器人網路，在登入與高價值端點疊加按帳號、IP 與子網段計算的滑動視窗限流、漸進式延遲、外洩密碼檢查、TLS／裝置指紋分析與 MFA／Passkey 驗證，同時避免永久鎖定導致正常使用者遭阻斷服務。

**Prompt 範例:**

```text
請為 `POST /auth/login` 實作分層撞庫防禦：依 `(ip, subnet, normalized_email)` 套用滑動視窗限流與指數退避（避免永久鎖帳號引發 DoS）、對異常 ASN 或裝置指紋觸發 MFA／WebAuthn、透過 k-匿名封鎖已外洩密碼，並輸出結構化登入失敗監控指標。
```

**標籤:** `security` `authentication` `anti-abuse`

**相關術語:** [帳號列舉防禦（Account Enumeration Defense）](./web-and-api-defense.md#帳號列舉防禦account-enumeration-defense-account-enumeration-defense) · [k-匿名外洩密碼篩檢](./cryptography-and-secrets.md#k-匿名外洩密碼篩檢-k-anonymity-breached-password-screening) · [WebAuthn 與通行密鑰（Passkeys）](./authentication-and-access-control.md#webauthn-與通行密鑰passkeys-webauthn-passkeys) · [速率限制](../backend/api-design.md#速率限制-rate-limiting)
