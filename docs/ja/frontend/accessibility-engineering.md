---
title: "アクセシビリティ実装工学"
domain: frontend
topic: accessibility-engineering
lang: ja
tags:
  - frontend
  - accessibility-engineering
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/frontend/accessibility-engineering.md) | [繁體中文](../../zh-Hant/frontend/accessibility-engineering.md) | **日本語**

# アクセシビリティ実装工学

> **フロントエンド** — 本番品質のアクセシブルなWeb UIを実現するためのDOMセマンティクス、キーボード操作設計、フォーカス管理、ARIA実装パターン。

## このページの用語

- [フォーカストラップ (Focus Trap)](#フォーカストラップ-focus-trap)
- [ロービングtabindex (Roving tabindex)](#ロービングtabindex-roving-tabindex)
- [`aria-activedescendant` 仮想フォーカス (`aria-activedescendant` Virtual Focus)](#aria-activedescendant-仮想フォーカス-aria-activedescendant-virtual-focus)
- [ARIAライブリージョン (ARIA Live Regions)](#ariaライブリージョン-aria-live-regions)
- [スキップナビゲーションリンク (Skip Navigation Link)](#スキップナビゲーションリンク-skip-navigation-link)
- [`:focus-visible` フォーカスリング設計 (`:focus-visible` Focus Ring Styling)](#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling)
- [HTML `inert` 属性 (HTML `inert` Attribute)](#html-inert-属性-html-inert-attribute)
- [セマンティックランドマーク領域 (Semantic Landmark Regions)](#セマンティックランドマーク領域-semantic-landmark-regions)
- [アクセシブルネームの設計 (Accessible Name Computation)](#アクセシブルネームの設計-accessible-name-computation)
- [開閉・アコーディオンのセマンティクス (Disclosure & Accordion Semantics)](#開閉アコーディオンのセマンティクス-disclosure-accordion-semantics)
- [フォームエラーのプログラム的関連付け (Programmatic Error Association)](#フォームエラーのプログラム的関連付け-programmatic-error-association)
- [視差・モーション軽減対応（prefers-reduced-motion） (Reduced Motion Adaptation)](#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation)
- [強制カラー・ハイコントラストモード対応 (Forced Colors & High Contrast Support)](#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support)
- [視覚的非表示（`sr-only`）ユーティリティ (Visually Hidden (`sr-only`) Utility)](#視覚的非表示sr-onlyユーティリティ-visually-hidden-sr-only-utility)
- [ネイティブPopover・`<dialog>` トップレイヤー (Native Popover & `<dialog>` Top Layer)](#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer)
- [プログラム的フォーカス復元 (Programmatic Focus Restoration)](#プログラム的フォーカス復元-programmatic-focus-restoration)
- [スコープ制御されたキーボードショートカット (Scoped Keyboard Shortcuts)](#スコープ制御されたキーボードショートカット-scoped-keyboard-shortcuts)
- [アクセシブルなデータテーブル実装 (Accessible Data Table Semantics)](#アクセシブルなデータテーブル実装-accessible-data-table-semantics)
- [アクセシブルなコンボボックスパターン (Accessible Combobox Pattern)](#アクセシブルなコンボボックスパターン-accessible-combobox-pattern)
- [タブの自動有効化と手動有効化 (Tabs: Automatic vs. Manual Activation)](#タブの自動有効化と手動有効化-tabs-automatic-vs-manual-activation)
- [アクセシブルなツリービュー・ツリーグリッドパターン (Accessible Tree View & Treegrid Pattern)](#アクセシブルなツリービューツリーグリッドパターン-accessible-tree-view-treegrid-pattern)
- [アクセシブルなメニューボタンパターン (Accessible Menu Button & Menubar Pattern)](#アクセシブルなメニューボタンパターン-accessible-menu-button-menubar-pattern)
- [アラートダイアログと通常モーダルの使い分け (Alert Dialog vs. Standard Modal Dialog)](#アラートダイアログと通常モーダルの使い分け-alert-dialog-vs-standard-modal-dialog)
- [アクセシブルな無限フィードパターン（`role="feed"`） (Accessible Infinite Feed Pattern (`role="feed"`))](#アクセシブルな無限フィードパターンrolefeed-accessible-infinite-feed-pattern-rolefeed)
- [キーボードタイプアヘッド選択 (Keyboard Type-Ahead Selection)](#キーボードタイプアヘッド選択-keyboard-type-ahead-selection)
- [アクセシブルなスライダー・マルチサム範囲パターン (Accessible Slider & Multi-Thumb Range Pattern)](#アクセシブルなスライダーマルチサム範囲パターン-accessible-slider-multi-thumb-range-pattern)
- [SPAルート遷移時のフォーカス管理と通知 (SPA Route-Change Focus & Announcement)](#spaルート遷移時のフォーカス管理と通知-spa-route-change-focus-announcement)
- [現在位置の明示（`aria-current`） (Current Item Indication (`aria-current`))](#現在位置の明示aria-current-current-item-indication-aria-current)

---

## フォーカストラップ (Focus Trap)

モーダルダイアログやドロワーの表示中に `Tab`/`Shift+Tab` のキーボードフォーカスを内部へ閉じ込め、背面のページ要素へフォーカスが抜けるのを防ぐ実装。

**プロンプト例:**

```text
`<ConfirmDialog>` にフォーカストラップを実装し、表示時に見出しまたはキャンセルボタンへ初期フォーカスを移し、`Tab`/`Shift+Tab` を内部で循環させて `Escape` で閉じるようにしてください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [HTML `inert` 属性](./accessibility-engineering.md#html-inert-属性-html-inert-attribute) · [プログラム的フォーカス復元](./accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing) · [シートディテント（可変高さボトムシート）](../ui-ux/interaction-patterns.md#シートディテント可変高さボトムシート-sheet-detents-resizable-bottom-sheets)

---

## ロービングtabindex (Roving tabindex)

ツールバーやタブリスト等の複合ウィジェットで、現在アクティブな項目のみ `tabindex="0"`・他を `tabindex="-1"` とし、矢印キーで内部移動しつつTabキー1回で抜けるキーボード実装パターン。

**プロンプト例:**

```text
`<TabList>` にロービングtabindexを実装し、`Tab` キーでは1ストップで出入りできるようにしつつ、`ArrowLeft`・`ArrowRight`・`Home`・`End` でタブ間のフォーカスを移動させてください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [`aria-activedescendant` 仮想フォーカス](./accessibility-engineering.md#aria-activedescendant-仮想フォーカス-aria-activedescendant-virtual-focus) · [ヘッドレスコンポーネントパターン](./rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern)

---

## `aria-activedescendant` 仮想フォーカス (`aria-activedescendant` Virtual Focus)

実際のDOMフォーカスを検索入力欄やリストコンテナに留めたまま、`aria-activedescendant` にハイライト項目のIDを設定して、入力を妨げずにスクリーンリーダーへ選択候補を読み上げさせる手法。

**プロンプト例:**

```text
コマンドパレットの検索入力に `aria-activedescendant` を実装し、タイピングを続けながら `ArrowDown`/`ArrowUp` で候補IDの更新とスクロール追従を行えるようにしてください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex) · [ヘッドレスコンポーネントパターン](./rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern) · [コマンドパレット](../ui-ux/interaction-patterns.md#コマンドパレット-command-palette)

---

## ARIAライブリージョン (ARIA Live Regions)

`aria-live="polite"`（または `role="status"`/`role="alert"`）を持つ要素を事前にDOMへ常駐させ、トースト通知・検索件数・非同期エラーなどの動的更新をスクリーンリーダーへ自動通知する仕組み。

**プロンプト例:**

```text
デバウンス後の検索件数（「14件の結果」）を読み上げる常駐の `aria-live="polite"` 領域を追加し、フォーム送信失敗のような重大エラーにのみ `role="alert"` を使ってください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [視覚的非表示（`sr-only`）ユーティリティ](./accessibility-engineering.md#視覚的非表示sr-onlyユーティリティ-visually-hidden-sr-only-utility) · [楽観的UI](./performance.md#楽観的ui-optimistic-ui) · [アクション可能なエラー状態](../ui-ux/interaction-patterns.md#アクション可能なエラー状態-actionable-error-state)

---

## スキップナビゲーションリンク (Skip Navigation Link)

ページ最初のフォーカス可能要素として「メインコンテンツへスキップ」リンクを配置し、フォーカス時のみ表示することでキーボード利用者が繰り返しヘッダーを通過せずに済むようにする実装。

**プロンプト例:**

```text
`<body>` 先頭に `:focus-visible` 時のみ表示される「メインコンテンツへスキップ」リンクを配置し、`<main id="main-content" tabindex="-1">` へ直接フォーカスを移動させてください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [セマンティックランドマーク領域](./accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [`:focus-visible` フォーカスリング設計](./accessibility-engineering.md#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling)

---

## `:focus-visible` フォーカスリング設計 (`:focus-visible` Focus Ring Styling)

`outline: none` でフォーカス枠を消す代わりに `:focus-visible` へ高コントラストな `outline` と `outline-offset` を適用し、マウス操作時の見た目とキーボード操作の視認性を両立する手法。

**プロンプト例:**

```text
すべての `outline: none` リセットを削除し、ライト・ダーク両背景で3:1以上のコントラストを満たすグローバルな `:focus-visible` リング（`outline: 2px solid var(--focus-ring); outline-offset: 2px;`）を定義してください。
```

**タグ:** `frontend` `accessibility` `css`

**関連用語:** [スキップナビゲーションリンク](./accessibility-engineering.md#スキップナビゲーションリンク-skip-navigation-link) · [強制カラー・ハイコントラストモード対応](./accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [ステートレイヤー・オーバーレイ](../ui-ux/information-architecture-and-systems.md#ステートレイヤーオーバーレイ-state-layer-overlays)

---

## HTML `inert` 属性 (HTML `inert` Attribute)

背景のサブツリーや閉じたドロワーにブラウザ標準の `inert` 属性を付与し、ポインター操作・キーボードフォーカス・テキスト選択・支援技術への露出を一括で無効化する機能。

**プロンプト例:**

```text
全画面ナビゲーションドロワーが開いている間 `#app-shell` に `inert` 属性を付与し、背面リンクがマウス・Tab・スクリーンリーダーのいずれからも操作できないようにしてください。
```

**タグ:** `frontend` `accessibility` `dom`

**関連用語:** [フォーカストラップ](./accessibility-engineering.md#フォーカストラップ-focus-trap) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [過剰なモーダル化（ブロッキングダイアログの乱用）](../ui-ux/failure-modes-and-anti-patterns.md#過剰なモーダル化ブロッキングダイアログの乱用-unjustified-modality-overusing-blocking-dialogs)

---

## セマンティックランドマーク領域 (Semantic Landmark Regions)

`<header>`・`<nav>`・`<main>`・`<aside>`・`<footer>` などの標準ランドマーク要素でページを構成し、複数あるランドマークには一意な `aria-label` を付けてスクリーンリーダーの高速移動を可能にする手法。

**プロンプト例:**

```text
汎用 `<div>` レイアウトをセマンティックランドマーク（`<header>`・`<main>`・`<footer>`）へ置き換え、2つの `<nav>` には `aria-label="Primary"` と `aria-label="Breadcrumb"` を付与してください。
```

**タグ:** `frontend` `accessibility` `html`

**関連用語:** [スキップナビゲーションリンク](./accessibility-engineering.md#スキップナビゲーションリンク-skip-navigation-link) · [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing) · [アダプティブ・ナビゲーションレール](../ui-ux/information-architecture-and-systems.md#アダプティブナビゲーションレール-adaptive-navigation-rail) · [サポーティングペイン・レイアウト](../ui-ux/visual-hierarchy-and-layout.md#サポーティングペインレイアウト-supporting-pane-canonical-layout)

---

## アクセシブルネームの設計 (Accessible Name Computation)

アイコンのみのボタンや入力欄・ダイアログなど全ての操作要素に、`<label>`・`aria-labelledby`・`aria-label` で簡潔な名前を与え、装飾SVGには `aria-hidden="true"` を付ける基本原則。

**プロンプト例:**

```text
アイコンのみのツールバーボタンすべてに簡潔な `aria-label`（例：「行を削除」）を付け、内部 `<svg>` を `aria-hidden="true"` にし、各モーダルを `aria-labelledby` で見出しと関連付けてください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [セマンティックランドマーク領域](./accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [視覚的非表示（`sr-only`）ユーティリティ](./accessibility-engineering.md#視覚的非表示sr-onlyユーティリティ-visually-hidden-sr-only-utility) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing) · [ページオブジェクトモデル（POM）](../testing/test-architecture.md#ページオブジェクトモデルpom-page-object-model-pom) · [ミステリーミートナビゲーション（ラベルなしアイコン）](../ui-ux/failure-modes-and-anti-patterns.md#ミステリーミートナビゲーションラベルなしアイコン-mystery-meat-navigation-icon-only-ambiguity)

---

## 開閉・アコーディオンのセマンティクス (Disclosure & Accordion Semantics)

クリック可能な `<div>` ではなく、ネイティブ `<button type="button">` に動的な `aria-expanded` と `aria-controls`（または `<details>`/`<summary>`）を組み合わせて開閉状態を支援技術へ伝える実装。

**プロンプト例:**

```text
FAQアコーディオンのトリガーをクリック可能な `<div>` から `<h3>` 内の `<button type="button">` へ変更し、`aria-expanded={isOpen}` と `aria-controls={panelId}` をパネルへ紐づけてください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [コンパウンドコンポーネント](./rendering-and-architecture.md#コンパウンドコンポーネント-compound-components) · [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [段階的開示](../ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure)

---

## フォームエラーのプログラム的関連付け (Programmatic Error Association)

入力欄に `aria-invalid="true"` と `aria-describedby`（補助文とエラー文のID）を紐づけ、フォーカス時にスクリーンリーダーが具体的なエラー理由を読み上げるようにする実装。

**プロンプト例:**

```text
`<FormField>` を更新し、エラー時に入力欄へ `aria-invalid="true"` とエラー文IDを含む `aria-describedby` を設定し、送信失敗時は最初のエラー入力欄へフォーカスを移動させてください。
```

**タグ:** `frontend` `accessibility` `forms`

**関連用語:** [スキーマ駆動フォームバリデーション](./state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation) · [ARIAライブリージョン](./accessibility-engineering.md#ariaライブリージョン-aria-live-regions) · [インラインバリデーション](../ui-ux/interaction-patterns.md#インラインバリデーション-inline-validation)

---

## 視差・モーション軽減対応（prefers-reduced-motion） (Reduced Motion Adaptation)

`@media (prefers-reduced-motion: reduce)` と `window.matchMedia` でOSのモーション軽減設定を尊重し、視差効果・自動カルーセル・大きな移動アニメーションを控えめなフェードへ置き換える実装。

**プロンプト例:**

```text
`@media (prefers-reduced-motion: reduce)` でスライドやバウンスを短いopacityフェードに置き換え、JS側でも `matchMedia('(prefers-reduced-motion: reduce)')` を判定してスムーススクロールを無効化してください。
```

**タグ:** `frontend` `accessibility` `animation`

**関連用語:** [GPUコンポジットアニメーション](./performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [View Transitions API](./rendering-and-architecture.md#view-transitions-api) · [モーションコレオグラフィ（動きの設計）](../ui-ux/information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography)

---

## 強制カラー・ハイコントラストモード対応 (Forced Colors & High Contrast Support)

Windowsハイコントラスト等の強制カラーモード（`@media (forced-colors: active)`）でも境界や選択状態が消えないよう、`border: 1px solid transparent` やSVGの `currentColor` を活用するCSS設計。

**プロンプト例:**

```text
カスタムトグルスイッチとボタンを強制カラーモード対応にしてください。`border: 1px solid transparent` とアイコンの `currentColor` を適用し、`@media (forced-colors: active)` でも選択状態が識別できるようにしてください。
```

**タグ:** `frontend` `accessibility` `css`

**関連用語:** [`:focus-visible` フォーカスリング設計](./accessibility-engineering.md#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling) · [色に依存しないシグニファイア](../ui-ux/information-architecture-and-systems.md#色に依存しないシグニファイア-color-independent-signifiers) · [セマンティックカラーシステム](../ui-ux/visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [ステートレイヤー・オーバーレイ](../ui-ux/information-architecture-and-systems.md#ステートレイヤーオーバーレイ-state-layer-overlays) · [ダイナミックカラーとトーナルパレット](../ui-ux/information-architecture-and-systems.md#ダイナミックカラーとトーナルパレット-dynamic-color-tonal-palettes) · [トーナルエレベーションとサーフェスコンテナ役割](../ui-ux/visual-hierarchy-and-layout.md#トーナルエレベーションとサーフェスコンテナ役割-tonal-elevation-surface-container-roles)

---

## 視覚的非表示（`sr-only`）ユーティリティ (Visually Hidden (`sr-only`) Utility)

アクセシビリティツリーから消えてしまう `display: none` を使わず、`clip-path: inset(50%)`・1pxサイズ・`overflow: hidden` で画面上のみ非表示にしてスクリーンリーダーへ補足テキストを届けるCSS手法。

**プロンプト例:**

```text
`position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap;` の `.sr-only` ユーティリティを作成し、通貨バッジにスクリーンリーダー向け補足文を追加してください。
```

**タグ:** `frontend` `accessibility` `css`

**関連用語:** [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [ARIAライブリージョン](./accessibility-engineering.md#ariaライブリージョン-aria-live-regions)

---

## ネイティブPopover・`<dialog>` トップレイヤー (Native Popover & `<dialog>` Top Layer)

標準の `<dialog>.showModal()` やPopover API（`popover="auto"`）でオーバーレイをブラウザのトップレイヤーへ昇格させ、`z-index` 競合回避・`Escape` 閉じ・背景操作制限・フォーカス復元を標準機能で得る手法。

**プロンプト例:**

```text
カスタム確認モーダルを `showModal()` を使うネイティブ `<dialog>` へ移行し、`::backdrop` で背景をスタイリングしてトップレイヤー配置と `cancel` イベント処理を活用してください。
```

**タグ:** `frontend` `accessibility` `html`

**関連用語:** [フォーカストラップ](./accessibility-engineering.md#フォーカストラップ-focus-trap) · [HTML `inert` 属性](./accessibility-engineering.md#html-inert-属性-html-inert-attribute) · [スタッキングコンテキスト隔離](./rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [モーダルスタッキング（モーダル重ね）](../ui-ux/failure-modes-and-anti-patterns.md#モーダルスタッキングモーダル重ね-modal-stacking-modal-on-modal) · [シートディテント（可変高さボトムシート）](../ui-ux/interaction-patterns.md#シートディテント可変高さボトムシート-sheet-detents-resizable-bottom-sheets) · [クリックジャッキングおよびダブルクリックジャッキング対策](../security/web-and-api-defense.md#クリックジャッキングおよびダブルクリックジャッキング対策-clickjacking-doubleclickjacking-defense)

---

## プログラム的フォーカス復元 (Programmatic Focus Restoration)

モーダルやメニューを閉じた後に起動元ボタンへフォーカスを戻し、リスト行削除時には次の論理的な要素へフォーカスを移すことで、フォーカスが `document.body` へ落ちて迷子になるのを防ぐ実装。

**プロンプト例:**

```text
通知リストから項目を削除した際、次の項目の削除ボタン（末尾なら前の項目、空なら空状態の見出し）へプログラム的にフォーカスを移し、`<body>` へリセットされないようにしてください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [フォーカストラップ](./accessibility-engineering.md#フォーカストラップ-focus-trap) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility)

---

## スコープ制御されたキーボードショートカット (Scoped Keyboard Shortcuts)

`j`/`k` や `/` などの単一キーショートカットが `<input>`・`<textarea>`・`contenteditable` 内での入力や支援技術のキー操作を奪わないよう判定し、無効化設定も提供する実装。

**プロンプト例:**

```text
`/` で検索フォーカス・`c` で新規作成のショートカットを実装し、`event.target` が編集可能要素または修飾キー押下中は無視するとともに、単一キーショートカットを無効化できる設定を用意してください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex) · [リスナー・購読のクリーンアップ](./performance.md#リスナー購読のクリーンアップ-subscription-listener-cleanup) · [コマンドパレット](../ui-ux/interaction-patterns.md#コマンドパレット-command-palette)

---

## アクセシブルなデータテーブル実装 (Accessible Data Table Semantics)

`<table>`・`<caption>`・`<thead>`/`<tbody>`・`<th scope="col|row">` とソート列ボタンの `aria-sort` を正しく構成し、スクリーンリーダーが各セルの値と対応見出しを合わせて読み上げられるようにする実装。

**プロンプト例:**

```text
`<div>` 製の請求一覧グリッドをセマンティックな `<table>` へ書き換え、視覚的非表示の `<caption>`・`<th scope="col">`・`aria-sort` を更新するネイティブ `<button>` ソート操作・`<th scope="row">` の請求IDを設定してください。
```

**タグ:** `frontend` `accessibility` `html`

**関連用語:** [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex)

---

## アクセシブルなコンボボックスパターン (Accessible Combobox Pattern)

WAI-ARIA APGに準拠し、`role="combobox"`・`aria-expanded`・`aria-controls`・`aria-autocomplete`・`aria-activedescendant` と矢印キー・`Enter`・`Escape`・`Alt+ArrowDown` 操作を備えた補完付き選択ウィジェット実装。

**プロンプト例:**

```text
WAI-ARIA APGのComboboxパターンに沿って担当者ピッカーを実装してください。入力欄に `role="combobox"`・`aria-expanded`・`aria-controls`・`aria-autocomplete="list"`・`aria-activedescendant` を設定し、矢印キー移動・`Enter` 選択・`Escape` 閉じに対応してください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [`aria-activedescendant` 仮想フォーカス](./accessibility-engineering.md#aria-activedescendant-仮想フォーカス-aria-activedescendant-virtual-focus) · [キーボードタイプアヘッド選択](./accessibility-engineering.md#キーボードタイプアヘッド選択-keyboard-type-ahead-selection) · [ヘッドレスコンポーネントパターン](./rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern) · [IME変換中エッジケース（`isComposing`）](./failure-modes-and-anti-patterns.md#ime変換中エッジケースiscomposing-ime-composition-edge-case-iscomposing) · [ファセット検索](../ui-ux/interaction-patterns.md#ファセット検索-faceted-search) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing)

---

## タブの自動有効化と手動有効化 (Tabs: Automatic vs. Manual Activation)

即座に描画できるローカルタブでは矢印キー移動と同時にパネルを切り替える「自動有効化」、API取得や重い描画を伴うタブでは矢印キーでフォーカス移動のみ行い `Enter`/`Space` で切り替える「手動有効化」を使い分ける設計。

**プロンプト例:**

```text
各タブが重いチャートAPIを叩く分析画面の `<Tabs>` をWAI-ARIA APGの手動有効化モードで実装してください。矢印キーは `role="tab"` 間のフォーカス移動のみ行い、`Enter`/`Space` で `aria-selected="true"` を確定してください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex) · [コンパウンドコンポーネント](./rendering-and-architecture.md#コンパウンドコンポーネント-compound-components) · [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [段階的開示](../ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure)

---

## アクセシブルなツリービュー・ツリーグリッドパターン (Accessible Tree View & Treegrid Pattern)

`role="tree"`/`treeitem`/`treegrid` と `aria-expanded`・`aria-level`・`aria-posinset`・`aria-setsize` で階層を表現し、`ArrowRight` で展開・子移動、`ArrowLeft` で折りたたみ・親移動を行うWAI-ARIA APG実装。

**プロンプト例:**

```text
ファイルエクスプローラーをWAI-ARIA APGのTree Viewパターンへ改修してください。`role="tree"`/`treeitem`・`aria-expanded`・`aria-level` を設定し、`ArrowRight` で展開または最初の子へ、`ArrowLeft` で折りたたみまたは親ノードへ移動できるようにしてください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex) · [開閉・アコーディオンのセマンティクス](./accessibility-engineering.md#開閉アコーディオンのセマンティクス-disclosure-accordion-semantics) · [キーボードタイプアヘッド選択](./accessibility-engineering.md#キーボードタイプアヘッド選択-keyboard-type-ahead-selection) · [アクセシブルなデータテーブル実装](./accessibility-engineering.md#アクセシブルなデータテーブル実装-accessible-data-table-semantics) · [情報設計（IA）](../ui-ux/information-architecture-and-systems.md#情報設計ia-information-architecture) · [段階的開示](../ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure)

---

## アクセシブルなメニューボタンパターン (Accessible Menu Button & Menubar Pattern)

`role="menu"` や `role="menuitem"` はサイトナビゲーションではなく、`aria-haspopup="menu"` 付きボタンから開くアプリ操作メニュー専用として矢印キー・`Escape` 操作とともに実装するWAI-ARIA APGパターン。

**プロンプト例:**

```text
行アクションのドロップダウンをWAI-ARIA APGのMenu Buttonパターン（`aria-haspopup="menu"`・`aria-expanded`・`role="menu"`/`menuitem`・上下/Home/End操作・`Escape` でのフォーカス復元）で実装し、ヘッダーは通常の `<nav>` リンクのままにしてください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex) · [プログラム的フォーカス復元](./accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [キーボードタイプアヘッド選択](./accessibility-engineering.md#キーボードタイプアヘッド選択-keyboard-type-ahead-selection) · [DivスープとARIA過剰設計（ARIA第一原則違反）](./failure-modes-and-anti-patterns.md#divスープとaria過剰設計aria第一原則違反-div-soup-aria-over-engineering-first-rule-of-aria-violation) · [コンテキストツールバー](../ui-ux/interaction-patterns.md#コンテキストツールバー-contextual-toolbar) · [連鎖ポップオーバートラップ](../ui-ux/failure-modes-and-anti-patterns.md#連鎖ポップオーバートラップ-cascading-popover-trap)

---

## アラートダイアログと通常モーダルの使い分け (Alert Dialog vs. Standard Modal Dialog)

削除確認などの緊急な中断ダイアログに限定して `role="alertdialog"` と `aria-labelledby`/`aria-describedby` を設定し、初期フォーカスを「キャンセル」など最も安全な非破壊操作へ置くWAI-ARIA APG設計。

**プロンプト例:**

```text
ワークスペース完全削除モーダルを `role="alertdialog"`・`aria-modal="true"` に変更し、`aria-labelledby` でタイトル、`aria-describedby` で警告文を紐づけ、初期フォーカスを「キャンセル」ボタンへ設定してください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [フォーカストラップ](./accessibility-engineering.md#フォーカストラップ-focus-trap) · [プログラム的フォーカス復元](./accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [破壊的操作の確認](../ui-ux/interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [過剰なモーダル化（ブロッキングダイアログの乱用）](../ui-ux/failure-modes-and-anti-patterns.md#過剰なモーダル化ブロッキングダイアログの乱用-unjustified-modality-overusing-blocking-dialogs)

---

## アクセシブルな無限フィードパターン（`role="feed"`） (Accessible Infinite Feed Pattern (`role="feed"`))

動的追加される無限スクロールストリームに `role="feed"`・読み込み中の `aria-busy="true"`・各記事の `role="article"` と `aria-posinset`/`aria-setsize`・`PageUp`/`PageDown` による記事ジャンプを実装するWAI-ARIA APGパターン。

**プロンプト例:**

```text
アクティビティタイムラインをWAI-ARIA APGのFeedパターンへ対応させてください。`role="feed"` と `aria-busy={isFetching}` を設定し、各 `<article>` に `aria-labelledby`・`aria-posinset`・`aria-setsize` と `PageDown`/`PageUp` 移動を実装してください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [ARIAライブリージョン](./accessibility-engineering.md#ariaライブリージョン-aria-live-regions) · [仮想スクロール](./performance.md#仮想スクロール-virtual-scrolling) · [スコープ制御されたキーボードショートカット](./accessibility-engineering.md#スコープ制御されたキーボードショートカット-scoped-keyboard-shortcuts) · [ポゴスティッキング（一覧・詳細の往復ループ）](../ui-ux/failure-modes-and-anti-patterns.md#ポゴスティッキング一覧詳細の往復ループ-pogo-sticking) · [スケルトンスクリーン](../ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen)

---

## キーボードタイプアヘッド選択 (Keyboard Type-Ahead Selection)

リストボックス・メニュー・ツリー・選択専用コンボボックスで印字可能キー入力を約500msバッファリングし、矢印キーを連打せずに先頭文字一致の候補へ直接フォーカスを移動できるWAI-ARIA APG操作。

**プロンプト例:**

```text
カスタム `<Select>` のリストボックスにタイプアヘッド選択を追加してください。500msのバッファ内で文字を連結して大文字小文字を区別せず前方一致検索し、同じ頭文字の連打では一致候補を巡回させてください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [ロービングtabindex](./accessibility-engineering.md#ロービングtabindex-roving-tabindex) · [アクセシブルなコンボボックスパターン](./accessibility-engineering.md#アクセシブルなコンボボックスパターン-accessible-combobox-pattern) · [アクセシブルなメニューボタンパターン](./accessibility-engineering.md#アクセシブルなメニューボタンパターン-accessible-menu-button-menubar-pattern) · [アクセシブルなツリービュー・ツリーグリッドパターン](./accessibility-engineering.md#アクセシブルなツリービューツリーグリッドパターン-accessible-tree-view-treegrid-pattern) · [記憶より再認](../ui-ux/ux-psychology.md#記憶より再認-recognition-over-recall) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility)

---

## アクセシブルなスライダー・マルチサム範囲パターン (Accessible Slider & Multi-Thumb Range Pattern)

カスタムスライダー（単一値は `<input type="range">` 優先）に `role="slider"`・`aria-valuemin`/`max`/`now`・人間が読める `aria-valuetext`（例：`"$50"`）と矢印・`PageUp`/`PageDown`・`Home`/`End` 操作を実装するWAI-ARIA APGパターン。

**プロンプト例:**

```text
WAI-ARIA APGのMulti-Thumb Sliderパターンで価格帯の2点スライダーを実装してください。各つまみに `role="slider"` と交差しない動的min/max、通貨形式の `aria-valuetext`、`PageUp`/`PageDown` の10倍ステップ操作を付けてください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [`:focus-visible` フォーカスリング設計](./accessibility-engineering.md#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [直接操作](../ui-ux/interaction-patterns.md#直接操作-direct-manipulation) · [タッチターゲットサイズ](../ui-ux/information-architecture-and-systems.md#タッチターゲットサイズ-touch-target-sizing)

---

## SPAルート遷移時のフォーカス管理と通知 (SPA Route-Change Focus & Announcement)

SPAのクライアント側ルーティングではページ再読み込みが起きないため、遷移ごとに `document.title` を更新し、新しいページの `<h1>` や `<main tabindex="-1">` へプログラム的にフォーカスを移すかライブリージョンで遷移先を通知する実装。

**プロンプト例:**

```text
クライアントサイドのルート遷移時に `document.title` を更新し、マウス操作時のフォーカス枠を出さずに新ページの `<main tabindex="-1">` へフォーカスを移動させ、`aria-live="polite"` でページ名を通知する処理を追加してください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [プログラム的フォーカス復元](./accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [ARIAライブリージョン](./accessibility-engineering.md#ariaライブリージョン-aria-live-regions) · [スキップナビゲーションリンク](./accessibility-engineering.md#スキップナビゲーションリンク-skip-navigation-link) · [セマンティックランドマーク領域](./accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [ウェイファインディング（現在地案内）](../ui-ux/information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing)

---

## 現在位置の明示（`aria-current`） (Current Item Indication (`aria-current`))

ナビゲーション・パンくず・ページネーション・カレンダー・ステッパーの現在項目を視覚的なCSSクラスだけで示さず、`aria-current="page"` や `"step"`・`"date"` で支援技術へ正しく伝えるARIA属性。

**プロンプト例:**

```text
サイドバーナビゲーション・パンくずリスト・チェックアウトステッパーを更新し、`.is-active` クラスだけでなく現在のルートリンクに `aria-current="page"`、現在の手順に `aria-current="step"` を付与してください。
```

**タグ:** `frontend` `accessibility` `aria`

**関連用語:** [セマンティックランドマーク領域](./accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [ウェイファインディング（現在地案内）](../ui-ux/information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [アダプティブ・ナビゲーションレール](../ui-ux/information-architecture-and-systems.md#アダプティブナビゲーションレール-adaptive-navigation-rail)
