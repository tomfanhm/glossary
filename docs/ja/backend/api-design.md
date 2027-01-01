---
title: "API設計とシステム連携"
domain: backend
topic: api-design
lang: ja
tags:
  - backend
  - api-design
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/backend/api-design.md) | [繁體中文](../../zh-Hant/backend/api-design.md) | **日本語**

# API設計とシステム連携

> **バックエンド** — 信頼性・拡張性・後方互換性に優れたHTTP/RPC APIおよび外部連携を設計するための実践的バックエンドパターン。

## このページの用語

- [べき等性 (Idempotency)](#べき等性-idempotency)
- [レート制限 (Rate Limiting)](#レート制限-rate-limiting)
- [カーソルページネーション (Cursor Pagination)](#カーソルページネーション-cursor-pagination)
- [Webhook](#webhook)
- [サーキットブレーカー (Circuit Breaker)](#サーキットブレーカー-circuit-breaker)
- [Problem Details（RFC 9457） (Problem Details (RFC 9457))](#problem-detailsrfc-9457-problem-details-rfc-9457)
- [ETagと条件付きリクエスト (ETag & Conditional Requests)](#etagと条件付きリクエスト-etag-conditional-requests)
- [Server-Sent Events（SSE） (Server-Sent Events (SSE))](#server-sent-eventssse-server-sent-events-sse)
- [非同期リクエスト・リプライ（HTTP 202） (Asynchronous Request-Reply (HTTP 202))](#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202)
- [コントラクトファーストAPI設計 (Contract-First API Design)](#コントラクトファーストapi設計-contract-first-api-design)
- [APIバージョニングとSunsetヘッダー (API Versioning & Sunset Headers)](#apiバージョニングとsunsetヘッダー-api-versioning-sunset-headers)
- [Backend for Frontend（BFF） (Backend for Frontend (BFF))](#backend-for-frontendbff-backend-for-frontend-bff)
- [スパースフィールドセット (Sparse Fieldsets)](#スパースフィールドセット-sparse-fieldsets)
- [DataLoaderバッチング (DataLoader Batching)](#dataloaderバッチング-dataloader-batching)
- [リクエスト結合（Singleflight） (Request Coalescing (Singleflight))](#リクエスト結合singleflight-request-coalescing-singleflight)
- [gRPCストリーミング (gRPC Streaming)](#grpcストリーミング-grpc-streaming)
- [構造化クエリフィルタリング＆ソート (Structured Query Filtering & Sorting)](#構造化クエリフィルタリングソート-structured-query-filtering-sorting)
- [コンテンツネゴシエーション (Content Negotiation)](#コンテンツネゴシエーション-content-negotiation)
- [オフセットページネーションのドリフトと深層ページ劣化 (Offset Pagination Drift & Deep-Page Degradation)](#オフセットページネーションのドリフトと深層ページ劣化-offset-pagination-drift-deep-page-degradation)
- [無制限レスポンスとペイロード増幅 (Unbounded Collection & Payload Amplification)](#無制限レスポンスとペイロード増幅-unbounded-collection-payload-amplification)
- [意図しない破壊的スキーマ変更 (Accidental Breaking Schema Evolution)](#意図しない破壊的スキーマ変更-accidental-breaking-schema-evolution)
- [バッチAPIの部分失敗セマンティクス (Partial Failure in Batch APIs)](#バッチapiの部分失敗セマンティクス-partial-failure-in-batch-apis)

---

## べき等性 (Idempotency)

同じAPIリクエストを複数回実行しても、1回だけ実行した場合とサーバー状態が同一になる性質で、リトライ時の重複処理を防ぐ。

**プロンプト例:**

```text
`POST /v1/charges` にべき等性（Idempotency）を実装してください。`Idempotency-Key` ヘッダーを必須とし、レスポンスを24時間保存して同じキーの再送時にはキャッシュ結果を返してください。
```

**タグ:** `backend` `api` `reliability`

**関連用語:** [Webhook](./api-design.md#webhook) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [非同期リクエスト・リプライ（HTTP 202）](./api-design.md#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202) · [オフラインミューテーションキュー](../frontend/state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue) · [Webhook HMAC署名検証とリプレイ防止](../security/web-and-api-defense.md#webhook-hmac署名検証とリプレイ防止-webhook-hmac-signature-replay-protection) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing) · [べき等ツール設計](../ai-engineering/agent-workflows.md#べき等ツール設計-idempotent-tool-design) · [二重送信レース（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#二重送信レースdouble-submit-race-double-submit-duplicate-mutation-race)

---

## レート制限 (Rate Limiting)

一定時間内にクライアントやAPIキーが送信できるリクエスト数を制限し、悪用やトラフィック急増からバックエンドを保護する仕組み。

**プロンプト例:**

```text
公開APIにトークンバケット方式のレート制限（Rate Limiting）ミドルウェアを追加してください。APIキーごとに毎分100リクエストを上限とし、超過時は `Retry-After` ヘッダー付きのHTTP 429を返してください。
```

**タグ:** `backend` `api` `resilience`

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [デバウンス](../frontend/performance.md#デバウンス-debounce) · [Problem Details（RFC 9457）](./api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [アカウント列挙対策](../security/web-and-api-defense.md#アカウント列挙対策-account-enumeration-defense) · [ReDoS対策と有界正規表現](../security/hardening-and-supply-chain.md#redos対策と有界正規表現-redos-prevention-bounded-regex) · [GraphQLクエリ深度・複雑度制限](../security/web-and-api-defense.md#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting) · [スコープ限定APIキーとプレフィックス設計](../security/authentication-and-access-control.md#スコープ限定apiキーとプレフィックス設計-scoped-api-keys-prefixing) · [スパイクテスト](../testing/reliability-and-test-quality.md#スパイクテスト-spike-testing) · [プロキシヘッダーIP偽装（`X-Forwarded-For` の盲信）](../security/failure-modes-and-anti-patterns.md#プロキシヘッダーip偽装x-forwarded-for-の盲信-proxy-header-spoofing-x-forwarded-for-trust)

---

## カーソルページネーション (Cursor Pagination)

数値オフセットの代わりに直前のレコードを指す不透明なカーソルを使ってページ送りを行い、データ更新時の重複・欠落と大規模テーブルの性能劣化を防ぐ手法。

**プロンプト例:**

```text
`GET /v1/events` のオフセットページネーションをカーソルページネーション（Cursor Pagination）に置き換えてください。`(created_at, id)` をbase64化した不透明カーソルを使い、`next_cursor` と `has_more` を返してください。
```

**タグ:** `backend` `api` `database`

**関連用語:** [仮想スクロール](../frontend/performance.md#仮想スクロール-virtual-scrolling) · [構造化クエリフィルタリング＆ソート](./api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting) · [スパースフィールドセット](./api-design.md#スパースフィールドセット-sparse-fieldsets)

---

## Webhook

あるシステムでイベントが発生した際に、登録済みのURLへ自動的にHTTPリクエストを送信してリアルタイム通知する仕組み。

**プロンプト例:**

```text
`POST /webhooks/stripe` にWebhook受信エンドポイントを実装してください。HMAC署名ヘッダーを検証し、べき等にイベントを処理したうえで非同期処理へ渡して素早く200を返してください。
```

**タグ:** `backend` `api` `event-driven`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [非同期リクエスト・リプライ（HTTP 202）](./api-design.md#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202) · [Webhook HMAC署名検証とリプレイ防止](../security/web-and-api-defense.md#webhook-hmac署名検証とリプレイ防止-webhook-hmac-signature-replay-protection)

---

## サーキットブレーカー (Circuit Breaker)

障害が発生している下流サービスへの呼び出しを一時的に遮断し、高速に失敗させて連鎖障害を防ぎながら回復を待つ耐障害パターン。

**プロンプト例:**

```text
外部決済ゲートウェイクライアントをサーキットブレーカー（Circuit Breaker）でラップしてください。5回連続失敗でオープン状態にして30秒間遮断し、ハーフオープン状態で復旧を確認してください。
```

**タグ:** `backend` `resilience` `distributed-systems`

**関連用語:** [レート制限](./api-design.md#レート制限-rate-limiting) · [Webhook](./api-design.md#webhook) · [カオスエンジニアリング](../devops/observability-and-sre.md#カオスエンジニアリング-chaos-engineering) · [自動ロールバック](../devops/deployment-and-release.md#自動ロールバック-automated-rollback) · [フォールトインジェクションダブル](../testing/test-doubles-and-isolation.md#フォールトインジェクションダブル-fault-injection-double) · [LLMフォールバックチェーン](../ai-engineering/llm-integration.md#llmフォールバックチェーン-llm-fallback-chain)

---

## Problem Details（RFC 9457） (Problem Details (RFC 9457))

`type`・`title`・`status`・`detail`・`instance` などの標準フィールドを備えた `application/problem+json` 形式でAPIエラーを返し、クライアント側のエラー処理を統一する仕様。

**プロンプト例:**

```text
すべてのAPIエラーレスポンスをRFC 9457のProblem Details（`application/problem+json`）に統一してください。`type`・`title`・`status`・`detail`・`instance` に加え、422バリデーションエラー時は `violations` 配列を含めてください。
```

**タグ:** `backend` `api` `error-handling`

**関連用語:** [コントラクトファーストAPI設計](./api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [レート制限](./api-design.md#レート制限-rate-limiting) · [構造化ロギング](../devops/observability-and-sre.md#構造化ロギング-structured-logging) · [相関ID伝播](../devops/observability-and-sre.md#相関id伝播-correlation-id-propagation) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation)

---

## ETagと条件付きリクエスト (ETag & Conditional Requests)

リソースのバージョン識別子（`ETag`）を用い、`If-None-Match` による304キャッシュ最適化と `If-Match` による更新衝突防止（楽観的排他制御）を実現するHTTP仕組み。

**プロンプト例:**

```text
`GET /v1/documents/:id` に `ETag` と `If-None-Match`（304返却）を実装し、`PATCH /v1/documents/:id` では `If-Match` を必須としてバージョン不一致時に412 Precondition Failedを返してください。
```

**タグ:** `backend` `api` `caching` `concurrency`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [Stale-While-Revalidate（SWR）](../frontend/state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [スナップショット差分圧縮](../game-dev/networking.md#スナップショット差分圧縮-snapshot-delta-compression)

---

## Server-Sent Events（SSE） (Server-Sent Events (SSE))

単一のHTTP接続（`text/event-stream`）上でサーバーからクライアントへイベントを逐次プッシュする標準プロトコル。自動再接続と `Last-Event-ID` による再開を備える。

**プロンプト例:**

```text
`GET /v1/runs/:id/stream` をServer-Sent Events（`text/event-stream`）で実装してください。15秒ごとのハートビート送信、`Last-Event-ID` による再送対応、切断時のクリーンアップを含めてください。
```

**タグ:** `backend` `api` `streaming`

**関連用語:** [gRPCストリーミング](./api-design.md#grpcストリーミング-grpc-streaming) · [非同期リクエスト・リプライ（HTTP 202）](./api-design.md#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202) · [Server-Sent Events（SSE）ストリーム受信](../frontend/state-and-data-fetching.md#server-sent-eventssseストリーム受信-server-sent-events-sse-consumption) · [トークンストリーミング](../ai-engineering/llm-integration.md#トークンストリーミング-token-streaming)

---

## 非同期リクエスト・リプライ（HTTP 202） (Asynchronous Request-Reply (HTTP 202))

長時間処理をHTTPタイムアウトから切り離し、即座に `202 Accepted` とステータス確認用の `Location` ヘッダーを返して後から結果を取得させるAPIパターン。

**プロンプト例:**

```text
`POST /v1/reports/export` を非同期リクエスト・リプライ（HTTP 202）に変更してください。ジョブをキューに積んで即座に `202 Accepted`・`Location: /v1/jobs/{jobId}`・`Retry-After` を返し、`GET /v1/jobs/{jobId}` で進捗と結果を取得できるようにしてください。
```

**タグ:** `backend` `api` `async`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [Webhook](./api-design.md#webhook) · [Server-Sent Events（SSE）](./api-design.md#server-sent-eventssse-server-sent-events-sse) · [バッチ推論API](../ai-engineering/llm-integration.md#バッチ推論api-batch-inference-api)

---

## コントラクトファーストAPI設計 (Contract-First API Design)

実装より先にOpenAPIやProtobufでAPI仕様を定義し、リクエスト検証・SDK生成・破壊的変更チェックの単一情報源（SSOT）として運用する設計手法。

**プロンプト例:**

```text
コントラクトファーストAPI設計で進めてください。まず `openapi/orders.yaml`（OpenAPI 3.1）を定義し、そこからTypeScript型を生成してランタイムのリクエスト/レスポンス検証を組み込んでください。
```

**タグ:** `backend` `api` `architecture`

**関連用語:** [Problem Details（RFC 9457）](./api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [APIバージョニングとSunsetヘッダー](./api-design.md#apiバージョニングとsunsetヘッダー-api-versioning-sunset-headers) · [gRPCストリーミング](./api-design.md#grpcストリーミング-grpc-streaming) · [スキーマ駆動フォームバリデーション](../frontend/state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation) · [マスアサインメント対策](../security/web-and-api-defense.md#マスアサインメント対策-mass-assignment-protection) · [コンシューマー駆動契約テスト（CDCT）](../testing/boundary-and-contract-testing.md#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation)

---

## APIバージョニングとSunsetヘッダー (API Versioning & Sunset Headers)

明示的なバージョンルーティングとRFC 8594の `Sunset`・`Deprecation` ヘッダーを組み合わせ、既存クライアントを壊さずにAPIを安全に進化・廃止する手法。

**プロンプト例:**

```text
`GET /v1/invoices` を段階的に廃止するため、`Deprecation: true`・`Sunset` 日時ヘッダー・`/v2/invoices` への `Link`（`rel="successor-version"`）ヘッダーを付与し、v1利用者のメトリクスを計測してください。
```

**タグ:** `backend` `api` `lifecycle`

**関連用語:** [コントラクトファーストAPI設計](./api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [コンテンツネゴシエーション](./api-design.md#コンテンツネゴシエーション-content-negotiation)

---

## Backend for Frontend（BFF） (Backend for Frontend (BFF))

Webやモバイルなど特定のクライアント向けに最適化された集約API層。複数の下流サービスを並列呼び出しし、画面に不要な項目を削った軽量ペイロードを返す。

**プロンプト例:**

```text
モバイル向けBFFエンドポイント `GET /bff/mobile/home` を実装してください。プロフィール・注文・レコメンドを並列取得し、不要フィールドを削った単一レスポンスに集約して部分障害時のフォールバックも入れてください。
```

**タグ:** `backend` `api` `architecture`

**関連用語:** [スパースフィールドセット](./api-design.md#スパースフィールドセット-sparse-fieldsets) · [DataLoaderバッチング](./api-design.md#dataloaderバッチング-dataloader-batching) · [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [サーバーコンポーネント](../frontend/rendering-and-architecture.md#サーバーコンポーネント-server-components)

---

## スパースフィールドセット (Sparse Fieldsets)

クライアントが `?fields=id,name,status` のように必要項目だけを指定できるようにし、SQLのSELECT射影まで絞り込んで通信量とDB負荷を抑えるAPI設計手法。

**プロンプト例:**

```text
`GET /v1/products?fields=id,sku,price` で許可リスト方式のスパースフィールドセット（Sparse Fieldsets）を実装し、指定カラムのみをSQLのSELECT射影に反映し、不正フィールドは400で拒否してください。
```

**タグ:** `backend` `api` `performance`

**関連用語:** [カーソルページネーション](./api-design.md#カーソルページネーション-cursor-pagination) · [構造化クエリフィルタリング＆ソート](./api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting) · [Backend for Frontend（BFF）](./api-design.md#backend-for-frontendbff-backend-for-frontend-bff) · [インタレスト管理と関連性フィルタリング（AOI）](../game-dev/networking.md#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy)

---

## DataLoaderバッチング (DataLoader Batching)

同一イベントループ内で発生する個別のレコード取得を1回のバッチクエリ（`WHERE id IN (...)`）に集約し、リクエスト単位でメモ化してリゾルバーのN+1問題を解消するパターン。

**プロンプト例:**

```text
GraphQLコンテキストにリクエストスコープの `userById` DataLoaderを導入し、ネストされた `author` リゾルバーを1回の `SELECT ... WHERE id = ANY($1)` にバッチ化してキー順で返すようにしてください。
```

**タグ:** `backend` `api` `performance`

**関連用語:** [リクエスト結合（Singleflight）](./api-design.md#リクエスト結合singleflight-request-coalescing-singleflight) · [Backend for Frontend（BFF）](./api-design.md#backend-for-frontendbff-backend-for-frontend-bff) · [GraphQLクエリ深度・複雑度制限](../security/web-and-api-defense.md#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting)

---

## リクエスト結合（Singleflight） (Request Coalescing (Singleflight))

同一キーに対する同時実行中の重複リクエストを1つの処理にまとめ、他の待機リクエストへ同じ結果を共有することでバックエンドへの集中負荷を防ぐ手法。

**プロンプト例:**

```text
`getExchangeRates(baseCurrency)` のキャッシュミス時ローダーをSingleflight（Request Coalescing）でラップし、キャッシュ期限切れ時の500並列リクエストで外部API呼び出しが1回だけ走るようにしてください。
```

**タグ:** `backend` `api` `concurrency` `caching`

**関連用語:** [DataLoaderバッチング](./api-design.md#dataloaderバッチング-dataloader-batching) · [ETagと条件付きリクエスト](./api-design.md#etagと条件付きリクエスト-etag-conditional-requests) · [リクエスト重複排除](../frontend/state-and-data-fetching.md#リクエスト重複排除-request-deduplication)

---

## gRPCストリーミング (gRPC Streaming)

HTTP/2の多重化接続とProtobufバイナリ直列化を活用し、サーバー・クライアント・双方向ストリーミングとフロー制御を型安全に実現するRPC通信方式。

**プロンプト例:**

```text
Protobufで双方向gRPCストリーム `SyncInventory(stream InventoryDelta) returns (stream Ack)` を定義・実装し、期限管理・キャンセル処理・フロー制御を組み込んでください。
```

**タグ:** `backend` `api` `rpc` `streaming`

**関連用語:** [コントラクトファーストAPI設計](./api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [Server-Sent Events（SSE）](./api-design.md#server-sent-eventssse-server-sent-events-sse)

---

## 構造化クエリフィルタリング＆ソート (Structured Query Filtering & Sorting)

`filter[status]=active&sort=-created_at` のような許可リスト制御のクエリDSLを提供し、生SQL露出や未インデックス列のフルスキャンを防ぎつつパラメータ化クエリへ安全に変換する設計。

**プロンプト例:**

```text
`GET /v1/orders` に許可リスト方式の構造化クエリフィルタリングとソートを実装してください。許可フィールド・演算子（`eq`・`gte`・`in`）・インデックス済みソートキーのみを受け付け、パラメータ化SQLへ安全にコンパイルしてください。
```

**タグ:** `backend` `api` `database`

**関連用語:** [カーソルページネーション](./api-design.md#カーソルページネーション-cursor-pagination) · [スパースフィールドセット](./api-design.md#スパースフィールドセット-sparse-fieldsets) · [URL検索パラメータによる状態管理](../frontend/state-and-data-fetching.md#url検索パラメータによる状態管理-url-search-params-as-state) · [ファセット検索](../ui-ux/interaction-patterns.md#ファセット検索-faceted-search) · [パラメータ化クエリとSQLインジェクション対策](../security/web-and-api-defense.md#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense) · [NoSQLおよびORM演算子インジェクション](../security/failure-modes-and-anti-patterns.md#nosqlおよびorm演算子インジェクション-nosql-orm-operator-injection)

---

## コンテンツネゴシエーション (Content Negotiation)

HTTPの `Accept`・`Accept-Encoding`・`Accept-Language` ヘッダーに応じて同一リソースをJSON・CSV・Protobufなど最適な表現形式で返し、`Vary` ヘッダーでキャッシュ整合性を保つ仕組み。

**プロンプト例:**

```text
`GET /v1/analytics/report` にHTTPコンテンツネゴシエーションを実装してください。`Accept` ヘッダーで `application/json` と `text/csv` を切り替え、非対応形式は `406 Not Acceptable` を返し、`Vary: Accept` を設定してください。
```

**タグ:** `backend` `api` `http`

**関連用語:** [APIバージョニングとSunsetヘッダー](./api-design.md#apiバージョニングとsunsetヘッダー-api-versioning-sunset-headers) · [Problem Details（RFC 9457）](./api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457)

---

## オフセットページネーションのドリフトと深層ページ劣化 (Offset Pagination Drift & Deep-Page Degradation)

`LIMIT ... OFFSET N` 特有の二重の障害モード。ページ取得間の挿入・削除でレコード位置がずれて重複や欠落が起きるうえ、深いオフセットでは `O(N)` 行の走査・破棄が発生して急激に遅延する。

**プロンプト例:**

```text
`GET /v1/activity-feed` のオフセットページネーションのドリフトと深層ページ劣化を修正してください。`OFFSET` を `(created_at DESC, id DESC)` のキーセットカーソルへ置き換え、高コストな `COUNT(*)` を廃止してください。
```

**タグ:** `backend` `api` `database` `anti-pattern`

**関連用語:** [カーソルページネーション](./api-design.md#カーソルページネーション-cursor-pagination) · [複合インデックス（左端一致の原則）](./database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [構造化クエリフィルタリング＆ソート](./api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting)

---

## 無制限レスポンスとペイロード増幅 (Unbounded Collection & Payload Amplification)

一覧APIやネストした `include` 展開に上限件数・深さ制限・ストリーミングを設けないことで、データ増加や単一のクエリだけでOOMクラッシュやJSONシリアライズ停滞を引き起こすアンチパターン。

**プロンプト例:**

```text
全 `GET` 一覧エンドポイントの無制限レスポンスを監査し、`default=25`・`max=100` のページ上限と許可リスト外の `include` 拒否を強制し、CSV出力はメモリ蓄積せずストリーミング化してください。
```

**タグ:** `backend` `api` `resilience` `anti-pattern`

**関連用語:** [カーソルページネーション](./api-design.md#カーソルページネーション-cursor-pagination) · [スパースフィールドセット](./api-design.md#スパースフィールドセット-sparse-fieldsets) · [定数メモリ・ストリーミングI/O](./concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io) · [GraphQLクエリ深度・複雑度制限](../security/web-and-api-defense.md#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting) · [OOMKill（終了コード137）とメモリ上限スラッシング](../devops/failure-modes-and-anti-patterns.md#oomkill終了コード137とメモリ上限スラッシング-oomkill-exit-code-137-memory-limit-thrashing)

---

## 意図しない破壊的スキーマ変更 (Accidental Breaking Schema Evolution)

フィールド改名、入力バリデーションの厳格化、クライアントの網羅的switchを壊すenum値追加、Protobufフィールド番号の再利用など、ローリングデプロイ中に互換性障害を起こす見落としやすい破壊的変更。

**プロンプト例:**

```text
このOpenAPIとProtobufの差分について意図しない破壊的スキーマ変更をレビューし、フィールド削除・型縮小・新規必須項目・フィールド番号の再利用・非加算的なenum変更をすべて指摘してください。
```

**タグ:** `backend` `api` `contracts` `failure-mode`

**関連用語:** [コントラクトファーストAPI設計](./api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [APIバージョニングとSunsetヘッダー](./api-design.md#apiバージョニングとsunsetヘッダー-api-versioning-sunset-headers) · [コンシューマー駆動契約テスト（CDCT）](../testing/boundary-and-contract-testing.md#コンシューマー駆動契約テストcdct-consumer-driven-contract-testing-cdct) · [ローリングアップデート](../devops/deployment-and-release.md#ローリングアップデート-rolling-update) · [後方非互換ロールバック（スキーマ・バージョン不整合）](../devops/failure-modes-and-anti-patterns.md#後方非互換ロールバックスキーマバージョン不整合-non-backward-compatible-rollback-schema-version-skew) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation)

---

## バッチAPIの部分失敗セマンティクス (Partial Failure in Batch APIs)

一括処理APIで一部項目が成功し一部が失敗する境界ケース。`200 OK` では失敗が隠蔽され `500` では確定済み更新が見えず安全に再送できないため、全件アトミック実行か項目別ステータス（`207 Multi-Status`）＋項目別べき等キーの明示設計が不可欠。

**プロンプト例:**

```text
`POST /v1/invoices:batch` に明確な部分失敗セマンティクスを設計してください。HTTP `207 Multi-Status` で項目ごとの `{ index, idempotencyKey, status, problem }` を返し、失敗項目のみ安全にリトライできるようにしてください。
```

**タグ:** `backend` `api` `reliability` `edge-case`

**関連用語:** [Problem Details（RFC 9457）](./api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [べき等性](./api-design.md#べき等性-idempotency) · [一括操作](../ui-ux/interaction-patterns.md#一括操作-bulk-actions) · [非同期リクエスト・リプライ（HTTP 202）](./api-design.md#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202) · [部分失敗・縮退状態UI](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗縮退状態ui-partial-failure-degraded-state-ui)
