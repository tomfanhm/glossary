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
- [選択的ハイドレーション (Selective Hydration)](#選択的ハイドレーション-selective-hydration)
- [ストリーミングSSR (Streaming SSR)](#ストリーミングssr-streaming-ssr)
- [アイランドアーキテクチャ (Islands Architecture)](#アイランドアーキテクチャ-islands-architecture)
- [サーバーコンポーネント (Server Components)](#サーバーコンポーネント-server-components)
- [リコンシリエーションとキー付き差分更新 (Reconciliation & Keyed Diffing)](#リコンシリエーションとキー付き差分更新-reconciliation-keyed-diffing)
- [ポータルレンダリング (Portal Rendering)](#ポータルレンダリング-portal-rendering)
- [エラーバウンダリ (Error Boundary)](#エラーバウンダリ-error-boundary)
- [Suspense境界 (Suspense Boundary)](#suspense境界-suspense-boundary)
- [コンパウンドコンポーネント (Compound Components)](#コンパウンドコンポーネント-compound-components)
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
- [リジューマビリティ（Resumability） (Resumability)](#リジューマビリティresumability-resumability)
- [インクリメンタル静的再生成（ISR） (Incremental Static Regeneration (ISR))](#インクリメンタル静的再生成isr-incremental-static-regeneration-isr)
- [クリティカルレンダリングパスとレンダリングブロック制御 (Critical Rendering Path & Render-Blocking Control)](#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control)
- [レンダープロップス（制御の反転） (Render Props (Inversion of Control))](#レンダープロップス制御の反転-render-props-inversion-of-control)
- [Service Workerキャッシュ戦略 (Service Worker Caching Strategies)](#service-workerキャッシュ戦略-service-worker-caching-strategies)

---

## ハイドレーション (Hydration)

サーバーで事前レンダリングされたHTMLに対し、DOMを再生成せずイベントリスナーやクライアント状態を結びつける処理。サーバーとクライアントの出力不一致を避ける設計が重要。

**プロンプト例:**

```text
`<Timestamp>` のハイドレーション不一致を修正してください。サーバーでは決定的なISO日付を描画し、マウント後にのみユーザーのローカルタイムゾーンへ変換し、警告の抑制は使わないでください。
```

**タグ:** `frontend` `ssr` `rendering`

**関連用語:** [選択的ハイドレーション](./rendering-and-architecture.md#選択的ハイドレーション-selective-hydration) · [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [アイランドアーキテクチャ](./rendering-and-architecture.md#アイランドアーキテクチャ-islands-architecture) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](../security/web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces)

---

## 選択的ハイドレーション (Selective Hydration)

Suspenseで囲んだサブツリーを非ブロッキングに分割ハイドレーションし、ユーザーが先にクリック・操作した領域のハイドレーションを自動的に最優先する仕組み。

**プロンプト例:**

```text
コメントドロワーと関連記事レールを別々の `<Suspense>` 境界で囲み、重いウィジェットの完了を待たずにナビゲーションバーを操作できるよう選択的ハイドレーションを有効にしてください。
```

**タグ:** `frontend` `ssr` `concurrency`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [Suspense境界](./rendering-and-architecture.md#suspense境界-suspense-boundary)

---

## ストリーミングSSR (Streaming SSR)

チャンク転送でHTMLシェルを即座にブラウザへ送出し、時間のかかるデータ依存セクションはサーバー側の解決順にストリーム送信してTTFBを大幅に短縮する手法。

**プロンプト例:**

```text
商品詳細ルートをストリーミングSSRへ移行してください。ヘッダー・画像ギャラリー・価格は即座に返却し、パーソナライズ推薦セクションは `<Suspense>` 経由でストリーム描画してください。
```

**タグ:** `frontend` `ssr` `loading`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [選択的ハイドレーション](./rendering-and-architecture.md#選択的ハイドレーション-selective-hydration) · [Suspense境界](./rendering-and-architecture.md#suspense境界-suspense-boundary) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [定数メモリ・ストリーミングI/O](../backend/concurrency-resilience.md#定数メモリストリーミングio-constant-memory-streaming-io)

---

## アイランドアーキテクチャ (Islands Architecture)

ページの大部分をJavaScriptゼロの静的HTMLとして出力し、インタラクティブな部分（「島」）だけをロード時・アイドル時・画面表示時に個別ハイドレーションする設計。

**プロンプト例:**

```text
ドキュメントサイトをアイランドアーキテクチャで設計し、本文とレイアウトは静的HTMLに保ったまま、料金シミュレーターの島だけをビューポート進入時にハイドレーションしてください。
```

**タグ:** `frontend` `architecture` `performance`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [コード分割](./performance.md#コード分割-code-splitting)

---

## サーバーコンポーネント (Server Components)

サーバー上でのみ実行され、DBアクセスや重いライブラリを直接利用しながら、シリアライズ済みUIツリーだけをクライアントへ送ることでJSバンドルを増やさないコンポーネントモデル。

**プロンプト例:**

```text
Markdownレンダラーとシンタックスハイライターをサーバーコンポーネントに留め、`'use client'` 境界をコピーボタンだけに押し下げてクライアントバンドルへハイライターを含めないようにしてください。
```

**タグ:** `frontend` `architecture` `bundling`

**関連用語:** [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [コード分割](./performance.md#コード分割-code-splitting) · [Suspense境界](./rendering-and-architecture.md#suspense境界-suspense-boundary) · [Backend for Frontend（BFF）](../backend/api-design.md#backend-for-frontendbff-backend-for-frontend-bff)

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

**プロンプト例:**

```text
ダッシュボードの各ウィジェットを個別のエラーバウンダリ（Error Boundary）で隔離し、チャートデータが壊れていても画面全体が真っ白にならず再試行カードを表示するようにしてください。
```

**タグ:** `frontend` `resilience` `architecture`

**関連用語:** [Suspense境界](./rendering-and-architecture.md#suspense境界-suspense-boundary) · [アクション可能なエラー状態](../ui-ux/interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [サイレントフェイル（無言の失敗）](../ui-ux/failure-modes-and-anti-patterns.md#サイレントフェイル無言の失敗-silent-failure) · [部分失敗・縮退状態UI](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗縮退状態ui-partial-failure-degraded-state-ui)

---

## Suspense境界 (Suspense Boundary)

コード分割されたモジュールや非同期データ取得のローディング表示を宣言的に統制し、関連UIをまとまり単位で表示することでスピナーの乱立を防ぐ仕組み。

**プロンプト例:**

```text
プロフィールヘッダーと自己紹介をスケルトン付きの1つの `<Suspense>` 境界にまとめ、アクティビティフィードは別の境界に分けてプロフィールが即座に表示されるようにしてください。
```

**タグ:** `frontend` `async-ui` `rendering`

**関連用語:** [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [選択的ハイドレーション](./rendering-and-architecture.md#選択的ハイドレーション-selective-hydration) · [エラーバウンダリ](./rendering-and-architecture.md#エラーバウンダリ-error-boundary) · [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [ローディングフリッカー（スピナーのちらつき）](../ui-ux/failure-modes-and-anti-patterns.md#ローディングフリッカースピナーのちらつき-loading-state-flicker-flash-of-spinner)

---

## コンパウンドコンポーネント (Compound Components)

親コンポーネントがContext経由で状態を暗黙共有し、`<Tabs.List>` や `<Tabs.Panel>` のような子コンポーネントを柔軟に組み合わせられるようにする設計パターン。

**プロンプト例:**

```text
`<Accordion>` のAPIを `items` 設定プロップから、Contextで状態を共有するコンパウンドコンポーネント（`<Accordion>`・`<Accordion.Item>`・`<Accordion.Trigger>`・`<Accordion.Content>`）へリファクタリングしてください。
```

**タグ:** `frontend` `component-design` `architecture`

**関連用語:** [ヘッドレスコンポーネントパターン](./rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern) · [脆いテスト（フラジャイルテスト）](../testing/failure-modes-and-anti-patterns.md#脆いテストフラジャイルテスト-fragile-test)

---

## ヘッドレスコンポーネントパターン (Headless Component Pattern)

複雑なUI状態管理・キーボード操作・ARIA属性をスタイル非依存のHookやプリミティブに分離し、呼び出し側がマークアップとデザインを完全に制御できるようにするパターン。

**プロンプト例:**

```text
コンボボックスの絞り込み・キーボード選択・ARIAプロップ生成をヘッドレスな `useCombobox` Hookへ抽出し、検索バーとコマンドパレットで全く異なるマークアップを描画できるようにしてください。
```

**タグ:** `frontend` `component-design` `accessibility`

**関連用語:** [コンパウンドコンポーネント](./rendering-and-architecture.md#コンパウンドコンポーネント-compound-components) · [皮下テスト（サブキューテニアステスト）](../testing/test-architecture.md#皮下テストサブキューテニアステスト-subcutaneous-test) · [ハンブルオブジェクトパターン](../testing/test-architecture.md#ハンブルオブジェクトパターン-humble-object-pattern)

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

**関連用語:** [ポータルレンダリング](./rendering-and-architecture.md#ポータルレンダリング-portal-rendering) · [CSS Containment](./rendering-and-architecture.md#css-containment) · [連鎖ポップオーバートラップ](../ui-ux/failure-modes-and-anti-patterns.md#連鎖ポップオーバートラップ-cascading-popover-trap) · [トーナルエレベーションとサーフェスコンテナ役割](../ui-ux/visual-hierarchy-and-layout.md#トーナルエレベーションとサーフェスコンテナ役割-tonal-elevation-surface-container-roles)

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

**関連用語:** [CSS Containment](./rendering-and-architecture.md#css-containment) · [コンテンツ優先度リフロー](../ui-ux/visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [弁当グリッド](../ui-ux/visual-hierarchy-and-layout.md#弁当グリッド-bento-grid) · [ウィンドウサイズクラス（適応ブレークポイント）](../ui-ux/information-architecture-and-systems.md#ウィンドウサイズクラス適応ブレークポイント-window-size-classes-adaptive-breakpoints) · [ダイナミックタイプとリフロースケーリング](../ui-ux/visual-hierarchy-and-layout.md#ダイナミックタイプとリフロースケーリング-dynamic-type-reflow-scaling) · [サポーティングペイン・レイアウト](../ui-ux/visual-hierarchy-and-layout.md#サポーティングペインレイアウト-supporting-pane-canonical-layout)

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

**関連用語:** [GPUコンポジットアニメーション](./performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [マイクロインタラクション](../ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) · [空間的連続性](../ui-ux/interaction-patterns.md#空間的連続性-spatial-continuity) · [コンテナトランスフォーム遷移](../ui-ux/interaction-patterns.md#コンテナトランスフォーム遷移-container-transform-transition) · [共有軸トランジション（Shared Axis）](../ui-ux/interaction-patterns.md#共有軸トランジションshared-axis-shared-axis-transition) · [予測型バックナビゲーション](../ui-ux/interaction-patterns.md#予測型バックナビゲーション-predictive-back-navigation)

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

**関連用語:** [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [ウィンドウサイズクラス（適応ブレークポイント）](../ui-ux/information-architecture-and-systems.md#ウィンドウサイズクラス適応ブレークポイント-window-size-classes-adaptive-breakpoints)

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

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [選択的ハイドレーション](./rendering-and-architecture.md#選択的ハイドレーション-selective-hydration) · [アイランドアーキテクチャ](./rendering-and-architecture.md#アイランドアーキテクチャ-islands-architecture) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [コード分割](./performance.md#コード分割-code-splitting) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [ドハティのしきい値](../ui-ux/ux-psychology.md#ドハティのしきい値-doherty-threshold)

---

## リジューマビリティ（Resumability） (Resumability)

アプリケーション状態やイベントハンドラの参照をサーバー側でHTMLへシリアライズし、ロード時のハイドレーションを一切行わずに初回ユーザー操作時にのみ必要なJSを遅延実行して再開するレンダリングモデル。

**プロンプト例:**

```text
ストアフロントをリジューマビリティの考え方で設計し、初期カート状態とイベント参照をHTML属性へシリアライズして、ユーザーが操作するまでコンポーネントJSをダウンロード・実行しない構成にしてください。
```

**タグ:** `frontend` `ssr` `architecture`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [アイランドアーキテクチャ](./rendering-and-architecture.md#アイランドアーキテクチャ-islands-architecture) · [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)

---

## インクリメンタル静的再生成（ISR） (Incremental Static Regeneration (ISR))

事前生成した静的HTMLをエッジキャッシュから即時配信しつつ、一定間隔またはオンデマンドのWebhookを契機に古いページだけをバックグラウンドで再生成し、サイト全体の再ビルドを不要にする手法。

**プロンプト例:**

```text
商品詳細ルートにISRを設定し、300秒の再検証間隔で静的HTMLをキャッシュするとともに、在庫更新時に署名付きWebhookからキャッシュタグ単位でオンデマンド再生成できるよう実装してください。
```

**タグ:** `frontend` `ssr` `caching`

**関連用語:** [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [Stale-While-Revalidate（SWR）](./state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [クエリキャッシュ無効化](./state-and-data-fetching.md#クエリキャッシュ無効化-query-cache-invalidation) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment)

---

## クリティカルレンダリングパスとレンダリングブロック制御 (Critical Rendering Path & Render-Blocking Control)

ファーストビュー用の重要CSSをインライン化し、非クリティカルなCSSに `media` 条件を付け、パーサーを止めるスクリプトを `defer` 化することで、初回描画までの処理経路を最短化する手法。

**プロンプト例:**

```text
クリティカルレンダリングパスを最適化するため、`<head>` にファーストビュー用CSSをインライン化し、印刷用・モーダル用CSSを非同期読み込み、アプリJSを `defer` または `type="module"` にしてレンダリングブロックを解消してください。
```

**タグ:** `frontend` `rendering` `browser-engine`

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [フォント読み込み戦略](./performance.md#フォント読み込み戦略-font-loading-strategy) · [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [ファーストビュー](../ui-ux/visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)

---

## レンダープロップス（制御の反転） (Render Props (Inversion of Control))

状態やキーボード制御・計測ロジックを持つコンポーネントへ関数prop（またはfunction-as-children）を渡し、HOCのprop衝突を避けつつ描画マークアップの制御権を呼び出し側へ委ねる設計パターン。

**プロンプト例:**

```text
`<ComboboxField>` に `{ inputProps, listProps, highlightedIndex, isOpen }` を渡すレンダープロップスAPIを用意し、利用側がARIA状態を再実装せずに行UIを自由にカスタマイズできるようにしてください。
```

**タグ:** `frontend` `component-design` `architecture`

**関連用語:** [コンパウンドコンポーネント](./rendering-and-architecture.md#コンパウンドコンポーネント-compound-components) · [ヘッドレスコンポーネントパターン](./rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern)

---

## Service Workerキャッシュ戦略 (Service Worker Caching Strategies)

Service Worker内でリクエスト種別ごとにCache Storage戦略を使い分ける設計。ハッシュ付き静的アセットはCache-First、HTMLやAPIはタイムアウト付きNetwork-First、アバター等はStale-While-Revalidateを適用する。

**プロンプト例:**

```text
Service Workerのキャッシュ戦略を構成してください。ハッシュ付き `/assets/*` にはCache-First（旧キャッシュ破棄付き）、ナビゲーションHTMLには3秒タイムアウトのNetwork-First、アバター画像にはStale-While-Revalidateを割り当ててください。
```

**タグ:** `frontend` `caching` `network`

**関連用語:** [Stale-While-Revalidate（SWR）](./state-and-data-fetching.md#stale-while-revalidateswr-stale-while-revalidate-swr) · [オフラインミューテーションキュー](./state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue) · [IndexedDBローカル永続化](./state-and-data-fetching.md#indexeddbローカル永続化-indexeddb-local-persistence) · [ETagと条件付きリクエスト](../backend/api-design.md#etagと条件付きリクエスト-etag-conditional-requests) · [Fetch Metadataリソース分離（`Sec-Fetch-*`）](../security/web-and-api-defense.md#fetch-metadataリソース分離sec-fetch--fetch-metadata-resource-isolation-sec-fetch-) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment)
