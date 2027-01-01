---
title: "エッジケース・失敗モード・アンチパターン"
domain: ui-ux
topic: failure-modes-and-anti-patterns
lang: ja
tags:
  - ui-ux
  - failure-modes-and-anti-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ui-ux/failure-modes-and-anti-patterns.md) | [繁體中文](../../zh-Hant/ui-ux/failure-modes-and-anti-patterns.md) | **日本語**

# エッジケース・失敗モード・アンチパターン

> **UI / UX** — 本番環境のUIでユーザビリティ・信頼性・アクセシビリティを静かに損なうUXの失敗モード、インタラクションのアンチパターン、エッジケースの罠。

## このページの用語

- [モーダルスタッキング（モーダル重ね） (Modal Stacking (Modal-on-Modal))](#モーダルスタッキングモーダル重ね-modal-stacking-modal-on-modal)
- [誤ったアフォーダンス（フォルスアフォーダンス） (False Affordance)](#誤ったアフォーダンスフォルスアフォーダンス-false-affordance)
- [通知・トースト疲れ (Notification & Toast Fatigue)](#通知トースト疲れ-notification-toast-fatigue)
- [確認ダイアログ疲れ（反射的承認） (Confirmation Fatigue (Reflexive Dismissal))](#確認ダイアログ疲れ反射的承認-confirmation-fatigue-reflexive-dismissal)
- [早すぎるバリデーション（早褒め・遅叱り原則） (Premature Validation (Reward Early, Punish Late))](#早すぎるバリデーション早褒め遅叱り原則-premature-validation-reward-early-punish-late)
- [ポゴスティッキング（一覧・詳細の往復ループ） (Pogo-Sticking)](#ポゴスティッキング一覧詳細の往復ループ-pogo-sticking)
- [ミステリーミートナビゲーション（ラベルなしアイコン） (Mystery Meat Navigation (Icon-Only Ambiguity))](#ミステリーミートナビゲーションラベルなしアイコン-mystery-meat-navigation-icon-only-ambiguity)
- [自動切り替えカルーセルのアンチパターン (Auto-Advancing Carousel Anti-Pattern)](#自動切り替えカルーセルのアンチパターン-auto-advancing-carousel-anti-pattern)
- [ローディングフリッカー（スピナーのちらつき） (Loading State Flicker (Flash of Spinner))](#ローディングフリッカースピナーのちらつき-loading-state-flicker-flash-of-spinner)
- [サイレントフェイル（無言の失敗） (Silent Failure)](#サイレントフェイル無言の失敗-silent-failure)
- [部分失敗・縮退状態UI (Partial Failure & Degraded State UI)](#部分失敗縮退状態ui-partial-failure-degraded-state-ui)
- [楽観的更新ロールバック時の混乱 (Optimistic Rollback Disorientation)](#楽観的更新ロールバック時の混乱-optimistic-rollback-disorientation)
- [未保存変更の喪失（ダーティステート保護） (Unsaved Changes Loss (Dirty-State Guard))](#未保存変更の喪失ダーティステート保護-unsaved-changes-loss-dirty-state-guard)
- [スクロールジャッキングとスクロールトラップ (Scroll-Jacking & Scroll-Trapping)](#スクロールジャッキングとスクロールトラップ-scroll-jacking-scroll-trapping)
- [固定ヘッダー・スティッキー要素による遮蔽 (Sticky & Fixed Chrome Obstruction)](#固定ヘッダースティッキー要素による遮蔽-sticky-fixed-chrome-obstruction)
- [盲目的なテキスト省略（復元不能な三点リーダー） (Blind Text Truncation (Unrecoverable Ellipsis))](#盲目的なテキスト省略復元不能な三点リーダー-blind-text-truncation-unrecoverable-ellipsis)
- [理由不明の無効化ボタン (Disabled Control Without Explanation)](#理由不明の無効化ボタン-disabled-control-without-explanation)
- [RTL・双方向テキスト（BiDi）レイアウト破綻 (RTL & Bidirectional (BiDi) Layout Breakage)](#rtl双方向テキストbidiレイアウト破綻-rtl-bidirectional-bidi-layout-breakage)
- [過剰なモーダル化（ブロッキングダイアログの乱用） (Unjustified Modality (Overusing Blocking Dialogs))](#過剰なモーダル化ブロッキングダイアログの乱用-unjustified-modality-overusing-blocking-dialogs)
- [早すぎる権限リクエストの壁 (Premature Permission Wall)](#早すぎる権限リクエストの壁-premature-permission-wall)
- [連鎖ポップオーバートラップ (Cascading Popover Trap)](#連鎖ポップオーバートラップ-cascading-popover-trap)

---

## モーダルスタッキング（モーダル重ね） (Modal Stacking (Modal-on-Modal))

既存のモーダルの上にさらにモーダルを開くアンチパターン。Escキーの挙動破綻、背景の二重暗転、フォーカス復帰の崩壊、モバイルでのスクロールロック競合を引き起こす。

```mermaid
flowchart LR
  Page["Page"] --> M1["Modal 1"] --> M2["Modal 2"] --> M3["Modal 3 (Lost Context!)"]
```

**プロンプト例:**

```text
請求設定のモーダルスタッキング（Modal Stacking）を解消してください。カード編集モーダルの上に確認モーダルを重ねるのではなく、同じダイアログ内で戻るボタン付きの確認ステップへ切り替えてください。
```

**タグ:** `anti-pattern` `modals` `interaction`

**関連用語:** [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [フォーカストラップ](../frontend/accessibility-engineering.md#フォーカストラップ-focus-trap) · [プログラム的フォーカス復元](../frontend/accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [ネイティブPopover・`<dialog>` トップレイヤー](../frontend/accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [HTML `inert` 属性](../frontend/accessibility-engineering.md#html-inert-属性-html-inert-attribute)

---

## 誤ったアフォーダンス（フォルスアフォーダンス） (False Affordance)

下線付きの非リンクテキストやボタンそっくりの静的バッジ、クリックできないのにホバーで浮き上がるカードなど、操作可能だと誤認させて空クリックと不信感を生む視覚的手がかり。

**プロンプト例:**

```text
分析ダッシュボードの誤ったアフォーダンス（False Affordance）を点検してください。読み取り専用ステータスバッジとクリック可能なフィルターチップの見た目を分け、非リンク見出しの下線と非対話KPIカードのポインターカーソルを除去してください。
```

**タグ:** `anti-pattern` `usability` `visual-design`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [色に依存しないシグニファイア](./information-architecture-and-systems.md#色に依存しないシグニファイア-color-independent-signifiers) · [ミステリーミートナビゲーション（ラベルなしアイコン）](./failure-modes-and-anti-patterns.md#ミステリーミートナビゲーションラベルなしアイコン-mystery-meat-navigation-icon-only-ambiguity) · [DivスープとARIA過剰設計（ARIA第一原則違反）](../frontend/failure-modes-and-anti-patterns.md#divスープとaria過剰設計aria第一原則違反-div-soup-aria-over-engineering-first-rule-of-aria-violation)

---

## 通知・トースト疲れ (Notification & Toast Fatigue)

日常の小さな操作や重大エラーまで自動消去トーストを乱発し、ユーザーが通知を無視するようになる状態。画面隅の操作を遮り、重要なエラーも読む前に消えてしまう。

**プロンプト例:**

```text
ワークスペースの通知疲れ（Notification Fatigue）を解消してください。「コピーしました」「保存しました」はボタンやヘッダーのインライン表現に置き換え、トースト同時表示は1件に制限し、重要なエラーは自動消去せず持続バナーまたはインラインで表示してください。
```

**タグ:** `anti-pattern` `feedback` `ux`

**関連用語:** [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [バナーブラインドネス（バナー無視）](./ux-psychology.md#バナーブラインドネスバナー無視-banner-blindness) · [ARIAライブリージョン](../frontend/accessibility-engineering.md#ariaライブリージョン-aria-live-regions)

---

## 確認ダイアログ疲れ（反射的承認） (Confirmation Fatigue (Reflexive Dismissal))

日常的でやり直せる操作にも「本当によろしいですか？」を乱発することで、ユーザーが本文を読まずに「はい」を押す癖がつき、本当に危険な操作の抑止力が失われる現象。

**プロンプト例:**

```text
タスクボードの確認ダイアログ疲れ（Confirmation Fatigue）を解消してください。アーカイブやカード移動などの可逆操作から確認モーダルを外して即時Undoトーストに置き換え、確認ダイアログは完全削除のみに限定してください。
```

**タグ:** `anti-pattern` `error-prevention` `psychology`

**関連用語:** [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [取り消し可能なアクション](./interaction-patterns.md#取り消し可能なアクション-undoable-action) · [ポカヨケ（エラー防止設計）](./ux-psychology.md#ポカヨケエラー防止設計-poka-yoke-error-prevention) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load)

---

## 早すぎるバリデーション（早褒め・遅叱り原則） (Premature Validation (Reward Early, Punish Late))

入力途中の1文字目から赤いエラーを出して視覚的ガタつきとストレスを与える反パターン。新規エラーはフォーカス離脱や送信時まで待ち、修正されたら入力中に即座にエラーを消すのが定石。

**プロンプト例:**

```text
サインアップフォームの早すぎるバリデーション（Premature Validation）を「Reward Early, Punish Late」原則で修正してください。新規エラーはblurまたはsubmit時にのみ表示し、正しく修正されたら入力中のキーストロークで即座にエラーを消してください。
```

**タグ:** `anti-pattern` `forms` `usability`

**関連用語:** [インラインバリデーション](./interaction-patterns.md#インラインバリデーション-inline-validation) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [UXマイクロコピー](./information-architecture-and-systems.md#uxマイクロコピー-ux-microcopy) · [スキーマ駆動フォームバリデーション](../frontend/state-and-data-fetching.md#スキーマ駆動フォームバリデーション-schema-driven-form-validation) · [IME変換中エッジケース（`isComposing`）](../frontend/failure-modes-and-anti-patterns.md#ime変換中エッジケースiscomposing-ime-composition-edge-case-iscomposing)

---

## ポゴスティッキング（一覧・詳細の往復ループ） (Pogo-Sticking)

一覧カードに判断材料が足りない、あるいは戻る操作でスクロール位置や絞り込み条件がリセットされるため、ユーザーが一覧と詳細ページを何度も往復してしまうナビゲーション失敗モード。

```mermaid
flowchart LR
  List["Search Results"] -->|"Click Item 1"| D1["Detail 1 (Wrong)"]
  D1 -->|"Back"| List
  List -->|"Click Item 2"| D2["Detail 2 (Wrong)"]
  D2 -->|"Back"| List
```

**プロンプト例:**

```text
候補者検索一覧のポゴスティッキング（Pogo-Sticking）を防いでください。各行に主要な判断項目（勤務地・経験年数・稼働時期）を表示し、クイックプレビュー用ドロワーを追加し、戻る操作時にURLフィルターとスクロール位置を復元してください。
```

**タグ:** `failure-mode` `navigation` `search`

**関連用語:** [情報の匂い（インフォメーションセント）](./information-architecture-and-systems.md#情報の匂いインフォメーションセント-information-scent) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [マスター詳細パターン](./interaction-patterns.md#マスター詳細パターン-master-detail-pattern) · [ファセット検索](./interaction-patterns.md#ファセット検索-faceted-search) · [URL検索パラメータによる状態管理](../frontend/state-and-data-fetching.md#url検索パラメータによる状態管理-url-search-params-as-state) · [bfcache（Back/Forward Cache）無効化・復元エッジケース](../frontend/failure-modes-and-anti-patterns.md#bfcachebackforward-cache無効化復元エッジケース-backforward-cache-bfcache-invalidation) · [アクセシブルな無限フィードパターン（`role="feed"`）](../frontend/accessibility-engineering.md#アクセシブルな無限フィードパターンrolefeed-accessible-infinite-feed-pattern-rolefeed)

---

## ミステリーミートナビゲーション（ラベルなしアイコン） (Mystery Meat Navigation (Icon-Only Ambiguity))

抽象的なアイコンだけでテキストを省き、ホバーしないと意味が分からないナビゲーション。デスクトップで認知負荷を高め、ホバーできないタッチ端末では操作不能に陥る。

**プロンプト例:**

```text
エディタツールバーとサイドバーのミステリーミートナビゲーション（Mystery Meat Navigation）を解消してください。一般的でないアイコンには簡潔なラベルを併記し、アイコンのみのボタンは閉じる・検索・設定など普遍的なものに限定してツールチップとaria-labelを付与してください。
```

**タグ:** `anti-pattern` `navigation` `usability`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [誤ったアフォーダンス（フォルスアフォーダンス）](./failure-modes-and-anti-patterns.md#誤ったアフォーダンスフォルスアフォーダンス-false-affordance) · [UXマイクロコピー](./information-architecture-and-systems.md#uxマイクロコピー-ux-microcopy) · [アクセシブルネームの設計](../frontend/accessibility-engineering.md#アクセシブルネームの設計-accessible-name-computation)

---

## 自動切り替えカルーセルのアンチパターン (Auto-Advancing Carousel Anti-Pattern)

重要な訴求やCTAを自動回転カルーセルに閉じ込める設計。バナーブラインドネスを誘発し、2枚目以降のクリック率は極端に低く、読解を妨げ、視覚過敏ユーザーへのアクセシビリティも損なう。

**プロンプト例:**

```text
ランディングページの自動切り替えカルーセル（Auto-Advancing Carousel Anti-Pattern）を廃止し、明確な1つのヒーローメッセージとその下の静的な3カード構成へ置き換えて、全訴求を一覧できるようにしてください。
```

**タグ:** `anti-pattern` `layout` `accessibility`

**関連用語:** [バナーブラインドネス（バナー無視）](./ux-psychology.md#バナーブラインドネスバナー無視-banner-blindness) · [ファーストビュー](./visual-hierarchy-and-layout.md#ファーストビュー-above-the-fold) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [視差・モーション軽減対応（prefers-reduced-motion）](../frontend/accessibility-engineering.md#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation)

---

## ローディングフリッカー（スピナーのちらつき） (Loading State Flicker (Flash of Spinner))

30〜80msで終わる高速応答でも即座にスピナーやスケルトンを一瞬表示してしまい、かえってガタついて遅く感じさせる失敗モード。表示遅延（150〜250ms）と一度出た後の最小表示時間（約300ms）で防ぐ。

```mermaid
flowchart LR
  Req["Fast Request (60ms)"] --> Delay{"Took > 150ms?"}
  Delay -->|No| Render["Show Content Directly (No Spinner Flash)"]
  Delay -->|Yes| Spinner["Show Spinner (Min 300ms Display)"]
```

**プロンプト例:**

```text
検索結果パネルのローディングフリッカー（Loading State Flicker）を防いでください。リクエストが200msを超えた場合のみスケルトンを表示し、一度表示したら最低300ms保持してから結果へフェード遷移してください。
```

**タグ:** `edge-case` `loading` `perceived-performance`

**関連用語:** [スケルトンスクリーン](./interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [ドハティのしきい値](./ux-psychology.md#ドハティのしきい値-doherty-threshold) · [知覚パフォーマンス](./ux-psychology.md#知覚パフォーマンス-perceived-performance) · [コンポーネント状態マトリクス](./information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix) · [テーマ・認証フリッカー（クライアント専用ハイドレーション閃光）](../frontend/failure-modes-and-anti-patterns.md#テーマ認証フリッカークライアント専用ハイドレーション閃光-theme-auth-flicker-client-only-hydration-flash) · [初回トークン到達時間（TTFT）](../ai-engineering/llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft)

---

## サイレントフェイル（無言の失敗） (Silent Failure)

通信タイムアウト、権限エラー、クリップボード拒否、保存失敗などが起きたにもかかわらずUIに一切フィードバックが出ない重大な失敗モード。ユーザーが成功したと誤認したり何度も連打してしまう。

**プロンプト例:**

```text
すべての更新ボタンとクリップボード操作からサイレントフェイル（Silent Failure）を排除してください。失敗・オフライン・権限エラー時は必ず原因と再試行手段を含む明確なエラー表示を出してください。
```

**タグ:** `failure-mode` `feedback` `resilience`

**関連用語:** [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [楽観的更新ロールバック時の混乱](./failure-modes-and-anti-patterns.md#楽観的更新ロールバック時の混乱-optimistic-rollback-disorientation) · [ステータス表示付き自動保存](./interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator) · [コンポーネント状態マトリクス](./information-architecture-and-systems.md#コンポーネント状態マトリクス-component-state-matrix)

---

## 部分失敗・縮退状態UI (Partial Failure & Degraded State UI)

複数ウィジェット画面や一括操作で一部だけが失敗した際、画面全体をクラッシュさせずに正常部分を維持し、失敗箇所だけを局所エラーと「失敗分のみ再試行」で救済する設計。

**プロンプト例:**

```text
ダッシュボードと一括招待フローに部分失敗UI（Partial Failure UI）を実装してください。各ウィジェットを独立したエラーカードで隔離し、一括招待では「18件成功・2件失敗」と「失敗した2件を再試行」ボタンを表示してください。
```

**タグ:** `edge-case` `resilience` `feedback`

**関連用語:** [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [一括操作](./interaction-patterns.md#一括操作-bulk-actions) · [エラーバウンダリ](../frontend/rendering-and-architecture.md#エラーバウンダリ-error-boundary) · [サイレントフェイル（無言の失敗）](./failure-modes-and-anti-patterns.md#サイレントフェイル無言の失敗-silent-failure) · [バッチAPIの部分失敗セマンティクス](../backend/api-design.md#バッチapiの部分失敗セマンティクス-partial-failure-in-batch-apis)

---

## 楽観的更新ロールバック時の混乱 (Optimistic Rollback Disorientation)

楽観的UI更新が数秒後にサーバー側で失敗し、ユーザーが別作業へ移った頃に無言で元に戻ってしまう不快な失敗モード。入力内容の保持、対象箇所の明示、ワンクリック再試行で防ぐ。

**プロンプト例:**

```text
コメント投稿とカンバンのドラッグ＆ドロップで楽観的更新ロールバック時の混乱（Optimistic Rollback Disorientation）を防いでください。サーバー拒否時は下書きテキストを消さずに保持し、元に戻ったカードを強調表示してワンクリック再試行ボタンを提示してください。
```

**タグ:** `failure-mode` `feedback` `state`

**関連用語:** [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [サイレントフェイル（無言の失敗）](./failure-modes-and-anti-patterns.md#サイレントフェイル無言の失敗-silent-failure) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [取り消し可能なアクション](./interaction-patterns.md#取り消し可能なアクション-undoable-action) · [楽観的更新のロールバック不整合](../frontend/failure-modes-and-anti-patterns.md#楽観的更新のロールバック不整合-optimistic-update-rollback-desync) · [二重送信レース（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#二重送信レースdouble-submit-race-double-submit-duplicate-mutation-race)

---

## 未保存変更の喪失（ダーティステート保護） (Unsaved Changes Loss (Dirty-State Guard))

明示的保存が必要なフォームで、背景クリックやメニュー遷移、リロードにより入力内容が警告なく消えてしまう失敗モード。変更有無を正確に追跡し、未変更時や保存済みの誤警告も防ぐ。

```mermaid
flowchart LR
  Dirty["Form Has Unsaved Edits"] --> Nav["User Clicks Leave / Back"]
  Nav --> Guard{"Dirty-State Guard"}
  Guard -->|Stay| Dirty
  Guard -->|Discard| Leave["Navigate Away"]
```

**プロンプト例:**

```text
設定エディタとスライドオーバーフォームにダーティステート保護（Unsaved Changes Loss対策）を入れてください。実際の変更有無を正確に追跡し、未保存時は背景クリック閉じと画面遷移をガードしつつ、保存後は警告を出さないようにしてください。
```

**タグ:** `edge-case` `forms` `error-prevention`

**関連用語:** [ステータス表示付き自動保存](./interaction-patterns.md#ステータス表示付き自動保存-autosave-with-status-indicator) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [ポカヨケ（エラー防止設計）](./ux-psychology.md#ポカヨケエラー防止設計-poka-yoke-error-prevention) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine)

---

## スクロールジャッキングとスクロールトラップ (Scroll-Jacking & Scroll-Trapping)

ブラウザ標準のスクロール速度・慣性を乗っ取ったり、埋め込み地図や入れ子スクロール領域がホイール・タッチ操作を奪ってページ全体を進めなくしてしまうアンチパターン。

**プロンプト例:**

```text
製品ページからスクロールジャッキングとスクロールトラップ（Scroll-Jacking & Scroll-Trapping）を排除してください。ネイティブのスクロール挙動を維持し、埋め込み地図はクリックまたはCmd/Ctrl押下時のみズームさせ、入れ子領域がページスクロールを塞がないようにしてください。
```

**タグ:** `anti-pattern` `interaction` `accessibility`

**関連用語:** [モーションコレオグラフィ（動きの設計）](./information-architecture-and-systems.md#モーションコレオグラフィ動きの設計-motion-choreography) · [視差・モーション軽減対応（prefers-reduced-motion）](../frontend/accessibility-engineering.md#視差モーション軽減対応prefers-reduced-motion-reduced-motion-adaptation) · [サムゾーン（親指領域）エルゴノミクス](./information-architecture-and-systems.md#サムゾーン親指領域エルゴノミクス-thumb-zone-ergonomics) · [固定ヘッダー・スティッキー要素による遮蔽](./failure-modes-and-anti-patterns.md#固定ヘッダースティッキー要素による遮蔽-sticky-fixed-chrome-obstruction) · [スクロールを阻害する非パッシブリスナー](../frontend/failure-modes-and-anti-patterns.md#スクロールを阻害する非パッシブリスナー-scroll-blocking-non-passive-listeners) · [スクロールチェーンと背景スクロール貫通](../frontend/failure-modes-and-anti-patterns.md#スクロールチェーンと背景スクロール貫通-scroll-chaining-background-scroll-bleed)

---

## 固定ヘッダー・スティッキー要素による遮蔽 (Sticky & Fixed Chrome Obstruction)

固定ヘッダー、スティッキーバー、チャットボタン、Cookieバナーなどがアンカー遷移先の見出しやキーボードフォーカス中の要素を覆い隠したり、狭い画面領域を圧迫するレイアウト不具合。

**プロンプト例:**

```text
ドキュメント画面とチェックアウト画面の固定要素による遮蔽（Sticky Header Obstruction）を修正してください。全アンカー対象とフォーカス可能要素にヘッダー高さ分のscroll-margin-topを設定し、低い画面ではスティッキーバーを折りたたみ、浮動ウィジェットが主要CTAに被らないようにしてください。
```

**タグ:** `edge-case` `layout` `responsive`

**関連用語:** [UIクロームの最小化](./visual-hierarchy-and-layout.md#uiクロームの最小化-ui-chrome-minimization) · [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [キーボード動線とフォーカス可視性](./information-architecture-and-systems.md#キーボード動線とフォーカス可視性-keyboard-flow-focus-visibility) · [CLS（累積レイアウトシフト）対策](../frontend/performance.md#cls累積レイアウトシフト対策-cumulative-layout-shift-cls-prevention) · [モバイルビューポート高さの罠（`100vh` vs `100dvh`）](../frontend/failure-modes-and-anti-patterns.md#モバイルビューポート高さの罠100vh-vs-100dvh-mobile-viewport-height-trap-100vh-vs-100dvh)

---

## 盲目的なテキスト省略（復元不能な三点リーダー） (Blind Text Truncation (Unrecoverable Ellipsis))

テーブルやドロップダウンで安易に1行省略（ellipsis）を適用し、拡張子・環境名・連番などの識別用サフィックスを完全に隠してしまうアンチパターン。

**プロンプト例:**

```text
デプロイ一覧とファイル選択UIの盲目的なテキスト省略（Blind Text Truncation）を修正してください。主タイトルは2行折り返しを許容し、長いファイル名は拡張子が残る中央省略を採用し、キーボードからも全文を確認できるようにしてください。
```

**タグ:** `anti-pattern` `typography` `edge-case`

**関連用語:** [エッジケースUIストレステスト](./information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy) · [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [UXマイクロコピー](./information-architecture-and-systems.md#uxマイクロコピー-ux-microcopy)

---

## 理由不明の無効化ボタン (Disabled Control Without Explanation)

送信ボタンなどを説明なしにdisabledでグレーアウトし、ユーザーに不足条件を探させたり、キーボード・スクリーンリーダーからフォーカス不能にして原因を分からなくするアンチパターン。

**プロンプト例:**

```text
請求書フォームの理由不明の無効化ボタン（Disabled Button Mystery）を解消してください。「請求書を送信」ボタンはフォーカス可能に保ち（またはaria-disabledと明示的な補足文を併記）、クリック時に最初の未入力必須項目へフォーカスして具体的な理由を示してください。
```

**タグ:** `anti-pattern` `forms` `accessibility`

**関連用語:** [インラインバリデーション](./interaction-patterns.md#インラインバリデーション-inline-validation) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state) · [ポカヨケ（エラー防止設計）](./ux-psychology.md#ポカヨケエラー防止設計-poka-yoke-error-prevention) · [フォームエラーのプログラム的関連付け](../frontend/accessibility-engineering.md#フォームエラーのプログラム的関連付け-programmatic-error-association)

---

## RTL・双方向テキスト（BiDi）レイアウト破綻 (RTL & Bidirectional (BiDi) Layout Breakage)

アラビア語やヘブライ語などの右横書き（RTL）言語や、RTL文中にURL・電話番号などのLTR文字列が混在した際に起きる崩れ。物理left/right指定、矢印の未反転、逆に時計やチェックマークを誤って反転することが原因となる。

**プロンプト例:**

```text
メッセージ画面のRTL・双方向レイアウト破綻（Bidirectional Layout Breakage）を点検してください。物理left/rightをCSS論理プロパティ（margin-inline-start等）へ置換し、方向を示す矢印のみ反転してチェックや再生アイコンは反転せず、埋め込みURLや電話番号をunicode-bidiで隔離してください。
```

**タグ:** `edge-case` `internationalization` `layout`

**関連用語:** [エッジケースUIストレステスト](./information-architecture-and-systems.md#エッジケースuiストレステスト-edge-case-ui-stress-testing) · [光学的整列](./visual-hierarchy-and-layout.md#光学的整列-optical-alignment) · [ウェイファインディング（現在地案内）](./information-architecture-and-systems.md#ウェイファインディング現在地案内-wayfinding) · [コンテンツ優先度リフロー](./visual-hierarchy-and-layout.md#コンテンツ優先度リフロー-content-priority-reflow) · [物理CSSと翻訳テキスト膨張によるレイアウト崩れ（i18n/RTLエッジケース）](../frontend/failure-modes-and-anti-patterns.md#物理cssと翻訳テキスト膨張によるレイアウト崩れi18nrtlエッジケース-physical-css-text-expansion-breakage-i18nrtl-edge-case) · [Unicode・ロケール境界テスト](../testing/failure-modes-and-anti-patterns.md#unicodeロケール境界テスト-unicode-locale-edge-case-testing)

---

## 過剰なモーダル化（ブロッキングダイアログの乱用） (Unjustified Modality (Overusing Blocking Dialogs))

アーカイブや保存完了通知など日常的・可逆的な操作にまで背景を遮断するモーダル警告やスクリム付きダイアログを乱用し、作業フローを不必要に分断してしまうアンチパターン。

**プロンプト例:**

```text
受信トレイと設定画面の過剰なモーダル化（Unjustified Modality）を解消してください。「アーカイブしますか？」「保存しました」の遮断モーダルを廃し、即時反映＋取り消し可能なスナックバーへ置き換え、モーダルは不可逆な重要操作に限定してください。
```

**タグ:** `anti-pattern` `interaction` `ux`

**関連用語:** [モーダルスタッキング（モーダル重ね）](./failure-modes-and-anti-patterns.md#モーダルスタッキングモーダル重ね-modal-stacking-modal-on-modal) · [確認ダイアログ疲れ（反射的承認）](./failure-modes-and-anti-patterns.md#確認ダイアログ疲れ反射的承認-confirmation-fatigue-reflexive-dismissal) · [シートディテント（可変高さボトムシート）](./interaction-patterns.md#シートディテント可変高さボトムシート-sheet-detents-resizable-bottom-sheets) · [取り消し可能なアクション](./interaction-patterns.md#取り消し可能なアクション-undoable-action) · [アラートダイアログと通常モーダルの使い分け](../frontend/accessibility-engineering.md#アラートダイアログと通常モーダルの使い分け-alert-dialog-vs-standard-modal-dialog) · [HTML `inert` 属性](../frontend/accessibility-engineering.md#html-inert-属性-html-inert-attribute)

---

## 早すぎる権限リクエストの壁 (Premature Permission Wall)

初回起動直後に価値や文脈を示す前に通知・位置情報・カメラなどのOS権限ダイアログを連発し、反射的な拒否を招いて後から再許可を取り戻しにくくするアンチパターン。

**プロンプト例:**

```text
初回起動時の早すぎる権限リクエストの壁（Premature Permission Wall）を撤廃してください。通知や位置情報の許可なしでも主要機能を使えるようにし、「現在地から探す」や「アラート購読」を押した瞬間にコンテキスト説明付きで要求してください。
```

**タグ:** `anti-pattern` `onboarding` `mobile`

**関連用語:** [コンテキスト型パーミッション・プライミング](./interaction-patterns.md#コンテキスト型パーミッションプライミング-contextual-permission-priming) · [アンチ・ダークパターン設計](./information-architecture-and-systems.md#アンチダークパターン設計-anti-dark-pattern-design) · [コンテキストオンボーディング](./interaction-patterns.md#コンテキストオンボーディング-contextual-onboarding) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege)

---

## 連鎖ポップオーバートラップ (Cascading Popover Trap)

開いているポップオーバーの中からさらに別のポップオーバーや浮動メニューを重ねて開き、外側クリックでの閉じ動作破綻・画面端見切れ・フォーカス復帰失敗を引き起こすアンチパターン。単一ポップオーバー内の画面遷移かシートへ切り替えるべき。

**プロンプト例:**

```text
テーブル列ヘッダーメニューの連鎖ポップオーバートラップ（Cascading Popover Trap）を修正してください。フィルタ用ポップオーバーから別の日付ピッカー用ポップオーバーを開くのをやめ、同一ポップオーバー内で戻るヘッダー付きの子ビューへ遷移させてください。
```

**タグ:** `anti-pattern` `interaction` `layout`

**関連用語:** [モーダルスタッキング（モーダル重ね）](./failure-modes-and-anti-patterns.md#モーダルスタッキングモーダル重ね-modal-stacking-modal-on-modal) · [シートディテント（可変高さボトムシート）](./interaction-patterns.md#シートディテント可変高さボトムシート-sheet-detents-resizable-bottom-sheets) · [ネイティブPopover・`<dialog>` トップレイヤー](../frontend/accessibility-engineering.md#ネイティブpopoverdialog-トップレイヤー-native-popover-dialog-top-layer) · [プログラム的フォーカス復元](../frontend/accessibility-engineering.md#プログラム的フォーカス復元-programmatic-focus-restoration) · [スタッキングコンテキスト隔離](../frontend/rendering-and-architecture.md#スタッキングコンテキスト隔離-stacking-context-isolation) · [アクセシブルなメニューボタンパターン](../frontend/accessibility-engineering.md#アクセシブルなメニューボタンパターン-accessible-menu-button-menubar-pattern)
