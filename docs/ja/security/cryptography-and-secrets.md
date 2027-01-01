---
title: "暗号技術とシークレット管理"
domain: security
topic: cryptography-and-secrets
lang: ja
tags:
  - security
  - cryptography-and-secrets
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/security/cryptography-and-secrets.md) | [繁體中文](../../zh-Hant/security/cryptography-and-secrets.md) | **日本語**

# 暗号技術とシークレット管理

> **セキュリティ** — 脆弱な暗号実装・鍵漏洩・タイミング攻撃を防ぐための実践的な暗号プリミティブ、暗号化アーキテクチャ、シークレット管理手法。

## このページの用語

- [Argon2idパスワードハッシュ (Argon2id Password Hashing)](#argon2idパスワードハッシュ-argon2id-password-hashing)
- [認証付き暗号（AEAD） (Authenticated Encryption (AEAD))](#認証付き暗号aead-authenticated-encryption-aead)
- [KMSを用いたエンベロープ暗号化 (Envelope Encryption with KMS)](#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms)
- [定数時間比較（Constant-Time Comparison） (Constant-Time Comparison)](#定数時間比較constant-time-comparison-constant-time-comparison)
- [暗号論的擬似乱数生成器（CSPRNG） (Cryptographically Secure PRNG (CSPRNG))](#暗号論的擬似乱数生成器csprng-cryptographically-secure-prng-csprng)
- [鍵導出関数（HKDF） (Key Derivation Function (HKDF))](#鍵導出関数hkdf-key-derivation-function-hkdf)
- [ゼロダウンタイムシークレットローテーション (Zero-Downtime Secret Rotation)](#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation)
- [ランタイムシークレット注入 (Runtime Secrets Injection)](#ランタイムシークレット注入-runtime-secrets-injection)
- [暗号化フィールドのブラインドインデックス (Blind Indexing for Encrypted Fields)](#暗号化フィールドのブラインドインデックス-blind-indexing-for-encrypted-fields)
- [アプリケーション層フィールドレベル暗号化 (Application-Layer Field-Level Encryption)](#アプリケーション層フィールドレベル暗号化-application-layer-field-level-encryption)
- [Ed25519デジタル署名 (Ed25519 Digital Signatures)](#ed25519デジタル署名-ed25519-digital-signatures)
- [証明書ピンニングと証明書の透明性 (Certificate Pinning & Transparency)](#証明書ピンニングと証明書の透明性-certificate-pinning-transparency)
- [プリコミットシークレットスキャンとプッシュ保護 (Pre-Commit Secret Scanning & Push Protection)](#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection)
- [暗号学的ソルトとサーバーサイドペッパー (Cryptographic Salt & Server-Side Pepper)](#暗号学的ソルトとサーバーサイドペッパー-cryptographic-salt-server-side-pepper)
- [Nonce一意性と再利用防止 (Nonce Uniqueness & Reuse Prevention)](#nonce一意性と再利用防止-nonce-uniqueness-reuse-prevention)
- [OPAQUE／非対称PAKE認証 (OPAQUE / Asymmetric PAKE Authentication)](#opaque非対称pake認証-opaque-asymmetric-pake-authentication)
- [HSM／KMSバックエンド非対称署名 (HSM / KMS-Backed Asymmetric Signing)](#hsmkmsバックエンド非対称署名-hsm-kms-backed-asymmetric-signing)
- [構造化ログのPII・シークレットマスキング (Structured PII & Secret Redaction in Logs)](#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs)
- [耐量子ハイブリッド鍵交換（ML-KEM） (Post-Quantum Hybrid Key Exchange (ML-KEM))](#耐量子ハイブリッド鍵交換ml-kem-post-quantum-hybrid-key-exchange-ml-kem)
- [暗号アジリティ（バージョン付き暗号文エンベロープ） (Cryptographic Agility (Versioned Ciphertext Envelopes))](#暗号アジリティバージョン付き暗号文エンベロープ-cryptographic-agility-versioned-ciphertext-envelopes)
- [k-匿名性による漏洩パスワード検査 (k-Anonymity Breached Password Screening)](#k-匿名性による漏洩パスワード検査-k-anonymity-breached-password-screening)
- [前方秘匿性（ECDHE） (Perfect Forward Secrecy (ECDHE))](#前方秘匿性ecdhe-perfect-forward-secrecy-ecdhe)

---

## Argon2idパスワードハッシュ (Argon2id Password Hashing)

SHA-256などの高速ハッシュや旧式PBKDF2ではなく、メモリハードなArgon2id（メモリコスト・反復回数・並列度を調整）でパスワードをハッシュ化し、GPU/ASICによるクラッキングを防ぐ手法。

**プロンプト例:**

```text
`AuthService` のパスワードハッシュ処理をArgon2id（`memoryCost: 19456`・`timeCost: 2`・`parallelism: 1`）へ移行してください。DoS対策としてパスワード長上限を128バイトとし、ログイン成功時に旧ハッシュを透過的に再ハッシュしてください。
```

**タグ:** `security` `cryptography` `authentication`

**関連用語:** [暗号学的ソルトとサーバーサイドペッパー](./cryptography-and-secrets.md#暗号学的ソルトとサーバーサイドペッパー-cryptographic-salt-server-side-pepper) · [定数時間比較（Constant-Time Comparison）](./cryptography-and-secrets.md#定数時間比較constant-time-comparison-constant-time-comparison) · [アカウント列挙対策](./web-and-api-defense.md#アカウント列挙対策-account-enumeration-defense)

---

## 認証付き暗号（AEAD） (Authenticated Encryption (AEAD))

AES-256-GCMやXChaCha20-Poly1305などの関連データ付き認証暗号（AEAD）を用い、機密性と改ざん検知を同時に保証してパディングオラクル攻撃や暗号文改ざんを防ぐ方式。

**プロンプト例:**

```text
AES-256-GCM（AEAD）で `encryptRecord` と `decryptRecord` を実装してください。暗号化ごとにランダムな96ビットIVを生成し、`tenant_id` と `record_id` をAADとしてバインドして行間の暗号文すり替えを防ぎ、128ビット認証タグを検証してください。
```

**タグ:** `security` `cryptography` `data-protection`

**関連用語:** [Nonce一意性と再利用防止](./cryptography-and-secrets.md#nonce一意性と再利用防止-nonce-uniqueness-reuse-prevention) · [KMSを用いたエンベロープ暗号化](./cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [アプリケーション層フィールドレベル暗号化](./cryptography-and-secrets.md#アプリケーション層フィールドレベル暗号化-application-layer-field-level-encryption) · [UDP接続トークンとチャレンジレスポンス・ハンドシェイク](../game-dev/networking.md#udp接続トークンとチャレンジレスポンスハンドシェイク-udp-connect-token-challenge-response-handshake)

---

## KMSを用いたエンベロープ暗号化 (Envelope Encryption with KMS)

レコード・テナントごとのデータ暗号化鍵（DEK）でローカル暗号化し、DEK自体のみをクラウドKMSの鍵暗号化鍵（KEK）でラップすることで、高速な処理と安全な鍵ローテーションを両立する方式。

**プロンプト例:**

```text
AWS KMSを用いたエンベロープ暗号化モジュールを設計してください。`GenerateDataKey` でDEKを取得し、ペイロードをローカルでAES-256-GCM暗号化して `{ encryptedDek, iv, authTag, ciphertext, keyVersion }` を保存し、使用後にメモリ上の平文DEKをゼロ消去してください。
```

**タグ:** `security` `cryptography` `kms`

**関連用語:** [認証付き暗号（AEAD）](./cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead) · [アプリケーション層フィールドレベル暗号化](./cryptography-and-secrets.md#アプリケーション層フィールドレベル暗号化-application-layer-field-level-encryption) · [ゼロダウンタイムシークレットローテーション](./cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [クレームチェックパターン（Claim-Check Pattern）](../backend/system-architecture.md#クレームチェックパターンclaim-check-pattern-claim-check-pattern)

---

## 定数時間比較（Constant-Time Comparison） (Constant-Time Comparison)

シークレット・HMACダイジェスト・APIキー・リセットトークンの比較に `===` ではなく `crypto.timingSafeEqual` や `hmac.compare_digest` を用い、処理時間差から先頭一致バイトを推測されるタイミング攻撃を防ぐ手法。

**プロンプト例:**

```text
APIキー・CSRFトークン・Webhook署名の `===` 比較をすべて `safeEqual(a, b)` ヘルパーに置き換えてください。両入力をSHA-256でハッシュ化して長さを揃えたうえで `crypto.timingSafeEqual` で比較してください。
```

**タグ:** `security` `cryptography` `side-channel`

**関連用語:** [Webhook HMAC署名検証とリプレイ防止](./web-and-api-defense.md#webhook-hmac署名検証とリプレイ防止-webhook-hmac-signature-replay-protection) · [Argon2idパスワードハッシュ](./cryptography-and-secrets.md#argon2idパスワードハッシュ-argon2id-password-hashing)

---

## 暗号論的擬似乱数生成器（CSPRNG） (Cryptographically Secure PRNG (CSPRNG))

トークン・セッションID・Nonce・ソルト・認証コードの生成には `Math.random()` を一切使わず、OS提供のCSPRNG（`crypto.randomBytes` や `secrets.token_urlsafe`）のみを使用する原則。

**プロンプト例:**

```text
認証・セキュリティ処理での `Math.random()` 使用箇所を監査し、すべてのトークン・OTP・招待コード生成を `crypto.randomBytes` または `crypto.randomInt`（モジュロバイアスのない均一分布）へ置き換えてください。
```

**タグ:** `security` `cryptography` `randomness`

**関連用語:** [セッション固定攻撃対策](./authentication-and-access-control.md#セッション固定攻撃対策-session-fixation-protection) · [Nonce一意性と再利用防止](./cryptography-and-secrets.md#nonce一意性と再利用防止-nonce-uniqueness-reuse-prevention) · [スコープ限定APIキーとプレフィックス設計](./authentication-and-access-control.md#スコープ限定apiキーとプレフィックス設計-scoped-api-keys-prefixing)

---

## 鍵導出関数（HKDF） (Key Derivation Function (HKDF))

単一の高エントロピーマスターシークレットから、用途ごとの `info` コンテキスト文字列を用いてHKDF-SHA256で独立したサブ鍵を導出し、暗号化・MAC・署名間の鍵再利用を防ぐ手法。

**プロンプト例:**

```text
`crypto.hkdfSync('sha256', masterKey, salt, 'app:v1:session-encryption', 32)` を用い、単一のルートシークレットからセッション暗号化・ブラインドインデックス・CSRF HMAC署名用に独立した256ビットサブ鍵を導出してください。
```

**タグ:** `security` `cryptography` `key-management`

**関連用語:** [認証付き暗号（AEAD）](./cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead) · [KMSを用いたエンベロープ暗号化](./cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [暗号化フィールドのブラインドインデックス](./cryptography-and-secrets.md#暗号化フィールドのブラインドインデックス-blind-indexing-for-encrypted-fields)

---

## ゼロダウンタイムシークレットローテーション (Zero-Downtime Secret Rotation)

複数の鍵バージョン（`kid`）を同時保持し、新規署名・暗号化は最新鍵で行いつつ検証・復号は旧鍵も一定期間受け入れることで、稼働中セッションを切断せずに鍵をローテーションする設計。

**プロンプト例:**

```text
JWT署名とWebhook HMAC検証をゼロダウンタイムシークレットローテーション対応にリファクタリングしてください。`{ kid, secret }` の配列を受け取り、常に先頭鍵で新規署名し、検証時は `kid` 一致（または移行期間の旧鍵）を許容して旧鍵使用メトリクスを記録してください。
```

**タグ:** `security` `secrets` `operations`

**関連用語:** [KMSを用いたエンベロープ暗号化](./cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification) · [ランタイムシークレット注入](./cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [宣言的リコンシリエーションループ](../devops/deployment-and-release.md#宣言的リコンシリエーションループ-declarative-reconciliation-loop) · [環境変数注入設定（Twelve-Factor Config）](../devops/deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config)

---

## ランタイムシークレット注入 (Runtime Secrets Injection)

`.env` ファイルのコミットやコンテナイメージへの埋め込みを避け、IAM/OIDCワークロードID経由でVaultやAWS/GCP Secret Managerから起動時・実行時に動的取得する設計。

**プロンプト例:**

```text
デプロイ設定からハードコードされた秘密情報や `.env.production` 参照を削除し、ワークロードIDでAWS Secrets Managerから起動時に取得してメモリ内のみ保持し、必須シークレット欠落時は即座に失敗するローダーを実装してください。
```

**タグ:** `security` `secrets` `cloud`

**関連用語:** [短命エフェメラル認証情報](./authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials) · [ゼロダウンタイムシークレットローテーション](./cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [プリコミットシークレットスキャンとプッシュ保護](./cryptography-and-secrets.md#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection) · [Initコンテナ](../devops/containers-and-orchestration.md#initコンテナ-init-container) · [環境変数注入設定（Twelve-Factor Config）](../devops/deployment-and-release.md#環境変数注入設定twelve-factor-config-environment-injected-configuration-12-factor-config) · [システムプロンプト漏洩（OWASP LLM07）](../ai-engineering/failure-modes-and-anti-patterns.md#システムプロンプト漏洩owasp-llm07-system-prompt-leakage-owasp-llm07)

---

## 暗号化フィールドのブラインドインデックス (Blind Indexing for Encrypted Fields)

AEAD暗号化されたPIIカラムと併せて、専用のHKDF導出鍵で計算したHMACダイジェストを保存し、平文を露出させずにデータベースで完全一致検索（`WHERE email_bidx = $1`）を可能にする手法。

**プロンプト例:**

```text
暗号化された `users.email` カラムにブラインドインデックスを追加してください。メールアドレスを正規化・小文字化してHKDF導出の `email_index_key` でHMAC-SHA256を計算し、インデックス付き `email_bidx` カラムで検索してからAES-GCMの `email_enc` を復号してください。
```

**タグ:** `security` `cryptography` `database`

**関連用語:** [アプリケーション層フィールドレベル暗号化](./cryptography-and-secrets.md#アプリケーション層フィールドレベル暗号化-application-layer-field-level-encryption) · [鍵導出関数（HKDF）](./cryptography-and-secrets.md#鍵導出関数hkdf-key-derivation-function-hkdf) · [複合インデックス（左端一致の原則）](../backend/database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix)

---

## アプリケーション層フィールドレベル暗号化 (Application-Layer Field-Level Encryption)

マイナンバー・OAuthリフレッシュトークン・Webhookシークレット等の高機密属性をDB書き込み前にアプリ層で暗号化し、SQLダンプ漏洩やDBA権限悪用時でも平文露出を防ぐ手法。

**プロンプト例:**

```text
`integration_credentials.access_token` と `refresh_token` にアプリケーション層フィールドレベル暗号化を実装してください。永続化前にAES-256-GCMで暗号化して鍵バージョンを埋め込み、ORMログやバックアップに平文が出ないようにしてください。
```

**タグ:** `security` `cryptography` `privacy`

**関連用語:** [認証付き暗号（AEAD）](./cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead) · [KMSを用いたエンベロープ暗号化](./cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [暗号化フィールドのブラインドインデックス](./cryptography-and-secrets.md#暗号化フィールドのブラインドインデックス-blind-indexing-for-encrypted-fields) · [プロンプトPIIマスキング・トークン化](../ai-engineering/evaluation-and-guardrails.md#プロンプトpiiマスキングトークン化-pii-redaction-tokenization)

---

## Ed25519デジタル署名 (Ed25519 Digital Signatures)

トークン・Webhook・ライセンスファイル・リリース成果物の署名にモダンな楕円曲線署名Ed25519を採用する手法。高速検証、64バイトの軽量署名、Nonce再利用脆弱性への耐性を備える。

**プロンプト例:**

```text
Ed25519（`crypto.sign(null, payload, privateKey)`）でライセンスとリリースマニフェストの署名を実装してください。正規化JSONをオフライン署名し、検証側には `kid` 付き32バイト公開鍵のみを配布し、署名・期限検証失敗時は拒否してください。
```

**タグ:** `security` `cryptography` `signing`

**関連用語:** [HSM／KMSバックエンド非対称署名](./cryptography-and-secrets.md#hsmkmsバックエンド非対称署名-hsm-kms-backed-asymmetric-signing) · [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification) · [アーティファクト署名](../devops/ci-cd-pipelines.md#アーティファクト署名-artifact-signing)

---

## 証明書ピンニングと証明書の透明性 (Certificate Pinning & Transparency)

モバイル・デスクトップクライアントに期待するSPKI公開鍵のSHA-256ハッシュをバックアップピンと共に固定し、不正CAやローカルMITMプロキシによる盗聴を遮断する手法。

**プロンプト例:**

```text
モバイルHTTPクライアントの `api.example.com` 通信にTLS SPKI公開鍵ピンニングを実装してください。現行の中間CA公開鍵ハッシュと事前生成バックアップピンを両方設定し、TLS 1.3以上を強制して不一致時はフェイルクローズしてください。
```

**タグ:** `security` `tls` `mobile`

**関連用語:** [相互TLS（mTLS）](./authentication-and-access-control.md#相互tlsmtls-mutual-tls-mtls) · [Ed25519デジタル署名](./cryptography-and-secrets.md#ed25519デジタル署名-ed25519-digital-signatures) · [クロックスキューと証明書サイレント失効クリフ](../devops/failure-modes-and-anti-patterns.md#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff)

---

## プリコミットシークレットスキャンとプッシュ保護 (Pre-Commit Secret Scanning & Push Protection)

`gitleaks` や `trufflehog` などのローカルフックとリポジトリのプッシュ保護を組み合わせ、APIキー・秘密鍵・高エントロピー認証情報がGit履歴に混入する前にブロックする仕組み。

**プロンプト例:**

```text
`gitleaks` をプリコミットフックとCIのPRゲートに組み込んでください。自社 `sk_live_` APIキープレフィックス用のカスタム正規表現ルールを追加し、ドキュメント化されたテストフィクスチャ以外で認証情報を検知したらパイプラインを失敗させてください。
```

**タグ:** `security` `secrets` `devsecops`

**関連用語:** [ランタイムシークレット注入](./cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [スコープ限定APIキーとプレフィックス設計](./authentication-and-access-control.md#スコープ限定apiキーとプレフィックス設計-scoped-api-keys-prefixing) · [構造化ログのPII・シークレットマスキング](./cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates)

---

## 暗号学的ソルトとサーバーサイドペッパー (Cryptographic Salt & Server-Side Pepper)

DBに保存するユーザー固有のランダムソルトと、シークレットマネージャー管理のアプリ側ペッパー（HMAC-SHA256前処理）を組み合わせ、DB単体漏洩時のオフライン解析を無効化する手法。

**プロンプト例:**

```text
Argon2idパスワードフローにバージョン管理されたサーバーサイドペッパーを追加してください。Secrets Managerから取得した鍵（DB非保存）で `HMAC-SHA256(pepperKey, password)` を事前計算し、16バイトの固有ランダムソルトと共にArgon2idでハッシュ化してください。
```

**タグ:** `security` `cryptography` `authentication`

**関連用語:** [Argon2idパスワードハッシュ](./cryptography-and-secrets.md#argon2idパスワードハッシュ-argon2id-password-hashing) · [暗号論的擬似乱数生成器（CSPRNG）](./cryptography-and-secrets.md#暗号論的擬似乱数生成器csprng-cryptographically-secure-prng-csprng) · [ランタイムシークレット注入](./cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection)

---

## Nonce一意性と再利用防止 (Nonce Uniqueness & Reuse Prevention)

AES-GCMやChaCha20で同一鍵下のIV/Nonce再利用を絶対に防ぐ設計（192ビット乱数NonceのXChaCha20-Poly1305採用やDEKの定期ローテーション）。1度の再利用で機密性と認証が崩壊するため極めて重要。

**プロンプト例:**

```text
全AES-256-GCM呼び出し箇所のNonce再利用リスクを監査してください。固定IVやリセットされ得るカウンターIVを排除し、高頻度暗号化はXChaCha20-Poly1305（192ビットCSPRNG Nonce）へ移行するかDEKを定期ローテーションし、一意性の単体テストを追加してください。
```

**タグ:** `security` `cryptography` `aead`

**関連用語:** [認証付き暗号（AEAD）](./cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead) · [暗号論的擬似乱数生成器（CSPRNG）](./cryptography-and-secrets.md#暗号論的擬似乱数生成器csprng-cryptographically-secure-prng-csprng) · [UDP接続トークンとチャレンジレスポンス・ハンドシェイク](../game-dev/networking.md#udp接続トークンとチャレンジレスポンスハンドシェイク-udp-connect-token-challenge-response-handshake)

---

## OPAQUE／非対称PAKE認証 (OPAQUE / Asymmetric PAKE Authentication)

拡張パスワード認証鍵交換（OPAQUE）を用いて平文パスワードをクライアント端末から一切送信せず、サーバーDBが漏洩しても事前計算攻撃を防げるゼロ知識認証プロトコル。

**プロンプト例:**

```text
ゼロ知識ボルト向けにOPAQUE（aPAKE）プロトコルを用いた認証フローを設計してください。生パスワードをクライアント外へ一切出さず、クライアント側でボルト復号用のExport Keyを導出し、サーバーにはOPAQUE登録レコードのみを保存してください。
```

**タグ:** `security` `cryptography` `authentication`

**関連用語:** [Argon2idパスワードハッシュ](./cryptography-and-secrets.md#argon2idパスワードハッシュ-argon2id-password-hashing) · [WebAuthnとパスキー（Passkeys）](./authentication-and-access-control.md#webauthnとパスキーpasskeys-webauthn-passkeys)

---

## HSM／KMSバックエンド非対称署名 (HSM / KMS-Backed Asymmetric Signing)

秘密署名鍵をエクスポート不可のHSMやクラウドKMS内部に閉じ込め、JWT・証明書・リリース成果物の署名をリモート `Sign` API経由で行うことで、秘密鍵がアプリメモリに触れないようにする設計。

**プロンプト例:**

```text
OIDC IDトークン署名をローカルPEMファイルからAWS KMSの非対称 `ECDSA_SHA_256`（`ECC_NIST_P256`）へ移行してください。`kms.Sign` でJWT署名を生成し、`/.well-known/jwks.json` でKMS公開鍵を配信してください。
```

**タグ:** `security` `cryptography` `kms`

**関連用語:** [Ed25519デジタル署名](./cryptography-and-secrets.md#ed25519デジタル署名-ed25519-digital-signatures) · [KMSを用いたエンベロープ暗号化](./cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification)

---

## 構造化ログのPII・シークレットマスキング (Structured PII & Secret Redaction in Logs)

ログがプロセス外へ出力される前に、`Authorization`・`Cookie`・APIキー・個人情報などを一元的なロガー設定で自動マスクし、監視ツールやエラー追跡サービスへの漏洩を防ぐ手法。

**プロンプト例:**

```text
Pino構造化ロガーに厳格な `redact` パス（`req.headers.authorization`・`req.headers.cookie`・`*.password`・`*.token`・`*.ssn`）とBearerトークン・`sk_live_` キー用の正規表現スクラバーを設定し、DatadogやSentryへの漏洩を防いでください。
```

**タグ:** `security` `logging` `privacy`

**関連用語:** [アプリケーション層フィールドレベル暗号化](./cryptography-and-secrets.md#アプリケーション層フィールドレベル暗号化-application-layer-field-level-encryption) · [プリコミットシークレットスキャンとプッシュ保護](./cryptography-and-secrets.md#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection) · [構造化ロギング](../devops/observability-and-sre.md#構造化ロギング-structured-logging) · [OpenTelemetry（OTel）計装](../devops/observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [プロンプトPIIマスキング・トークン化](../ai-engineering/evaluation-and-guardrails.md#プロンプトpiiマスキングトークン化-pii-redaction-tokenization) · [ログストリーム分離（非バッファ `stdout`/`stderr` 出力）](../devops/observability-and-sre.md#ログストリーム分離非バッファ-stdoutstderr-出力-log-stream-decoupling-unbuffered-stdoutstderr) · [ベクトルおよび埋め込みの脆弱性（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#ベクトルおよび埋め込みの脆弱性owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

---

## 耐量子ハイブリッド鍵交換（ML-KEM） (Post-Quantum Hybrid Key Exchange (ML-KEM))

TLS 1.3や鍵カプセル化において従来の楕円曲線鍵交換（X25519）とNIST標準の耐量子格子KEM（ML-KEM-768）を組み合わせ、従来暗号の安全性を維持しつつ「今盗んで後で復号（HNDL）」攻撃を防ぐ手法。

**プロンプト例:**

```text
TLS 1.3エッジプロキシ設定を更新し、`X25519MLKEM768` を優先する耐量子ハイブリッド鍵交換を有効化してください（レガシークライアント向けに `X25519` へフォールバック）。CIでOpenSSL 3.5+を用いたハンドシェイク検証も追加してください。
```

**タグ:** `security` `cryptography` `tls`

**関連用語:** [暗号アジリティ（バージョン付き暗号文エンベロープ）](./cryptography-and-secrets.md#暗号アジリティバージョン付き暗号文エンベロープ-cryptographic-agility-versioned-ciphertext-envelopes) · [前方秘匿性（ECDHE）](./cryptography-and-secrets.md#前方秘匿性ecdhe-perfect-forward-secrecy-ecdhe) · [鍵導出関数（HKDF）](./cryptography-and-secrets.md#鍵導出関数hkdf-key-derivation-function-hkdf)

---

## 暗号アジリティ（バージョン付き暗号文エンベロープ） (Cryptographic Agility (Versioned Ciphertext Envelopes))

暗号文や署名にアルゴリズム識別子と鍵バージョンを明示的に埋め込み、抽象インターフェース越しに暗号処理を実装することで、無停止かつ段階的に旧アルゴリズム廃止や耐量子移行を行える設計。

**プロンプト例:**

```text
暗号アジリティを意識して暗号化サービスをリファクタリングしてください。全暗号文を `version`・`alg`（例：`aes-256-gcm`）・`kid` を持つバージョン付きエンベロープにし、復号時は許可アルゴリズム一覧で検証したうえで振り分け、旧バージョンを再暗号化するバッチ処理を追加してください。
```

**タグ:** `security` `cryptography` `architecture`

**関連用語:** [耐量子ハイブリッド鍵交換（ML-KEM）](./cryptography-and-secrets.md#耐量子ハイブリッド鍵交換ml-kem-post-quantum-hybrid-key-exchange-ml-kem) · [KMSを用いたエンベロープ暗号化](./cryptography-and-secrets.md#kmsを用いたエンベロープ暗号化-envelope-encryption-with-kms) · [ゼロダウンタイムシークレットローテーション](./cryptography-and-secrets.md#ゼロダウンタイムシークレットローテーション-zero-downtime-secret-rotation) · [認証付き暗号（AEAD）](./cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead)

---

## k-匿名性による漏洩パスワード検査 (k-Anonymity Breached Password Screening)

会員登録やパスワード変更時に候補パスワードのSHA-1ハッシュをローカル計算し、先頭5文字だけを漏洩データベースAPI（HIBP等）へ送信して残り接尾辞をメモリ内で照合することで、平文や完全ハッシュを送らずに侵害済みパスワードを拒否する手法。

**プロンプト例:**

```text
登録・パスワード変更ハンドラにk-匿名性漏洩パスワード検査を追加してください。大文字SHA-1の先頭5文字を `Add-Padding: true` 付きで `https://api.pwnedpasswords.com/range/<prefix5>` へ問い合わせ、ローカルで接尾辞を照合して一致時は拒否し、1.5秒タイムアウト時は計測ログを残してフェイルオープンにしてください。
```

**タグ:** `security` `authentication` `privacy`

**関連用語:** [Argon2idパスワードハッシュ](./cryptography-and-secrets.md#argon2idパスワードハッシュ-argon2id-password-hashing) · [暗号学的ソルトとサーバーサイドペッパー](./cryptography-and-secrets.md#暗号学的ソルトとサーバーサイドペッパー-cryptographic-salt-server-side-pepper) · [クレデンシャルスタッフィングおよび自動化悪用対策](./hardening-and-supply-chain.md#クレデンシャルスタッフィングおよび自動化悪用対策-credential-stuffing-automated-abuse-defense)

---

## 前方秘匿性（ECDHE） (Perfect Forward Secrecy (ECDHE))

TLS 1.3やTLS 1.2のECDHEなど一時鍵交換を強制し、セッションごとに使い捨ての鍵を生成することで、将来サーバーの長期秘密鍵が漏洩しても過去に記録された通信を復号できないようにする暗号特性。

**プロンプト例:**

```text
NginxとEnvoyのTLS設定を前方秘匿性（PFS）向けに強化してください。TLS 1.0/1.1と静的RSA鍵交換を無効化し、TLS 1.3を優先しつつTLS 1.2フォールバックは `ECDHE-*` のAEAD暗号スイートのみに限定し、セッションチケット鍵の長期使い回しを禁止してください。
```

**タグ:** `security` `cryptography` `tls`

**関連用語:** [耐量子ハイブリッド鍵交換（ML-KEM）](./cryptography-and-secrets.md#耐量子ハイブリッド鍵交換ml-kem-post-quantum-hybrid-key-exchange-ml-kem) · [相互TLS（mTLS）](./authentication-and-access-control.md#相互tlsmtls-mutual-tls-mtls) · [証明書ピンニングと証明書の透明性](./cryptography-and-secrets.md#証明書ピンニングと証明書の透明性-certificate-pinning-transparency)
