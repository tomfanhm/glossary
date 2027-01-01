---
title: "評価・オブザーバビリティ・ガードレール"
domain: ai-engineering
topic: evaluation-and-guardrails
lang: ja
tags:
  - ai-engineering
  - evaluation-and-guardrails
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ai-engineering/evaluation-and-guardrails.md) | [繁體中文](../../zh-Hant/ai-engineering/evaluation-and-guardrails.md) | **日本語**

# 評価・オブザーバビリティ・ガードレール

> **AIエンジニアリング** — LLMやエージェントの品質測定、ネストされた実行トレース、リリース評価ゲート、プロンプトインジェクション・ハルシネーション・情報漏洩対策のための本番プラクティス。

## このページの用語

- [LLM-as-a-Judge](#llm-as-a-judge)
- [ゴールデン評価データセット (Golden Evaluation Dataset)](#ゴールデン評価データセット-golden-evaluation-dataset)
- [忠実性・グラウンデッドネス評価 (Faithfulness & Groundedness Eval)](#忠実性グラウンデッドネス評価-faithfulness-groundedness-eval)
- [コンテキストリコール・プレシジョン (Context Recall & Precision)](#コンテキストリコールプレシジョン-context-recall-precision)
- [ペアワイズ評価 (Pairwise Evaluation)](#ペアワイズ評価-pairwise-evaluation)
- [Pass@k と Pass^k 信頼性指標 (Pass@k & Pass^k Reliability)](#passk-と-passk-信頼性指標-passk-passk-reliability)
- [トラジェクトリ評価（実行軌跡評価） (Trajectory Evaluation)](#トラジェクトリ評価実行軌跡評価-trajectory-evaluation)
- [プロンプトインジェクション防御 (Prompt Injection Defense)](#プロンプトインジェクション防御-prompt-injection-defense)
- [間接プロンプトインジェクション (Indirect Prompt Injection)](#間接プロンプトインジェクション-indirect-prompt-injection)
- [入出力ガードレール (Input/Output Guardrails)](#入出力ガードレール-inputoutput-guardrails)
- [プロンプトPIIマスキング・トークン化 (PII Redaction & Tokenization)](#プロンプトpiiマスキングトークン化-pii-redaction-tokenization)
- [ハルシネーション検知 (Hallucination Detection)](#ハルシネーション検知-hallucination-detection)
- [LLMトレーシングとスパン可観測性 (LLM Tracing & Span Observability)](#llmトレーシングとスパン可観測性-llm-tracing-span-observability)
- [プロンプトバージョニングとレジストリ (Prompt Versioning & Registry)](#プロンプトバージョニングとレジストリ-prompt-versioning-registry)
- [シャドウ評価（Shadow Evaluation） (Shadow Evaluation)](#シャドウ評価shadow-evaluation-shadow-evaluation)
- [自動レッドチーミング (Automated Red Teaming)](#自動レッドチーミング-automated-red-teaming)
- [評価ゲート型CI/CD (Eval-Gated CI/CD)](#評価ゲート型cicd-eval-gated-cicd)
- [較正済み棄権応答（Calibrated Abstention） (Calibrated Abstention)](#較正済み棄権応答calibrated-abstention-calibrated-abstention)
- [能力評価と回帰評価の分離（Capability vs. Regression Evals） (Capability vs. Regression Evals)](#能力評価と回帰評価の分離capability-vs-regression-evals-capability-vs-regression-evals)
- [階層型評価グレーダー（Code・Model・Human） (Tiered Eval Graders (Code, Model, Human))](#階層型評価グレーダーcodemodelhuman-tiered-eval-graders-code-model-human)
- [評価駆動開発（Eval-Driven Development） (Eval-Driven Development (EDD))](#評価駆動開発eval-driven-development-eval-driven-development-edd)
- [本番トレース評価フライホイール（Production-Trace Eval Flywheel） (Production-Trace Eval Flywheel)](#本番トレース評価フライホイールproduction-trace-eval-flywheel-production-trace-eval-flywheel)
- [不適切な出力処理対策（OWASP LLM05） (Improper Output Handling Defense)](#不適切な出力処理対策owasp-llm05-improper-output-handling-defense)
- [評価トランスクリプト監査とグレーダー較正（Transcript Review） (Eval Transcript Review & Grader Calibration)](#評価トランスクリプト監査とグレーダー較正transcript-review-eval-transcript-review-grader-calibration)

---

## LLM-as-a-Judge

明確な採点ルーブリック・少数ショット基準例・二値または狭い尺度を与えた高性能LLMで自由記述出力を大規模評価し、人手評価との一致率を定期検証する手法。

**プロンプト例:**

```text
顧客サポート返信案向けのLLM-as-a-Judge評価器を実装してください。構造化出力で `{ reasoning, pass, failure_category }` を返し、規約準拠の二値ルーブリックと人手ラベル50件に対するCohenのκ係数算出スクリプトを用意してください。
```

**タグ:** `ai-engineering` `evaluation` `quality`

**関連用語:** [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [ペアワイズ評価](./evaluation-and-guardrails.md#ペアワイズ評価-pairwise-evaluation) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [テストオラクル設計](../testing/reliability-and-test-quality.md#テストオラクル設計-test-oracle-design) · [メタモルフィックテスト](../testing/boundary-and-contract-testing.md#メタモルフィックテスト-metamorphic-testing)

---

## ゴールデン評価データセット (Golden Evaluation Dataset)

プロンプト・検索・モデル変更時のデグレードを防ぐため、代表的な本番入力・エッジケース・期待結果やアサーションを厳選してバージョン管理するベンチマークデータセット。

**プロンプト例:**

```text
`evals/datasets/support-v1.jsonl` にバージョン管理されたゴールデン評価データセットを作成してください。エッジケースや回答不能ケースを含む匿名化済み本番クエリ60件、期待ソース文書ID、自動回帰テスト用アサーションを定義してください。
```

**タグ:** `ai-engineering` `evaluation` `testing`

**関連用語:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [評価ゲート型CI/CD](./evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [トラジェクトリ評価（実行軌跡評価）](./evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [承認テスト（Approval Testing）](../testing/test-architecture.md#承認テストapproval-testing-approval-testing) · [テストオラクル設計](../testing/reliability-and-test-quality.md#テストオラクル設計-test-oracle-design)

---

## 忠実性・グラウンデッドネス評価 (Faithfulness & Groundedness Eval)

生成回答に含まれる個々の事実主張のうち、検索コンテキストによって厳密に裏付けられる割合を測定し、検索漏れと生成ハルシネーションを切り分ける評価指標。

**プロンプト例:**

```text
RAG評価ハーネスに忠実性評価（Faithfulness Eval）を追加してください。生成回答を原子主張に分解して検索チャンクによる裏付けを検証し、平均忠実性が0.92未満なら失敗としてください。
```

**タグ:** `ai-engineering` `evaluation` `rag`

**関連用語:** [引用グラウンディング](./rag-and-retrieval.md#引用グラウンディング-citation-grounding) · [ハルシネーション検知](./evaluation-and-guardrails.md#ハルシネーション検知-hallucination-detection) · [コンテキストリコール・プレシジョン](./evaluation-and-guardrails.md#コンテキストリコールプレシジョン-context-recall-precision)

---

## コンテキストリコール・プレシジョン (Context Recall & Precision)

根拠となる正解パッセージを漏れなく取得できたか（リコール）と、関連チャンクがノイズより上位に並んでいるか（プレシジョン）を測定し、検索器を独立に最適化するためのRAG指標。

**プロンプト例:**

```text
RAGベンチマークを検索指標と生成指標に分離し、正解チャンクIDに対してContext Recall@10・Context Precision@5・MRRを算出して、ハイブリッド検索とリランキングを独立にチューニングできるようにしてください。
```

**タグ:** `ai-engineering` `evaluation` `rag`

**関連用語:** [忠実性・グラウンデッドネス評価](./evaluation-and-guardrails.md#忠実性グラウンデッドネス評価-faithfulness-groundedness-eval) · [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [クロスエンコーダー・リランキング](./rag-and-retrieval.md#クロスエンコーダーリランキング-cross-encoder-reranking)

---

## ペアワイズ評価 (Pairwise Evaluation)

2つの候補プロンプトやモデルの出力をブラインドA/B形式で直接比較し、提示順序を入れ替えて位置バイアスを相殺する手法。絶対スコア採点より高い一貫性が得られる。

**プロンプト例:**

```text
100件のゴールデンセットで `prompt_v2` と `prompt_v1` を比較するペアワイズ評価ランナーを作成してください。各ペアをA/B順序入れ替えで2回評価し、一貫した勝敗のみ集計して95%信頼区間付きの勝率を出力してください。
```

**タグ:** `ai-engineering` `evaluation` `quality`

**関連用語:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [差分テスト（Differential Testing）](../testing/boundary-and-contract-testing.md#差分テストdifferential-testing-differential-testing)

---

## Pass@k と Pass^k 信頼性指標 (Pass@k & Pass^k Reliability)

非決定的なLLMやエージェントを複数回試行して評価する指標。`pass@k` はk回中1回以上成功する能力上限、`pass^k` はk回すべて成功する本番安定性を表す。

**プロンプト例:**

```text
エージェントベンチマークランナーを更新し、各テストケースを独立して5回試行して `pass@5` と `pass^5` の両方を報告し、単発テストでは見逃される不安定なツール呼び出しを検知できるようにしてください。
```

**タグ:** `ai-engineering` `evaluation` `agents`

**関連用語:** [トラジェクトリ評価（実行軌跡評価）](./evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [サンプリングパラメータ](./llm-integration.md#サンプリングパラメータ-sampling-parameters) · [フレーキーテスト隔離（Quarantine）](../testing/reliability-and-test-quality.md#フレーキーテスト隔離quarantine-flaky-test-quarantine) · [フレーキーリトライ隠蔽](../testing/failure-modes-and-anti-patterns.md#フレーキーリトライ隠蔽-flaky-retry-masking)

---

## トラジェクトリ評価（実行軌跡評価） (Trajectory Evaluation)

最終的なテキスト回答だけでなく、どのツールをどの引数・順序で何回呼び出したかというエージェントの実行軌跡全体を検証・採点する評価手法。

**プロンプト例:**

```text
サポートエージェントのテストスイートにトラジェクトリ評価（Trajectory Evaluation）を追加してください。`issue_refund` の前に必ず `lookup_order` が呼ばれること、読み取り質問で書き込みツールが呼ばれないこと、総呼び出し回数が4回以下であることを検証してください。
```

**タグ:** `ai-engineering` `evaluation` `agents`

**関連用語:** [Pass@k と Pass^k 信頼性指標](./evaluation-and-guardrails.md#passk-と-passk-信頼性指標-passk-passk-reliability) · [LLMトレーシングとスパン可観測性](./evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [ツール呼び出し（Tool Calling）](./agent-workflows.md#ツール呼び出しtool-calling-tool-calling-function-calling) · [モデルベース／ステートマシンテスト](../testing/boundary-and-contract-testing.md#モデルベースステートマシンテスト-model-based-state-machine-testing)

---

## プロンプトインジェクション防御 (Prompt Injection Defense)

権限分離・最小権限ツール設計・構造化デリミタ・決定的な出力/アクション検証を組み合わせた多層防御により、信頼できない入力によるエージェント乗っ取りを防ぐ手法。

**プロンプト例:**

```text
文書要約エージェントにプロンプトインジェクション防御を実装してください。文書本文をタグ付きブロックに隔離し、要約ターンではツール呼び出し権限を外し、出力URLを許可リストで検証してください。
```

**タグ:** `ai-engineering` `security` `guardrails`

**関連用語:** [間接プロンプトインジェクション](./evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [指示階層（Instruction Hierarchy）](./llm-integration.md#指示階層instruction-hierarchy-instruction-hierarchy) · [入出力ガードレール](./evaluation-and-guardrails.md#入出力ガードレール-inputoutput-guardrails) · [多層防御（Defense in Depth）](../security/hardening-and-supply-chain.md#多層防御defense-in-depth-defense-in-depth) · [最小権限の原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小権限の原則principle-of-least-privilege-principle-of-least-privilege)

---

## 間接プロンプトインジェクション (Indirect Prompt Injection)

Webページ・メール・PDF・チケットなどエージェントが取得する外部データ内に悪意ある指示を埋め込み、機密情報の持ち出しや不正ツール実行を誘発する攻撃手法。

**プロンプト例:**

```text
メールトリアージエージェントの間接プロンプトインジェクション対策を実装してください。メール本文を非信頼データとして扱い、クエリ文字列で情報を抜き出すMarkdown画像レンダリングを禁止し、外部送信アクションはHITL承認必須にしてください。
```

**タグ:** `ai-engineering` `security` `rag` `agents`

**関連用語:** [プロンプトインジェクション防御](./evaluation-and-guardrails.md#プロンプトインジェクション防御-prompt-injection-defense) · [指示階層（Instruction Hierarchy）](./llm-integration.md#指示階層instruction-hierarchy-instruction-hierarchy) · [ヒューマン・イン・ザ・ループ（HITL）承認ゲート](./agent-workflows.md#ヒューマンインザループhitl承認ゲート-human-in-the-loop-hitl-approval) · [コンテキスト対応出力エンコードとHTMLサニタイズ](../security/web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [SSRF対策と送信先許可リスト](../security/web-and-api-defense.md#ssrf対策と送信先許可リスト-ssrf-prevention-egress-allowlisting) · [二次インジェクション（Second-Order Injection）](../security/failure-modes-and-anti-patterns.md#二次インジェクションsecond-order-injection-second-order-injection)

---

## 入出力ガードレール (Input/Output Guardrails)

メインLLMと並列または前後で動作する低遅延の決定的チェックと軽量分類器により、話題制限・ポリシー準拠・有害表現防止・スキーマ整合性をユーザー到達前に強制する仕組み。

**プロンプト例:**

```text
金融チャットゲートウェイに非同期の入出力ガードレールを追加してください。入力時に話題制限とインジェクション分類器を並列実行し、出力ストリームから無許可の投資助言や内部ID漏洩を検知・遮断してください。
```

**タグ:** `ai-engineering` `guardrails` `safety`

**関連用語:** [プロンプトインジェクション防御](./evaluation-and-guardrails.md#プロンプトインジェクション防御-prompt-injection-defense) · [プロンプトPIIマスキング・トークン化](./evaluation-and-guardrails.md#プロンプトpiiマスキングトークン化-pii-redaction-tokenization) · [較正済み棄権応答（Calibrated Abstention）](./evaluation-and-guardrails.md#較正済み棄権応答calibrated-abstention-calibrated-abstention)

---

## プロンプトPIIマスキング・トークン化 (PII Redaction & Tokenization)

外部LLM APIへ送信する前に氏名・メール・電話番号・カード番号などの個人情報を可逆なプレースホルダー（例：`<PERSON_1>`）へ置換し、許可された項目のみ応答時に復元するプライバシー保護手法。

**プロンプト例:**

```text
全外部LLM呼び出しの前段にPIIマスキング・トークン化ミドルウェアを追加してください。メール・電話番号・マイナンバー等をリクエスト単位のトークン（`<EMAIL_1>`）に置換し、対応表は一時メモリのみに保持してトレースには一切記録しないでください。
```

**タグ:** `ai-engineering` `security` `guardrails` `privacy`

**関連用語:** [入出力ガードレール](./evaluation-and-guardrails.md#入出力ガードレール-inputoutput-guardrails) · [LLMトレーシングとスパン可観測性](./evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs) · [アプリケーション層フィールドレベル暗号化](../security/cryptography-and-secrets.md#アプリケーション層フィールドレベル暗号化-application-layer-field-level-encryption)

---

## ハルシネーション検知 (Hallucination Detection)

自然言語推論（NLI）含意モデル・検索元文書との主張単位照合・対数確率の不確実性を用いて、根拠のない虚偽主張をリアルタイムで検知・遮断する仕組み。

**プロンプト例:**

```text
医療サマリーエンドポイントにリアルタイムのハルシネーション検知ゲートを追加してください。軽量NLIモデルで生成各文とカルテ原文の含意関係を検証し、矛盾または根拠不明な主張を医師レビュー対象としてフラグ付けしてください。
```

**タグ:** `ai-engineering` `guardrails` `reliability`

**関連用語:** [忠実性・グラウンデッドネス評価](./evaluation-and-guardrails.md#忠実性グラウンデッドネス評価-faithfulness-groundedness-eval) · [引用グラウンディング](./rag-and-retrieval.md#引用グラウンディング-citation-grounding) · [対数確率（Logprobs）](./llm-integration.md#対数確率logprobs-logprobs)

---

## LLMトレーシングとスパン可観測性 (LLM Tracing & Span Observability)

検索・プロンプトバージョン・モデル設定・ツール実行・遅延・トークンコストをOpenTelemetry互換の階層スパンとして記録し、障害調査と本番データからの評価ケース抽出を可能にする仕組み。

**プロンプト例:**

```text
RAGおよびエージェントパイプラインにOpenTelemetry GenAIセマンティック規約準拠のLLMトレーシングを組み込み、検索・リランキング・LLM呼び出し・ツール実行・プロンプトバージョン・コストを階層スパンで記録してください。
```

**タグ:** `ai-engineering` `observability` `operations`

**関連用語:** [トラジェクトリ評価（実行軌跡評価）](./evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [初回トークン到達時間（TTFT）](./llm-integration.md#初回トークン到達時間ttft-time-to-first-token-ttft) · [プロンプトPIIマスキング・トークン化](./evaluation-and-guardrails.md#プロンプトpiiマスキングトークン化-pii-redaction-tokenization) · [OpenTelemetry（OTel）計装](../devops/observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [分散トレーシング](../devops/observability-and-sre.md#分散トレーシング-distributed-tracing) · [相関ID伝播](../devops/observability-and-sre.md#相関id伝播-correlation-id-propagation)

---

## プロンプトバージョニングとレジストリ (Prompt Versioning & Registry)

プロンプトテンプレート・モデルID・サンプリング設定を型付き変数スキーマと環境ラベル付きの不変バージョンとして管理し、監査・差分比較・即時ロールバックを可能にする仕組み。

**プロンプト例:**

```text
ハードコードされたシステムプロンプトを型付きプロンプトレジストリ（`prompts/<name>/v<n>.yaml`）へ抽出し、Zod変数検証とトレースへの不変ハッシュ記録、設定フラグ1つでの即時ロールバックを実装してください。
```

**タグ:** `ai-engineering` `operations` `governance`

**関連用語:** [評価ゲート型CI/CD](./evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [LLMトレーシングとスパン可観測性](./evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [シャドウ評価（Shadow Evaluation）](./evaluation-and-guardrails.md#シャドウ評価shadow-evaluation-shadow-evaluation) · [GitOps](../devops/deployment-and-release.md#gitops)

---

## シャドウ評価（Shadow Evaluation） (Shadow Evaluation)

本番リクエストの一部を非同期で候補モデルや新プロンプトへ複製実行し、ユーザーへは影響を与えずに実トラフィック上の遅延・コスト・スキーマ適合率・品質スコアを比較検証する手法。

**プロンプト例:**

```text
LLMゲートウェイに非同期シャドウ評価モードを追加してください。本番リクエストの5%をバックグラウンドで候補小型モデルへミラーリングし、ユーザー応答に影響させずに遅延・コスト差・品質スコアを比較記録してください。
```

**タグ:** `ai-engineering` `evaluation` `operations`

**関連用語:** [ペアワイズ評価](./evaluation-and-guardrails.md#ペアワイズ評価-pairwise-evaluation) · [プロンプトバージョニングとレジストリ](./evaluation-and-guardrails.md#プロンプトバージョニングとレジストリ-prompt-versioning-registry) · [モデルルーティング](./llm-integration.md#モデルルーティング-model-routing) · [トラフィックシャドーイング](../devops/deployment-and-release.md#トラフィックシャドーイング-traffic-shadowing) · [カナリアリリース](../devops/deployment-and-release.md#カナリアリリース-canary-release)

---

## 自動レッドチーミング (Automated Red Teaming)

ジェイルブレイク・システムプロンプト抽出・間接インジェクション・PII漏洩・不正ツール悪用などの敵対的プローブを自動実行し、リリース前にAIアプリの脆弱性を洗い出す手法。

**プロンプト例:**

```text
リリース前ワークフローに自動レッドチーミング（Promptfoo redteam等）を組み込み、システムプロンプト抽出・不正返金ツール実行・テナント越境漏洩の敵対的テストを実行し、攻撃成功率が0%を超えたら失敗させてください。
```

**タグ:** `ai-engineering` `security` `evaluation`

**関連用語:** [プロンプトインジェクション防御](./evaluation-and-guardrails.md#プロンプトインジェクション防御-prompt-injection-defense) · [間接プロンプトインジェクション](./evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [入出力ガードレール](./evaluation-and-guardrails.md#入出力ガードレール-inputoutput-guardrails) · [STRIDE脅威モデリング](../security/hardening-and-supply-chain.md#stride脅威モデリング-stride-threat-modeling) · [SAST・DASTセキュリティゲート](../security/hardening-and-supply-chain.md#sastdastセキュリティゲート-sast-dast-security-gates)

---

## 評価ゲート型CI/CD (Eval-Gated CI/CD)

プロンプト・検索設定・ツールスキーマ・モデルバージョンの変更時にPRチェックとしてオフライン評価を自動実行し、精度・忠実性・遅延が許容範囲を超えて悪化した場合はマージを阻止する運用。

**プロンプト例:**

```text
`prompts/**` または `src/rag/**` の変更時に動く評価ゲート型CI/CDのGitHub Actionsを追加してください。ゴールデンデータセット評価を実行してPRに指標差分表をコメントし、忠実性やスキーマ適合率が2%超低下したら失敗させてください。
```

**タグ:** `ai-engineering` `evaluation` `operations`

**関連用語:** [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [プロンプトバージョニングとレジストリ](./evaluation-and-guardrails.md#プロンプトバージョニングとレジストリ-prompt-versioning-registry) · [忠実性・グラウンデッドネス評価](./evaluation-and-guardrails.md#忠実性グラウンデッドネス評価-faithfulness-groundedness-eval) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates) · [デプロイ環境承認ゲート](../devops/ci-cd-pipelines.md#デプロイ環境承認ゲート-deployment-environment-approval-gate) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard)

---

## 較正済み棄権応答（Calibrated Abstention） (Calibrated Abstention)

検索コンテキストが空・矛盾・低信頼度の際に推測で回答を捏造せず、構造化された「根拠不足」応答を返すよう明示的に制御・しきい値設定・評価する設計。

**プロンプト例:**

```text
コンプライアンスQ&Aボットに較正済み棄権応答（Calibrated Abstention）を実装してください。リランク最高スコアが0.30未満、または根拠条項を引用できない場合は `{ status: 'abstain', reason, suggested_escalation }` を返し、評価スイートで棄権の適合率・再現率を計測してください。
```

**タグ:** `ai-engineering` `guardrails` `reliability`

**関連用語:** [忠実性・グラウンデッドネス評価](./evaluation-and-guardrails.md#忠実性グラウンデッドネス評価-faithfulness-groundedness-eval) · [ハルシネーション検知](./evaluation-and-guardrails.md#ハルシネーション検知-hallucination-detection) · [対数確率（Logprobs）](./llm-integration.md#対数確率logprobs-logprobs) · [部分失敗・縮退状態UI](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗縮退状態ui-partial-failure-degraded-state-ui)

---

## 能力評価と回帰評価の分離（Capability vs. Regression Evals） (Capability vs. Regression Evals)

限界性能を伸ばすための低合格率な能力評価（Capability Evals）と、デグレードを防ぐ約100%合格必須の回帰評価（Regression Evals）を分離し、安定攻略した能力タスクを回帰スイートへ昇格させる運用。

**プロンプト例:**

```text
コーディングエージェントの評価を `evals/regression/`（CIで98%以上必須）と `evals/capability/`（高度な複数ファイルリファクタリング計測）に分離し、3回連続でpass@1が95%を超えたタスクを回帰側へ昇格するスクリプトを作ってください。
```

**タグ:** `ai-engineering` `evaluation` `testing`

**関連用語:** [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [評価ゲート型CI/CD](./evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [Pass@k と Pass^k 信頼性指標](./evaluation-and-guardrails.md#passk-と-passk-信頼性指標-passk-passk-reliability) · [評価駆動開発（Eval-Driven Development）](./evaluation-and-guardrails.md#評価駆動開発eval-driven-development-eval-driven-development-edd) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard) · [しきい値テスト（スレッショルドテスト）](../testing/reliability-and-test-quality.md#しきい値テストスレッショルドテスト-threshold-test)

---

## 階層型評価グレーダー（Code・Model・Human） (Tiered Eval Graders (Code, Model, Human))

高速で決定的なコードベース評価（単体テスト・状態検証）を最優先に置き、自由記述の品質のみルーブリック付きモデル評価で補い、定期的な人間評価で自動採点を較正する多層設計。

**プロンプト例:**

```text
SQLエージェント向けに階層型評価グレーダー（Tiered Eval Graders）を実装してください。まず決定的なクエリ実行・結果一致チェックを行い、合格分のみ説明の明瞭さをルーブリック付きLLMジャッジで採点し、5%を週次の人間較正用に抽出してください。
```

**タグ:** `ai-engineering` `evaluation` `reliability`

**関連用語:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [トラジェクトリ評価（実行軌跡評価）](./evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [LLM評価者バイアス（位置・冗長性・自己選好）](./failure-modes-and-anti-patterns.md#llm評価者バイアス位置冗長性自己選好-llm-judge-biases-position-verbosity-self-preference) · [評価トランスクリプト監査とグレーダー較正（Transcript Review）](./evaluation-and-guardrails.md#評価トランスクリプト監査とグレーダー較正transcript-review-eval-transcript-review-grader-calibration) · [テストオラクル設計](../testing/reliability-and-test-quality.md#テストオラクル設計-test-oracle-design) · [テスティングトロフィー](../testing/test-architecture.md#テスティングトロフィー-testing-trophy)

---

## 評価駆動開発（Eval-Driven Development） (Eval-Driven Development (EDD))

プロンプトやツール・モデルを変更する前にタスク固有の評価データセット・採点基準・ベースライン指標を確立し、主観的な手確認ではなく定量的な評価改善をリリース条件とする開発手法。

**プロンプト例:**

```text
チケット振り分けプロンプトを書き換える前に評価駆動開発（Eval-Driven Development）を適用してください。曖昧な意図を含む50件のラベル付きJSONLベンチマークを作成し、現行ベースラインのF1とレイテンシを記録してから改善を検証してください。
```

**タグ:** `ai-engineering` `evaluation` `workflows`

**関連用語:** [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [評価ゲート型CI/CD](./evaluation-and-guardrails.md#評価ゲート型cicd-eval-gated-cicd) · [能力評価と回帰評価の分離（Capability vs. Regression Evals）](./evaluation-and-guardrails.md#能力評価と回帰評価の分離capability-vs-regression-evals-capability-vs-regression-evals) · [プロンプトバージョニングとレジストリ](./evaluation-and-guardrails.md#プロンプトバージョニングとレジストリ-prompt-versioning-registry) · [実例による仕様（テスト・アズ・データ）](../testing/boundary-and-contract-testing.md#実例による仕様テストアズデータ-specification-by-example-tests-as-data) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard) · [シフトレフト品質ゲート](../devops/ci-cd-pipelines.md#シフトレフト品質ゲート-shift-left-pipeline-quality-gates)

---

## 本番トレース評価フライホイール（Production-Trace Eval Flywheel） (Production-Trace Eval Flywheel)

本番環境で発生した失敗・低評価・エッジケースのLLMトレースを継続的に収集し、PII除去と期待値ラベル付けを経て回帰評価スイートへ還元することで、実運用の不具合を再発防止する循環設計。

**プロンプト例:**

```text
本番トレース評価フライホイール（Production-Trace Eval Flywheel）を構築してください。OpenTelemetryから低評価やツールエラー付きトレースを抽出し、PIIをマスキングしてテストケース草案に変換し、承認分を `evals/regression.jsonl` に追加する週次PRを作成してください。
```

**タグ:** `ai-engineering` `evaluation` `observability`

**関連用語:** [LLMトレーシングとスパン可観測性](./evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [プロンプトPIIマスキング・トークン化](./evaluation-and-guardrails.md#プロンプトpiiマスキングトークン化-pii-redaction-tokenization) · [ゴールデン評価データセット](./evaluation-and-guardrails.md#ゴールデン評価データセット-golden-evaluation-dataset) · [能力評価と回帰評価の分離（Capability vs. Regression Evals）](./evaluation-and-guardrails.md#能力評価と回帰評価の分離capability-vs-regression-evals-capability-vs-regression-evals) · [分散トレーシング](../devops/observability-and-sre.md#分散トレーシング-distributed-tracing) · [OpenTelemetry（OTel）計装](../devops/observability-and-sre.md#opentelemetryotel計装-opentelemetry-otel-instrumentation) · [回帰テストガード](../testing/reliability-and-test-quality.md#回帰テストガード-regression-test-guard)

---

## 不適切な出力処理対策（OWASP LLM05） (Improper Output Handling Defense)

LLMの生成結果をすべて信頼できない外部入力として扱い、ブラウザ描画やDB・シェル・下流APIへ渡す前にコンテキストに応じたサニタイズ、厳格なスキーマ検証、パラメータ化クエリを適用する防御設計。

**プロンプト例:**

```text
AIレポート描画機能をOWASP LLM05の不適切な出力処理（Improper Output Handling）から防御してください。LLMのMarkdown出力をDOMPurifyでサニタイズして生HTMLや `javascript:` リンクを遮断し、チャート設定を厳格なZodスキーマで検証し、生SQLや `eval` への埋め込みを禁止してください。
```

**タグ:** `ai-engineering` `security` `guardrails`

**関連用語:** [入出力ガードレール](./evaluation-and-guardrails.md#入出力ガードレール-inputoutput-guardrails) · [間接プロンプトインジェクション](./evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [ツール実行サンドボックス隔離](./agent-workflows.md#ツール実行サンドボックス隔離-tool-execution-sandboxing) · [コンテキスト対応出力エンコードとHTMLサニタイズ](../security/web-and-api-defense.md#コンテキスト対応出力エンコードとhtmlサニタイズ-context-aware-output-encoding-html-sanitization) · [パラメータ化クエリとSQLインジェクション対策](../security/web-and-api-defense.md#パラメータ化クエリとsqlインジェクション対策-parameterized-queries-sql-injection-defense) · [OSコマンドインジェクションと引数インジェクション](../security/failure-modes-and-anti-patterns.md#osコマンドインジェクションと引数インジェクション-os-command-injection-argument-injection) · [DOM XSS対策のTrusted Types API](../security/web-and-api-defense.md#dom-xss対策のtrusted-types-api-trusted-types-api-for-dom-xss-prevention)

---

## 評価トランスクリプト監査とグレーダー較正（Transcript Review） (Eval Transcript Review & Grader Calibration)

集計合格率の裏に隠れた採点ルーブリックの欠陥・報酬ハッキング・環境バグ・微妙な失敗パターンを発見するため、マルチターン実行ログ全体とグレーダー判定を突き合わせて定期監査するプラクティス。

**プロンプト例:**

```text
失敗およびボーダーラインの評価実行について、全ツール呼び出し履歴・最終状態差分・グレーダーの判定理由を簡潔なMarkdownにまとめるトランスクリプト監査CLIを追加し、スコア変動を信頼する前に採点精度を検証できるようにしてください。
```

**タグ:** `ai-engineering` `evaluation` `observability`

**関連用語:** [トラジェクトリ評価（実行軌跡評価）](./evaluation-and-guardrails.md#トラジェクトリ評価実行軌跡評価-trajectory-evaluation) · [階層型評価グレーダー（Code・Model・Human）](./evaluation-and-guardrails.md#階層型評価グレーダーcodemodelhuman-tiered-eval-graders-code-model-human) · [LLM評価者バイアス（位置・冗長性・自己選好）](./failure-modes-and-anti-patterns.md#llm評価者バイアス位置冗長性自己選好-llm-judge-biases-position-verbosity-self-preference) · [LLMトレーシングとスパン可観測性](./evaluation-and-guardrails.md#llmトレーシングとスパン可観測性-llm-tracing-span-observability) · [テストオラクル設計](../testing/reliability-and-test-quality.md#テストオラクル設計-test-oracle-design) · [承認テスト（Approval Testing）](../testing/test-architecture.md#承認テストapproval-testing-approval-testing)
