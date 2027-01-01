---
title: "セキュリティ障害モードとアンチパターン"
domain: security
topic: failure-modes-and-anti-patterns
lang: ja
tags:
  - security
  - failure-modes-and-anti-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/security/failure-modes-and-anti-patterns.md) | [繁體中文](../../zh-Hant/security/failure-modes-and-anti-patterns.md) | **日本語**

# セキュリティ障害モードとアンチパターン

> **セキュリティ** — 本番システムの信頼境界を破る繊細なセキュリティのエッジケース、攻撃クラス、よくある実装アンチパターン。

## このページの用語

- [混乱した使節問題（Confused Deputy Problem） (Confused Deputy Problem)](#混乱した使節問題confused-deputy-problem-confused-deputy-problem)
- [TOCTOU（検査と使用の時間差）競合状態 (TOCTOU (Time-of-Check to Time-of-Use) Race Condition)](#toctou検査と使用の時間差競合状態-toctou-time-of-check-to-time-of-use-race-condition)
- [JWTアルゴリズム混同（`alg: none` と鍵混同） (JWT Algorithm Confusion (`alg: none` & Key Confusion))](#jwtアルゴリズム混同alg-none-と鍵混同-jwt-algorithm-confusion-alg-none-key-confusion)
- [パディングオラクル攻撃（Padding Oracle Attack） (Padding Oracle Attack)](#パディングオラクル攻撃padding-oracle-attack-padding-oracle-attack)
- [二次インジェクション（Second-Order Injection） (Second-Order Injection)](#二次インジェクションsecond-order-injection-second-order-injection)
- [NoSQLおよびORM演算子インジェクション (NoSQL & ORM Operator Injection)](#nosqlおよびorm演算子インジェクション-nosql-orm-operator-injection)
- [OSコマンドインジェクションと引数インジェクション (OS Command Injection & Argument Injection)](#osコマンドインジェクションと引数インジェクション-os-command-injection-argument-injection)
- [サーバーサイドテンプレートインジェクション（SSTI） (Server-Side Template Injection (SSTI))](#サーバーサイドテンプレートインジェクションssti-server-side-template-injection-ssti)
- [XXE（XML外部エンティティ攻撃）とBillion Laughs (XXE (XML External Entity) & Billion Laughs)](#xxexml外部エンティティ攻撃とbillion-laughs-xxe-xml-external-entity-billion-laughs)
- [Zip Slipと展開爆弾（Decompression Bomb） (Zip Slip & Decompression Bombs)](#zip-slipと展開爆弾decompression-bomb-zip-slip-decompression-bombs)
- [Unicode正規化およびホモグラフバイパス (Unicode Normalization & Homograph Bypass)](#unicode正規化およびホモグラフバイパス-unicode-normalization-homograph-bypass)
- [Webキャッシュポイズニングとキャッシュデセプション (Web Cache Poisoning & Cache Deception)](#webキャッシュポイズニングとキャッシュデセプション-web-cache-poisoning-cache-deception)
- [HTTP Hostヘッダーインジェクション (HTTP Host Header Injection)](#http-hostヘッダーインジェクション-http-host-header-injection)
- [プロキシヘッダーIP偽装（`X-Forwarded-For` の盲信） (Proxy Header Spoofing (`X-Forwarded-For` Trust))](#プロキシヘッダーip偽装x-forwarded-for-の盲信-proxy-header-spoofing-x-forwarded-for-trust)
- [DOMクロバリング（DOM Clobbering） (DOM Clobbering)](#domクロバリングdom-clobbering-dom-clobbering)
- [安全でない `postMessage` オリジン検証 (Insecure `postMessage` Origin Handling)](#安全でない-postmessage-オリジン検証-insecure-postmessage-origin-handling)
- [OAuthミックスアップ攻撃とログインCSRF (OAuth Mix-Up & Login CSRF)](#oauthミックスアップ攻撃とログインcsrf-oauth-mix-up-login-csrf)
- [機能レベル認可不備（BFLA） (Broken Function Level Authorization (BFLA))](#機能レベル認可不備bfla-broken-function-level-authorization-bfla)
- [クライアントバンドルおよびイメージ層へのシークレット漏洩 (Secrets Leakage in Client Bundles & Image Layers)](#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)
- [サブドメイン乗っ取り（ダングリングDNS） (Subdomain Takeover (Dangling DNS))](#サブドメイン乗っ取りダングリングdns-subdomain-takeover-dangling-dns)
- [JWTヘッダーパラメータインジェクション（`jku`・`kid`・`jwk`） (JWT Header Parameter Injection (`jku`, `kid`, `jwk`))](#jwtヘッダーパラメータインジェクションjkukidjwk-jwt-header-parameter-injection-jku-kid-jwk)
- [クライアントサイドデシンク（CSD）とポーズベースデシンク (Client-Side Desync (CSD) & Pause-Based Desync)](#クライアントサイドデシンクcsdとポーズベースデシンク-client-side-desync-csd-pause-based-desync)
- [シングルパケット上限超過競合状態 (Single-Packet Limit-Overrun Race Condition)](#シングルパケット上限超過競合状態-single-packet-limit-overrun-race-condition)
- [GraphQLエイリアス・バッチングによるレート制限回避 (GraphQL Alias & Query Batching Rate-Limit Bypass)](#graphqlエイリアスバッチングによるレート制限回避-graphql-alias-query-batching-rate-limit-bypass)
- [クロスサイトリーク（XS-Leaks） (Cross-Site Leaks (XS-Leaks))](#クロスサイトリークxs-leaks-cross-site-leaks-xs-leaks)
- [DNSリバインディングと検証時IPバイパス (DNS Rebinding & Time-of-Check IP Bypass)](#dnsリバインディングと検証時ipバイパス-dns-rebinding-time-of-check-ip-bypass)

---

## 混乱した使節問題（Confused Deputy Problem） (Confused Deputy Problem)

低権限の呼び出し元が高権限サービスを騙し、サービス自身が持つ環境権限を使って本来アクセスできないリソースへ操作を行わせてしまう権限悪用の障害モード。

**プロンプト例:**

```text
クロスアカウントのAWS STS AssumeRoleと内部課金ワーカーに混乱した使節問題（Confused Deputy Problem）がないか監査してください。すべての `AssumeRole` 信頼ポリシーにテナント固有の推測不可能な `ExternalId` を必須とし、共有スーパーユーザーではなく呼び出し元の制限付きトークンを伝播させてください。
```

**タグ:** `security` `authorization` `anti-pattern`

**関連用語:** [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [マルチテナント分離](./authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [最小権限の原則（Principle of Least Privilege）](./hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [BOLA／IDOR（オブジェクトレベル認可不備）対策](./web-and-api-defense.md#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention) · [エージェントツールの混乱した代理人問題（Confused Deputy）](../ai-engineering/failure-modes-and-anti-patterns.md#エージェントツールの混乱した代理人問題confused-deputy-confused-deputy-in-agent-tooling)

---

## TOCTOU（検査と使用の時間差）競合状態 (TOCTOU (Time-of-Check to Time-of-Use) Race Condition)

残高・クォータ・権限・パスなどのセキュリティ検証と後続の状態変更がアトミックでないため、並行リクエストやシンボリックリンク差し替えで検証をすり抜けられる脆弱性。

**プロンプト例:**

```text
クーポン適用とウォレット送金のTOCTOU競合状態を排除してください。`SELECT` 後の `UPDATE` を単一のアトミック条件付き更新（`UPDATE wallets SET balance = balance - $1 WHERE id = $2 AND balance >= $1 RETURNING balance`）へ置き換え、ファイル操作は `stat()` 後の `open()` を避けて `O_NOFOLLOW` で直接開いてください。
```

**タグ:** `security` `concurrency` `edge-case`

**関連用語:** [悲観的ロック（FOR UPDATE / SKIP LOCKED）](../backend/database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [楽観的ロック](../backend/database-modeling.md#楽観的ロック-optimistic-locking) · [パストラバーサル対策とパス正規化](./web-and-api-defense.md#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization) · [べき等性](../backend/api-design.md#べき等性-idempotency) · [ライトスキュー異常（Write Skew）](../backend/database-modeling.md#ライトスキュー異常write-skew-write-skew-anomaly) · [決定論的並行テスト](../testing/reliability-and-test-quality.md#決定論的並行テスト-deterministic-concurrency-testing)

---

## JWTアルゴリズム混同（`alg: none` と鍵混同） (JWT Algorithm Confusion (`alg: none` & Key Confusion))

攻撃者が操作可能なJWTの `alg` ヘッダーを信頼してしまい、`alg: none` による署名スキップや、サーバーの公開鍵をHMAC秘密鍵として使ったHS256トークン偽造を許す障害モード。

**プロンプト例:**

```text
JWT検証ミドルウェアをJWTアルゴリズム混同から保護してください。`jwtVerify` に明示的な `algorithms: ['EdDSA']`（または `['RS256']`）許可リストを渡し、`alg: none` を拒否するとともに、非対称公開鍵が対称HMAC検証器に渡されないよう鍵種別を厳格に分離してください。
```

**タグ:** `security` `jwt` `failure-mode`

**関連用語:** [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification) · [Ed25519デジタル署名](./cryptography-and-secrets.md#ed25519デジタル署名-ed25519-digital-signatures) · [HSM／KMSバックエンド非対称署名](./cryptography-and-secrets.md#hsmkmsバックエンド非対称署名-hsm-kms-backed-asymmetric-signing)

---

## パディングオラクル攻撃（Padding Oracle Attack） (Padding Oracle Attack)

エラーメッセージやステータスコード、応答時間の違いからブロック暗号（AES-CBCのPKCS#7等）のパディング妥当性が漏れ、鍵なしで暗号文の復号や改ざんを許すサイドチャネル障害モード。

**プロンプト例:**

```text
レガシートークン復号処理のパディングオラクルを排除してください。認証なし `AES-256-CBC` を `AES-256-GCM`（AEAD）へ移行し、平文処理前に認証タグを検証したうえで、すべての復号失敗を均一な応答時間で単一の `400 Invalid token` として返してください。
```

**タグ:** `security` `cryptography` `side-channel`

**関連用語:** [認証付き暗号（AEAD）](./cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead) · [定数時間比較（Constant-Time Comparison）](./cryptography-and-secrets.md#定数時間比較constant-time-comparison-constant-time-comparison) · [Nonce一意性と再利用防止](./cryptography-and-secrets.md#nonce一意性と再利用防止-nonce-uniqueness-reuse-prevention)

---

## 二次インジェクション（Second-Order Injection） (Second-Order Injection)

保存時はパラメータ化クエリ等で安全に格納された外部入力を、後からDBより読み出した際に「信頼済みデータ」と誤認して動的SQLやシェルコマンド、HTMLメールへ直接埋め込んでしまう脆弱性。

**プロンプト例:**

```text
バッチのレポート生成と管理者エクスポート処理に二次インジェクション（Second-Order Injection）がないか監査してください。DBから取得した `users.display_name` や `orgs.slug` もすべてのシンクで非信頼データとして扱い、動的フィルタはパラメータ化し、HTMLメール出力前に文脈に応じたエンコードを行ってください。
```

**タグ:** `security` `injection` `edge-case`

**関連用語:** [パラメータ化クエリとSQLインジェクション対策](./web-and-api-defense.md#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense) · [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [多層防御（Defense in Depth）](./hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [間接プロンプトインジェクション](../ai-engineering/evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection)

---

## NoSQLおよびORM演算子インジェクション (NoSQL & ORM Operator Injection)

リクエストのJSONオブジェクトやクエリ文字列（MongoDBの `{ "$ne": null }` やORMのネスト演算子など）を検証せずクエリビルダーへ直接渡し、認証回避や不正データ取得を許す障害モード。

**プロンプト例:**

```text
`POST /auth/login` と `GET /api/orders` のNoSQL・ORM演算子インジェクションを修正してください。すべての入力を厳格なZodプリミティブスキーマ（`z.any()` 禁止、`z.string()` 等）で検証し、`$` 始まりや `.` を含むキーを拒否し、許可リスト済みのスカラー項目のみORMへ渡してください。
```

**タグ:** `security` `injection` `database`

**関連用語:** [パラメータ化クエリとSQLインジェクション対策](./web-and-api-defense.md#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense) · [マスアサインメント対策](./web-and-api-defense.md#マスアサインメント対策-mass-assignment-protection) · [プロトタイプ汚染対策](./web-and-api-defense.md#プロトタイプ汚染対策-prototype-pollution-defense) · [構造化クエリフィルタリング＆ソート](../backend/api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation)

---

## OSコマンドインジェクションと引数インジェクション (OS Command Injection & Argument Injection)

ユーザー入力を結合してシェル経由（`exec`、`shell: true`、`sh -c`）でサブプロセスを起動する、あるいは `-` で始まる文字列を検証せず渡して危険なオプションフラグ（`git --upload-pack=...` 等）として解釈させるアンチパターン。

**プロンプト例:**

```text
メディア変換とGitヘルパーからOSコマンドインジェクションおよび引数インジェクションを排除してください。`child_process.exec` を `shell: false` の `execFile` と明示的な引数配列に置き換え、ユーザー指定のファイル名やrefの前に `--` を挿入し、`-` で始まる入力を拒否してください。
```

**タグ:** `security` `injection` `anti-pattern`

**関連用語:** [パラメータ化クエリとSQLインジェクション対策](./web-and-api-defense.md#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense) · [信頼できないコードのサンドボックス実行](./hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [パストラバーサル対策とパス正規化](./web-and-api-defense.md#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization) · [ディストロレスイメージ](../devops/containers-and-orchestration.md#ディストロレスイメージ-distroless-image) · [ツール実行サンドボックス隔離](../ai-engineering/agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [不適切な出力処理対策（OWASP LLM05）](../ai-engineering/evaluation-and-guardrails.md#不適切な出力処理対策owasp-llm05-improper-output-handling-defense)

---

## サーバーサイドテンプレートインジェクション（SSTI） (Server-Side Template Injection (SSTI))

非信頼のユーザー入力をデータコンテキストとして渡さず、Jinja2・Handlebars・EJS等のテンプレートソース文字列へ直接結合してコンパイルしてしまい、リモートコード実行（RCE）へ発展する深刻なアンチパターン。

**プロンプト例:**

```text
カスタム請求書メールのレンダラーからSSTIを排除してください。コンパイル前にユーザー文字列をテンプレートへ結合せず必ずコンテキスト変数として渡し、ユーザー編集可能なテンプレートには厳格なプロパティ許可リスト付きのロジックレステンプレート（Mustache/Liquid）を採用してください。
```

**タグ:** `security` `injection` `web`

**関連用語:** [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [信頼できないコードのサンドボックス実行](./hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [二次インジェクション（Second-Order Injection）](./failure-modes-and-anti-patterns.md#二次インジェクションsecond-order-injection-second-order-injection)

---

## XXE（XML外部エンティティ攻撃）とBillion Laughs (XXE (XML External Entity) & Billion Laughs)

XML・SVG・SAML・Office文書パーサーでDTD処理や外部エンティティ解決が有効なままになり、ローカルファイル読み取り・SSRF・指数関数的エンティティ展開（Billion Laughs）によるメモリ枯渇を許す障害モード。

**プロンプト例:**

```text
SAMLアサーションとSVGアップロードのパーサーをXXEおよびBillion Laughsから保護してください。DTD宣言（`disallow-doctype-decl`）・外部エンティティ・XIncludeを明示的に無効化し、パース前に最大ノード数とペイロードサイズ上限を強制してください。
```

**タグ:** `security` `parsing` `denial-of-service`

**関連用語:** [安全なファイルアップロード検証とサンドボックス化](./web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [安全なデシリアライズとフォーマット強化](./hardening-and-supply-chain.md#安全なデシリアライズとフォーマット強化-safe-deserialization-format-hardening) · [プロパティベーステスト（PBT）](../testing/boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt)

---

## Zip Slipと展開爆弾（Decompression Bomb） (Zip Slip & Decompression Bombs)

悪意ある `.zip`/`.tar` 内の `../` やシンボリックリンクで展開先ディレクトリ外を上書きするZip Slipと、数KBの圧縮データから数GBを展開してディスク・メモリを枯渇させる展開爆弾の障害モード。

**プロンプト例:**

```text
アーカイブ取り込みの展開処理をZip Slipと展開爆弾から保護してください。各エントリの正規化パスが展開ルート配下に収まることを検証し、シンボリックリンク／ハードリンクを拒否し、ストリーム展開中に総展開バイト数・ファイル数・圧縮率の上限を強制してください。
```

**タグ:** `security` `filesystem` `denial-of-service`

**関連用語:** [パストラバーサル対策とパス正規化](./web-and-api-defense.md#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization) · [安全なファイルアップロード検証とサンドボックス化](./web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [安全なデシリアライズとフォーマット強化](./hardening-and-supply-chain.md#安全なデシリアライズとフォーマット強化-safe-deserialization-format-hardening) · [定数メモリ・ストリーミングI/O](../backend/concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [非Rootコンテナ実行ユーザー](../devops/containers-and-orchestration.md#非rootコンテナ実行ユーザー-non-root-container-user) · [検疫パターン（Quarantine Pattern）](../backend/system-architecture.md#検疫パターンquarantine-pattern-quarantine-pattern)

---

## Unicode正規化およびホモグラフバイパス (Unicode Normalization & Homograph Bypass)

許可リストやサニタイズ、一意性チェックがUnicode正規化（NFKC/NFC）やケースフォールディングより前に実行され、全角文字や見た目が同じ異体字（ホモグラフ）が下流で危険なASCIIへ変換されて検証をすり抜けるエッジケース。

**プロンプト例:**

```text
ユーザー名登録とURL・パス検証のUnicode正規化バイパスを修正してください。セキュリティ検証や一意性チェックの前にNFC（識別子はNFKC）正規化とケースフォールディングを適用し、混在スクリプトのホモグラフや双方向制御文字（`U+202E`）を拒否してください。
```

**タグ:** `security` `validation` `edge-case`

**関連用語:** [パストラバーサル対策とパス正規化](./web-and-api-defense.md#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization) · [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [アカウント列挙対策](./web-and-api-defense.md#アカウント列挙対策-account-enumeration-defense) · [Unicode・ロケール境界テスト](../testing/failure-modes-and-anti-patterns.md#unicodeロケール境界テスト-unicode-locale-edge-case-testing) · [RTL・双方向テキスト（BiDi）レイアウト破綻](../ui-ux/failure-modes-and-anti-patterns.md#rtl双方向テキストbidiレイアウト破綻-rtl-bidirectional-bidi-layout-breakage)

---

## Webキャッシュポイズニングとキャッシュデセプション (Web Cache Poisoning & Cache Deception)

キャッシュキーに含まれないヘッダー（`X-Forwarded-Host` 等）で共有キャッシュへ悪意ある応答を混入するキャッシュポイズニングと、拡張子ルールを悪用して `/account/nonexistent.css` のような認証済み応答をCDNに保存させるキャッシュデセプション。

**プロンプト例:**

```text
Webキャッシュポイズニングとキャッシュデセプション対策を実施してください。すべての認証済み応答に `Cache-Control: private, no-store` を設定し、応答に影響するヘッダーは削除するかキャッシュキー（`Vary`）に含め、動的ルートの不要な末尾パスセグメントは404で拒否してください。
```

**タグ:** `security` `caching` `web`

**関連用語:** [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [HTTPリクエストスマグリング対策](./web-and-api-defense.md#httpリクエストスマグリング対策-http-request-smuggling-mitigation) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)

---

## HTTP Hostヘッダーインジェクション (HTTP Host Header Injection)

非信頼なリクエストの `Host` や `X-Forwarded-Host` ヘッダーから絶対URL（パスワードリセットリンク、招待メール、OAuthコールバック等）を生成してしまい、トークン横取りやキャッシュ汚染を許すアンチパターン。

**プロンプト例:**

```text
パスワードリセットと招待メール生成処理からHTTP Hostヘッダーインジェクションを排除してください。`req.headers.host` や `x-forwarded-host` を使わずサーバー設定の `APP_PUBLIC_ORIGIN` 環境変数のみからベースURLを生成し、リバースプロキシで `Host` 許可リストを強制してください。
```

**タグ:** `security` `web` `anti-pattern`

**関連用語:** [オープンリダイレクト対策](./web-and-api-defense.md#オープンリダイレクト対策-open-redirect-prevention) · [Webキャッシュポイズニングとキャッシュデセプション](./failure-modes-and-anti-patterns.md#webキャッシュポイズニングとキャッシュデセプション-web-cache-poisoning-cache-deception) · [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting)

---

## プロキシヘッダーIP偽装（`X-Forwarded-For` の盲信） (Proxy Header Spoofing (`X-Forwarded-For` Trust))

信頼済みプロキシのホップ数を検証せずに `X-Forwarded-For` の先頭値や `X-Real-IP` をそのままレート制限・IP許可リスト・監査ログに利用し、攻撃者がリクエストごとに任意のIPを偽装できてしまうアンチパターン。

**プロンプト例:**

```text
レート制限とIP許可リストミドルウェアの `X-Forwarded-For` 偽装を修正してください。信頼済みプロキシCIDRとホップ数（`trust proxy`）を明示設定し、左端ではなく右端の非信頼ホップからクライアントIPを取得し、LBを経由しない `X-Real-IP` を信用しないでください。
```

**タグ:** `security` `network` `anti-pattern`

**関連用語:** [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](./hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging) · [HTTP Hostヘッダーインジェクション](./failure-modes-and-anti-patterns.md#http-hostヘッダーインジェクション-http-host-header-injection) · [構造化ロギング](../devops/observability-and-sre.md#構造化ロギング-structured-logging) · [UDP増幅攻撃と送信元偽装フラッド脆弱性](../game-dev/failure-modes.md#udp増幅攻撃と送信元偽装フラッド脆弱性-udp-amplification-spoofed-source-flood)

---

## DOMクロバリング（DOM Clobbering） (DOM Clobbering)

`id` や `name` 属性を持つHTML要素の注入により、グローバルの `window` や `document` プロパティ（`window.APP_CONFIG` や `form.action` 等）が上書きされ、`<script>` が禁止されていてもJSロジックを乗っ取られるブラウザ固有のエッジケース。

**プロンプト例:**

```text
リッチテキスト描画と設定ローダーをDOMクロバリングから保護してください。DOMPurifyで `SANITIZE_NAMED_PROPS: true` を有効化（または `id`/`name` 属性を除去）し、`window.config` のようなグローバル参照を避け、動的プロパティ利用前に `!(val instanceof Element)` を検証してください。
```

**タグ:** `security` `frontend` `edge-case`

**関連用語:** [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [プロトタイプ汚染対策](./web-and-api-defense.md#プロトタイプ汚染対策-prototype-pollution-defense)

---

## 安全でない `postMessage` オリジン検証 (Insecure `postMessage` Origin Handling)

`window.addEventListener('message')` で厳格な `event.origin` 完全一致チェックを省いたり `.includes()` 等の緩い判定を行ったり、機密トークン送信時に `targetOrigin: '*'` を指定してしまうクロスオリジン通信のアンチパターン。

**プロンプト例:**

```text
すべての `window.postMessage` 送受信処理を監査してください。`targetOrigin: '*'` を正確な送信先オリジンURLへ置き換え、受信側では完全一致の許可リストSetで `event.origin` と `event.source` を検証したうえで `event.data` を厳格なスキーマでパースしてください。
```

**タグ:** `security` `frontend` `anti-pattern`

**関連用語:** [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [DOMクロバリング（DOM Clobbering）](./failure-modes-and-anti-patterns.md#domクロバリングdom-clobbering-dom-clobbering) · [タブ間状態同期](../frontend/state-and-data-fetching.md#タブ間状態同期-cross-tab-state-synchronization)

---

## OAuthミックスアップ攻撃とログインCSRF (OAuth Mix-Up & Login CSRF)

セッションに紐づく不透明な `state` の欠如で被害者を攻撃者アカウントへ強制ログインさせるログインCSRFと、複数IdP環境で `iss` パラメータ（RFC 9207）を未検証なため別IdP宛ての認可コードを不正IdPへ送信してしまうミックスアップ攻撃。

**プロンプト例:**

```text
マルチIdP対応のOAuthコールバック処理をOAuthミックスアップとログインCSRFから保護してください。認可リクエストごとに暗号論的 `state` とPKCE検証子を `HttpOnly` Cookieへ紐付け、IdPごとに個別のコールバックURLを使い、コールバックの `iss` が期待するIssuerと完全一致することを検証してください。
```

**タグ:** `security` `oauth` `failure-mode`

**関連用語:** [PKCE（Proof Key for Code Exchange）](./authentication-and-access-control.md#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange) · [オープンリダイレクト対策](./web-and-api-defense.md#オープンリダイレクト対策-open-redirect-prevention) · [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification) · [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies)

---

## 機能レベル認可不備（BFLA） (Broken Function Level Authorization (BFLA))

管理用エンドポイントや特権ミューテーション、別HTTPメソッドにおいて認証済みかどうかの確認のみでロール・権限チェックが抜け落ち、一般ユーザーが管理機能を実行できてしまう認可障害モード（OWASP API5）。

**プロンプト例:**

```text
すべての `/api/admin/*` ルートとGraphQLミューテーションについてBFLAを監査してください。認可チェックをデフォルト拒否のルーター層ミドルウェアへ集約し、全HTTPメソッドで明示的な権限を検証するとともに、一般ユーザートークンで管理APIを叩く異常系統合テストを追加してください。
```

**タグ:** `security` `authorization` `api`

**関連用語:** [BOLA／IDOR（オブジェクトレベル認可不備）対策](./web-and-api-defense.md#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention) · [ロールベースアクセス制御（RBAC）](./authentication-and-access-control.md#ロールベースアクセス制御rbac-role-based-access-control-rbac) · [属性ベースアクセス制御（ABAC）](./authentication-and-access-control.md#属性ベースアクセス制御abac-attribute-based-access-control-abac) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [権威サーバーアーキテクチャ](../game-dev/networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design)

---

## クライアントバンドルおよびイメージ層へのシークレット漏洩 (Secrets Leakage in Client Bundles & Image Layers)

`NEXT_PUBLIC_*` / `VITE_*` プレフィックス経由のフロントエンドバンドル、公開ソースマップ、またはDockerイメージ層（`ARG`/`ENV` や後の `RUN` 層で削除したファイル）へ機密情報を焼き込んでしまい、不変なビルド履歴に残り続けるアンチパターン。

**プロンプト例:**

```text
フロントエンドビルドとDockerfileのビルド成果物へのシークレット漏洩を監査してください。秘密APIキーに `NEXT_PUBLIC_` / `VITE_` プレフィックスを使わず、公開ソースマップを無効化し、Dockerfileの `ARG NPM_TOKEN` をBuildKitの `--mount=type=secret` へ置き換えてイメージ層に残らないようにしてください。
```

**タグ:** `security` `secrets` `anti-pattern`

**関連用語:** [ランタイムシークレット注入](./cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [プリコミットシークレットスキャンとプッシュ保護](./cryptography-and-secrets.md#プリコミットシークレットスキャンとプッシュ保護-pre-commit-secret-scanning-push-protection) · [マルチステージDockerビルド](../devops/containers-and-orchestration.md#マルチステージdockerビルド-multi-stage-docker-build) · [構造化ログのPII・シークレットマスキング](./cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [ビルド・リリース・実行ステージの厳格分離](../devops/ci-cd-pipelines.md#ビルドリリース実行ステージの厳格分離-strict-build-release-run-stage-separation)

---

## サブドメイン乗っ取り（ダングリングDNS） (Subdomain Takeover (Dangling DNS))

削除済みのクラウド資源（S3バケット、GitHub Pages、Azure App Service等）を指すDNSの `CNAME` や `A` レコードが放置され、攻撃者がその資源を取得して正規ドメイン配下でフィッシング配信や親ドメインCookie窃取を行うインフラ障害モード。

**プロンプト例:**

```text
DNSゾーンとIaC破棄スクリプトのサブドメイン乗っ取りリスクを監査してください。クラウド資源の破棄前に必ず `CNAME`/`A` レコードを削除し、広範な親ドメインCookie（`Domain=.example.com`）を避け、未取得クラウド資源を指すダングリングDNSを検知する定期CIチェックを追加してください。
```

**タグ:** `security` `infrastructure` `edge-case`

**関連用語:** [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies) · [インフラドリフト検知](../devops/deployment-and-release.md#インフラドリフト検知-infrastructure-drift-detection) · [Infrastructure as Code（IaC）](../devops/deployment-and-release.md#infrastructure-as-codeiac-infrastructure-as-code-iac)

---

## JWTヘッダーパラメータインジェクション（`jku`・`kid`・`jwk`） (JWT Header Parameter Injection (`jku`, `kid`, `jwk`))

JWT検証処理が攻撃者制御のヘッダーを盲信し、埋め込み `jwk` での署名検証、任意の `jku`/`x5u` URL取得（SSRF・偽造鍵）、あるいは `kid` のファイルパス・SQL連結を許してしまう認証破綻モード。

**プロンプト例:**

```text
JWT検証ミドルウェアの `jku`・`jwk`・`x5u`・`kid` インジェクションを監査してください。埋め込み `jwk` や任意の `jku`/`x5u` を完全に無視し、厳格な英数字 `kid` で事前設定済みJWKSマップのみを参照し、未知の `kid` は即座に拒否してください。
```

**タグ:** `security` `jwt` `failure-mode`

**関連用語:** [JWTアルゴリズム混同（`alg: none` と鍵混同）](./failure-modes-and-anti-patterns.md#jwtアルゴリズム混同alg-none-と鍵混同-jwt-algorithm-confusion-alg-none-key-confusion) · [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification) · [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [パストラバーサル対策とパス正規化](./web-and-api-defense.md#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization)

---

## クライアントサイドデシンク（CSD）とポーズベースデシンク (Client-Side Desync (CSD) & Pause-Based Desync)

リバースプロキシがない単一サーバー構成でも発生するブラウザ起因のリクエストスマグリング障害。リダイレクト等のエンドポイントがHTTP/1.1の `Content-Length` ボディを読まずにkeep-aliveを維持すると、残留バイトが同一ソケット上の後続リクエストを汚染する。

**プロンプト例:**

```text
HTTP/1.1エッジサーバーとハンドラをクライアントサイドデシンク（CSD）観点で監査してください。応答前にリクエストボディを完全に読み切るか早期エラー・リダイレクト応答時に `Connection: close` を必ず送り、`GET`/`HEAD` のボディを拒否し、エンドツーエンドHTTP/2を優先してください。
```

**タグ:** `security` `http` `failure-mode`

**関連用語:** [HTTPリクエストスマグリング対策](./web-and-api-defense.md#httpリクエストスマグリング対策-http-request-smuggling-mitigation) · [Webキャッシュポイズニングとキャッシュデセプション](./failure-modes-and-anti-patterns.md#webキャッシュポイズニングとキャッシュデセプション-web-cache-poisoning-cache-deception) · [HTTP Hostヘッダーインジェクション](./failure-modes-and-anti-patterns.md#http-hostヘッダーインジェクション-http-host-header-injection) · [ゲートウェイルーティングパターン（Gateway Routing）](../backend/api-design.md#ゲートウェイルーティングパターンgateway-routing-gateway-routing-pattern) · [Kubernetes Ingress・Gateway APIルーティング](../devops/containers-and-orchestration.md#kubernetes-ingressgateway-apiルーティング-kubernetes-ingress-gateway-api-routing)

---

## シングルパケット上限超過競合状態 (Single-Packet Limit-Overrun Race Condition)

攻撃者がHTTP/2多重化で多数のリクエストを単一TCPパケットに詰めてネットワークジッターを排除し同時到達させることで、使い切りクーポン・残高・MFA試行回数・レート制限の非アトミックな読込→検証→更新ガードを突破するビジネスロジック障害。

**プロンプト例:**

```text
クーポン適用と残高引き落としのシングルパケット上限超過競合を修正してください。アプリ層の読込後更新をやめ、アトミックなSQL `UPDATE ... SET uses = uses + 1 WHERE code = $1 AND uses < max_uses RETURNING *` と `(user_id, coupon_id)` 一意制約を導入し、並列バーストテストを追加してください。
```

**タグ:** `security` `concurrency` `failure-mode`

**関連用語:** [TOCTOU（検査と使用の時間差）競合状態](./failure-modes-and-anti-patterns.md#toctou検査と使用の時間差競合状態-toctou-time-of-check-to-time-of-use-race-condition) · [トランザクション分離レベル](../backend/database-modeling.md#トランザクション分離レベル-transaction-isolation-levels) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [楽観的ロック](../backend/database-modeling.md#楽観的ロック-optimistic-locking) · [悲観的ロック（FOR UPDATE / SKIP LOCKED）](../backend/database-modeling.md#悲観的ロックfor-update-skip-locked-pessimistic-locking-for-update-skip-locked) · [べき等性](../backend/api-design.md#べき等性-idempotency)

---

## GraphQLエイリアス・バッチングによるレート制限回避 (GraphQL Alias & Query Batching Rate-Limit Bypass)

単一の浅い `POST /graphql` リクエスト内に多数のエイリアス付きミューテーション（`a1: login(...)`、`a2: login(...)`）やJSON配列バッチを詰め込み、HTTPリクエスト数ベースのレート制限やブルートフォース対策をすり抜けるAPI悪用障害。

**プロンプト例:**

```text
GraphQLサーバーのエイリアスおよびクエリバッチング悪用を対策してください。JSON配列バッチングを無効化（または上限5件）し、エイリアス数上限10件と機密ミューテーション（`login`・`verifyOtp`）の重複呼び出し禁止ルールを追加し、HTTP件数ではなくリゾルバコスト単位のレート制限へ切り替えてください。
```

**タグ:** `security` `graphql` `failure-mode`

**関連用語:** [GraphQLクエリ深度・複雑度制限](./web-and-api-defense.md#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [クレデンシャルスタッフィングおよび自動化悪用対策](./hardening-and-supply-chain.md#クレデンシャルスタッフィングおよび自動化悪用対策-credential-stuffing-automated-abuse-defense) · [DataLoaderバッチング](../backend/api-design.md#dataloaderバッチング-dataloader-batching)

---

## クロスサイトリーク（XS-Leaks） (Cross-Site Leaks (XS-Leaks))

悪意あるオリジンが `window.length` のフレーム数、`onload`/`onerror` イベント差、リダイレクト挙動、キャッシュ応答時間などのブラウザ側サイドチャネルを観測し、別サイトのログイン状態や検索結果の有無を推測する攻撃クラス。

**プロンプト例:**

```text
認証済み検索・プロフィールエンドポイントをXS-Leaks観点で監査してください。`SameSite=Lax` Cookie、`Cross-Origin-Resource-Policy: same-origin`、`Cross-Origin-Opener-Policy: same-origin` を強制し、`Sec-Fetch-Site` でクロスサイトサブリソース取得を拒否し、空結果とエラーのステータスコード差をなくしてください。
```

**タグ:** `security` `browser` `failure-mode`

**関連用語:** [クロスオリジン分離ヘッダー（`COOP`・`COEP`・`CORP`）](./web-and-api-defense.md#クロスオリジン分離ヘッダーcoopcoepcorp-cross-origin-isolation-coop-coep-corp) · [Fetch Metadataリソース分離（`Sec-Fetch-*`）](./web-and-api-defense.md#fetch-metadataリソース分離sec-fetch--fetch-metadata-resource-isolation-sec-fetch-) · [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies) · [安全でない `postMessage` オリジン検証](./failure-modes-and-anti-patterns.md#安全でない-postmessage-オリジン検証-insecure-postmessage-origin-handling) · [bfcache（Back/Forward Cache）無効化・復元エッジケース](../frontend/failure-modes-and-anti-patterns.md#bfcachebackforward-cache無効化復元エッジケース-backforward-cache-bfcache-invalidation) · [投機的プリフェッチ](../frontend/performance.md#投機的プリフェッチ-speculative-prefetching)

---

## DNSリバインディングと検証時IPバイパス (DNS Rebinding & Time-of-Check IP Bypass)

URL検証時にDNS解決したIPをプライベート網ブロックリストで確認した後、HTTPクライアントに再度DNS解決させてしまうSSRF防御の欠陥。TTL=0の攻撃者DNSが検証時はパブリックIP、接続時は `127.0.0.1` や `169.254.169.254` を返して突破する。

**プロンプト例:**

```text
外部URLフェッチャーのDNSリバインディング脆弱性を修正してください。カスタム `http.Agent` の `lookup` フック内でDNS解決を1回だけ行い、返却IPがプライベート・ループバック・リンクローカル網でないことを検証したうえで解決済みIPへ直接接続し、元のホスト名はTLS SNIと `Host` ヘッダーに保持してください。
```

**タグ:** `security` `ssrf` `failure-mode`

**関連用語:** [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [TOCTOU（検査と使用の時間差）競合状態](./failure-modes-and-anti-patterns.md#toctou検査と使用の時間差競合状態-toctou-time-of-check-to-time-of-use-race-condition) · [ネットワークエグレスフィルタリング](./hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering) · [Webhook](../backend/api-design.md#webhook) · [Kubernetes NetworkPolicy](../devops/containers-and-orchestration.md#kubernetes-networkpolicy)
