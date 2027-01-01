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

---

## 段階的開示 (Progressive Disclosure)

最初は必要最小限の選択肢だけを表示し、詳細や高度な設定はユーザーの操作に応じて展開することで認知負荷を下げる手法。

**プロンプト例:**

```text
設定フォームを段階的開示（Progressive Disclosure）でリファクタリングしてください。デフォルトでは基本の3項目のみを表示し、高度なオプションは折りたたみ可能な「詳細設定」セクションに収めてください。
```

**タグ:** `ux` `information-architecture` `forms`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state)

---

## エンプティステート (Empty State)

リストやダッシュボード、検索結果にデータがまだないときに表示する画面で、状況の説明と次のアクションへの導線を提供する。

**プロンプト例:**

```text
プロジェクト一覧にエンプティステート（Empty State）を追加してください。項目が0件のときに簡潔な説明、控えめなアイコン、そして「プロジェクトを作成」のプライマリCTAボタンを表示してください。
```

**タグ:** `ux` `onboarding` `feedback`

**関連用語:** [スケルトンスクリーン](./interaction-patterns.md#スケルトンスクリーン-skeleton-screen) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure)

---

## スケルトンスクリーン (Skeleton Screen)

コンテンツ読み込み中に最終レイアウトを模したプレースホルダーを表示し、体感待ち時間とレイアウトシフトを抑えるパターン。

**プロンプト例:**

```text
ユーザープロフィール画面の全画面ローディングスピナーをスケルトンスクリーン（Skeleton Screen）に置き換えてください。アバター、ヘッダー、3カラムカードのレイアウトに合わせてください。
```

**タグ:** `ux` `loading` `perceived-performance`

**関連用語:** [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [エンプティステート](./interaction-patterns.md#エンプティステート-empty-state)

---

## アフォーダンス (Affordance)

要素の見た目や振る舞いによって「押せる」「ドラッグできる」などの操作可能性を直感的に伝える視覚的手がかり。

**プロンプト例:**

```text
ドラッグ可能なカンバンカードのアフォーダンス（Affordance）を改善してください。控えめなグリップアイコン、ホバー時の浮き上がり表現、grabカーソルを追加して並べ替え可能であることを明確にしてください。
```

**タグ:** `ux` `visual-design` `usability`

**関連用語:** [マイクロインタラクション](./interaction-patterns.md#マイクロインタラクション-micro-interaction) · [段階的開示](./interaction-patterns.md#段階的開示-progressive-disclosure)

---

## マイクロインタラクション (Micro-interaction)

スイッチの切り替えやコピー操作など単一のアクションに対する小さなアニメーションやフィードバックで、操作が受け付けられたことを即座に伝える。

**プロンプト例:**

```text
「APIキーをコピー」ボタンに控えめなマイクロインタラクション（Micro-interaction）を追加してください。クリック時にコピーアイコンをチェックマークへ切り替え、1.5秒間「コピーしました」ツールチップを表示してください。
```

**タグ:** `ux` `animation` `feedback`

**関連用語:** [アフォーダンス](./interaction-patterns.md#アフォーダンス-affordance) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui)
