---
title: "密碼學與機密管理"
domain: security
topic: cryptography-and-secrets
lang: zh-Hant
tags:
  - security
  - cryptography-and-secrets
---

[← 返回詞彙表索引](../README.md) · [English](../../en/security/cryptography-and-secrets.md) | **繁體中文** | [日本語](../../ja/security/cryptography-and-secrets.md)

# 密碼學與機密管理

> **資訊安全** — 防止弱加密演算法、金鑰外洩與時序攻擊的實務密碼學原語、加密架構與機密生命週期管理。

## 本頁術語

- [Argon2id 密碼雜湊 (Argon2id Password Hashing)](#argon2id-密碼雜湊-argon2id-password-hashing)
- [驗證加密（AEAD） (Authenticated Encryption (AEAD))](#驗證加密aead-authenticated-encryption-aead)
- [搭配 KMS 的信封加密（Envelope Encryption） (Envelope Encryption with KMS)](#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms)
- [常數時間比對（Constant-Time Comparison） (Constant-Time Comparison)](#常數時間比對constant-time-comparison-constant-time-comparison)
- [密碼學安全偽亂數產生器（CSPRNG） (Cryptographically Secure PRNG (CSPRNG))](#密碼學安全偽亂數產生器csprng-cryptographically-secure-prng-csprng)
- [金鑰衍生函式（HKDF） (Key Derivation Function (HKDF))](#金鑰衍生函式hkdf-key-derivation-function-hkdf)
- [零停機機密輪換（Zero-Downtime Secret Rotation） (Zero-Downtime Secret Rotation)](#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation)
- [執行期機密注入（Runtime Secrets Injection） (Runtime Secrets Injection)](#執行期機密注入runtime-secrets-injection-runtime-secrets-injection)
- [加密欄位盲索引（Blind Indexing） (Blind Indexing for Encrypted Fields)](#加密欄位盲索引blind-indexing-blind-indexing-for-encrypted-fields)
- [應用層欄位級加密（Field-Level Encryption） (Application-Layer Field-Level Encryption)](#應用層欄位級加密field-level-encryption-application-layer-field-level-encryption)
- [Ed25519 數位簽章 (Ed25519 Digital Signatures)](#ed25519-數位簽章-ed25519-digital-signatures)
- [憑證釘選與憑證透明度（Certificate Pinning） (Certificate Pinning & Transparency)](#憑證釘選與憑證透明度certificate-pinning-certificate-pinning-transparency)
- [提交前機密掃描與推送保護 (Pre-Commit Secret Scanning & Push Protection)](#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection)
- [密碼學鹽值與伺服器端胡椒（Salt & Pepper） (Cryptographic Salt & Server-Side Pepper)](#密碼學鹽值與伺服器端胡椒salt-pepper-cryptographic-salt-server-side-pepper)
- [Nonce 唯一性與防重用 (Nonce Uniqueness & Reuse Prevention)](#nonce-唯一性與防重用-nonce-uniqueness-reuse-prevention)
- [OPAQUE 非對稱密碼認證金鑰交換（aPAKE） (OPAQUE / Asymmetric PAKE Authentication)](#opaque-非對稱密碼認證金鑰交換apake-opaque-asymmetric-pake-authentication)
- [HSM／KMS 託管非對稱簽章 (HSM / KMS-Backed Asymmetric Signing)](#hsmkms-託管非對稱簽章-hsm-kms-backed-asymmetric-signing)
- [結構化日誌個資與機密遮罩 (Structured PII & Secret Redaction in Logs)](#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs)
- [後量子混合金鑰交換（ML-KEM） (Post-Quantum Hybrid Key Exchange (ML-KEM))](#後量子混合金鑰交換ml-kem-post-quantum-hybrid-key-exchange-ml-kem)
- [密碼敏捷性（版本化密文封包） (Cryptographic Agility (Versioned Ciphertext Envelopes))](#密碼敏捷性版本化密文封包-cryptographic-agility-versioned-ciphertext-envelopes)
- [k-匿名外洩密碼篩檢 (k-Anonymity Breached Password Screening)](#k-匿名外洩密碼篩檢-k-anonymity-breached-password-screening)
- [完全前向保密（ECDHE） (Perfect Forward Secrecy (ECDHE))](#完全前向保密ecdhe-perfect-forward-secrecy-ecdhe)

---

## Argon2id 密碼雜湊 (Argon2id Password Hashing)

採用具備記憶體硬化特性的 Argon2id 演算法（調整記憶體成本、迭代次數與並行度）來雜湊使用者密碼，取代 SHA-256 或舊版 PBKDF2，以有效抵抗 GPU 與 ASIC 暴力破解。

**Prompt 範例:**

```text
請將 `AuthService` 中舊有的密碼雜湊替換為 Argon2id（`memoryCost: 19456`、`timeCost: 2`、`parallelism: 1`），限制密碼最大長度 128 位元組以防 DoS，並在使用者登入成功時無縫將舊雜湊升級重算為 Argon2id。
```

**標籤:** `security` `cryptography` `authentication`

**相關術語:** [密碼學鹽值與伺服器端胡椒（Salt & Pepper）](./cryptography-and-secrets.md#密碼學鹽值與伺服器端胡椒salt-pepper-cryptographic-salt-server-side-pepper) · [常數時間比對（Constant-Time Comparison）](./cryptography-and-secrets.md#常數時間比對constant-time-comparison-constant-time-comparison) · [帳號列舉防禦（Account Enumeration Defense）](./web-and-api-defense.md#帳號列舉防禦account-enumeration-defense-account-enumeration-defense)

---

## 驗證加密（AEAD） (Authenticated Encryption (AEAD))

採用附帶關聯資料的驗證加密演算法（如 AES-256-GCM 或 XChaCha20-Poly1305），同時提供機密性與防竄改完整性驗證，徹底消除填充預言機與密文可變性攻擊。

**Prompt 範例:**

```text
請以 AES-256-GCM（AEAD）實作 `encryptRecord` 與 `decryptRecord`：每次加密產生隨機 96 位元 IV，將 `tenant_id` 與 `record_id` 綁定為關聯驗證資料（AAD）以防密文跨列替換，並於解密前驗證 128 位元驗證標籤。
```

**標籤:** `security` `cryptography` `data-protection`

**相關術語:** [Nonce 唯一性與防重用](./cryptography-and-secrets.md#nonce-唯一性與防重用-nonce-uniqueness-reuse-prevention) · [搭配 KMS 的信封加密（Envelope Encryption）](./cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [應用層欄位級加密（Field-Level Encryption）](./cryptography-and-secrets.md#應用層欄位級加密field-level-encryption-application-layer-field-level-encryption) · [UDP 連線權杖與挑戰回應交握](../game-dev/networking.md#udp-連線權杖與挑戰回應交握-udp-connect-token-challenge-response-handshake)

---

## 搭配 KMS 的信封加密（Envelope Encryption） (Envelope Encryption with KMS)

使用每筆資料或每租戶專屬的資料加密金鑰（DEK）於本機加密資料，再透過雲端 KMS 的金鑰加密金鑰（KEK）封裝 DEK，兼顧高效能本機加解密與無痛金鑰輪換。

**Prompt 範例:**

```text
請以 AWS KMS 設計信封加密（Envelope Encryption）模組：呼叫 `GenerateDataKey` 取得明文 DEK 與 KMS 加密後的 DEK，以 AES-256-GCM 在本機加密資料，儲存 `{ encryptedDek, iv, authTag, ciphertext, keyVersion }`，並在用畢後清零記憶體中的明文 DEK。
```

**標籤:** `security` `cryptography` `kms`

**相關術語:** [驗證加密（AEAD）](./cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead) · [應用層欄位級加密（Field-Level Encryption）](./cryptography-and-secrets.md#應用層欄位級加密field-level-encryption-application-layer-field-level-encryption) · [零停機機密輪換（Zero-Downtime Secret Rotation）](./cryptography-and-secrets.md#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation) · [領取單模式（Claim-Check Pattern）](../backend/system-architecture.md#領取單模式claim-check-pattern-claim-check-pattern)

---

## 常數時間比對（Constant-Time Comparison） (Constant-Time Comparison)

比對機密金鑰、HMAC 簽章、API 金鑰或重設權杖時，使用 `crypto.timingSafeEqual` 或 `hmac.compare_digest` 取代 `===`，避免因短路比對造成的微小耗時差異外洩正確位元組。

**Prompt 範例:**

```text
請將所有 API 金鑰、CSRF 權杖與 Webhook 簽章的 `===` 比對替換為 `safeEqual(a, b)` 函式：先對兩輸入做 SHA-256 雜湊以統一長度，再透過 `crypto.timingSafeEqual` 進行常數時間比對。
```

**標籤:** `security` `cryptography` `side-channel`

**相關術語:** [Webhook HMAC 簽章驗證與防重放](./web-and-api-defense.md#webhook-hmac-簽章驗證與防重放-webhook-hmac-signature-replay-protection) · [Argon2id 密碼雜湊](./cryptography-and-secrets.md#argon2id-密碼雜湊-argon2id-password-hashing)

---

## 密碼學安全偽亂數產生器（CSPRNG） (Cryptographically Secure PRNG (CSPRNG))

所有安全敏感權杖、工作階段 ID、Nonce、鹽值與驗證碼皆須由作業系統底層的 CSPRNG（如 `crypto.randomBytes`、`secrets.token_urlsafe`）產生，嚴禁使用可預測的 `Math.random()`。

**Prompt 範例:**

```text
請稽核程式碼中安全流程是否誤用 `Math.random()`，並將所有權杖、OTP 與邀請碼產生器替換為 `crypto.randomBytes` 或 `crypto.randomInt`（使用拒絕取樣以消除模數偏差）。
```

**標籤:** `security` `cryptography` `randomness`

**相關術語:** [工作階段固定攻擊防護](./authentication-and-access-control.md#工作階段固定攻擊防護-session-fixation-protection) · [Nonce 唯一性與防重用](./cryptography-and-secrets.md#nonce-唯一性與防重用-nonce-uniqueness-reuse-prevention) · [權限限定 API 金鑰與前綴設計](./authentication-and-access-control.md#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing)

---

## 金鑰衍生函式（HKDF） (Key Derivation Function (HKDF))

使用 HKDF-SHA256 搭配不同語境字串（`info`）從單一高熵主金鑰衍生出彼此獨立的子金鑰，落實金鑰領域隔離，避免同一把金鑰同時用於加密、MAC 與簽章。

**Prompt 範例:**

```text
請使用 `crypto.hkdfSync('sha256', masterKey, salt, 'app:v1:session-encryption', 32)`，從單一根金鑰分別衍生出工作階段加密、盲索引與 CSRF HMAC 簽章各自獨立的 256 位元子金鑰，確保加密用途完全隔離。
```

**標籤:** `security` `cryptography` `key-management`

**相關術語:** [驗證加密（AEAD）](./cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead) · [搭配 KMS 的信封加密（Envelope Encryption）](./cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [加密欄位盲索引（Blind Indexing）](./cryptography-and-secrets.md#加密欄位盲索引blind-indexing-blind-indexing-for-encrypted-fields)

---

## 零停機機密輪換（Zero-Downtime Secret Rotation） (Zero-Downtime Secret Rotation)

同時支援多組作用中的金鑰版本（`kid`）——以最新金鑰簽章或加密，驗證與解密則相容新舊金鑰——確保定期輪換金鑰時不中斷線上工作階段與 Webhook 服務。

**Prompt 範例:**

```text
請重構 JWT 簽章與 Webhook HMAC 驗證以支援零停機金鑰輪換（Zero-Downtime Secret Rotation）：載入依序排列的 `{ kid, secret }` 陣列，一律以第 0 把最新金鑰簽發，驗簽時依 `kid` 比對新舊金鑰並在命中舊金鑰時發送監控指標。
```

**標籤:** `security` `secrets` `operations`

**相關術語:** [搭配 KMS 的信封加密（Envelope Encryption）](./cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [執行期機密注入（Runtime Secrets Injection）](./cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection) · [零停機部署](../devops/deployment-and-release.md#零停機部署-zero-downtime-deployment) · [宣告式協調迴圈](../devops/deployment-and-release.md#宣告式協調迴圈-declarative-reconciliation-loop) · [環境變數注入設定（Twelve-Factor Config）](../devops/deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config)

---

## 執行期機密注入（Runtime Secrets Injection） (Runtime Secrets Injection)

透過工作負載身分（IAM／OIDC）於容器啟動或執行期直接從專用機密管理服務（Vault、AWS／GCP Secret Manager）動態載入機密，絕不將 `.env` 檔提交至版本控制或打包進映像檔。

**Prompt 範例:**

```text
請移除部署設定中的硬編碼機密與 `.env.production` 參照，改為實作啟動期機密載入器：透過工作負載身分驗證連線 AWS Secrets Manager，僅於記憶體快取機密，並在缺少必要機密時立即快速失敗。
```

**標籤:** `security` `secrets` `cloud`

**相關術語:** [短效期臨時憑證](./authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [零停機機密輪換（Zero-Downtime Secret Rotation）](./cryptography-and-secrets.md#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation) · [提交前機密掃描與推送保護](./cryptography-and-secrets.md#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection) · [初始化容器](../devops/containers-and-orchestration.md#初始化容器-init-container) · [環境變數注入設定（Twelve-Factor Config）](../devops/deployment-and-release.md#環境變數注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [系統提示詞外洩（OWASP LLM07）](../ai-engineering/failure-modes-and-anti-patterns.md#系統提示詞外洩owasp-llm07-system-prompt-leakage-owasp-llm07)

---

## 加密欄位盲索引（Blind Indexing） (Blind Indexing for Encrypted Fields)

在 AEAD 加密的個資欄位旁儲存以專用 HKDF 金鑰計算的 HMAC 摘要，讓資料庫無需暴露明文即可進行精確查詢（`WHERE email_bidx = $1`）。

**Prompt 範例:**

```text
請為加密的 `users.email` 欄位加入盲索引（Blind Indexing）：將電子郵件正規化並轉小寫後，使用 HKDF 衍生的 `email_index_key` 計算截斷的 HMAC-SHA256 存入索引欄位 `email_bidx`，查詢時先比對 `email_bidx` 再解密 AES-GCM 的 `email_enc` 欄位。
```

**標籤:** `security` `cryptography` `database`

**相關術語:** [應用層欄位級加密（Field-Level Encryption）](./cryptography-and-secrets.md#應用層欄位級加密field-level-encryption-application-layer-field-level-encryption) · [金鑰衍生函式（HKDF）](./cryptography-and-secrets.md#金鑰衍生函式hkdf-key-derivation-function-hkdf) · [複合索引（最左前綴原則）](../backend/database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix)

---

## 應用層欄位級加密（Field-Level Encryption） (Application-Layer Field-Level Encryption)

在寫入資料庫前先於應用程式層加密高敏感欄位（如身分證字號、OAuth 權杖、Webhook 密鑰），即使發生資料庫傾印外洩、備份失竊或 DBA 越權存取，外洩的依然只是密文。

**Prompt 範例:**

```text
請為 `integration_credentials.access_token` 與 `refresh_token` 實作應用層欄位級加密（Field-Level Encryption）：寫入前以 AES-256-GCM 加密並在密文封裝中記錄金鑰版本，同時確保明文不會出現在 ORM 日誌或資料庫備份中。
```

**標籤:** `security` `cryptography` `privacy`

**相關術語:** [驗證加密（AEAD）](./cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead) · [搭配 KMS 的信封加密（Envelope Encryption）](./cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [加密欄位盲索引（Blind Indexing）](./cryptography-and-secrets.md#加密欄位盲索引blind-indexing-blind-indexing-for-encrypted-fields) · [提示個資遮罩與代幣化](../ai-engineering/evaluation-and-guardrails.md#提示個資遮罩與代幣化-pii-redaction-tokenization)

---

## Ed25519 數位簽章 (Ed25519 Digital Signatures)

採用現代橢圓曲線簽章演算法 Ed25519 簽署權杖、授權檔與軟體發佈清單，具備極速驗簽、精巧 64 位元組簽章長度，以及天然免於隨機數重用災難的安全優勢。

**Prompt 範例:**

```text
請以 Ed25519（`crypto.sign(null, payload, privateKey)`）實作授權檔與發佈清單簽章：對正規化 JSON 載荷進行離線簽署，驗證端僅配發附帶 `kid` 的 32 位元組公鑰，並拒絕任何簽章或效期驗證失敗的載荷。
```

**標籤:** `security` `cryptography` `signing`

**相關術語:** [HSM／KMS 託管非對稱簽章](./cryptography-and-secrets.md#hsmkms-託管非對稱簽章-hsm-kms-backed-asymmetric-signing) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification) · [產物數位簽章](../devops/ci-cd-pipelines.md#產物數位簽章-artifact-signing)

---

## 憑證釘選與憑證透明度（Certificate Pinning） (Certificate Pinning & Transparency)

在行動端或桌面端客戶端釘選預期的 SPKI 公鑰 SHA-256 雜湊（務必搭配備援釘選金鑰與輪換機制），防止偽造 CA 憑證或本機中間人代理攔截高敏通訊。

**Prompt 範例:**

```text
請為行動端 HTTP 客戶端對 `api.example.com` 加入 TLS SPKI 公鑰釘選（Certificate Pinning）：同時釘選現行中繼 CA 公鑰雜湊與預先產生的備援金鑰，強制最低 TLS 1.3，並在釘選不符時預設阻斷且上報遙測事件。
```

**標籤:** `security` `tls` `mobile`

**相關術語:** [雙向 TLS（mTLS）](./authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [Ed25519 數位簽章](./cryptography-and-secrets.md#ed25519-數位簽章-ed25519-digital-signatures) · [時鐘偏移與憑證靜默過期懸崖](../devops/failure-modes-and-anti-patterns.md#時鐘偏移與憑證靜默過期懸崖-clock-skew-silent-certificate-expiry-cliff)

---

## 提交前機密掃描與推送保護 (Pre-Commit Secret Scanning & Push Protection)

結合本機 pre-commit 鉤子（`gitleaks`／`trufflehog`）與遠端儲存庫推送保護，在 API 金鑰、私鑰或高熵憑證進入 Git 歷史紀錄前即時攔截阻斷。

**Prompt 範例:**

```text
請設定 `gitleaks` 作為 pre-commit 鉤子與 CI PR 關卡，加入針對我們 `sk_live_` API 金鑰前綴的自訂正規規則，僅對有文件紀錄的測試假資料設定 `.gitleaksignore`，並在偵測到任何憑證時讓流程失敗。
```

**標籤:** `security` `secrets` `devsecops`

**相關術語:** [執行期機密注入（Runtime Secrets Injection）](./cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection) · [權限限定 API 金鑰與前綴設計](./authentication-and-access-control.md#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing) · [結構化日誌個資與機密遮罩](./cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates)

---

## 密碼學鹽值與伺服器端胡椒（Salt & Pepper） (Cryptographic Salt & Server-Side Pepper)

將儲存在資料庫中每人獨立的隨機鹽值（Salt），與存放在機密管理服務且具版本控管的應用程式胡椒（Pepper，透過 HMAC-SHA256 預先雜湊）結合，即使資料庫單獨外洩也無法離線破解。

**Prompt 範例:**

```text
請為 Argon2id 密碼流程加入具版本控管的伺服器端胡椒（Pepper）：先使用從 Secrets Manager 載入的密鑰（絕不存於資料庫）計算 `HMAC-SHA256(pepperKey, password)`，再搭配 16 位元組獨立隨機鹽值交由 Argon2id 雜湊。
```

**標籤:** `security` `cryptography` `authentication`

**相關術語:** [Argon2id 密碼雜湊](./cryptography-and-secrets.md#argon2id-密碼雜湊-argon2id-password-hashing) · [密碼學安全偽亂數產生器（CSPRNG）](./cryptography-and-secrets.md#密碼學安全偽亂數產生器csprng-cryptographically-secure-prng-csprng) · [執行期機密注入（Runtime Secrets Injection）](./cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection)

---

## Nonce 唯一性與防重用 (Nonce Uniqueness & Reuse Prevention)

確保在 AES-GCM 或 ChaCha20 下同一把對稱金鑰絕不重複使用相同初始向量（IV／Nonce）——改用 192 位元隨機 Nonce 的 XChaCha20-Poly1305 或定期輪換 DEK——避免單次重用即徹底瓦解加密安全性。

**Prompt 範例:**

```text
請稽核所有 AES-256-GCM 呼叫點的 Nonce 重用風險：移除任何固定或會重置的計數器 IV，高頻加密改用 XChaCha20-Poly1305（192 位元 CSPRNG Nonce）或在遠低於 2^32 次加密前輪換 DEK，並撰寫單元測試確保每次加密 Nonce 皆唯一。
```

**標籤:** `security` `cryptography` `aead`

**相關術語:** [驗證加密（AEAD）](./cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead) · [密碼學安全偽亂數產生器（CSPRNG）](./cryptography-and-secrets.md#密碼學安全偽亂數產生器csprng-cryptographically-secure-prng-csprng) · [UDP 連線權杖與挑戰回應交握](../game-dev/networking.md#udp-連線權杖與挑戰回應交握-udp-connect-token-challenge-response-handshake)

---

## OPAQUE 非對稱密碼認證金鑰交換（aPAKE） (OPAQUE / Asymmetric PAKE Authentication)

採用增強型密碼認證金鑰交換協定（如 OPAQUE），讓明文密碼永不離開客戶端裝置，即使伺服器資料庫外洩也無法進行預計算攻擊，適用於高機密零知識保險庫。

**Prompt 範例:**

```text
請使用 OPAQUE（aPAKE）協定為我們的零知識密碼保險庫設計登入流程：讓原始密碼嚴格保留於客戶端、在客戶端衍生用於解密保險庫的 Export Key，伺服器端僅儲存 OPAQUE 註冊紀錄。
```

**標籤:** `security` `cryptography` `authentication`

**相關術語:** [Argon2id 密碼雜湊](./cryptography-and-secrets.md#argon2id-密碼雜湊-argon2id-password-hashing) · [WebAuthn 與通行密鑰（Passkeys）](./authentication-and-access-control.md#webauthn-與通行密鑰passkeys-webauthn-passkeys)

---

## HSM／KMS 託管非對稱簽章 (HSM / KMS-Backed Asymmetric Signing)

將簽章私鑰鎖定在不可匯出的硬體安全模組（HSM）或雲端 KMS 內，應用程式僅透過遠端 `Sign` API 簽署 JWT、憑證或發佈成品，使私鑰永不接觸應用程式記憶體。

**Prompt 範例:**

```text
請將 OIDC ID Token 簽章從本機 PEM 檔案遷移至 AWS KMS 非對稱 `ECDSA_SHA_256`（`ECC_NIST_P256`）：呼叫 `kms.Sign` 產生 JWT 簽章、透過 `/.well-known/jwks.json` 公開 KMS 公鑰，並在 IAM 中拒絕金鑰匯出權限。
```

**標籤:** `security` `cryptography` `kms`

**相關術語:** [Ed25519 數位簽章](./cryptography-and-secrets.md#ed25519-數位簽章-ed25519-digital-signatures) · [搭配 KMS 的信封加密（Envelope Encryption）](./cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [OIDC 探索與 JWKS 金鑰驗證](./authentication-and-access-control.md#oidc-探索與-jwks-金鑰驗證-oidc-discovery-jwks-verification)

---

## 結構化日誌個資與機密遮罩 (Structured PII & Secret Redaction in Logs)

在集中式日誌管線中設定自動遮罩規則，於日誌離開程序前過濾 `Authorization`、`Cookie`、API 金鑰與個人敏感資訊，防止機密意外流入監控與錯誤追蹤平台。

**Prompt 範例:**

```text
請為 Pino 結構化日誌設定嚴格的 `redact` 路徑（`req.headers.authorization`、`req.headers.cookie`、`*.password`、`*.token`、`*.ssn`）以及針對 Bearer 權杖與 `sk_live_` 金鑰的正規遮罩器，確保機密不會外洩至 Datadog 或 Sentry。
```

**標籤:** `security` `logging` `privacy`

**相關術語:** [應用層欄位級加密（Field-Level Encryption）](./cryptography-and-secrets.md#應用層欄位級加密field-level-encryption-application-layer-field-level-encryption) · [提交前機密掃描與推送保護](./cryptography-and-secrets.md#提交前機密掃描與推送保護-pre-commit-secret-scanning-push-protection) · [結構化日誌](../devops/observability-and-sre.md#結構化日誌-structured-logging) · [OpenTelemetry（OTel）遙測埋點](../devops/observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [提示個資遮罩與代幣化](../ai-engineering/evaluation-and-guardrails.md#提示個資遮罩與代幣化-pii-redaction-tokenization) · [日誌串流解耦（無緩衝 `stdout`/`stderr` 輸出）](../devops/observability-and-sre.md#日誌串流解耦無緩衝-stdoutstderr-輸出-log-stream-decoupling-unbuffered-stdoutstderr) · [向量與嵌入弱點（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#向量與嵌入弱點owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

---

## 後量子混合金鑰交換（ML-KEM） (Post-Quantum Hybrid Key Exchange (ML-KEM))

在 TLS 1.3 或金鑰封裝流程中結合經典橢圓曲線金鑰協議（X25519）與 NIST 標準化後量子格基 KEM（ML-KEM-768），在維持經典加密安全性的同時防範「現在攔截、日後解密」威脅。

**Prompt 範例:**

```text
請更新 TLS 1.3 入口代理設定以啟用後量子混合金鑰交換（優先使用 `X25519MLKEM768`，對舊版客戶端退回 `X25519`），於 CI 中以 OpenSSL 3.5+ 驗證交握協商結果，並記錄長期機密資料的遷移規劃。
```

**標籤:** `security` `cryptography` `tls`

**相關術語:** [密碼敏捷性（版本化密文封包）](./cryptography-and-secrets.md#密碼敏捷性版本化密文封包-cryptographic-agility-versioned-ciphertext-envelopes) · [完全前向保密（ECDHE）](./cryptography-and-secrets.md#完全前向保密ecdhe-perfect-forward-secrecy-ecdhe) · [金鑰衍生函式（HKDF）](./cryptography-and-secrets.md#金鑰衍生函式hkdf-key-derivation-function-hkdf)

---

## 密碼敏捷性（版本化密文封包） (Cryptographic Agility (Versioned Ciphertext Envelopes))

在密文、簽章與權杖格式中明確嵌入演算法識別與金鑰版本中繼資料，並透過抽象介面隔離底層密碼原語，讓系統能在不中斷服務、不鎖表全量重加密的情況下平滑汰換舊演算法或升級後量子密碼。

**Prompt 範例:**

```text
請重構加密服務以具備密碼敏捷性：將所有密文包裝為含 `version`、`alg`（如 `aes-256-gcm`）與 `kid` 的版本化封包，解密時依封包中繼資料並比對允許演算法清單進行分派，同時建立背景重加密工作以淘汰舊版本。
```

**標籤:** `security` `cryptography` `architecture`

**相關術語:** [後量子混合金鑰交換（ML-KEM）](./cryptography-and-secrets.md#後量子混合金鑰交換ml-kem-post-quantum-hybrid-key-exchange-ml-kem) · [搭配 KMS 的信封加密（Envelope Encryption）](./cryptography-and-secrets.md#搭配-kms-的信封加密envelope-encryption-envelope-encryption-with-kms) · [零停機機密輪換（Zero-Downtime Secret Rotation）](./cryptography-and-secrets.md#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation) · [驗證加密（AEAD）](./cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead)

---

## k-匿名外洩密碼篩檢 (k-Anonymity Breached Password Screening)

於註冊與重設密碼時在本機計算候選密碼的 SHA-1 雜湊，僅將前 5 碼送往外洩密碼查詢介面（如 HIBP）並於記憶體中比對剩餘後綴，在不外傳明文或完整雜湊的前提下攔截已知外洩密碼。

**Prompt 範例:**

```text
請為註冊與變更密碼流程加入 k-匿名外洩密碼篩檢：在本機計算大寫 SHA-1 雜湊、攜帶 `Add-Padding: true` 查詢 `https://api.pwnedpasswords.com/range/<前5碼>`，於本機比對後綴並拒絕已外洩密碼；設定 1.5 秒逾時，若上游無法連線則記錄遙測並優雅降級。
```

**標籤:** `security` `authentication` `privacy`

**相關術語:** [Argon2id 密碼雜湊](./cryptography-and-secrets.md#argon2id-密碼雜湊-argon2id-password-hashing) · [密碼學鹽值與伺服器端胡椒（Salt & Pepper）](./cryptography-and-secrets.md#密碼學鹽值與伺服器端胡椒salt-pepper-cryptographic-salt-server-side-pepper) · [撞庫攻擊與自動化濫用防禦](./hardening-and-supply-chain.md#撞庫攻擊與自動化濫用防禦-credential-stuffing-automated-abuse-defense)

---

## 完全前向保密（ECDHE） (Perfect Forward Secrecy (ECDHE))

強制使用臨時金鑰交換套件（TLS 1.3 或 TLS 1.2 ECDHE），讓每次連線協商出獨立且用畢即銷毀的工作階段金鑰，即使伺服器長期私鑰日後外洩也無法解密過去側錄的流量。

**Prompt 範例:**

```text
請強化 Nginx 與 Envoy 的 TLS 監聽設定以確保完全前向保密：停用 TLS 1.0/1.1 與靜態 RSA 金鑰交換、優先採用 TLS 1.3、將 TLS 1.2 退回套件限縮至 `ECDHE-*` AEAD 加密套件，並定期輪換 TLS Session Ticket 金鑰。
```

**標籤:** `security` `cryptography` `tls`

**相關術語:** [後量子混合金鑰交換（ML-KEM）](./cryptography-and-secrets.md#後量子混合金鑰交換ml-kem-post-quantum-hybrid-key-exchange-ml-kem) · [雙向 TLS（mTLS）](./authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [憑證釘選與憑證透明度（Certificate Pinning）](./cryptography-and-secrets.md#憑證釘選與憑證透明度certificate-pinning-certificate-pinning-transparency)
