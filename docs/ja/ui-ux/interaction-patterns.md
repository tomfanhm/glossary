---
title: "インタラクションパターン"
domain: ui-ux
topic: interaction-patterns
lang: ja
tags:
  - ui-ux
  - interaction-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ui-ux/interaction-patterns.md) | [繁體中文](../../zh-Hant/ui-ux/interaction-patterns.md) | **日本語**

# インタラクションパターン

> **UI / UX** — インターフェースを明確で応答性が高く、直感的にするための高レバレッジなUI/UXインタラクションパターン。

## このページの用語

- [段階的開示 (Progressive Disclosure)](#段階的開示-progressive-disclosure)
- [エンプティステート (Empty State)](#エンプティステート-empty-state)
- [スケルトンスクリーン (Skeleton Screen)](#スケルトンスクリーン-skeleton-screen)
- [アフォーダンス (Affordance)](#アフォーダンス-affordance)
- [マイクロインタラクション (Micro-interaction)](#マイクロインタラクション-micro-interaction)
- [コマンドパレット (Command Palette)](#コマンドパレット-command-palette)
- [インライン編集 (Inline Editing)](#インライン編集-inline-editing)
- [コンテキストツールバー (Contextual Toolbar)](#コンテキストツールバー-contextual-toolbar)
- [破壊的操作の確認 (Destructive Confirmation)](#破壊的操作の確認-destructive-confirmation)
- [取り消し可能なアクション (Undoable Action)](#取り消し可能なアクション-undoable-action)
- [直接操作 (Direct Manipulation)](#直接操作-direct-manipulation)
- [スマートデフォルト (Smart Defaults)](#スマートデフォルト-smart-defaults)
- [ファセット検索 (Faceted Search)](#ファセット検索-faceted-search)
- [一括操作 (Bulk Actions)](#一括操作-bulk-actions)
- [コンテキストオンボーディング (Contextual Onboarding)](#コンテキストオンボーディング-contextual-onboarding)
- [ステータス表示付き自動保存 (Autosave with Status Indicator)](#ステータス表示付き自動保存-autosave-with-status-indicator)
- [マスター詳細パターン (Master-Detail Pattern)](#マスター詳細パターン-master-detail-pattern)
- [インラインバリデーション (Inline Validation)](#インラインバリデーション-inline-validation)
- [アクション可能なエラー状態 (Actionable Error State)](#アクション可能なエラー状態-actionable-error-state)
- [空間的連続性 (Spatial Continuity)](#空間的連続性-spatial-continuity)
- [シートディテント（可変高さボトムシート） (Sheet Detents (Resizable Bottom Sheets))](#シートディテント可変高さボトムシート-sheet-detents-resizable-bottom-sheets)
- [コンテナトランスフォーム遷移 (Container Transform Transition)](#コンテナトランスフォーム遷移-container-transform-transition)
- [共有軸トランジション（Shared Axis） (Shared Axis Transition)](#共有軸トランジションshared-axis-shared-axis-transition)
- [予測型バックナビゲーション (Predictive Back Navigation)](#予測型バックナビゲーション-predictive-back-navigation)
- [スプリングローディング操作 (Spring-Loaded Navigation Targets)](#スプリングローディング操作-spring-loaded-navigation-targets)
- [コンテキスト型パーミッション・プライミング (Contextual Permission Priming)](#コンテキスト型パーミッションプライミング-contextual-permission-priming)

---

## 段階的開示 (Progressive Disclosure)

最初は必要最小限の選択肢だけを表示し、詳細や高度な設定はユーザーの操作に応じて展開することで認知負荷を下げる手法。

**プロンプト例:**

```text
設定フォームを段階的開示（Progressive Disclosure）でリファクタリングしてください。デフォルトでは基本の3項目のみを表示し、高度なオプションは折りたたみ可能な「詳細設定」セクションに収めてください。
```

**タグ:** `ux` `information-architecture` `forms`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [スマートデフォルト](./interaction-patterns.md#スマートデフォルト-smart-defaults) · [開閉・アコーディオンのセマンティクス](../frontend/accessibility-engineering.md#開閉アコーディオンのセマンティクス-disclosure-accordion-semantics) · [段階的ツール開示（Progressive Tool Disclosure）](../ai-engineering/agent-workflows.md#段階的ツール開示progressive-tool-disclosure-progressive-tool-disclosure) · [タブの自動有効化と手動有効化](../frontend/accessibility-engineering.md#タブの自動有効化と手動有効化-tabs-automatic-vs-manual-activation) · [アクセシブルなツリービュー・ツリーグリッドパターン](../frontend/accessibility-engineering.md#アクセシブルなツリービューツリーグリッドパターン-accessible-tree-view-treegrid-pattern) · [インタラクション時インポート（Import on Interaction）](../frontend/performance.md#インタラクション時インポートimport-on-interaction-import-on-interaction) · [ジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval）](../ai-engineering/rag-and-retrieval.md#ジャストインタイムコンテキスト取得just-in-time-context-retrieval-just-in-time-context-retrieval)

---

## エンプティステート (Empty State)

リストやダッシュボード、検索結果にデータがまだないときに表示する画面で、状況の説明と次のアクションへの導線を提供する。

**プロンプト例:**

```text
プロジェクト一覧にエンプティステート（Empty State）を追加してください。項目が0件のときに簡潔な説明、控えめなアイコン、そして「プロジェクトを作成」のプライマリCTAボタンを表示してください。
```

**タグ:** `ux` `onboarding` `feedback`

**関連用語:** [スケルトンスクリーン](./interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [コンテキストオンボーディング](./interaction-patterns.md#コンテキストオンボーディング-contextual-onboarding)

---

## スケルトンスクリーン (Skeleton Screen)

コンテンツ読み込み中に最終レイアウトを模したプレースホルダーを表示し、体感待ち時間とレイアウトシフトを抑えるパターン。

**プロンプト例:**

```text
ユーザープロフィール画面の全画面ローディングスピナーをスケルトンスクリーン（Skeleton Screen）に置き換えてください。アバター、ヘッダー、3カラムカードのレイアウトに合わせてください。
```

**タグ:** `ux` `loading` `perceived-performance`

**関連用語:** [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [CLS（累積レイアウトシフト）対策](../frontend/performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [Suspense境界](../frontend/rendering-and-architecture.md#suspense境界-suspense-boundary) · [アクセシブルな無限フィードパターン（`role="feed"`）](../frontend/accessibility-engineering.md#アクセシブルな無限フィードパターンrolefeed-accessible-infinite-feed-pattern-rolefeed) · [サードパーティファサードパターン](../frontend/performance.md#サードパーティファサードパターン-third-party-facade-pattern)

---

## アフォーダンス (Affordance)

要素の見た目や振る舞いによって「押せる」「ドラッグできる」などの操作可能性を直感的に伝える視覚的手がかり。

**プロンプト例:**

```text
ドラッグ可能なカンバンカードのアフォーダンス（Affordance）を改善してください。控えめなグリップアイコン、ホバー時の浮き上がり表現、grabカーソルを追加して並べ替え可能であることを明確にしてください。
```

**タグ:** `ux` `visual-design` `usability`

**関連用語:** [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation)

---

## マイクロインタラクション (Micro-interaction)

スイッチの切り替えやコピー操作など単一のアクションに対する小さなアニメーションやフィードバックで、操作が受け付けられたことを即座に伝える。

**プロンプト例:**

```text
「APIキーをコピー」ボタンに控えめなマイクロインタラクション（Micro-interaction）を追加してください。クリック時にコピーアイコンをチェックマークへ切り替え、1.5秒間「コピーしました」ツールチップを表示してください。
```

**タグ:** `ux` `animation` `feedback`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [GPUコンポジットアニメーション](../frontend/performance.md#gpuコンポジットアニメーション-gpu-composited-animations) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api) · [ヒットストップ](../game-dev/mechanics.md#ヒットストップ-hitstop)

---

## コマンドパレット (Command Palette)

Cmd+K / Ctrl+K などのショートカットで呼び出せる汎用検索・アクションランチャーで、マウスを使わずに画面遷移や操作を高速に行える。

**プロンプト例:**

```text
ナビゲーション先、最近のドキュメント、クイックアクションをあいまい検索できる Cmd+K コマンドパレット（Command Palette）を設計してください。矢印キー操作とショートカット表記も含めてください。
```

**タグ:** `ux` `keyboard-navigation` `productivity`

**関連用語:** [ファセット検索](./interaction-patterns.md#ファセット検索-faceted-search) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [スコープ制御されたキーボードショートカット](../frontend/accessibility-engineering.md#スコープ制御されたキーボードショートカット-scoped-keyboard-shortcuts) · [`aria-activedescendant` 仮想フォーカス](../frontend/accessibility-engineering.md#aria-activedescendant-仮想フォーカス-aria-activedescendant-virtual-focus)

---

## インライン編集 (Inline Editing)

別の編集画面やモーダルを開かずに、閲覧しているその場でテキストや値を直接クリックして編集できるインタラクションパターン。

**プロンプト例:**

```text
タスク詳細画面のタイトルと期限日にインライン編集（Inline Editing）を導入してください。クリックで入力状態になり、Enterで確定、Escapeでキャンセルできるようにしてください。
```

**タグ:** `ux` `forms` `productivity`

**関連用語:** [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [ステータス表示付き自動保存](./interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator) · [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [IME変換中エッジケース（`isComposing`）](../frontend/failure-modes-and-anti-patterns.md#ime変換中エッジケースiscomposing-ime-composition-edge-case-iscomposing)

---

## コンテキストツールバー (Contextual Toolbar)

テキストや要素を選択したときだけ選択範囲の近くに浮き上がり、未選択時には消えることで作業領域をすっきり保つツールバー。

**プロンプト例:**

```text
リッチテキストエディタでテキスト選択時に上部へ表示されるコンテキストツールバー（Contextual Toolbar）を追加してください。太字、斜体、リンク、コメント操作を配置し、画面端で見切れないよう調整してください。
```

**タグ:** `ux` `editing` `progressive-disclosure`

**関連用語:** [一括操作](./interaction-patterns.md#一括操作-bulk-actions) · [インライン編集](./interaction-patterns.md#インライン編集-inline-editing) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [アクセシブルなメニューボタンパターン](../frontend/accessibility-engineering.md#アクセシブルなメニューボタンパターン-accessible-menu-button-menubar-pattern)

---

## 破壊的操作の確認 (Destructive Confirmation)

取り消し不可能な重大操作に対して、リソース名の入力や長押しなどの意図的な摩擦を設け、反射的な誤操作を防ぐパターン。

**プロンプト例:**

```text
ワークスペース削除に破壊的操作の確認（Destructive Confirmation）を実装してください。ワークスペースのスラッグを入力するまで赤い「削除」ボタンを無効にし、完全に失われるデータ内容を明示してください。
```

**タグ:** `ux` `safety` `friction`

**関連用語:** [取り消し可能なアクション](./interaction-patterns.md#取り消し可能なアクション-undoable-action) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [ステップアップ認証](../security/authentication-and-access-control.md#ステップアップ認証-step-up-authentication) · [ヒューマン・イン・ザ・ループ（HITL）承認ゲート](../ai-engineering/agent-workflows.md#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval) · [アラートダイアログと通常モーダルの使い分け](../frontend/accessibility-engineering.md#アラートダイアログと通常モーダルの使い分け-alert-dialog-vs-standard-modal-dialog)

---

## 取り消し可能なアクション (Undoable Action)

元に戻せる操作では煩わしい確認ダイアログを出さず即座に実行し、一定時間内に操作を取り消せる「元に戻す」付きトーストを提示するパターン。

**プロンプト例:**

```text
アーカイブ確認モーダルを取り消し可能なアクション（Undoable Action）に置き換えてください。即座にスレッドをアーカイブし、元の位置へ復元できる「元に戻す」ボタン付きトーストを6秒間表示してください。
```

**タグ:** `ux` `feedback` `safety`

**関連用語:** [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [入力・リプレイ向けコマンドパターン](../game-dev/mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays)

---

## 直接操作 (Direct Manipulation)

フォーム入力のような間接操作ではなく、ドラッグ・リサイズ・並べ替えなどで画面上のオブジェクトを直接動かし、リアルタイムに視覚的フィードバックを得る設計手法。

**プロンプト例:**

```text
カレンダースケジューラに直接操作（Direct Manipulation）を導入し、予定ブロックのドラッグ移動と下端ハンドルによる15分刻みのリサイズ、およびリアルタイムな時刻プレビューを実装してください。
```

**タグ:** `ux` `interaction` `usability`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [インライン編集](./interaction-patterns.md#インライン編集-inline-editing) · [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [アクセシブルなスライダー・マルチサム範囲パターン](../frontend/accessibility-engineering.md#アクセシブルなスライダーマルチサム範囲パターン-accessible-slider-multi-thumb-range-pattern)

---

## スマートデフォルト (Smart Defaults)

コンテキストから最も選ばれる確率の高い値をフォームや設定にあらかじめ入力しておき、ユーザーの入力負担を最小限に抑える手法。

**プロンプト例:**

```text
請求書作成フォームにスマートデフォルト（Smart Defaults）を適用してください。通貨とタイムゾーンを自動検出し、支払期日を30日後、請求書番号を次の連番で初期入力してください。
```

**タグ:** `ux` `forms` `onboarding`

**関連用語:** [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [インラインバリデーション](./interaction-patterns.md#インラインバリデーション-inline-validation)

---

## ファセット検索 (Faceted Search)

キーワード検索と複数軸の絞り込み条件を組み合わせ、各条件の該当件数をリアルタイムに表示しつつ選択中フィルタをチップで簡単に解除できる検索パターン。

**プロンプト例:**

```text
カタログ画面にファセット検索（Faceted Search）サイドバーを実装してください。カテゴリ・価格帯・在庫状況の複数選択と各選択肢の件数表示、結果上部での解除可能なフィルタチップを備えてください。
```

**タグ:** `ux` `search` `filtering`

**関連用語:** [コマンドパレット](./interaction-patterns.md#コマンドパレット-command-palette) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [URL検索パラメータによる状態管理](../frontend/state-and-data-fetching.md#url検索パラメータによる状態管理-url-search-params-as-state) · [構造化クエリフィルタリング＆ソート](../backend/api-design.md#構造化クエリフィルタリングソート-structured-query-filtering-sorting) · [アクセシブルなコンボボックスパターン](../frontend/accessibility-engineering.md#アクセシブルなコンボボックスパターン-accessible-combobox-pattern)

---

## 一括操作 (Bulk Actions)

Shiftクリックによる範囲選択を含む複数選択とフローティング操作バーを組み合わせ、多数の項目をまとめて更新・タグ付け・削除できるようにするパターン。

**プロンプト例:**

```text
通知テーブルに一括操作（Bulk Actions）を追加してください。Shiftクリック範囲選択に対応し、選択件数と「既読にする」「担当割当」「アーカイブ」を備えた固定ボトムバーを表示してください。
```

**タグ:** `ux` `tables` `productivity`

**関連用語:** [コンテキストツールバー](./interaction-patterns.md#コンテキストツールバー-contextual-toolbar) · [取り消し可能なアクション](./interaction-patterns.md#取り消し可能なアクション-undoable-action) · [バッチAPIの部分失敗セマンティクス](../backend/api-design.md#バッチapiの部分失敗セマンティクス-partial-failure-in-batch-apis) · [アクセシブルなデータテーブル実装](../frontend/accessibility-engineering.md#アクセシブルなデータテーブル実装-accessible-data-table-semantics)

---

## コンテキストオンボーディング (Contextual Onboarding)

初回ログイン時に長いモーダルツアーを強制するのではなく、ユーザーが特定の機能に触れたタイミングで適切なヒントやチェックリストを提示するオンボーディング手法。

**プロンプト例:**

```text
ブロッキングなウェルカムカルーセルをコンテキストオンボーディング（Contextual Onboarding）に置き換えてください。ダッシュボードに閉じられるチェックリストを配置し、自動化ビルダー初回利用時のみ1行のコーチマークを表示してください。
```

**タグ:** `ux` `onboarding` `guidance`

**関連用語:** [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure)

---

## ステータス表示付き自動保存 (Autosave with Status Indicator)

編集内容をバックグラウンドで継続的に保存しつつ、「保存中…」「保存済み」「オフライン再試行中」などの状態を明示し、作業消失への不安をなくすパターン。

**プロンプト例:**

```text
ドキュメントエディタのヘッダーにステータス表示付き自動保存（Autosave with Status Indicator）を実装してください。入力停止後に保存し、「保存中…」「保存済み」「保存失敗・再試行」を切り替え、未同期時のみ離脱警告を出してください。
```

**タグ:** `ux` `forms` `feedback`

**関連用語:** [インライン編集](./interaction-patterns.md#インライン編集-inline-editing) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [デバウンス](../frontend/performance.md#デバウンス-debounce) · [オフラインミューテーションキュー](../frontend/state-and-data-fetching.md#オフラインミューテーションキュー-offline-mutation-queue)

---

## マスター詳細パターン (Master-Detail Pattern)

一覧リストと選択項目の詳細ビューを並べて表示し、画面遷移やスクロール位置の喪失なしに複数の項目を素早く確認・切り替えられるレイアウトパターン。

**プロンプト例:**

```text
サポートチケット受信箱をマスター詳細パターン（Master-Detail Pattern）にリファクタリングしてください。左側に選択行を強調した一覧、右側に会話スレッドを表示し、モバイルでは階層遷移に折りたたんでください。
```

**タグ:** `ux` `navigation` `layout`

**関連用語:** [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [一括操作](./interaction-patterns.md#一括操作-bulk-actions) · [URL検索パラメータによる状態管理](../frontend/state-and-data-fetching.md#url検索パラメータによる状態管理-url-search-params-as-state)

---

## インラインバリデーション (Inline Validation)

フォームの各入力欄のすぐそばで検証結果を表示する手法。「早めの成功表示・遅めのエラー表示」に従い、フォーカス離脱時にエラーを出し、修正された瞬間に解消する。

**プロンプト例:**

```text
サインアップフォームにインラインバリデーション（Inline Validation）を実装してください。入力途中ではなくフォーカス離脱時にメールとパスワードを検証して具体的な修正案内を直下に表示し、条件を満たした瞬間にエラーを解除してください。
```

**タグ:** `ux` `forms` `feedback`

**関連用語:** [スマートデフォルト](./interaction-patterns.md#スマートデフォルト-smart-defaults) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [スキーマ駆動フォームバリデーション](../frontend/state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation) · [フォームエラーのプログラム的関連付け](../frontend/accessibility-engineering.md#フォームエラーのプログラム的関連付け-programmatic-error-association)

---

## アクション可能なエラー状態 (Actionable Error State)

何が起きたかを平易な言葉で説明し、ユーザーの入力内容を保持したまま「再試行」「修正」「サポートへ連絡」などの具体的な回復手段を提示するエラー表示。

**プロンプト例:**

```text
チェックアウト画面の汎用的な「エラーが発生しました (500)」表示をアクション可能なエラー状態（Actionable Error State）に改善してください。入力済みの配送先を保持し、未決済であることを明記してワンクリックの再試行ボタンを配置してください。
```

**タグ:** `ux` `feedback` `resilience`

**関連用語:** [インラインバリデーション](./interaction-patterns.md#インラインバリデーション-inline-validation) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state) · [ステータス表示付き自動保存](./interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator) · [エラーバウンダリ](../frontend/rendering-and-architecture.md#エラーバウンダリ-error-boundary) · [ARIAライブリージョン](../frontend/accessibility-engineering.md#ariaライブリージョン-aria-live-regions) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [構造化拒否ハンドリング（Structured Refusal Handling）](../ai-engineering/llm-integration.md#構造化拒否ハンドリングstructured-refusal-handling-structured-refusal-handling)

---

## 空間的連続性 (Spatial Continuity)

クリックしたカードが詳細ヘッダーへ滑らかに変形するなど、画面遷移の前後で要素の位置関係を視覚的につなぎ、ユーザーが現在地と戻り先を直感的に把握できるようにする設計。

**プロンプト例:**

```text
フォトギャラリーを開く際に空間的連続性（Spatial Continuity）を取り入れてください。サムネイルがグリッド上の元の位置からライトボックスへ展開し、閉じるときに同じ位置へ戻るようにし、視差効果を減らす設定にも対応してください。
```

**タグ:** `ux` `animation` `navigation`

**関連用語:** [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## シートディテント（可変高さボトムシート） (Sheet Detents (Resizable Bottom Sheets))

ボトムシートに離散的な停止高さ（ピーク・ミディアム・フルなど）とグラバーハンドルを設け、非モーダル時は背後のキャンバスを操作可能なまま高さ調整できるようにするパターン。

**プロンプト例:**

```text
モバイル地図インスペクタにシートディテント（Sheet Detents）を実装してください。初期表示は背面地図を操作できる40%の非モーダル高さとし、グラバー付きで20%・45%・92%の3段階へ滑らかにスナップさせてください。
```

**タグ:** `ux` `mobile` `interaction`

**関連用語:** [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [サポーティングペイン・レイアウト](./visual-hierarchy-and-layout.md#サポーティングペインレイアウト-supporting-pane-canonical-layout) · [セーフエリアインセット](./visual-hierarchy-and-layout.md#セーフエリアインセット-safe-area-insets) · [ネイティブPopover・`<dialog>` トップレイヤー](../frontend/accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [フォーカストラップ](../frontend/accessibility-engineering.md#フォーカストラップ-focus-trap) · [スクロールチェーンと背景スクロール貫通](../frontend/failure-modes-and-anti-patterns.md#スクロールチェーンと背景スクロール貫通-scroll-chaining-background-scroll-bleed)

---

## コンテナトランスフォーム遷移 (Container Transform Transition)

カード・リスト項目・FABといったトリガー元のコンテナ自体を遷移先画面の枠とレイアウトへ連続変形させ、新しいビューがどこから開いたかを直感的に伝える遷移パターン。

**プロンプト例:**

```text
ノートカードや作成FABからの遷移にコンテナトランスフォーム（Container Transform Transition）を実装してください。元のサイズ・角丸・高さを編集画面へ滑らかに補間し、prefers-reduced-motion時は短いクロスフェードに切り替えてください。
```

**タグ:** `ux` `animation` `navigation`

**関連用語:** [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [モーションコレオグラフィ（動きの設計）](./information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api) · [視差・モーション軽減対応（prefers-reduced-motion）](../frontend/accessibility-engineering.md#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation) · [GPUコンポジットアニメーション](../frontend/performance.md#gpuコンポジットアニメーション-gpu-composited-animations)

---

## 共有軸トランジション（Shared Axis） (Shared Axis Transition)

ウィザードの前後ステップやタブ切替はX軸、親子階層のドリルダウンはZ軸というように、関係のある画面同士を共通の空間軸に沿って同期遷移させ、移動方向を明確にする手法。

**プロンプト例:**

```text
マルチステップのオンボーディングに共有軸トランジション（Shared Axis Transition）を適用してください。進む／戻るに応じて新旧ステップをX軸方向へ同期スライド＋フェードさせ、動きを減らす設定時は移動を省略してください。
```

**タグ:** `ux` `animation` `navigation`

**関連用語:** [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [モーションコレオグラフィ（動きの設計）](./information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [視差・モーション軽減対応（prefers-reduced-motion）](../frontend/accessibility-engineering.md#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## 予測型バックナビゲーション (Predictive Back Navigation)

画面端からの戻るスワイプの途中で現在の画面をインタラクティブに縮小し、背後の遷移先を先行プレビューさせることで、指を離す前に戻り先を確認・キャンセルできるナビゲーション。

**プロンプト例:**

```text
モバイル詳細画面に予測型バックナビゲーション（Predictive Back Navigation）を組み込んでください。端スワイプの進行度に合わせて現在画面を縮小・移動しつつ背後の一覧画面を覗かせ、35%以上のスワイプでのみ戻りを確定してください。
```

**タグ:** `ux` `mobile` `navigation`

**関連用語:** [空間的連続性](./interaction-patterns.md#空間的連続性-spatial-continuity) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [モーションコレオグラフィ（動きの設計）](./information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography) · [bfcache（Back/Forward Cache）無効化・復元エッジケース](../frontend/failure-modes-and-anti-patterns.md#bfcachebackforward-cache無効化復元エッジケース-backforward-cache-bfcache-invalidation) · [View Transitions API](../frontend/rendering-and-architecture.md#view-transitions-api)

---

## スプリングローディング操作 (Spring-Loaded Navigation Targets)

ドラッグ中の項目を折りたたまれたフォルダやタブ、セグメント上に一定時間ホバーすると自動的に開く・切り替わるインタラクション。途中でドロップし直す手間を省ける。

**プロンプト例:**

```text
ファイル管理サイドバーにスプリングローディング（Spring-Loaded Navigation Targets）を実装してください。ファイルをドラッグしたまま閉じたフォルダやタブ上で600msホバーしたら強調フィードバック後に自動展開し、そのままドロップできるようにしてください。
```

**タグ:** `ux` `interaction` `ergonomics`

**関連用語:** [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction)

---

## コンテキスト型パーミッション・プライミング (Contextual Permission Priming)

カメラ・通知・位置情報などのOS／ブラウザ権限リクエストを起動直後に求めず、依存機能を使う瞬間に短い事前説明カードで利点と保留選択肢を提示してから正式プロンプトを出す手法。

**プロンプト例:**

```text
プッシュ通知にコンテキスト型パーミッション・プライミング（Contextual Permission Priming）を導入してください。登録直後の権限要求をやめ、ユーザーがデプロイ通知を購読したタイミングで利点を簡潔に示す事前カード（「有効にする」「今はしない」）を挟んでください。
```

**タグ:** `ux` `onboarding` `trust`

**関連用語:** [コンテキストオンボーディング](./interaction-patterns.md#コンテキストオンボーディング-contextual-onboarding) · [UXマイクロコピー](./information-architecture-and-systems.md#uxマイクロコピー-ux-microcopy) · [アンチ・ダークパターン設計](./information-architecture-and-systems.md#アンチダークパターン設計-anti-dark-pattern-design) · [ステップアップ認証](../security/authentication-and-access-control.md#ステップアップ認証-step-up-authentication)
