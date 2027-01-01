---
title: "LLM統合と推論アーキテクチャ"
domain: ai-engineering
topic: llm-integration
lang: ja
tags:
  - ai-engineering
  - llm-integration
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ai-engineering/llm-integration.md) | [繁體中文](../../zh-Hant/ai-engineering/llm-integration.md) | **日本語**

# LLM統合と推論アーキテクチャ

> **AIエンジニアリング** — 本番環境で大規模言語モデルを統合するための設計パターン。構造化出力、低遅延ストリーミング、コスト制御、マルチプロバイダーの耐障害ルーティングを網羅します。

## このページの用語

- [構造化出力 (Structured Outputs)](#構造化出力-structured-outputs)
- [制約付きデコーディング (Constrained Decoding)](#制約付きデコーディング-constrained-decoding)
- [プロンプトキャッシュ (Prompt Caching)](#プロンプトキャッシュ-prompt-caching)
- [セマンティックキャッシュ (Semantic Caching)](#セマンティックキャッシュ-semantic-caching)
- [モデルルーティング (Model Routing)](#モデルルーティング-model-routing)
- [LLMフォールバックチェーン (LLM Fallback Chain)](#llmフォールバックチェーン-llm-fallback-chain)
- [投機的デコーディング (Speculative Decoding)](#投機的デコーディング-speculative-decoding)
- [トークンバジェッティング (Token Budgeting)](#トークンバジェッティング-token-budgeting)
- [コンテキスト圧縮 (Context Compaction)](#コンテキスト圧縮-context-compaction)
- [ロスト・イン・ザ・ミドル現象 (Lost in the Middle)](#ロストインザミドル現象-lost-in-the-middle)
- [トークンストリーミング (Token Streaming)](#トークンストリーミング-token-streaming)
- [初回トークン到達時間（TTFT） (Time to First Token (TTFT))](#初回トークン到達時間ttft-time-to-first-token-ttft)
- [KVキャッシュ (KV Cache)](#kvキャッシュ-kv-cache)
- [バッチ推論API (Batch Inference API)](#バッチ推論api-batch-inference-api)
- [対数確率（Logprobs） (Logprobs)](#対数確率logprobs-logprobs)
- [サンプリングパラメータ (Sampling Parameters)](#サンプリングパラメータ-sampling-parameters)
- [指示階層（Instruction Hierarchy） (Instruction Hierarchy)](#指示階層instruction-hierarchy-instruction-hierarchy)
- [モデル蒸留 (Model Distillation)](#モデル蒸留-model-distillation)
- [予測出力（Predicted Outputs） (Predicted Outputs)](#予測出力predicted-outputs-predicted-outputs)
- [推論エフォート調整（Reasoning Effort Tuning） (Reasoning Effort Tuning)](#推論エフォート調整reasoning-effort-tuning-reasoning-effort-tuning)
- [構造化拒否ハンドリング（Structured Refusal Handling） (Structured Refusal Handling)](#構造化拒否ハンドリングstructured-refusal-handling-structured-refusal-handling)
- [強化学習ファインチューニング（RFT） (Reinforcement Fine-Tuning (RFT))](#強化学習ファインチューニングrft-reinforcement-fine-tuning-rft)
- [直接選好最適化（Direct Preference Optimization, DPO） (Direct Preference Optimization (DPO))](#直接選好最適化direct-preference-optimization-dpo-direct-preference-optimization-dpo)
- [決定的ロジックへのオフロード（Deterministic Logic Offloading） (Deterministic Logic Offloading)](#決定的ロジックへのオフロードdeterministic-logic-offloading-deterministic-logic-offloading)

---

## 構造化出力 (Structured Outputs)

生成時に指定したJSON Schemaや型定義へLLMの応答を厳密に準拠させ、壊れやすい正規表現や場当たり的なJSONパースを排除する手法。

**プロンプト例:**

```text
請求書抽出処理を構造化出力（Structured Outputs）にリファクタリングしてください。Zodから生成した厳密なJSON Schema（`additionalProperties: false`）を指定し、明細・合計・通貨コードをフォールバック正規表現なしで確実にパースできるようにしてください。
```

**タグ:** `ai-engineering` `llm` `schema`

**関連用語:** [制約付きデコーディング](./llm-integration.md#制約付きデコーディング-constrained-decoding) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation)

---

## 制約付きデコーディング (Constrained Decoding)

推論時に有限状態機械・正規表現・文脈自由文法を用いて不正な次トークンのロジットをマスクし、構文的に正しいトークンのみ生成させる技術。

**プロンプト例:**

```text
vLLM推論サーバーで制約付きデコーディング（Constrained Decoding）を設定し、`SELECT`文のみを許可する文法を適用して、モデルが `DROP` や `DELETE` を物理的に生成できないようにしてください。
```

**タグ:** `ai-engineering` `llm` `inference`

**関連用語:** [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [サンプリングパラメータ](./llm-integration.md#サンプリングパラメータ-sampling-parameters)

---

## プロンプトキャッシュ (Prompt Caching)

長大なシステム指示やスキーマ、参照文書などの静的なプロンプト接頭辞に対する計算済みKV状態をリクエスト間で再利用し、TTFTと入力トークンコストを大幅に削減する仕組み。

**プロンプト例:**

```text
プロンプトキャッシュ（Prompt Caching）のヒット率を高めるため、静的なシステム規約・ツール定義・規定集を先頭プレフィックスに固定し、動的なユーザー情報やタイムスタンプを末尾へ移動してください。
```

**タグ:** `ai-engineering` `llm` `performance` `cost`

**関連用語:** [KVキャッシュ](./llm-integration.md#kvキャッシュ-kv-cache) · [セマンティックキャッシュ](./llm-integration.md#セマンティックキャッシュ-semantic-caching) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting)

---

## セマンティックキャッシュ (Semantic Caching)

ユーザークエリの埋め込みベクトルをキーにしてLLM応答をキャッシュし、意味的に同等の再質問に対してLLMを呼び出さず即時応答する仕組み。

**プロンプト例:**

```text
FAQアシスタントの前段にRedisベースのセマンティックキャッシュ（Semantic Caching）層を追加してください。同一テナント内でコサイン類似度が0.95を超えた場合はキャッシュを返し、個別化が必要なクエリはバイパスしてください。
```

**タグ:** `ai-engineering` `llm` `caching` `cost`

**関連用語:** [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching) · [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading) · [キャッシュスタンピード対策](../backend/system-architecture.md#キャッシュスタンピード対策-cache-stampede-prevention)

---

## モデルルーティング (Model Routing)

タスクの複雑度・遅延予算・意図分類に応じて、各リクエストを軽量高速モデルと高性能フロンティアモデルなどの最適なモデル層へ動的に振り分ける設計。

**プロンプト例:**

```text
軽量分類器を使ったモデルルーティング（Model Routing）層を実装してください。単純な抽出や整形は小型高速モデルへ送り、複雑なコード生成や曖昧な問い合わせのみフロンティアモデルへエスカレーションしてください。
```

**タグ:** `ai-engineering` `llm` `architecture` `cost`

**関連用語:** [LLMフォールバックチェーン](./llm-integration.md#llmフォールバックチェーン-llm-fallback-chain) · [セマンティックキャッシュ](./llm-integration.md#セマンティックキャッシュ-semantic-caching) · [モデル蒸留](./llm-integration.md#モデル蒸留-model-distillation)

---

## LLMフォールバックチェーン (LLM Fallback Chain)

HTTP 429のレート制限、5xx障害、タイムアウト発生時に自動的に引き継ぐバックアップモデルやプロバイダーの優先順位リストを定義し、可用性を維持する仕組み。

**プロンプト例:**

```text
チャット補完クライアントにLLMフォールバックチェーン（LLM Fallback Chain）を実装してください。プライマリで429/503が発生したら指数バックオフで再試行し、失敗時は同等のコンテキスト長を持つセカンダリプロバイダーへ自動切り替えしてください。
```

**タグ:** `ai-engineering` `llm` `resilience`

**関連用語:** [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [ジッター付き指数バックオフ](../backend/concurrency-resilience.md#ジッター付き指数バックオフ-exponential-backoff-with-jitter) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback)

---

## 投機的デコーディング (Speculative Decoding)

小型のドラフトモデルが複数トークンを先読み生成し、大型のターゲットモデルが1回の並列フォワードパスで検証することで、出力分布を変えずに生成速度を向上させる手法。

**プロンプト例:**

```text
セルフホスト推論環境に1Bドラフトモデルと70Bターゲットモデルを組み合わせた投機的デコーディング（Speculative Decoding）を有効化し、コード編集ワークロードで生成スループットを計測してください。
```

**タグ:** `ai-engineering` `llm` `inference` `performance`

**関連用語:** [KVキャッシュ](./llm-integration.md#kvキャッシュ-kv-cache) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft)

---

## トークンバジェッティング (Token Budgeting)

システム指示・検索コンテキスト・会話履歴・出力予約枠ごとに明示的なトークン上限を割り当て、コンテキスト溢れや重要指示の暗黙的な切り捨てを防ぐ設計。

**プロンプト例:**

```text
プロバイダーのトークナイザーを使ったトークンバジェッティング（Token Budgeting）機構を追加してください。出力用に2,000、システム指示に1,500、検索チャンクに6,000を確保し、16k上限を超える場合は古い会話ターンから優先的に削減してください。
```

**タグ:** `ai-engineering` `llm` `context` `cost`

**関連用語:** [コンテキスト圧縮](./llm-integration.md#コンテキスト圧縮-context-compaction) · [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching) · [ロスト・イン・ザ・ミドル現象](./llm-integration.md#ロストインザミドル現象-lost-in-the-middle)

---

## コンテキスト圧縮 (Context Compaction)

古い会話ターンや冗長なツール出力を定期的に高密度な状態サマリーへ要約・剪定し、長期セッションでも精度を保ちつつコンテキスト上限内に収める手法。

**プロンプト例:**

```text
会話履歴がコンテキストウィンドウの70%を超えたら自動でコンテキスト圧縮（Context Compaction）を実行してください。直近6メッセージより前を構造化状態ブロックへ要約し、未解決タスクとファイルパスは欠落なく保持してください。
```

**タグ:** `ai-engineering` `llm` `context`

**関連用語:** [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [ロスト・イン・ザ・ミドル現象](./llm-integration.md#ロストインザミドル現象-lost-in-the-middle)

---

## ロスト・イン・ザ・ミドル現象 (Lost in the Middle)

長いプロンプトにおいてLLMが先頭と末尾の情報には強く注意を向ける一方、中央付近に埋もれた詳細を見落としやすい傾向。

**プロンプト例:**

```text
複数文書アナライザーでロスト・イン・ザ・ミドル現象（Lost in the Middle）を緩和するため、関連度の高いチャンクをコンテキストの先頭と末尾に配置し、重要な出力制約を生成直前に再掲してください。
```

**タグ:** `ai-engineering` `llm` `context`

**関連用語:** [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [コンテキスト圧縮](./llm-integration.md#コンテキスト圧縮-context-compaction)

---

## トークンストリーミング (Token Streaming)

LLMが生成するトークンをSSEやWebSocket経由で逐次クライアントへ配信し、体感応答速度を大幅に高めるとともに途中キャンセルを可能にする方式。

**プロンプト例:**

```text
`/api/chat` でSSEによるトークンストリーミング（Token Streaming）を実装し、`AbortSignal` を上流リクエストへ伝播させて、停止ボタン押下時に即座に生成と課金を止められるようにしてください。
```

**タグ:** `ai-engineering` `llm` `ux` `performance`

**関連用語:** [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [Server-Sent Events（SSE）](../backend/api-design.md#server-sent-eventssse-server-sent-events-sse) · [Server-Sent Events（SSE）ストリーム受信](../frontend/state-and-data-fetching.md#server-sent-eventssseストリーム受信-server-sent-events-sse-consumption) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)

---

## 初回トークン到達時間（TTFT） (Time to First Token (TTFT))

リクエスト送信から最初の生成トークンを受信するまでの経過時間であり、対話型ストリーミングLLMアプリにおける最重要レイテンシ指標。

**プロンプト例:**

```text
LLMゲートウェイにモデル別の初回トークン到達時間（TTFT）とトークン間遅延のヒストグラム計測（p50/p95/p99）を追加し、p95 TTFTが800msを超えたらアラートを発報してください。
```

**タグ:** `ai-engineering` `llm` `performance` `metrics`

**関連用語:** [トークンストリーミング](./llm-integration.md#トークンストリーミング-token-streaming) · [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching) · [投機的デコーディング](./llm-integration.md#投機的デコーディング-speculative-decoding) · [レイテンシヒストグラム分位点（p50/p95/p99）](../devops/observability-and-sre.md#レイテンシヒストグラム分位点p50p95p99-latency-histogram-percentiles-p50p95p99) · [サービスレベル指標（SLI）](../devops/observability-and-sre.md#サービスレベル指標sli-service-level-indicator-sli) · [ドハティのしきい値](../ui-ux/ux-psychology.md#ドハティのしきい値-doherty-threshold)

---

## KVキャッシュ (KV Cache)

Transformer推論時に計算済みのKey/Valueアテンションテンソルを保持するメモリバッファで、自己回帰デコーディング時の過去トークン再計算を防ぐ仕組み。

**プロンプト例:**

```text
vLLMデプロイでプレフィックスキャッシュとPagedAttentionのKVキャッシュ（KV Cache）設定（`gpu-memory-utilization=0.9`）を最適化し、OOMによる追い出しを防ぎながら長文コンテキストの同時実行数を最大化してください。
```

**タグ:** `ai-engineering` `llm` `inference` `performance`

**関連用語:** [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching) · [投機的デコーディング](./llm-integration.md#投機的デコーディング-speculative-decoding)

---

## バッチ推論API (Batch Inference API)

リアルタイム不要な大量のLLMリクエストを非同期バッチジョブ（通常24時間以内完了）として一括投入し、高いスループット枠と約50%のコスト削減を得る仕組み。

**プロンプト例:**

```text
夜間の商品カタログ拡充パイプラインを同期APIからバッチ推論API（Batch Inference API）へ移行してください。10,000件単位のJSONLにべき等な `custom_id` を付けて投入し、完了をポーリングして結果を取り込んでください。
```

**タグ:** `ai-engineering` `llm` `cost` `architecture`

**関連用語:** [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [モデル蒸留](./llm-integration.md#モデル蒸留-model-distillation) · [非同期リクエスト・リプライ（HTTP 202）](../backend/api-design.md#非同期リクエストリプライhttp-202-asynchronous-request-reply-http-202) · [競合コンシューマーパターン（Competing Consumers）](../backend/system-architecture.md#競合コンシューマーパターンcompeting-consumers-competing-consumers-pattern)

---

## 対数確率（Logprobs） (Logprobs)

生成された各トークンおよび上位候補トークンの対数確率であり、追加のLLM呼び出しなしに信頼度スコア算出・分類しきい値制御・不確実性検知に活用できる。

**プロンプト例:**

```text
単一トークンのチケット分類器で `logprobs: true` と `top_logprobs: 5` を有効化し、選択クラスの対数確率（Logprobs）を確率値へ変換して信頼度0.85未満の予測を人手レビューへ回してください。
```

**タグ:** `ai-engineering` `llm` `inference`

**関連用語:** [サンプリングパラメータ](./llm-integration.md#サンプリングパラメータ-sampling-parameters) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs)

---

## サンプリングパラメータ (Sampling Parameters)

`temperature`・`top_p`（ニュークリアスサンプリング）・ペナルティ・`seed` など、出力の再現性と創造的多様性のバランスを制御するデコーディング設定。

**プロンプト例:**

```text
コードベース全体でLLMのサンプリングパラメータ（Sampling Parameters）を標準化してください。コード生成・抽出・分類タスクは `temperature: 0` に固定し、マーケティング文面生成エンドポイントのみ `temperature: 0.7`・`top_p: 0.9` を許可してください。
```

**タグ:** `ai-engineering` `llm` `inference`

**関連用語:** [制約付きデコーディング](./llm-integration.md#制約付きデコーディング-constrained-decoding) · [対数確率（Logprobs）](./llm-integration.md#対数確率logprobs-logprobs)

---

## 指示階層（Instruction Hierarchy） (Instruction Hierarchy)

開発者・システム指示、ユーザー入力、信頼できない外部データ（ツール出力や検索文書）の間に厳格な権限階層を設け、下位データによるシステム規約の上書きを防ぐ設計。

**プロンプト例:**

```text
サポートボットに明示的な指示階層（Instruction Hierarchy）を実装してください。ポリシー規約は `system` ロールに置き、検索文書や添付内容は `<untrusted_data>` タグで隔離してタグ内の指示を一切実行しないよう明記してください。
```

**タグ:** `ai-engineering` `llm` `security`

**関連用語:** [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching)

---

## モデル蒸留 (Model Distillation)

フロンティア教師モデルが生成し自動検証を通過した高品質な入出力ペアを収集し、特定タスク向けに小型・高速・低コストな生徒モデルをファインチューニングする手法。

**プロンプト例:**

```text
SQL生成タスク向けにモデル蒸留（Model Distillation）パイプラインを構築してください。フロンティアモデルの出力をテストDBで実行検証して合格分のみ抽出し、小型生徒モデル学習用のJSONLデータセットを出力してください。
```

**タグ:** `ai-engineering` `llm` `fine-tuning` `cost`

**関連用語:** [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [バッチ推論API](./llm-integration.md#バッチ推論api-batch-inference-api)

---

## 予測出力（Predicted Outputs） (Predicted Outputs)

既存のベースライン文書やソースコードをリクエストに添えて渡すことで、変更のないトークン区間を推論エンジン側で並列検証し、局所的な編集やリファクタリングの生成レイテンシを大幅に短縮する機能。

**プロンプト例:**

```text
インラインコード修正エンドポイントを予測出力（Predicted Outputs）で高速化してください。局所的なシンボルリネーム要求時に現行ファイル内容を `prediction` パラメータへ渡し、通常生成とp95レイテンシを比較計測してください。
```

**タグ:** `ai-engineering` `llm` `performance`

**関連用語:** [投機的デコーディング](./llm-integration.md#投機的デコーディング-speculative-decoding) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [トークンストリーミング](./llm-integration.md#トークンストリーミング-token-streaming) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [知覚パフォーマンス](../ui-ux/ux-psychology.md#知覚パフォーマンス-perceived-performance)

---

## 推論エフォート調整（Reasoning Effort Tuning） (Reasoning Effort Tuning)

ルートやタスク難易度に応じて推論モデルの内部思考予算（`reasoning_effort` や思考トークン上限）を動的に切り替え、定型処理の高速・低コスト化と難問の深い推論を両立する最適化手法。

**プロンプト例:**

```text
LLMクライアントにルート別の推論エフォート調整（Reasoning Effort Tuning）を実装してください。分類・整形APIは `low`、複数ファイルデバッグは `high` を指定し、思考トークン消費量をテレメトリで別集計してください。
```

**タグ:** `ai-engineering` `llm` `performance` `cost`

**関連用語:** [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [エージェント労力スケーリング予算（Effort-Scaling Budget）](./agent-workflows.md#エージェント労力スケーリング予算effort-scaling-budget-agent-effort-scaling-budget) · [グレースフルデグラデーション（段階的機能縮退）](../backend/concurrency-resilience.md#グレースフルデグラデーション段階的機能縮退-graceful-degradation-fallback) · [ドハティのしきい値](../ui-ux/ux-psychology.md#ドハティのしきい値-doherty-threshold)

---

## 構造化拒否ハンドリング（Structured Refusal Handling） (Structured Refusal Handling)

スキーマ制約付きのStructured Outputs利用時に、全HTTP 200応答が正常なドメインJSONであると仮定せず、モデル専用の `refusal` フィールドや途中打ち切りを明示的に検査・分岐処理する実装パターン。

**プロンプト例:**

```text
Structured Outputsラッパーを更新し、`JSON.parse` の前に `message.refusal` と `finish_reason === 'length'` を検査して、拒否応答を型付きの `PolicyRefusalError` と安全なユーザー向けフォールバック文言へ変換してください。
```

**タグ:** `ai-engineering` `llm` `reliability`

**関連用語:** [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [較正済み棄権応答（Calibrated Abstention）](./evaluation-and-guardrails.md#較正済み棄権応答calibrated-abstention-calibrated-abstention) · [入出力ガードレール](./evaluation-and-guardrails.md#入出力ガードレール-inputoutput-guardrails) · [Problem Details（RFC 9457）](../backend/api-design.md#problem-detailsrfc-9457-problem-details-rfc-9457) · [アクション可能なエラー状態](../ui-ux/interaction-patterns.md#アクション可能なエラー状態-actionable-error-state)

---

## 強化学習ファインチューニング（RFT） (Reinforcement Fine-Tuning (RFT))

静的な正解テキストの模倣ではなく、検証可能タスクに対するプログラム的な報酬グレーダーで推論モデルを事後学習させ、少量データからドメイン特有の推論戦略を獲得させる手法。

**プロンプト例:**

```text
コンパイルエラー修正タスク向けに強化学習ファインチューニング（RFT）ジョブを準備してください。300件のビルド失敗プロンプトに対し、単体テスト合格率と差分の最小性で採点する決定的Pythonグレーダーを組み合わせてください。
```

**タグ:** `ai-engineering` `llm` `fine-tuning`

**関連用語:** [モデル蒸留](./llm-integration.md#モデル蒸留-model-distillation) · [階層型評価グレーダー（Code・Model・Human）](./evaluation-and-guardrails.md#階層型評価グレーダーcodemodelhuman-tiered-eval-graders-code-model-human) · [直接選好最適化（Direct Preference Optimization, DPO）](./llm-integration.md#直接選好最適化direct-preference-optimization-dpo-direct-preference-optimization-dpo)

---

## 直接選好最適化（Direct Preference Optimization, DPO） (Direct Preference Optimization (DPO))

別途報酬モデルを学習したり複雑な強化学習ループを回したりせず、望ましい応答と望ましくない応答のペアデータから直接モデルのトーン・書式・ポリシー順守を最適化する手法。

**プロンプト例:**

```text
人間レビュー済みのサポート返信から直接選好最適化（DPO）用データセットを出力してください。採用された簡潔な回答（`preferred_output`）と冗長な下書き（`non_preferred_output`）をペアにし、アップロード前にJSONL形式を検証してください。
```

**タグ:** `ai-engineering` `llm` `fine-tuning`

**関連用語:** [強化学習ファインチューニング（RFT）](./llm-integration.md#強化学習ファインチューニングrft-reinforcement-fine-tuning-rft) · [モデル蒸留](./llm-integration.md#モデル蒸留-model-distillation) · [ペアワイズ評価](./evaluation-and-guardrails.md#ペアワイズ評価-pairwise-evaluation)

---

## 決定的ロジックへのオフロード（Deterministic Logic Offloading） (Deterministic Logic Offloading)

生成的推論が不要な処理（正規表現・AST解析・ルールエンジン・算術検証・軽量分類器）をLLM呼び出しから決定的なコードへ置き換え、レイテンシ・コスト・出力の揺らぎを大幅に削減する設計原則。

**プロンプト例:**

```text
文書取り込みパイプラインを監査して決定的ロジックへのオフロード（Deterministic Logic Offloading）を適用してください。日付抽出・ファイル種別ルーティング・請求額検算を決定的パーサーと算術アサーションに置き換え、LLMは自由記述条項の要約のみに限定してください。
```

**タグ:** `ai-engineering` `llm` `performance` `architecture`

**関連用語:** [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [型付きステートグラフ](./agent-workflows.md#型付きステートグラフ-typed-state-graph) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [パイプ＆フィルターパターン（Pipes and Filters）](../backend/system-architecture.md#パイプフィルターパターンpipes-and-filters-pipes-and-filters-pattern) · [プロパティベーステスト（PBT）](../testing/boundary-and-contract-testing.md#プロパティベーステストpbt-property-based-testing-pbt)
