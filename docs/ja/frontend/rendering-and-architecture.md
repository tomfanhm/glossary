---
title: "レンダリングとフロントエンドアーキテクチャ"
domain: frontend
topic: rendering-and-architecture
lang: ja
tags:
  - frontend
  - rendering-and-architecture
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/frontend/rendering-and-architecture.md) | [繁體中文](../../zh-Hant/frontend/rendering-and-architecture.md) | **日本語**

# レンダリングとフロントエンドアーキテクチャ

> **フロントエンド** — フロントエンドの保守性と描画性能を左右するモダンなレンダリングモデル、ハイドレーション戦略、コンポーネント設計パターン、CSS/DOM隔離プリミティブ。

## このページの用語

- [ハイドレーション (Hydration)](#ハイドレーション-hydration)
- [ストリーミングSSR (Streaming SSR)](#ストリーミングssr-streaming-ssr)
- [アイランドアーキテクチャ (Islands Architecture)](#アイランドアーキテクチャ-islands-architecture)
- [リコンシリエーションとキー付き差分更新 (Reconciliation & Keyed Diffing)](#リコンシリエーションとキー付き差分更新-reconciliation-keyed-diffing)
- [ポータルレンダリング (Portal Rendering)](#ポータルレンダリング-portal-rendering)
- [エラーバウンダリ (Error Boundary)](#エラーバウンダリ-error-boundary)
- [ヘッドレスコンポーネントパターン (Headless Component Pattern)](#ヘッドレスコンポーネントパターン-headless-component-pattern)
- [Shadow DOMカプセル化 (Shadow DOM Encapsulation)](#shadow-domカプセル化-shadow-dom-encapsulation)
- [スタッキングコンテキスト隔離 (Stacking Context Isolation)](#スタッキングコンテキスト隔離-stacking-context-isolation)
- [CSS Containment](#css-containment)
- [コンテナクエリ (Container Queries)](#コンテナクエリ-container-queries)
- [CSSカスケードレイヤー (CSS Cascade Layers)](#cssカスケードレイヤー-css-cascade-layers)
- [View Transitions API](#view-transitions-api)
- [Intersection Observer](#intersection-observer)
- [Resize Observer](#resize-observer)
- [Mutation Observer](#mutation-observer)
- [プログレッシブハイドレーション (Progressive Hydration)](#プログレッシブハイドレーション-progressive-hydration)
- [クリティカルレンダリングパスとレンダリングブロック制御 (Critical Rendering Path & Render-Blocking Control)](#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control)
- [Service Workerキャッシュ戦略 (Service Worker Caching Strategies)](#service-workerキャッシュ戦略-service-worker-caching-strategies)

---

## ハイドレーション (Hydration)

サーバーで事前レンダリングされたHTMLに対し、DOMを再生成せずイベントリスナーやクライアント状態を結びつける処理。サーバーとクライアントの出力不一致を避ける設計が重要。

```mermaid
flowchart LR
  SSR["1. Server Sends Static HTML"] --> Paint["2. Fast First Paint (Non-Interactive)"]
  Paint --> JS["3. Download & Execute JS"]
  JS --> Hydrate["4. Attach Listeners -> Interactive"]
```

**プロンプト例:**

```text
`<Timestamp>` のハイドレーション不一致を修正してください。サーバーでは決定的なISO日付を描画し、マウント後にのみユーザーのローカルタイムゾーンへ変換し、警告の抑制は使わないでください。
```

**タグ:** `frontend` `ssr` `rendering`

**関連用語:** [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [アイランドアーキテクチャ](./rendering-and-architecture.md#アイランドアーキテクチャ-islands-architecture) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](../security/web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces)

---

## ストリーミングSSR (Streaming SSR)

チャンク転送でHTMLシェルを即座にブラウザへ送出し、時間のかかるデータ依存セクションはサーバー側の解決順にストリーム送信してTTFBを大幅に短縮する手法。

```mermaid
sequenceDiagram
  participant Browser
  participant Server
  Browser->>Server: GET /page
  Server-->>Browser: Shell HTML + Fallback Skeletons (Immediate)
  Server-->>Browser: Streamed Chunk: Product Details
  Server-->>Browser: Streamed Chunk: Reviews
```

**プロンプト例:**

```text
商品詳細ルートをストリーミングSSRへ移行してください。ヘッダー・画像ギャラリー・価格は即座に返却し、パーソナライズ推薦セクションは `<Suspense>` 経由でストリーム描画してください。
```

**タグ:** `frontend` `ssr` `loading`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [定数メモリ・ストリーミングI/O](../backend/concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io)

---

## アイランドアーキテクチャ (Islands Architecture)

ページの大部分をJavaScriptゼロの静的HTMLとして出力し、インタラクティブな部分（「島」）だけをロード時・アイドル時・画面表示時に個別ハイドレーションする設計。

```mermaid
flowchart TD
  Page["Static HTML Page (Zero JS)"] --> Header["Static Header"]
  Page --> Article["Static Article Body"]
  Page --> I1["Interactive Island: Search Bar (Hydrated)"]
  Page --> I2["Interactive Island: Cart Button (Hydrated)"]
```

**プロンプト例:**

```text
ドキュメントサイトをアイランドアーキテクチャで設計し、本文とレイアウトは静的HTMLに保ったまま、料金シミュレーターの島だけをビューポート進入時にハイドレーションしてください。
```

**タグ:** `frontend` `architecture` `performance`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [コード分割](./performance.md#コード分割-code-splitting)

---

## リコンシリエーションとキー付き差分更新 (Reconciliation & Keyed Diffing)

安定した `key` を用いて前後の描画ツリーを照合し、DOMフォーカスや内部状態を正しく維持する仕組み。逆に `key` を変えることでサブツリーの状態を明示的にリセットする用途にも使う。

**プロンプト例:**

```text
並び替え可能なチェックリストの配列インデックスkeyを安定した `item.id` に変更してフォーカスを維持し、編集フォームには `key={selectedUserId}` を付けて対象切替時に下書き状態を確実にリセットしてください。
```

**タグ:** `frontend` `rendering` `state-management`

**関連用語:** [メモ化](./performance.md#メモ化-memoization) · [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [構造スナップショットテスト](../testing/boundary-and-contract-testing.md#構造スナップショットテスト-structural-snapshot-testing)

---

## ポータルレンダリング (Portal Rendering)

コンポーネントのDOM出力を `document.body` などの外部コンテナへマウントし、親要素の `overflow: hidden` やスタッキングコンテキストによる切り抜きを回避しつつコンテキスト継承を保つ手法。

**プロンプト例:**

```text
テーブル行のアクションポップオーバーを専用の `#overlay-root` へPortalで描画し、スクロール可能なテーブルの `overflow: hidden` に切り抜かれないようにしてください。
```

**タグ:** `frontend` `dom` `layout`

**関連用語:** [スタッキングコンテキスト隔離](./rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation)

---

## エラーバウンダリ (Error Boundary)

配下のコンポーネントツリーで発生した描画時エラーを捕捉し、ログ送信と局所的なフォールバックUI・再試行ボタンを表示することでアプリ全体のクラッシュを防ぐ仕組み。

```mermaid
flowchart TD
  App["App Root"] --> Nav["Sidebar (Stays Working)"]
  App --> EB["Error Boundary"]
  EB --> Widget["Broken Widget Throws"]
  EB -.->|Catches Error| Fallback["Render Safe Fallback UI"]
```

**プロンプト例:**

```text
ダッシュボードの各ウィジェットを個別のエラーバウンダリ（Error Boundary）で隔離し、チャートデータが壊れていても画面全体が真っ白にならず再試行カードを表示するようにしてください。
```

**タグ:** `frontend` `resilience` `architecture`

**関連用語:** [アクション可能なエラー状態](../ui-ux/interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [サイレントフェイル（無言の失敗）](../ui-ux/failure-modes-and-anti-patterns.md#サイレントフェイル無言の失敗-silent-failure) · [部分失敗・縮退状態UI](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗縮退状態ui-partial-failure-degraded-state-ui)

---

## ヘッドレスコンポーネントパターン (Headless Component Pattern)

複雑なUI状態管理・キーボード操作・ARIA属性をスタイル非依存のHookやプリミティブに分離し、呼び出し側がマークアップとデザインを完全に制御できるようにするパターン。

**プロンプト例:**

```text
コンボボックスの絞り込み・キーボード選択・ARIAプロップ生成をヘッドレスな `useCombobox` Hookへ抽出し、検索バーとコマンドパレットで全く異なるマークアップを描画できるようにしてください。
```

**タグ:** `frontend` `component-design` `accessibility`

**関連用語:** [皮下テスト（サブキューテニアステスト）](../testing/test-architecture.md#皮下テストサブキューテニアステスト-subcutaneous-test) · [ハンブルオブジェクトパターン](../testing/test-architecture.md#ハンブルオブジェクトパターン-humble-object-pattern)

---

## Shadow DOMカプセル化 (Shadow DOM Encapsulation)

カスタム要素に隔離されたシャドウツリーを付与し、ホストページのグローバルCSSの干渉やウィジェット側スタイルの漏洩を防ぐブラウザ標準のカプセル化機構。

**プロンプト例:**

```text
埋め込み型サポートチャットウィジェットをopen Shadow DOMと `adoptedStyleSheets` を用いたWeb Componentとして実装し、ホストサイトのCSSリセットでレイアウトが崩れないようにしてください。
```

**タグ:** `frontend` `web-components` `isolation`

**関連用語:** [CSSカスケードレイヤー](./rendering-and-architecture.md#cssカスケードレイヤー-css-cascade-layers) · [スタッキングコンテキスト隔離](./rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [DOM XSS対策のTrusted Types API](../security/web-and-api-defense.md#dom-xss対策のtrusted-types-api-trusted-types-api-for-dom-xss-prevention)

---

## スタッキングコンテキスト隔離 (Stacking Context Isolation)

`isolation: isolate` を用いて明示的かつ予測可能な `z-index` 境界を作り、内部要素が外部のモーダルや固定ヘッダーの上へ意図せず重なるのを防ぐ手法。

**プロンプト例:**

```text
`<Card>` のルート要素に `isolation: isolate` を設定し、内部バッジの `z-index: 10` がカード内に閉じてグローバル固定ナビゲーションと重ならないようにしてください。
```

**タグ:** `frontend` `css` `layout`

**関連用語:** [ポータルレンダリング](./rendering-and-architecture.md#ポータルレンダリング-portal-rendering) · [CSS Containment](./rendering-and-architecture.md#css-containment) · [連鎖ポップオーバートラップ](../ui-ux/failure-modes-and-anti-patterns.md#連鎖ポップオーバートラップ-cascading-popover-trap)

---

## CSS Containment

CSSの `contain` プロパティ（`layout`・`paint`・`style`・`size`）でサブツリー内の変更が外部に影響しないことをブラウザへ保証し、再計算と再描画の範囲を限定する手法。

**プロンプト例:**

```text
リアルタイム株価タイルの各要素に `contain: layout paint` を設定し、頻繁な価格テキスト更新がグリッド全体ではなく該当タイルのみの再描画で済むようにしてください。
```

**タグ:** `frontend` `css` `browser-engine`

**関連用語:** [Content Visibility](./performance.md#content-visibility) · [スタッキングコンテキスト隔離](./rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing)

---

## コンテナクエリ (Container Queries)

ビューポート幅ではなく、`container-type: inline-size` を持つ直近の親コンテナ寸法に応じて `@container` でスタイルを切り替え、真に再利用可能なコンポーネントを作るCSS機能。

**プロンプト例:**

```text
`<ProductCard>` をCSSコンテナクエリ（`container-type: inline-size` と `@container (min-width: 360px)`）で書き換え、サイドバーでもメイングリッドでも親幅に応じて縦横レイアウトが切り替わるようにしてください。
```

**タグ:** `frontend` `css` `responsive-design`

**関連用語:** [CSS Containment](./rendering-and-architecture.md#css-containment) · [コンテンツ優先度リフロー](../ui-ux/visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [弁当グリッド](../ui-ux/visual-hierarchy-and-layout.md#弁当グリッド-bento-grid) · [ダイナミックタイプとリフロースケーリング](../ui-ux/visual-hierarchy-and-layout.md#ダイナミックタイプとリフロースケーリング-dynamic-type-reflow-scaling)

---

## CSSカスケードレイヤー (CSS Cascade Layers)

`@layer reset, tokens, base, components, utilities;` でスタイルの優先階層を明示し、`!important` や詳細度ハックに頼らず決定的な上書き順序を実現する仕組み。

**プロンプト例:**

```text
グローバルCSSのエントリポイントを `@layer reset, third-party, base, components, utilities;` で構成し、外部ライブラリCSSを `@layer third-party` に収めてユーティリティクラスが確実に優先されるようにしてください。
```

**タグ:** `frontend` `css` `architecture`

**関連用語:** [Shadow DOMカプセル化](./rendering-and-architecture.md#shadow-domカプセル化-shadow-dom-encapsulation) · [デザイントークン](../ui-ux/information-architecture-and-systems.md#デザイントークン-design-tokens)

---

## View Transitions API

`document.startViewTransition()` によりDOM変更前後のスナップショットを取得し、状態変化やページ遷移の間で共有要素を滑らかにモーフィングさせるブラウザ標準API。

**プロンプト例:**

```text
ギャラリーから詳細画面への遷移にView Transitions APIを導入し、クリックしたサムネイルと詳細ヒーロー画像に同一の `view-transition-name` を付与しつつ、非対応ブラウザ向けのフォールバックを用意してください。
```

**タグ:** `frontend` `animation` `browser-api`

**関連用語:** [GPUコンポジットアニメーション](./performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [マイクロインタラクション](../ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) · [空間的連続性](../ui-ux/interaction-patterns.md#空間的連続性-spatial-continuity)

---

## Intersection Observer

メインスレッドでスクロールイベントを監視することなく、要素がビューポートやスクロール領域に出入りしたタイミングを非同期で検知できるブラウザ標準API。

**プロンプト例:**

```text
フィード末尾のセンチネル要素に `rootMargin: '200px 0px'` の `IntersectionObserver` を設定し、終端到達前に次ページを先読みして、アンマウント時に `disconnect()` してください。
```

**タグ:** `frontend` `browser-api` `performance`

**関連用語:** [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [投機的プリフェッチ](./performance.md#投機的プリフェッチ-speculative-prefetching) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup)

---

## Resize Observer

ウィンドウリサイズだけでなくサイドバー開閉や動的コンテンツによる個別DOM要素のサイズ変化を検知し、強制リフローを避けながら寸法を取得できるブラウザAPI。

**プロンプト例:**

```text
キャンバスのラッパー要素に `ResizeObserver` を設定し、サイドバー開閉時に `getBoundingClientRect()` を呼ばず `entry.contentRect` を参照してチャートをリサイズしてください。
```

**タグ:** `frontend` `browser-api` `layout`

**関連用語:** [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup)

---

## Mutation Observer

DOMサブツリーの属性・子要素・テキスト変更をマイクロタスク単位でバッチ監視するブラウザAPI。外部スクリプトやリッチテキストエディタとの連携に有用。

**プロンプト例:**

```text
`document.documentElement` に `attributes: true`・`attributeFilter: ['data-theme']` で範囲を絞った `MutationObserver` を設定し、ホストのテーマ切替に連動して埋め込みチャートの配色を更新してください。
```

**タグ:** `frontend` `browser-api` `dom`

**関連用語:** [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [Shadow DOMカプセル化](./rendering-and-architecture.md#shadow-domカプセル化-shadow-dom-encapsulation)

---

## プログレッシブハイドレーション (Progressive Hydration)

サーバーレンダリング済みHTMLを一括ではなく段階的にハイドレーションする手法。ファーストビューの重要UIを先に有効化し、画面外や低優先度サブツリーは可視化・アイドル・操作時まで遅延させる。

**プロンプト例:**

```text
商品ページにプログレッシブハイドレーションを適用し、ヘッダーとカート追加ボタンは即時ハイドレーションしつつ、画面外のレビューとQ&Aセクションはビューポート進入時まで遅延させてください。
```

**タグ:** `frontend` `ssr` `hydration`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [アイランドアーキテクチャ](./rendering-and-architecture.md#アイランドアーキテクチャ-islands-architecture) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [コード分割](./performance.md#コード分割-code-splitting) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [ドハティのしきい値](../ui-ux/ux-psychology.md#ドハティのしきい値-doherty-threshold)

---

## クリティカルレンダリングパスとレンダリングブロック制御 (Critical Rendering Path & Render-Blocking Control)

ファーストビュー用の重要CSSをインライン化し、非クリティカルなCSSに `media` 条件を付け、パーサーを止めるスクリプトを `defer` 化することで、初回描画までの処理経路を最短化する手法。

```mermaid
flowchart LR
  HTML["HTML -> DOM"] --> RT["Render Tree"]
  CSS["CSS -> CSSOM"] --> RT
  RT --> Layout["Layout (Geometry)"]
  Layout --> Paint["Paint (Pixels)"]
  Paint --> Comp["Composite (GPU)"]
```

**プロンプト例:**

```text
クリティカルレンダリングパスを最適化するため、`<head>` にファーストビュー用CSSをインライン化し、印刷用・モーダル用CSSを非同期読み込み、アプリJSを `defer` または `type="module"` にしてレンダリングブロックを解消してください。
```

**タグ:** `frontend` `rendering` `browser-engine`

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [フォント読み込み戦略](./performance.md#フォント読み込み戦略-font-loading-strategy) · [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [ファーストビュー](../ui-ux/visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)

---

## Service Workerキャッシュ戦略 (Service Worker Caching Strategies)

Service Worker内でリクエスト種別ごとにCache Storage戦略を使い分ける設計。ハッシュ付き静的アセットはCache-First、HTMLやAPIはタイムアウト付きNetwork-First、アバター等はStale-While-Revalidateを適用する。

```mermaid
flowchart LR
  Req["Fetch Request"] --> SW["Service Worker"]
  SW -->|"Cache-First"| Cache[("Cache Storage")]
  SW -->|"Network-First"| Net["Network API"]
  Net -.->|"Offline Fallback"| Cache
```

**プロンプト例:**

```text
Service Workerのキャッシュ戦略を構成してください。ハッシュ付き `/assets/*` にはCache-First（旧キャッシュ破棄付き）、ナビゲーションHTMLには3秒タイムアウトのNetwork-First、アバター画像にはStale-While-Revalidateを割り当ててください。
```

**タグ:** `frontend` `caching` `network`

**関連用語:** [Stale-While-Revalidate（SWR）](./state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [オフラインミューテーションキュー](./state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue) · [IndexedDBローカル永続化](./state-and-data-fetching.md#indexeddbローカル永続化-indexeddb-local-persistence) · [ETagと条件付きリクエスト](../backend/api-design.md#etagと条件付きリクエスト-etag-conditional-requests) · [Fetch Metadataリソース分離（`Sec-Fetch-*`）](../security/web-and-api-defense.md#fetch-metadataリソース分離sec-fetch--fetch-metadata-resource-isolation-sec-fetch-) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment)
