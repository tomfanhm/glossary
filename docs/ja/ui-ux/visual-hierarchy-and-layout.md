---
title: "視覚的階層とレイアウト"
domain: ui-ux
topic: visual-hierarchy-and-layout
lang: ja
tags:
  - ui-ux
  - visual-hierarchy-and-layout
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ui-ux/visual-hierarchy-and-layout.md) | [繁體中文](../../zh-Hant/ui-ux/visual-hierarchy-and-layout.md) | **日本語**

# 視覚的階層とレイアウト

> **UI / UX** — 技術に依存しない視覚構成・タイポグラフィのリズム・空間レイアウトの原則。画面を明快でスキャンしやすい設計へ導く。

## このページの用語

- [視覚的階層 (Visual Hierarchy)](#視覚的階層-visual-hierarchy)
- [F字型・Z字型スキャンパターン (F-Pattern & Z-Pattern Scanning)](#f字型z字型スキャンパターン-f-pattern-z-pattern-scanning)
- [ファーストビュー (Above the Fold)](#ファーストビュー-above-the-fold)
- [光学的整列 (Optical Alignment)](#光学的整列-optical-alignment)
- [モジュラータイプスケール (Modular Type Scale)](#モジュラータイプスケール-modular-type-scale)
- [垂直リズム (Vertical Rhythm)](#垂直リズム-vertical-rhythm)
- [ネガティブスペース（余白設計） (Negative Space)](#ネガティブスペース余白設計-negative-space)
- [情報密度 (Information Density)](#情報密度-information-density)
- [フォーカルポイント (Focal Point)](#フォーカルポイント-focal-point)
- [エレベーション階層 (Elevation Hierarchy)](#エレベーション階層-elevation-hierarchy)
- [スクイントテスト（細目テスト） (Squint Test)](#スクイントテスト細目テスト-squint-test)
- [図と地の分離 (Figure-Ground Separation)](#図と地の分離-figure-ground-separation)
- [セマンティックカラーシステム (Semantic Color System)](#セマンティックカラーシステム-semantic-color-system)
- [等幅数字（タビュラー数字） (Tabular Numerals)](#等幅数字タビュラー数字-tabular-numerals)
- [最適な行長（メジャー） (Optimal Line Length (Measure))](#最適な行長メジャー-optimal-line-length-measure)
- [弁当グリッド (Bento Grid)](#弁当グリッド-bento-grid)
- [非対称バランス (Asymmetric Balance)](#非対称バランス-asymmetric-balance)
- [UIクロームの最小化 (UI Chrome Minimization)](#uiクロームの最小化-ui-chrome-minimization)
- [コンテンツ優先度リフロー (Content Priority Reflow)](#コンテンツ優先度リフロー-content-priority-reflow)
- [トーナルエレベーションとサーフェスコンテナ役割 (Tonal Elevation & Surface Container Roles)](#トーナルエレベーションとサーフェスコンテナ役割-tonal-elevation-surface-container-roles)
- [セーフエリアインセット (Safe Area Insets)](#セーフエリアインセット-safe-area-insets)
- [ダイナミックタイプとリフロースケーリング (Dynamic Type & Reflow Scaling)](#ダイナミックタイプとリフロースケーリング-dynamic-type-reflow-scaling)
- [半透明マテリアルとバイブランシー (Translucent Materials & Vibrancy)](#半透明マテリアルとバイブランシー-translucent-materials-vibrancy)
- [サポーティングペイン・レイアウト (Supporting Pane Canonical Layout)](#サポーティングペインレイアウト-supporting-pane-canonical-layout)

---

## 視覚的階層 (Visual Hierarchy)

サイズ・コントラスト・ウェイト・配置を意図的に設計し、最重要情報から補足情報へとユーザーの視線を自然な順序で誘導する原則。

**プロンプト例:**

```text
料金カードの視覚的階層（Visual Hierarchy）を明確にしてください。月額料金を最も目立たせ、請求周期ラベルは控えめにし、プライマリCTAを補助リンクより高いコントラストにしてください。
```

**タグ:** `visual-design` `layout` `typography`

**関連用語:** [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point) · [スクイントテスト（細目テスト）](./visual-hierarchy-and-layout.md#スクイントテスト細目テスト-squint-test) · [モジュラータイプスケール](./visual-hierarchy-and-layout.md#モジュラータイプスケール-modular-type-scale)

---

## F字型・Z字型スキャンパターン (F-Pattern & Z-Pattern Scanning)

情報量の多いページは左揃えの見出し中心のF字型、余白の多いランディングページは主要CTAへ視線を導くZ字型に合わせて配置するレイアウト手法。

**プロンプト例:**

```text
SaaSのヒーローセクションをZ字型スキャンパターン（Z-Pattern Scanning）で再構成してください。左上にロゴ、右上にログイン・CTA、中央に価値訴求コピー、右下にメインの登録ボタンを配置してください。
```

**タグ:** `visual-design` `layout` `reading-behavior`

**関連用語:** [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [ファーストビュー](./visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point)

---

## ファーストビュー (Above the Fold)

スクロールせずに最初に視界に入る領域。情報を詰め込みすぎず、製品の価値提案と次のアクションを明確に伝えることが重要。

**プロンプト例:**

```text
1280x720のデスクトップ画面で、見出し・短いサブコピー・プライマリCTA・製品プレビューがすべてファーストビュー（Above the Fold）に無理なく収まるよう余白を調整してください。
```

**タグ:** `visual-design` `layout` `conversion`

**関連用語:** [F字型・Z字型スキャンパターン](./visual-hierarchy-and-layout.md#f字型z字型スキャンパターン-f-pattern-z-pattern-scanning) · [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point) · [UIクロームの最小化](./visual-hierarchy-and-layout.md#uiクロームの最小化-ui-chrome-minimization) · [レスポンシブ＆優先度付き画像読み込み](../frontend/performance.md#レスポンシブ優先度付き画像読み込み-responsive-priority-image-loading) · [LCPサブパート分解最適化](../frontend/performance.md#lcpサブパート分解最適化-lcp-sub-parts-breakdown) · [クリティカルレンダリングパスとレンダリングブロック制御](../frontend/rendering-and-architecture.md#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control)

---

## 光学的整列 (Optical Alignment)

再生アイコンの三角形や丸みのある文字など非対称な形状を、数値上の中央ではなく人間の目に自然に見える位置へわずかに補正する手法。

**プロンプト例:**

```text
円形の動画再生ボタンに光学的整列（Optical Alignment）を適用し、右向き三角形アイコンを右へ2pxずらして視覚的に中央に見えるよう調整してください。
```

**タグ:** `visual-design` `precision` `iconography`

**関連用語:** [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [垂直リズム](./visual-hierarchy-and-layout.md#垂直リズム-vertical-rhythm)

---

## モジュラータイプスケール (Modular Type Scale)

場当たり的なフォントサイズ指定を避け、1.25（長三度）などの一定の比率から見出しと本文のサイズ体系を導き出すタイポグラフィ設計手法。

**プロンプト例:**

```text
バラバラな見出しサイズを、本文16pxを基準とした比率1.25のモジュラータイプスケール（Modular Type Scale）に統一し、見出しはタイトな行間、本文はゆとりのある行間にしてください。
```

**タグ:** `typography` `visual-design` `design-system`

**関連用語:** [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [垂直リズム](./visual-hierarchy-and-layout.md#垂直リズム-vertical-rhythm) · [最適な行長（メジャー）](./visual-hierarchy-and-layout.md#最適な行長メジャー-optimal-line-length-measure)

---

## 垂直リズム (Vertical Rhythm)

行高・要素高・上下マージンを4pxや8pxといった基本グリッド単位の倍数に揃えることで、画面全体に心地よい秩序と安定感をもたらす設計手法。

**プロンプト例:**

```text
設定画面全体に8pxの垂直リズム（Vertical Rhythm）を適用し、セクション間余白・フォーム項目間隔・カードパディングをすべて4px/8pxの倍数に揃えてください。
```

**タグ:** `layout` `typography` `spacing`

**関連用語:** [モジュラータイプスケール](./visual-hierarchy-and-layout.md#モジュラータイプスケール-modular-type-scale) · [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space) · [光学的整列](./visual-hierarchy-and-layout.md#光学的整列-optical-alignment)

---

## ネガティブスペース（余白設計） (Negative Space)

要素の周囲や間に意図的な余白を設けることで、過剰な枠線や区切り線を使わずにグルーピングと視線誘導を実現する手法。

**プロンプト例:**

```text
ダッシュボードのカード間にある冗長な灰色の枠線を減らし、24pxの内側パディングと32pxのセクション間隔という十分なネガティブスペース（Negative Space）で自然に区切ってください。
```

**タグ:** `visual-design` `layout` `spacing`

**関連用語:** [垂直リズム](./visual-hierarchy-and-layout.md#垂直リズム-vertical-rhythm) · [情報密度](./visual-hierarchy-and-layout.md#情報密度-information-density) · [UIクロームの最小化](./visual-hierarchy-and-layout.md#uiクロームの最小化-ui-chrome-minimization)

---

## 情報密度 (Information Density)

用途に応じてデータ量と余白の比率を調整する設計判断。業務ダッシュボードはコンパクトで一覧性を高め、記事やLPはゆとりを持たせる。

**プロンプト例:**

```text
運用担当者向けに注文管理テーブルの情報密度（Information Density）を高めてください。行高を36pxに詰め、ステータスバッジをインライン配置し、横スクロールなしで主要指標を見渡せるようにしてください。
```

**タグ:** `layout` `dashboards` `usability`

**関連用語:** [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space) · [等幅数字（タビュラー数字）](./visual-hierarchy-and-layout.md#等幅数字タビュラー数字-tabular-numerals) · [弁当グリッド](./visual-hierarchy-and-layout.md#弁当グリッド-bento-grid)

---

## フォーカルポイント (Focal Point)

画面やカードごとに最も注目を集める一点を明確に定め、複数のボタンやバナーが視線を奪い合う状態を防ぐ原則。

**プロンプト例:**

```text
チェックアウト概要に明確なフォーカルポイント（Focal Point）を設けてください。「クーポン適用」と「買い物を続ける」は控えめなスタイルに下げ、「注文を確定」ボタンだけに塗りつぶしのアクセントを与えてください。
```

**タグ:** `visual-design` `hierarchy` `conversion`

**関連用語:** [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [スクイントテスト（細目テスト）](./visual-hierarchy-and-layout.md#スクイントテスト細目テスト-squint-test) · [ファーストビュー](./visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold)

---

## エレベーション階層 (Elevation Hierarchy)

背景の明度差・繊細な境界線・影の強さを段階的に使い分け、キャンバス・カード・ポップオーバー・モーダルの前後関係を直感的に示す設計体系。

**プロンプト例:**

```text
ライト／ダーク両モードで4段階のエレベーション階層（Elevation Hierarchy）を定義してください。レベル0を背景、レベル1をカード、レベル2をポップオーバー、レベル3をバックドロップ付きモーダルにしてください。
```

**タグ:** `visual-design` `depth` `surfaces`

**関連用語:** [図と地の分離](./visual-hierarchy-and-layout.md#図と地の分離-figure-ground-separation) · [セマンティックカラーシステム](./visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [スタッキングコンテキスト隔離](../frontend/rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [ネイティブPopover・`<dialog>` トップレイヤー](../frontend/accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer)

---

## スクイントテスト（細目テスト） (Squint Test)

画面をぼかして見たときに細かい文字が見えなくても、主要CTA・セクション境界・グルーピングが一目で判別できるかを検証するレビュー手法。

**プロンプト例:**

```text
このダッシュボードをスクイントテスト（Squint Test）の観点で見直してください。セクション見出しを強め、カードと背景のコントラストを整え、細部を省いても主要アクションが際立つようにしてください。
```

**タグ:** `visual-design` `critique` `hierarchy`

**関連用語:** [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point) · [図と地の分離](./visual-hierarchy-and-layout.md#図と地の分離-figure-ground-separation)

---

## 図と地の分離 (Figure-Ground Separation)

背景キャンバス（地）と前面のカードやモーダルなどの操作対象（図）を明度差やコントラストで明確に分け、空間の把握を容易にする原則。

**プロンプト例:**

```text
ワークスペース画面の図と地の分離（Figure-Ground Separation）を強化してください。背景キャンバスを淡いニュートラルグレーにし、操作可能なカードは純白の表面と1pxの細い枠線で際立たせてください。
```

**タグ:** `visual-design` `gestalt` `contrast`

**関連用語:** [エレベーション階層](./visual-hierarchy-and-layout.md#エレベーション階層-elevation-hierarchy) · [セマンティックカラーシステム](./visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [スクイントテスト（細目テスト）](./visual-hierarchy-and-layout.md#スクイントテスト細目テスト-squint-test)

---

## セマンティックカラーシステム (Semantic Color System)

具体的な色名ではなく「背景」「補助テキスト」「アクセント」「警告」「破壊的操作」など機能的役割で色を定義し、一貫性とテーマ切替を保つ手法。

**プロンプト例:**

```text
ハードコードされた色指定をセマンティックカラーシステム（Semantic Color System）へ移行してください。canvas・surface・border-subtle・text-primary・text-muted・accent・destructive の役割トークンでダークモード切替に対応させてください。
```

**タグ:** `visual-design` `color` `design-system`

**関連用語:** [エレベーション階層](./visual-hierarchy-and-layout.md#エレベーション階層-elevation-hierarchy) · [図と地の分離](./visual-hierarchy-and-layout.md#図と地の分離-figure-ground-separation) · [強制カラー・ハイコントラストモード対応](../frontend/accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support)

---

## 等幅数字（タビュラー数字） (Tabular Numerals)

すべての数字を同じ幅で描画することで、テーブルの金額や日時、リアルタイム更新されるカウンターの桁を縦に揃え、更新時のガタつきを防ぐ手法。

**プロンプト例:**

```text
財務ダッシュボードの数値列・KPIカウンター・タイマーに等幅数字（Tabular Numerals）を適用し、小数点の位置を縦に揃えて更新時の横ブレを防いでください。
```

**タグ:** `typography` `data-visualization` `tables`

**関連用語:** [情報密度](./visual-hierarchy-and-layout.md#情報密度-information-density) · [モジュラータイプスケール](./visual-hierarchy-and-layout.md#モジュラータイプスケール-modular-type-scale)

---

## 最適な行長（メジャー） (Optimal Line Length (Measure))

本文テキストを1行あたり欧文45〜75文字（和文30〜40文字前後）に収め、改行時の視線移動による読み疲れや行の見失いを防ぐ組版原則。

**プロンプト例:**

```text
ドキュメント記事の本文に最適な行長（Optimal Line Length / 約65ch）を設定しつつ、幅広のコードブロックやデータテーブルだけはコンテンツカラム全幅に広げられるようにしてください。
```

**タグ:** `typography` `readability` `layout`

**関連用語:** [モジュラータイプスケール](./visual-hierarchy-and-layout.md#モジュラータイプスケール-modular-type-scale) · [垂直リズム](./visual-hierarchy-and-layout.md#垂直リズム-vertical-rhythm) · [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space)

---

## 弁当グリッド (Bento Grid)

日本の弁当箱のように異なるサイズの独立したカードを組み合わせ、機能紹介・指標・ビジュアルを整理して一望しやすくするモジュラーレイアウト。

**プロンプト例:**

```text
製品概要セクションをレスポンシブな弁当グリッド（Bento Grid）で再設計してください。左に2x2の主要機能カード、右にコンパクトな指標・連携・ライブステータスのタイルを配置してください。
```

**タグ:** `layout` `visual-design` `dashboards`

**関連用語:** [情報密度](./visual-hierarchy-and-layout.md#情報密度-information-density) · [非対称バランス](./visual-hierarchy-and-layout.md#非対称バランス-asymmetric-balance) · [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space) · [コンテナクエリ](../frontend/rendering-and-architecture.md#コンテナクエリ-container-queries)

---

## 非対称バランス (Asymmetric Balance)

機械的な左右対称に頼らず、大きなビジュアルや見出しの重みを余白と軽やかなテキスト群で釣り合わせ、洗練された動きのある構図を作る原則。

**プロンプト例:**

```text
ケーススタディのヘッダーに非対称バランス（Asymmetric Balance）を取り入れてください。左4カラムに見出しとメタ情報をまとめ、右8カラムの大きなビジュアルと視覚的な重みを釣り合わせてください。
```

**タグ:** `visual-design` `layout` `composition`

**関連用語:** [弁当グリッド](./visual-hierarchy-and-layout.md#弁当グリッド-bento-grid) · [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space) · [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point)

---

## UIクロームの最小化 (UI Chrome Minimization)

冗長なツールバー・装飾的な枠線・過剰なパネル囲みを削ぎ落とし、ユーザー自身のコンテンツやデータが画面の主役になるようにする設計方針。

**プロンプト例:**

```text
ノート編集画面でUIクロームの最小化（UI Chrome Minimization）を行ってください。補助的な書式ツールはスラッシュメニューに収め、入れ子の枠線を減らして本文に集中できる空間にしてください。
```

**タグ:** `visual-design` `layout` `clarity`

**関連用語:** [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space) · [ファーストビュー](./visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [コンテキストツールバー](./interaction-patterns.md#コンテキストツールバー-contextual-toolbar)

---

## コンテンツ優先度リフロー (Content Priority Reflow)

画面幅が狭くなる際にデスクトップ版を単に縮小するのではなく、どの情報や操作を残し、どれを折りたたみ・ドロワー化・非表示にするかを優先順位で設計する手法。

**プロンプト例:**

```text
分析テーブルのコンテンツ優先度リフロー（Content Priority Reflow）を設計してください。モバイルでは項目名と主要KPIを残し、補助列は行展開詳細へ移し、フィルタはボトムシートに収納してください。
```

**タグ:** `layout` `responsive-design` `mobile`

**関連用語:** [情報密度](./visual-hierarchy-and-layout.md#情報密度-information-density) · [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [ファーストビュー](./visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [コンテナクエリ](../frontend/rendering-and-architecture.md#コンテナクエリ-container-queries)

---

## トーナルエレベーションとサーフェスコンテナ役割 (Tonal Elevation & Surface Container Roles)

ドロップシャドウだけに頼らず、段階的なサーフェス色調トークン（最低〜最高コンテナ層）で奥行きと包含関係を表現する手法。影が見えにくくなるダークモードで特に威力を発揮する。

**プロンプト例:**

```text
ダークモードのダッシュボードをトーナルエレベーション（Tonal Elevation）で整理してください。背景キャンバスをsurfaceContainerLowest、カードをsurfaceContainer、アクティブなドロワーをsurfaceContainerHighに割り当て、過剰な影を廃してください。
```

**タグ:** `visual-design` `color` `design-system`

**関連用語:** [エレベーション階層](./visual-hierarchy-and-layout.md#エレベーション階層-elevation-hierarchy) · [セマンティックカラーシステム](./visual-hierarchy-and-layout.md#セマンティックカラーシステム-semantic-color-system) · [デザイントークン](./information-architecture-and-systems.md#デザイントークン-design-tokens) · [図と地の分離](./visual-hierarchy-and-layout.md#図と地の分離-figure-ground-separation) · [スタッキングコンテキスト隔離](../frontend/rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [強制カラー・ハイコントラストモード対応](../frontend/accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support)

---

## セーフエリアインセット (Safe Area Insets)

ノッチ・角丸・ホームインジケータなどのハードウェアやOS領域を避けて操作要素と本文を保護しつつ、背景やスクロール領域は画面端まで広げるレイアウト設計。

**プロンプト例:**

```text
モバイル決済画面の固定フッターとヘッダーにセーフエリアインセット（Safe Area Insets）を適用してください。背景は端まで広げつつ、CTAボタンにenv(safe-area-inset-bottom)の余白を確保してホームバーとの重なりを防いでください。
```

**タグ:** `layout` `mobile` `ergonomics`

**関連用語:** [サムゾーン（親指領域）エルゴノミクス](./information-architecture-and-systems.md#サムゾーン親指領域エルゴノミクス-thumb-zone-ergonomics) · [固定ヘッダー・スティッキー要素による遮蔽](./failure-modes-and-anti-patterns.md#固定ヘッダースティッキー要素による遮蔽-sticky-fixed-chrome-obstruction) · [モバイルビューポート高さの罠（`100vh` vs `100dvh`）](../frontend/failure-modes-and-anti-patterns.md#モバイルビューポート高さの罠100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh)

---

## ダイナミックタイプとリフロースケーリング (Dynamic Type & Reflow Scaling)

OSやブラウザのユーザー文字サイズ設定に合わせて文字とコンテナを柔軟に拡大縮小させ、200%拡大時でも見切れや重なりを起こさず横並びから縦積みへ自動リフローさせる設計。

**プロンプト例:**

```text
アカウント設定行をダイナミックタイプ（Dynamic Type Scaling）に対応させてください。remベースの文字スケールと単位なしline-heightを用い、文字倍率が150%を超えたら横並びのキー・値ペアを縦積みに切り替えてください。
```

**タグ:** `typography` `accessibility` `responsive-design`

**関連用語:** [モジュラータイプスケール](./visual-hierarchy-and-layout.md#モジュラータイプスケール-modular-type-scale) · [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [エッジケースUIストレステスト](./information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [最適な行長（メジャー）](./visual-hierarchy-and-layout.md#最適な行長メジャー-optimal-line-length-measure) · [物理CSSと翻訳テキスト膨張によるレイアウト崩れ（i18n/RTLエッジケース）](../frontend/failure-modes-and-anti-patterns.md#物理cssと翻訳テキスト膨張によるレイアウト崩れi18nrtlエッジケース-physical-css-text-expansion-breakage-i18nrtl-edge-case) · [コンテナクエリ](../frontend/rendering-and-architecture.md#コンテナクエリ-container-queries)

---

## 半透明マテリアルとバイブランシー (Translucent Materials & Vibrancy)

スクロールする背景の上にぼかし入り半透明サーフェスとコントラスト適応型の前景を重ねて空間文脈と奥行きを保つ設計。透明度を下げる設定時には不透明サーフェスへフォールバックする。

**プロンプト例:**

```text
フローティングツールバーに半透明マテリアルとバイブランシー（Translucent Materials & Vibrancy）を適用してください。フロストガラスの背景ぼかしと高コントラストな前景トークンを使い、prefers-reduced-transparency有効時は不透明背景へフォールバックしてください。
```

**タグ:** `visual-design` `depth` `accessibility`

**関連用語:** [図と地の分離](./visual-hierarchy-and-layout.md#図と地の分離-figure-ground-separation) · [エレベーション階層](./visual-hierarchy-and-layout.md#エレベーション階層-elevation-hierarchy) · [UIクロームの最小化](./visual-hierarchy-and-layout.md#uiクロームの最小化-ui-chrome-minimization) · [強制カラー・ハイコントラストモード対応](../frontend/accessibility-engineering.md#強制カラーハイコントラストモード対応-forced-colors-high-contrast-support)

---

## サポーティングペイン・レイアウト (Supporting Pane Canonical Layout)

広い画面の約3分の2を主要ワークスペース、約3分の1を補助ペイン（コメント・インスペクタ・アウトライン）に割り当て、狭い画面では開閉可能なシートへ折りたたむ標準レイアウト。

**プロンプト例:**

```text
ドキュメントエディタをサポーティングペイン・レイアウト（Supporting Pane Layout）で構成してください。広画面では本文70%・コメント／インスペクタ30%に配分し、840px未満では補助ペインを切替式ボトムシートに収めてください。
```

**タグ:** `layout` `responsive-design` `information-architecture`

**関連用語:** [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [情報密度](./visual-hierarchy-and-layout.md#情報密度-information-density) · [コンテナクエリ](../frontend/rendering-and-architecture.md#コンテナクエリ-container-queries) · [セマンティックランドマーク領域](../frontend/accessibility-engineering.md#セマンティックランドマーク領域-semantic-landmark-regions)
