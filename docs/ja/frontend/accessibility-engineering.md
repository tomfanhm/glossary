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

---

## フォーカストラップ (Focus Trap)

モーダルダイアログやドロワーの表示中に `Tab`/`Shift+Tab` のキーボードフォーカスを内部へ閉じ込め、背面のページ要素へフォーカスが抜けるのを防ぐ実装。

**プロンプト例:**

```text
`<ConfirmDialog>` にフォーカストラップを実装し、表示時に見出しまたはキャンセルボタンへ初期フォーカスを移し、`Tab`/`Shift+Tab` を内部で循環させて `Escape` で閉じるようにしてください。
```

**タグ:** `frontend` `accessibility` `keyboard`

**関連用語:** [HTML `inert` 属性](./accessibility-engineering.md#html-inert-属性-html-inert-attribute) · [プログラム的フォーカス復元](./accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing)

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

**関連用語:** [スキップナビゲーションリンク](./accessibility-engineering.md#スキップナビゲーションリンク-skip-navigation-link) · [強制カラー・ハイコントラストモード対応](./accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support) · [キーボード動線とフォーカス可視性](../ui-ux/information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility)

---

## HTML `inert` 属性 (HTML `inert` Attribute)

背景のサブツリーや閉じたドロワーにブラウザ標準の `inert` 属性を付与し、ポインター操作・キーボードフォーカス・テキスト選択・支援技術への露出を一括で無効化する機能。

**プロンプト例:**

```text
全画面ナビゲーションドロワーが開いている間 `#app-shell` に `inert` 属性を付与し、背面リンクがマウス・Tab・スクリーンリーダーのいずれからも操作できないようにしてください。
```

**タグ:** `frontend` `accessibility` `dom`

**関連用語:** [フォーカストラップ](./accessibility-engineering.md#フォーカストラップ-focus-trap) · [ネイティブPopover・`<dialog>` トップレイヤー](./accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer)

---

## セマンティックランドマーク領域 (Semantic Landmark Regions)

`<header>`・`<nav>`・`<main>`・`<aside>`・`<footer>` などの標準ランドマーク要素でページを構成し、複数あるランドマークには一意な `aria-label` を付けてスクリーンリーダーの高速移動を可能にする手法。

**プロンプト例:**

```text
汎用 `<div>` レイアウトをセマンティックランドマーク（`<header>`・`<main>`・`<footer>`）へ置き換え、2つの `<nav>` には `aria-label="Primary"` と `aria-label="Breadcrumb"` を付与してください。
```

**タグ:** `frontend` `accessibility` `html`

**関連用語:** [スキップナビゲーションリンク](./accessibility-engineering.md#スキップナビゲーションリンク-skip-navigation-link) · [アクセシブルネームの設計](./accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing)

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

**関連用語:** [`:focus-visible` フォーカスリング設計](./accessibility-engineering.md#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling) · [色に依存しないシグニファイア](../ui-ux/information-architecture-and-systems.md#色に依存しないシグニファイア-color-independent-signifiers) · [セマンティックカラーシステム](../ui-ux/visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system)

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

**関連用語:** [フォーカストラップ](./accessibility-engineering.md#フォーカストラップ-focus-trap) · [HTML `inert` 属性](./accessibility-engineering.md#html-inert-属性-html-inert-attribute) · [スタッキングコンテキスト隔離](./rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [モーダルスタッキング（モーダル重ね）](../ui-ux/failure-modes-and-anti-patterns.md#モーダルスタッキングモーダル重ね-modal-stacking-modal-on-modal)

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
