---
title: "エージェントワークフローとツールオーケストレーション"
domain: ai-engineering
topic: agent-workflows
lang: ja
tags:
  - ai-engineering
  - agent-workflows
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ai-engineering/agent-workflows.md) | [繁體中文](../../zh-Hant/ai-engineering/agent-workflows.md) | **日本語**

# エージェントワークフローとツールオーケストレーション

> **AIエンジニアリング** — 型安全なツール実行、マルチエージェント協調、サンドボックス隔離、永続状態管理、人間の承認ゲートを備えた信頼性の高いAIエージェント設計パターン。

## このページの用語

- [ツール呼び出し（Tool Calling） (Tool Calling (Function Calling))](#ツール呼び出しtool-calling-tool-calling-function-calling)
- [モデルコンテキストプロトコル（MCP） (Model Context Protocol (MCP))](#モデルコンテキストプロトコルmcp-model-context-protocol-mcp)
- [ReActループ (ReAct Loop)](#reactループ-react-loop)
- [Plan-and-Executeパターン (Plan-and-Execute Pattern)](#plan-and-executeパターン-plan-and-execute-pattern)
- [Evaluator-Optimizerループ (Evaluator-Optimizer Loop)](#evaluator-optimizerループ-evaluator-optimizer-loop)
- [オーケストレーター・ワーカーパターン (Orchestrator-Workers Pattern)](#オーケストレーターワーカーパターン-orchestrator-workers-pattern)
- [ヒューマン・イン・ザ・ループ（HITL）承認ゲート (Human-in-the-Loop (HITL) Approval)](#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval)
- [永続エージェント実行（Durable Execution） (Durable Agent Execution)](#永続エージェント実行durable-execution-durable-agent-execution)
- [ツール実行サンドボックス隔離 (Tool Execution Sandboxing)](#ツール実行サンドボックス隔離-tool-execution-sandboxing)
- [コンテキストエンジニアリング (Context Engineering)](#コンテキストエンジニアリング-context-engineering)
- [段階的ツール開示（Progressive Tool Disclosure） (Progressive Tool Disclosure)](#段階的ツール開示progressive-tool-disclosure-progressive-tool-disclosure)
- [エージェントハンドオフ (Agent Handoff)](#エージェントハンドオフ-agent-handoff)
- [エピソード記憶・意味記憶（エージェントメモリ） (Episodic & Semantic Agent Memory)](#エピソード記憶意味記憶エージェントメモリ-episodic-semantic-agent-memory)
- [リフレクションと自己修正 (Reflection & Self-Correction)](#リフレクションと自己修正-reflection-self-correction)
- [ループガードとステップ予算 (Loop Guard & Step Budget)](#ループガードとステップ予算-loop-guard-step-budget)
- [べき等ツール設計 (Idempotent Tool Design)](#べき等ツール設計-idempotent-tool-design)
- [並列ツール実行 (Parallel Tool Execution)](#並列ツール実行-parallel-tool-execution)
- [型付きステートグラフ (Typed State Graph)](#型付きステートグラフ-typed-state-graph)
- [プログラマティックツール呼び出し（Programmatic Tool Calling） (Programmatic Tool Calling)](#プログラマティックツール呼び出しprogrammatic-tool-calling-programmatic-tool-calling)
- [長時間実行エージェントハーネス（Agent Harness） (Long-Running Agent Harness)](#長時間実行エージェントハーネスagent-harness-long-running-agent-harness)
- [アーティファクト参照渡し（Artifact Pass-by-Reference） (Artifact Pass-by-Reference)](#アーティファクト参照渡しartifact-pass-by-reference-artifact-pass-by-reference)
- [エージェントスキル（Agent Skills） (Agent Skills (Procedural Playbooks))](#エージェントスキルagent-skills-agent-skills-procedural-playbooks)
- [ツール使用例（Tool Use Examples） (Tool Use Examples (Few-Shot Tool Schemas))](#ツール使用例tool-use-examples-tool-use-examples-few-shot-tool-schemas)
- [エージェント労力スケーリング予算（Effort-Scaling Budget） (Agent Effort-Scaling Budget)](#エージェント労力スケーリング予算effort-scaling-budget-agent-effort-scaling-budget)

---

## ツール呼び出し（Tool Calling） (Tool Calling (Function Calling))

JSON Schemaによる厳密な引数定義と明確な説明を添えて外部アクションを公開し、LLMが出力した構造化リクエストをホスト側で検証・安全実行する仕組み。

```mermaid
sequenceDiagram
  participant App
  participant LLM
  participant Tool
  App->>LLM: Prompt + Tool Schemas
  LLM-->>App: tool_call(name, args)
  App->>Tool: Execute with validated args
  Tool-->>App: Structured result
  App->>LLM: Append tool result
  LLM-->>App: Final grounded answer
```

**プロンプト例:**

```text
`get_order_status` と `issue_refund` の厳格なツール呼び出し（Tool Calling）スキーマをZodで定義してください。引数説明とenum制約を明記し、検証失敗時は未処理例外ではなく構造化エラーを返してください。
```

**タグ:** `ai-engineering` `agents` `tools`

**関連用語:** [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [並列ツール実行](./agent-workflows.md#並列ツール実行-parallel-tool-execution) · [べき等ツール設計](./agent-workflows.md#べき等ツール設計-idempotent-tool-design) · [OpenAPI／スキーマ契約検証](../testing/boundary-and-contract-testing.md#openapiスキーマ契約検証-openapi-schema-contract-validation)

---

## モデルコンテキストプロトコル（MCP） (Model Context Protocol (MCP))

AIアプリやエージェントが外部ツールの発見・実行、構造化リソースの参照、プロンプトテンプレートの取得を標準化された方式で行うオープンなクライアント・サーバープロトコル。

```mermaid
flowchart LR
  Host["AI Host / IDE"] --> Client["MCP Client"]
  Client <-->|JSON-RPC| S1["MCP Server: DB"]
  Client <-->|JSON-RPC| S2["MCP Server: Git"]
  Client <-->|JSON-RPC| S3["MCP Server: Docs"]
```

**プロンプト例:**

```text
社内のJiraおよびPagerDutyの読み取り専用連携を、Streamable HTTP対応のTypeScript製MCPサーバーとして実装し、OAuth Bearer認証とツール単位のJSON Schema入力検証を組み込んでください。
```

**タグ:** `ai-engineering` `agents` `tools` `architecture`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [段階的ツール開示（Progressive Tool Disclosure）](./agent-workflows.md#段階的ツール開示progressive-tool-disclosure-progressive-tool-disclosure) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege) · [スコープ限定APIキーとプレフィックス設計](../security/authentication-and-access-control.md#スコープ限定apiキーとプレフィックス設計-scoped-api-keys-prefixing)

---

## ReActループ (ReAct Loop)

推論（Reasoning）・ツール実行（Acting）・結果観察（Observation）を交互に繰り返し、検証済みの終了条件に達するまで自律的に進めるエージェント制御ループ。

```mermaid
flowchart LR
  Goal["User Goal"] --> Think["Reason (Thought)"]
  Think --> Act["Act (Call Tool)"]
  Act --> Obs["Observe (Tool Output)"]
  Obs --> Check{"Goal Met?"}
  Check -->|No| Think
  Check -->|Yes| Final["Final Answer"]
```

**プロンプト例:**

```text
障害トリアージエージェントにステップ上限付きのReActループを実装してください。推論・読み取り専用ログ/メトリクスツール実行・結果観察を繰り返し、原因仮説が検証されるか8ステップ到達で終了させてください。
```

**タグ:** `ai-engineering` `agents` `workflows`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget) · [リフレクションと自己修正](./agent-workflows.md#リフレクションと自己修正-reflection-self-correction)

---

## Plan-and-Executeパターン (Plan-and-Execute Pattern)

高性能モデルによる事前の多段階計画立案と、高速モデルや決定的コードによる個別ステップ実行を分離し、失敗や新事実判明時のみ再計画するエージェント設計。

```mermaid
flowchart TD
  Goal["Complex Task"] --> Planner["Planner LLM: Create Step List"]
  Planner --> Exec["Executor: Run Next Step"]
  Exec --> Replan{"Adjust Plan?"}
  Replan -->|Yes| Planner
  Replan -->|More Steps| Exec
  Replan -->|Done| Result["Final Output"]
```

**プロンプト例:**

```text
マイグレーションエージェントをPlan-and-Executeパターンにリファクタリングしてください。推論モデルで型付きJSONのファイル変更計画を先に作成し、各ステップを高速モデルで実行してテスト失敗時のみ再計画してください。
```

**タグ:** `ai-engineering` `agents` `workflows`

**関連用語:** [ReActループ](./agent-workflows.md#reactループ-react-loop) · [オーケストレーター・ワーカーパターン](./agent-workflows.md#オーケストレーターワーカーパターン-orchestrator-workers-pattern) · [型付きステートグラフ](./agent-workflows.md#型付きステートグラフ-typed-state-graph)

---

## Evaluator-Optimizerループ (Evaluator-Optimizer Loop)

生成LLMと独立した評価者（決定的検証またはルーブリック付き批評LLM）を対にし、品質基準を満たすか最大反復回数に達するまで具体的な修正フィードバックで改善を繰り返すパターン。

```mermaid
flowchart LR
  Task["Input Task"] --> Gen["Generator LLM"]
  Gen --> Draft["Draft Output"]
  Draft --> Eval["Evaluator LLM (Rubric)"]
  Eval -->|Pass| Done["Accept Output"]
  Eval -->|Fail + Critique| Gen
```

**プロンプト例:**

```text
SQLレポート生成にEvaluator-Optimizerループを実装してください。生成クエリに対して `EXPLAIN` 実行とテナントフィルタ漏れ検査を行い、具体的な修正指示を最大3回までフィードバックしてください。
```

**タグ:** `ai-engineering` `agents` `workflows`

**関連用語:** [リフレクションと自己修正](./agent-workflows.md#リフレクションと自己修正-reflection-self-correction) · [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs)

---

## オーケストレーター・ワーカーパターン (Orchestrator-Workers Pattern)

中央のオーケストレーターLLMが複雑な要求を独立したサブタスクへ動的に分解し、隔離された専門ワーカーエージェントへ並列委譲して構造化結果を統合する設計。

```mermaid
flowchart TD
  Req["User Request"] --> Orch["Orchestrator LLM"]
  Orch --> W1["Worker 1: Research"]
  Orch --> W2["Worker 2: Code"]
  Orch --> W3["Worker 3: Tests"]
  W1 --> Synth["Synthesize Results"]
  W2 --> Synth
  W3 --> Synth
```

**プロンプト例:**

```text
PRレビューにオーケストレーター・ワーカーパターンを実装してください。オーケストレーターが変更ファイルを領域別に分割し、セキュリティ・性能・API契約の読み取り専用ワーカーを並列起動してJSON結果を重複排除・統合してください。
```

**タグ:** `ai-engineering` `agents` `architecture`

**関連用語:** [Plan-and-Executeパターン](./agent-workflows.md#plan-and-executeパターン-plan-and-execute-pattern) · [エージェントハンドオフ](./agent-workflows.md#エージェントハンドオフ-agent-handoff) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering)

---

## ヒューマン・イン・ザ・ループ（HITL）承認ゲート (Human-in-the-Loop (HITL) Approval)

決済・データ削除・外部メール送信などの高リスクまたは不可逆なツール実行の直前でエージェントを中断し、人間が承認・引数修正・却下を行えるようにする仕組み。

```mermaid
flowchart LR
  Agent["AI Agent"] --> Action["High-Risk Action"]
  Action --> Gate{"Human Approval?"}
  Gate -->|Approve| Exec["Execute Tool"]
  Gate -->|Edit| Adjust["Modify Params"] --> Exec
  Gate -->|Reject| Abort["Cancel & Inform Agent"]
```

**プロンプト例:**

```text
`risk: 'high'` と定義されたツール（`issue_refund` や `send_customer_email`）の実行前にHITL承認ゲートを追加してください。保留中の呼び出しをDBへ永続化して管理画面へ通知し、署名付き承認後にのみ再開してください。
```

**タグ:** `ai-engineering` `agents` `safety`

**関連用語:** [永続エージェント実行（Durable Execution）](./agent-workflows.md#永続エージェント実行durable-execution-durable-agent-execution) · [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [型付きステートグラフ](./agent-workflows.md#型付きステートグラフ-typed-state-graph) · [ステップアップ認証](../security/authentication-and-access-control.md#ステップアップ認証-step-up-authentication) · [破壊的操作の確認](../ui-ux/interaction-patterns.md#破壊的操作の確認-destructive-confirmation) · [確認ダイアログ疲れ（反射的承認）](../ui-ux/failure-modes-and-anti-patterns.md#確認ダイアログ疲れ反射的承認-confirmation-fatigue-reflexive-dismissal)

---

## 永続エージェント実行（Durable Execution） (Durable Agent Execution)

各ステップの状態・LLM応答・ツール結果を追記型チェックポイントとして永続化し、プロセス再起動やHITL待機後も完了済みステップを再実行せず安全に再開できる仕組み。

```mermaid
flowchart LR
  S1["Step 1: Plan"] --> CP1[("Checkpoint")]
  CP1 --> S2["Step 2: Tool Call"]
  S2 --> Crash["Crash / Restart"]
  Crash -.->|Resume from Checkpoint| CP1
  S2 --> CP2[("Checkpoint")]
  CP2 --> S3["Step 3: Finish"]
```

**プロンプト例:**

```text
長時間稼働するリサーチエージェントをTemporalやPostgresチェックポインター上の永続エージェント実行（Durable Execution）で構築し、`run_id` と `step_index` ごとに状態を保存して障害復旧時に完了済みステップを再実行しないようにしてください。
```

**タグ:** `ai-engineering` `agents` `reliability`

**関連用語:** [ヒューマン・イン・ザ・ループ（HITL）承認ゲート](./agent-workflows.md#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval) · [べき等ツール設計](./agent-workflows.md#べき等ツール設計-idempotent-tool-design) · [型付きステートグラフ](./agent-workflows.md#型付きステートグラフ-typed-state-graph) · [べき等バックグラウンドジョブとチェックポイント再開](../backend/concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)

---

## ツール実行サンドボックス隔離 (Tool Execution Sandboxing)

エージェントが生成したコード・シェルコマンド・ブラウザ操作を、CPU・メモリ・タイムアウト・ファイルシステム・外部通信を厳格に制限した一時的なマイクロVMやコンテナ内で隔離実行する仕組み。

**プロンプト例:**

```text
エージェント生成のPython分析スクリプトをFirecracker/E2B/gVisor等の一時サンドボックス内で実行してください。外部インターネット通信を遮断し、入力は読み取り専用マウント、15秒タイムアウト・512MBメモリ上限を設定してください。
```

**タグ:** `ai-engineering` `agents` `security`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [モデルコンテキストプロトコル（MCP）](./agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget) · [信頼できないコードのサンドボックス実行](../security/hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [ネットワークエグレスフィルタリング](../security/hardening-and-supply-chain.md#ネットワークエグレスフィルタリング-network-egress-filtering) · [SeccompとLinuxケーパビリティ削除](../security/hardening-and-supply-chain.md#seccompとlinuxケーパビリティ削除-seccomp-linux-capabilities-dropping)

---

## コンテキストエンジニアリング (Context Engineering)

エージェントの推論信頼性を最大化するため、各ターンでコンテキストウィンドウに投入する指示・ツール定義・記憶・圧縮済み観察結果を体系的に設計・選別するエンジニアリング手法。

**プロンプト例:**

```text
コーディングエージェントのターン構築処理をコンテキストエンジニアリング原則に沿ってリファクタリングしてください。生の標準出力をそのまま積むのではなく、現在の仕様・直近の差分・関連記憶・要約済みツールログのみを注入してください。
```

**タグ:** `ai-engineering` `agents` `context`

**関連用語:** [段階的ツール開示（Progressive Tool Disclosure）](./agent-workflows.md#段階的ツール開示progressive-tool-disclosure-progressive-tool-disclosure) · [コンテキスト圧縮](./llm-integration.md#コンテキスト圧縮-context-compaction) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting)

---

## 段階的ツール開示（Progressive Tool Disclosure） (Progressive Tool Disclosure)

初期状態では最小限のコアツールまたはツール検索メタツールのみを提示し、必要に応じて専門ツールのスキーマを動的ロードすることで、コンテキスト肥大化とツール選択ミスを防ぐ手法。

**プロンプト例:**

```text
60個のツールを持つワークスペースアシスタントに段階的ツール開示（Progressive Tool Disclosure）を実装してください。初期は `discover_tools` と4つの基本ツールのみを渡し、検索で一致したツールスキーマを後続ターンで動的に追加してください。
```

**タグ:** `ai-engineering` `agents` `tools` `context`

**関連用語:** [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [モデルコンテキストプロトコル（MCP）](./agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [段階的開示](../ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure)

---

## エージェントハンドオフ (Agent Handoff)

会話の主導権・限定されたツール権限・型付きの要約状態ペイロードを、専門エージェント間（トリアージから請求担当など）で明示的に引き継ぐ仕組み。

```mermaid
flowchart LR
  User["User"] --> Triage["Triage Agent"]
  Triage -->|Billing| Bill["Billing Specialist"]
  Triage -->|Tech Bug| Tech["Support Specialist"]
  Bill --> User
  Tech --> User
```

**プロンプト例:**

```text
トリアージエージェントから請求専門エージェントへ制御を移す `handoff_to_agent` ツールを実装してください。検証済みの `{ customer_id, intent, verified_facts }` ペイロードを引き渡し、有効なシステムプロンプトとツール許可リストを切り替えてください。
```

**タグ:** `ai-engineering` `agents` `workflows`

**関連用語:** [オーケストレーター・ワーカーパターン](./agent-workflows.md#オーケストレーターワーカーパターン-orchestrator-workers-pattern) · [型付きステートグラフ](./agent-workflows.md#型付きステートグラフ-typed-state-graph) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering)

---

## エピソード記憶・意味記憶（エージェントメモリ） (Episodic & Semantic Agent Memory)

過去のタスク結果（エピソード記憶）と安定した事実・好み（意味記憶）を区別してセッション横断で永続化し、スコープ付き検索・時間減衰・ユーザーによる削除を可能にする記憶アーキテクチャ。

**プロンプト例:**

```text
`user_id` で隔離されたセッション横断のエピソード記憶・意味記憶を実装してください。セッション終了時にユーザーの好みと解決済み課題の要約をタイムスタンプ付きで保存し、次回開始時に上位5件を取得しつつ削除APIも提供してください。
```

**タグ:** `ai-engineering` `agents` `memory`

**関連用語:** [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering) · [コンテキスト圧縮](./llm-integration.md#コンテキスト圧縮-context-compaction)

---

## リフレクションと自己修正 (Reflection & Self-Correction)

TypeScriptコンパイルエラー・失敗したユニットテスト・リンター警告・SQL構文エラーなどの具体的な外部検証シグナルをエージェントループへ返し、実測フィードバックに基づいて出力を自律修復させる手法。

**プロンプト例:**

```text
コードパッチエージェントに自己修正ループを追加してください。編集ごとに `tsc --noEmit` と関連テストを実行し、失敗した診断結果とスタックトレースのみをモデルへ返して最大3回まで自動修復させてください。
```

**タグ:** `ai-engineering` `agents` `reliability`

**関連用語:** [Evaluator-Optimizerループ](./agent-workflows.md#evaluator-optimizerループ-evaluator-optimizer-loop) · [ReActループ](./agent-workflows.md#reactループ-react-loop) · [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget)

---

## ループガードとステップ予算 (Loop Guard & Step Budget)

エージェントの最大反復回数・実行時間・総コストに厳格な上限を設け、同一の失敗ツール呼び出しが繰り返された際に検知して中断またはエスカレーションする安全装置。

```mermaid
flowchart LR
  Step["Agent Step"] --> Inc["Increment Counter"]
  Inc --> Check{"Steps <= Max & No Repeat?"}
  Check -->|Yes| Next["Continue Loop"] --> Step
  Check -->|No| Stop["Halt & Return Fallback"]
```

**プロンプト例:**

```text
エージェントランナーにループガードとステップ予算（Loop Guard & Step Budget）を実装してください。`max_steps: 12`、`max_cost_usd: 0.50` を強制し、同一 `(tool_name, args_hash)` が連続2回呼ばれたら回復ヒントを注入するか安全に中断してください。
```

**タグ:** `ai-engineering` `agents` `safety` `cost`

**関連用語:** [ReActループ](./agent-workflows.md#reactループ-react-loop) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation)

---

## べき等ツール設計 (Idempotent Tool Design)

状態を変更するエージェントツールに決定的なべき等キーを受け取らせ、ネットワークタイムアウトやリトライ・ワークフロー再実行時にチケット重複作成や二重課金が起きないようにする設計。

**プロンプト例:**

```text
すべての書き込み系ツール（`create_ticket`、`send_slack_alert`、`update_subscription`）をべき等ツール設計にリファクタリングしてください。`(run_id, step_index, tool_name)` から決定的な `idempotency_key` を生成し、API境界で重複排除してください。
```

**タグ:** `ai-engineering` `agents` `tools` `reliability`

**関連用語:** [べき等性](../backend/api-design.md#べき等性-idempotency) · [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [永続エージェント実行（Durable Execution）](./agent-workflows.md#永続エージェント実行durable-execution-durable-agent-execution) · [べき等バックグラウンドジョブとチェックポイント再開](../backend/concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing) · [べき等性テスト](../testing/boundary-and-contract-testing.md#べき等性テスト-idempotency-testing)

---

## 並列ツール実行 (Parallel Tool Execution)

1回のLLMターンで発行された複数の独立ツール呼び出しを `Promise.allSettled` 等で並列実行し、個別ツールの失敗を隔離しながら各 `tool_call_id` へ結果を正しく対応づける手法。

```mermaid
flowchart LR
  LLM["LLM emits 3 tool calls"] --> T1["Fetch Weather"]
  LLM --> T2["Query DB"]
  LLM --> T3["Search Docs"]
  T1 --> Join["Wait All (Promise.all)"]
  T2 --> Join
  T3 --> Join
  Join --> Next["Single Follow-up LLM Turn"]
```

**プロンプト例:**

```text
同一ターンで返された読み取り専用ツール呼び出しを同時実行上限5の `Promise.allSettled` で並列実行するようディスパッチャーを更新し、各結果を対応する `tool_call_id` にマッピングしてください。
```

**タグ:** `ai-engineering` `agents` `performance`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [有界ワーカープール（セマフォ並列制御）](../backend/concurrency-resilience.md#有界ワーカープールセマフォ並列制御-bounded-worker-pool-semaphore-concurrency) · [構造化同時実行（Structured Concurrency）](../backend/concurrency-resilience.md#構造化同時実行structured-concurrency-structured-concurrency)

---

## 型付きステートグラフ (Typed State Graph)

スキーマ検証された状態オブジェクトと決定的な遷移エッジを持つ有限状態機械・有向グラフとしてエージェントワークフローを定義し、自由なプロンプト任せにせず制御フローを予測可能にする設計。

```mermaid
stateDiagram-v2
  [*] --> GatherContext
  GatherContext --> DraftPlan
  DraftPlan --> ExecuteTool
  ExecuteTool --> VerifyOutput
  VerifyOutput --> DraftPlan: Needs Revision
  VerifyOutput --> [*]: Approved
```

**プロンプト例:**

```text
顧客オンボーディングワークフローを型付きステートグラフ（Typed State Graph）として設計してください。`classify`・`gather_docs`・`verify_kyc`・`escalate`・`complete` ノードとZod検証済みの状態遷移、ツール結果に基づく決定的ルーティングを実装してください。
```

**タグ:** `ai-engineering` `agents` `architecture`

**関連用語:** [Plan-and-Executeパターン](./agent-workflows.md#plan-and-executeパターン-plan-and-execute-pattern) · [永続エージェント実行（Durable Execution）](./agent-workflows.md#永続エージェント実行durable-execution-durable-agent-execution) · [ヒューマン・イン・ザ・ループ（HITL）承認ゲート](./agent-workflows.md#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval) · [ステートマシン](../game-dev/mechanics.md#ステートマシン-state-machine) · [UIステートマシン](../frontend/state-and-data-fetching.md#uiステートマシン-ui-state-machine)

---

## プログラマティックツール呼び出し（Programmatic Tool Calling） (Programmatic Tool Calling)

サンドボックス内でLLMがコードを生成・実行して複数ツールを非同期呼び出しし、大量の中間データをコード側でフィルタ・集計してから要約結果だけをコンテキストへ返すオーケストレーション手法。

**プロンプト例:**

```text
分析エージェントをプログラマティックツール呼び出し（Programmatic Tool Calling）へ移行してください。課金・利用量MCPエンドポイントをサンドボックスPython内の非同期関数として公開し、500件の生JSONをコンテキストに流さずコード上で集計させてください。
```

**タグ:** `ai-engineering` `agents` `tools` `context`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [モデルコンテキストプロトコル（MCP）](./agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [並列ツール実行](./agent-workflows.md#並列ツール実行-parallel-tool-execution) · [信頼できないコードのサンドボックス実行](../security/hardening-and-supply-chain.md#信頼できないコードのサンドボックス実行-sandboxed-untrusted-code-execution) · [パイプ＆フィルターパターン（Pipes and Filters）](../backend/system-architecture.md#パイプフィルターパターンpipes-and-filters-pipes-and-filters-pattern) · [ゲームプレイ・バイトコードVM](../game-dev/engine-architecture.md#ゲームプレイバイトコードvm-gameplay-bytecode-vm)

---

## 長時間実行エージェントハーネス（Agent Harness） (Long-Running Agent Harness)

進捗ログ・機能チェックリスト・Gitコミットなどの構造化引き継ぎ成果物と、セッション間のフレッシュコンテキスト検証を管理し、複数のコンテキストウィンドウをまたいでエージェントを安定稼働させる外側の実行基盤。

**プロンプト例:**

```text
夜間リファクタリング基盤向けに長時間実行エージェントハーネス（Long-Running Agent Harness）を設計してください。機械可読な `feature_list.json` と追記専用の `progress.md` を管理し、検証済みタスクごとにコミットして別コンテキストの検証セッションで完了判定してください。
```

**タグ:** `ai-engineering` `agents` `workflows` `architecture`

**関連用語:** [永続エージェント実行（Durable Execution）](./agent-workflows.md#永続エージェント実行durable-execution-durable-agent-execution) · [コンテキスト圧縮](./llm-integration.md#コンテキスト圧縮-context-compaction) · [Evaluator-Optimizerループ](./agent-workflows.md#evaluator-optimizerループ-evaluator-optimizer-loop) · [早期完了宣言・ワンショット強行アンチパターン](./failure-modes-and-anti-patterns.md#早期完了宣言ワンショット強行アンチパターン-premature-completion-one-shotting-anti-pattern) · [テストハーネス](../testing/test-architecture.md#テストハーネス-test-harness) · [べき等バックグラウンドジョブとチェックポイント再開](../backend/concurrency-resilience.md#べき等バックグラウンドジョブとチェックポイント再開-idempotent-background-jobs-checkpointing)

---

## アーティファクト参照渡し（Artifact Pass-by-Reference） (Artifact Pass-by-Reference)

サブエージェントの大きな出力やツール結果を共有ストレージへ直接保存し、エージェント間ではパス・ID・要約といった軽量ハンドルのみを受け渡すことで、コンテキスト肥大化と伝言ゲーム劣化を防ぐ設計。

**プロンプト例:**

```text
マルチエージェント調査フローをアーティファクト参照渡し（Artifact Pass-by-Reference）に変更してください。各ワーカーは詳細結果を `artifacts/<task_id>.md` に保存し、オーケストレーターには `{ artifact_path, key_claims, citation_count }` のみ返却させてください。
```

**タグ:** `ai-engineering` `agents` `context` `architecture`

**関連用語:** [オーケストレーター・ワーカーパターン](./agent-workflows.md#オーケストレーターワーカーパターン-orchestrator-workers-pattern) · [マルチエージェント伝言ゲーム効果](./failure-modes-and-anti-patterns.md#マルチエージェント伝言ゲーム効果-multi-agent-telephone-effect) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [ジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval）](./rag-and-retrieval.md#ジャストインタイムコンテキスト取得just-in-time-context-retrieval-just-in-time-context-retrieval) · [クレームチェックパターン（Claim-Check Pattern）](../backend/system-architecture.md#クレームチェックパターンclaim-check-pattern-claim-check-pattern) · [バレーキーパターン（Valet Key）](../backend/api-design.md#バレーキーパターンvalet-key-valet-key-pattern)

---

## エージェントスキル（Agent Skills） (Agent Skills (Procedural Playbooks))

簡潔な手順書（`SKILL.md` など）・参照資料・補助スクリプトを独立したバージョン管理ディレクトリにまとめ、常駐システムプロンプトを肥大化させずに必要な時だけエージェントへ専門ワークフローを読み込ませる仕組み。

**プロンプト例:**

```text
DBマイグレーション規約をオンデマンド読込のエージェントスキル（Agent Skill）として `.agents/skills/db-migrations/SKILL.md` にまとめ、トリガー説明・ロールバックチェックリスト・ドライラン検証スクリプトを同梱してください。
```

**タグ:** `ai-engineering` `agents` `context` `workflows`

**関連用語:** [段階的ツール開示（Progressive Tool Disclosure）](./agent-workflows.md#段階的ツール開示progressive-tool-disclosure-progressive-tool-disclosure) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [モデルコンテキストプロトコル（MCP）](./agent-workflows.md#モデルコンテキストプロトコルmcp-model-context-protocol-mcp) · [ツール定義の肥大化（Tool Definition Bloat）](./failure-modes-and-anti-patterns.md#ツール定義の肥大化tool-definition-bloat-tool-definition-bloat)

---

## ツール使用例（Tool Use Examples） (Tool Use Examples (Few-Shot Tool Schemas))

ツールのJSON Schema定義に加えて、引数フォーマットや日時・ID規約、任意フィールドの組み合わせを示す具体的な呼び出し例を付与し、不正または意図違いのツール呼び出しを大幅に減らす手法。

**プロンプト例:**

```text
`create_support_ticket` ツール定義に最小構成・SLAエスカレーション・複数添付の3つの具体的な `input_examples` を追加し、モデルが不正な優先度文字列や日時形式を生成するのを防いでください。
```

**タグ:** `ai-engineering` `agents` `tools` `prompting`

**関連用語:** [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [ツール引数のハルシネーション](./failure-modes-and-anti-patterns.md#ツール引数のハルシネーション-tool-argument-hallucination)

---

## エージェント労力スケーリング予算（Effort-Scaling Budget） (Agent Effort-Scaling Budget)

タスク複雑度に応じたサブエージェント数・ツール呼び出し上限・探索深度のティアをオーケストレーターのプロンプトとランタイム制御に組み込み、単純な質問への過剰消費を防ぎつつ難題に比例配分する設計。

**プロンプト例:**

```text
調査オーケストレーターに労力スケーリング予算（Effort-Scaling Budget）を導入してください。クエリを `quick`（1エージェント・最大3呼出）・`standard`（2〜3サブエージェント・各最大8呼出）・`deep`（最大5サブエージェント・各最大15呼出）に分類し、ミドルウェアで上限を強制してください。
```

**タグ:** `ai-engineering` `agents` `workflows` `cost`

**関連用語:** [オーケストレーター・ワーカーパターン](./agent-workflows.md#オーケストレーターワーカーパターン-orchestrator-workers-pattern) · [ループガードとステップ予算](./agent-workflows.md#ループガードとステップ予算-loop-guard-step-budget) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [無制限エージェントファンアウト（コスト爆発）](./failure-modes-and-anti-patterns.md#無制限エージェントファンアウトコスト爆発-unbounded-agentic-fan-out-token-cost-explosion) · [タイムアウトとデッドライン伝播](../backend/concurrency-resilience.md#タイムアウトとデッドライン伝播-timeout-deadline-propagation)
