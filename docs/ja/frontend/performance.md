---
title: "フロントエンドパフォーマンス"
domain: frontend
topic: performance
lang: ja
tags:
  - frontend
  - performance
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/frontend/performance.md) | [繁體中文](../../zh-Hant/frontend/performance.md) | **日本語**

# フロントエンドパフォーマンス

> **フロントエンド** — Webアプリケーションを高速・高応答かつ滑らかに保つための実践的なフロントエンド最適化手法。

## このページの用語

- [楽観的UI (Optimistic UI)](#楽観的ui-optimistic-ui)
- [デバウンス (Debounce)](#デバウンス-debounce)
- [仮想スクロール (Virtual Scrolling)](#仮想スクロール-virtual-scrolling)
- [コード分割 (Code Splitting)](#コード分割-code-splitting)
- [メモ化 (Memoization)](#メモ化-memoization)
- [スロットル (Throttle)](#スロットル-throttle)
- [レイアウトスラッシング (Layout Thrashing)](#レイアウトスラッシング-layout-thrashing)
- [Content Visibility](#content-visibility)
- [投機的プリフェッチ (Speculative Prefetching)](#投機的プリフェッチ-speculative-prefetching)
- [ツリーシェイキング (Tree Shaking)](#ツリーシェイキング-tree-shaking)
- [Web Workerオフロード (Web Worker Offloading)](#web-workerオフロード-web-worker-offloading)
- [requestAnimationFrameスケジューリング (requestAnimationFrame Scheduling)](#requestanimationframeスケジューリング-requestanimationframe-scheduling)
- [アイドル時間スケジューリング (Idle-Time Scheduling)](#アイドル時間スケジューリング-idle-time-scheduling)
- [リソースヒント (Resource Hints)](#リソースヒント-resource-hints)
- [CLS（累積レイアウトシフト）対策 (Cumulative Layout Shift (CLS) Prevention)](#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention)
- [INP（Interaction to Next Paint）最適化 (Interaction to Next Paint (INP) Optimization)](#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization)
- [レスポンシブ＆優先度付き画像読み込み (Responsive & Priority Image Loading)](#レスポンシブ優先度付き画像読み込み-responsive-priority-image-loading)
- [フォント読み込み戦略 (Font Loading Strategy)](#フォント読み込み戦略-font-loading-strategy)
- [GPUコンポジットアニメーション (GPU-Composited Animations)](#gpuコンポジットアニメーション-gpu-composited-animations)
- [リスナー・購読のクリーンアップ (Subscription & Listener Cleanup)](#リスナー購読のクリーンアップ-subscription-listener-cleanup)

---

## 楽観的UI (Optimistic UI)

サーバー処理の成功を見込んでユーザー操作直後に画面を先行更新し、万が一失敗した場合に元の状態へロールバックする手法。

**プロンプト例:**

```text
コメントのいいねボタンに楽観的UI（Optimistic UI）を実装してください。クリック直後にカウントを増やしてハートを塗りつぶし、APIリクエストが失敗した場合は元に戻してトーストエラーを表示してください。
```

**タグ:** `frontend` `state-management` `perceived-performance`

**関連用語:** [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [マイクロインタラクション](../ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) · [べき等性](../backend/api-design.md#べき等性-idempotency) · [取り消し可能なアクション](../ui-ux/interaction-patterns.md#取り消し可能なアクション-undoable-action) · [楽観的ロック](../backend/database-modeling.md#楽観的ロック-optimistic-locking) · [クライアント側予測](../game-dev/networking.md#クライアント側予測-client-side-prediction)

---

## デバウンス (Debounce)

キー入力やウィンドウリサイズなどの連続イベントが一定時間止まった後に一度だけ処理を実行し、不要な呼び出しを抑える手法。

**プロンプト例:**

```text
検索入力ハンドラに300msのデバウンス（Debounce）を適用し、ユーザーが入力を止めた後にのみオートコンプリートAPIを呼び出すようにしてください。アンマウント時には進行中のリクエストをキャンセルしてください。
```

**タグ:** `frontend` `events` `network`

**関連用語:** [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [スロットル](./performance.md#スロットル-throttle) · [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [ステータス表示付き自動保存](../ui-ux/interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator)

---

## 仮想スクロール (Virtual Scrolling)

数千件のDOMノードをすべて描画するのではなく、スクロール表示領域内とわずかなバッファ分の項目だけを動的に描画する最適化手法。

**プロンプト例:**

```text
10,000行の監査ログテーブルを仮想スクロール（Virtual Scrolling）にリファクタリングしてください。行高は44px固定、オーバースキャンは10行として60fpsのスクロールを維持してください。
```

**タグ:** `frontend` `rendering` `lists`

**関連用語:** [カーソルページネーション](../backend/api-design.md#カーソルページネーション-cursor-pagination) · [メモ化](./performance.md#メモ化-memoization) · [Content Visibility](./performance.md#content-visibility) · [インタレスト管理と関連性フィルタリング（AOI）](../game-dev/networking.md#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy)

---

## コード分割 (Code Splitting)

JavaScriptバンドルをルートや重いコンポーネント単位の小さなチャンクに分け、必要なときにオンデマンドで読み込むことで初期表示を高速化する手法。

**プロンプト例:**

```text
管理画面の分析ダッシュボードにルート単位のコード分割（Code Splitting）を適用し、ユーザーが `/analytics` に遷移したときにのみチャートライブラリを遅延読み込みしてください。
```

**タグ:** `frontend` `bundling` `loading`

**関連用語:** [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [メモ化](./performance.md#メモ化-memoization) · [ツリーシェイキング](./performance.md#ツリーシェイキング-tree-shaking) · [非同期アセットストリーミング](../game-dev/rendering.md#非同期アセットストリーミング-asynchronous-asset-streaming) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

---

## メモ化 (Memoization)

計算コストの高い処理やコンポーネント描画の結果をキャッシュし、入力が変わらない限り再計算を省く最適化手法。

**プロンプト例:**

```text
フィルタ・ソート済みデータセットの算出処理をメモ化（Memoization）し、無関係なUI状態を切り替えた際に5,000件のリストが毎回再計算されないようにしてください。
```

**タグ:** `frontend` `rendering` `caching`

**関連用語:** [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [コード分割](./performance.md#コード分割-code-splitting) · [ダーティフラグパターン](../game-dev/rendering.md#ダーティフラグパターン-dirty-flag-pattern)

---

## スロットル (Throttle)

スクロールやポインター移動などの高頻度イベント中に、一定時間間隔ごとに最大1回だけ処理を実行するよう制限する手法。

**プロンプト例:**

```text
スクロール進捗リスナーに100ms間隔のスロットル（Throttle）を適用し、trailing実行を有効にして最終的なスクロール位置が必ず反映されるようにしてください。
```

**タグ:** `frontend` `events` `performance`

**関連用語:** [デバウンス](./performance.md#デバウンス-debounce) · [requestAnimationFrameスケジューリング](./performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling)

---

## レイアウトスラッシング (Layout Thrashing)

DOMのスタイル書き込みと `offsetHeight` や `getBoundingClientRect` などのレイアウト読み取りを交互に行うことで、強制同期リフローが何度も発生するパフォーマンス低下。

**プロンプト例:**

```text
メイソンリーグリッドの配置ループからレイアウトスラッシング（Layout Thrashing）を排除し、すべての `getBoundingClientRect()` 読み取りをまとめてから `style.transform` を一括適用してください。
```

**タグ:** `frontend` `rendering` `browser-engine`

**関連用語:** [requestAnimationFrameスケジューリング](./performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling) · [GPUコンポジットアニメーション](./performance.md#gpuコンポジットアニメーション-gpu-composited-animations)

---

## Content Visibility

CSSの `content-visibility: auto` と `contain-intrinsic-size` を組み合わせ、画面外セクションのレイアウトとペイント処理をビューポートに近づくまで省略する最適化手法。

**プロンプト例:**

```text
各長文記事カードに `content-visibility: auto` と推定サイズの `contain-intrinsic-size: 0 420px` を設定し、画面外セクションが初期描画をブロックしないようにしてください。
```

**タグ:** `frontend` `rendering` `css`

**関連用語:** [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention)

---

## 投機的プリフェッチ (Speculative Prefetching)

リンクのホバー・フォーカスやSpeculation Rules APIを用いて次の遷移先を予測し、クリック完了前にルートデータやドキュメントを先読みする手法。

**プロンプト例:**

```text
ナビゲーションリンクに投機的プリフェッチ（Speculative Prefetching）を導入し、65msのhover/focus閾値を設けるとともに `navigator.connection.saveData` が有効な場合はスキップしてください。
```

**タグ:** `frontend` `network` `loading`

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [コード分割](./performance.md#コード分割-code-splitting) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [非同期アセットストリーミング](../game-dev/rendering.md#非同期アセットストリーミング-asynchronous-asset-streaming)

---

## ツリーシェイキング (Tree Shaking)

バンドラーがESモジュールの静的解析によって未使用のエクスポートを検出し、本番用JavaScriptバンドルからデッドコードを除去する最適化手法。

**プロンプト例:**

```text
アイコンのバレルファイルを整理し、純粋なユーティリティパッケージに `"sideEffects": false` を設定して、ツリーシェイキング（Tree Shaking）で未使用アイコンが本番バンドルから除外されるようにしてください。
```

**タグ:** `frontend` `bundling` `optimization`

**関連用語:** [コード分割](./performance.md#コード分割-code-splitting)

---

## Web Workerオフロード (Web Worker Offloading)

大容量CSV解析・画像圧縮・検索インデックス構築などの重いCPU処理をバックグラウンドのWeb Workerへ移し、Transferable Objectsを活用してメインスレッドの応答性を保つ手法。

**プロンプト例:**

```text
20MBのCSVインポート解析処理を専用のWeb Workerへオフロード（Web Worker Offloading）し、`ArrayBuffer` をTransferable Objectとして渡して解析中もUIが固まらないようにしてください。
```

**タグ:** `frontend` `concurrency` `browser-engine`

**関連用語:** [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [アイドル時間スケジューリング](./performance.md#アイドル時間スケジューリング-idle-time-scheduling) · [イベントループ枯渇と非同期スレッドのブロッキング](../backend/concurrency-resilience.md#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads)

---

## requestAnimationFrameスケジューリング (requestAnimationFrame Scheduling)

JavaScriptによる視覚更新をブラウザの画面リフレッシュ周期（vsync）に同期させ、フレーム落ちや同一フレーム内の無駄な再計算を防ぐ手法。

**プロンプト例:**

```text
ドラッグ＆ドロップの位置更新を `requestAnimationFrame` スケジューラでラップし、1フレーム内の複数 `pointermove` イベントを集約して `pointerup` 時に未実行フレームをキャンセルしてください。
```

**タグ:** `frontend` `rendering` `animation`

**関連用語:** [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing) · [GPUコンポジットアニメーション](./performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [スロットル](./performance.md#スロットル-throttle) · [固定タイムステップ・アキュムレータ](../game-dev/physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator)

---

## アイドル時間スケジューリング (Idle-Time Scheduling)

テレメトリ送信準備やキャッシュ事前構築などの非緊急処理を `requestIdleCallback` や `scheduler.yield()` でブラウザのアイドル時間に先送りし、ユーザー操作を最優先する手法。

**プロンプト例:**

```text
アナリティクスのバッチシリアライズを `requestIdleCallback`（2000msのタイムアウトフォールバック付き）によるアイドル時間スケジューリングへ移し、ユーザー操作と競合しないようにしてください。
```

**タグ:** `frontend` `scheduling` `performance`

**関連用語:** [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [Web Workerオフロード](./performance.md#web-workerオフロード-web-worker-offloading)

---

## リソースヒント (Resource Hints)

HTMLの `<link>` 指令（`preconnect`・`preload`・`prefetch` 等）や `fetchpriority` 属性を使い、重要リソースの取得優先度をブラウザのネットワークスケジューラへ伝える手法。

**プロンプト例:**

```text
CDNオリジンに `preconnect` を追加し、ファーストビューのヒーロー画像とメインのWOFF2フォントに `fetchpriority="high"` 付きの `preload` を設定してLCPを短縮してください。
```

**タグ:** `frontend` `network` `loading`

**関連用語:** [投機的プリフェッチ](./performance.md#投機的プリフェッチ-speculative-prefetching) · [レスポンシブ＆優先度付き画像読み込み](./performance.md#レスポンシブ優先度付き画像読み込み-responsive-priority-image-loading) · [フォント読み込み戦略](./performance.md#フォント読み込み戦略-font-loading-strategy) · [サブリソース完全性（SRI）](../security/web-and-api-defense.md#サブリソース完全性sri-subresource-integrity-sri)

---

## CLS（累積レイアウトシフト）対策 (Cumulative Layout Shift (CLS) Prevention)

非同期読み込みされる画像・埋め込み・広告・Webフォントの領域を事前に確保し、読み込み中に表示コンテンツが意図せずガタつく現象を防ぐ手法。

**プロンプト例:**

```text
商品一覧ページのCLS対策を行ってください。すべての画像に明示的な `width`/`height` またはCSSの `aspect-ratio` を設定し、プロモーションバナー枠にも固定高さを確保してください。
```

**タグ:** `frontend` `core-web-vitals` `layout`

**関連用語:** [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [フォント読み込み戦略](./performance.md#フォント読み込み戦略-font-loading-strategy) · [Content Visibility](./performance.md#content-visibility) · [ビジュアルリグレッションテスト](../testing/boundary-and-contract-testing.md#ビジュアルリグレッションテスト-visual-regression-testing)

---

## INP（Interaction to Next Paint）最適化 (Interaction to Next Paint (INP) Optimization)

長時間タスクの分割・メインスレッドへの制御返却・DOM規模の削減により、クリックやキー入力から次の描画フレームまでの遅延を200ms未満に抑える手法。

**プロンプト例:**

```text
フィルターサイドバーのINPを最適化してください。チェックボックスの視覚状態を即時更新したあとメインスレッドに制御を譲ってから件数を再計算し、非表示パネルの同期再描画を避けてください。
```

**タグ:** `frontend` `core-web-vitals` `responsiveness`

**関連用語:** [Web Workerオフロード](./performance.md#web-workerオフロード-web-worker-offloading) · [アイドル時間スケジューリング](./performance.md#アイドル時間スケジューリング-idle-time-scheduling) · [メモ化](./performance.md#メモ化-memoization) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [フレーム予算とフレームグラフプロファイリング](../game-dev/rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling)

---

## レスポンシブ＆優先度付き画像読み込み (Responsive & Priority Image Loading)

`srcset`/`sizes` やAVIF/WebPを活用し、LCP対象のヒーロー画像には `fetchpriority="high"`、画面外の画像には `loading="lazy"` と `decoding="async"` を使い分ける手法。

**プロンプト例:**

```text
`<HeroImage>` にはレスポンシブな `srcset`/`sizes` と `fetchpriority="high"`（即時読み込み）を設定し、画面外の `<CardThumbnail>` には `loading="lazy" decoding="async"` を設定してください。
```

**タグ:** `frontend` `media` `loading`

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention)

---

## フォント読み込み戦略 (Font Loading Strategy)

`font-display: swap`/`optional`、unicode-rangeサブセット化、および `size-adjust` 等によるフォールバックフォントのメトリクス調整で、テキスト非表示（FOIT）とレイアウトシフトを防ぐ手法。

**プロンプト例:**

```text
`@font-face` に `font-display: swap` とunicode-rangeサブセット化を設定し、`size-adjust` で調整したシステムフォールバックフォントを定義してフォント切替時のCLSをゼロにしてください。
```

**タグ:** `frontend` `typography` `core-web-vitals`

**関連用語:** [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [リソースヒント](./performance.md#リソースヒント-resource-hints)

---

## GPUコンポジットアニメーション (GPU-Composited Animations)

レイアウト再計算を伴う `top`/`width` 等ではなく、`transform` や `opacity` などコンポジタのみで処理できるプロパティをアニメーションさせ、`will-change` の濫用を避ける手法。

**プロンプト例:**

```text
スライドドロワーのアニメーションを `right`/`width` の変更からGPUコンポジットな `transform: translate3d()` と `opacity` へ書き換え、常時付与されている `will-change` を削除してください。
```

**タグ:** `frontend` `animation` `rendering`

**関連用語:** [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing) · [requestAnimationFrameスケジューリング](./performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling) · [マイクロインタラクション](../ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) · [モーションコレオグラフィ（動きの設計）](../ui-ux/information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography) · [フレーム予算とフレームグラフプロファイリング](../game-dev/rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling)

---

## リスナー・購読のクリーンアップ (Subscription & Listener Cleanup)

コンポーネントのアンマウント時にイベントリスナー・タイマー・Observer・外部購読を `AbortController` 等で確実に解放し、SPAでのデタッチドDOMやメモリリークを防ぐ手法。

**プロンプト例:**

```text
チャート用Hook内のすべての `window`/`document` イベントリスナーに共通の `AbortController.signal` を渡し、クリーンアップ処理で `controller.abort()` を呼んでメモリリークを防いでください。
```

**タグ:** `frontend` `memory` `lifecycle`

**関連用語:** [デバウンス](./performance.md#デバウンス-debounce) · [メモリ／リソースリークテスト](../testing/reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [オブジェクトプール](../game-dev/mechanics.md#オブジェクトプール-object-pooling)
