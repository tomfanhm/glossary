---
title: "WebおよびAPI防御"
domain: security
topic: web-and-api-defense
lang: ja
tags:
  - security
  - web-and-api-defense
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/security/web-and-api-defense.md) | [繁體中文](../../zh-Hant/security/web-and-api-defense.md) | **日本語**

# WebおよびAPI防御

> **セキュリティ** — インジェクション、認可バイパス、リクエスト偽造、API悪用を防ぐための実践的なブラウザ・HTTP・API防御メカニズム。

## このページの用語

- [Nonceを用いたコンテンツセキュリティポリシー（CSP） (Content Security Policy (CSP) with Nonces)](#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces)
- [CSRF対策とSameSite Cookie (CSRF Protection & SameSite Cookies)](#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies)
- [SSRF対策と送信先許可リスト (SSRF Prevention & Egress Allowlisting)](#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting)
- [BOLA／IDOR（オブジェクトレベル認可不備）対策 (BOLA / IDOR Prevention)](#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention)
- [マスアサインメント対策 (Mass Assignment Protection)](#マスアサインメント対策-mass-assignment-protection)
- [パラメータ化クエリとSQLインジェクション対策 (Parameterized Queries & SQL Injection Defense)](#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense)
- [厳格なCORSオリジン許可リスト (Strict CORS Origin Allowlisting)](#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting)
- [Webhook HMAC署名検証とリプレイ防止 (Webhook HMAC Signature & Replay Protection)](#webhook-hmac署名検証とリプレイ防止-webhook-hmac-signature-replay-protection)
- [HTTPセキュリティヘッダー強化 (HTTP Security Headers Hardening)](#httpセキュリティヘッダー強化-http-security-headers-hardening)
- [コンテキスト対応出力エンコードとHTMLサニタイズ (Context-Aware Output Encoding & HTML Sanitization)](#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization)
- [プロトタイプ汚染対策 (Prototype Pollution Defense)](#プロトタイプ汚染対策-prototype-pollution-defense)
- [パストラバーサル対策とパス正規化 (Path Traversal Prevention & Canonicalization)](#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization)
- [GraphQLクエリ深度・複雑度制限 (GraphQL Depth & Complexity Limiting)](#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting)
- [オープンリダイレクト対策 (Open Redirect Prevention)](#オープンリダイレクト対策-open-redirect-prevention)
- [HTTPリクエストスマグリング対策 (HTTP Request Smuggling Mitigation)](#httpリクエストスマグリング対策-http-request-smuggling-mitigation)
- [アカウント列挙対策 (Account Enumeration Defense)](#アカウント列挙対策-account-enumeration-defense)
- [安全なファイルアップロード検証とサンドボックス化 (Secure File Upload Validation & Sandboxing)](#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing)
- [サブリソース完全性（SRI） (Subresource Integrity (SRI))](#サブリソース完全性sri-subresource-integrity-sri)
- [DOM XSS対策のTrusted Types API (Trusted Types API for DOM XSS Prevention)](#dom-xss対策のtrusted-types-api-trusted-types-api-for-dom-xss-prevention)
- [Cookieプレフィックス強化（`__Host-`・`__Secure-`） (Cookie Prefixes (`__Host-` & `__Secure-`))](#cookieプレフィックス強化host-secure--cookie-prefixes-host--secure-)
- [Fetch Metadataリソース分離（`Sec-Fetch-*`） (Fetch Metadata Resource Isolation (`Sec-Fetch-*`))](#fetch-metadataリソース分離sec-fetch--fetch-metadata-resource-isolation-sec-fetch-)
- [クロスオリジン分離ヘッダー（`COOP`・`COEP`・`CORP`） (Cross-Origin Isolation (`COOP`, `COEP`, `CORP`))](#クロスオリジン分離ヘッダーcoopcoepcorp-cross-origin-isolation-coop-coep-corp)
- [クリックジャッキングおよびダブルクリックジャッキング対策 (Clickjacking & DoubleClickjacking Defense)](#クリックジャッキングおよびダブルクリックジャッキング対策-clickjacking-doubleclickjacking-defense)
- [WebSocket Origin検証とCSWSH対策 (WebSocket Origin & CSWSH Defense)](#websocket-origin検証とcswsh対策-websocket-origin-cswsh-defense)

---

## Nonceを用いたコンテンツセキュリティポリシー（CSP） (Content Security Policy (CSP) with Nonces)

ブラウザが実行・読み込みできるスクリプトやオリジンをHTTPヘッダーで制限し、`unsafe-inline` の代わりにリクエストごとの暗号学的Nonceを用いてXSSを無力化する仕組み。

**プロンプト例:**

```text
厳格なNonceベースのCSPミドルウェアを実装してください。リクエストごとに128ビットのbase64 Nonceを生成し、`script-src 'strict-dynamic' 'nonce-<val>'`、`object-src 'none'`、`frame-ancestors 'none'` を設定して `unsafe-inline`/`unsafe-eval` を禁止し、SSRのscriptタグへNonceを渡してください。
```

**タグ:** `security` `web` `xss`

**関連用語:** [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [サブリソース完全性（SRI）](./web-and-api-defense.md#サブリソース完全性sri-subresource-integrity-sri) · [ハイドレーション](../frontend/rendering-and-architecture.md#ハイドレーション-hydration) · [サードパーティスクリプトによるメインスレッド占有とフロントエンドSPOF](../frontend/failure-modes-and-anti-patterns.md#サードパーティスクリプトによるメインスレッド占有とフロントエンドspof-third-party-script-main-thread-hijacking-frontend-spof)

---

## CSRF対策とSameSite Cookie (CSRF Protection & SameSite Cookies)

`SameSite=Lax` または `Strict` 属性付きCookie、Origin／Fetch Metadataヘッダー検証、セッション紐付けの同期トークンを組み合わせてクロスサイトリクエストフォージェリを防ぐ対策。

**プロンプト例:**

```text
状態変更を伴う全ルート（`POST`/`PUT`/`PATCH`/`DELETE`）にCSRF対策を追加してください。`Sec-Fetch-Site` と `Origin` を許可リストで検証し、セッションCookieに `SameSite=Lax` を強制したうえで、セッションに紐づくHMAC署名付きCSRF同期トークンを必須にしてください。
```

**タグ:** `security` `web` `cookies`

**関連用語:** [セッション固定攻撃対策](./authentication-and-access-control.md#セッション固定攻撃対策-session-fixation-protection) · [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting) · [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening)

---

## SSRF対策と送信先許可リスト (SSRF Prevention & Egress Allowlisting)

ユーザー指定URLへのサーバー側リクエストをHTTPSのみに制限し、接続前にDNS解決してプライベートIPやクラウドメタデータIPを拒否し、安全なリダイレクト検証を行うことでSSRFを防ぐ手法。

**プロンプト例:**

```text
Webhook送信とURLプレビュー取得処理をSSRF対策で強化してください。`https://` のみ許可し、DNS解決後にループバック・RFC 1918プライベート網・メタデータIP（`169.254.169.254`）を拒否し、DNSリバインディング防止のため解決済みIPへ固定接続し、リダイレクト先も毎回再検証してください。
```

**タグ:** `security` `api` `network`

**関連用語:** [Webhook HMAC署名検証とリプレイ防止](./web-and-api-defense.md#webhook-hmac署名検証とリプレイ防止-webhook-hmac-signature-replay-protection) · [オープンリダイレクト対策](./web-and-api-defense.md#オープンリダイレクト対策-open-redirect-prevention) · [間接プロンプトインジェクション](../ai-engineering/evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [ゲートキーパーパターン（Gatekeeper）](../backend/api-design.md#ゲートキーパーパターンgatekeeper-gatekeeper-pattern)

---

## BOLA／IDOR（オブジェクトレベル認可不備）対策 (BOLA / IDOR Prevention)

クライアント指定のリソースIDをそのまま信用せず、すべてのオブジェクト取得・更新クエリに認証済み主体の所有者・テナント条件を強制して越権アクセスを防ぐ対策。

**プロンプト例:**

```text
`/v1/invoices/:id` と `/v1/projects/:id` のBOLA/IDORを排除してください。`req.auth.tenantId` を用いて常に `WHERE id = $1 AND tenant_id = $2` で検索し、連番IDをUUIDv7へ置き換え、他テナントのIDには存在秘匿のため404を返してください。
```

**タグ:** `security` `api` `authorization`

**関連用語:** [マルチテナント分離](./authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [行レベルセキュリティ（RLS）](./authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [権威サーバーアーキテクチャ](../game-dev/networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture)

---

## マスアサインメント対策 (Mass Assignment Protection)

厳格なスキーマ許可リスト（DTO）を通してのみ入力をバインドし、余分なJSONキーを注入して `role`・`isAdmin`・`tenantId` などの機密フィールドを不正上書きされる脆弱性を防ぐ対策。

**プロンプト例:**

```text
`PATCH /v1/users/me` にマスアサインメント対策（Mass Assignment Protection）を導入してください。`z.object({ displayName, timezone }).strict()` のような厳格なZodスキーマで検証し、ORM更新時は許可カラムのみ明示的にマッピングして未知プロパティを拒否してください。
```

**タグ:** `security` `api` `validation`

**関連用語:** [BOLA／IDOR（オブジェクトレベル認可不備）対策](./web-and-api-defense.md#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention) · [プロトタイプ汚染対策](./web-and-api-defense.md#プロトタイプ汚染対策-prototype-pollution-defense) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design)

---

## パラメータ化クエリとSQLインジェクション対策 (Parameterized Queries & SQL Injection Defense)

バインドパラメータによってSQL構文と信頼できない入力データを完全に分離し、動的な `ORDER BY` 句や識別子には厳格な許可リストを適用してSQLインジェクションを根絶する手法。

**プロンプト例:**

```text
`src/repositories/` 内の生SQLクエリをすべて監査してください。文字列結合の条件句をバインドパラメータ（`$1`、`$2`）へ変換し、動的な `sortBy`・`sortDir` パラメータは明示的なカラム許可リスト `Map` で検証してください。
```

**タグ:** `security` `database` `injection`

**関連用語:** [行レベルセキュリティ（RLS）](./authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [構造化クエリフィルタリング＆ソート](../backend/api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting) · [不適切な出力処理対策（OWASP LLM05）](../ai-engineering/evaluation-and-guardrails.md#不適切な出力処理対策owasp-llm05-improper-output-handling-defense)

---

## 厳格なCORSオリジン許可リスト (Strict CORS Origin Allowlisting)

`Origin` ヘッダーを任意の値で反射したりワイルドカードと認証情報許可を併用したりせず、信頼済みオリジンの完全一致リストで検証してクロスオリジン情報漏洩を防ぐ設定。

**プロンプト例:**

```text
CORSミドルウェアを厳格なオリジン許可リスト方式に修正してください。`req.headers.origin` を `ALLOWED_ORIGINS` と完全一致比較し、未知オリジンや `null` の反射を禁止し、`Vary: Origin` を付与して信頼済みファーストパーティのみ `credentials: true` を許可してください。
```

**タグ:** `security` `web` `api`

**関連用語:** [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies) · [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [ゲートウェイオフロードパターン（Gateway Offloading）](../backend/api-design.md#ゲートウェイオフロードパターンgateway-offloading-gateway-offloading-pattern)

---

## Webhook HMAC署名検証とリプレイ防止 (Webhook HMAC Signature & Replay Protection)

JSONパース前の生リクエストボディとタイムスタンプヘッダーからHMAC-SHA256を算出し、定数時間比較で検証したうえで古いタイムスタンプや重複イベントIDを拒否する防御手法。

**プロンプト例:**

```text
`POST /webhooks/payments` にHMAC署名検証とリプレイ防止を実装してください。JSONパース前の生バッファに対して `HMAC-SHA256(secret, timestamp + '.' + rawBody)` を `crypto.timingSafeEqual` で検証し、5分以上古いタイムスタンプと重複イベントIDを拒否してください。
```

**タグ:** `security` `api` `webhooks`

**関連用語:** [Webhook](../backend/api-design.md#webhook) · [べき等性](../backend/api-design.md#べき等性-idempotency) · [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting)

---

## HTTPセキュリティヘッダー強化 (HTTP Security Headers Hardening)

`Strict-Transport-Security`、`X-Content-Type-Options: nosniff`、`Referrer-Policy`、`Permissions-Policy`、`Cross-Origin-Opener-Policy` などを設定し、ダウングレード・MIMEスニッフィング・クリックジャッキングを防ぐ対策。

**プロンプト例:**

```text
`Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`、`X-Content-Type-Options: nosniff`、`Referrer-Policy: strict-origin-when-cross-origin`、`Cross-Origin-Opener-Policy: same-origin` および最小権限の `Permissions-Policy` を付与するミドルウェアを追加してください。
```

**タグ:** `security` `web` `headers`

**関連用語:** [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting) · [サブリソース完全性（SRI）](./web-and-api-defense.md#サブリソース完全性sri-subresource-integrity-sri) · [ゲートウェイオフロードパターン（Gateway Offloading）](../backend/api-design.md#ゲートウェイオフロードパターンgateway-offloading-gateway-offloading-pattern)

---

## コンテキスト対応出力エンコードとHTMLサニタイズ (Context-Aware Output Encoding & HTML Sanitization)

HTML本文・属性・URL・JSなど出力先の文脈に応じてエスケープを行い、リッチHTMLはDOMPurify等の厳格な許可リスト方式でサニタイズして蓄積型・DOMベースXSSを防ぐ手法。

**プロンプト例:**

```text
Markdownプレビューの生 `dangerouslySetInnerHTML` を廃止し、許可タグ・属性を明示したDOMPurifyで厳格にサニタイズし、`javascript:` や `data:` スキームURLを拒否したうえでリンクに `rel="noopener noreferrer"` を付与してください。
```

**タグ:** `security` `web` `xss`

**関連用語:** [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [パラメータ化クエリとSQLインジェクション対策](./web-and-api-defense.md#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense) · [スキーマ駆動フォームバリデーション](../frontend/state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation) · [間接プロンプトインジェクション](../ai-engineering/evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [不適切な出力処理対策（OWASP LLM05）](../ai-engineering/evaluation-and-guardrails.md#不適切な出力処理対策owasp-llm05-improper-output-handling-defense)

---

## プロトタイプ汚染対策 (Prototype Pollution Defense)

JavaScriptのディープマージや動的キー代入で `__proto__`・`constructor`・`prototype` キーが注入されるのを防ぎ、認可バイパスやRCEにつながる原型汚染を遮断する対策。

**プロンプト例:**

```text
`deepMerge` と設定パッチユーティリティにプロトタイプ汚染対策（Prototype Pollution Defense）を実装してください。すべてのネスト階層で `__proto__`・`constructor`・`prototype` を拒否し、動的辞書には `Object.create(null)` と `Object.hasOwn` を使用してください。
```

**タグ:** `security` `javascript` `api`

**関連用語:** [マスアサインメント対策](./web-and-api-defense.md#マスアサインメント対策-mass-assignment-protection) · [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization)

---

## パストラバーサル対策とパス正規化 (Path Traversal Prevention & Canonicalization)

`path.resolve` や `realpath` でファイルパスを正規化したうえで想定ベースディレクトリ配下にあることを厳密に検証し、`../` やシンボリックリンクによるディレクトリ脱出を防ぐ対策。

**プロンプト例:**

```text
エクスポートダウンロード処理にパストラバーサル対策を実装してください。ユーザー入力のファイル名をそのまま使わずサーバー側でストレージキーを生成し、`fs.realpathSync` で正規化後に `resolvedPath.startsWith(baseDir + path.sep)` を検証してください。
```

**タグ:** `security` `filesystem` `api`

**関連用語:** [安全なファイルアップロード検証とサンドボックス化](./web-and-api-defense.md#安全なファイルアップロード検証とサンドボックス化-secure-file-upload-validation-sandboxing) · [BOLA／IDOR（オブジェクトレベル認可不備）対策](./web-and-api-defense.md#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention) · [サンドボックス／仮想ファイルシステムテスト](../testing/test-doubles-and-isolation.md#サンドボックス仮想ファイルシステムテスト-sandboxed-virtual-filesystem-testing)

---

## GraphQLクエリ深度・複雑度制限 (GraphQL Depth & Complexity Limiting)

クエリの最大ネスト深度、フィールド重み付け複雑度上限、エイリアス数制限、永続クエリ許可リストを強制し、1リクエストでDB負荷を爆発させるDoS攻撃を防ぐ仕組み。

**プロンプト例:**

```text
GraphQL実行前プラグインでクエリ保護を追加してください。最大深度を6、コスト分析の複雑度上限を500ポイント、バッチ操作を最大5件に制限し、本番環境でIntrospectionを無効化して永続クエリ許可リストに対応してください。
```

**タグ:** `security` `graphql` `api`

**関連用語:** [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [BOLA／IDOR（オブジェクトレベル認可不備）対策](./web-and-api-defense.md#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention) · [DataLoaderバッチング](../backend/api-design.md#dataloaderバッチング-dataloader-batching) · [無制限レスポンスとペイロード増幅](../backend/api-design.md#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification) · [無制限消費とDenial of Wallet（OWASP LLM10）](../ai-engineering/failure-modes-and-anti-patterns.md#無制限消費とdenial-of-walletowasp-llm10-unbounded-consumption-denial-of-wallet-owasp-llm10)

---

## オープンリダイレクト対策 (Open Redirect Prevention)

ログイン後の `returnUrl` や `next` パラメータを検証済みの相対パス（`//evil.com` やスキーム付きURLを拒否）または厳密なホスト許可リストのみに限定し、フィッシングやトークン漏洩を防ぐ対策。

**プロンプト例:**

```text
`/auth/callback` の `next` クエリパラメータにオープンリダイレクト対策を実装してください。単一の `/` で始まる相対パスのみ許可し（`//`・`\`・`https:` 等を拒否）、不正な値は安全に `/dashboard` へフォールバックしてください。
```

**タグ:** `security` `web` `authentication`

**関連用語:** [SSRF対策と送信先許可リスト](./web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [PKCE（Proof Key for Code Exchange）](./authentication-and-access-control.md#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange)

---

## HTTPリクエストスマグリング対策 (HTTP Request Smuggling Mitigation)

リバースプロキシとバックエンド間のフレーム境界解釈のズレをなくすため、エンドツーエンドHTTP/2の採用や `Content-Length` と `Transfer-Encoding` 併用リクエストの厳格拒否を行う対策。

**プロンプト例:**

```text
リバースプロキシとNode.js HTTPサーバーにHTTPリクエストスマグリング対策を適用してください。厳格なヘッダーパース（`insecureHTTPParser: false`）を有効にし、`Content-Length` と `Transfer-Encoding` の同時指定や重複 `Content-Length` を即座に拒否してください。
```

**タグ:** `security` `http` `reverse-proxy`

**関連用語:** [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting)

---

## アカウント列挙対策 (Account Enumeration Defense)

ログイン・登録・パスワードリセットの各エンドポイントで同一のステータスコード・汎用メッセージ・均一な応答時間を返し、メールアドレスの登録有無を推測させない対策。

**プロンプト例:**

```text
`POST /auth/login` と `POST /auth/forgot-password` のアカウント列挙対策を実装してください。汎用エラーメッセージを統一し、ユーザー不在時もダミーのパスワードハッシュ検証を実行して応答時間を均一化し、IP・識別子ごとのレート制限を適用してください。
```

**タグ:** `security` `authentication` `api`

**関連用語:** [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [ステップアップ認証](./authentication-and-access-control.md#ステップアップ認証-step-up-authentication)

---

## 安全なファイルアップロード検証とサンドボックス化 (Secure File Upload Validation & Sandboxing)

拡張子やMIMEヘッダーではなくマジックバイトでファイル種別を検証し、サイズ制限・画像再エンコードによるEXIFや埋め込みペイロード除去を行い、Cookie分離された専用ドメインから配信する手法。

**プロンプト例:**

```text
アバター・添付ファイルアップロードを強化してください。ストリームで最大5MBに制限し、マジックバイトで許可種別（PNG/JPEG/WebP）を検証し、`sharp` で再エンコードしてEXIFとポリグロットを除去し、ランダムUUIDキーで保存して別ドメインから配信してください。
```

**タグ:** `security` `web` `storage`

**関連用語:** [パストラバーサル対策とパス正規化](./web-and-api-defense.md#パストラバーサル対策とパス正規化-path-traversal-prevention-canonicalization) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [定数メモリ・ストリーミングI/O](../backend/concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [バレーキーパターン（Valet Key）](../backend/api-design.md#バレーキーパターンvalet-key-valet-key-pattern) · [検疫パターン（Quarantine Pattern）](../backend/system-architecture.md#検疫パターンquarantine-pattern-quarantine-pattern) · [クレームチェックパターン（Claim-Check Pattern）](../backend/system-architecture.md#クレームチェックパターンclaim-check-pattern-claim-check-pattern)

---

## サブリソース完全性（SRI） (Subresource Integrity (SRI))

外部CDNから読み込む `<script>` や `<link>` にSHA-384/SHA-512の `integrity` ハッシュと `crossorigin="anonymous"` を付与し、CDN改ざん時にブラウザが実行を拒否するようにする仕組み。

**プロンプト例:**

```text
ビルドパイプラインで外部CDNの `<script>`・`<link>` タグすべてにSHA-384のSRI（`integrity` 属性）と `crossorigin="anonymous"` を自動付与し、SRI未設定の外部アセットを拒否するCIチェックを追加してください。
```

**タグ:** `security` `web` `supply-chain`

**関連用語:** [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [リソースヒント](../frontend/performance.md#リソースヒント-resource-hints) · [サードパーティスクリプトによるメインスレッド占有とフロントエンドSPOF](../frontend/failure-modes-and-anti-patterns.md#サードパーティスクリプトによるメインスレッド占有とフロントエンドspof-third-party-script-main-thread-hijacking-frontend-spof)

---

## DOM XSS対策のTrusted Types API (Trusted Types API for DOM XSS Prevention)

CSPの `require-trusted-types-for 'script'` により `innerHTML` や `eval` などの危険なDOMシンクへの生文字列代入をブラウザ側で拒否し、監査済みの `TrustedTypePolicy` が生成した型付きオブジェクトのみを許可する仕組み。

**プロンプト例:**

```text
WebアプリでTrusted Typesを有効化してください。CSPヘッダーに `require-trusted-types-for 'script'; trusted-types dompurify-policy` を追加し、すべてのDOMPurifyサニタイズ処理を単一の `trustedTypes.createPolicy` モジュールへ集約して生の `innerHTML` 代入を排除してください。
```

**タグ:** `security` `web` `xss`

**関連用語:** [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [コンテキスト対応出力エンコードとHTMLサニタイズ](./web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [DOMクロバリング（DOM Clobbering）](./failure-modes-and-anti-patterns.md#domクロバリングdom-clobbering-dom-clobbering) · [不適切な出力処理対策（OWASP LLM05）](../ai-engineering/evaluation-and-guardrails.md#不適切な出力処理対策owasp-llm05-improper-output-handling-defense) · [Shadow DOMカプセル化](../frontend/rendering-and-architecture.md#shadow-domカプセル化-shadow-dom-encapsulation) · [スキーマ駆動フォームバリデーション](../frontend/state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation)

---

## Cookieプレフィックス強化（`__Host-`・`__Secure-`） (Cookie Prefixes (`__Host-` & `__Secure-`))

ブラウザが厳格に検証するCookie命名規約（特に `Secure`・`Path=/` 必須かつ `Domain` 属性禁止の `__Host-`）を用い、侵害された別サブドメインやHTTP経由のCookieトッシングによるセッション上書きを防ぐ手法。

**プロンプト例:**

```text
セッションCookieとCSRF Cookieを `__Host-session` と `__Host-csrf` に改名してください。`Secure`・`HttpOnly`（セッション）・`SameSite=Lax`・`Path=/` を強制し `Domain` 属性を省くことでサブドメインからのCookieトッシングを防ぎ、`Set-Cookie` 属性の単体テストを追加してください。
```

**タグ:** `security` `cookies` `web`

**関連用語:** [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies) · [セッション固定攻撃対策](./authentication-and-access-control.md#セッション固定攻撃対策-session-fixation-protection) · [サブドメイン乗っ取り（ダングリングDNS）](./failure-modes-and-anti-patterns.md#サブドメイン乗っ取りダングリングdns-subdomain-takeover-dangling-dns) · [デバイスバインドセッション資格情報（DBSC）](./authentication-and-access-control.md#デバイスバインドセッション資格情報dbsc-device-bound-session-credentials-dbsc) · [ゲートウェイオフロードパターン（Gateway Offloading）](../backend/api-design.md#ゲートウェイオフロードパターンgateway-offloading-gateway-offloading-pattern) · [テーマ・認証フリッカー（クライアント専用ハイドレーション閃光）](../frontend/failure-modes-and-anti-patterns.md#テーマ認証フリッカークライアント専用ハイドレーション閃光-theme-auth-flicker-client-only-hydration-flash)

---

## Fetch Metadataリソース分離（`Sec-Fetch-*`） (Fetch Metadata Resource Isolation (`Sec-Fetch-*`))

ブラウザが付与しJSから改ざん不可能な `Sec-Fetch-Site`・`Sec-Fetch-Mode`・`Sec-Fetch-Dest` ヘッダーをミドルウェアで検証し、想定外のクロスサイトリクエストをルーティング前に拒否してCSRF・XSSI・XS-Leaksをステートレスに防ぐ対策。

**プロンプト例:**

```text
APIルートの前段にFetch Metadataリソース分離ミドルウェアを追加してください。`Sec-Fetch-Site` が `same-origin`・`same-site`・`none` の場合とトップレベル `GET` ナビゲーション（`Sec-Fetch-Mode: navigate` かつ `Sec-Fetch-Dest: document`）のみ許可し、明示的に許可していない他のクロスサイトリクエストは `403 Forbidden` を返してください。
```

**タグ:** `security` `web` `csrf`

**関連用語:** [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies) · [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting) · [クロスサイトリーク（XS-Leaks）](./failure-modes-and-anti-patterns.md#クロスサイトリークxs-leaks-cross-site-leaks-xs-leaks) · [Service Workerキャッシュ戦略](../frontend/rendering-and-architecture.md#service-workerキャッシュ戦略-service-worker-caching-strategies)

---

## クロスオリジン分離ヘッダー（`COOP`・`COEP`・`CORP`） (Cross-Origin Isolation (`COOP`, `COEP`, `CORP`))

`Cross-Origin-Opener-Policy`・`Cross-Origin-Embedder-Policy`・`Cross-Origin-Resource-Policy` を設定し、ドキュメントを独立したブラウジングコンテキストへ分離して `window.opener` 参照やクロスオリジン資源読み込み・サイドチャネル漏洩を防ぐ手法。

**プロンプト例:**

```text
認証済みWebアプリにクロスオリジン分離ヘッダーを設定してください。ページに `Cross-Origin-Opener-Policy: same-origin`、機密APIとユーザー資産に `Cross-Origin-Resource-Policy: same-origin` を付与し、厳格な分離が必要なルートでは `Cross-Origin-Embedder-Policy: credentialless` を有効化してください。
```

**タグ:** `security` `web` `browser`

**関連用語:** [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [クロスサイトリーク（XS-Leaks）](./failure-modes-and-anti-patterns.md#クロスサイトリークxs-leaks-cross-site-leaks-xs-leaks) · [安全でない `postMessage` オリジン検証](./failure-modes-and-anti-patterns.md#安全でない-postmessage-オリジン検証-insecure-postmessage-origin-handling) · [Web Workerオフロード](../frontend/performance.md#web-workerオフロード-web-worker-offloading) · [HTTP 103 Early Hints](../frontend/performance.md#http-103-early-hints-103-early-hints)

---

## クリックジャッキングおよびダブルクリックジャッキング対策 (Clickjacking & DoubleClickjacking Defense)

CSPの `frame-ancestors 'none'`（互換用に `X-Frame-Options: DENY`）で不可視iframe埋め込みを禁止しつつ、OAuth同意や決済ボタンではウィンドウフォーカス喪失時に操作を無効化することで別ウィンドウ悪用のダブルクリックジャッキングも防ぐ防御策。

**プロンプト例:**

```text
OAuth認可同意画面と決済確認画面にクリックジャッキング・ダブルクリックジャッキング対策を実装してください。`Content-Security-Policy: frame-ancestors 'none'` と `X-Frame-Options: DENY` を返し、`window.blur` やタブ切替時に確認ボタンを無効化してフォーカス復帰後の明示的操作まで再有効化しないようにしてください。
```

**タグ:** `security` `web` `browser`

**関連用語:** [Nonceを用いたコンテンツセキュリティポリシー（CSP）](./web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [HTTPセキュリティヘッダー強化](./web-and-api-defense.md#httpセキュリティヘッダー強化-http-security-headers-hardening) · [クロスオリジン分離ヘッダー（`COOP`・`COEP`・`CORP`）](./web-and-api-defense.md#クロスオリジン分離ヘッダーcoopcoepcorp-cross-origin-isolation-coop-coep-corp) · [アンチ・ダークパターン設計](../ui-ux/information-architecture-and-systems.md#アンチダークパターン設計-anti-dark-pattern-design) · [ネイティブPopover・`<dialog>` トップレイヤー](../frontend/accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer)

---

## WebSocket Origin検証とCSWSH対策 (WebSocket Origin & CSWSH Defense)

ブラウザがCORSなしでCookie付きWebSocketアップグレードを送る挙動を悪用したクロスサイトWebSocketハイジャック（CSWSH）を防ぐため、ハンドシェイク時の厳格な `Origin` 検証、短命ワンタイムチケット、メッセージ単位の認可とサイズ上限を強制する対策。

**プロンプト例:**

```text
`/ws` のWebSocketアップグレード処理をCSWSH対策で強化してください。許可リストと完全一致しない `Origin` ヘッダーを拒否し、Cookie単独認証をやめて認証済み `POST /api/ws-ticket` で発行する30秒有効のワンタイムチケットを必須化し、最大メッセージサイズ64KBとチャンネル購読時の再認可を実装してください。
```

**タグ:** `security` `websockets` `api`

**関連用語:** [CSRF対策とSameSite Cookie](./web-and-api-defense.md#csrf対策とsamesite-cookie-csrf-protection-samesite-cookies) · [厳格なCORSオリジン許可リスト](./web-and-api-defense.md#厳格なcorsオリジン許可リスト-strict-cors-origin-allowlisting) · [耐障害WebSocketクライアント](../frontend/state-and-data-fetching.md#耐障害websocketクライアント-resilient-websocket-client) · [レート制限](../backend/api-design.md#レート制限-rate-limiting)
