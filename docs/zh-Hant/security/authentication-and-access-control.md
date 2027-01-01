---
title: "身分驗證與存取控制"
domain: security
topic: authentication-and-access-control
lang: zh-Hant
tags:
  - security
  - authentication-and-access-control
---

[← 返回詞彙表索引](../README.md) · [English](../../en/security/authentication-and-access-control.md) | **繁體中文** | [日本語](../../ja/security/authentication-and-access-control.md)

# 身分驗證與存取控制

> **資訊安全** — 用於驗證身分、管理工作階段與權杖生命週期，以及落實細粒度授權邊界的高槓桿安全模式。

## 本頁術語

- [PKCE（授權碼交換證明金鑰） (PKCE (Proof Key for Code Exchange))](#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange)
- [更新權杖輪換與重用偵測 (Refresh Token Rotation & Reuse Detection)](#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection)
- [角色型存取控制（RBAC） (Role-Based Access Control (RBAC))](#角色型存取控制rbac-role-based-access-control-rbac)
- [屬性型存取控制（ABAC） (Attribute-Based Access Control (ABAC))](#屬性型存取控制abac-attribute-based-access-control-abac)
- [工作階段固定攻擊防護 (Session Fixation Protection)](#工作階段固定攻擊防護-session-fixation-protection)
- [WebAuthn 與通行密鑰（Passkeys） (WebAuthn & Passkeys)](#webauthn-與通行密鑰passkeys-webauthn-passkeys)
- [OIDC 探索與 JWKS 金鑰驗證 (OIDC Discovery & JWKS Verification)](#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification)
- [資料列層級安全性（RLS） (Row-Level Security (RLS))](#資料列層級安全性rls-row-level-security-rls)
- [進階升級驗證（Step-Up Authentication） (Step-Up Authentication)](#進階升級驗證step-up-authentication-step-up-authentication)
- [短效期臨時憑證 (Short-Lived Ephemeral Credentials)](#短效期臨時憑證-short-lived-ephemeral-credentials)
- [預設拒絕授權（Fail-Closed） (Fail-Closed Authorization)](#預設拒絕授權fail-closed-fail-closed-authorization)
- [OAuth 2.0 裝置授權流程 (OAuth 2.0 Device Authorization Grant)](#oauth-20-裝置授權流程-oauth-20-device-authorization-grant)
- [受限權限模擬與稽核軌跡 (Scoped Impersonation & Audit Trail)](#受限權限模擬與稽核軌跡-scoped-impersonation-audit-trail)
- [多租戶隔離 (Multi-Tenant Isolation)](#多租戶隔離-multi-tenant-isolation)
- [權限限定 API 金鑰與前綴設計 (Scoped API Keys & Prefixing)](#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing)
- [交易授權與動態連結 (Transaction Authorization & Dynamic Linking)](#交易授權與動態連結-transaction-authorization-dynamic-linking)

---

## PKCE（授權碼交換證明金鑰） (PKCE (Proof Key for Code Exchange))

一種 OAuth 2.0 擴充機制，透過動態產生的驗證碼與 SHA-256 挑戰值將授權碼與原始請求綁定，防止公開或機密客戶端的授權碼遭攔截盜用。

```mermaid
sequenceDiagram
  participant App
  participant Auth as Auth Server
  App->>App: Generate code_verifier & SHA256(code_challenge)
  App->>Auth: Authorize Request + code_challenge
  Auth-->>App: Authorization Code
  App->>Auth: Token Request + Code + code_verifier
  Auth->>Auth: Verify SHA256(verifier) == challenge
  Auth-->>App: Access Token
```

**Prompt 範例:**

```text
請為單頁應用程式實作搭配 PKCE（S256）的 OAuth 2.0 授權碼流程：產生 64 位元組的加密隨機 `code_verifier` 存於 `sessionStorage`，送出 SHA-256 `code_challenge`，並在換取權杖時驗證，且不在前端嵌入 client secret。
```

**標籤:** `security` `oauth` `authentication`

**相關術語:** [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [更新權杖輪換與重用偵測](./authentication-and-access-control.md#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection) · [跨分頁狀態同步](../frontend/state-and-data-fetching.md#跨分頁狀態同步-cross-tab-state-synchronization)

---

## 更新權杖輪換與重用偵測 (Refresh Token Rotation & Reuse Detection)

每次換發存取權杖時同時核發新的更新權杖並作廢舊權杖；若偵測到已作廢的舊權杖再次被送出，立即撤銷整個權杖家族以阻斷盜用。

```mermaid
flowchart LR
  RT1["Refresh Token #1"] -->|"Exchange"| RT2["Issue New RT #2 + Invalidate RT #1"]
  RT1 -.->|"Stolen Replay Detected!"| Revoke["Revoke Entire Token Family"]
```

**Prompt 範例:**

```text
請為 `POST /auth/refresh` 實作更新權杖輪換與重用偵測（Refresh Token Rotation & Reuse Detection）：以 SHA-256 雜湊儲存綁定 `family_id` 的不透明更新權杖，每次換發時標記舊權杖已使用，若舊權杖遭重放則立刻撤銷該家族所有權杖。
```

**標籤:** `security` `jwt` `session-management`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials)

---

## 角色型存取控制（RBAC） (Role-Based Access Control (RBAC))

將細粒度權限指派給角色、再將使用者對應至角色的授權模型，讓權限策略集中管理且易於稽核，避免在業務邏輯中四處硬編碼身分判斷。

**Prompt 範例:**

```text
請將路由守衛重構為權限導向的 RBAC：將 `owner`、`admin`、`editor`、`viewer` 角色對應至明確的 `resource:action` 權限（例如 `billing:write`），並在處理器中檢查權限而非硬編碼角色名稱。
```

**標籤:** `security` `authorization` `access-control`

**相關術語:** [屬性型存取控制（ABAC）](./authentication-and-access-control.md#屬性型存取控制abac-attribute-based-access-control-abac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization)

---

## 屬性型存取控制（ABAC） (Attribute-Based Access Control (ABAC))

依據主體、資源、操作與環境的屬性（例如部門、資料機密等級、IP 網段或時段）動態評估授權決策，滿足複雜情境的合規需求。

**Prompt 範例:**

```text
請為文件下載實作 ABAC 策略評估器：檢查主體的 `clearance_level >= document.classification`、確認 `subject.region === document.residency_region`，並在下載 `restricted` 檔案時拒絕非公司 IP 網段的請求。
```

**標籤:** `security` `authorization` `policy-engine`

**相關術語:** [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization)

---

## 工作階段固定攻擊防護 (Session Fixation Protection)

在登入成功、權限提升或變更密碼時立即重新產生全新的工作階段識別碼並作廢舊識別碼，防止攻擊者事前植入的 Session ID 被用來劫持帳戶。

**Prompt 範例:**

```text
請在登入與 MFA 驗證處理器加入工作階段固定攻擊防護（Session Fixation Protection）：銷毀驗證前的 Session ID、重新產生 256 位元加密隨機的新 Session ID，並為 Cookie 設定 `HttpOnly`、`Secure` 與 `SameSite=Lax`。
```

**標籤:** `security` `session-management` `authentication`

**相關術語:** [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [更新權杖輪換與重用偵測](./authentication-and-access-control.md#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection)

---

## WebAuthn 與通行密鑰（Passkeys） (WebAuthn & Passkeys)

基於非對稱公鑰加密且嚴格綁定網站來源（Origin）的抗網路釣魚驗證標準，徹底消除密碼外洩與簡訊／TOTP 遭中間人攔截的風險。

```mermaid
sequenceDiagram
  participant User as Device Authenticator
  participant Server
  Server-->>User: Random Challenge
  User->>User: Biometric Unlock + Sign with Private Key
  User-->>Server: Signed Assertion
  Server->>Server: Verify with Stored Public Key
```

**Prompt 範例:**

```text
請實作 WebAuthn Passkey 註冊與登入端點：核發 5 分鐘效期的一次性 32 位元組挑戰值，嚴格驗證 `origin`、`rpIdHash` 與 `userVerified` 旗標，並檢查及更新驗證器的簽章計數器。
```

**標籤:** `security` `authentication` `fido2`

**相關術語:** [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection)

---

## OIDC 探索與 JWKS 金鑰驗證 (OIDC Discovery & JWKS Verification)

透過 `.well-known/openid-configuration` 與 JWKS 端點動態取得發行者中繼資料與輪換中的公開驗簽金鑰，並嚴格核對 `iss`、`aud`、`exp` 與允許的簽章演算法。

```mermaid
flowchart LR
  App["Backend API"] -->|"Fetch /.well-known/openid-configuration"| IdP["Identity Provider"]
  IdP --> JWKS["Public Keys (JWKS)"]
  App --> Verify["Verify JWT Signature Locally"]
```

**Prompt 範例:**

```text
請實作支援 OIDC Discovery 與快取 JWKS（含 `kid` 金鑰輪換）的 JWT 驗證中介軟體：演算法白名單僅允許 `['RS256', 'ES256']`、拒絕 `alg: none`，並嚴格驗證 `iss`、`aud`、`exp` 與 `nbf`。
```

**標籤:** `security` `oidc` `jwt`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [時鐘偏移與憑證靜默過期懸崖](../devops/failure-modes-and-anti-patterns.md#時鐘偏移與憑證靜默過期懸崖-clock-skew-silent-certificate-expiry-cliff)

---

## 資料列層級安全性（RLS） (Row-Level Security (RLS))

直接在資料庫引擎層級透過每筆資料列的存取政策強制執行租戶與使用者隔離，即使應用程式 ORM 出錯或漏寫 `WHERE` 條件也不會外洩其他租戶資料。

**Prompt 範例:**

```text
請在所有租戶資料表啟用 PostgreSQL 資料列層級安全性（`FORCE ROW LEVEL SECURITY`），建立依據 `current_setting('app.tenant_id', true)::uuid` 的政策，並在請求中介軟體中透過交易內 `SET LOCAL` 注入租戶 ID。
```

**標籤:** `security` `database` `multi-tenancy`

**相關術語:** [多租戶隔離](./authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [複合索引（最左前綴原則）](../backend/database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [權限感知檢索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [向量與嵌入弱點（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#向量與嵌入弱點owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

---

## 進階升級驗證（Step-Up Authentication） (Step-Up Authentication)

在執行高風險操作（如變更收款帳戶、建立 API 金鑰或刪除帳號）前，要求使用者重新完成高強度驗證（如 MFA 或 Passkey），縮小工作階段遭劫持的損害範圍。

```mermaid
flowchart LR
  Req["Sensitive Action (e.g. Wire Transfer)"] --> Check{"Recent Strong Auth?"}
  Check -->|Yes| Allow["Proceed"]
  Check -->|No| Prompt["Require Passkey / MFA Re-Auth"] --> Allow
```

**Prompt 範例:**

```text
請在 `POST /v1/payout-methods` 加上進階升級驗證（Step-Up Authentication）中介軟體：檢查 `session.mfa_verified_at` 是否在 10 分鐘內，若逾時則回傳 HTTP 403、`error: 'step_up_required'` 與 `acr_values` 驗證挑戰。
```

**標籤:** `security` `authentication` `mfa`

**相關術語:** [WebAuthn 與通行密鑰（Passkeys）](./authentication-and-access-control.md#webauthn-與通行密鑰passkeys-webauthn-passkeys) · [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection) · [破壞性操作確認](../ui-ux/interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [人工介入審批（HITL）](../ai-engineering/agent-workflows.md#人工介入審批hitl-human-in-the-loop-hitl-approval) · [情境式權限引導](../ui-ux/interaction-patterns.md#情境式權限引導-contextual-permission-priming)

---

## 短效期臨時憑證 (Short-Lived Ephemeral Credentials)

以數分鐘內自動過期的動態簽發憑證取代靜態長期金鑰，大幅縮短憑證外洩後的可利用時間窗與影響範圍。

**Prompt 範例:**

```text
請將背景工作服務中的靜態 IAM 存取金鑰替換為透過 OIDC STS `AssumeRoleWithWebIdentity` 取得的短效期臨時憑證（15 分鐘 TTL），並在過期前自動續簽。
```

**標籤:** `security` `credentials` `zero-trust`

**相關術語:** [更新權杖輪換與重用偵測](./authentication-and-access-control.md#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection) · [OIDC 工作負載身分聯合](../devops/ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [一次性 CI 執行器](../devops/ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [代客泊車金鑰模式（Valet Key）](../backend/api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern)

---

## 預設拒絕授權（Fail-Closed） (Fail-Closed Authorization)

當找不到授權策略、身分提供者逾時或發生未預期例外時一律預設拒絕存取，確保任何系統錯誤都不會意外放行未授權請求。

**Prompt 範例:**

```text
請在所有 API 路由落實預設拒絕授權（Fail-Closed Authorization）：註冊全域中介軟體預設拒絕所有端點，除非明確標註權限守衛或 `@Public()`，且策略服務無法連線時一律回傳 403／503。
```

**標籤:** `security` `authorization` `architecture`

**相關術語:** [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [屬性型存取控制（ABAC）](./authentication-and-access-control.md#屬性型存取控制abac-attribute-based-access-control-abac) · [資料列層級安全性（RLS）](./authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [權限感知檢索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [過度代理權限（OWASP LLM06）](../ai-engineering/failure-modes-and-anti-patterns.md#過度代理權限owasp-llm06-excessive-agency-owasp-llm06)

---

## OAuth 2.0 裝置授權流程 (OAuth 2.0 Device Authorization Grant)

專為 CLI 工具與輸入受限裝置設計的 OAuth 2.0 流程（RFC 8628），透過短使用者代碼將瀏覽器登入委派至另一台裝置，並以受限速率輪詢換取權杖。

```mermaid
sequenceDiagram
  participant TV as CLI / Smart TV
  participant Auth as Auth Server
  participant Phone as User Browser
  TV->>Auth: Request Device Code
  Auth-->>TV: user_code + verification_uri
  Phone->>Auth: User Enters user_code & Approves
  TV->>Auth: Poll Token Endpoint
  Auth-->>TV: Access Token
```

**Prompt 範例:**

```text
請為我們的 CLI 登入指令實作 RFC 8628 裝置授權流程（Device Authorization Grant）：回傳 `device_code`、8 碼 `user_code` 與 `verification_uri_complete`，強制執行 `slow_down` 輪詢退避，並讓未使用的代碼在 10 分鐘後過期。
```

**標籤:** `security` `oauth` `cli`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials)

---

## 受限權限模擬與稽核軌跡 (Scoped Impersonation & Audit Trail)

僅允許客服或維運人員以短時效、唯讀或明確受限的權杖模擬使用者操作，同時在不可變稽核日誌中並存紀錄實際操作者 `actor_id` 與被模擬者 `subject_id`。

**Prompt 範例:**

```text
請使用 RFC 8693 `act` 宣告實作管理員帳號模擬（Scoped Impersonation）：要求填入工單編號並通過升級 MFA，預設限制為 30 分鐘唯讀權限、封鎖帳務與密碼修改，並在每次請求記錄 `actor_id` 與 `impersonated_user_id`。
```

**標籤:** `security` `authorization` `auditing`

**相關術語:** [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [僅追加稽核日誌表](../backend/database-modeling.md#僅追加稽核日誌表-append-only-audit-log)

---

## 多租戶隔離 (Multi-Tenant Isolation)

在資料庫、快取、物件儲存前綴與背景佇列全面落實嚴格的邏輯或實體隔離，確保任何單一租戶都無法讀取或影響其他租戶的資料。

**Prompt 範例:**

```text
請全面落實多租戶隔離（Multi-Tenant Isolation）：`tenant_id` 僅能取自已驗證的權杖（絕不信任請求本文），所有 Redis 快取鍵與 S3 路徑皆加上 `tenant:{id}:` 前綴，並在所有資料庫查詢強制套用 PostgreSQL RLS。
```

**標籤:** `security` `multi-tenancy` `architecture`

**相關術語:** [資料列層級安全性（RLS）](./authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [競爭消費者模式（Competing Consumers）](../backend/system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [權限感知檢索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [向量與嵌入弱點（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#向量與嵌入弱點owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

---

## 權限限定 API 金鑰與前綴設計 (Scoped API Keys & Prefixing)

核發具可識別前綴（便於金鑰外洩掃描）、細粒度權限範圍與效期的高熵 API 金鑰，僅於建立時顯示一次且資料庫僅儲存雜湊值。

**Prompt 範例:**

```text
請設計 API 金鑰管理服務：產生 `sk_live_<32-byte-base62>` 格式的高熵金鑰，資料庫僅儲存前綴與 SHA-256 雜湊值，強制指定細粒度權限範圍與選填 IP 白名單，並支援即時撤銷。
```

**標籤:** `security` `api` `authentication`

**相關術語:** [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [模型上下文協定（MCP）](../ai-engineering/agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp)

---

## 交易授權與動態連結 (Transaction Authorization & Dynamic Linking)

將一次性加密授權證明（如 WebAuthn 挑戰值或簽章 OTP）直接與高風險交易的精確參數（受款人、金額、幣別與隨機數）綁定，防止擁有有效工作階段的攻擊者在使用者確認後竄改交易內容。

**Prompt 範例:**

```text
請為匯款功能實作動態連結交易授權：由伺服器端以 `SHA-256(transferId || payeeId || amountCents || currency || nonce)` 產生 WebAuthn 挑戰值、於授權畫面顯示完整交易摘要，並在執行前驗證簽章挑戰值與不可變待處理交易完全一致。
```

**標籤:** `security` `authentication` `payments`

**相關術語:** [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [WebAuthn 與通行密鑰（Passkeys）](./authentication-and-access-control.md#webauthn-與通行密鑰passkeys-webauthn-passkeys) · [Ed25519 數位簽章](./cryptography-and-secrets.md#ed25519-數位簽章-ed25519-digital-signatures)
