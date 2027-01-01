---
title: "認証とアクセス制御"
domain: security
topic: authentication-and-access-control
lang: ja
tags:
  - security
  - authentication-and-access-control
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/security/authentication-and-access-control.md) | [繁體中文](../../zh-Hant/security/authentication-and-access-control.md) | **日本語**

# 認証とアクセス制御

> **セキュリティ** — アイデンティティ検証、セッションやトークンのライフサイクル管理、きめ細かな認可境界の強制に不可欠なセキュリティパターン。

## このページの用語

- [PKCE（Proof Key for Code Exchange） (PKCE (Proof Key for Code Exchange))](#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange)
- [リフレッシュトークンローテーションと再利用検知 (Refresh Token Rotation & Reuse Detection)](#リフレッシュトークンローテーションと再利用検知-refresh-token-rotation-reuse-detection)
- [ロールベースアクセス制御（RBAC） (Role-Based Access Control (RBAC))](#ロールベースアクセス制御rbac-role-based-access-control-rbac)
- [属性ベースアクセス制御（ABAC） (Attribute-Based Access Control (ABAC))](#属性ベースアクセス制御abac-attribute-based-access-control-abac)
- [セッション固定攻撃対策 (Session Fixation Protection)](#セッション固定攻撃対策-session-fixation-protection)
- [WebAuthnとパスキー（Passkeys） (WebAuthn & Passkeys)](#webauthnとパスキーpasskeys-webauthn-passkeys)
- [OIDCディスカバリとJWKS検証 (OIDC Discovery & JWKS Verification)](#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification)
- [行レベルセキュリティ（RLS） (Row-Level Security (RLS))](#行レベルセキュリティrls-row-level-security-rls)
- [ステップアップ認証 (Step-Up Authentication)](#ステップアップ認証-step-up-authentication)
- [短命エフェメラル認証情報 (Short-Lived Ephemeral Credentials)](#短命エフェメラル認証情報-short-lived-ephemeral-credentials)
- [フェイルクローズ認可 (Fail-Closed Authorization)](#フェイルクローズ認可-fail-closed-authorization)
- [OAuth 2.0 デバイス認可グラント (OAuth 2.0 Device Authorization Grant)](#oauth-20-デバイス認可グラント-oauth-20-device-authorization-grant)
- [スコープ限定なりすましと監査証跡 (Scoped Impersonation & Audit Trail)](#スコープ限定なりすましと監査証跡-scoped-impersonation-audit-trail)
- [マルチテナント分離 (Multi-Tenant Isolation)](#マルチテナント分離-multi-tenant-isolation)
- [スコープ限定APIキーとプレフィックス設計 (Scoped API Keys & Prefixing)](#スコープ限定apiキーとプレフィックス設計-scoped-api-keys-prefixing)
- [トランザクション認可とダイナミックリンキング (Transaction Authorization & Dynamic Linking)](#トランザクション認可とダイナミックリンキング-transaction-authorization-dynamic-linking)

---

## PKCE（Proof Key for Code Exchange） (PKCE (Proof Key for Code Exchange))

動的に生成したコードベリファイアとSHA-256チャレンジで認可コードを元のクライアントに紐付け、認可コード横取り攻撃を防ぐOAuth 2.0拡張仕様。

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

**プロンプト例:**

```text
SPA向けにPKCE（S256）を用いたOAuth 2.0認可コードフローを実装してください。64バイトの暗号論的乱数 `code_verifier` を生成して `sessionStorage` に保存し、SHA-256の `code_challenge` を送信して、クライアントシークレットなしでトークン交換を行ってください。
```

**タグ:** `security` `oauth` `authentication`

**関連用語:** [OIDCディスカバリとJWKS検証](./authentication-and-access-control.md#oidcディスカバリとjwks検証-oidc-discovery-jwks-verification) · [リフレッシュトークンローテーションと再利用検知](./authentication-and-access-control.md#リフレッシュトークンローテーションと再利用検知-refresh-token-rotation-reuse-detection) · [タブ間状態同期](../frontend/state-and-data-fetching.md#タブ間状態同期-cross-tab-state-synchronization)

---

## リフレッシュトークンローテーションと再利用検知 (Refresh Token Rotation & Reuse Detection)

更新リクエストのたびに新しいリフレッシュトークンを発行して旧トークンを無効化し、使用済みトークンの再送信を検知した場合はトークンファミリー全体を即座に失効させる手法。

```mermaid
flowchart LR
  RT1["Refresh Token #1"] -->|"Exchange"| RT2["Issue New RT #2 + Invalidate RT #1"]
  RT1 -.->|"Stolen Replay Detected!"| Revoke["Revoke Entire Token Family"]
```

**プロンプト例:**

```text
`POST /auth/refresh` にリフレッシュトークンローテーションと再利用検知（Refresh Token Rotation & Reuse Detection）を実装してください。`family_id` に紐づく不透明トークンをSHA-256ハッシュで保存し、使用済みトークンが再提示されたらファミリー全体を失効させてください。
```

**タグ:** `security` `jwt` `session-management`

**関連用語:** [PKCE（Proof Key for Code Exchange）](./authentication-and-access-control.md#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange) · [短命エフェメラル認証情報](./authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials)

---

## ロールベースアクセス制御（RBAC） (Role-Based Access Control (RBAC))

権限をロールに紐付け、ユーザーへロールを割り当てることでアクセスを制御する認可モデル。ポリシーを一元管理し監査性を高める。

**プロンプト例:**

```text
ルートガードを権限ベースのRBACにリファクタリングしてください。`owner`・`admin`・`editor`・`viewer` の各ロールを `resource:action` 形式（例：`billing:write`）の明示的な権限にマッピングし、ハンドラ側ではロール名ではなく権限で認可チェックしてください。
```

**タグ:** `security` `authorization` `access-control`

**関連用語:** [属性ベースアクセス制御（ABAC）](./authentication-and-access-control.md#属性ベースアクセス制御abac-attribute-based-access-control-abac) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization)

---

## 属性ベースアクセス制御（ABAC） (Attribute-Based Access Control (ABAC))

主体・リソース・操作・環境（部署、機密区分、IPレンジ、時間帯など）の属性を組み合わせて動的に認可判定を行うアクセス制御モデル。

**プロンプト例:**

```text
ドキュメントダウンロード向けにABACポリシー評価器を実装してください。`clearance_level >= document.classification` と `subject.region === document.residency_region` を検証し、`restricted` ファイルは社内IPレンジ外からのアクセスを拒否してください。
```

**タグ:** `security` `authorization` `policy-engine`

**関連用語:** [ロールベースアクセス制御（RBAC）](./authentication-and-access-control.md#ロールベースアクセス制御rbac-role-based-access-control-rbac) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization)

---

## セッション固定攻撃対策 (Session Fixation Protection)

ログイン、権限昇格、パスワード変更の直後にセッションIDを再生成して旧IDを無効化し、攻撃者が事前に仕掛けたセッションIDの乗っ取りを防ぐ対策。

**プロンプト例:**

```text
ログインおよびMFA検証ハンドラにセッション固定攻撃対策（Session Fixation Protection）を追加してください。認証前のセッションIDを破棄して256ビットの暗号論的乱数で新規発行し、`HttpOnly`・`Secure`・`SameSite=Lax` 属性付きCookieを設定してください。
```

**タグ:** `security` `session-management` `authentication`

**関連用語:** [ステップアップ認証](./authentication-and-access-control.md#ステップアップ認証-step-up-authentication) · [リフレッシュトークンローテーションと再利用検知](./authentication-and-access-control.md#リフレッシュトークンローテーションと再利用検知-refresh-token-rotation-reuse-detection)

---

## WebAuthnとパスキー（Passkeys） (WebAuthn & Passkeys)

公開鍵暗号とリライングパーティのオリジン束縛によりフィッシング耐性を備えた認証方式。パスワード漏洩やSMS・TOTPの中間者攻撃リスクを根本から排除する。

```mermaid
sequenceDiagram
  participant User as Device Authenticator
  participant Server
  Server-->>User: Random Challenge
  User->>User: Biometric Unlock + Sign with Private Key
  User-->>Server: Signed Assertion
  Server->>Server: Verify with Stored Public Key
```

**プロンプト例:**

```text
WebAuthnパスキーの登録・ログインエンドポイントを実装してください。有効期限5分の使い捨て32バイトチャレンジを発行し、`origin`・`rpIdHash`・`userVerified` フラグと認証器の署名カウンターを厳密に検証してください。
```

**タグ:** `security` `authentication` `fido2`

**関連用語:** [ステップアップ認証](./authentication-and-access-control.md#ステップアップ認証-step-up-authentication) · [セッション固定攻撃対策](./authentication-and-access-control.md#セッション固定攻撃対策-session-fixation-protection)

---

## OIDCディスカバリとJWKS検証 (OIDC Discovery & JWKS Verification)

`.well-known/openid-configuration` とJWKSエンドポイントから発行者メタデータとローテーション中の公開鍵を動的に取得し、`iss`・`aud`・`exp`・許可アルゴリズムを厳格に検証する仕組み。

```mermaid
flowchart LR
  App["Backend API"] -->|"Fetch /.well-known/openid-configuration"| IdP["Identity Provider"]
  IdP --> JWKS["Public Keys (JWKS)"]
  App --> Verify["Verify JWT Signature Locally"]
```

**プロンプト例:**

```text
OIDCディスカバリとキャッシュ付きJWKS（`kid` ローテーション対応）を用いたJWT検証ミドルウェアを実装してください。許可アルゴリズムを `['RS256', 'ES256']` に固定して `alg: none` を拒否し、`iss`・`aud`・`exp`・`nbf` を検証してください。
```

**タグ:** `security` `oidc` `jwt`

**関連用語:** [PKCE（Proof Key for Code Exchange）](./authentication-and-access-control.md#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [クロックスキューと証明書サイレント失効クリフ](../devops/failure-modes-and-anti-patterns.md#クロックスキューと証明書サイレント失効クリフ-clock-skew-silent-certificate-expiry-cliff)

---

## 行レベルセキュリティ（RLS） (Row-Level Security (RLS))

データベースエンジン側で行単位のアクセスポリシーを強制し、ORMのバグや `WHERE` 句の書き忘れがあっても他テナントのデータ漏洩を防ぐ仕組み。

**プロンプト例:**

```text
全テナントテーブルでPostgreSQLの行レベルセキュリティ（`FORCE ROW LEVEL SECURITY`）を有効にし、`current_setting('app.tenant_id', true)::uuid` に基づくポリシーを作成して、リクエストミドルウェアでトランザクション単位の `SET LOCAL` を設定してください。
```

**タグ:** `security` `database` `multi-tenancy`

**関連用語:** [マルチテナント分離](./authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [複合インデックス（左端一致の原則）](../backend/database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [権限対応検索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [ベクトルおよび埋め込みの脆弱性（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#ベクトルおよび埋め込みの脆弱性owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

---

## ステップアップ認証 (Step-Up Authentication)

送金先変更・APIキー発行・アカウント削除などの高リスク操作の直前に、MFAやパスキーによる再認証を追加要求してセッション乗っ取り被害を抑える仕組み。

```mermaid
flowchart LR
  Req["Sensitive Action (e.g. Wire Transfer)"] --> Check{"Recent Strong Auth?"}
  Check -->|Yes| Allow["Proceed"]
  Check -->|No| Prompt["Require Passkey / MFA Re-Auth"] --> Allow
```

**プロンプト例:**

```text
`POST /v1/payout-methods` にステップアップ認証（Step-Up Authentication）ミドルウェアを配置してください。`session.mfa_verified_at` が10分以内か検証し、期限切れなら `error: 'step_up_required'` と `acr_values` を含むHTTP 403を返してください。
```

**タグ:** `security` `authentication` `mfa`

**関連用語:** [WebAuthnとパスキー（Passkeys）](./authentication-and-access-control.md#webauthnとパスキーpasskeys-webauthn-passkeys) · [セッション固定攻撃対策](./authentication-and-access-control.md#セッション固定攻撃対策-session-fixation-protection) · [破壊的操作の確認](../ui-ux/interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [ヒューマン・イン・ザ・ループ（HITL）承認ゲート](../ai-engineering/agent-workflows.md#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval) · [コンテキスト型パーミッション・プライミング](../ui-ux/interaction-patterns.md#コンテキスト型パーミッションプライミング-contextual-permission-priming)

---

## 短命エフェメラル認証情報 (Short-Lived Ephemeral Credentials)

静的な長期シークレットやトークンを数分で失効する動的発行の認証情報に置き換え、漏洩時の被害範囲と悪用可能時間を最小化する設計。

**プロンプト例:**

```text
ワーカーサービスの静的IAMアクセスキーを廃止し、OIDC STS `AssumeRoleWithWebIdentity` で取得する短命エフェメラル認証情報（TTL 15分）と期限前自動更新に置き換えてください。
```

**タグ:** `security` `credentials` `zero-trust`

**関連用語:** [リフレッシュトークンローテーションと再利用検知](./authentication-and-access-control.md#リフレッシュトークンローテーションと再利用検知-refresh-token-rotation-reuse-detection) · [OIDCワークロードID連携](../devops/ci-cd-pipelines.md#oidcワークロードid連携-oidc-workload-identity-federation) · [エフェメラルCIランナー](../devops/ci-cd-pipelines.md#エフェメラルciランナー-ephemeral-ci-runner) · [バレーキーパターン（Valet Key）](../backend/api-design.md#バレーキーパターンvalet-key-valet-key-pattern)

---

## フェイルクローズ認可 (Fail-Closed Authorization)

ポリシー欠落・IdPタイムアウト・例外発生時に必ずアクセスを拒否（デフォルト拒否）する設計原則。障害時に誤って権限を付与してしまう事故を防ぐ。

**プロンプト例:**

```text
全APIルートにフェイルクローズ認可（Fail-Closed Authorization）を適用してください。明示的なポリシーガードまたは `@Public()` がないエンドポイントはデフォルトで拒否し、ポリシーサービス到達不能時は403/503を返すグローバルミドルウェアを実装してください。
```

**タグ:** `security` `authorization` `architecture`

**関連用語:** [ロールベースアクセス制御（RBAC）](./authentication-and-access-control.md#ロールベースアクセス制御rbac-role-based-access-control-rbac) · [属性ベースアクセス制御（ABAC）](./authentication-and-access-control.md#属性ベースアクセス制御abac-attribute-based-access-control-abac) · [行レベルセキュリティ（RLS）](./authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [権限対応検索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [過剰なエージェンシー（OWASP LLM06）](../ai-engineering/failure-modes-and-anti-patterns.md#過剰なエージェンシーowasp-llm06-excessive-agency-owasp-llm06)

---

## OAuth 2.0 デバイス認可グラント (OAuth 2.0 Device Authorization Grant)

CLIや入力制限デバイス向けに、短いユーザーコードを使って別端末のブラウザで認証し、レート制御されたポーリングでトークンを取得するOAuth 2.0フロー（RFC 8628）。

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

**プロンプト例:**

```text
CLIログインコマンド向けにRFC 8628のデバイス認可グラント（Device Authorization Grant）を実装してください。`device_code`・8文字の `user_code`・`verification_uri_complete` を返し、`slow_down` バックオフ制御と10分の有効期限を設けてください。
```

**タグ:** `security` `oauth` `cli`

**関連用語:** [PKCE（Proof Key for Code Exchange）](./authentication-and-access-control.md#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange) · [短命エフェメラル認証情報](./authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials)

---

## スコープ限定なりすましと監査証跡 (Scoped Impersonation & Audit Trail)

サポート担当者がユーザー代理操作を行う際、短時間かつ読み取り専用等の限定スコープトークンのみを許可し、実際の操作者 `actor_id` と対象者 `subject_id` の双方を監査ログに記録する設計。

**プロンプト例:**

```text
RFC 8693の `act` クレームを用いて管理者なりすまし機能（Scoped Impersonation）を実装してください。チケットIDとステップアップMFAを必須とし、デフォルト30分の読み取り専用に制限して課金・パスワード変更を禁止し、全リクエストで `actor_id` と `impersonated_user_id` を記録してください。
```

**タグ:** `security` `authorization` `auditing`

**関連用語:** [ステップアップ認証](./authentication-and-access-control.md#ステップアップ認証-step-up-authentication) · [ロールベースアクセス制御（RBAC）](./authentication-and-access-control.md#ロールベースアクセス制御rbac-role-based-access-control-rbac) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [追記専用監査ログテーブル](../backend/database-modeling.md#追記専用監査ログテーブル-append-only-audit-log)

---

## マルチテナント分離 (Multi-Tenant Isolation)

データベース・キャッシュ・オブジェクトストレージのプレフィックス・非同期キュー全体で論理的または物理的な境界を強制し、テナント間のデータ越境を防ぐ設計。

**プロンプト例:**

```text
スタック全体でマルチテナント分離（Multi-Tenant Isolation）を徹底してください。`tenant_id` は検証済みトークンからのみ取得し（リクエストボディは信用しない）、全RedisキーとS3パスに `tenant:{id}:` プレフィックスを付け、全クエリにPostgreSQL RLSを適用してください。
```

**タグ:** `security` `multi-tenancy` `architecture`

**関連用語:** [行レベルセキュリティ（RLS）](./authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [フェイルクローズ認可](./authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [コネクションプーリング](../backend/database-modeling.md#コネクションプーリング-connection-pooling) · [競合コンシューマーパターン（Competing Consumers）](../backend/system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern) · [権限対応検索（ACL-Aware Retrieval）](../ai-engineering/rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [ベクトルおよび埋め込みの脆弱性（OWASP LLM08）](../ai-engineering/rag-and-retrieval.md#ベクトルおよび埋め込みの脆弱性owasp-llm08-vector-embedding-weaknesses-owasp-llm08)

---

## スコープ限定APIキーとプレフィックス設計 (Scoped API Keys & Prefixing)

シークレットスキャンで検知可能な識別プレフィックス、細かな権限スコープ、有効期限を備えた高エントロピーAPIキーを発行し、ハッシュ化して保存する設計。

**プロンプト例:**

```text
`sk_live_<32-byte-base62>` 形式のAPIキー発行サービスを設計してください。DBにはプレフィックスとSHA-256ハッシュのみを保存し、明示的な権限スコープと任意のIP許可リストを必須とし、即時失効に対応させてください。
```

**タグ:** `security` `api` `authentication`

**関連用語:** [短命エフェメラル認証情報](./authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials) · [ロールベースアクセス制御（RBAC）](./authentication-and-access-control.md#ロールベースアクセス制御rbac-role-based-access-control-rbac) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [モデルコンテキストプロトコル（MCP）](../ai-engineering/agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp)

---

## トランザクション認可とダイナミックリンキング (Transaction Authorization & Dynamic Linking)

送金先・金額・通貨・Nonceなどの高リスク取引パラメータそのものに一回限りの暗号学的承認（WebAuthnチャレンジや署名付きOTP）を紐付け、承認後のパラメータ改ざんを構造的に防ぐ仕組み。

**プロンプト例:**

```text
送金処理にダイナミックリンキングを実装してください。サーバー側で `SHA-256(transferId || payeeId || amountCents || currency || nonce)` からWebAuthnチャレンジを生成し、承認画面に取引内容を明示したうえで、実行前に署名済みチャレンジと未確定トランザクションの一致を検証してください。
```

**タグ:** `security` `authentication` `payments`

**関連用語:** [ステップアップ認証](./authentication-and-access-control.md#ステップアップ認証-step-up-authentication) · [WebAuthnとパスキー（Passkeys）](./authentication-and-access-control.md#webauthnとパスキーpasskeys-webauthn-passkeys) · [Ed25519デジタル署名](./cryptography-and-secrets.md#ed25519デジタル署名-ed25519-digital-signatures)
