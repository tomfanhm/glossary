---
title: "状態管理とデータフェッチング"
domain: frontend
topic: state-and-data-fetching
lang: ja
tags:
  - frontend
  - state-and-data-fetching
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/frontend/state-and-data-fetching.md) | [繁體中文](../../zh-Hant/frontend/state-and-data-fetching.md) | **日本語**

# 状態管理とデータフェッチング

> **フロントエンド** — 実戦的なクライアント状態モデリング、サーバーキャッシュ同期、並列リクエスト制御、フォーム設計、リアルタイムおよびオフライン耐性パターン。

## このページの用語

- [Stale-While-Revalidate（SWR） (Stale-While-Revalidate (SWR))](#stale-while-revalidateswr-stale-while-revalidate-swr)
- [リクエスト重複排除 (Request Deduplication)](#リクエスト重複排除-request-deduplication)
- [リクエストキャンセル（AbortController） (Request Cancellation (AbortController))](#リクエストキャンセルabortcontroller-request-cancellation-abortcontroller)
- [正規化された状態構造 (Normalized State Shape)](#正規化された状態構造-normalized-state-shape)
- [派生状態（Derived State） (Derived State)](#派生状態derived-state-derived-state)
- [UIステートマシン (UI State Machine)](#uiステートマシン-ui-state-machine)
- [判別可能なユニオン状態 (Discriminated Union State)](#判別可能なユニオン状態-discriminated-union-state)
- [URL検索パラメータによる状態管理 (URL Search Params as State)](#url検索パラメータによる状態管理-url-search-params-as-state)
- [サーバー状態とクライアント状態の分離 (Server State vs. Client State Separation)](#サーバー状態とクライアント状態の分離-server-state-vs-client-state-separation)
- [クエリキャッシュ無効化 (Query Cache Invalidation)](#クエリキャッシュ無効化-query-cache-invalidation)
- [リクエストウォーターフォール解消 (Request Waterfall Elimination)](#リクエストウォーターフォール解消-request-waterfall-elimination)
- [制御コンポーネントと非制御コンポーネント (Controlled vs. Uncontrolled Inputs)](#制御コンポーネントと非制御コンポーネント-controlled-vs-uncontrolled-inputs)
- [スキーマ駆動フォームバリデーション (Schema-Driven Form Validation)](#スキーマ駆動フォームバリデーション-schema-driven-form-validation)
- [アトミック状態管理 (Atomic State Management)](#アトミック状態管理-atomic-state-management)
- [セレクタベース購読 (Selector-Based Subscriptions)](#セレクタベース購読-selector-based-subscriptions)
- [タブ間状態同期 (Cross-Tab State Synchronization)](#タブ間状態同期-cross-tab-state-synchronization)
- [IndexedDBローカル永続化 (IndexedDB Local Persistence)](#indexeddbローカル永続化-indexeddb-local-persistence)
- [オフラインミューテーションキュー (Offline Mutation Queue)](#オフラインミューテーションキュー-offline-mutation-queue)
- [Server-Sent Events（SSE）ストリーム受信 (Server-Sent Events (SSE) Consumption)](#server-sent-eventssseストリーム受信-server-sent-events-sse-consumption)
- [耐障害WebSocketクライアント (Resilient WebSocket Client)](#耐障害websocketクライアント-resilient-websocket-client)

---

## Stale-While-Revalidate（SWR） (Stale-While-Revalidate (SWR))

画面遷移やフォーカス復帰時にキャッシュ済みデータを即座に表示しつつ、バックグラウンドで最新データを再検証し、差分があれば滑らかにUIを更新するキャッシュ戦略。

```mermaid
sequenceDiagram
  participant UI
  participant Cache
  participant API
  UI->>Cache: Request Data
  Cache-->>UI: Return Stale Data Instantly
  Cache->>API: Background Revalidate
  API-->>Cache: Fresh Data
  Cache-->>UI: Silently Update UI
```

**プロンプト例:**

```text
ワークスペース通知クエリにStale-While-Revalidate方針（`staleTime: 30_000`、`gcTime: 300_000`）を設定し、タブ復帰時にキャッシュを即時描画しつつ裏側で最新化してください。
```

**タグ:** `frontend` `caching` `data-fetching`

**関連用語:** [リクエスト重複排除](./state-and-data-fetching.md#リクエスト重複排除-request-deduplication) · [クエリキャッシュ無効化](./state-and-data-fetching.md#クエリキャッシュ無効化-query-cache-invalidation) · [サーバー状態とクライアント状態の分離](./state-and-data-fetching.md#サーバー状態とクライアント状態の分離-server-state-vs-client-state-separation) · [ETagと条件付きリクエスト](../backend/api-design.md#etagと条件付きリクエスト-etag-conditional-requests) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [ネットワーク層インターセプトモック](../testing/test-doubles-and-isolation.md#ネットワーク層インターセプトモック-network-interception-mocking)

---

## リクエスト重複排除 (Request Deduplication)

同時にマウントされた複数コンポーネントが同一キーのリソースを要求した際、進行中の1つのネットワークPromiseを共有して重複API呼び出しを防ぐ仕組み。

```mermaid
flowchart LR
  C1["Component A: GET /me"] --> Dedup["In-Flight Request Map"]
  C2["Component B: GET /me"] --> Dedup
  Dedup -->|"1 Network Call"| API["Backend API"]
  API -->|"Broadcast Response"| Dedup
```

**プロンプト例:**

```text
`useCurrentUser()` がクエリキー単位でリクエスト重複排除（Request Deduplication）を行うようにし、ナビバー・サイドバー・権限ゲートが同時マウントしても `GET /api/me` が1回だけ飛ぶようにしてください。
```

**タグ:** `frontend` `network` `data-fetching`

**関連用語:** [Stale-While-Revalidate（SWR）](./state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [リクエストウォーターフォール解消](./state-and-data-fetching.md#リクエストウォーターフォール解消-request-waterfall-elimination) · [リクエスト結合（Singleflight）](../backend/api-design.md#リクエスト結合singleflight-request-coalescing-singleflight)

---

## リクエストキャンセル（AbortController） (Request Cancellation (AbortController))

`fetch` に `AbortController.signal` を渡し、検索条件の変更やアンマウント時に古いリクエストを中断することで、レスポンス順序逆転による競合状態を防ぐ手法。

```mermaid
sequenceDiagram
  participant UI
  participant API
  UI->>API: Fetch("re") [Controller #1]
  UI->>UI: User types "react" -> abort(#1)
  UI->>API: Fetch("react") [Controller #2]
  API-->>UI: Return "react" results (No stale overwrite)
```

**プロンプト例:**

```text
検索フィルターのEffectに `AbortController` を組み込み、条件変更時に前回の `fetch` を中断して `AbortError` を無視することで、遅れて届いた古い結果が最新結果を上書きしないようにしてください。
```

**タグ:** `frontend` `network` `concurrency`

**関連用語:** [デバウンス](./performance.md#デバウンス-debounce) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [構造化同時実行（Structured Concurrency）](../backend/concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation)

---

## 正規化された状態構造 (Normalized State Shape)

関連エンティティを深いネスト配列ではなくIDをキーとするフラットなマップ（`byId` と `allIds`）で保持し、O(1)更新と画面間のデータ不整合防止を実現する設計。

**プロンプト例:**

```text
カンバンボードのストアを正規化された状態構造（`tasksById`・`columnsById`・`columnOrder`）へリファクタリングし、タスク名変更が深い配列コピーなしでO(1)更新できるようにしてください。
```

**タグ:** `frontend` `state-management` `architecture`

**関連用語:** [派生状態（Derived State）](./state-and-data-fetching.md#派生状態derived-state-derived-state) · [セレクタベース購読](./state-and-data-fetching.md#セレクタベース購読-selector-based-subscriptions)

---

## 派生状態（Derived State） (Derived State)

カート合計やフィルタ済みリストなどの従属値を冗長な状態変数＋Effectで同期するのではなく、信頼できる単一ソースからレンダリング中に直接算出する設計原則。

**プロンプト例:**

```text
`filteredItems` のstateと同期用 `useEffect` を削除し、`filteredItems` と `selectedTotal` を単一ソースからレンダリング時に算出する派生状態（Derived State）へ改めてください。
```

**タグ:** `frontend` `state-management` `rendering`

**関連用語:** [正規化された状態構造](./state-and-data-fetching.md#正規化された状態構造-normalized-state-shape) · [メモ化](./performance.md#メモ化-memoization) · [ダーティフラグパターン](../game-dev/rendering.md#ダーティフラグパターン-dirty-flag-pattern)

---

## UIステートマシン (UI State Machine)

決済・ファイルアップロード・メディア再生などの多段階UIを明示的な有限状態とイベント遷移で表現し、`isLoading && isError` のようなあり得ない真偽値の組み合わせを構造的に排除する手法。

```mermaid
stateDiagram-v2
  [*] --> idle
  idle --> loading: SUBMIT
  loading --> success: RESOLVE
  loading --> error: REJECT
  error --> loading: RETRY
  success --> idle: RESET
```

**プロンプト例:**

```text
決済モーダルにある5つのbooleanフラグを、型付きreducerによる明示的なUIステートマシン（`idle -> validating -> processing -> requires3DS -> succeeded | failed`）に置き換えてください。
```

**タグ:** `frontend` `state-management` `architecture`

**関連用語:** [判別可能なユニオン状態](./state-and-data-fetching.md#判別可能なユニオン状態-discriminated-union-state) · [コンポーネント状態マトリクス](../ui-ux/information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [モデルベース／ステートマシンテスト](../testing/boundary-and-contract-testing.md#モデルベースステートマシンテスト-model-based-state-machine-testing) · [ステートマシン](../game-dev/mechanics.md#ステートマシン-state-machine) · [階層型ステートマシン（HSM）](../game-dev/engine-architecture.md#階層型ステートマシンhsm-hierarchical-state-machine-hsm) · [プッシュダウンオートマトン（ステートスタック）](../game-dev/engine-architecture.md#プッシュダウンオートマトンステートスタック-pushdown-automaton-state-stack)

---

## 判別可能なユニオン状態 (Discriminated Union State)

排他的な非同期・UIフェーズをタグ付きTypeScriptユニオン（`{ status: 'success'; data: T } | { status: 'error'; error: Error }` 等）で表現し、コンパイラに網羅性チェックと型絞り込みを強制させる手法。

**プロンプト例:**

```text
請求書詳細Hookの戻り値を `status` を判別子とする判別可能なユニオン（`idle | loading | success | error`）で定義し、網羅的な `switch` で成功時の `data` 非nullを型保証してください。
```

**タグ:** `frontend` `typescript` `state-management`

**関連用語:** [UIステートマシン](./state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [コンポーネント状態マトリクス](../ui-ux/information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix)

---

## URL検索パラメータによる状態管理 (URL Search Params as State)

検索語・フィルター・並び順・タブ・ページネーションなど共有可能なUI状態をURLクエリパラメータに保持し、リロード耐性・ディープリンク・ブラウザ戻る/進む対応を実現する設計。

**プロンプト例:**

```text
商品カタログのフィルター（`category`・`sort`・`minPrice`・`page`）の単一ソースをURL検索パラメータにし、テキスト入力時は `replaceState`、フィルター選択時は `pushState` を使ってください。
```

**タグ:** `frontend` `routing` `state-management`

**関連用語:** [派生状態（Derived State）](./state-and-data-fetching.md#派生状態derived-state-derived-state) · [カーソルページネーション](../backend/api-design.md#カーソルページネーション-cursor-pagination) · [ファセット検索](../ui-ux/interaction-patterns.md#ファセット検索-faceted-search) · [マスター詳細パターン](../ui-ux/interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [構造化クエリフィルタリング＆ソート](../backend/api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting)

---

## サーバー状態とクライアント状態の分離 (Server State vs. Client State Separation)

リモート所有の非同期データはグローバルクライアントストアへコピーせず専用のサーバーキャッシュ層（キャッシュ・再試行・無効化）に委ね、クライアントストアには純粋なUI状態のみを置く設計。

**プロンプト例:**

```text
`/api/orders` の取得・キャッシュをグローバルクライアントストアから専用のサーバー状態クエリ層へ分離し、クライアント状態には `selectedRowIds` や `isFilterDrawerOpen` などの一時的UI状態だけを残してください。
```

**タグ:** `frontend` `architecture` `state-management`

**関連用語:** [Stale-While-Revalidate（SWR）](./state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [クエリキャッシュ無効化](./state-and-data-fetching.md#クエリキャッシュ無効化-query-cache-invalidation) · [アトミック状態管理](./state-and-data-fetching.md#アトミック状態管理-atomic-state-management)

---

## クエリキャッシュ無効化 (Query Cache Invalidation)

クエリキーを階層構造（`['projects', projectId, 'tasks']`）で設計し、ミューテーション後に影響範囲のキャッシュだけを的確に無効化または直接パッチして過剰な再取得を防ぐ手法。

**プロンプト例:**

```text
クエリキーファクトリ（`taskKeys.list(projectId)`、`taskKeys.detail(taskId)`）を導入し、タスク作成・アーカイブ後の `onSettled` で `taskKeys.list(projectId)` のみを無効化してください。
```

**タグ:** `frontend` `caching` `data-fetching`

**関連用語:** [Stale-While-Revalidate（SWR）](./state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [楽観的UI](./performance.md#楽観的ui-optimistic-ui) · [サーバー状態とクライアント状態の分離](./state-and-data-fetching.md#サーバー状態とクライアント状態の分離-server-state-vs-client-state-separation)

---

## リクエストウォーターフォール解消 (Request Waterfall Elimination)

親の取得完了後に子がフェッチする直列連鎖を避け、ルートローダーへのクエリ引き上げ・`Promise.all` による並列取得・遷移前プリロードで待ち時間を短縮する手法。

```mermaid
flowchart TD
  Bad["Waterfall: Fetch User -> then Fetch Posts -> then Fetch Comments"]
  Good["Parallel: Promise.all([Fetch User, Fetch Posts, Fetch Comments])"]
```

**プロンプト例:**

```text
`/projects/:id` の3段階リクエストウォーターフォールを解消し、プロジェクト情報・メンバー・アクティビティのクエリをルートローダーへ引き上げて子コンポーネントのマウント前に並列開始してください。
```

**タグ:** `frontend` `performance` `data-fetching`

**関連用語:** [リクエスト重複排除](./state-and-data-fetching.md#リクエスト重複排除-request-deduplication) · [投機的プリフェッチ](./performance.md#投機的プリフェッチ-speculative-prefetching)

---

## 制御コンポーネントと非制御コンポーネント (Controlled vs. Uncontrolled Inputs)

リアルタイム整形やフィールド間連動が必要な「制御入力」と、大規模フォームでキー入力ごとの再描画を避けるDOM/refベースの「非制御入力」を適切に使い分ける設計判断。

**プロンプト例:**

```text
60項目ある確定申告フォームをref登録＋ネイティブ `FormData` 送信の非制御入力へリファクタリングし、リアルタイム通貨フォーマットが必要な小計欄のみ制御状態にしてください。
```

**タグ:** `frontend` `forms` `performance`

**関連用語:** [スキーマ駆動フォームバリデーション](./state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation) · [メモ化](./performance.md#メモ化-memoization)

---

## スキーマ駆動フォームバリデーション (Schema-Driven Form Validation)

API契約と共有できる宣言的スキーマ（Zod/Valibot等）でフォームを検証し、初回はblur/submit時にエラー表示、エラー後は入力変更ごとに再検証するUXと型安全の両立パターン。

**プロンプト例:**

```text
共有Zodスキーマを用いて登録フォームにスキーマ駆動バリデーション（パスワード一致のクロスフィールド検証含む）を実装し、初回はblur時、エラー発生後はchange時に再検証してください。
```

**タグ:** `frontend` `forms` `typescript`

**関連用語:** [制御コンポーネントと非制御コンポーネント](./state-and-data-fetching.md#制御コンポーネントと非制御コンポーネント-controlled-vs-uncontrolled-inputs) · [インラインバリデーション](../ui-ux/interaction-patterns.md#インラインバリデーション-inline-validation) · [コントラクトファーストAPI設計](../backend/api-design.md#コントラクトファーストapi設計-contract-first-api-design) · [コンテキスト対応出力エンコードとHTMLサニタイズ](../security/web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [早すぎるバリデーション（早褒め・遅叱り原則）](../ui-ux/failure-modes-and-anti-patterns.md#早すぎるバリデーション早褒め遅叱り原則-premature-validation-reward-early-punish-late) · [未保存変更の喪失（ダーティステート保護）](../ui-ux/failure-modes-and-anti-patterns.md#未保存変更の喪失ダーティステート保護-unsaved-changes-loss-dirty-state-guard) · [DOM XSS対策のTrusted Types API](../security/web-and-api-defense.md#dom-xss対策のtrusted-types-api-trusted-types-api-for-dom-xss-prevention)

---

## アトミック状態管理 (Atomic State Management)

共有クライアント状態を細粒度で合成可能なアトムへ分割し、コンポーネントが参照するアトムの変更時のみ再描画することで、巨大なContextによる連鎖再描画を防ぐ手法。

**プロンプト例:**

```text
一枚岩のキャンバスContextを細粒度のアトミック状態（`selectedNodeIdsAtom`・`zoomLevelAtom`・`hoveredNodeAtom`）に分割し、ノードホバー時にプロパティインスペクタが再描画されないようにしてください。
```

**タグ:** `frontend` `state-management` `rendering`

**関連用語:** [セレクタベース購読](./state-and-data-fetching.md#セレクタベース購読-selector-based-subscriptions) · [サーバー状態とクライアント状態の分離](./state-and-data-fetching.md#サーバー状態とクライアント状態の分離-server-state-vs-client-state-separation)

---

## セレクタベース購読 (Selector-Based Subscriptions)

ストア全体ではなく狭いスライスのみをメモ化セレクタと浅い等価比較（shallow equality）で購読し、無関係なフィールド更新による不要な再描画を防ぐ手法。

**プロンプト例:**

```text
`<CartBadge>` がストア全体を分割代入している箇所を `useCartStore((s) => s.totalItemCount)` の狭いセレクタ購読へ修正し、複数フィールド取得時はshallow比較を使ってください。
```

**タグ:** `frontend` `state-management` `performance`

**関連用語:** [アトミック状態管理](./state-and-data-fetching.md#アトミック状態管理-atomic-state-management) · [正規化された状態構造](./state-and-data-fetching.md#正規化された状態構造-normalized-state-shape) · [メモ化](./performance.md#メモ化-memoization)

---

## タブ間状態同期 (Cross-Tab State Synchronization)

`BroadcastChannel` API（または `storage` イベント）を使い、同一オリジンで開かれた複数タブ間でログアウト・テーマ変更・カート更新などを即座に同期する仕組み。

```mermaid
flowchart LR
  Tab1["Tab 1: User Logs Out"] --> BC["BroadcastChannel('auth')"]
  BC --> Tab2["Tab 2: Clears Session"]
  BC --> Tab3["Tab 3: Clears Session"]
```

**プロンプト例:**

```text
`BroadcastChannel('auth-sync')` を用いてタブ間状態同期を実装し、あるタブでログアウトまたはワークスペース切替を行った際、他の全タブへ即座に反映されるようにしてください。
```

**タグ:** `frontend` `browser-api` `state-management`

**関連用語:** [IndexedDBローカル永続化](./state-and-data-fetching.md#indexeddbローカル永続化-indexeddb-local-persistence) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [PKCE（Proof Key for Code Exchange）](../security/authentication-and-access-control.md#pkceproof-key-for-code-exchange-pkce-proof-key-for-code-exchange) · [安全でない `postMessage` オリジン検証](../security/failure-modes-and-anti-patterns.md#安全でない-postmessage-オリジン検証-insecure-postmessage-origin-handling)

---

## IndexedDBローカル永続化 (IndexedDB Local Persistence)

`localStorage` の同期ブロッキングや5MB制限を避け、構造化データやバイナリBlob・下書きをスキーマバージョン移行付きでIndexedDBへ非同期保存する手法。

**プロンプト例:**

```text
オフライン文書下書きと添付画像を `localStorage` から `onupgradeneeded` バージョン管理付きのIndexedDBへ移行し、`QuotaExceededError` を適切にハンドリングしてください。
```

**タグ:** `frontend` `storage` `offline`

**関連用語:** [オフラインミューテーションキュー](./state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue) · [タブ間状態同期](./state-and-data-fetching.md#タブ間状態同期-cross-tab-state-synchronization)

---

## オフラインミューテーションキュー (Offline Mutation Queue)

オフライン中の書き込み操作をクライアント生成の冪等性キー付きで永続ストレージへ積み、楽観的UIで即時反映しつつ、オンライン復帰時にFIFO順とバックオフで再送する仕組み。

```mermaid
flowchart LR
  Action["User Saves Offline"] --> Queue[("IndexedDB Queue")]
  Queue --> Online{"Back Online?"}
  Online -->|Yes| Replay["Replay with Idempotency Keys"]
  Replay --> Server["Backend API"]
```

**プロンプト例:**

```text
フィールド点検アプリ向けにIndexedDBベースのオフラインミューテーションキューを実装し、各変更にUUID冪等性キーを付与して楽観的更新を行い、`online` イベント時にFIFO順で再送してください。
```

**タグ:** `frontend` `offline` `resilience`

**関連用語:** [IndexedDBローカル永続化](./state-and-data-fetching.md#indexeddbローカル永続化-indexeddb-local-persistence) · [楽観的UI](./performance.md#楽観的ui-optimistic-ui) · [べき等性](../backend/api-design.md#べき等性-idempotency) · [ステータス表示付き自動保存](../ui-ux/interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator) · [ネットワーク層インターセプトモック](../testing/test-doubles-and-isolation.md#ネットワーク層インターセプトモック-network-interception-mocking) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing)

---

## Server-Sent Events（SSE）ストリーム受信 (Server-Sent Events (SSE) Consumption)

`EventSource` や `fetch` の `ReadableStream` でサーバーからの単方向イベントストリームを受信し、チャンク跨ぎの不完全フレーム緩衝・`Last-Event-ID` 再開・アンマウント時中断を行う実装パターン。

**プロンプト例:**

```text
`fetch` + `ReadableStream` + `TextDecoder` でPOST対応のSSEクライアントを実装し、チャンクを跨ぐ不完全な `data:` フレームをバッファリングして `AbortController` で停止可能にし、トークン単位でUI更新してください。
```

**タグ:** `frontend` `streaming` `network`

**関連用語:** [リクエストキャンセル（AbortController）](./state-and-data-fetching.md#リクエストキャンセルabortcontroller-request-cancellation-abortcontroller) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [Server-Sent Events（SSE）](../backend/api-design.md#server-sent-eventssse-server-sent-events-sse) · [トークンストリーミング](../ai-engineering/llm-integration.md#トークンストリーミング-token-streaming)

---

## 耐障害WebSocketクライアント (Resilient WebSocket Client)

ネイティブ `WebSocket` をラップし、ハートビートによる死活監視、ジッター付き指数バックオフ再接続、送信バッファリング、再接続時のシーケンス欠損リカバリを備える設計。

```mermaid
stateDiagram-v2
  [*] --> Connecting
  Connecting --> Connected: Open
  Connected --> BackoffWait: Disconnect / Missed Heartbeat
  BackoffWait --> Connecting: Exponential Delay + Jitter
```

**プロンプト例:**

```text
リアルタイム板情報向けに耐障害WebSocketクライアントを実装してください。15秒間隔のハートビート、上限30秒のジッター付き指数バックオフ再接続、再接続時のスナップショット再同期、アンマウント時の確実なクローズを含めてください。
```

**タグ:** `frontend` `realtime` `resilience`

**関連用語:** [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [オフラインミューテーションキュー](./state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue) · [ジッター付き指数バックオフ](../backend/concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [リライアブルUDP（カスタム信頼性レイヤー）](../game-dev/networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [部分失敗・縮退状態UI](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗縮退状態ui-partial-failure-degraded-state-ui) · [WebSocket Origin検証とCSWSH対策](../security/web-and-api-defense.md#websocket-origin検証とcswsh対策-websocket-origin-cswsh-defense)
