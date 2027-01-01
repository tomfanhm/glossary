---
title: "情報設計とデザインシステム"
domain: ui-ux
topic: information-architecture-and-systems
lang: ja
tags:
  - ui-ux
  - information-architecture-and-systems
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ui-ux/information-architecture-and-systems.md) | [繁體中文](../../zh-Hant/ui-ux/information-architecture-and-systems.md) | **日本語**

# 情報設計とデザインシステム

> **UI / UX** — ナビゲーション設計、デザインシステム運用、マイクロコピー、インクルーシブな操作性を支える構造的UI/UX概念。

## このページの用語

- [情報設計（IA） (Information Architecture)](#情報設計ia-information-architecture)
- [デザイントークン (Design Tokens)](#デザイントークン-design-tokens)
- [コンポーネント状態マトリクス (Component State Matrix)](#コンポーネント状態マトリクス-component-state-matrix)
- [ウェイファインディング（現在地案内） (Wayfinding)](#ウェイファインディング現在地案内-wayfinding)
- [ハブ＆スポーク型ナビゲーション (Hub-and-Spoke Navigation)](#ハブスポーク型ナビゲーション-hub-and-spoke-navigation)
- [ナビゲーション深度の最適化 (Navigation Depth Balance)](#ナビゲーション深度の最適化-navigation-depth-balance)
- [UXマイクロコピー (UX Microcopy)](#uxマイクロコピー-ux-microcopy)
- [情報の匂い（インフォメーションセント） (Information Scent)](#情報の匂いインフォメーションセント-information-scent)
- [サムゾーン（親指領域）エルゴノミクス (Thumb Zone Ergonomics)](#サムゾーン親指領域エルゴノミクス-thumb-zone-ergonomics)
- [色に依存しないシグニファイア (Color-Independent Signifiers)](#色に依存しないシグニファイア-color-independent-signifiers)
- [キーボード動線とフォーカス可視性 (Keyboard Flow & Focus Visibility)](#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility)
- [タッチターゲットサイズ (Touch Target Sizing)](#タッチターゲットサイズ-touch-target-sizing)
- [モーションコレオグラフィ（動きの設計） (Motion Choreography)](#モーションコレオグラフィ動きの設計-motion-choreography)
- [密度モード（デンシティモード） (Density Modes)](#密度モードデンシティモード-density-modes)
- [コンテンツコレオグラフィ (Content Choreography)](#コンテンツコレオグラフィ-content-choreography)
- [アトミックデザイン階層 (Atomic Design Hierarchy)](#アトミックデザイン階層-atomic-design-hierarchy)
- [ヒューリスティック評価 (Heuristic Evaluation)](#ヒューリスティック評価-heuristic-evaluation)
- [エッジケースUIストレステスト (Edge-Case UI Stress Testing)](#エッジケースuiストレステスト-edge-case-ui-stress-testing)
- [アンチ・ダークパターン設計 (Anti-Dark-Pattern Design)](#アンチダークパターン設計-anti-dark-pattern-design)
- [ウィンドウサイズクラス（適応ブレークポイント） (Window Size Classes (Adaptive Breakpoints))](#ウィンドウサイズクラス適応ブレークポイント-window-size-classes-adaptive-breakpoints)
- [アダプティブ・ナビゲーションレール (Adaptive Navigation Rail)](#アダプティブナビゲーションレール-adaptive-navigation-rail)
- [ステートレイヤー・オーバーレイ (State Layer Overlays)](#ステートレイヤーオーバーレイ-state-layer-overlays)
- [ダイナミックカラーとトーナルパレット (Dynamic Color & Tonal Palettes)](#ダイナミックカラーとトーナルパレット-dynamic-color-tonal-palettes)
- [セマンティック触覚フィードバック（ハプティクス） (Semantic Haptic Feedback)](#セマンティック触覚フィードバックハプティクス-semantic-haptic-feedback)

---

## 情報設計（IA） (Information Architecture)

アプリ内のコンテンツや機能を体系的に分類・構造化・ラベリングし、ユーザーが迷わず目的の情報へ到達できるようにする設計。

**プロンプト例:**

```text
UI実装の前にこのSaaSダッシュボードの情報設計（Information Architecture）を整理してください。「ワークスペース」「運用」「分析」「設定」の重複しない明確なサイトマップを提案してください。
```

**タグ:** `information-architecture` `navigation` `structure`

**関連用語:** [メンタルモデル整合](./ux-psychology.md#メンタルモデル整合-mental-model-alignment) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [ナビゲーション深度の最適化](./information-architecture-and-systems.md#ナビゲーション深度の最適化-navigation-depth-balance) · [アクセシブルなツリービュー・ツリーグリッドパターン](../frontend/accessibility-engineering.md#アクセシブルなツリービューツリーグリッドパターン-accessible-tree-view-treegrid-pattern)

---

## デザイントークン (Design Tokens)

色・余白・角丸・タイポグラフィ・モーションなどの視覚的決定をプラットフォーム非依存の名前付き変数として一元管理し、テーマ変更や一貫性を保つ仕組み。

**プロンプト例:**

```text
コンポーネントのスタイリング前に、色・余白・角丸・エレベーションを網羅した階層型デザイントークン（Design Tokens：プリミティブ→セマンティック→コンポーネント）を定義してください。
```

**タグ:** `design-system` `consistency` `theming`

**関連用語:** [セマンティックカラーシステム](./visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [モジュラータイプスケール](./visual-hierarchy-and-layout.md#モジュラータイプスケール-modular-type-scale) · [垂直リズム](./visual-hierarchy-and-layout.md#垂直リズム-vertical-rhythm) · [CSSカスケードレイヤー](../frontend/rendering-and-architecture.md#cssカスケードレイヤー-css-cascade-layers)

---

## コンポーネント状態マトリクス (Component State Matrix)

通常・ホバー・フォーカス・押下・無効・読み込み・空・エラーといったすべての状態を網羅的に設計し、本番環境での表示崩れや状態漏れを防ぐ手法。

**プロンプト例:**

```text
決済ボタンとカード一覧を完全なコンポーネント状態マトリクス（Component State Matrix）に沿って設計し、通常・ホバー・フォーカス・読み込み中・無効・空状態・エラーをすべて明示してください。
```

**タグ:** `design-system` `states` `edge-cases`

**関連用語:** [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [スケルトンスクリーン](./interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine) · [判別可能なユニオン状態](../frontend/state-and-data-fetching.md#判別可能なユニオン状態-discriminated-union-state) · [ビジュアルリグレッションテスト](../testing/boundary-and-contract-testing.md#ビジュアルリグレッションテスト-visual-regression-testing) · [脆いテスト（フラジャイルテスト）](../testing/failure-modes-and-anti-patterns.md#脆いテストフラジャイルテスト-fragile-test)

---

## ウェイファインディング（現在地案内） (Wayfinding)

パンくずリスト・アクティブなナビゲーション強調・明確なページタイトルなどにより、「今どこにいるか」「どこへ戻れるか」を常に把握させる設計。

**プロンプト例:**

```text
階層が深いプロジェクト設定画面のウェイファインディング（Wayfinding）を改善してください。パンくずリストを追加し、サイドバーで親と子の両方をハイライトし、現在のプロジェクト名をヘッダーに常時表示してください。
```

**タグ:** `navigation` `information-architecture` `orientation`

**関連用語:** [情報設計（IA）](./information-architecture-and-systems.md#情報設計ia-information-architecture) · [情報の匂い（インフォメーションセント）](./information-architecture-and-systems.md#情報の匂いインフォメーションセント-information-scent) · [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [セマンティックランドマーク領域](../frontend/accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [SPAルート遷移時のフォーカス管理と通知](../frontend/accessibility-engineering.md#spaルート遷移時のフォーカス管理と通知-spa-route-change-focus-announcement) · [現在位置の明示（`aria-current`）](../frontend/accessibility-engineering.md#現在位置の明示aria-current-current-item-indication-aria-current)

---

## ハブ＆スポーク型ナビゲーション (Hub-and-Spoke Navigation)

中央のホーム画面（ハブ）から独立したタスク画面（スポーク）へ遷移し、完了後にハブへ戻る構造。相互遷移が少ない業務フローで集中力を高められる。

**プロンプト例:**

```text
モバイルバンキングアプリにハブ＆スポーク型ナビゲーション（Hub-and-Spoke Navigation）を採用してください。ホームをハブとし、振込・カード・明細の各スポークを集中できる単一フローで設計してください。
```

**タグ:** `navigation` `information-architecture` `mobile`

**関連用語:** [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [ナビゲーション深度の最適化](./information-architecture-and-systems.md#ナビゲーション深度の最適化-navigation-depth-balance) · [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [プッシュダウンオートマトン（ステートスタック）](../game-dev/engine-architecture.md#プッシュダウンオートマトンステートスタック-pushdown-automaton-state-stack)

---

## ナビゲーション深度の最適化 (Navigation Depth Balance)

トップレベルの広さと階層の深さのバランスを取り、巨大すぎるメニューにも迷路のような深いサブメニューにもせず、主要機能へ2〜3クリックで到達させる設計。

**プロンプト例:**

```text
管理画面のナビゲーション深度の最適化（Navigation Depth Balance）を行ってください。5階層の設定を2階層サイドバー＋タブ構成に整理し、主要設定へ最大2クリックで到達できるようにしてください。
```

**タグ:** `information-architecture` `navigation` `usability`

**関連用語:** [情報設計（IA）](./information-architecture-and-systems.md#情報設計ia-information-architecture) · [ヒックの法則](./ux-psychology.md#ヒックの法則-hicks-law) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding)

---

## UXマイクロコピー (UX Microcopy)

ボタン文言・補足ヒント・エラー文などの短いUIテキストを具体的かつユーザー目線の動詞で書き、操作時の迷いや誤解を取り除くライティング手法。

**プロンプト例:**

```text
この確認ダイアログのUXマイクロコピー（UX Microcopy）を改善してください。曖昧な「OK / キャンセル」を「下書きを破棄 / 編集を続ける」に改め、復元不可である旨を1行で明記してください。
```

**タグ:** `content-design` `ux` `clarity`

**関連用語:** [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [情報の匂い（インフォメーションセント）](./information-architecture-and-systems.md#情報の匂いインフォメーションセント-information-scent)

---

## 情報の匂い（インフォメーションセント） (Information Scent)

リンク文言・ラベル・カード要約に明確な手がかりを含めることで、クリック前に遷移先の内容を予測でき、無駄な行き来（ポゴスティッキング）を防ぐ概念。

**プロンプト例:**

```text
ドキュメント一覧カードの情報の匂い（Information Scent）を強めてください。曖昧な「詳しく見る」をやめ、具体的な見出し・1文の要約・読了目安時間を表示してください。
```

**タグ:** `information-architecture` `navigation` `content-design`

**関連用語:** [UXマイクロコピー](./information-architecture-and-systems.md#uxマイクロコピー-ux-microcopy) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [記憶より再認](./ux-psychology.md#記憶より再認-recognition-over-recall) · [引用グラウンディング](../ai-engineering/rag-and-retrieval.md#引用グラウンディング-citation-grounding)

---

## サムゾーン（親指領域）エルゴノミクス (Thumb Zone Ergonomics)

モバイル端末での片手操作時に親指が自然に届く画面下部へ主要ナビや頻出アクションを配置し、誤タップを防ぎたい操作を上部に逃がす設計原則。

**プロンプト例:**

```text
モバイル画面をサムゾーン・エルゴノミクス（Thumb Zone Ergonomics）に沿って再設計してください。主要ナビと「新規投稿」を下部バーに配置し、上部ドロップダウンの代わりにボトムシートを使ってください。
```

**タグ:** `mobile` `ergonomics` `layout`

**関連用語:** [フィッツの法則](./ux-psychology.md#フィッツの法則-fittss-law) · [タッチターゲットサイズ](./information-architecture-and-systems.md#タッチターゲットサイズ-touch-target-sizing) · [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow)

---

## 色に依存しないシグニファイア (Color-Independent Signifiers)

ステータス・エラー・グラフ系列を色だけで表現せず、アイコン・テキスト・形状・線のパターンを併用して色覚多様性のあるユーザーにも確実に情報を伝える設計。

**プロンプト例:**

```text
ステータスバッジと折れ線グラフに色に依存しないシグニファイア（Color-Independent Signifiers）を導入してください。赤・黄・緑のバッジに固有アイコンとラベルを併記し、グラフも実線・破線・点線で区別してください。
```

**タグ:** `accessibility` `visual-design` `inclusive-design`

**関連用語:** [セマンティックカラーシステム](./visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [インラインバリデーション](./interaction-patterns.md#インラインバリデーション-inline-validation) · [強制カラー・ハイコントラストモード対応](../frontend/accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing)

---

## キーボード動線とフォーカス可視性 (Keyboard Flow & Focus Visibility)

視覚順に一致する自然なTab移動、視認性の高いフォーカスリング、モーダル終了時の適切なフォーカス復帰を設計し、キーボード操作でも現在地を見失わないようにする原則。

**プロンプト例:**

```text
フィルタドロワーのキーボード動線とフォーカス可視性（Keyboard Flow & Focus Visibility）を整えてください。高コントラストなフォーカス表示を保証し、開いたときに内部へ移動し、Escapeで閉じた際にトリガーボタンへフォーカスを戻してください。
```

**タグ:** `accessibility` `keyboard-navigation` `usability`

**関連用語:** [コマンドパレット](./interaction-patterns.md#コマンドパレット-command-palette) · [コンポーネント状態マトリクス](./information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [`:focus-visible` フォーカスリング設計](../frontend/accessibility-engineering.md#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling) · [プログラム的フォーカス復元](../frontend/accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [フォーカストラップ](../frontend/accessibility-engineering.md#フォーカストラップ-focus-trap) · [アクセシブルなコンボボックスパターン](../frontend/accessibility-engineering.md#アクセシブルなコンボボックスパターン-accessible-combobox-pattern) · [タブの自動有効化と手動有効化](../frontend/accessibility-engineering.md#タブの自動有効化と手動有効化-tabs-automatic-vs-manual-activation) · [キーボードタイプアヘッド選択](../frontend/accessibility-engineering.md#キーボードタイプアヘッド選択-keyboard-type-ahead-selection) · [SPAルート遷移時のフォーカス管理と通知](../frontend/accessibility-engineering.md#spaルート遷移時のフォーカス管理と通知-spa-route-change-focus-announcement)

---

## タッチターゲットサイズ (Touch Target Sizing)

見た目のアイコンが小さくても、タップ可能なヒット領域を人間工学的な最小基準（44x44pt / 48x48dp以上）に保ち、隣接要素との余白を確保して誤タップを防ぐ設計。

**プロンプト例:**

```text
モバイルツールバーと行アクションのタッチターゲットサイズ（Touch Target Sizing）を改善してください。アイコンの見た目は20pxのまま、ヒット領域を44x44px以上、隣接間隔を8px以上に広げてしてください。
```

**タグ:** `accessibility` `mobile` `ergonomics`

**関連用語:** [サムゾーン（親指領域）エルゴノミクス](./information-architecture-and-systems.md#サムゾーン親指領域エルゴノミクス-thumb-zone-ergonomics) · [フィッツの法則](./ux-psychology.md#フィッツの法則-fittss-law) · [自動アクセシビリティテスト](../testing/boundary-and-contract-testing.md#自動アクセシビリティテスト-automated-accessibility-testing) · [アクセシブルなスライダー・マルチサム範囲パターン](../frontend/accessibility-engineering.md#アクセシブルなスライダーマルチサム範囲パターン-accessible-slider-multi-thumb-range-pattern)

---

## モーションコレオグラフィ（動きの設計） (Motion Choreography)

目的別の時間階層・自然なイージング・方向の一貫性・視差効果削減時の代替表現を体系化し、操作を邪魔せず状態変化を直感的に伝えるアニメーション設計。

**プロンプト例:**

```text
アプリのモーションコレオグラフィ（Motion Choreography）規約を定義してください。マイクロインタラクションは150ms、ドロワーやモーダルは250ms、退場は入場よりやや速くし、動きを減らす設定時は即時フェードに切り替えてください。
```

**タグ:** `animation` `design-system` `ux`

**関連用語:** [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [デザイントークン](./information-architecture-and-systems.md#デザイントークン-design-tokens) · [視差・モーション軽減対応（prefers-reduced-motion）](../frontend/accessibility-engineering.md#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation) · [GPUコンポジットアニメーション](../frontend/performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [スプリングダンパー補間](../game-dev/mechanics.md#スプリングダンパー補間-spring-damper-smoothing) · [描画状態補間（アルファブレンド）](../game-dev/physics.md#描画状態補間アルファブレンド-render-state-interpolation-alpha-blending)

---

## 密度モード（デンシティモード） (Density Modes)

スペーシングトークンを用いて「コンパクト」「標準」「ゆったり」などの表示密度を切り替え可能にし、業務効率重視とタッチ操作重視の両ニーズを満たす設計。

**プロンプト例:**

```text
課題管理ツールにスペーシングトークン駆動の密度モード（Density Modes：コンパクト／標準）を実装してください。単一の設定切替でテーブル行高・セル余白・文字スケールを整列を崩さず変更できるようにしてください。
```

**タグ:** `design-system` `layout` `personalization`

**関連用語:** [情報密度](./visual-hierarchy-and-layout.md#情報密度-information-density) · [垂直リズム](./visual-hierarchy-and-layout.md#垂直リズム-vertical-rhythm) · [デザイントークン](./information-architecture-and-systems.md#デザイントークン-design-tokens)

---

## コンテンツコレオグラフィ (Content Choreography)

ブレイクポイント間でカラムを単純に縦積みするのではなく、各画面サイズで最適なストーリーと操作優先順位になるようブロックの順序や見せ方を意図的に再構成する手法。

**プロンプト例:**

```text
商品詳細ページにコンテンツコレオグラフィ（Content Choreography）を適用してください。デスクトップでは右固定カラムに購入ボックスを置き、モバイルではレビュー群の下に埋もれないよう価格と購入バーを優先配置してください。
```

**タグ:** `responsive-design` `layout` `information-architecture`

**関連用語:** [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [ファーストビュー](./visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold)

---

## アトミックデザイン階層 (Atomic Design Hierarchy)

UIを原子（最小要素）・分子（小部品）・生体（独立セクション）・テンプレート（骨格）・ページ（実データ画面）の5段階で組み立て、再利用性と保守性を高める設計体系。

**プロンプト例:**

```text
新しいUIキットをアトミックデザイン階層（Atomic Design Hierarchy）で設計してください。BadgeやInputの原子からSearchBar分子、Header・FilterPanel生体へと組み立て、実データ入りのテンプレートで検証してください。
```

**タグ:** `design-system` `architecture` `reusability`

**関連用語:** [デザイントークン](./information-architecture-and-systems.md#デザイントークン-design-tokens) · [コンポーネント状態マトリクス](./information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [コンパウンドコンポーネント](../frontend/rendering-and-architecture.md#コンパウンドコンポーネント-compound-components) · [ヘッドレスコンポーネントパターン](../frontend/rendering-and-architecture.md#ヘッドレスコンポーネントパターン-headless-component-pattern)

---

## ヒューリスティック評価 (Heuristic Evaluation)

ニールセンの10原則（システム状態の視認性、ユーザーの主導権と自由、一貫性、エラー防止など）に照らしてUIを体系的に点検し、重大なUX課題を早期に洗い出す手法。

**プロンプト例:**

```text
このチェックアウトフローをニールセンの10原則でヒューリスティック評価（Heuristic Evaluation）してください。重大度順に上位5つの課題を挙げ、ユーザー影響と具体的なUI改善案を提示してください。
```

**タグ:** `usability` `critique` `ux`

**関連用語:** [記憶より再認](./ux-psychology.md#記憶より再認-recognition-over-recall) · [ポカヨケ（エラー防止設計）](./ux-psychology.md#ポカヨケエラー防止設計-poka-yoke-error-prevention) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state)

---

## エッジケースUIストレステスト (Edge-Case UI Stress Testing)

極端に長い名前、0件や10億件の数値、画像欠損、低速回線、長文になりやすい多言語テキストなど現実の極端データでレイアウトを検証し、理想モック外での崩れを防ぐ手法。

**プロンプト例:**

```text
チームメンバーカードにエッジケースUIストレステスト（Edge-Case UI Stress Testing）を行ってください。60文字の名前やメールの省略＋ツールチップ、画像欠損時のイニシャル代替、多言語化時の折り返し崩れがないか検証してください。
```

**タグ:** `resilience` `usability` `design-system`

**関連用語:** [コンポーネント状態マトリクス](./information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [等幅数字（タビュラー数字）](./visual-hierarchy-and-layout.md#等幅数字タビュラー数字-tabular-numerals) · [ビジュアルリグレッションテスト](../testing/boundary-and-contract-testing.md#ビジュアルリグレッションテスト-visual-regression-testing) · [Unicode・ロケール境界テスト](../testing/failure-modes-and-anti-patterns.md#unicodeロケール境界テスト-unicode-locale-edge-case-testing)

---

## アンチ・ダークパターン設計 (Anti-Dark-Pattern Design)

罪悪感を煽る文言・事前チェックされた同意欄・見つけにくい解約導線といった欺瞞的UIを排除し、透明で対等な選択肢によって長期的な信頼を築く倫理的UX設計。

**プロンプト例:**

```text
解約フローとCookie同意モーダルをアンチ・ダークパターン設計（Anti-Dark-Pattern Design）の観点で見直してください。「同意」「拒否」を対等な視覚重みにし、罪悪感を煽る表現を排し、迷わず解約できる導線にしてください。
```

**タグ:** `ethics` `trust` `ux`

**関連用語:** [UXマイクロコピー](./information-architecture-and-systems.md#uxマイクロコピー-ux-microcopy) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [美的ユーザビリティ効果](./ux-psychology.md#美的ユーザビリティ効果-aesthetic-usability-effect) · [クリックジャッキングおよびダブルクリックジャッキング対策](../security/web-and-api-defense.md#クリックジャッキングおよびダブルクリックジャッキング対策-clickjacking-doubleclickjacking-defense)

---

## ウィンドウサイズクラス（適応ブレークポイント） (Window Size Classes (Adaptive Breakpoints))

画面幅を構造的な区分（Compact <600px、Medium 600–839px、Expanded 840px+ など）に分類し、端末ごとの場当たり調整ではなくナビゲーションやマルチペイン構成全体を切り替える設計体系。

**プロンプト例:**

```text
アプリシェルをウィンドウサイズクラス（Window Size Classes）基準で再設計してください。Compact（<600px）はボトムバー＋単一ペイン、Mediumはナビゲーションレール、Expanded（840px+）は2ペインのリスト詳細表示へ切り替えてください。
```

**タグ:** `responsive-design` `layout` `design-system`

**関連用語:** [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [サポーティングペイン・レイアウト](./visual-hierarchy-and-layout.md#サポーティングペインレイアウト-supporting-pane-canonical-layout) · [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [アダプティブ・ナビゲーションレール](./information-architecture-and-systems.md#アダプティブナビゲーションレール-adaptive-navigation-rail) · [コンテナクエリ](../frontend/rendering-and-architecture.md#コンテナクエリ-container-queries) · [Resize Observer](../frontend/rendering-and-architecture.md#resize-observer)

---

## アダプティブ・ナビゲーションレール (Adaptive Navigation Rail)

中〜大画面の先端に固定されるスリムな縦型ナビゲーション帯（主要3〜7項目と任意の主要FABを配置）。モバイルのボトムバーから自然に切り替わり、サイドバーより広く作業領域を確保できる。

**プロンプト例:**

```text
タブレット・デスクトップ幅（>=600px）では下部タブバーをアダプティブ・ナビゲーションレール（Adaptive Navigation Rail）へ切り替えてください。左端にアイコン＋ラベル付き主要5項目を縦配置し、上部に新規作成ボタンを置いてください。
```

**タグ:** `navigation` `responsive-design` `layout`

**関連用語:** [ウィンドウサイズクラス（適応ブレークポイント）](./information-architecture-and-systems.md#ウィンドウサイズクラス適応ブレークポイント-window-size-classes-adaptive-breakpoints) · [ナビゲーション深度の最適化](./information-architecture-and-systems.md#ナビゲーション深度の最適化-navigation-depth-balance) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [サムゾーン（親指領域）エルゴノミクス](./information-architecture-and-systems.md#サムゾーン親指領域エルゴノミクス-thumb-zone-ergonomics) · [セマンティックランドマーク領域](../frontend/accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions) · [現在位置の明示（`aria-current`）](../frontend/accessibility-engineering.md#現在位置の明示aria-current-current-item-indication-aria-current)

---

## ステートレイヤー・オーバーレイ (State Layer Overlays)

ホバー・フォーカス・押下・ドラッグといった操作状態を、要素の前景色の一定透明度オーバーレイ（例：ホバー8%、フォーカス／押下10%）で統一表現し、どの背景色でも一貫したコントラストを保つ仕組み。

**プロンプト例:**

```text
すべてのボタン・リスト行・チップにステートレイヤー・オーバーレイ（State Layer Overlays）を導入してください。個別のホバー色指定をやめ、currentColorの透過重ね（hover 8%、focus/active 10%、drag 16%）で統一してください。
```

**タグ:** `design-system` `interaction` `color`

**関連用語:** [コンポーネント状態マトリクス](./information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [デザイントークン](./information-architecture-and-systems.md#デザイントークン-design-tokens) · [トーナルエレベーションとサーフェスコンテナ役割](./visual-hierarchy-and-layout.md#トーナルエレベーションとサーフェスコンテナ役割-tonal-elevation-surface-container-roles) · [キーボード動線とフォーカス可視性](./information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [`:focus-visible` フォーカスリング設計](../frontend/accessibility-engineering.md#focus-visible-フォーカスリング設計-focus-visible-focus-ring-styling) · [強制カラー・ハイコントラストモード対応](../frontend/accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support)

---

## ダイナミックカラーとトーナルパレット (Dynamic Color & Tonal Palettes)

単一のブランドまたはユーザーのシードカラーから0〜100の明度階調パレットを自動生成し、ライト／ダーク双方の役割トークンへ割り当ててアクセシブルなコントラストを自動保証する設計。

**プロンプト例:**

```text
ワークスペースのテーマ機能にダイナミックカラーとトーナルパレット（Dynamic Color & Tonal Palettes）を導入してください。シードカラーから明度階調を生成し、primaryやonPrimaryContainerを割り当ててWCAG AA準拠を自動担保してください。
```

**タグ:** `design-system` `color` `accessibility`

**関連用語:** [セマンティックカラーシステム](./visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [デザイントークン](./information-architecture-and-systems.md#デザイントークン-design-tokens) · [トーナルエレベーションとサーフェスコンテナ役割](./visual-hierarchy-and-layout.md#トーナルエレベーションとサーフェスコンテナ役割-tonal-elevation-surface-container-roles) · [色に依存しないシグニファイア](./information-architecture-and-systems.md#色に依存しないシグニファイア-color-independent-signifiers) · [強制カラー・ハイコントラストモード対応](../frontend/accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support) · [テーマ・認証フリッカー（クライアント専用ハイドレーション閃光）](../frontend/failure-modes-and-anti-patterns.md#テーマ認証フリッカークライアント専用ハイドレーション閃光-theme-auth-flicker-client-only-hydration-flash)

---

## セマンティック触覚フィードバック（ハプティクス） (Semantic Haptic Feedback)

選択スナップ、トグル切替、しきい値到達、エラー警告といった重要なタッチ操作に、意味ごとに区別された控えめな振動パターンを対応させ、過度な刺激を避けつつ手応えを高める設計。

**プロンプト例:**

```text
モバイルのタイマーと決済UIにセマンティック触覚フィードバック（Semantic Haptic Feedback）を組み込んでください。ピッカーの目盛り通過時は軽い選択振動、プルリフレッシュ到達時は中衝撃、入力エラー時は警告パターンを鳴らしてください。
```

**タグ:** `mobile` `ergonomics` `feedback`

**関連用語:** [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [タッチターゲットサイズ](./information-architecture-and-systems.md#タッチターゲットサイズ-touch-target-sizing)
