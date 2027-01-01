---
title: "AI開発向け 技術用語集"
lang: ja
---

[English](../en/README.md) | [繁體中文](../zh-Hant/README.md) | **日本語**

# AI開発向け 技術用語集

AIコーディングエージェントと開発を進めるための、簡潔で高レバレッジな技術用語・わかりやすい解説・実践プロンプト例。

## ドメイン一覧

| ドメイン | 対象領域 | トピック |
| --- | --- | --- |
| **UI / UX** (`ui-ux`) | デザイン、レイアウト、インタラクションパターン、デザインシステム（技術非依存）。 | [インタラクションパターン](./ui-ux/interaction-patterns.md) (5語) |
| **フロントエンド** (`frontend`) | ブラウザパフォーマンス、状態管理、レンダリング、アクセシビリティ設計。 | [フロントエンドパフォーマンス](./frontend/performance.md) (5語) |
| **バックエンド** (`backend`) | API設計、データベースモデリング、システムアーキテクチャ、並行処理と耐障害性。 | [API設計とレジリエンス](./backend/api-design.md) (5語) |
| **テスト** (`testing`) | テスト戦略、モック、コントラクト・境界値テスト、信頼性検証。 | _予定_ |
| **セキュリティ** (`security`) | 認証・認可、Web/API防御、シークレット管理、暗号技術、ハードニング。 | _予定_ |
| **DevOps** (`devops`) | デプロイ戦略、コンテナ、CI/CD、オブザーバビリティ。 | _予定_ |
| **AIエンジニアリング** (`ai-engineering`) | LLM統合、RAG、エージェントワークフロー、評価とガードレール。 | _予定_ |
| **ゲーム開発** (`game-dev`) | ゲームフィール、物理演算、描画最適化、ネットワーク同期。 | [ゲームフィールとコアメカニクス](./game-dev/mechanics.md) (5語) |

## 全用語インデックス

### UI / UX

- [段階的開示 (Progressive Disclosure)](./ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure) — 最初は必要最小限の選択肢だけを表示し、詳細や高度な設定はユーザーの操作に応じて展開することで認知負荷を下げる手法。
- [エンプティステート (Empty State)](./ui-ux/interaction-patterns.md#エンプティステート-empty-state) — リストやダッシュボード、検索結果にデータがまだないときに表示する画面で、状況の説明と次のアクションへの導線を提供する。
- [スケルトンスクリーン (Skeleton Screen)](./ui-ux/interaction-patterns.md#スケルトンスクリーン-skeleton-screen) — コンテンツ読み込み中に最終レイアウトを模したプレースホルダーを表示し、体感待ち時間とレイアウトシフトを抑えるパターン。
- [アフォーダンス (Affordance)](./ui-ux/interaction-patterns.md#アフォーダンス-affordance) — 要素の見た目や振る舞いによって「押せる」「ドラッグできる」などの操作可能性を直感的に伝える視覚的手がかり。
- [マイクロインタラクション (Micro-interaction)](./ui-ux/interaction-patterns.md#マイクロインタラクション-micro-interaction) — スイッチの切り替えやコピー操作など単一のアクションに対する小さなアニメーションやフィードバックで、操作が受け付けられたことを即座に伝える。

### フロントエンド

- [楽観的UI (Optimistic UI)](./frontend/performance.md#楽観的ui-optimistic-ui) — サーバー処理の成功を見込んでユーザー操作直後に画面を先行更新し、万が一失敗した場合に元の状態へロールバックする手法。
- [デバウンス (Debounce)](./frontend/performance.md#デバウンス-debounce) — キー入力やウィンドウリサイズなどの連続イベントが一定時間止まった後に一度だけ処理を実行し、不要な呼び出しを抑える手法。
- [仮想スクロール (Virtual Scrolling)](./frontend/performance.md#仮想スクロール-virtual-scrolling) — 数千件のDOMノードをすべて描画するのではなく、スクロール表示領域内とわずかなバッファ分の項目だけを動的に描画する最適化手法。
- [コード分割 (Code Splitting)](./frontend/performance.md#コード分割-code-splitting) — JavaScriptバンドルをルートや重いコンポーネント単位の小さなチャンクに分け、必要なときにオンデマンドで読み込むことで初期表示を高速化する手法。
- [メモ化 (Memoization)](./frontend/performance.md#メモ化-memoization) — 計算コストの高い処理やコンポーネント描画の結果をキャッシュし、入力が変わらない限り再計算を省く最適化手法。

### バックエンド

- [べき等性 (Idempotency)](./backend/api-design.md#べき等性-idempotency) — 同じAPIリクエストを複数回実行しても、1回だけ実行した場合とサーバー状態が同一になる性質で、リトライ時の重複処理を防ぐ。
- [レート制限 (Rate Limiting)](./backend/api-design.md#レート制限-rate-limiting) — 一定時間内にクライアントやAPIキーが送信できるリクエスト数を制限し、悪用やトラフィック急増からバックエンドを保護する仕組み。
- [カーソルページネーション (Cursor Pagination)](./backend/api-design.md#カーソルページネーション-cursor-pagination) — 数値オフセットの代わりに直前のレコードを指す不透明なカーソルを使ってページ送りを行い、データ更新時の重複・欠落と大規模テーブルの性能劣化を防ぐ手法。
- [Webhook](./backend/api-design.md#webhook) — あるシステムでイベントが発生した際に、登録済みのURLへ自動的にHTTPリクエストを送信してリアルタイム通知する仕組み。
- [サーキットブレーカー (Circuit Breaker)](./backend/api-design.md#サーキットブレーカー-circuit-breaker) — 障害が発生している下流サービスへの呼び出しを一時的に遮断し、高速に失敗させて連鎖障害を防ぎながら回復を待つ耐障害パターン。

### ゲーム開発

- [コヨーテタイム (Coyote Time)](./game-dev/mechanics.md#コヨーテタイム-coyote-time) — キャラクターが足場の端から離れた直後でも、わずかな猶予時間内であれば通常ジャンプを受け付けることで操作の納得感と快適さを高める技法。
- [先行入力 (Input Buffering)](./game-dev/mechanics.md#先行入力-input-buffering) — 着地直前や硬直終了間際など少し早く押されたボタン入力を一定時間保持し、行動可能になった瞬間に自動発動させる仕組み。
- [ヒットストップ (Hitstop)](./game-dev/mechanics.md#ヒットストップ-hitstop) — 攻撃がヒットした瞬間に数十ミリ秒だけ動きを止める演出で、攻撃の重みや爽快感、ヒットの視認性を高める技法。
- [オブジェクトプール (Object Pooling)](./game-dev/mechanics.md#オブジェクトプール-object-pooling) — 弾丸やパーティクルなど頻繁に生成・破棄されるオブジェクトを事前に確保して再利用し、メモリ確保やGCスパイクによるフレーム落ちを防ぐ手法。
- [ステートマシン (State Machine)](./game-dev/mechanics.md#ステートマシン-state-machine) — キャラクターの振る舞いを排他的な状態（待機・走行・ジャンプ・落下など）と明確な遷移ルールに整理し、複雑な真偽値フラグの絡み合いを防ぐ設計パターン。
