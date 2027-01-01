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
- [關聯型存取控制（ReBAC） (Relationship-Based Access Control (ReBAC))](#關聯型存取控制rebac-relationship-based-access-control-rebac)
- [工作階段固定攻擊防護 (Session Fixation Protection)](#工作階段固定攻擊防護-session-fixation-protection)
- [WebAuthn 與通行密鑰（Passkeys） (WebAuthn & Passkeys)](#webauthn-與通行密鑰passkeys-webauthn-passkeys)
- [雙向 TLS（mTLS） (Mutual TLS (mTLS))](#雙向-tlsmtls-mutual-tls-mtls)
- [OIDC 探索與 JWKS 金鑰驗證 (OIDC Discovery & JWKS Verification)](#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification)
- [資料列層級安全性（RLS） (Row-Level Security (RLS))](#資料列層級安全性rls-row-level-security-rls)
- [進階升級驗證（Step-Up Authentication） (Step-Up Authentication)](#進階升級驗證step-up-authentication-step-up-authentication)
- [短效期臨時憑證 (Short-Lived Ephemeral Credentials)](#短效期臨時憑證-short-lived-ephemeral-credentials)
- [權杖綁定（DPoP） (Token Binding (DPoP))](#權杖綁定dpop-token-binding-dpop)
- [預設拒絕授權（Fail-Closed） (Fail-Closed Authorization)](#預設拒絕授權fail-closed-fail-closed-authorization)
- [OAuth 2.0 裝置授權流程 (OAuth 2.0 Device Authorization Grant)](#oauth-20-裝置授權流程-oauth-20-device-authorization-grant)
- [受限權限模擬與稽核軌跡 (Scoped Impersonation & Audit Trail)](#受限權限模擬與稽核軌跡-scoped-impersonation-audit-trail)
- [多租戶隔離 (Multi-Tenant Isolation)](#多租戶隔離-multi-tenant-isolation)
- [權限限定 API 金鑰與前綴設計 (Scoped API Keys & Prefixing)](#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing)
- [OAuth 2.0 推送授權請求（PAR） (OAuth 2.0 Pushed Authorization Requests (PAR))](#oauth-20-推送授權請求par-oauth-20-pushed-authorization-requests-par)
- [OAuth 2.0 權杖交換（RFC 8693） (OAuth 2.0 Token Exchange (RFC 8693))](#oauth-20-權杖交換rfc-8693-oauth-20-token-exchange-rfc-8693)
- [交易授權與動態連結 (Transaction Authorization & Dynamic Linking)](#交易授權與動態連結-transaction-authorization-dynamic-linking)
- [裝置綁定工作階段憑證（DBSC） (Device-Bound Session Credentials (DBSC))](#裝置綁定工作階段憑證dbsc-device-bound-session-credentials-dbsc)
- [嚴格 SAML 斷言與簽章驗證 (Strict SAML Assertion & Signature Validation)](#嚴格-saml-斷言與簽章驗證-strict-saml-assertion-signature-validation)

---

## PKCE（授權碼交換證明金鑰） (PKCE (Proof Key for Code Exchange))

一種 OAuth 2.0 擴充機制，透過動態產生的驗證碼與 SHA-256 挑戰值將授權碼與原始請求綁定，防止公開或機密客戶端的授權碼遭攔截盜用。

**Prompt 範例:**

```text
請為單頁應用程式實作搭配 PKCE（S256）的 OAuth 2.0 授權碼流程：產生 64 位元組的加密隨機 `code_verifier` 存於 `sessionStorage`，送出 SHA-256 `code_challenge`，並在換取權杖時驗證，且不在前端嵌入 client secret。
```

**標籤:** `security` `oauth` `authentication`

**相關術語:** [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [更新權杖輪換與重用偵測](./authentication-and-access-control.md#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection) · [權杖綁定（DPoP）](./authentication-and-access-control.md#權杖綁定dpop-token-binding-dpop) · [跨分頁狀態同步](../frontend/state-and-data-fetching.md#跨分頁狀態同步-cross-tab-state-synchronization)

---

## 更新權杖輪換與重用偵測 (Refresh Token Rotation & Reuse Detection)

每次換發存取權杖時同時核發新的更新權杖並作廢舊權杖；若偵測到已作廢的舊權杖再次被送出，立即撤銷整個權杖家族以阻斷盜用。

**Prompt 範例:**

```text
請為 `POST /auth/refresh` 實作更新權杖輪換與重用偵測（Refresh Token Rotation & Reuse Detection）：以 SHA-256 雜湊儲存綁定 `family_id` 的不透明更新權杖，每次換發時標記舊權杖已使用，若舊權杖遭重放則立刻撤銷該家族所有權杖。
```

**標籤:** `security` `jwt` `session-management`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [權杖綁定（DPoP）](./authentication-and-access-control.md#權杖綁定dpop-token-binding-dpop)

---

## 角色型存取控制（RBAC） (Role-Based Access Control (RBAC))

將細粒度權限指派給角色、再將使用者對應至角色的授權模型，讓權限策略集中管理且易於稽核，避免在業務邏輯中四處硬編碼身分判斷。

**Prompt 範例:**

```text
請將路由守衛重構為權限導向的 RBAC：將 `owner`、`admin`、`editor`、`viewer` 角色對應至明確的 `resource:action` 權限（例如 `billing:write`），並在處理器中檢查權限而非硬編碼角色名稱。
```

**標籤:** `security` `authorization` `access-control`

**相關術語:** [屬性型存取控制（ABAC）](./authentication-and-access-control.md#屬性型存取控制abac-attribute-based-access-control-abac) · [關聯型存取控制（ReBAC）](./authentication-and-access-control.md#關聯型存取控制rebac-relationship-based-access-control-rebac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization)

---

## 屬性型存取控制（ABAC） (Attribute-Based Access Control (ABAC))

依據主體、資源、操作與環境的屬性（例如部門、資料機密等級、IP 網段或時段）動態評估授權決策，滿足複雜情境的合規需求。

**Prompt 範例:**

```text
請為文件下載實作 ABAC 策略評估器：檢查主體的 `clearance_level >= document.classification`、確認 `subject.region === document.residency_region`，並在下載 `restricted` 檔案時拒絕非公司 IP 網段的請求。
```

**標籤:** `security` `authorization` `policy-engine`

**相關術語:** [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [關聯型存取控制（ReBAC）](./authentication-and-access-control.md#關聯型存取控制rebac-relationship-based-access-control-rebac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization)

---

## 關聯型存取控制（ReBAC） (Relationship-Based Access Control (ReBAC))

透過遍歷主體與資源之間的關聯元組（如資料夾繼承、團隊成員或共享連結）來判斷權限，源自 Google Zanzibar 架構，適合協作型多層級資源授權。

**Prompt 範例:**

```text
請以 ReBAC 關聯元組（`object#relation@subject`）建模工作區、資料夾與文件的分享權限，讓對上層資料夾擁有 `editor` 關聯的使用者能自動繼承子文件的 `viewer` 與 `commenter` 權限。
```

**標籤:** `security` `authorization` `graph`

**相關術語:** [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [屬性型存取控制（ABAC）](./authentication-and-access-control.md#屬性型存取控制abac-attribute-based-access-control-abac) · [多租戶隔離](./authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [權限感知檢索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval)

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

**Prompt 範例:**

```text
請實作 WebAuthn Passkey 註冊與登入端點：核發 5 分鐘效期的一次性 32 位元組挑戰值，嚴格驗證 `origin`、`rpIdHash` 與 `userVerified` 旗標，並檢查及更新驗證器的簽章計數器。
```

**標籤:** `security` `authentication` `fido2`

**相關術語:** [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection)

---

## 雙向 TLS（mTLS） (Mutual TLS (mTLS))

客戶端與伺服器雙方皆須出示並驗證 X.509 憑證的雙向加密驗證機制，為微服務間通訊與高敏 B2B API 提供強加密身分保證。

**Prompt 範例:**

```text
請為內部 gRPC 伺服器啟用雙向 TLS（mTLS）：使用內部 CA 憑證鏈強制驗證客戶端憑證，並從憑證的 SAN URI 擷取 SPIFFE ID 作為呼叫端服務的授權依據。
```

**標籤:** `security` `tls` `authentication`

**相關術語:** [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [權杖綁定（DPoP）](./authentication-and-access-control.md#權杖綁定dpop-token-binding-dpop) · [邊車模式](../devops/containers-and-orchestration.md#邊車模式-sidecar-pattern) · [閘道卸載模式（Gateway Offloading）](../backend/api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern)

---

## OIDC 探索與 JWKS 金鑰驗證 (OIDC Discovery & JWKS Verification)

透過 `.well-known/openid-configuration` 與 JWKS 端點動態取得發行者中繼資料與輪換中的公開驗簽金鑰，並嚴格核對 `iss`、`aud`、`exp` 與允許的簽章演算法。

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

**相關術語:** [更新權杖輪換與重用偵測](./authentication-and-access-control.md#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection) · [雙向 TLS（mTLS）](./authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [OIDC 工作負載身分聯合](../devops/ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [一次性 CI 執行器](../devops/ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [代客泊車金鑰模式（Valet Key）](../backend/api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern) · [UDP 連線權杖與挑戰回應交握](../game-dev/networking.md#udp-連線權杖與挑戰回應交握-udp-connect-token-challenge-response-handshake)

---

## 權杖綁定（DPoP） (Token Binding (DPoP))

透過 RFC 9449 DPoP 證明將 OAuth 存取與更新權杖加密綁定至客戶端持有的非對稱金鑰對，使遭竊的權杖無法在其他裝置上重放使用。

**Prompt 範例:**

```text
請為權杖與資源端點加入 OAuth 2.0 DPoP 權杖綁定（Token Binding）：驗證 `DPoP` 標頭 JWT 簽章、`htm`、`htu` 與 `jti` 防重放快取，並核對其 JWK 指紋是否符合權杖的 `cnf.jkt` 宣告。
```

**標籤:** `security` `oauth` `cryptography`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [更新權杖輪換與重用偵測](./authentication-and-access-control.md#更新權杖輪換與重用偵測-refresh-token-rotation-reuse-detection) · [雙向 TLS（mTLS）](./authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls)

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

**相關術語:** [資料列層級安全性（RLS）](./authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [關聯型存取控制（ReBAC）](./authentication-and-access-control.md#關聯型存取控制rebac-relationship-based-access-control-rebac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [競爭消費者模式（Competing Consumers）](../backend/system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [權限感知檢索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [向量與嵌入弱點（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#向量與嵌入弱點owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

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

## OAuth 2.0 推送授權請求（PAR） (OAuth 2.0 Pushed Authorization Requests (PAR))

一種 OAuth 2.0 擴充規範（RFC 9126），由客戶端先透過後端通道 `/par` 端點驗證身分並送出授權參數，再僅以短效不透明 `request_uri` 導向瀏覽器，徹底防範前端網址列參數遭竄改或外洩。

**Prompt 範例:**

```text
請將我們的 OAuth 2.0 登入流程升級為推送授權請求（PAR）：先攜帶客戶端憑證將 `client_id`、`redirect_uri`、`scope`、`state` 與 PKCE `code_challenge` 以 POST 送至 IdP 的 `pushed_authorization_request_endpoint`，再僅用 `client_id` 與回傳的 `request_uri` 重新導向瀏覽器。
```

**標籤:** `security` `oauth` `authentication`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [OAuth 混淆攻擊（Mix-Up）與登入 CSRF](./failure-modes-and-anti-patterns.md#oauth-混淆攻擊mix-up與登入-csrf-oauth-mix-up-login-csrf) · [閘道卸載模式（Gateway Offloading）](../backend/api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern)

---

## OAuth 2.0 權杖交換（RFC 8693） (OAuth 2.0 Token Exchange (RFC 8693))

一套標準化協定，讓中繼服務向安全權杖服務將收到的終端使用者權杖換發為僅限特定受眾與最小權限的下游權杖，避免在微服務間直接轉發權限過大的權杖而引發權限混淆。

**Prompt 範例:**

```text
請以 OAuth 2.0 權杖交換（RFC 8693）取代 API 閘道至帳務服務的原始 Bearer 權杖轉發：將使用者 JWT 換發為效期 2 分鐘、限定 `aud: billing-service` 與 `scope: invoices:read` 的下游權杖，並在 `act` 宣告中保留呼叫端服務身分。
```

**標籤:** `security` `oauth` `microservices`

**相關術語:** [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [困惑代理人問題（Confused Deputy Problem）](./failure-modes-and-anti-patterns.md#困惑代理人問題confused-deputy-problem-confused-deputy-problem) · [受限權限模擬與稽核軌跡](./authentication-and-access-control.md#受限權限模擬與稽核軌跡-scoped-impersonation-audit-trail) · [零信任服務間網路（Zero-Trust Networking）](./hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking) · [閘道卸載模式（Gateway Offloading）](../backend/api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [服務網格（控制平面與資料平面）](../devops/containers-and-orchestration.md#服務網格控制平面與資料平面-service-mesh-control-plane-data-plane) · [過度代理權限（OWASP LLM06）](../ai-engineering/failure-modes-and-anti-patterns.md#過度代理權限owasp-llm06-excessive-agency-owasp-llm06) · [代理工具混淆代理人問題（Confused Deputy）](../ai-engineering/failure-modes-and-anti-patterns.md#代理工具混淆代理人問題confused-deputy-confused-deputy-in-agent-tooling)

---

## 交易授權與動態連結 (Transaction Authorization & Dynamic Linking)

將一次性加密授權證明（如 WebAuthn 挑戰值或簽章 OTP）直接與高風險交易的精確參數（受款人、金額、幣別與隨機數）綁定，防止擁有有效工作階段的攻擊者在使用者確認後竄改交易內容。

**Prompt 範例:**

```text
請為匯款功能實作動態連結交易授權：由伺服器端以 `SHA-256(transferId || payeeId || amountCents || currency || nonce)` 產生 WebAuthn 挑戰值、於授權畫面顯示完整交易摘要，並在執行前驗證簽章挑戰值與不可變待處理交易完全一致。
```

**標籤:** `security` `authentication` `payments`

**相關術語:** [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [WebAuthn 與通行密鑰（Passkeys）](./authentication-and-access-control.md#webauthn-與通行密鑰passkeys-webauthn-passkeys) · [Ed25519 數位簽章](./cryptography-and-secrets.md#ed25519-數位簽章-ed25519-digital-signatures)

---

## 裝置綁定工作階段憑證（DBSC） (Device-Bound Session Credentials (DBSC))

透過將短效工作階段 Cookie 與儲存在使用者裝置硬體安全模組中的非對稱金鑰對綁定，並於更新工作階段時驗證簽章持有證明，有效阻斷惡意軟體竊取 Cookie 後的異地重放。

**Prompt 範例:**

```text
請為短效工作階段 Cookie 實作裝置綁定工作階段憑證（DBSC）：登入時透過 `Sec-Session-Registration` 註冊客戶端裝置公鑰、核發 10 分鐘效期 Cookie，並要求 `/auth/session-refresh` 端點驗證簽章挑戰證明後才換發新 Cookie。
```

**標籤:** `security` `session-management` `authentication`

**相關術語:** [權杖綁定（DPoP）](./authentication-and-access-control.md#權杖綁定dpop-token-binding-dpop) · [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection) · [Cookie 前綴強化（`__Host-` 與 `__Secure-`）](./web-and-api-defense.md#cookie-前綴強化host--與-secure--cookie-prefixes-host--secure-) · [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [跨分頁狀態同步](../frontend/state-and-data-fetching.md#跨分頁狀態同步-cross-tab-state-synchronization)

---

## 嚴格 SAML 斷言與簽章驗證 (Strict SAML Assertion & Signature Validation)

針對企業級 SAML 單一登入防範 XML 簽章包裝（XSW）、註解截斷偽造與斷言重放：強制驗證 XML 結構、確認簽章涵蓋實際解析的 `<Assertion>` 或 `<Response>` 節點，並嚴格核對 `InResponseTo`、`Audience`、`Recipient`、`NotOnOrAfter` 與重放快取。

**Prompt 範例:**

```text
請強化 SAML 2.0 SP 回呼處理器：停用外部 XML 實體、以釘選的 IdP X.509 憑證驗證實際取出使用者身分之 `<Assertion>` 節點的 XMLDSig 簽章、拒絕含註解的 `NameID`、強制核對 `Audience`/`Recipient`/`NotOnOrAfter`，並將已使用的 Assertion ID 寫入 Redis 防重放。
```

**標籤:** `security` `sso` `authentication`

**相關術語:** [XXE（XML 外部實體注入）與十億笑聲攻擊](./failure-modes-and-anti-patterns.md#xxexml-外部實體注入與十億笑聲攻擊-xxe-xml-external-entity-billion-laughs) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection)
