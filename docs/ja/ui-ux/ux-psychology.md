---
title: "UX心理学と認知法則"
domain: ui-ux
topic: ux-psychology
lang: ja
tags:
  - ui-ux
  - ux-psychology
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ui-ux/ux-psychology.md) | [繁體中文](../../zh-Hant/ui-ux/ux-psychology.md) | **日本語**

# UX心理学と認知法則

> **UI / UX** — 認知心理学と定番のUX法則に基づく設計原則。摩擦の少ないフロー、迷わない選択肢、信頼感の高い体験をAIに設計させるための語彙。

## このページの用語

- [ヒックの法則 (Hick's Law)](#ヒックの法則-hicks-law)
- [フィッツの法則 (Fitts's Law)](#フィッツの法則-fittss-law)
- [認知負荷 (Cognitive Load)](#認知負荷-cognitive-load)
- [チャンキング (Chunking)](#チャンキング-chunking)
- [記憶より再認 (Recognition Over Recall)](#記憶より再認-recognition-over-recall)
- [ドハティのしきい値 (Doherty Threshold)](#ドハティのしきい値-doherty-threshold)
- [近接の法則 (Law of Proximity)](#近接の法則-law-of-proximity)
- [共通領域の法則 (Law of Common Region)](#共通領域の法則-law-of-common-region)
- [フォン・レストルフ効果（孤立効果） (Von Restorff Effect)](#フォンレストルフ効果孤立効果-von-restorff-effect)
- [ツァイガルニク効果 (Zeigarnik Effect)](#ツァイガルニク効果-zeigarnik-effect)
- [ポカヨケ（エラー防止設計） (Poka-Yoke (Error Prevention))](#ポカヨケエラー防止設計-poka-yoke-error-prevention)
- [メンタルモデル整合 (Mental Model Alignment)](#メンタルモデル整合-mental-model-alignment)
- [知覚パフォーマンス (Perceived Performance)](#知覚パフォーマンス-perceived-performance)
- [バナーブラインドネス（バナー無視） (Banner Blindness)](#バナーブラインドネスバナー無視-banner-blindness)
- [選択のパラドックス（選択過多） (Choice Overload)](#選択のパラドックス選択過多-choice-overload)
- [目標勾配効果 (Goal-Gradient Effect)](#目標勾配効果-goal-gradient-effect)
- [系列位置効果 (Serial Position Effect)](#系列位置効果-serial-position-effect)
- [均一連結の法則 (Law of Uniform Connectedness)](#均一連結の法則-law-of-uniform-connectedness)
- [類似の法則 (Law of Similarity)](#類似の法則-law-of-similarity)

---

## ヒックの法則 (Hick's Law)

選択肢の数と複雑さが増えるほど意思決定にかかる時間は対数的に増加する法則。メニューや操作を整理して迷いを減らす。

```mermaid
flowchart LR
  Many["12 Flat Unorganized Options -> Slow Decision"]
  Grouped["3 Clear Categories -> Fast Progressive Choice"]
```

**プロンプト例:**

```text
ヒックの法則（Hick's Law）に基づいてグローバルナビゲーションを見直してください。11個のトップレベルリンクを5つの明確なカテゴリに集約し、ヘッダーの主要CTAは1つだけに絞ってください。
```

**タグ:** `ux-psychology` `decision-making` `navigation`

**関連用語:** [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure) · [選択のパラドックス（選択過多）](./ux-psychology.md#選択のパラドックス選択過多-choice-overload) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load)

---

## フィッツの法則 (Fitts's Law)

ターゲットに到達する時間は距離と大きさに依存する法則。頻出の主要アクションは大きく手の届きやすい位置に置き、危険な操作は離して配置する。

![Fitts's Law](../../../assets/diagrams/fitts-law.svg)

**プロンプト例:**

```text
フィッツの法則（Fitts's Law）に従い、モーダルフッターとモバイルツールバーを改善してください。「変更を保存」ボタンのヒット領域を広げて押しやすい位置に置き、「削除」は反対側へ離してください。
```

**タグ:** `ux-psychology` `ergonomics` `interaction`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [直接操作](./interaction-patterns.md#直接操作-direct-manipulation) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation)

---

## 認知負荷 (Cognitive Load)

インターフェースを理解・操作するために必要なワーキングメモリの消費量。不要な装飾や専門用語、手順を削ぎ落とし、本来の目的に集中させる。

**プロンプト例:**

```text
チェックアウト画面の認知負荷（Cognitive Load）を下げてください。販促サイドバーを省き、配送と請求を明確に区分けし、内部エラーコードを平易な案内文に書き換えてください。
```

**タグ:** `ux-psychology` `usability` `clarity`

**関連用語:** [ヒックの法則](./ux-psychology.md#ヒックの法則-hicks-law) · [チャンキング](./ux-psychology.md#チャンキング-chunking) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure)

---

## チャンキング (Chunking)

長いフォームや羅列されたデータ・番号（カード番号や電話番号など）を3〜5件ずつの意味ある塊に分け、短期記憶で処理しやすくする手法。

**プロンプト例:**

```text
18項目あるオンボーディングフォームをチャンキング（Chunking）で再構成してください。関連する4〜6項目ずつの3ステップに分割し、カード番号や電話番号も入力中に自動で区切り表示してください。
```

**タグ:** `ux-psychology` `information-architecture` `forms`

**関連用語:** [認知負荷](./ux-psychology.md#認知負荷-cognitive-load) · [近接の法則](./ux-psychology.md#近接の法則-law-of-proximity) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy)

---

## 記憶より再認 (Recognition Over Recall)

コマンド構文やID、前画面の情報を暗記させるのではなく、候補一覧・最近の履歴・視覚プレビューを提示して見て選べるようにする原則。

**プロンプト例:**

```text
「記憶より再認（Recognition Over Recall）」の原則でフィルタバーを設計してください。生の構文やID入力を求めず、最近の検索履歴、クリック可能な条件候補、アバター付きメンバー名を表示してください。
```

**タグ:** `ux-psychology` `usability` `search`

**関連用語:** [コマンドパレット](./interaction-patterns.md#コマンドパレット-command-palette) · [スマートデフォルト](./interaction-patterns.md#スマートデフォルト-smart-defaults) · [認知負荷](./ux-psychology.md#認知負荷-cognitive-load) · [キーボードタイプアヘッド選択](../frontend/accessibility-engineering.md#キーボードタイプアヘッド選択-keyboard-type-ahead-selection)

---

## ドハティのしきい値 (Doherty Threshold)

システムが約400ms以内に視覚的応答を返すとユーザーの集中力と生産性が飛躍的に高まる法則。重い処理では即座にスケルトンや進捗表示を返す。

**プロンプト例:**

```text
ドハティのしきい値（Doherty Threshold / 400ms未満）を意識し、タブ切替時に即座の押下状態とスケルトン表示を出し、1秒以上かかるエクスポートには明確なプログレスバーを表示してください。
```

**タグ:** `ux-psychology` `perceived-performance` `feedback`

**関連用語:** [スケルトンスクリーン](./interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [知覚パフォーマンス](./ux-psychology.md#知覚パフォーマンス-perceived-performance) · [INP（Interaction to Next Paint）最適化](../frontend/performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [初回トークン到達時間（TTFT）](../ai-engineering/llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [プログレッシブハイドレーション](../frontend/rendering-and-architecture.md#プログレッシブハイドレーション-progressive-hydration) · [メインスレッドへの制御返却（`scheduler.yield()`）](../frontend/performance.md#メインスレッドへの制御返却scheduleryield-main-thread-yielding-scheduleryield) · [推論エフォート調整（Reasoning Effort Tuning）](../ai-engineering/llm-integration.md#推論エフォート調整reasoning-effort-tuning-reasoning-effort-tuning)

---

## 近接の法則 (Law of Proximity)

距離が近い要素同士は同じグループとして知覚されるゲシュタルト原則。ラベルと入力欄を近づけ、項目間を広げることで枠線なしに関係性を示す。

![Law of Proximity](../../../assets/diagrams/gestalt-proximity.svg)

**プロンプト例:**

```text
近接の法則（Law of Proximity）でフォーム余白を修正してください。ラベルと入力欄の間は6pxに詰め、別項目との間隔は20pxに広げて対応関係を明確にしてください。
```

**タグ:** `ux-psychology` `gestalt` `spacing`

**関連用語:** [ネガティブスペース（余白設計）](./visual-hierarchy-and-layout.md#ネガティブスペース余白設計-negative-space) · [共通領域の法則](./ux-psychology.md#共通領域の法則-law-of-common-region) · [チャンキング](./ux-psychology.md#チャンキング-chunking)

---

## 共通領域の法則 (Law of Common Region)

カードや淡い背景色・枠線など共通の境界内に収められた要素は、異なる情報種別でも一つの機能グループとして直感的に認識される法則。

![Law of Common Region](../../../assets/diagrams/gestalt-common-region.svg)

**プロンプト例:**

```text
共通領域の法則（Law of Common Region）を使い、請求先住所・支払い方法・請求メールを1つの淡い背景パネルにまとめて、同じサブスクリプション設定であることを明示してください。
```

**タグ:** `ux-psychology` `gestalt` `layout`

**関連用語:** [近接の法則](./ux-psychology.md#近接の法則-law-of-proximity) · [図と地の分離](./visual-hierarchy-and-layout.md#図と地の分離-figure-ground-separation) · [弁当グリッド](./visual-hierarchy-and-layout.md#弁当グリッド-bento-grid)

---

## フォン・レストルフ効果（孤立効果） (Von Restorff Effect)

似た要素が並ぶ中で視覚的に異なる1つが最も目立ち記憶に残りやすい心理効果。推奨プランや最重要CTAの強調に絞って活用する。

**プロンプト例:**

```text
3プランの料金表にフォン・レストルフ効果（Von Restorff Effect）を適用してください。StarterとEnterpriseは落ち着いた表現にし、「Pro」プランだけにアクセント枠・軽い影・「人気」バッジを付けてください。
```

**タグ:** `ux-psychology` `visual-design` `conversion`

**関連用語:** [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point) · [選択のパラドックス（選択過多）](./ux-psychology.md#選択のパラドックス選択過多-choice-overload) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy)

---

## ツァイガルニク効果 (Zeigarnik Effect)

完了した課題より未完了の課題のほうが記憶に残り完了させたくなる心理効果。進捗バーやセットアップチェックリストで完了率を高める。

**プロンプト例:**

```text
ワークスペース初期設定にツァイガルニク効果（Zeigarnik Effect）を取り入れてください。「5ステップ中3つ完了（60%）」のプログレスバーと完了チェック、残り2項目への直接リンクを表示してください。
```

**タグ:** `ux-psychology` `onboarding` `motivation`

**関連用語:** [コンテキストオンボーディング](./interaction-patterns.md#コンテキストオンボーディング-contextual-onboarding) · [チャンキング](./ux-psychology.md#チャンキング-chunking)

---

## ポカヨケ（エラー防止設計） (Poka-Yoke (Error Prevention))

過去日の選択無効化・入力マスク・不正な組み合わせの制御など、そもそも誤操作が起きないように事前に制約を設ける設計手法。

**プロンプト例:**

```text
ホテル予約の日付ピッカーにポカヨケ（Poka-Yoke）を適用してください。今日以前の日付を無効化し、チェックインより前のチェックアウト日を選べなくし、人数も定員上限で制限してください。
```

**タグ:** `ux-psychology` `safety` `forms`

**関連用語:** [インラインバリデーション](./interaction-patterns.md#インラインバリデーション-inline-validation) · [破壊的操作の確認](./interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [スマートデフォルト](./interaction-patterns.md#スマートデフォルト-smart-defaults) · [二重送信レース（Double-Submit Race）](../frontend/failure-modes-and-anti-patterns.md#二重送信レースdouble-submit-race-double-submit-duplicate-mutation-race)

---

## メンタルモデル整合 (Mental Model Alignment)

内部のDBテーブルやマイクロサービス構成ではなく、ユーザーが業務をどう捉えているかという自然な思考モデルに合わせてナビゲーションや用語を設計する原則。

**プロンプト例:**

```text
メンタルモデル整合（Mental Model Alignment）の観点でサイドバーを見直してください。「Ledger Entities」「Webhook Sinks」のような内部用語を「請求書」「外部連携」など業務に沿った名称と構成へ改めてください。
```

**タグ:** `ux-psychology` `information-architecture` `terminology`

**関連用語:** [記憶より再認](./ux-psychology.md#記憶より再認-recognition-over-recall)

---

## 知覚パフォーマンス (Perceived Performance)

実際の処理時間とは別にユーザーが「速い」と感じる体感速度。即時フィードバック・スケルトン・段階的描画・進捗ステップ表示によって大きく向上する。

**プロンプト例:**

```text
AIレポート生成画面の知覚パフォーマンス（Perceived Performance）を改善してください。ヘッダーを即座に描画し、生成された章から順にストリーミング表示し、単調なスピナーを段階別ステータス表示へ置き換えてください。
```

**タグ:** `ux-psychology` `loading` `feedback`

**関連用語:** [ドハティのしきい値](./ux-psychology.md#ドハティのしきい値-doherty-threshold) · [スケルトンスクリーン](./interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [INP（Interaction to Next Paint）最適化](../frontend/performance.md#inpinteraction-to-next-paint最適化-interaction-to-next-paint-inp-optimization) · [投機的プリフェッチ](../frontend/performance.md#投機的プリフェッチ-speculative-prefetching) · [ストリーミングSSR](../frontend/rendering-and-architecture.md#ストリーミングssr-streaming-ssr) · [LCPサブパート分解最適化](../frontend/performance.md#lcpサブパート分解最適化-lcp-sub-parts-breakdown) · [サードパーティファサードパターン](../frontend/performance.md#サードパーティファサードパターン-third-party-facade-pattern) · [プログレッシブハイドレーション](../frontend/rendering-and-architecture.md#プログレッシブハイドレーション-progressive-hydration) · [クリティカルレンダリングパスとレンダリングブロック制御](../frontend/rendering-and-architecture.md#クリティカルレンダリングパスとレンダリングブロック制御-critical-rendering-path-render-blocking-control) · [可視時インポート（Import on Visibility）](../frontend/performance.md#可視時インポートimport-on-visibility-import-on-visibility)

---

## バナーブラインドネス（バナー無視） (Banner Blindness)

広告や販促帯に見える要素をユーザーが無意識に読み飛ばす現象。重要な警告はページ最上部の派手な帯ではなく、対象操作のすぐそばに機能的なスタイルで配置する。

**プロンプト例:**

```text
バナーブラインドネス（Banner Blindness）を防ぐため、APIトークン期限切れ警告をページ上部の派手な全幅バナーにせず、トークン一覧の直上に落ち着いたインラインコールアウトと「トークンを更新」ボタンとして配置してください。
```

**タグ:** `ux-psychology` `visual-design` `alerts`

**関連用語:** [フォーカルポイント](./visual-hierarchy-and-layout.md#フォーカルポイント-focal-point) · [アクション可能なエラー状態](./interaction-patterns.md#アクション可能なエラー状態-actionable-error-state)

---

## 選択のパラドックス（選択過多） (Choice Overload)

似た選択肢が多すぎると決断麻痺や離脱を招く心理現象。表示件数を絞り、推奨案を明示し、ニッチな選択肢は二次ビューへ逃がすことで解消する。

**プロンプト例:**

```text
テンプレート一覧の選択過多（Choice Overload）を解消してください。目的別に厳選した6件と「SaaS向け推奨」タグを優先表示し、残り40件は検索可能な「すべて見る」ビューにまとめてください。
```

**タグ:** `ux-psychology` `decision-making` `conversion`

**関連用語:** [ヒックの法則](./ux-psychology.md#ヒックの法則-hicks-law) · [フォン・レストルフ効果（孤立効果）](./ux-psychology.md#フォンレストルフ効果孤立効果-von-restorff-effect) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure)

---

## 目標勾配効果 (Goal-Gradient Effect)

目標に近づいていると実感するほどユーザーの行動ペースが加速する心理効果。長い設定を明確なマイルストーンに分け、初期ステップを完了済みにすることで完遂率を高める。

**プロンプト例:**

```text
4ステップのワークスペース初期設定に目標勾配効果（Goal-Gradient Effect）を適用してください。ステップ1「アカウント作成済み」を最初からチェック済みにして進捗を25%から開始し、次の達成目標を明確に示してください。
```

**タグ:** `ux-psychology` `onboarding` `motivation`

**関連用語:** [ツァイガルニク効果](./ux-psychology.md#ツァイガルニク効果-zeigarnik-effect) · [知覚パフォーマンス](./ux-psychology.md#知覚パフォーマンス-perceived-performance) · [コンテキストオンボーディング](./interaction-patterns.md#コンテキストオンボーディング-contextual-onboarding)

---

## 系列位置効果 (Serial Position Effect)

リストや並びの中で最初と最後の項目が最も記憶・発見されやすい心理現象（初頭効果・親近効果）。最重要の導線や操作はナビゲーションバーや一覧の両端に配置する。

**プロンプト例:**

```text
系列位置効果（Serial Position Effect）に基づき5項目のモバイル下部タブバーを並べ替えてください。先頭に「ホーム」、末尾に主要な「アカウント」を配置し、使用頻度の低い項目を中央に寄せてください。
```

**タグ:** `ux-psychology` `navigation` `memory`

**関連用語:** [ヒックの法則](./ux-psychology.md#ヒックの法則-hicks-law) · [フォン・レストルフ効果（孤立効果）](./ux-psychology.md#フォンレストルフ効果孤立効果-von-restorff-effect) · [ナビゲーション深度の最適化](./information-architecture-and-systems.md#ナビゲーション深度の最適化-navigation-depth-balance)

---

## 均一連結の法則 (Law of Uniform Connectedness)

線やステッパートラック、コネクタなど視覚的に連結された要素は、近接や類似だけで並べられた要素よりも強い関係性を持つと知覚されるゲシュタルト原則。

**プロンプト例:**

```text
CI/CDデプロイのタイムラインに均一連結の法則（Law of Uniform Connectedness）を適用してください。依存関係のあるステージ同士を連続した縦のトラックと状態ノードでつなぎ、実行順序を一目で追えるようにしてください。
```

**タグ:** `ux-psychology` `gestalt` `visual-design`

**関連用語:** [近接の法則](./ux-psychology.md#近接の法則-law-of-proximity) · [共通領域の法則](./ux-psychology.md#共通領域の法則-law-of-common-region) · [視覚的階層](./visual-hierarchy-and-layout.md#視覚的階層-visual-hierarchy)

---

## 類似の法則 (Law of Similarity)

色・形・角丸・タイポグラフィなどの視覚属性が共通する要素は、離れて配置されていても同じ機能グループとして認識される原則。操作可能なUIと静的ラベルの見た目を明確に分ける必要がある。

**プロンプト例:**

```text
イシューカードの類似の法則（Law of Similarity）の衝突を解消してください。読み取り専用のステータスバッジは控えめな背景色にとどめ、塗りつぶしや枠線スタイルはクリック可能なフィルタボタン専用にして誤タップを防いでください。
```

**タグ:** `ux-psychology` `gestalt` `visual-design`

**関連用語:** [近接の法則](./ux-psychology.md#近接の法則-law-of-proximity) · [共通領域の法則](./ux-psychology.md#共通領域の法則-law-of-common-region) · [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance)
