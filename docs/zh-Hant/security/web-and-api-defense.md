---
title: "Web 與 API 防禦"
domain: security
topic: web-and-api-defense
lang: zh-Hant
tags:
  - security
  - web-and-api-defense
---

[← 返回詞彙表索引](../README.md) · [English](../../en/security/web-and-api-defense.md) | **繁體中文** | [日本語](../../ja/security/web-and-api-defense.md)

# Web 與 API 防禦

> **資訊安全** — 防範注入攻擊、越權存取、請求偽造與介面濫用的瀏覽器、HTTP 與 API 實戰防禦機制。

## 本頁術語

- [搭配 Nonce 的內容安全政策（CSP） (Content Security Policy (CSP) with Nonces)](#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces)
- [CSRF 防護與 SameSite Cookie (CSRF Protection & SameSite Cookies)](#csrf-防護與-samesite-cookie-csrf-protection-samesite-cookies)
- [SSRF 防護與對外連線白名單 (SSRF Prevention & Egress Allowlisting)](#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting)
- [BOLA／IDOR 越權存取防護 (BOLA / IDOR Prevention)](#bolaidor-越權存取防護-bola-idor-prevention)
- [大量指派防護（Mass Assignment Protection） (Mass Assignment Protection)](#大量指派防護mass-assignment-protection-mass-assignment-protection)
- [參數化查詢與 SQL 注入防禦 (Parameterized Queries & SQL Injection Defense)](#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense)
- [嚴格 CORS 來源白名單 (Strict CORS Origin Allowlisting)](#嚴格-cors-來源白名單-strict-cors-origin-allowlisting)
- [Webhook HMAC 簽章驗證與防重放 (Webhook HMAC Signature & Replay Protection)](#webhook-hmac-簽章驗證與防重放-webhook-hmac-signature-replay-protection)
- [HTTP 安全標頭強化 (HTTP Security Headers Hardening)](#http-安全標頭強化-http-security-headers-hardening)
- [情境感知輸出編碼與 HTML 淨化 (Context-Aware Output Encoding & HTML Sanitization)](#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization)
- [原型鏈汙染防禦（Prototype Pollution Defense） (Prototype Pollution Defense)](#原型鏈汙染防禦prototype-pollution-defense-prototype-pollution-defense)
- [路徑遍歷防護與路徑正規化 (Path Traversal Prevention & Canonicalization)](#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization)
- [GraphQL 查詢深度與複雜度限制 (GraphQL Depth & Complexity Limiting)](#graphql-查詢深度與複雜度限制-graphql-depth-complexity-limiting)
- [開放重新導向防護（Open Redirect Prevention） (Open Redirect Prevention)](#開放重新導向防護open-redirect-prevention-open-redirect-prevention)
- [HTTP 請求走私防禦（Request Smuggling Mitigation） (HTTP Request Smuggling Mitigation)](#http-請求走私防禦request-smuggling-mitigation-http-request-smuggling-mitigation)
- [帳號列舉防禦（Account Enumeration Defense） (Account Enumeration Defense)](#帳號列舉防禦account-enumeration-defense-account-enumeration-defense)
- [安全檔案上傳驗證與沙箱隔離 (Secure File Upload Validation & Sandboxing)](#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing)
- [子資源完整性（SRI） (Subresource Integrity (SRI))](#子資源完整性sri-subresource-integrity-sri)

---

## 搭配 Nonce 的內容安全政策（CSP） (Content Security Policy (CSP) with Nonces)

透過 HTTP 回應標頭限制瀏覽器可執行的腳本與載入來源，並使用每次請求動態產生的加密 Nonce 取代 `unsafe-inline`，有效阻斷 XSS 攻擊。

**Prompt 範例:**

```text
請實作嚴格的 Nonce 型內容安全政策（CSP）中介軟體：每次請求產生 128 位元 base64 Nonce、設定 `script-src 'strict-dynamic' 'nonce-<val>'`、禁用 `unsafe-inline` 與 `unsafe-eval`、設定 `object-src 'none'` 與 `frame-ancestors 'none'`，並將 Nonce 注入 SSR `<script>` 標籤。
```

**標籤:** `security` `web` `xss`

**相關術語:** [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening) · [子資源完整性（SRI）](./web-and-api-defense.md#子資源完整性sri-subresource-integrity-sri) · [水合](../frontend/rendering-and-architecture.md#水合-hydration) · [第三方腳本主執行緒劫持與前端單點故障（Frontend SPOF）](../frontend/failure-modes-and-anti-patterns.md#第三方腳本主執行緒劫持與前端單點故障frontend-spof-third-party-script-main-thread-hijacking-frontend-spof)

---

## CSRF 防護與 SameSite Cookie (CSRF Protection & SameSite Cookies)

結合 `SameSite=Lax` 或 `Strict` Cookie、Origin／Fetch Metadata 標頭驗證與工作階段綁定的同步權杖，防範跨站請求偽造（CSRF）對狀態變更端點的攻擊。

**Prompt 範例:**

```text
請為所有狀態變更路由（`POST`、`PUT`、`PATCH`、`DELETE`）加上 CSRF 防護：核對 `Sec-Fetch-Site` 與 `Origin` 白名單、工作階段 Cookie 強制設定 `SameSite=Lax`，並驗證綁定至當前工作階段的 HMAC 簽章 CSRF 同步權杖。
```

**標籤:** `security` `web` `cookies`

**相關術語:** [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection) · [嚴格 CORS 來源白名單](./web-and-api-defense.md#嚴格-cors-來源白名單-strict-cors-origin-allowlisting) · [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening)

---

## SSRF 防護與對外連線白名單 (SSRF Prevention & Egress Allowlisting)

透過限制使用者提供網址僅能使用 HTTPS、連線前解析並封鎖內網／雲端中繼資料 IP 區段，以及禁止未驗證重新導向，防範伺服器端請求偽造（SSRF）。

**Prompt 範例:**

```text
請強化 Webhook 派送與網址預覽擷取器的 SSRF 防護：僅允許 `https://`，連線前解析 DNS 並拒絕迴路（`127.0.0.0/8`、`::1`）、RFC 1918 私有網段與雲端中繼資料 IP（`169.254.169.254`），鎖定已解析 IP 防範 DNS 重綁定，並重新驗證每次重新導向。
```

**標籤:** `security` `api` `network`

**相關術語:** [Webhook HMAC 簽章驗證與防重放](./web-and-api-defense.md#webhook-hmac-簽章驗證與防重放-webhook-hmac-signature-replay-protection) · [開放重新導向防護（Open Redirect Prevention）](./web-and-api-defense.md#開放重新導向防護open-redirect-prevention-open-redirect-prevention) · [間接提示注入](../ai-engineering/evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection)

---

## BOLA／IDOR 越權存取防護 (BOLA / IDOR Prevention)

在每次物件查詢與操作時皆強制以已驗證身分的擁有權或租戶範圍作為條件，絕不單憑客戶端傳入的資源 ID 直接存取，以防範物件層級授權失效（BOLA／IDOR）。

**Prompt 範例:**

```text
請消除 `/v1/invoices/:id` 與 `/v1/projects/:id` 的 BOLA／IDOR 風險：所有查詢必須帶入 `WHERE id = $1 AND tenant_id = $2`（取自 `req.auth.tenantId`），改用 UUIDv7 取代遞增整數 ID，存取他租戶資源時統一回傳 404 以避免暴露存在性。
```

**標籤:** `security` `api` `authorization`

**相關術語:** [多租戶隔離](./authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [資料列層級安全性（RLS）](./authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [權威伺服器架構](../game-dev/networking.md#權威伺服器架構-authoritative-server-architecture)

---

## 大量指派防護（Mass Assignment Protection） (Mass Assignment Protection)

透過嚴格的結構描述白名單（DTO）過濾輸入欄位，避免直接將請求本文傳入 ORM 更新方法而讓攻擊者竄改 `role`、`isAdmin` 或 `tenantId` 等敏感屬性。

**Prompt 範例:**

```text
請為 `PATCH /v1/users/me` 加上大量指派防護（Mass Assignment Protection）：使用嚴格的 Zod schema（`z.object({ displayName, timezone }).strict()`）驗證請求本文，更新 ORM 時明確挑選允許欄位並拒絕未定義屬性。
```

**標籤:** `security` `api` `validation`

**相關術語:** [BOLA／IDOR 越權存取防護](./web-and-api-defense.md#bolaidor-越權存取防護-bola-idor-prevention) · [原型鏈汙染防禦（Prototype Pollution Defense）](./web-and-api-defense.md#原型鏈汙染防禦prototype-pollution-defense-prototype-pollution-defense) · [契約優先 API 設計](../backend/api-design.md#契約優先-api-設計-contract-first-api-design)

---

## 參數化查詢與 SQL 注入防禦 (Parameterized Queries & SQL Injection Defense)

使用綁定參數嚴格分離 SQL 語法結構與不可信資料，並對動態排序欄位（`ORDER BY`）套用明確白名單，徹底根除 SQL 注入漏洞。

**Prompt 範例:**

```text
請稽核 `src/repositories/` 中的所有原生 SQL 查詢：將字串拼接的過濾條件全數改為參數化查詢（`$1`、`$2`），並針對動態 `sortBy` 與 `sortDir` 參數建立明確的欄位白名單 `Map` 驗證。
```

**標籤:** `security` `database` `injection`

**相關術語:** [資料列層級安全性（RLS）](./authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [結構化查詢篩選與排序](../backend/api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting)

---

## 嚴格 CORS 來源白名單 (Strict CORS Origin Allowlisting)

以精確比對的受信任來源清單驗證 `Origin` 標頭，絕不直接反射任意請求來源或將萬用字元搭配憑證傳送，防止跨來源敏感資料遭竊取。

**Prompt 範例:**

```text
請修正 CORS 中介軟體以落實嚴格來源白名單（Strict CORS Origin Allowlisting）：以精確字串比對 `req.headers.origin` 是否在 `ALLOWED_ORIGINS` 中，絕不反射未知來源或 `null`，加上 `Vary: Origin`，且僅對明確信任的第一方來源啟用 `credentials: true`。
```

**標籤:** `security` `web` `api`

**相關術語:** [CSRF 防護與 SameSite Cookie](./web-and-api-defense.md#csrf-防護與-samesite-cookie-csrf-protection-samesite-cookies) · [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening)

---

## Webhook HMAC 簽章驗證與防重放 (Webhook HMAC Signature & Replay Protection)

使用未經解析的原始請求本文與時間戳標頭計算 HMAC-SHA256，以常數時間比對簽章，並拒絕過期時間戳或重複事件 ID，確保 Webhook 來源真實且無法重放。

**Prompt 範例:**

```text
請強化 `POST /webhooks/payments` 的 Webhook 簽章與防重放機制：在 JSON 解析前保留原始 Buffer，使用 `crypto.timingSafeEqual` 驗證 `HMAC-SHA256(secret, timestamp + '.' + rawBody)`，拒絕超過 5 分鐘的時間戳並對事件 ID 去重。
```

**標籤:** `security` `api` `webhooks`

**相關術語:** [Webhook](../backend/api-design.md#webhook) · [冪等性](../backend/api-design.md#冪等性-idempotency) · [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting)

---

## HTTP 安全標頭強化 (HTTP Security Headers Hardening)

設定 `Strict-Transport-Security`、`X-Content-Type-Options: nosniff`、`Referrer-Policy`、`Permissions-Policy` 與 `Cross-Origin-Opener-Policy` 等防禦標頭，防止降級攻擊、MIME 嗅探與點擊劫持。

**Prompt 範例:**

```text
請新增安全標頭中介軟體，統一套用 `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`、`X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`Cross-Origin-Opener-Policy: same-origin` 與最小化 `Permissions-Policy`。
```

**標籤:** `security` `web` `headers`

**相關術語:** [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [嚴格 CORS 來源白名單](./web-and-api-defense.md#嚴格-cors-來源白名單-strict-cors-origin-allowlisting) · [子資源完整性（SRI）](./web-and-api-defense.md#子資源完整性sri-subresource-integrity-sri)

---

## 情境感知輸出編碼與 HTML 淨化 (Context-Aware Output Encoding & HTML Sanitization)

依據實際輸出情境（HTML 內容、屬性、URL、JS）執行對應編碼，並透過 DOMPurify 等嚴格白名單解析器淨化富文本 HTML，根除儲存型與 DOM 型 XSS。

**Prompt 範例:**

```text
請移除 Markdown 預覽中未過濾的 `dangerouslySetInnerHTML`，改用設定明確標籤與屬性白名單的 DOMPurify 進行嚴格 HTML 淨化，封鎖 `javascript:` 與 `data:` 協定網址，並為連結強制加上 `rel="noopener noreferrer"`。
```

**標籤:** `security` `web` `xss`

**相關術語:** [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [參數化查詢與 SQL 注入防禦](./web-and-api-defense.md#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense) · [結構描述驅動表單驗證](../frontend/state-and-data-fetching.md#結構描述驅動表單驗證-schema-driven-form-validation) · [間接提示注入](../ai-engineering/evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection)

---

## 原型鏈汙染防禦（Prototype Pollution Defense） (Prototype Pollution Defense)

防止攻擊者在 JavaScript 深層物件合併或動態屬性指派時注入 `__proto__`、`constructor` 或 `prototype` 鍵值，避免全域物件遭竄改進而引發權限繞過或遠端程式執行。

**Prompt 範例:**

```text
請強化 `deepMerge` 與設定檔修補工具的原型鏈汙染防禦（Prototype Pollution Defense）：在每一層巢狀結構中拒絕 `__proto__`、`constructor` 與 `prototype` 鍵，動態查表改用 `Object.create(null)`，且僅遍歷 `Object.hasOwn` 屬性。
```

**標籤:** `security` `javascript` `api`

**相關術語:** [大量指派防護（Mass Assignment Protection）](./web-and-api-defense.md#大量指派防護mass-assignment-protection-mass-assignment-protection) · [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization)

---

## 路徑遍歷防護與路徑正規化 (Path Traversal Prevention & Canonicalization)

使用 `path.resolve` 或 `realpath` 解析並正規化最終檔案路徑，再嚴格驗證其位於預期的基準目錄之內，阻斷 `../` 跳脫與符號連結越權讀取攻擊。

**Prompt 範例:**

```text
請強化匯出檔案下載處理器的路徑遍歷防護（Path Traversal Prevention）：由伺服器端產生儲存鍵名（絕不直接使用使用者檔名），以 `fs.realpathSync` 正規化路徑，並在開檔前斷言 `resolvedPath.startsWith(baseDir + path.sep)`。
```

**標籤:** `security` `filesystem` `api`

**相關術語:** [安全檔案上傳驗證與沙箱隔離](./web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [BOLA／IDOR 越權存取防護](./web-and-api-defense.md#bolaidor-越權存取防護-bola-idor-prevention) · [沙盒／虛擬檔案系統測試](../testing/test-doubles-and-isolation.md#沙盒虛擬檔案系統測試-sandboxed-virtual-filesystem-testing)

---

## GraphQL 查詢深度與複雜度限制 (GraphQL Depth & Complexity Limiting)

在執行 GraphQL 查詢前強制限制最大巢狀深度、欄位權重複雜度預算與別名數量，並搭配持久化查詢白名單，防止攻擊者以單一惡意查詢耗盡資料庫資源。

**Prompt 範例:**

```text
請在 GraphQL 執行前加入防護外掛：限制最大查詢深度為 6、設定單次查詢複雜度預算上限 500 點、批次操作上限 5 筆、正式環境關閉 Schema Introspection，並支援持久化查詢（Persisted Queries）白名單。
```

**標籤:** `security` `graphql` `api`

**相關術語:** [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [BOLA／IDOR 越權存取防護](./web-and-api-defense.md#bolaidor-越權存取防護-bola-idor-prevention) · [DataLoader 批次載入](../backend/api-design.md#dataloader-批次載入-dataloader-batching) · [無界回應集合與負載放大](../backend/api-design.md#無界回應集合與負載放大-unbounded-collection-payload-amplification)

---

## 開放重新導向防護（Open Redirect Prevention） (Open Redirect Prevention)

限制登入後的 `returnUrl` 或 `next` 跳轉參數僅能為已驗證的相對路徑（拒絕 `//evil.com` 與外部協定前綴）或精確主機白名單，防止釣魚跳轉與權杖外洩鏈。

**Prompt 範例:**

```text
請強化 `/auth/callback` 中 `next` 查詢參數的開放重新導向防護（Open Redirect Prevention）：僅允許以單一 `/` 開頭的相對路徑（拒絕 `//`、`\` 與 `https:` 等協定前綴），驗證失敗時一律安全導回 `/dashboard`。
```

**標籤:** `security` `web` `authentication`

**相關術語:** [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange)

---

## HTTP 請求走私防禦（Request Smuggling Mitigation） (HTTP Request Smuggling Mitigation)

透過端對端 HTTP/2 或嚴格拒絕同時包含 `Content-Length` 與 `Transfer-Encoding` 的模糊請求，消除反向代理與後端伺服器之間的封包邊界解析不一致問題。

**Prompt 範例:**

```text
請強化反向代理與 Node.js HTTP 伺服器的請求走私防禦（HTTP Request Smuggling Mitigation）：啟用嚴格標頭解析（`insecureHTTPParser: false`）、直接拒絕同時帶有 `Content-Length` 與 `Transfer-Encoding` 或重複 `Content-Length` 的請求，並停用不可信上游的 HTTP/1.1 連線重用。
```

**標籤:** `security` `http` `reverse-proxy`

**相關術語:** [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening) · [嚴格 CORS 來源白名單](./web-and-api-defense.md#嚴格-cors-來源白名單-strict-cors-origin-allowlisting)

---

## 帳號列舉防禦（Account Enumeration Defense） (Account Enumeration Defense)

在登入、註冊與忘記密碼端點回傳一致的狀態碼、通用錯誤訊息與均衡的回應時間，防止攻擊者探測特定電子郵件是否已於系統註冊。

**Prompt 範例:**

```text
請消除 `POST /auth/login` 與 `POST /auth/forgot-password` 的帳號列舉漏洞（Account Enumeration Defense）：統一回傳通用訊息、查無使用者時仍執行虛擬密碼雜湊驗證以拉齊回應時間，並加上依 IP 與帳號識別碼的速率限制。
```

**標籤:** `security` `authentication` `api`

**相關術語:** [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [進階升級驗證（Step-Up Authentication）](./authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication)

---

## 安全檔案上傳驗證與沙箱隔離 (Secure File Upload Validation & Sandboxing)

以檔案魔數（Magic Bytes）而非副檔名或 MIME 標頭驗證類型、強制限制檔案大小、重新編碼圖片以剝離夾帶載荷與 EXIF，並從獨立無 Cookie 沙箱網域搭配 `Content-Disposition: attachment` 提供下載。

**Prompt 範例:**

```text
請強化頭像與附件上傳流程：串流限制最大 5 MB、透過檔案魔數驗證白名單（`image/png`、`image/jpeg`、`image/webp`）、使用 `sharp` 重新編碼以移除 EXIF 與複合檔載荷、以隨機 UUID 命名儲存，並從獨立的無 Cookie CDN 網域提供檔案。
```

**標籤:** `security` `web` `storage`

**相關術語:** [路徑遍歷防護與路徑正規化](./web-and-api-defense.md#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization) · [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [常數記憶體串流 I/O](../backend/concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io)

---

## 子資源完整性（SRI） (Subresource Integrity (SRI))

為外部 CDN 載入的 `<script>` 與 `<link>` 資源加上 SHA-384／SHA-512 `integrity` 雜湊值與 `crossorigin="anonymous"`，一旦 CDN 遭竄改時瀏覽器會立即拒絶執行。

**Prompt 範例:**

```text
請設定建置流程為所有外部 CDN 的 `<script>` 與樣式表 `<link>` 標籤自動產生 SHA-384 子資源完整性（SRI）`integrity` 屬性與 `crossorigin="anonymous"`，並加入 CI 檢查拒絕缺少 SRI 的外部資源。
```

**標籤:** `security` `web` `supply-chain`

**相關術語:** [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening) · [資源提示](../frontend/performance.md#資源提示-resource-hints) · [第三方腳本主執行緒劫持與前端單點故障（Frontend SPOF）](../frontend/failure-modes-and-anti-patterns.md#第三方腳本主執行緒劫持與前端單點故障frontend-spof-third-party-script-main-thread-hijacking-frontend-spof)
