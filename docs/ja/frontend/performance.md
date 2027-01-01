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
- [メインスレッドへの制御返却（`scheduler.yield()`） (Main-Thread Yielding (`scheduler.yield()`))](#メインスレッドへの制御返却scheduleryield-main-thread-yielding-scheduleryield)
- [Long Animation Frames（LoAF）API (Long Animation Frames (LoAF) API)](#long-animation-framesloafapi-long-animation-frames-loaf-api)
- [HTTP 103 Early Hints (103 Early Hints)](#http-103-early-hints-103-early-hints)
- [プリロードスキャナー発見性の最適化 (Preload Scanner Discoverability)](#プリロードスキャナー発見性の最適化-preload-scanner-discoverability)
- [LCPサブパート分解最適化 (LCP Sub-Parts Breakdown)](#lcpサブパート分解最適化-lcp-sub-parts-breakdown)
- [サードパーティファサードパターン (Third-Party Facade Pattern)](#サードパーティファサードパターン-third-party-facade-pattern)
- [インタラクション時インポート（Import on Interaction） (Import on Interaction)](#インタラクション時インポートimport-on-interaction-import-on-interaction)
- [可視時インポート（Import on Visibility） (Import on Visibility)](#可視時インポートimport-on-visibility-import-on-visibility)

---

## 楽観的UI (Optimistic UI)

サーバー処理の成功を見込んでユーザー操作直後に画面を先行更新し、万が一失敗した場合に元の状態へロールバックする手法。

```mermaid
sequenceDiagram
  participant User
  participant UI
  participant Server
  User->>UI: Click "Like"
  UI-->>User: Immediately show Liked (Optimistic)
  UI->>Server: POST /like
  alt Success
    Server-->>UI: 200 OK (Confirm state)
  else Failure
    Server-->>UI: 500 Error
    UI-->>User: Rollback UI + Show Error Toast
  end
```

**プロンプト例:**

```text
コメントのいいねボタンに楽観的UI（Optimistic UI）を実装してください。クリック直後にカウントを増やしてハートを塗りつぶし、APIリクエストが失敗した場合は元に戻してトーストエラーを表示してください。
```

**タグ:** `frontend` `state-management` `perceived-performance`

**関連用語:** [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [マイクロインタラクション](../ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) · [べき等性](../backend/api-design.md#べき等性-idempotency) · [取り消し可能なアクション](../ui-ux/interaction-patterns.md#取り消し可能なアクション-undoable-action) · [楽観的ロック](../backend/database-modeling.md#楽観的ロック-optimistic-locking) · [クライアント側予測](../game-dev/networking.md#クライアント側予測-client-side-prediction) · [ハイブリッド状態同期（入力駆動＋権威補正）](../game-dev/networking.md#ハイブリッド状態同期入力駆動権威補正-hybrid-state-synchronization-input-authoritative-correction)

---

## デバウンス (Debounce)

キー入力やウィンドウリサイズなどの連続イベントが一定時間止まった後に一度だけ処理を実行し、不要な呼び出しを抑える手法。

```mermaid
flowchart LR
  E1["Keystroke 1"] --> T1["Reset 300ms Timer"]
  E2["Keystroke 2 (100ms later)"] --> T2["Reset 300ms Timer"]
  E3["User Stops Typing"] --> Wait["300ms Quiet Period"]
  Wait --> Fire["Execute Search Once"]
```

**プロンプト例:**

```text
検索入力ハンドラに300msのデバウンス（Debounce）を適用し、ユーザーが入力を止めた後にのみオートコンプリートAPIを呼び出すようにしてください。アンマウント時には進行中のリクエストをキャンセルしてください。
```

**タグ:** `frontend` `events` `network`

**関連用語:** [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [スロットル](./performance.md#スロットル-throttle) · [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [ステータス表示付き自動保存](../ui-ux/interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator)

---

## 仮想スクロール (Virtual Scrolling)

数千件のDOMノードをすべて描画するのではなく、スクロール表示領域内とわずかなバッファ分の項目だけを動的に描画する最適化手法。

![Virtual Scrolling](../../../assets/diagrams/virtual-scrolling.svg)

**プロンプト例:**

```text
10,000行の監査ログテーブルを仮想スクロール（Virtual Scrolling）にリファクタリングしてください。行高は44px固定、オーバースキャンは10行として60fpsのスクロールを維持してください。
```

**タグ:** `frontend` `rendering` `lists`

**関連用語:** [カーソルページネーション](../backend/api-design.md#カーソルページネーション-cursor-pagination) · [メモ化](./performance.md#メモ化-memoization) · [Content Visibility](./performance.md#content-visibility) · [インタレスト管理と関連性フィルタリング（AOI）](../game-dev/networking.md#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy)

---

## コード分割 (Code Splitting)

JavaScriptバンドルをルートや重いコンポーネント単位の小さなチャンクに分け、必要なときにオンデマンドで読み込むことで初期表示を高速化する手法。

```mermaid
flowchart LR
  Entry["Initial Bundle (Core UI)"] --> RouteA["Lazy Chunk: /dashboard"]
  Entry --> RouteB["Lazy Chunk: /settings"]
  Entry --> Modal["Lazy Chunk: Chart Library"]
```

**プロンプト例:**

```text
管理画面の分析ダッシュボードにルート単位のコード分割（Code Splitting）を適用し、ユーザーが `/analytics` に遷移したときにのみチャートライブラリを遅延読み込みしてください。
```

**タグ:** `frontend` `bundling` `loading`

**関連用語:** [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [メモ化](./performance.md#メモ化-memoization) · [ツリーシェイキング](./performance.md#ツリーシェイキング-tree-shaking) · [非同期アセットストリーミング](../game-dev/rendering.md#非同期アセットストリーミング-asynchronous-asset-streaming) · [クライアントバンドルおよびイメージ層へのシークレット漏洩](../security/failure-modes-and-anti-patterns.md#クライアントバンドルおよびイメージ層へのシークレット漏洩-secrets-leakage-in-client-bundles-image-layers)

---

## メモ化 (Memoization)

計算コストの高い処理やコンポーネント描画の結果をキャッシュし、入力が変わらない限り再計算を省く最適化手法。

```mermaid
flowchart LR
  Call["fn(args)"] --> Check{"Args in Cache?"}
  Check -->|Hit| Return["Return Cached Result"]
  Check -->|Miss| Compute["Compute -> Save -> Return"]
```

**プロンプト例:**

```text
フィルタ・ソート済みデータセットの算出処理をメモ化（Memoization）し、無関係なUI状態を切り替えた際に5,000件のリストが毎回再計算されないようにしてください。
```

**タグ:** `frontend` `rendering` `caching`

**関連用語:** [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [コード分割](./performance.md#コード分割-code-splitting) · [ダーティフラグパターン](../game-dev/rendering.md#ダーティフラグパターン-dirty-flag-pattern)

---

## スロットル (Throttle)

スクロールやポインター移動などの高頻度イベント中に、一定時間間隔ごとに最大1回だけ処理を実行するよう制限する手法。

```mermaid
flowchart LR
  E1["Scroll Event 0ms"] --> Fire1["Run Immediately"]
  E2["Events 10ms–90ms"] --> Drop["Ignore During Cooldown"]
  E3["Event 100ms"] --> Fire2["Run Again"]
```

**プロンプト例:**

```text
スクロール進捗リスナーに100ms間隔のスロットル（Throttle）を適用し、trailing実行を有効にして最終的なスクロール位置が必ず反映されるようにしてください。
```

**タグ:** `frontend` `events` `performance`

**関連用語:** [デバウンス](./performance.md#デバウンス-debounce) · [requestAnimationFrameスケジューリング](./performance.md#requestanimationframeスケジューリング-requestanimationframe-scheduling)

---

## レイアウトスラッシング (Layout Thrashing)

DOMのスタイル書き込みと `offsetHeight` や `getBoundingClientRect` などのレイアウト読み取りを交互に行うことで、強制同期リフローが何度も発生するパフォーマンス低下。

```mermaid
flowchart LR
  Loop["For each DOM item"] --> Write["Write Style (Invalidates Layout)"]
  Write --> Read["Read offsetHeight (Forces Reflow)"]
  Read --> Loop
```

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

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [コード分割](./performance.md#コード分割-code-splitting) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [非同期アセットストリーミング](../game-dev/rendering.md#非同期アセットストリーミング-asynchronous-asset-streaming) · [クロスサイトリーク（XS-Leaks）](../security/failure-modes-and-anti-patterns.md#クロスサイトリークxs-leaks-cross-site-leaks-xs-leaks)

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

```mermaid
sequenceDiagram
  participant Main as Main Thread (UI 60fps)
  participant Worker as Web Worker
  Main->>Worker: postMessage(heavyData)
  Note over Main: UI stays smooth & responsive
  Worker->>Worker: Compute / Parse
  Worker-->>Main: postMessage(result)
```

**プロンプト例:**

```text
20MBのCSVインポート解析処理を専用のWeb Workerへオフロード（Web Worker Offloading）し、`ArrayBuffer` をTransferable Objectとして渡して解析中もUIが固まらないようにしてください。
```

**タグ:** `frontend` `concurrency` `browser-engine`

**関連用語:** [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [アイドル時間スケジューリング](./performance.md#アイドル時間スケジューリング-idle-time-scheduling) · [イベントループ枯渇と非同期スレッドのブロッキング](../backend/concurrency-resilience.md#イベントループ枯渇と非同期スレッドのブロッキング-event-loop-starvation-blocking-async-threads) · [クロスオリジン分離ヘッダー（`COOP`・`COEP`・`CORP`）](../security/web-and-api-defense.md#クロスオリジン分離ヘッダーcoopcoepcorp-cross-origin-isolation-coop-coep-corp)

---

## requestAnimationFrameスケジューリング (requestAnimationFrame Scheduling)

JavaScriptによる視覚更新をブラウザの画面リフレッシュ周期（vsync）に同期させ、フレーム落ちや同一フレーム内の無駄な再計算を防ぐ手法。

**プロンプト例:**

```text
ドラッグ＆ドロップの位置更新を `requestAnimationFrame` スケジューラでラップし、1フレーム内の複数 `pointermove` イベントを集約して `pointerup` 時に未実行フレームをキャンセルしてください。
```

**タグ:** `frontend` `rendering` `animation`

**関連用語:** [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing) · [GPUコンポジットアニメーション](./performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [スロットル](./performance.md#スロットル-throttle) · [固定タイムステップ・アキュムレータ](../game-dev/physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [描画状態補間（アルファブレンド）](../game-dev/physics.md#描画状態補間アルファブレンド-render-state-interpolation-alpha-blending)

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

---

## メインスレッドへの制御返却（`scheduler.yield()`） (Main-Thread Yielding (`scheduler.yield()`))

重いJS処理を `await scheduler.yield()`（フォールバックは `setTimeout(0)`）で分割し、ユーザー入力やフレーム描画を優先処理させつつ後続処理の優先順位を維持するスケジューリング手法。

```mermaid
flowchart LR
  T1["Chunk 1 (15ms)"] --> Yield["await scheduler.yield()"]
  Yield --> Paint["Browser Handles Input & Paint"]
  Paint --> T2["Chunk 2 (15ms)"]
```

**プロンプト例:**

```text
120msかかるテーブル絞り込み処理を複数ステップに分割し、各ステップ間で `scheduler.yield()`（未対応環境は `setTimeout` フォールバック）を `await` して選択チップの即時描画とINP改善を両立してください。
```

**タグ:** `frontend` `scheduling` `core-web-vitals`

**関連用語:** [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [アイドル時間スケジューリング](./performance.md#アイドル時間スケジューリング-idle-time-scheduling) · [Web Workerオフロード](./performance.md#web-workerオフロード-web-worker-offloading) · [Long Animation Frames（LoAF）API](./performance.md#long-animation-framesloafapi-long-animation-frames-loaf-api) · [ドハティのしきい値](../ui-ux/ux-psychology.md#ドハティのしきい値-doherty-threshold)

---

## Long Animation Frames（LoAF）API (Long Animation Frames (LoAF) API)

従来のLong Tasks APIの後継となる `PerformanceObserver` 指標（`long-animation-frame`）。50ms超のフレーム遅延をスクリプト実行・スタイル/レイアウト計算・ソースURL単位で帰属させ、RUMでのINP診断を可能にする。

**プロンプト例:**

```text
`long-animation-frame` を購読する `PerformanceObserver` を実装し、各エントリの `scripts` 帰属情報（URL・呼び出し元・実行時間）を遅いINPイベントと紐づけてRUMへ送信してください。
```

**タグ:** `frontend` `observability` `core-web-vitals`

**関連用語:** [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [メインスレッドへの制御返却（`scheduler.yield()`）](./performance.md#メインスレッドへの制御返却scheduleryield-main-thread-yielding-scheduleryield) · [フレーム予算とフレームグラフプロファイリング](../game-dev/rendering.md#フレーム予算とフレームグラフプロファイリング-frame-budget-flamegraph-profiling) · [サードパーティスクリプトによるメインスレッド占有とフロントエンドSPOF](./failure-modes-and-anti-patterns.md#サードパーティスクリプトによるメインスレッド占有とフロントエンドspof-third-party-script-main-thread-hijacking-frontend-spof)

---

## HTTP 103 Early Hints (103 Early Hints)

オリジンサーバーが動的HTMLを生成している間に中間ステータス `103` と `Link: rel=preload`/`rel=preconnect` ヘッダを先行返却し、サーバー処理待ち時間中にブラウザが重要リソースの取得を始められる仕組み。

**プロンプト例:**

```text
SSRオリジンがDBクエリを実行している間に、エッジプロキシから画像CDNへの `preconnect` とクリティカルCSSの `preload` を含むHTTP `103 Early Hints` を返すよう設定してください。
```

**タグ:** `frontend` `network` `loading`

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [クリティカルレンダリングパスとレンダリングブロック制御](./rendering-and-architecture.md#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control) · [LCPサブパート分解最適化](./performance.md#lcpサブパート分解最適化-lcp-sub-parts-breakdown) · [クロスオリジン分離ヘッダー（`COOP`・`COEP`・`CORP`）](../security/web-and-api-defense.md#クロスオリジン分離ヘッダーcoopcoepcorp-cross-origin-isolation-coop-coep-corp) · [ETagと条件付きリクエスト](../backend/api-design.md#etagと条件付きリクエスト-etag-conditional-requests)

---

## プリロードスキャナー発見性の最適化 (Preload Scanner Discoverability)

LCP画像や重要CSS/JSをクライアントJSやCSSの `background-image` に隠さず初期HTMLへ静的記述し、ブラウザの投機的プリロードスキャナーが即座にダウンロードを開始できるようにする設計。

**プロンプト例:**

```text
ヒーローバナーのプリロードスキャナー発見性を改善してください。CSSの `background-image` を初期SSR HTML内の標準 `<img>`（`fetchpriority="high"` 付き）へ変更し、CSSOM構築を待たずに取得できるようにしてください。
```

**タグ:** `frontend` `browser-engine` `loading`

**関連用語:** [リソースヒント](./performance.md#リソースヒント-resource-hints) · [レスポンシブ＆優先度付き画像読み込み](./performance.md#レスポンシブ優先度付き画像読み込み-responsive-priority-image-loading) · [クリティカルレンダリングパスとレンダリングブロック制御](./rendering-and-architecture.md#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control) · [LCPサブパート分解最適化](./performance.md#lcpサブパート分解最適化-lcp-sub-parts-breakdown)

---

## LCPサブパート分解最適化 (LCP Sub-Parts Breakdown)

LCPをTTFB・リソース読み込み遅延・リソース読み込み時間・要素描画遅延の4フェーズに分解計測し、闇雲な画像圧縮ではなく真のボトルネックを特定して改善するアプローチ。

**プロンプト例:**

```text
web-vitals計測にLCPの4つのサブパート（TTFB・リソース読み込み遅延・読み込み時間・要素描画遅延）の出力を追加し、600ms発生しているリソース読み込み遅延を解消してください。
```

**タグ:** `frontend` `core-web-vitals` `observability`

**関連用語:** [プリロードスキャナー発見性の最適化](./performance.md#プリロードスキャナー発見性の最適化-preload-scanner-discoverability) · [HTTP 103 Early Hints](./performance.md#http-103-early-hints-103-early-hints) · [レスポンシブ＆優先度付き画像読み込み](./performance.md#レスポンシブ優先度付き画像読み込み-responsive-priority-image-loading) · [クリティカルレンダリングパスとレンダリングブロック制御](./rendering-and-architecture.md#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control) · [ファーストビュー](../ui-ux/visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)

---

## サードパーティファサードパターン (Third-Party Facade Pattern)

YouTube・地図・チャットなどの重い外部埋め込みを最初から読み込まず、サムネイルとネイティブボタン等の軽量な静的UI（ファサード）を表示し、ユーザー操作時にのみ本番SDKを読み込む手法。

**プロンプト例:**

```text
初期読み込みしているYouTubeの `<iframe>` をファサードコンポーネントに置き換え、静的サムネイルとアクセシブルな再生 `<button>` を描画し、クリック時にのみ実プレーヤーを注入してください。
```

**タグ:** `frontend` `loading` `performance`

**関連用語:** [サードパーティスクリプトによるメインスレッド占有とフロントエンドSPOF](./failure-modes-and-anti-patterns.md#サードパーティスクリプトによるメインスレッド占有とフロントエンドspof-third-party-script-main-thread-hijacking-frontend-spof) · [インタラクション時インポート（Import on Interaction）](./performance.md#インタラクション時インポートimport-on-interaction-import-on-interaction) · [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen)

---

## インタラクション時インポート（Import on Interaction） (Import on Interaction)

リッチテキストエディタ・絵文字ピッカー・PDF出力などの重い非クリティカル機能を初期バンドルから分離し、クリック・フォーカス・ホバーなどの明示的な操作を契機に動的 `import()` で読み込む手法。

**プロンプト例:**

```text
コメント欄の絵文字ピッカーにImport on Interactionを適用し、初期チャンクから除外してホバー/フォーカス時にプリフェッチ、ボタンクリック時に動的 `import()` でマウントしてください。
```

**タグ:** `frontend` `bundling` `loading`

**関連用語:** [コード分割](./performance.md#コード分割-code-splitting) · [サードパーティファサードパターン](./performance.md#サードパーティファサードパターン-third-party-facade-pattern) · [可視時インポート（Import on Visibility）](./performance.md#可視時インポートimport-on-visibility-import-on-visibility) · [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [段階的開示](../ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure)

---

## 可視時インポート（Import on Visibility） (Import on Visibility)

`IntersectionObserver` と動的 `import()` を組み合わせ、ファーストビュー外のインタラクティブコンポーネントを `rootMargin` 圏内へ近づくまで取得・解析・マウントしない遅延読み込み手法。

**プロンプト例:**

```text
画面外のインタラクティブ料金チャートを `IntersectionObserver`（`rootMargin: '200px'`）と固定高さスケルトンを用いたImport on Visibility境界でラップし、スクロール到達までチャートJSを読み込まないようにしてください。
```

**タグ:** `frontend` `bundling` `loading`

**関連用語:** [コード分割](./performance.md#コード分割-code-splitting) · [Intersection Observer](./rendering-and-architecture.md#intersection-observer) · [インタラクション時インポート（Import on Interaction）](./performance.md#インタラクション時インポートimport-on-interaction-import-on-interaction) · [プログレッシブハイドレーション](./rendering-and-architecture.md#プログレッシブハイドレーション-progressive-hydration) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)
