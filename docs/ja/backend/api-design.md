---
title: "API設計とレジリエンス"
domain: backend
topic: api-design
lang: ja
tags:
  - backend
  - api-design
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/backend/api-design.md) | [繁體中文](../../zh-Hant/backend/api-design.md) | **日本語**

# API設計とレジリエンス

> **バックエンド** — 信頼性・拡張性・耐障害性の高いHTTP APIおよび外部連携を設計するための主要バックエンドパターン。

## このページの用語

- [べき等性 (Idempotency)](#べき等性-idempotency)
- [レート制限 (Rate Limiting)](#レート制限-rate-limiting)
- [カーソルページネーション (Cursor Pagination)](#カーソルページネーション-cursor-pagination)
- [Webhook](#webhook)
- [サーキットブレーカー (Circuit Breaker)](#サーキットブレーカー-circuit-breaker)

---

## べき等性 (Idempotency)

同じAPIリクエストを複数回実行しても、1回だけ実行した場合とサーバー状態が同一になる性質で、リトライ時の重複処理を防ぐ。

**プロンプト例:**

```text
`POST /v1/charges` にべき等性（Idempotency）を実装してください。`Idempotency-Key` ヘッダーを必須とし、レスポンスを24時間保存して同じキーの再送時にはキャッシュ結果を返してください。
```

**タグ:** `backend` `api` `reliability`

**関連用語:** [Webhook](./api-design.md#webhook) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui)

---

## レート制限 (Rate Limiting)

一定時間内にクライアントやAPIキーが送信できるリクエスト数を制限し、悪用やトラフィック急増からバックエンドを保護する仕組み。

**プロンプト例:**

```text
公開APIにトークンバケット方式のレート制限（Rate Limiting）ミドルウェアを追加してください。APIキーごとに毎分100リクエストを上限とし、超過時は `Retry-After` ヘッダー付きのHTTP 429を返してください。
```

**タグ:** `backend` `api` `resilience`

**関連用語:** [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker) · [デバウンス](../frontend/performance.md#デバウンス-debounce)

---

## カーソルページネーション (Cursor Pagination)

数値オフセットの代わりに直前のレコードを指す不透明なカーソルを使ってページ送りを行い、データ更新時の重複・欠落と大規模テーブルの性能劣化を防ぐ手法。

**プロンプト例:**

```text
`GET /v1/events` のオフセットページネーションをカーソルページネーション（Cursor Pagination）に置き換えてください。`(created_at, id)` をbase64化した不透明カーソルを使い、`next_cursor` と `has_more` を返してください。
```

**タグ:** `backend` `api` `database`

**関連用語:** [仮想スクロール](../frontend/performance.md#仮想スクロール-virtual-scrolling) · [べき等性](./api-design.md#べき等性-idempotency)

---

## Webhook

あるシステムでイベントが発生した際に、登録済みのURLへ自動的にHTTPリクエストを送信してリアルタイム通知する仕組み。

**プロンプト例:**

```text
`POST /webhooks/stripe` にWebhook受信エンドポイントを実装してください。HMAC署名ヘッダーを検証し、べき等にイベントを処理したうえで非同期処理へ渡して素早く200を返してください。
```

**タグ:** `backend` `api` `event-driven`

**関連用語:** [べき等性](./api-design.md#べき等性-idempotency) · [サーキットブレーカー](./api-design.md#サーキットブレーカー-circuit-breaker)

---

## サーキットブレーカー (Circuit Breaker)

障害が発生している下流サービスへの呼び出しを一時的に遮断し、高速に失敗させて連鎖障害を防ぎながら回復を待つ耐障害パターン。

**プロンプト例:**

```text
外部決済ゲートウェイクライアントをサーキットブレーカー（Circuit Breaker）でラップしてください。5回連続失敗でオープン状態にして30秒間遮断し、ハーフオープン状態で復旧を確認してください。
```

**タグ:** `backend` `resilience` `distributed-systems`

**関連用語:** [レート制限](./api-design.md#レート制限-rate-limiting) · [Webhook](./api-design.md#webhook)
