---
title: "フロントエンドの障害モード・エッジケース・アンチパターン"
domain: frontend
topic: failure-modes-and-anti-patterns
lang: ja
tags:
  - frontend
  - failure-modes-and-anti-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/frontend/failure-modes-and-anti-patterns.md) | [繁體中文](../../zh-Hant/frontend/failure-modes-and-anti-patterns.md) | **日本語**

# フロントエンドの障害モード・エッジケース・アンチパターン

> **フロントエンド** — 本番Webアプリケーションで深刻な不具合を引き起こしやすい実行時障害モード、ブラウザ固有のエッジケース、並行処理の罠、設計アンチパターン。

## このページの用語

- [ステールクロージャ（Stale Closure） (Stale Closure)](#ステールクロージャstale-closure-stale-closure)
- [並行レンダリング時のUIティアリング（Tearing） (Concurrent UI Tearing)](#並行レンダリング時のuiティアリングtearing-concurrent-ui-tearing)
- [Effectカスケード（連鎖再レンダー） (Effect Cascade (Render-Effect Waterfall))](#effectカスケード連鎖再レンダー-effect-cascade-render-effect-waterfall)
- [インラインコンポーネント定義アンチパターン (Inline Component Definition Anti-Pattern)](#インラインコンポーネント定義アンチパターン-inline-component-definition-anti-pattern)
- [Context再レンダー爆風範囲（Context Blast Radius） (Context Re-Render Blast Radius)](#context再レンダー爆風範囲context-blast-radius-context-re-render-blast-radius)
- [ゾンビ子コンポーネント問題（Zombie Child Problem） (Zombie Child Problem)](#ゾンビ子コンポーネント問題zombie-child-problem-zombie-child-problem)
- [楽観的更新のロールバック不整合 (Optimistic Update Rollback Desync)](#楽観的更新のロールバック不整合-optimistic-update-rollback-desync)
- [二重送信レース（Double-Submit Race） (Double-Submit & Duplicate Mutation Race)](#二重送信レースdouble-submit-race-double-submit-duplicate-mutation-race)
- [古いデプロイのチャンク読み込みエラー（Chunk Load Error） (Stale Deployment Chunk Load Error)](#古いデプロイのチャンク読み込みエラーchunk-load-error-stale-deployment-chunk-load-error)
- [bfcache（Back/Forward Cache）無効化・復元エッジケース (Back/Forward Cache (bfcache) Invalidation)](#bfcachebackforward-cache無効化復元エッジケース-backforward-cache-bfcache-invalidation)
- [デタッチドDOMツリーメモリリーク (Detached DOM Tree Memory Leak)](#デタッチドdomツリーメモリリーク-detached-dom-tree-memory-leak)
- [スクロールを阻害する非パッシブリスナー (Scroll-Blocking Non-Passive Listeners)](#スクロールを阻害する非パッシブリスナー-scroll-blocking-non-passive-listeners)
- [IME変換中エッジケース（`isComposing`） (IME Composition Edge Case (`isComposing`))](#ime変換中エッジケースiscomposing-ime-composition-edge-case-iscomposing)
- [モバイルビューポート高さの罠（`100vh` vs `100dvh`） (Mobile Viewport Height Trap (`100vh` vs `100dvh`))](#モバイルビューポート高さの罠100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh)
- [スクロールチェーンと背景スクロール貫通 (Scroll Chaining & Background Scroll Bleed)](#スクロールチェーンと背景スクロール貫通-scroll-chaining-background-scroll-bleed)
- [テーマ・認証フリッカー（クライアント専用ハイドレーション閃光） (Theme & Auth Flicker (Client-Only Hydration Flash))](#テーマ認証フリッカークライアント専用ハイドレーション閃光-theme-auth-flicker-client-only-hydration-flash)
- [Portal越しの合成イベントバブリング漏洩 (Synthetic Event Bubbling Across Portals)](#portal越しの合成イベントバブリング漏洩-synthetic-event-bubbling-across-portals)
- [DivスープとARIA過剰設計（ARIA第一原則違反） (Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation))](#divスープとaria過剰設計aria第一原則違反-div-soup-aria-over-engineering-first-rule-of-aria-violation)
- [サードパーティスクリプトによるメインスレッド占有とフロントエンドSPOF (Third-Party Script Main-Thread Hijacking & Frontend SPOF)](#サードパーティスクリプトによるメインスレッド占有とフロントエンドspof-third-party-script-main-thread-hijacking-frontend-spof)
- [物理CSSと翻訳テキスト膨張によるレイアウト崩れ（i18n/RTLエッジケース） (Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case))](#物理cssと翻訳テキスト膨張によるレイアウト崩れi18nrtlエッジケース-physical-css-text-expansion-breakage-i18nrtl-edge-case)

---

## ステールクロージャ（Stale Closure） (Stale Closure)

イベントリスナーやタイマー、WebSocketコールバック、Effectが過去レンダー時の古いstateやpropsをクロージャに閉じ込め、気づかないうちに古い値で処理を実行してしまう不具合。

**プロンプト例:**

```text
`useAutoSave` のステールクロージャ（Stale Closure）を監査し、`setInterval` 内で `draftContent` を直接参照する箇所を最新値同期用のrefまたは関数型アップデータへ置き換えて、古いスナップショットで最新編集を上書きしないようにしてください。
```

**タグ:** `frontend` `state-management` `failure-mode`

**関連用語:** [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [リクエストキャンセル（AbortController）](./state-and-data-fetching.md#リクエストキャンセルabortcontroller-request-cancellation-abortcontroller) · [Effectカスケード（連鎖再レンダー）](./failure-modes-and-anti-patterns.md#effectカスケード連鎖再レンダー-effect-cascade-render-effect-waterfall)

---

## 並行レンダリング時のUIティアリング（Tearing） (Concurrent UI Tearing)

中断可能な並行レンダリング中に外部の可変ストアが更新され、同一フレーム内の別々のコンポーネントが同じ状態の異なるバージョンを描画してしまう不整合現象。

**プロンプト例:**

```text
カスタムストアHookのUIティアリング（Concurrent UI Tearing）を解消してください。手動の `subscribe` + `useState` 実装を `useSyncExternalStore` へ移行し、キャッシュ済みイミュータブルスナップショットと決定的な `getServerSnapshot` を渡してください。
```

**タグ:** `frontend` `concurrency` `failure-mode`

**関連用語:** [選択的ハイドレーション](./rendering-and-architecture.md#選択的ハイドレーション-selective-hydration) · [セレクタベース購読](./state-and-data-fetching.md#セレクタベース購読-selector-based-subscriptions) · [アトミック状態管理](./state-and-data-fetching.md#アトミック状態管理-atomic-state-management)

---

## Effectカスケード（連鎖再レンダー） (Effect Cascade (Render-Effect Waterfall))

派生状態の同期や連鎖的な `setState` をEffect内で行うことで複数コミットサイクルにまたがる無駄な再レンダー、一時的な不整合フレーム、無限更新ループを引き起こすアンチパターン。

**プロンプト例:**

```text
`CheckoutForm` のEffectカスケード（Effect Cascade）を解消してください。`subtotal`・`tax`・`isEligible` を連鎖更新している3つの `useEffect` を削除し、レンダー中に同期的な派生状態として計算してください。
```

**タグ:** `frontend` `rendering` `anti-pattern`

**関連用語:** [派生状態（Derived State）](./state-and-data-fetching.md#派生状態derived-state-derived-state) · [ステールクロージャ（Stale Closure）](./failure-modes-and-anti-patterns.md#ステールクロージャstale-closure-stale-closure) · [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization)

---

## インラインコンポーネント定義アンチパターン (Inline Component Definition Anti-Pattern)

親コンポーネントのレンダー本体内で子コンポーネント関数を定義してしまう反パターン。毎回新しい関数参照が生成されるため、レンダーごとに強制アンマウント＆再マウントが発生し、入力フォーカスや内部状態、CSSトランジションが失われる。

**プロンプト例:**

```text
`SettingsModal` で入力のたびにフォーカスが外れる不具合を修正してください。レンダー内で定義されている `FieldRow` をモジュールトップレベルへ引き上げ（Inline Component Definition の解消）、props経由で値を渡してDOM同一性を維持してください。
```

**タグ:** `frontend` `rendering` `anti-pattern`

**関連用語:** [リコンシリエーションとキー付き差分更新](./rendering-and-architecture.md#リコンシリエーションとキー付き差分更新-reconciliation-keyed-diffing) · [プログラム的フォーカス復元](./accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [メモ化](./performance.md#メモ化-memoization)

---

## Context再レンダー爆風範囲（Context Blast Radius） (Context Re-Render Blast Radius)

無関係な状態や高頻度で変わる値（ホバー座標・フォーム下書き・認証ユーザー等）を単一のContextプロバイダに詰め込み、1つの変更で全コンシューマー配下を再レンダーさせてしまうアンチパターン。

**プロンプト例:**

```text
`AppProvider` のContext再レンダー爆風範囲（Context Blast Radius）を縮小してください。変化しないdispatchと高頻度更新のstateを別Providerへ分離してvalueをメモ化するか、`activeTab` をセレクタ購読ストアへ移行してください。
```

**タグ:** `frontend` `state-management` `anti-pattern`

**関連用語:** [セレクタベース購読](./state-and-data-fetching.md#セレクタベース購読-selector-based-subscriptions) · [アトミック状態管理](./state-and-data-fetching.md#アトミック状態管理-atomic-state-management) · [メモ化](./performance.md#メモ化-memoization)

---

## ゾンビ子コンポーネント問題（Zombie Child Problem） (Zombie Child Problem)

エンティティ削除時に親が子コンポーネントをアンマウントするより先に子のストア購読リスナーが発火し、古いpropsのIDで削除済みレコードを参照してクラッシュする競合不具合。

**プロンプト例:**

```text
`TaskCard` のストアセレクタでゾンビ子コンポーネント問題（Zombie Child Problem）を防いでください。削除コミット中に `state.tasksById[props.taskId]` が存在しない場合は `task.title` を直接参照せず安全に `null` を返してください。
```

**タグ:** `frontend` `state-management` `failure-mode`

**関連用語:** [正規化された状態構造](./state-and-data-fetching.md#正規化された状態構造-normalized-state-shape) · [セレクタベース購読](./state-and-data-fetching.md#セレクタベース購読-selector-based-subscriptions) · [並行レンダリング時のUIティアリング（Tearing）](./failure-modes-and-anti-patterns.md#並行レンダリング時のuiティアリングtearing-concurrent-ui-tearing)

---

## 楽観的更新のロールバック不整合 (Optimistic Update Rollback Desync)

複数の楽観的ミューテーションが並行して重なった際、先の失敗時に古い全体スナップショットを丸ごと復元してしまい、後続の正常な更新を上書きしたり仮IDの孤立レコードを残したりする障害モード。

**プロンプト例:**

```text
`useToggleBookmark` の楽観的更新ロールバック不整合（Optimistic Rollback Desync）を修正してください。全体スナップショット復元をやめ、アイテムID単位の逆パッチ適用と settle 時の再検証で並行更新を壊さないようにしてください。
```

**タグ:** `frontend` `state-management` `failure-mode`

**関連用語:** [楽観的UI](./performance.md#楽観的ui-optimistic-ui) · [二重送信レース（Double-Submit Race）](./failure-modes-and-anti-patterns.md#二重送信レースdouble-submit-race-double-submit-duplicate-mutation-race) · [べき等性](../backend/api-design.md#べき等性-idempotency) · [楽観的更新ロールバック時の混乱](../ui-ux/failure-modes-and-anti-patterns.md#楽観的更新ロールバック時の混乱-optimistic-rollback-disorientation) · [楽観的ロック](../backend/database-modeling.md#楽観的ロック-optimistic-locking)

---

## 二重送信レース（Double-Submit Race） (Double-Submit & Duplicate Mutation Race)

素早い連打やEnter長押し、不安定な回線での再試行により、非同期UI状態がボタンを無効化する前に非冪等なリクエストが重複送信され、二重注文や二重課金を招く競合状態。

**プロンプト例:**

```text
決済ボタンの二重送信レース（Double-Submit Race）を防いでください。`submitOrder` 呼び出し前に同期的なrefロックを掛け、試行ごとの `Idempotency-Key` ヘッダーを付与し、フォーカスを失わない `aria-disabled="true"` を設定してください。
```

**タグ:** `frontend` `concurrency` `failure-mode`

**関連用語:** [べき等性](../backend/api-design.md#べき等性-idempotency) · [楽観的更新のロールバック不整合](./failure-modes-and-anti-patterns.md#楽観的更新のロールバック不整合-optimistic-update-rollback-desync) · [UIステートマシン](./state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing) · [理由不明の無効化ボタン](../ui-ux/failure-modes-and-anti-patterns.md#理由不明の無効化ボタン-disabled-control-without-explanation)

---

## 古いデプロイのチャンク読み込みエラー（Chunk Load Error） (Stale Deployment Chunk Load Error)

新バージョンデプロイ後に旧タブを開いたままのユーザーが遅延読み込みルートへ遷移し、削除済みの旧ハッシュJSチャンク取得で404やHTMLフォールバックのMIMEエラーを起こしクラッシュする障害。

**プロンプト例:**

```text
古いデプロイのチャンク読み込みエラー（Chunk Load Error）に対する復旧処理を追加してください。ルーターのError Boundaryで動的import失敗を捕捉し、`sessionStorage` でセッションあたり最大1回だけリロードし、再失敗時は手動更新UIを表示してください。
```

**タグ:** `frontend` `bundling` `failure-mode`

**関連用語:** [コード分割](./performance.md#コード分割-code-splitting) · [エラーバウンダリ](./rendering-and-architecture.md#エラーバウンダリ-error-boundary) · [Suspense境界](./rendering-and-architecture.md#suspense境界-suspense-boundary) · [ゼロダウンタイムデプロイメント](../devops/deployment-and-release.md#ゼロダウンタイムデプロイメント-zero-downtime-deployment) · [後方非互換ロールバック（スキーマ・バージョン不整合）](../devops/failure-modes-and-anti-patterns.md#後方非互換ロールバックスキーマバージョン不整合-non-backward-compatible-rollback-schema-version-skew)

---

## bfcache（Back/Forward Cache）無効化・復元エッジケース (Back/Forward Cache (bfcache) Invalidation)

`unload` リスナーや未クローズのWebSocket/IndexedDB、`Cache-Control: no-store` によりブラウザの即時戻る/進むキャッシュ（bfcache）が無効化される問題、およびbfcache復元時に `load` が発火せず古い認証やタイマー状態が復活するエッジケース。

**プロンプト例:**

```text
ダッシュボードをbfcache対応にしてください。`unload` を `pagehide` へ置き換えてWebSocketを閉じ、`pageshow` で `event.persisted` を検知した際にセッション再検証と再接続を行ってください。
```

**タグ:** `frontend` `browser` `edge-case`

**関連用語:** [耐障害WebSocketクライアント](./state-and-data-fetching.md#耐障害websocketクライアント-resilient-websocket-client) · [IndexedDBローカル永続化](./state-and-data-fetching.md#indexeddbローカル永続化-indexeddb-local-persistence) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [予測型バックナビゲーション](../ui-ux/interaction-patterns.md#予測型バックナビゲーション-predictive-back-navigation) · [クロスサイトリーク（XS-Leaks）](../security/failure-modes-and-anti-patterns.md#クロスサイトリークxs-leaks-cross-site-leaks-xs-leaks)

---

## デタッチドDOMツリーメモリリーク (Detached DOM Tree Memory Leak)

ドキュメントから削除されたDOMノードが、グローバルなMapやクロージャ、破棄し忘れたチャート／エディタインスタンスの参照によってヒープ上に残り続け、サブツリー全体がGCされないメモリリーク。

**プロンプト例:**

```text
`ChartWidget` のデタッチドDOMツリーメモリリーク（Detached DOM Leak）を解消してください。モジュールレベルの `Map<HTMLElement, Chart>` を `WeakMap` へ変更し、クリーンアップ時に `chart.dispose()` を呼んでアンマウント済みノードがGCされるようにしてください。
```

**タグ:** `frontend` `memory` `failure-mode`

**関連用語:** [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [メモリ／リソースリークテスト](../testing/reliability-and-test-quality.md#メモリリソースリークテスト-memory-resource-leak-testing) · [未待機非同期・オープンハンドルリーク](../testing/failure-modes-and-anti-patterns.md#未待機非同期オープンハンドルリーク-unawaited-async-open-handle-leak)

---

## スクロールを阻害する非パッシブリスナー (Scroll-Blocking Non-Passive Listeners)

`touchstart`・`touchmove`・`wheel` リスナーを `{ passive: true }` なしで登録すると、コンポジタが `preventDefault()` の有無をメインスレッドに問い合わせるまでスクロールを開始できず、体感ジャンクを引き起こす問題。

**プロンプト例:**

```text
`InfiniteCarousel` の全 `wheel`・`touchstart` リスナーを監査し、`preventDefault()` が不要な箇所へ `{ passive: true }` を付与するとともに、JSでのタッチ抑止を CSS `touch-action: pan-y` に置き換えてください。
```

**タグ:** `frontend` `events` `failure-mode`

**関連用語:** [INP（Interaction to Next Paint）最適化](./performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [レイアウトスラッシング](./performance.md#レイアウトスラッシング-layout-thrashing) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [スクロールジャッキングとスクロールトラップ](../ui-ux/failure-modes-and-anti-patterns.md#スクロールジャッキングとスクロールトラップ-scroll-jacking-scroll-trapping)

---

## IME変換中エッジケース（`isComposing`） (IME Composition Edge Case (`isComposing`))

`keydown` で `Enter` や `Backspace` を処理する際に `event.isComposing`（およびSafariの `keyCode === 229`）を確認しないため、日本語や中国語のIME変換確定で誤ってフォーム送信やメッセージ送信・タグ削除が走ってしまうエッジケース。

**プロンプト例:**

```text
`ChatComposer` のIME変換中誤送信を修正してください。`Enter` 送信の `keydown` ハンドラ冒頭に `if (event.nativeEvent.isComposing || event.keyCode === 229) return;` を入れ、日本語・中国語IMEの変換確定で途中送信されないようにしてください。
```

**タグ:** `frontend` `i18n` `edge-case`

**関連用語:** [スコープ制御されたキーボードショートカット](./accessibility-engineering.md#スコープ制御されたキーボードショートカット-scoped-keyboard-shortcuts) · [制御コンポーネントと非制御コンポーネント](./state-and-data-fetching.md#制御コンポーネントと非制御コンポーネント-controlled-vs-uncontrolled-inputs) · [エッジケースUIストレステスト](../ui-ux/information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [Unicode・ロケール境界テスト](../testing/failure-modes-and-anti-patterns.md#unicodeロケール境界テスト-unicode-locale-edge-case-testing)

---

## モバイルビューポート高さの罠（`100vh` vs `100dvh`） (Mobile Viewport Height Trap (`100vh` vs `100dvh`))

モバイルブラウザで `100vh` を使うと伸縮するアドレスバーや下部ツールバー、ソフトウェアキーボードを考慮できず固定CTAや入力欄が見切れる問題。`100dvh`/`100svh`、`env(safe-area-inset-bottom)`、`visualViewport` APIで対策する。

**プロンプト例:**

```text
iOS Safariで全画面ドロワーの下部CTAが見切れる問題を修正してください。`height: 100vh` を `min-height: 100dvh` に変更し、`padding-bottom: env(safe-area-inset-bottom)` を追加してアドレスバー伸縮時の崩れを防いでください。
```

**タグ:** `frontend` `layout` `edge-case`

**関連用語:** [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [スクロールチェーンと背景スクロール貫通](./failure-modes-and-anti-patterns.md#スクロールチェーンと背景スクロール貫通-scroll-chaining-background-scroll-bleed) · [エッジケースUIストレステスト](../ui-ux/information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [固定ヘッダー・スティッキー要素による遮蔽](../ui-ux/failure-modes-and-anti-patterns.md#固定ヘッダースティッキー要素による遮蔽-sticky-fixed-chrome-obstruction) · [セーフエリアインセット](../ui-ux/visual-hierarchy-and-layout.md#セーフエリアインセット-safe-area-insets)

---

## スクロールチェーンと背景スクロール貫通 (Scroll Chaining & Background Scroll Bleed)

モーダルやドロワー内のスクロール端に到達した際、慣性スクロールが背後のページへ伝播してしまう不具合。さらに `body` のスクロールバー非表示による横ズレを併発しやすい。

**プロンプト例:**

```text
`FilterDrawer` のスクロールチェーンと背景スクロール貫通を防いでください。内部スクロール領域に `overscroll-behavior: contain` を設定し、`scrollbar-gutter: stable` で横ズレを起こさずに背景スクロールを抑止してください。
```

**タグ:** `frontend` `layout` `edge-case`

**関連用語:** [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [モバイルビューポート高さの罠（`100vh` vs `100dvh`）](./failure-modes-and-anti-patterns.md#モバイルビューポート高さの罠100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh) · [CLS（累積レイアウトシフト）対策](./performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [モーダルスタッキング（モーダル重ね）](../ui-ux/failure-modes-and-anti-patterns.md#モーダルスタッキングモーダル重ね-modal-stacking-modal-on-modal) · [シートディテント（可変高さボトムシート）](../ui-ux/interaction-patterns.md#シートディテント可変高さボトムシート-sheet-detents-resizable-bottom-sheets)

---

## テーマ・認証フリッカー（クライアント専用ハイドレーション閃光） (Theme & Auth Flicker (Client-Only Hydration Flash))

`localStorage` のダークモード設定やクライアント側の認証リダイレクトが初回描画後に実行されるため、一瞬だけ誤ったテーマや保護対象UIの枠が表示されてしまう現象。

**プロンプト例:**

```text
ダークモードのテーマフリッカーと認証画面のチラつきを解消してください。`<head>` に極小の同期スクリプトを配置して初回描画前に `data-theme` と `color-scheme` を確定させ、認証リダイレクトはクライアント `useEffect` ではなくサーバーミドルウェアで処理してください。
```

**タグ:** `frontend` `ssr` `failure-mode`

**関連用語:** [ハイドレーション](./rendering-and-architecture.md#ハイドレーション-hydration) · [ストリーミングSSR](./rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance) · [ローディングフリッカー（スピナーのちらつき）](../ui-ux/failure-modes-and-anti-patterns.md#ローディングフリッカースピナーのちらつき-loading-state-flicker-flash-of-spinner) · [ダイナミックカラーとトーナルパレット](../ui-ux/information-architecture-and-systems.md#ダイナミックカラーとトーナルパレット-dynamic-color-tonal-palettes) · [Cookieプレフィックス強化（`__Host-`・`__Secure-`）](../security/web-and-api-defense.md#cookieプレフィックス強化host-secure--cookie-prefixes-host--secure-)

---

## Portal越しの合成イベントバブリング漏洩 (Synthetic Event Bubbling Across Portals)

モーダルやポップオーバーをPortalで `document.body` 直下へ描画していても、フレームワークの合成イベントは仮想コンポーネントツリーを遡るため、親カードの `onClick` 遷移などが意図せず発火してしまうエッジケース。

**プロンプト例:**

```text
Portal描画された `ConfirmDeleteDialog` 内のクリックで親の `ProjectCard` が遷移してしまう不具合を修正してください。ダイアログルートで合成イベント伝播を止めるか、Portalをカードの `onClick` 領域外へ分離してください。
```

**タグ:** `frontend` `events` `edge-case`

**関連用語:** [ポータルレンダリング](./rendering-and-architecture.md#ポータルレンダリング-portal-rendering) · [スタッキングコンテキスト隔離](./rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [連鎖ポップオーバートラップ](../ui-ux/failure-modes-and-anti-patterns.md#連鎖ポップオーバートラップ-cascading-popover-trap)

---

## DivスープとARIA過剰設計（ARIA第一原則違反） (Div Soup & ARIA Over-Engineering (First Rule of ARIA Violation))

ネイティブ要素を使わず `<div onClick>` に手書きの `role` や `tabIndex` を足してキーボード・フォーム挙動を欠落させたり、`role="application"` を誤用してスクリーンリーダー操作を破壊してしまうアクセシビリティ反パターン。

**プロンプト例:**

```text
`ActionMenu` のDivスープとARIA過剰設計を解消してください。すべての `<div role="button" onClick>` をネイティブの `<button type="button">` または `<a href>` に置き換え、不要な `tabIndex={0}` を削除して `aria-expanded` など必須の状態属性のみ残してください。
```

**タグ:** `frontend` `accessibility` `anti-pattern`

**関連用語:** [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [開閉・アコーディオンのセマンティクス](./accessibility-engineering.md#開閉アコーディオンのセマンティクス-disclosure-accordion-semantics) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing) · [誤ったアフォーダンス（フォルスアフォーダンス）](../ui-ux/failure-modes-and-anti-patterns.md#誤ったアフォーダンスフォルスアフォーダンス-false-affordance)

---

## サードパーティスクリプトによるメインスレッド占有とフロントエンドSPOF (Third-Party Script Main-Thread Hijacking & Frontend SPOF)

同期的または未隔離の外部タグ（分析・チャット・A/Bテスト等）がHTMLパースを阻害し、ベンダー障害時にページ全体を停止させたり、メインスレッド占有やDOM改変によるハイドレーション破壊を引き起こす障害モード。

**プロンプト例:**

```text
チャットウィジェットと分析タグによるフロントエンドSPOFを解消してください。ハイドレーション後の非同期読み込みまたはファサード遅延起動へ切り替え、可能な処理はWeb Workerへ隔離し、CSPとSRIでオリジンを制限してください。
```

**タグ:** `frontend` `performance` `failure-mode`

**関連用語:** [Web Workerオフロード](./performance.md#web-workerオフロード-web-worker-offloading) · [Nonceを用いたコンテンツセキュリティポリシー（CSP）](../security/web-and-api-defense.md#nonceを用いたコンテンツセキュリティポリシーcsp-content-security-policy-csp-with-nonces) · [サブリソース完全性（SRI）](../security/web-and-api-defense.md#サブリソース完全性sri-subresource-integrity-sri) · [DOMクロバリング（DOM Clobbering）](../security/failure-modes-and-anti-patterns.md#domクロバリングdom-clobbering-dom-clobbering)

---

## 物理CSSと翻訳テキスト膨張によるレイアウト崩れ（i18n/RTLエッジケース） (Physical CSS & Text-Expansion Breakage (i18n/RTL Edge Case))

`margin-left` や `text-align: right` などの物理方向プロパティや固定幅ボタンが、RTL言語（アラビア語・ヘブライ語）で反転破綻したり、翻訳で文字列が30〜50%長くなった際にオーバーフロー・見切れを起こすエッジケース。

**プロンプト例:**

```text
`PricingCard` をi18n・RTL崩れに耐える設計へ修正してください。`margin-left` や `padding-right` をCSS論理プロパティ（`margin-inline-start`・`padding-inline-end`）へ置き換え、ボタンの固定幅を撤廃して疑似ローカライズと `dir="rtl"` で検証してください。
```

**タグ:** `frontend` `i18n` `edge-case`

**関連用語:** [CSSカスケードレイヤー](./rendering-and-architecture.md#cssカスケードレイヤー-css-cascade-layers) · [CSS Containment](./rendering-and-architecture.md#css-containment) · [エッジケースUIストレステスト](../ui-ux/information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [RTL・双方向テキスト（BiDi）レイアウト破綻](../ui-ux/failure-modes-and-anti-patterns.md#rtl双方向テキストbidiレイアウト破綻-rtl-bidirectional-bidi-layout-breakage) · [Unicode・ロケール境界テスト](../testing/failure-modes-and-anti-patterns.md#unicodeロケール境界テスト-unicode-locale-edge-case-testing) · [ダイナミックタイプとリフロースケーリング](../ui-ux/visual-hierarchy-and-layout.md#ダイナミックタイプとリフロースケーリング-dynamic-type-reflow-scaling)
