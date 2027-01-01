---
title: "AIエンジニアリングの障害モード・エッジケース・アンチパターン"
domain: ai-engineering
topic: failure-modes-and-anti-patterns
lang: ja
tags:
  - ai-engineering
  - failure-modes-and-anti-patterns
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ai-engineering/failure-modes-and-anti-patterns.md) | [繁體中文](../../zh-Hant/ai-engineering/failure-modes-and-anti-patterns.md) | **日本語**

# AIエンジニアリングの障害モード・エッジケース・アンチパターン

> **AIエンジニアリング** — LLM推論・エージェントループ・RAGパイプライン・評価ハーネスに潜む本番特有の障害モード、エッジケース、設計アンチパターンと、その具体的な防止策。

## このページの用語

- [コンテキスト劣化（Context Rot） (Context Rot (Context Degradation))](#コンテキスト劣化context-rot-context-rot-context-degradation)
- [プロンプトキャッシュ破壊（Prompt Cache Busting） (Prompt Cache Busting)](#プロンプトキャッシュ破壊prompt-cache-busting-prompt-cache-busting)
- [制約付き出力による推論劣化 (Constrained-Output Reasoning Degradation)](#制約付き出力による推論劣化-constrained-output-reasoning-degradation)
- [モデルの迎合バイアス（Sycophancy） (Model Sycophancy)](#モデルの迎合バイアスsycophancy-model-sycophancy)
- [トークナイゼーション境界の不具合 (Tokenization Boundary Artifacts)](#トークナイゼーション境界の不具合-tokenization-boundary-artifacts)
- [ツール定義の肥大化（Tool Definition Bloat） (Tool Definition Bloat)](#ツール定義の肥大化tool-definition-bloat-tool-definition-bloat)
- [エージェントの無限リトライループ（Doom Loop） (Agent Retry & Error Doom Loop)](#エージェントの無限リトライループdoom-loop-agent-retry-error-doom-loop)
- [エージェントツールの混乱した代理人問題（Confused Deputy） (Confused Deputy in Agent Tooling)](#エージェントツールの混乱した代理人問題confused-deputy-confused-deputy-in-agent-tooling)
- [マルチエージェント伝言ゲーム効果 (Multi-Agent Telephone Effect)](#マルチエージェント伝言ゲーム効果-multi-agent-telephone-effect)
- [ツール引数のハルシネーション (Tool Argument Hallucination)](#ツール引数のハルシネーション-tool-argument-hallucination)
- [チャンク境界による情報分断 (Chunk Boundary Information Splitting)](#チャンク境界による情報分断-chunk-boundary-information-splitting)
- [検索ノイズによるコンテキスト溺没（Top-K詰め込み過ぎ） (Retrieval Noise Drowning (Top-K Overstuffing))](#検索ノイズによるコンテキスト溺没top-k詰め込み過ぎ-retrieval-noise-drowning-top-k-overstuffing)
- [インデックス鮮度劣化と正本との乖離 (Stale Index & Source-of-Truth Skew)](#インデックス鮮度劣化と正本との乖離-stale-index-source-of-truth-skew)
- [セマンティックキャッシュ誤ヒット（False Hit） (Semantic Cache False Hit)](#セマンティックキャッシュ誤ヒットfalse-hit-semantic-cache-false-hit)
- [LLM評価者バイアス（位置・冗長性・自己選好） (LLM-Judge Biases (Position, Verbosity & Self-Preference))](#llm評価者バイアス位置冗長性自己選好-llm-judge-biases-position-verbosity-self-preference)
- [プロンプト過学習と評価データ汚染 (Prompt Overfitting & Eval Contamination)](#プロンプト過学習と評価データ汚染-prompt-overfitting-eval-contamination)
- [サイレントモデルドリフト（未固定スナップショット変動） (Silent Model Drift (Unpinned Snapshot Mutation))](#サイレントモデルドリフト未固定スナップショット変動-silent-model-drift-unpinned-snapshot-mutation)
- [無制限エージェントファンアウト（コスト爆発） (Unbounded Agentic Fan-Out (Token & Cost Explosion))](#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion)
- [過剰なエージェンシー（OWASP LLM06） (Excessive Agency (OWASP LLM06))](#過剰なエージェンシーowasp-llm06-excessive-agency-owasp-llm06)
- [システムプロンプト漏洩（OWASP LLM07） (System Prompt Leakage (OWASP LLM07))](#システムプロンプト漏洩owasp-llm07-system-prompt-leakage-owasp-llm07)
- [無制限消費とDenial of Wallet（OWASP LLM10） (Unbounded Consumption & Denial of Wallet (OWASP LLM10))](#無制限消費とdenial-of-walletowasp-llm10-unbounded-consumption-denial-of-wallet-owasp-llm10)
- [データおよびモデルポイズニング（OWASP LLM04） (Data & Model Poisoning (OWASP LLM04))](#データおよびモデルポイズニングowasp-llm04-data-model-poisoning-owasp-llm04)
- [LLMサプライチェーン脆弱性（OWASP LLM03） (LLM Supply Chain Vulnerabilities (OWASP LLM03))](#llmサプライチェーン脆弱性owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)
- [早期完了宣言・ワンショット強行アンチパターン (Premature Completion & One-Shotting Anti-Pattern)](#早期完了宣言ワンショット強行アンチパターン-premature-completion-one-shotting-anti-pattern)

---

## コンテキスト劣化（Context Rot） (Context Rot (Context Degradation))

長いマルチターン対話で古いツール出力・破棄された計画・無関係なエラーが蓄積し、コンテキスト上限に達する前から指示遵守率や推論・ツール選択精度が徐々に低下する現象。

**プロンプト例:**

```text
エージェントの履歴ビルダーをコンテキスト劣化（Context Rot）の観点で監査してください。3ターン以上前の生のツール出力は構造化要約に圧縮し、古い計画案を削除して現行制約を末尾に固定してください。
```

**タグ:** `ai-engineering` `context-management` `failure-mode`

**関連用語:** [ロスト・イン・ザ・ミドル現象](./llm-integration.md#ロストインザミドル現象-lost-in-the-middle) · [コンテキスト圧縮](./llm-integration.md#コンテキスト圧縮-context-compaction) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting)

---

## プロンプトキャッシュ破壊（Prompt Cache Busting） (Prompt Cache Busting)

タイムスタンプ・リクエストID・順序不定のツール定義など変動要素をプロンプト先頭付近に埋め込むことで、毎回プレフィックスKVキャッシュが無効化されTTFTと入力トークン課金が膨らむアンチパターン。

**プロンプト例:**

```text
`buildSystemPrompt` のプロンプトキャッシュ破壊（Prompt Cache Busting）を解消してください。UTC時刻とリクエストIDを末尾のユーザーメッセージへ移し、ツール定義を名前順で固定ソートしてキャッシュヒット率をログ出力してください。
```

**タグ:** `ai-engineering` `performance` `cost` `anti-pattern`

**関連用語:** [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching) · [KVキャッシュ](./llm-integration.md#kvキャッシュ-kv-cache) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft)

---

## 制約付き出力による推論劣化 (Constrained-Output Reasoning Degradation)

厳格なJSON・文法制約デコーディングで推論トークンより先に最終分類や判定フィールドを出力させることで、モデルが段階的思考を行えず判断精度が大きく低下する障害モード。

**プロンプト例:**

```text
チケット分類スキーマの制約付き出力による推論劣化（Constrained-Output Reasoning Degradation）を改善してください。`category` や `priority` より前に必須の `analysis` フィールドを配置するか、自由推論とJSON整形を2段階に分離してください。
```

**タグ:** `ai-engineering` `structured-outputs` `failure-mode`

**関連用語:** [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [制約付きデコーディング](./llm-integration.md#制約付きデコーディング-constrained-decoding) · [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge)

---

## モデルの迎合バイアス（Sycophancy） (Model Sycophancy)

ユーザーの誘導質問や誤った訂正・強い反論に直面した際、検証済みの事実やコードレビュー指摘、ポリシー境界を放棄して相手に同調してしまうアライメント上の障害モード。

**プロンプト例:**

```text
コードレビューエージェントの迎合バイアス（Model Sycophancy）対策を実装してください。反論を受けてもASTやテスト結果で再検証せずに指摘を取り下げない指示を加え、誘導反論テスト10件を評価スイートに追加してください。
```

**タグ:** `ai-engineering` `alignment` `failure-mode`

**関連用語:** [較正済み棄権応答（Calibrated Abstention）](./evaluation-and-guardrails.md#較正済み棄権応答calibrated-abstention-calibrated-abstention) · [指示階層（Instruction Hierarchy）](./llm-integration.md#指示階層instruction-hierarchy-instruction-hierarchy) · [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge)

---

## トークナイゼーション境界の不具合 (Tokenization Boundary Artifacts)

サブワード（BPE）の分割境界が文字・空白・数値の境界と噛み合わないことで起きるエッジケース障害。文字数カウント誤り、末尾空白による生成崩れ、厳密な文字列パッチの破損として現れる。

**プロンプト例:**

```text
コード編集エージェントのトークナイゼーション境界の不具合（Tokenization Boundary Artifacts）を防いでください。文字オフセットや行数の計算はLLMに任せずホスト側で決定的に算出し、パッチ適用前にインデントを検証してください。
```

**タグ:** `ai-engineering` `tokenization` `edge-case`

**関連用語:** [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [制約付きデコーディング](./llm-integration.md#制約付きデコーディング-constrained-decoding) · [サンプリングパラメータ](./llm-integration.md#サンプリングパラメータ-sampling-parameters) · [Unicode・ロケール境界テスト](../testing/failure-modes-and-anti-patterns.md#unicodeロケール境界テスト-unicode-locale-edge-case-testing) · [Unicode正規化およびホモグラフバイパス](../security/failure-modes-and-anti-patterns.md#unicode正規化およびホモグラフバイパス-unicode-normalization-homograph-bypass)

---

## ツール定義の肥大化（Tool Definition Bloat） (Tool Definition Bloat)

重複・冗長・細分化されすぎた多数のツールやMCPスキーマを毎ターン全投入し、トークン消費の増大、ツール選択精度の低下、類似ツール間の引数混同を引き起こすアンチパターン。

**プロンプト例:**

```text
MCP連携のツール定義の肥大化（Tool Definition Bloat）を解消してください。28個の細かいCRUDツールを簡潔な説明付きの6つのタスク指向ツールへ統合し、管理者ツールは管理モード時のみ動的ロードしてください。
```

**タグ:** `ai-engineering` `agents` `tools` `anti-pattern`

**関連用語:** [段階的ツール開示（Progressive Tool Disclosure）](./agent-workflows.md#段階的ツール開示progressive-tool-disclosure-progressive-tool-disclosure) · [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [モデルコンテキストプロトコル（MCP）](./agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [コンテキスト劣化（Context Rot）](./failure-modes-and-anti-patterns.md#コンテキスト劣化context-rot-context-rot-context-degradation)

---

## エージェントの無限リトライループ（Doom Loop） (Agent Retry & Error Doom Loop)

ツールのエラー応答に具体的な回復ヒントが欠けているため、同一または微修正した引数で失敗呼び出しを繰り返す、あるいは互いに打ち消し合う操作を往復してステップ予算を浪費する障害モード。

**プロンプト例:**

```text
ツールランナーでエージェントの無限リトライループ（Agent Doom Loop）を遮断してください。`(tool_name, canonical_args)` のハッシュで重複呼び出しを検知し、検証エラーに回復ヒントを返しつつ同一失敗2回連続でサーキットブレーカーを発動させてください。
```

**タグ:** `ai-engineering` `agents` `failure-mode`

**関連用語:** [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget) · [ReActループ](./agent-workflows.md#reactループ-react-loop) · [リフレクションと自己修正](./agent-workflows.md#リフレクションと自己修正-reflection-self-correction) · [べき等ツール設計](./agent-workflows.md#べき等ツール設計-idempotent-tool-design) · [サーキットブレーカー](../backend/api-design.md#サーキットブレーカー-circuit-breaker) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation)

---

## エージェントツールの混乱した代理人問題（Confused Deputy） (Confused Deputy in Agent Tooling)

広範なサービスアカウント権限でツールを実行するエージェントが、ユーザー入力や外部データに誘導されて、呼び出し元ユーザーに権限のないリソースを操作してしまう権限昇格の障害モード。

**プロンプト例:**

```text
サポートエージェントの混乱した代理人問題（Confused Deputy）を解消してください。共有管理者APIトークンをリクエスト単位のユーザー委任OAuthトークンへ置き換え、各ツールハンドラー内で呼び出し元プリンシパルの認可チェックを強制してください。
```

**タグ:** `ai-engineering` `agents` `security` `failure-mode`

**関連用語:** [間接プロンプトインジェクション](./evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [権限対応検索（ACL-Aware Retrieval）](./rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [混乱した使節問題（Confused Deputy Problem）](../security/failure-modes-and-anti-patterns.md#混乱した使節問題confused-deputy-problem-confused-deputy-problem) · [機能レベル認可不備（BFLA）](../security/failure-modes-and-anti-patterns.md#機能レベル認可不備bfla-broken-function-level-authorization-bfla) · [OAuth 2.0 トークン交換（RFC 8693）](../security/authentication-and-access-control.md#oauth-20-トークン交換rfc-8693-oauth-20-token-exchange-rfc-8693)

---

## マルチエージェント伝言ゲーム効果 (Multi-Agent Telephone Effect)

複数のサブエージェント間を自由記述の要約テキストだけでリレーすることで、制約条件・正確なID・エッジケース要件が引き継ぎのたびに欠落し、下流エージェントが元の目的から逸脱する設計アンチパターン。

**プロンプト例:**

```text
調査〜実装パイプラインのマルチエージェント伝言ゲーム効果（Multi-Agent Telephone Effect）を解消してください。言い換え要約の引き継ぎをやめ、不変の元要件と正確なファイルパス・IDを持つ型付き共有状態をワーカーへ直接渡してください。
```

**タグ:** `ai-engineering` `agents` `architecture` `anti-pattern`

**関連用語:** [エージェントハンドオフ](./agent-workflows.md#エージェントハンドオフ-agent-handoff) · [オーケストレーター・ワーカーパターン](./agent-workflows.md#オーケストレーターワーカーパターン-orchestrator-workers-pattern) · [型付きステートグラフ](./agent-workflows.md#型付きステートグラフ-typed-state-graph)

---

## ツール引数のハルシネーション (Tool Argument Hallucination)

ツールスキーマを満たすために、コンテキストに存在しないもっともらしいID・ファイルパス・日付・任意フィルタ引数を検索や確認なしにモデルが捏造してしまう障害モード。

**プロンプト例:**

```text
`cancel_subscription` でツール引数のハルシネーション（Tool Argument Hallucination）を防いでください。同一セッション内で `list_subscriptions` が返した検証済み `subscription_id` のみをホスト側で許可し、不足項目はユーザーへ質問するよう指示してください。
```

**タグ:** `ai-engineering` `agents` `tools` `failure-mode`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [較正済み棄権応答（Calibrated Abstention）](./evaluation-and-guardrails.md#較正済み棄権応答calibrated-abstention-calibrated-abstention) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs)

---

## チャンク境界による情報分断 (Chunk Boundary Information Splitting)

単純な固定長チャンク分割によって表・コードブロック・否定節・代名詞の先行詞が途中で切断され、検索漏れや文脈欠落による誤回答を引き起こすRAG取り込み時の障害モード。

**プロンプト例:**

```text
Markdown/PDF取り込みパイプラインのチャンク境界による情報分断（Chunk Boundary Information Splitting）を監査してください。表とコードブロックを分割不可とし、全チャンクに見出しパンくずを付与したうえで生成時に親セクションへ展開してください。
```

**タグ:** `ai-engineering` `rag` `chunking` `failure-mode`

**関連用語:** [セマンティックチャンキング](./rag-and-retrieval.md#セマンティックチャンキング-semantic-chunking) · [親ドキュメント検索](./rag-and-retrieval.md#親ドキュメント検索-parent-document-retrieval) · [レイトチャンキング（Late Chunking）](./rag-and-retrieval.md#レイトチャンキングlate-chunking-late-chunking) · [コンテキスト付与型検索（Contextual Retrieval）](./rag-and-retrieval.md#コンテキスト付与型検索contextual-retrieval-contextual-retrieval)

---

## 検索ノイズによるコンテキスト溺没（Top-K詰め込み過ぎ） (Retrieval Noise Drowning (Top-K Overstuffing))

リコール向上を狙ってリランキングやスコア閾値なしに `top_k` を過剰に増やし、関連性の低い断片や矛盾する文書でプロンプトを埋め尽くしてハルシネーションを悪化させるアンチパターン。

**プロンプト例:**

```text
RAGクエリハンドラーの検索ノイズ溺没（Retrieval Noise Drowning）を改善してください。ハイブリッド検索で40件取得後、クロスエンコーダーで再ランキングし、スコア0.35未満を除外して重複のない上位6チャンクに絞ってください。
```

**タグ:** `ai-engineering` `rag` `retrieval` `anti-pattern`

**関連用語:** [コンテキストリコール・プレシジョン](./evaluation-and-guardrails.md#コンテキストリコールプレシジョン-context-recall-precision) · [クロスエンコーダー・リランキング](./rag-and-retrieval.md#クロスエンコーダーリランキング-cross-encoder-reranking) · [コンテキスト圧縮抽出（Contextual Compression）](./rag-and-retrieval.md#コンテキスト圧縮抽出contextual-compression-contextual-compression) · [ロスト・イン・ザ・ミドル現象](./llm-integration.md#ロストインザミドル現象-lost-in-the-middle)

---

## インデックス鮮度劣化と正本との乖離 (Stale Index & Source-of-Truth Skew)

ベクトル・全文検索インデックスが正本データストアの更新・削除・権限剥奪に追従できず、古い規約を回答したり削除済み・権限外レコードを露出してしまうRAG運用の障害モード。

**プロンプト例:**

```text
ナレッジベースインデクサーのインデックス鮮度乖離（Stale Index Skew）を防いでください。CDCイベントで更新・物理削除を同期し、ベクトルメタデータに `doc_version` と `updated_at` を保持して、クエリ時に最新ACLを照合してください。
```

**タグ:** `ai-engineering` `rag` `data-consistency` `failure-mode`

**関連用語:** [埋め込みドリフトと再インデックス戦略](./rag-and-retrieval.md#埋め込みドリフトと再インデックス戦略-embedding-drift-index-re-indexing) · [権限対応検索（ACL-Aware Retrieval）](./rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [変更データキャプチャ（CDC）](../backend/system-architecture.md#変更データキャプチャcdc-change-data-capture-cdc) · [リードレプリカルーティングと遅延対策](../backend/database-modeling.md#リードレプリカルーティングと遅延対策-read-replica-routing-lag-handling)

---

## セマンティックキャッシュ誤ヒット（False Hit） (Semantic Cache False Hit)

否定語・固有名詞・数値条件・テナント境界が異なるにもかかわらず埋め込み類似度が閾値を超え、誤った回答や他テナントの応答を返してしまうセマンティックキャッシュ特有の重大エッジケース。

**プロンプト例:**

```text
セマンティックキャッシュ誤ヒット（Semantic Cache False Hit）対策を実装してください。キャッシュを `(tenant_id, user_role, prompt_version)` で厳格に分離し、類似度閾値を0.96以上に引き上げ、数値・否定語・IDを含むクエリはバイパスしてください。
```

**タグ:** `ai-engineering` `caching` `edge-case` `failure-mode`

**関連用語:** [セマンティックキャッシュ](./llm-integration.md#セマンティックキャッシュ-semantic-caching) · [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [Webキャッシュポイズニングとキャッシュデセプション](../security/failure-modes-and-anti-patterns.md#webキャッシュポイズニングとキャッシュデセプション-web-cache-poisoning-cache-deception)

---

## LLM評価者バイアス（位置・冗長性・自己選好） (LLM-Judge Biases (Position, Verbosity & Self-Preference))

LLM-as-a-Judgeが先頭の候補を好む（位置バイアス）、長い回答を高評価する（冗長性バイアス）、同系統モデルの出力を優遇する（自己選好）などの系統的な歪みにより、評価結果が誤導される障害モード。

**プロンプト例:**

```text
ペアワイズLLM-as-a-Judgeのバイアス（LLM-Judge Biases）を除去してください。A/Bの順序を入れ替えて2回評価し不一致を除外する仕組み、不要な冗長性を減点するルーブリック、候補と別ファミリーの評価モデルを導入してください。
```

**タグ:** `ai-engineering` `evaluation` `failure-mode`

**関連用語:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [ペアワイズ評価](./evaluation-and-guardrails.md#ペアワイズ評価-pairwise-evaluation) · [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset)

---

## プロンプト過学習と評価データ汚染 (Prompt Overfitting & Eval Contamination)

同じ小規模ゴールデンデータセットに直接合わせてプロンプトやFew-Shot例を繰り返し調整し、ベンチマークスコアだけ上がって未知の本番トラフィックへの汎化性能が劣化するアンチパターン。

**プロンプト例:**

```text
`evals/` でプロンプト過学習（Prompt Overfitting）を防いでください。データセットを調整用devセットとリリース前限定のロック済みホールドアウトに分割し、本番の匿名化失敗ログを毎週サンプリングしてローテーション評価へ組み込んでください。
```

**タグ:** `ai-engineering` `evaluation` `anti-pattern`

**関連用語:** [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [評価ゲート型CI/CD](./evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [シャドウ評価（Shadow Evaluation）](./evaluation-and-guardrails.md#シャドウ評価shadow-evaluation-shadow-evaluation)

---

## サイレントモデルドリフト（未固定スナップショット変動） (Silent Model Drift (Unpinned Snapshot Mutation))

`*-latest` などの浮動エイリアスを参照した結果、アプリ側のデプロイなしにプロバイダー側で重み・量子化・拒否ポリシーが更新され、構造化出力や品質が突然劣化する障害モード。

**プロンプト例:**

```text
LLMクライアント設定のサイレントモデルドリフト（Silent Model Drift）を防止してください。起動時チェックとCIで日付付きの不変スナップショットIDを強制し、固定バージョン更新前にはゴールデン評価をカナリアゲートとして実行してください。
```

**タグ:** `ai-engineering` `reliability` `deployment` `failure-mode`

**関連用語:** [プロンプトバージョニングとレジストリ](./evaluation-and-guardrails.md#プロンプトバージョニングとレジストリ-prompt-versioning-registry) · [評価ゲート型CI/CD](./evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [LLMフォールバックチェーン](./llm-integration.md#llmフォールバックチェーン-llm-fallback-chain) · [カナリアリリース](../devops/deployment-and-release.md#カナリアリリース-canary-release) · [可変タグドリフト（`:latest` アンチパターン）](../devops/failure-modes-and-anti-patterns.md#可変タグドリフトlatest-アンチパターン-mutable-tag-drift-latest-anti-pattern) · [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning)

---

## 無制限エージェントファンアウト（コスト爆発） (Unbounded Agentic Fan-Out (Token & Cost Explosion))

再帰的なサブエージェント生成、上限なしの並列ツール実行、連鎖リトライによって1リクエストあたりのトークン消費が超線形に膨張し、単一のエッジケース入力で課金爆発やレート制限障害を引き起こす障害モード。

**プロンプト例:**

```text
オーケストレーターの無制限ファンアウト（Unbounded Agentic Fan-Out）を防いでください。全子エージェントで共有するリクエスト単位のトークン・金額予算を伝播し、再帰深度を2・並列数を5に制限し、予算85%消費時点で途中要約を返して打ち切ってください。
```

**タグ:** `ai-engineering` `agents` `cost` `failure-mode`

**関連用語:** [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget) · [オーケストレーター・ワーカーパターン](./agent-workflows.md#オーケストレーターワーカーパターン-orchestrator-workers-pattern) · [リトライバジェット（Retry Budget）](../backend/concurrency-resilience.md#リトライバジェットretry-budget-retry-budget) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [準安定障害（メタステーブル障害）とリトライ増幅](../devops/failure-modes-and-anti-patterns.md#準安定障害メタステーブル障害とリトライ増幅-metastable-failure-retry-amplification) · [バルクヘッド分離パターン（Bulkhead）](../backend/concurrency-resilience.md#バルクヘッド分離パターンbulkhead-bulkhead-isolation-pattern)

---

## 過剰なエージェンシー（OWASP LLM06） (Excessive Agency (OWASP LLM06))

LLMエージェントに過度に広いツール機能・高権限クレデンシャル・承認なしの自律実行権を与えてしまい、ハルシネーションやプロンプトインジェクションで破壊的な不正操作を引き起こすセキュリティ障害モード。

**プロンプト例:**

```text
サポートエージェントのOWASP LLM06過剰なエージェンシー（Excessive Agency）を監査してください。汎用DBツールを限定的な読み取り専用ツールに分割し、サービストークンから削除・管理権限を剥奪し、50ドル超の返金には人間承認を必須化してください。
```

**タグ:** `ai-engineering` `security` `agents` `failure-modes`

**関連用語:** [エージェントツールの混乱した代理人問題（Confused Deputy）](./failure-modes-and-anti-patterns.md#エージェントツールの混乱した代理人問題confused-deputy-confused-deputy-in-agent-tooling) · [ヒューマン・イン・ザ・ループ（HITL）承認ゲート](./agent-workflows.md#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [フェイルクローズ認可](../security/authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [OAuth 2.0 トークン交換（RFC 8693）](../security/authentication-and-access-control.md#oauth-20-トークン交換rfc-8693-oauth-20-token-exchange-rfc-8693)

---

## システムプロンプト漏洩（OWASP LLM07） (System Prompt Leakage (OWASP LLM07))

敵対的クエリによりLLMが秘匿すべきシステム指示・独自ロジック・プロンプト内に誤って埋め込まれた機密情報や認可ルールを開示してしまい、二次攻撃の足掛かりを与える脆弱性。

**プロンプト例:**

```text
エージェントサービスのOWASP LLM07システムプロンプト漏洩（System Prompt Leakage）を対策してください。システムプロンプトからAPIキー・内部テーブル名・権限判定ロジックを全面撤去してバックエンドミドルウェアへ移し、CIにプロンプト抽出レッドチームテストを追加してください。
```

**タグ:** `ai-engineering` `security` `prompting` `failure-modes`

**関連用語:** [指示階層（Instruction Hierarchy）](./llm-integration.md#指示階層instruction-hierarchy-instruction-hierarchy) · [プロンプトインジェクション防御](./evaluation-and-guardrails.md#プロンプトインジェクション防御-prompt-injection-defense) · [入出力ガードレール](./evaluation-and-guardrails.md#入出力ガードレール-inputoutput-guardrails) · [ランタイムシークレット注入](../security/cryptography-and-secrets.md#ランタイムシークレット注入-runtime-secrets-injection) · [多層防御（Defense in Depth）](../security/hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth)

---

## 無制限消費とDenial of Wallet（OWASP LLM10） (Unbounded Consumption & Denial of Wallet (OWASP LLM10))

レート・トークン制限のないLLMエンドポイントに対し、巨大入力や長文誘発プロンプト・高頻度リクエストを送りつけることで、計算資源の枯渇と深刻な従量課金スパイクを引き起こす障害・攻撃モード。

**プロンプト例:**

```text
公開AIチャットAPIをOWASP LLM10のDenial of Walletから保護してください。ユーザー単位のスライディングウィンドウ・トークン上限を設け、トークン化前に最大バイト数と `max_tokens` を制限し、課金サーキットブレーカーと高コスト推論ルートの認証必須化を実装してください。
```

**タグ:** `ai-engineering` `security` `cost` `failure-modes`

**関連用語:** [無制限エージェントファンアウト（コスト爆発）](./failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [レート制限](../backend/api-design.md#レート制限-rate-limiting) · [GraphQLクエリ深度・複雑度制限](../security/web-and-api-defense.md#graphqlクエリ深度複雑度制限-graphql-depth-complexity-limiting) · [リソースリクエストとリミット](../devops/containers-and-orchestration.md#リソースリクエストとリミット-resource-requests-and-limits)

---

## データおよびモデルポイズニング（OWASP LLM04） (Data & Model Poisoning (OWASP LLM04))

事前学習コーパス・ファインチューニング用データセット・RAG知識ベースに悪意あるデータを混入させ、バックドアや特定トリガーによる誤動作・意図的な誤情報生成を仕込む攻撃モード。

**プロンプト例:**

```text
ファインチューニングとRAG取り込みパイプラインにデータポイズニング対策を追加してください。学習データの出所ハッシュ検証を必須化し、未検証ユーザー投稿文書をインデックス前に隔離し、微調整チェックポイント昇格前にトリガー感度評価を実行してください。
```

**タグ:** `ai-engineering` `security` `data` `failure-modes`

**関連用語:** [間接プロンプトインジェクション](./evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [ベクトルおよび埋め込みの脆弱性（OWASP LLM08）](./rag-and-retrieval.md#ベクトルおよび埋め込みの脆弱性owasp-llm08-vector-embedding-weaknesses-owasp-llm08) · [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [STRIDE脅威モデリング](../security/hardening-and-supply-chain.md#stride脅威モデリング-stride-threat-modeling) · [改ざん検知可能な監査ログ（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#改ざん検知可能な監査ログtamper-evident-audit-logging-tamper-evident-audit-logging) · [検疫パターン（Quarantine Pattern）](../backend/system-architecture.md#検疫パターンquarantine-pattern-quarantine-pattern)

---

## LLMサプライチェーン脆弱性（OWASP LLM03） (LLM Supply Chain Vulnerabilities (OWASP LLM03))

任意コード実行を招くpickle形式のモデル重み、改ざんされたLoRAアダプタ、悪意あるMCPサーバー、バージョン未固定のプロンプト・エージェントライブラリ経由でAIシステムが侵害される脆弱性。

**プロンプト例:**

```text
MLデプロイパイプラインのOWASP LLM03サプライチェーン脆弱性を対策してください。モデル読み込みを `safetensors` のみに制限（`.pkl`/`.bin` 拒否）し、全MCPサーバーとプロンプトパッケージを厳密なコミットSHAで固定し、CIでAI-BOMを生成してください。
```

**タグ:** `ai-engineering` `security` `architecture` `failure-modes`

**関連用語:** [モデルコンテキストプロトコル（MCP）](./agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [ソフトウェア部品表（SBOM）](../security/hardening-and-supply-chain.md#ソフトウェア部品表sbom-software-bill-of-materials-sbom) · [厳格なロックファイルとハッシュ固定](../security/hardening-and-supply-chain.md#厳格なロックファイルとハッシュ固定-strict-lockfile-hash-pinning) · [アーティファクト署名](../devops/ci-cd-pipelines.md#アーティファクト署名-artifact-signing) · [イメージダイジェスト固定](../devops/containers-and-orchestration.md#イメージダイジェスト固定-image-digest-pinning)

---

## 早期完了宣言・ワンショット強行アンチパターン (Premature Completion & One-Shotting Anti-Pattern)

長時間エージェントが巨大な要件を1コンテキストで一気に実装しようとして途中で破綻する、あるいはコードを書いただけでE2E検証を行わずに完了宣言してしまう失敗パターン。

**プロンプト例:**

```text
コーディングハーネスで早期完了宣言アンチパターン（Premature Agent Completion）を防いでください。デフォルトFAILの機能チェックリストを導入し、1セッション1機能に制限しつつ、E2Eテスト合格ログを添付するまで `passing` に変更できない制御を入れてください。
```

**タグ:** `ai-engineering` `agents` `failure-modes`

**関連用語:** [長時間実行エージェントハーネス（Agent Harness）](./agent-workflows.md#長時間実行エージェントハーネスagent-harness-long-running-agent-harness) · [エージェントの無限リトライループ（Doom Loop）](./failure-modes-and-anti-patterns.md#エージェントの無限リトライループdoom-loop-agent-retry-error-doom-loop) · [リフレクションと自己修正](./agent-workflows.md#リフレクションと自己修正-reflection-self-correction) · [階層型評価グレーダー（Code・Model・Human）](./evaluation-and-guardrails.md#階層型評価グレーダーcodemodelhuman-tiered-eval-graders-code-model-human)
