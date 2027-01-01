---
title: "安全失效模式與反模式"
domain: security
topic: failure-modes-and-anti-patterns
lang: zh-Hant
tags:
  - security
  - failure-modes-and-anti-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/security/failure-modes-and-anti-patterns.md) | **繁體中文** | [日本語](../../ja/security/failure-modes-and-anti-patterns.md)

# 安全失效模式與反模式

> **資訊安全** — 在正式環境系統中容易破壞信任邊界的細微安全邊緣案例、攻擊類型與常見實作反模式。

## 本頁術語

- [困惑代理人問題（Confused Deputy Problem） (Confused Deputy Problem)](#困惑代理人問題confused-deputy-problem-confused-deputy-problem)
- [TOCTOU（檢查與使用時間差）競態條件 (TOCTOU (Time-of-Check to Time-of-Use) Race Condition)](#toctou檢查與使用時間差競態條件-toctou-time-of-check-to-time-of-use-race-condition)
- [JWT 演算法混淆（`alg: none` 與金鑰混淆） (JWT Algorithm Confusion (`alg: none` & Key Confusion))](#jwt-演算法混淆alg-none-與金鑰混淆-jwt-algorithm-confusion-alg-none-key-confusion)
- [填充預言攻擊（Padding Oracle Attack） (Padding Oracle Attack)](#填充預言攻擊padding-oracle-attack-padding-oracle-attack)
- [二階注入（Second-Order Injection） (Second-Order Injection)](#二階注入second-order-injection-second-order-injection)
- [NoSQL 與 ORM 運算子注入 (NoSQL & ORM Operator Injection)](#nosql-與-orm-運算子注入-nosql-orm-operator-injection)
- [作業系統指令注入與參數注入 (OS Command Injection & Argument Injection)](#作業系統指令注入與參數注入-os-command-injection-argument-injection)
- [伺服器端模板注入（SSTI） (Server-Side Template Injection (SSTI))](#伺服器端模板注入ssti-server-side-template-injection-ssti)
- [XXE（XML 外部實體注入）與十億笑聲攻擊 (XXE (XML External Entity) & Billion Laughs)](#xxexml-外部實體注入與十億笑聲攻擊-xxe-xml-external-entity-billion-laughs)
- [Zip Slip 路徑穿越與解壓縮炸彈 (Zip Slip & Decompression Bombs)](#zip-slip-路徑穿越與解壓縮炸彈-zip-slip-decompression-bombs)
- [Unicode 正規化與同形字繞過 (Unicode Normalization & Homograph Bypass)](#unicode-正規化與同形字繞過-unicode-normalization-homograph-bypass)
- [Web 快取投毒與快取欺騙 (Web Cache Poisoning & Cache Deception)](#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception)
- [HTTP Host 標頭注入 (HTTP Host Header Injection)](#http-host-標頭注入-http-host-header-injection)
- [代理標頭 IP 偽造（盲信 `X-Forwarded-For`） (Proxy Header Spoofing (`X-Forwarded-For` Trust))](#代理標頭-ip-偽造盲信-x-forwarded-for-proxy-header-spoofing-x-forwarded-for-trust)
- [DOM 覆寫攻擊（DOM Clobbering） (DOM Clobbering)](#dom-覆寫攻擊dom-clobbering-dom-clobbering)
- [不安全的 `postMessage` 來源驗證 (Insecure `postMessage` Origin Handling)](#不安全的-postmessage-來源驗證-insecure-postmessage-origin-handling)
- [OAuth 混淆攻擊（Mix-Up）與登入 CSRF (OAuth Mix-Up & Login CSRF)](#oauth-混淆攻擊mix-up與登入-csrf-oauth-mix-up-login-csrf)
- [功能層級授權失效（BFLA） (Broken Function Level Authorization (BFLA))](#功能層級授權失效bfla-broken-function-level-authorization-bfla)
- [建置產物與映像層密鑰外洩 (Secrets Leakage in Client Bundles & Image Layers)](#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers)
- [子網域接管（懸空 DNS 紀錄） (Subdomain Takeover (Dangling DNS))](#子網域接管懸空-dns-紀錄-subdomain-takeover-dangling-dns)
- [JWT 標頭參數注入（`jku`、`kid`、`jwk`） (JWT Header Parameter Injection (`jku`, `kid`, `jwk`))](#jwt-標頭參數注入jkukidjwk-jwt-header-parameter-injection-jku-kid-jwk)
- [客戶端不同步攻擊（CSD）與暫停式不同步 (Client-Side Desync (CSD) & Pause-Based Desync)](#客戶端不同步攻擊csd與暫停式不同步-client-side-desync-csd-pause-based-desync)
- [單封包超限競爭條件 (Single-Packet Limit-Overrun Race Condition)](#單封包超限競爭條件-single-packet-limit-overrun-race-condition)
- [GraphQL 別名與批次查詢繞過限流 (GraphQL Alias & Query Batching Rate-Limit Bypass)](#graphql-別名與批次查詢繞過限流-graphql-alias-query-batching-rate-limit-bypass)
- [跨站側通道資訊洩漏（XS-Leaks） (Cross-Site Leaks (XS-Leaks))](#跨站側通道資訊洩漏xs-leaks-cross-site-leaks-xs-leaks)
- [DNS 重綁定與檢查期 IP 繞過 (DNS Rebinding & Time-of-Check IP Bypass)](#dns-重綁定與檢查期-ip-繞過-dns-rebinding-time-of-check-ip-bypass)

---

## 困惑代理人問題（Confused Deputy Problem） (Confused Deputy Problem)

一種權限濫用失效模式：低權限呼叫者誘騙高權限服務以其自身的環境權限去操作目標資源，藉此繞過呼叫者原本不具備的存取限制。

**Prompt 範例:**

```text
請稽核跨帳號 AWS STS 角色假設與內部計費背景工作是否存在困惑代理人問題（Confused Deputy Problem）：在所有 `AssumeRole` 信任政策中強制要求綁定租戶且不可預測的 `ExternalId`，並傳遞呼叫者的限縮身分權杖，避免以共用的超級服務帳號代為執行。
```

**標籤:** `security` `authorization` `anti-pattern`

**相關術語:** [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [多租戶隔離](./authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [最小權限原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [BOLA／IDOR 越權存取防護](./web-and-api-defense.md#bolaidor-越權存取防護-bola-idor-prevention) · [代理工具混淆代理人問題（Confused Deputy）](../ai-engineering/failure-modes-and-anti-patterns.md#代理工具混淆代理人問題confused-deputy-confused-deputy-in-agent-tooling)

---

## TOCTOU（檢查與使用時間差）競態條件 (TOCTOU (Time-of-Check to Time-of-Use) Race Condition)

安全檢查（如餘額、配額、權限或檔案路徑驗證）與後續狀態變更操作之間不具原子性，導致並行請求或符號連結抽換得以在時間差內繞過防護。

**Prompt 範例:**

```text
請消除優惠券兌換與錢包轉帳中的 TOCTOU 競態條件：將先 `SELECT` 檢查再 `UPDATE` 改寫為單一原子條件更新（`UPDATE wallets SET balance = balance - $1 WHERE id = $2 AND balance >= $1 RETURNING balance`）；檔案操作則改用 `O_NOFOLLOW` 直接開啟控制代碼，避免先 `stat()` 再 `open()`。
```

**標籤:** `security` `concurrency` `edge-case`

**相關術語:** [悲觀鎖（FOR UPDATE / SKIP LOCKED）](../backend/database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [樂觀鎖](../backend/database-modeling.md#樂觀鎖-optimistic-locking) · [路徑遍歷防護與路徑正規化](./web-and-api-defense.md#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization) · [冪等性](../backend/api-design.md#冪等性-idempotency) · [寫入偏斜異常（Write Skew）](../backend/database-modeling.md#寫入偏斜異常write-skew-write-skew-anomaly) · [確定性併發測試](../testing/reliability-and-test-quality.md#確定性併發測試-deterministic-concurrency-testing)

---

## JWT 演算法混淆（`alg: none` 與金鑰混淆） (JWT Algorithm Confusion (`alg: none` & Key Confusion))

伺服器輕信攻擊者可操控的 JWT `alg` 標頭而導致的驗簽失效，使攻擊者得以透過 `alg: none` 偽造無簽章權杖，或拿伺服器公開金鑰當作 HS256 對稱密鑰來偽造簽章。

**Prompt 範例:**

```text
請強化 JWT 驗證中介軟體以防範 JWT 演算法混淆：呼叫 `jwtVerify` 時明確傳入 `algorithms: ['EdDSA']`（或 `['RS256']`）白名單、拒絕 `alg: none` 無簽章權杖，並嚴格區分金鑰型別，確保非對稱公鑰絕不會被對稱 HMAC 驗簽器接受。
```

**標籤:** `security` `jwt` `failure-mode`

**相關術語:** [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [Ed25519 數位簽章](./cryptography-and-secrets.md#ed25519-數位簽章-ed25519-digital-signatures) · [HSM／KMS 託管非對稱簽章](./cryptography-and-secrets.md#hsmkms-託管非對稱簽章-hsm-kms-backed-asymmetric-signing)

---

## 填充預言攻擊（Padding Oracle Attack） (Padding Oracle Attack)

一種密碼學側通道失效模式：系統透過不同的錯誤訊息、狀態碼或回應時間洩漏區塊加密（如 AES-CBC 的 PKCS#7）填充是否合法，讓攻擊者無須金鑰即可逐位元組解密或偽造密文。

**Prompt 範例:**

```text
請消除舊版權杖解密工具中的填充預言漏洞：將未經認證的 `AES-256-CBC` 遷移至 `AES-256-GCM`（AEAD），解密時先驗證認證標籤再處理明文，並在所有解密失敗情境下回傳一致的通用 `400 Invalid token` 與相近耗時。
```

**標籤:** `security` `cryptography` `side-channel`

**相關術語:** [驗證加密（AEAD）](./cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead) · [常數時間比對（Constant-Time Comparison）](./cryptography-and-secrets.md#常數時間比對constant-time-comparison-constant-time-comparison) · [Nonce 唯一性與防重用](./cryptography-and-secrets.md#nonce-唯一性與防重用-nonce-uniqueness-reuse-prevention)

---

## 二階注入（Second-Order Injection） (Second-Order Injection)

一種隱蔽的注入邊緣案例：不可信輸入在寫入資料庫時雖經安全參數化處理，但後續被背景任務或報表功能讀回並誤當成「可信內部資料」，直接拼接進動態 SQL、Shell 指令或 HTML 郵件而觸發注入。

**Prompt 範例:**

```text
請稽核背景報表產生器與管理員匯出任務是否存在二階注入（Second-Order Injection）：將從資料庫讀取的 `users.display_name` 與 `orgs.slug` 在每個輸出端點都視為不可信資料，動態報表查詢一律使用參數化查詢，寫入定期摘要郵件前強制執行情境感知 HTML 編碼。
```

**標籤:** `security` `injection` `edge-case`

**相關術語:** [參數化查詢與 SQL 注入防禦](./web-and-api-defense.md#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense) · [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [縱深防禦（Defense in Depth）](./hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth) · [間接提示注入](../ai-engineering/evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection)

---

## NoSQL 與 ORM 運算子注入 (NoSQL & ORM Operator Injection)

將未經型別驗證的請求 JSON 物件或查詢字串（如 MongoDB 的 `{ "$ne": null }` 或 ORM 巢狀篩選運算子）直接傳入查詢建構器，導致身分驗證被繞過或洩漏未授權資料。

**Prompt 範例:**

```text
請修復 `POST /auth/login` 與 `GET /api/orders` 的 NoSQL 與 ORM 運算子注入風險：以嚴格的 Zod 基本型別綱要（使用 `z.string()` 而非 `z.any()`）驗證所有輸入、拒絕以 `$` 開頭或含 `.` 的鍵名，並在呼叫 ORM 前將查詢條件映射至明確的純量欄位白名單。
```

**標籤:** `security` `injection` `database`

**相關術語:** [參數化查詢與 SQL 注入防禦](./web-and-api-defense.md#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense) · [大量指派防護（Mass Assignment Protection）](./web-and-api-defense.md#大量指派防護mass-assignment-protection-mass-assignment-protection) · [原型鏈汙染防禦（Prototype Pollution Defense）](./web-and-api-defense.md#原型鏈汙染防禦prototype-pollution-defense-prototype-pollution-defense) · [結構化查詢篩選與排序](../backend/api-design.md#結構化查詢篩選與排序-structured-query-filtering-sorting) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation)

---

## 作業系統指令注入與參數注入 (OS Command Injection & Argument Injection)

透過 Shell（如 `exec`、`shell: true`、`sh -c`）拼接使用者輸入來執行子程序，或未過濾以 `-` 開頭的使用者字串而被底層執行檔誤判為危險旗標（如 `git --upload-pack=...`）的反模式。

**Prompt 範例:**

```text
請消除媒體轉檔與 Git 輔助工具中的作業系統指令注入與參數注入：將 `child_process.exec` 改為 `shell: false` 的 `execFile` 並傳入明確的參數陣列，在使用者提供的檔名或 ref 前加上 `--` 選項終止符，並拒絕以 `-` 開頭的輸入。
```

**標籤:** `security` `injection` `anti-pattern`

**相關術語:** [參數化查詢與 SQL 注入防禦](./web-and-api-defense.md#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](./hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [路徑遍歷防護與路徑正規化](./web-and-api-defense.md#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization) · [無發行版極簡映像檔](../devops/containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [工具執行沙箱隔離](../ai-engineering/agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [不當輸出處理防禦（OWASP LLM05）](../ai-engineering/evaluation-and-guardrails.md#不當輸出處理防禦owasp-llm05-improper-output-handling-defense)

---

## 伺服器端模板注入（SSTI） (Server-Side Template Injection (SSTI))

將不可信的使用者輸入直接拼接進伺服器端模板原始碼（如 Jinja2、Handlebars、EJS、Pug、Twig）再進行編譯，而非以資料上下文傳入的嚴重反模式，經常導致遠端程式碼執行（RCE）。

**Prompt 範例:**

```text
請消除可自訂發票郵件算繪器中的伺服器端模板注入（SSTI）：切勿在編譯前將使用者文字拼接進模板字串，所有使用者欄位皆須以模板變數上下文傳入；若允許使用者自訂模板，請改用無邏輯模板引擎（Mustache／Liquid）並搭配嚴格的屬性白名單。
```

**標籤:** `security` `injection` `web`

**相關術語:** [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](./hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [二階注入（Second-Order Injection）](./failure-modes-and-anti-patterns.md#二階注入second-order-injection-second-order-injection)

---

## XXE（XML 外部實體注入）與十億笑聲攻擊 (XXE (XML External Entity) & Billion Laughs)

XML、SVG、SAML 或 Office 文件解析器預設啟用 DTD 處理或外部實體解析所導致的失效模式，使攻擊者得以讀取本機檔案、發動 SSRF，或透過指數級實體展開（Billion Laughs）耗盡記憶體。

**Prompt 範例:**

```text
請強化 SAML 斷言與 SVG 上傳解析器以防範 XXE 與十億笑聲攻擊：明確停用 DTD 宣告（`disallow-doctype-decl`）、外部一般／參數實體與 XInclude，並在解析前強制設定最大節點數與檔案位元組上限。
```

**標籤:** `security` `parsing` `denial-of-service`

**相關術語:** [安全檔案上傳驗證與沙箱隔離](./web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [安全反序列化與格式強化](./hardening-and-supply-chain.md#安全反序列化與格式強化-safe-deserialization-format-hardening) · [性質導向測試（PBT）](../testing/boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt)

---

## Zip Slip 路徑穿越與解壓縮炸彈 (Zip Slip & Decompression Bombs)

壓縮檔解壓縮時的兩類典型失效模式：惡意 `.zip`／`.tar` 條目內含 `../` 路徑或符號連結而覆寫目標目錄外任意檔案（Zip Slip），或以極小壓縮檔展開數 GB 資料耗盡磁碟與記憶體（解壓縮炸彈）。

**Prompt 範例:**

```text
請強化壓縮檔匯入解壓縮器以防範 Zip Slip 與解壓縮炸彈：先將每個條目的目標路徑正規化並驗證其嚴格位於解壓縮根目錄內、拒絕符號連結與硬連結，並在串流解壓時強制限制解壓後總位元組數、檔案數量與壓縮比上限。
```

**標籤:** `security` `filesystem` `denial-of-service`

**相關術語:** [路徑遍歷防護與路徑正規化](./web-and-api-defense.md#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization) · [安全檔案上傳驗證與沙箱隔離](./web-and-api-defense.md#安全檔案上傳驗證與沙箱隔離-secure-file-upload-validation-sandboxing) · [安全反序列化與格式強化](./hardening-and-supply-chain.md#安全反序列化與格式強化-safe-deserialization-format-hardening) · [常數記憶體串流 I/O](../backend/concurrency-resilience.md#常數記憶體串流-io-constant-memory-streaming-io) · [非 Root 容器執行身分](../devops/containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [隔離檢疫模式（Quarantine Pattern）](../backend/system-architecture.md#隔離檢疫模式quarantine-pattern-quarantine-pattern)

---

## Unicode 正規化與同形字繞過 (Unicode Normalization & Homograph Bypass)

驗證順序錯誤所引發的邊緣案例：白名單、清理器或唯一性檢查在 Unicode 正規化（NFKC／NFC）與大小寫摺疊之前執行，讓攻擊者得以透過全形字元、同形異義字或特殊碼位繞過檢查，並在下游正規化為危險 ASCII 字元。

**Prompt 範例:**

```text
請修復使用者名稱註冊與網址／路徑驗證中的 Unicode 正規化繞過問題：在執行安全檢查或唯一性查詢前，先對輸入進行 NFC（識別碼採用 NFKC）正規化與大小寫摺疊，並拒絕混合字體同形字及雙向文字覆寫控制字元（`U+202E`）。
```

**標籤:** `security` `validation` `edge-case`

**相關術語:** [路徑遍歷防護與路徑正規化](./web-and-api-defense.md#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization) · [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [帳號列舉防禦（Account Enumeration Defense）](./web-and-api-defense.md#帳號列舉防禦account-enumeration-defense-account-enumeration-defense) · [Unicode 與語系邊界測試](../testing/failure-modes-and-anti-patterns.md#unicode-與語系邊界測試-unicode-locale-edge-case-testing) · [RTL 與雙向文字排版破版](../ui-ux/failure-modes-and-anti-patterns.md#rtl-與雙向文字排版破版-rtl-bidirectional-bidi-layout-breakage)

---

## Web 快取投毒與快取欺騙 (Web Cache Poisoning & Cache Deception)

CDN 與反向代理層的失效模式：快取投毒利用未納入快取鍵的標頭（如 `X-Forwarded-Host`）將惡意回應寫入共享快取；快取欺騙則誘使 CDN 依副檔名規則快取 `/account/nonexistent.css` 等已驗證的私密回應。

**Prompt 範例:**

```text
請針對 Web 快取投毒與快取欺騙強化 CDN 與源站回應：所有已驗證回應強制加上 `Cache-Control: private, no-store`，剝離或以 `Vary` 將會影響回應的代理標頭納入快取鍵，並對動態路由上未預期的尾端路徑片段直接回傳 404。
```

**標籤:** `security` `caching` `web`

**相關術語:** [HTTP 安全標頭強化](./web-and-api-defense.md#http-安全標頭強化-http-security-headers-hardening) · [HTTP 請求走私防禦（Request Smuggling Mitigation）](./web-and-api-defense.md#http-請求走私防禦request-smuggling-mitigation-http-request-smuggling-mitigation) · [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading)

---

## HTTP Host 標頭注入 (HTTP Host Header Injection)

直接取用不可信的請求 `Host` 或 `X-Forwarded-Host` 標頭來組合絕對網址（如重設密碼連結、魔法登入信件或 OAuth 回呼網址）的反模式，使攻擊者能將重設權杖導向惡意網域。

**Prompt 範例:**

```text
請消除重設密碼與邀請信件產生器中的 HTTP Host 標頭注入風險：一律改從伺服器端設定的 `APP_PUBLIC_ORIGIN` 環境變數組建基底網址，禁止使用 `req.headers.host` 或 `x-forwarded-host`，並在反向代理層設定嚴格的 `Host` 標頭白名單。
```

**標籤:** `security` `web` `anti-pattern`

**相關術語:** [開放重新導向防護（Open Redirect Prevention）](./web-and-api-defense.md#開放重新導向防護open-redirect-prevention-open-redirect-prevention) · [Web 快取投毒與快取欺騙](./failure-modes-and-anti-patterns.md#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception) · [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting)

---

## 代理標頭 IP 偽造（盲信 `X-Forwarded-For`） (Proxy Header Spoofing (`X-Forwarded-For` Trust))

未驗證受信任代理跳數就直接取用 `X-Forwarded-For` 最左側值或 `X-Real-IP` 進行限流、IP 白名單或稽核記錄的反模式，使攻擊者每次請求都能隨意偽造來源 IP。

**Prompt 範例:**

```text
請修復限流器與 IP 白名單中介軟體中的 `X-Forwarded-For` 偽造問題：明確設定受信任代理 CIDR 與跳數（`trust proxy`），從最右側非受信任跳點擷取真實客戶端 IP 而非最左側值，並禁止直接採信未經負載平衡器覆寫的 `X-Real-IP`。
```

**標籤:** `security` `network` `anti-pattern`

**相關術語:** [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](./hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging) · [HTTP Host 標頭注入](./failure-modes-and-anti-patterns.md#http-host-標頭注入-http-host-header-injection) · [結構化日誌](../devops/observability-and-sre.md#結構化日誌-structured-logging) · [UDP 反射放大與偽造來源洪泛漏洞](../game-dev/failure-modes.md#udp-反射放大與偽造來源洪泛漏洞-udp-amplification-spoofed-source-flood)

---

## DOM 覆寫攻擊（DOM Clobbering） (DOM Clobbering)

一種瀏覽器端邊緣案例：攻擊者注入帶有 `id` 或 `name` 屬性的 HTML 元素，覆寫全域 `window` 或 `document` 屬性（如 `window.APP_CONFIG` 或 `form.action`），即使 `<script>` 標籤遭封鎖仍可劫持前端 JavaScript 邏輯。

**Prompt 範例:**

```text
請針對 DOM 覆寫攻擊（DOM Clobbering）強化富文本算繪器與前端設定載入邏輯：在 DOMPurify 啟用 `SANITIZE_NAMED_PROPS: true`（或移除使用者 HTML 的 `id`／`name` 屬性），避免依賴 `window.config` 等全域變數回退，並在存取動態屬性前確認 `!(val instanceof Element)`。
```

**標籤:** `security` `frontend` `edge-case`

**相關術語:** [情境感知輸出編碼與 HTML 淨化](./web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [原型鏈汙染防禦（Prototype Pollution Defense）](./web-and-api-defense.md#原型鏈汙染防禦prototype-pollution-defense-prototype-pollution-defense)

---

## 不安全的 `postMessage` 來源驗證 (Insecure `postMessage` Origin Handling)

跨視窗通訊的常見反模式：在 `window.addEventListener('message')` 處理器中漏掉嚴格的 `event.origin` 白名單比對、誤用寬鬆子字串檢查（`.includes()`），或在傳送敏感權杖時使用 `targetOrigin: '*'`。

**Prompt 範例:**

```text
請稽核所有 `window.postMessage` 發送端與監聽器的來源繞過風險：將 `targetOrigin: '*'` 改為精確的目標來源網址，接收端必須以完全比對白名單 Set 檢查 `event.origin` 並驗證 `event.source`，再透過嚴格綱要解析 `event.data`。
```

**標籤:** `security` `frontend` `anti-pattern`

**相關術語:** [嚴格 CORS 來源白名單](./web-and-api-defense.md#嚴格-cors-來源白名單-strict-cors-origin-allowlisting) · [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [DOM 覆寫攻擊（DOM Clobbering）](./failure-modes-and-anti-patterns.md#dom-覆寫攻擊dom-clobbering-dom-clobbering) · [跨分頁狀態同步](../frontend/state-and-data-fetching.md#跨分頁狀態同步-cross-tab-state-synchronization)

---

## OAuth 混淆攻擊（Mix-Up）與登入 CSRF (OAuth Mix-Up & Login CSRF)

多身分提供者 OAuth 整合中的失效模式：缺少綁定工作階段的不透明 `state` 參數會讓攻擊者強迫受害者登入攻擊者帳號（登入 CSRF）；未驗證回呼 `iss` 參數（RFC 9207）則可能讓惡意 IdP 竊取原本要送給其他 IdP 的授權碼（Mix-Up）。

**Prompt 範例:**

```text
請強化多 IdP OAuth 回呼處理器以防範 OAuth Mix-Up 與登入 CSRF：每次授權請求將加密隨機 `state` 與 PKCE 驗證碼綁定至 `HttpOnly` Cookie、為每個 IdP 配置獨立回呼網址，並驗證回呼參數 `iss` 與 OIDC Discovery 的預期簽發者完全相符。
```

**標籤:** `security` `oauth` `failure-mode`

**相關術語:** [PKCE（授權碼交換證明金鑰）](./authentication-and-access-control.md#pkce授權碼交換證明金鑰-pkce-proof-key-for-code-exchange) · [開放重新導向防護（Open Redirect Prevention）](./web-and-api-defense.md#開放重新導向防護open-redirect-prevention-open-redirect-prevention) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [CSRF 防護與 SameSite Cookie](./web-and-api-defense.md#csrf-防護與-samesite-cookie-csrf-protection-samesite-cookies)

---

## 功能層級授權失效（BFLA） (Broken Function Level Authorization (BFLA))

一種授權失效模式（OWASP API5）：高權限端點、管理員變更操作或替代 HTTP 方法只驗證呼叫者已登入，卻遺漏角色或功能權限檢查，導致一般使用者也能直接呼叫管理功能。

**Prompt 範例:**

```text
請稽核所有 `/api/admin/*` 路由與 GraphQL 變更操作是否存在功能層級授權失效（BFLA）：將授權檢查集中至路由層的宣告式預設拒絕中介軟體，確保每個 HTTP 方法處理器皆驗證明確權限，並補充以一般使用者權杖呼叫管理端點的負向整合測試。
```

**標籤:** `security` `authorization` `api`

**相關術語:** [BOLA／IDOR 越權存取防護](./web-and-api-defense.md#bolaidor-越權存取防護-bola-idor-prevention) · [角色型存取控制（RBAC）](./authentication-and-access-control.md#角色型存取控制rbac-role-based-access-control-rbac) · [屬性型存取控制（ABAC）](./authentication-and-access-control.md#屬性型存取控制abac-attribute-based-access-control-abac) · [預設拒絕授權（Fail-Closed）](./authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [權威伺服器架構](../game-dev/networking.md#權威伺服器架構-authoritative-server-architecture) · [契約優先 API 設計](../backend/api-design.md#契約優先-api-設計-contract-first-api-design)

---

## 建置產物與映像層密鑰外洩 (Secrets Leakage in Client Bundles & Image Layers)

建置管線中的常見反模式：將私密憑證編譯進前端套件（如誤用 `NEXT_PUBLIC_*`／`VITE_*` 前綴）、公開 Source Map 或 Docker 映像層（`ARG`／`ENV` 或在後續 `RUN` 層刪除的檔案），即使事後刪除仍會殘留於不可變的建置層歷史中。

**Prompt 範例:**

```text
請稽核前端建置與 Dockerfile 是否存在建置產物密鑰外洩：確認私有 API 金鑰絕不使用 `NEXT_PUBLIC_` 或 `VITE_` 前綴、停用敏感路由的公開 Source Map，並將 Dockerfile 中的 `ARG NPM_TOKEN` 改為 BuildKit `--mount=type=secret`，避免憑證永久殘留於映像層。
```

**標籤:** `security` `secrets` `anti-pattern`

**相關術語:** [執行期機密注入（Runtime Secrets Injection）](./cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection) · [提交前機密掃描與推送保護](./cryptography-and-secrets.md#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection) · [多階段 Docker 建置](../devops/containers-and-orchestration.md#多階段-docker-建置-multi-stage-docker-build) · [結構化日誌個資與機密遮罩](./cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [建置、發布、執行階段嚴格分離](../devops/ci-cd-pipelines.md#建置發布執行階段嚴格分離-strict-build-release-run-stage-separation)

---

## 子網域接管（懸空 DNS 紀錄） (Subdomain Takeover (Dangling DNS))

基礎設施生命週期失效模式：當底層雲端資源（如 S3 儲存貯體、GitHub Pages 或 Azure App Service）已刪除，但 DNS `CNAME`／`A` 紀錄仍未移除，使攻擊者可搶註該目標並以貴司受信任子網域散播釣魚內容或竊取主網域 Cookie。

**Prompt 範例:**

```text
請稽核 DNS 區域與 IaC 銷毀腳本的子網域接管風險：在銷毀底層雲端資源前先原子化移除對應的 `CNAME` 與 `A` 紀錄、避免設定過寬的父網域 Cookie（`Domain=.example.com`），並新增排程 CI 檢查以偵測指向未認領雲端資源的懸空 DNS。
```

**標籤:** `security` `infrastructure` `edge-case`

**相關術語:** [嚴格 CORS 來源白名單](./web-and-api-defense.md#嚴格-cors-來源白名單-strict-cors-origin-allowlisting) · [搭配 Nonce 的內容安全政策（CSP）](./web-and-api-defense.md#搭配-nonce-的內容安全政策csp-content-security-policy-csp-with-nonces) · [CSRF 防護與 SameSite Cookie](./web-and-api-defense.md#csrf-防護與-samesite-cookie-csrf-protection-samesite-cookies) · [基礎設施漂移偵測](../devops/deployment-and-release.md#基礎設施漂移偵測-infrastructure-drift-detection) · [基礎設施即程式碼（IaC）](../devops/deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac)

---

## JWT 標頭參數注入（`jku`、`kid`、`jwk`） (JWT Header Parameter Injection (`jku`, `kid`, `jwk`))

一種 JWT 驗簽失效模式：伺服器盲目信任攻擊者可控的標頭參數——直接使用內嵌 `jwk` 驗簽、向任意 `jku`/`x5u` 網址抓取公鑰，或將 `kid` 拼接至檔案路徑與 SQL 查詢，導致偽造權杖、SSRF 或注入攻擊。

**Prompt 範例:**

```text
請稽核 JWT 驗證中介軟體的 `jku`、`jwk`、`x5u` 與 `kid` 標頭注入風險：完全忽略內嵌 `jwk` 與未受信 `jku`/`x5u` 標頭，僅以嚴格英數格式的 `kid` 從預先設定的 JWKS 白名單對應表查詢驗簽金鑰，遇到未知 `kid` 立即拒絕。
```

**標籤:** `security` `jwt` `failure-mode`

**相關術語:** [JWT 演算法混淆（`alg: none` 與金鑰混淆）](./failure-modes-and-anti-patterns.md#jwt-演算法混淆alg-none-與金鑰混淆-jwt-algorithm-confusion-alg-none-key-confusion) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [路徑遍歷防護與路徑正規化](./web-and-api-defense.md#路徑遍歷防護與路徑正規化-path-traversal-prevention-canonicalization)

---

## 客戶端不同步攻擊（CSD）與暫停式不同步 (Client-Side Desync (CSD) & Pause-Based Desync)

一種不需反向代理即可觸發的瀏覽器端請求走私失效模式：當端點（如重新導向或靜態路由）忽略 HTTP/1.1 請求的 `Content-Length` 內文卻保持連線存活，殘留於 Socket 的位元組會污染受害者瀏覽器在同一連線送出的下一個請求。

**Prompt 範例:**

```text
請稽核 HTTP/1.1 邊緣伺服器與自訂處理器是否存在客戶端不同步（CSD）漏洞：確保所有處理器在回應前完整讀取請求主體，或在提前回傳錯誤／重新導向時強制送出 `Connection: close`、拒絕 `GET`/`HEAD` 夾帶主體，並優先採用端對端 HTTP/2。
```

**標籤:** `security` `http` `failure-mode`

**相關術語:** [HTTP 請求走私防禦（Request Smuggling Mitigation）](./web-and-api-defense.md#http-請求走私防禦request-smuggling-mitigation-http-request-smuggling-mitigation) · [Web 快取投毒與快取欺騙](./failure-modes-and-anti-patterns.md#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception) · [HTTP Host 標頭注入](./failure-modes-and-anti-patterns.md#http-host-標頭注入-http-host-header-injection) · [閘道路由模式（Gateway Routing）](../backend/api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [Kubernetes Ingress 與 Gateway API 路由](../devops/containers-and-orchestration.md#kubernetes-ingress-與-gateway-api-路由-kubernetes-ingress-gateway-api-routing)

---

## 單封包超限競爭條件 (Single-Packet Limit-Overrun Race Condition)

一種業務邏輯併發失效模式：攻擊者透過 HTTP/2 多工將數十個請求壓縮進單一 TCP 封包以消除網路抖動並於次毫秒內同時抵達，藉此繞過單次優惠券、餘額扣款、MFA 嘗試次數或限流器的非原子「讀取-檢查-寫入」防線。

**Prompt 範例:**

```text
請消除優惠券兌換與錢包扣款的單封包超限競爭條件：將應用層的先讀後寫改為原子化 SQL `UPDATE ... SET uses = uses + 1 WHERE code = $1 AND uses < max_uses RETURNING *`（或 `SELECT ... FOR UPDATE`），加上 `(user_id, coupon_id)` 唯一約束，並撰寫高併發突發整合測試。
```

**標籤:** `security` `concurrency` `failure-mode`

**相關術語:** [TOCTOU（檢查與使用時間差）競態條件](./failure-modes-and-anti-patterns.md#toctou檢查與使用時間差競態條件-toctou-time-of-check-to-time-of-use-race-condition) · [交易隔離層級](../backend/database-modeling.md#交易隔離層級-transaction-isolation-levels) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [樂觀鎖](../backend/database-modeling.md#樂觀鎖-optimistic-locking) · [悲觀鎖（FOR UPDATE / SKIP LOCKED）](../backend/database-modeling.md#悲觀鎖for-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [冪等性](../backend/api-design.md#冪等性-idempotency)

---

## GraphQL 別名與批次查詢繞過限流 (GraphQL Alias & Query Batching Rate-Limit Bypass)

一種 GraphQL API 濫用失效模式：攻擊者在單一淺層 `POST /graphql` 請求中透過數百個欄位別名（如 `a1: login(...)`、`a2: login(...)`）或 JSON 陣列批次操作塞入大量暴力嘗試，輕易繞過僅計算 HTTP 請求數的限流與防暴力破解機制。

**Prompt 範例:**

```text
請強化 GraphQL 伺服器以防範別名與批次查詢濫用：停用 HTTP JSON 陣列批次查詢（或上限設為 5）、新增驗證規則限制別名總數不超過 10 且禁止單次請求重複呼叫敏感變更（`login`、`verifyOtp`），並將限流改為依解析器呼叫成本計費而非僅計 HTTP 請求次數。
```

**標籤:** `security` `graphql` `failure-mode`

**相關術語:** [GraphQL 查詢深度與複雜度限制](./web-and-api-defense.md#graphql-查詢深度與複雜度限制-graphql-depth-complexity-limiting) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [撞庫攻擊與自動化濫用防禦](./hardening-and-supply-chain.md#撞庫攻擊與自動化濫用防禦-credential-stuffing-automated-abuse-defense) · [DataLoader 批次載入](../backend/api-design.md#dataloader-批次載入-dataloader-batching)

---

## 跨站側通道資訊洩漏（XS-Leaks） (Cross-Site Leaks (XS-Leaks))

一類瀏覽器側通道攻擊：惡意網站藉由觀察 iframe 數量（`window.length`）、`onload`/`onerror` 事件差異、重新導向行為或快取時間差等間接訊號，推斷受害者在目標網站的登入狀態、搜尋結果是否存在等敏感資訊。

**Prompt 範例:**

```text
請稽核登入後的搜尋與個人資料端點是否存在 XS-Leaks 風險：強制 Cookie 設定 `SameSite=Lax`、加上 `Cross-Origin-Resource-Policy: same-origin` 與 `Cross-Origin-Opener-Policy: same-origin`、透過 `Sec-Fetch-Site` 拒絕跨站子資源請求，並統一空結果與錯誤回應狀態碼。
```

**標籤:** `security` `browser` `failure-mode`

**相關術語:** [跨來源隔離標頭（`COOP`、`COEP`、`CORP`）](./web-and-api-defense.md#跨來源隔離標頭coopcoepcorp-cross-origin-isolation-coop-coep-corp) · [Fetch Metadata 資源隔離（`Sec-Fetch-*`）](./web-and-api-defense.md#fetch-metadata-資源隔離sec-fetch--fetch-metadata-resource-isolation-sec-fetch-) · [CSRF 防護與 SameSite Cookie](./web-and-api-defense.md#csrf-防護與-samesite-cookie-csrf-protection-samesite-cookies) · [不安全的 `postMessage` 來源驗證](./failure-modes-and-anti-patterns.md#不安全的-postmessage-來源驗證-insecure-postmessage-origin-handling) · [前進後退快取失效與恢復陷阱（bfcache Invalidation）](../frontend/failure-modes-and-anti-patterns.md#前進後退快取失效與恢復陷阱bfcache-invalidation-backforward-cache-bfcache-invalidation) · [推測性預取](../frontend/performance.md#推測性預取-speculative-prefetching)

---

## DNS 重綁定與檢查期 IP 繞過 (DNS Rebinding & Time-of-Check IP Bypass)

一種 SSRF 防護失效模式：應用程式先透過 DNS 解析驗證網域 IP 不在內網黑名單，隨後卻交由 HTTP 客戶端再次解析該網域，讓攻擊者的 TTL=0 DNS 伺服器在驗證時回傳公網 IP、實際連線時切換成 `127.0.0.1` 或 `169.254.169.254`。

**Prompt 範例:**

```text
請修補對外網址擷取器的 DNS 重綁定漏洞：在自訂 `http.Agent` 的 `lookup` 掛鉤中只執行一次 DNS 解析、驗證所有回傳的 IPv4/IPv6 位址不在私有與雲端中繼資料網段，直接連線至已驗證 IP 並保留原始主機名稱作為 TLS SNI 與 `Host` 標頭，且每次重新導向皆套用相同檢查。
```

**標籤:** `security` `ssrf` `failure-mode`

**相關術語:** [SSRF 防護與對外連線白名單](./web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [TOCTOU（檢查與使用時間差）競態條件](./failure-modes-and-anti-patterns.md#toctou檢查與使用時間差競態條件-toctou-time-of-check-to-time-of-use-race-condition) · [網路出站過濾（Network Egress Filtering）](./hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering) · [Webhook](../backend/api-design.md#webhook) · [Kubernetes 網路原則](../devops/containers-and-orchestration.md#kubernetes-網路原則-kubernetes-networkpolicy)
