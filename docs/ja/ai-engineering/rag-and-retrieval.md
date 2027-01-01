---
title: "RAGと検索システム"
domain: ai-engineering
topic: rag-and-retrieval
lang: ja
tags:
  - ai-engineering
  - rag-and-retrieval
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/ai-engineering/rag-and-retrieval.md) | [繁體中文](../../zh-Hant/ai-engineering/rag-and-retrieval.md) | **日本語**

# RAGと検索システム

> **AIエンジニアリング** — 高リコールなインデックス設計、ハイブリッド検索、リランキング、権限対応検索、根拠付き引用を実現する本番RAGパターン。

## このページの用語

- [ハイブリッド検索 (Hybrid Search)](#ハイブリッド検索-hybrid-search)
- [相互順位融合（RRF） (Reciprocal Rank Fusion (RRF))](#相互順位融合rrf-reciprocal-rank-fusion-rrf)
- [クロスエンコーダー・リランキング (Cross-Encoder Reranking)](#クロスエンコーダーリランキング-cross-encoder-reranking)
- [セマンティックチャンキング (Semantic Chunking)](#セマンティックチャンキング-semantic-chunking)
- [親ドキュメント検索 (Parent-Document Retrieval)](#親ドキュメント検索-parent-document-retrieval)
- [コンテキスト付与型検索（Contextual Retrieval） (Contextual Retrieval)](#コンテキスト付与型検索contextual-retrieval-contextual-retrieval)
- [仮想ドキュメント埋め込み（HyDE） (Hypothetical Document Embeddings (HyDE))](#仮想ドキュメント埋め込みhyde-hypothetical-document-embeddings-hyde)
- [クエリ拡張・マルチクエリ検索 (Query Expansion & Multi-Query Retrieval)](#クエリ拡張マルチクエリ検索-query-expansion-multi-query-retrieval)
- [メタデータ事前フィルタリング (Metadata Pre-Filtering)](#メタデータ事前フィルタリング-metadata-pre-filtering)
- [最大周辺関連性（MMR） (Maximal Marginal Relevance (MMR))](#最大周辺関連性mmr-maximal-marginal-relevance-mmr)
- [レイトチャンキング（Late Chunking） (Late Chunking)](#レイトチャンキングlate-chunking-late-chunking)
- [コンテキスト圧縮抽出（Contextual Compression） (Contextual Compression)](#コンテキスト圧縮抽出contextual-compression-contextual-compression)
- [引用グラウンディング (Citation Grounding)](#引用グラウンディング-citation-grounding)
- [エージェンティックRAG（Agentic RAG） (Agentic RAG)](#エージェンティックragagentic-rag-agentic-rag)
- [GraphRAG](#graphrag)
- [埋め込みドリフトと再インデックス戦略 (Embedding Drift & Index Re-indexing)](#埋め込みドリフトと再インデックス戦略-embedding-drift-index-re-indexing)
- [近似最近傍（ANN）インデックス (Approximate Nearest Neighbor (ANN) Index)](#近似最近傍annインデックス-approximate-nearest-neighbor-ann-index)
- [権限対応検索（ACL-Aware Retrieval） (ACL-Aware Retrieval)](#権限対応検索acl-aware-retrieval-acl-aware-retrieval)
- [ベクトルおよび埋め込みの脆弱性（OWASP LLM08） (Vector & Embedding Weaknesses (OWASP LLM08))](#ベクトルおよび埋め込みの脆弱性owasp-llm08-vector-embedding-weaknesses-owasp-llm08)
- [ジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval） (Just-in-Time Context Retrieval)](#ジャストインタイムコンテキスト取得just-in-time-context-retrieval-just-in-time-context-retrieval)

---

## ハイブリッド検索 (Hybrid Search)

意味的類似性を捉える密ベクトル検索と、型番・エラーコード・固有名詞を正確に一致させるBM25などの疎な字句検索を組み合わせ、検索リコールを大幅に高める手法。

**プロンプト例:**

```text
ドキュメント検索を純粋なベクトル検索からハイブリッド検索（Hybrid Search）へ置き換えてください。pgvectorのコサイン類似度とPostgreSQLの全文検索スコアを組み合わせ、正確なAPIエラーコードも概念的な質問も上位に来るようにしてください。
```

**タグ:** `ai-engineering` `rag` `retrieval`

**関連用語:** [相互順位融合（RRF）](./rag-and-retrieval.md#相互順位融合rrf-reciprocal-rank-fusion-rrf) · [クロスエンコーダー・リランキング](./rag-and-retrieval.md#クロスエンコーダーリランキング-cross-encoder-reranking) · [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering)

---

## 相互順位融合（RRF） (Reciprocal Rank Fusion (RRF))

異なる検索器（BM25とベクトル検索など）の順位リストを `1 / (k + rank)` の式で統合し、不安定なスコア正規化なしに高品質な統合ランキングを得る手法。

**プロンプト例:**

```text
BM25上位50件と密ベクトル検索上位50件を `k = 60` の相互順位融合（Reciprocal Rank Fusion / RRF）で統合し、上位30件の候補をリランカーへ渡してください。
```

**タグ:** `ai-engineering` `rag` `retrieval`

**関連用語:** [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [クロスエンコーダー・リランキング](./rag-and-retrieval.md#クロスエンコーダーリランキング-cross-encoder-reranking) · [クエリ拡張・マルチクエリ検索](./rag-and-retrieval.md#クエリ拡張マルチクエリ検索-query-expansion-multi-query-retrieval)

---

## クロスエンコーダー・リランキング (Cross-Encoder Reranking)

クエリと各候補チャンクを同時にクロスアテンションで評価する2段階目のスコアリング手法で、上位候補に対するわずかな遅延と引き換えに上位精度を大幅に改善する。

**プロンプト例:**

```text
ハイブリッド検索の上位40件に対してクロスエンコーダー・リランキング（Cross-Encoder Reranking）を追加し、関連度スコア0.35以上の上位6チャンクのみをコンテキストへ渡してください。
```

**タグ:** `ai-engineering` `rag` `retrieval`

**関連用語:** [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [相互順位融合（RRF）](./rag-and-retrieval.md#相互順位融合rrf-reciprocal-rank-fusion-rrf) · [ロスト・イン・ザ・ミドル現象](./llm-integration.md#ロストインザミドル現象-lost-in-the-middle)

---

## セマンティックチャンキング (Semantic Chunking)

固定文字数で機械的に分割するのではなく、隣接文の埋め込み類似度が急落する話題転換点やMarkdown/AST構造境界で文書を分割する手法。

**プロンプト例:**

```text
取り込みワーカーの固定500文字分割をセマンティックチャンキング（Semantic Chunking）へ置き換えてください。まずMarkdownの見出し階層を尊重し、長い節は隣接文のコサイン類似度が下位15パーセンタイルを下回る位置で分割してください。
```

**タグ:** `ai-engineering` `rag` `indexing`

**関連用語:** [親ドキュメント検索](./rag-and-retrieval.md#親ドキュメント検索-parent-document-retrieval) · [レイトチャンキング（Late Chunking）](./rag-and-retrieval.md#レイトチャンキングlate-chunking-late-chunking) · [コンテキスト付与型検索（Contextual Retrieval）](./rag-and-retrieval.md#コンテキスト付与型検索contextual-retrieval-contextual-retrieval)

---

## 親ドキュメント検索 (Parent-Document Retrieval)

細かい子チャンクをインデックス化して高精度に一致させつつ、LLMへ渡す際はその親セクションや文書全体を返すことで、検索精度と文脈の完全性を両立する手法。

**プロンプト例:**

```text
契約書インデクサーに親ドキュメント検索（Parent-Document Retrieval）を実装してください。200トークンの子条項に `parent_section_id` を紐づけて埋め込み、検索時は親IDで重複排除して親セクション全文をLLMへ渡してください。
```

**タグ:** `ai-engineering` `rag` `retrieval` `indexing`

**関連用語:** [セマンティックチャンキング](./rag-and-retrieval.md#セマンティックチャンキング-semantic-chunking) · [コンテキスト付与型検索（Contextual Retrieval）](./rag-and-retrieval.md#コンテキスト付与型検索contextual-retrieval-contextual-retrieval) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting)

---

## コンテキスト付与型検索（Contextual Retrieval） (Contextual Retrieval)

埋め込み生成やBM25インデックス作成の前に、文書名・節の背景・固有名詞を補う短いLLM生成サマリーを各チャンク先頭へ付与し、孤立したチャンクの文脈欠落を防ぐ手法。

**プロンプト例:**

```text
オフラインのインデックス作成パイプラインをContextual Retrieval対応に更新してください。プロンプトキャッシュで文書全文を固定し、各チャンクに2文の文脈ヘッダーを付与してから埋め込みとBM25インデックスを作成してください。
```

**タグ:** `ai-engineering` `rag` `indexing`

**関連用語:** [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [プロンプトキャッシュ](./llm-integration.md#プロンプトキャッシュ-prompt-caching) · [レイトチャンキング（Late Chunking）](./rag-and-retrieval.md#レイトチャンキングlate-chunking-late-chunking)

---

## 仮想ドキュメント埋め込み（HyDE） (Hypothetical Document Embeddings (HyDE))

ユーザーの質問に対してLLMに仮想的な回答文を一度生成させ、その回答文を埋め込んで検索することで、短い質問文と本文の表現ギャップを埋める手法。

**プロンプト例:**

```text
障害調査クエリ向けに仮想ドキュメント埋め込み（HyDE）モードを追加してください。高速モデルで簡潔な仮説原因文を生成してポストモーテムのベクトル検索に使い、正確なエラーコード検索には字句検索を併用してください。
```

**タグ:** `ai-engineering` `rag` `retrieval`

**関連用語:** [クエリ拡張・マルチクエリ検索](./rag-and-retrieval.md#クエリ拡張マルチクエリ検索-query-expansion-multi-query-retrieval) · [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search)

---

## クエリ拡張・マルチクエリ検索 (Query Expansion & Multi-Query Retrieval)

曖昧または複合的なユーザーの質問を複数の具体的なサブクエリへ書き換え・分解し、並列検索した結果を統合して網羅性を高める手法。

**プロンプト例:**

```text
ベクトル検索の前段にクエリ拡張（Query Expansion）ステップを追加し、複合質問を最大4つの独立サブクエリに分解して並列実行し、RRFで統合してください。
```

**タグ:** `ai-engineering` `rag` `retrieval`

**関連用語:** [相互順位融合（RRF）](./rag-and-retrieval.md#相互順位融合rrf-reciprocal-rank-fusion-rrf) · [仮想ドキュメント埋め込み（HyDE）](./rag-and-retrieval.md#仮想ドキュメント埋め込みhyde-hypothetical-document-embeddings-hyde) · [エージェンティックRAG（Agentic RAG）](./rag-and-retrieval.md#エージェンティックragagentic-rag-agentic-rag)

---

## メタデータ事前フィルタリング (Metadata Pre-Filtering)

テナントID・文書バージョン・地域・日付範囲などの構造化条件をANN検索の前または探索中に適用し、無関係・無権限データが上位K件を圧迫するのを防ぐ手法。

**プロンプト例:**

```text
Qdrant検索クエリを更新し、上位K件取得後の後フィルタではなく、インデックス済みペイロード項目（`tenant_id`、`product_version`、`effective_date >= 2025-01-01`）でメタデータ事前フィルタリング（Metadata Pre-Filtering）を適用してください。
```

**タグ:** `ai-engineering` `rag` `retrieval` `database`

**関連用語:** [権限対応検索（ACL-Aware Retrieval）](./rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [近似最近傍（ANN）インデックス](./rag-and-retrieval.md#近似最近傍annインデックス-approximate-nearest-neighbor-ann-index) · [複合インデックス（左端一致の原則）](../backend/database-modeling.md#複合インデックス左端一致の原則-composite-index-leftmost-prefix) · [部分インデックス（Partial Index）](../backend/database-modeling.md#部分インデックスpartial-index-partial-index)

---

## 最大周辺関連性（MMR） (Maximal Marginal Relevance (MMR))

クエリへの関連度を最大化しつつ既に選択したチャンクとの類似度にペナルティを課して選定し、重複した記述がコンテキスト枠を占有するのを防ぐ手法。

**プロンプト例:**

```text
ベクトル検索上位30件に対して `lambda = 0.7` の最大周辺関連性（MMR）を適用し、類似ページの重複定型文を避けて多様な8チャンクを選定してください。
```

**タグ:** `ai-engineering` `rag` `retrieval`

**関連用語:** [クロスエンコーダー・リランキング](./rag-and-retrieval.md#クロスエンコーダーリランキング-cross-encoder-reranking) · [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting)

---

## レイトチャンキング（Late Chunking） (Late Chunking)

長文コンテキスト対応の埋め込みモデルに文書全体を通して全トークンが文書全体の文脈を参照した後に、チャンク境界ごとにプーリングして代名詞や照応関係を保持する手法。

**プロンプト例:**

```text
技術仕様書の埋め込み処理を8k対応モデルのレイトチャンキング（Late Chunking）へ変更してください。章全体のトークン表現を先に計算してから段落スパンごとにプーリングし、指示語の文脈を保持してください。
```

**タグ:** `ai-engineering` `rag` `indexing`

**関連用語:** [セマンティックチャンキング](./rag-and-retrieval.md#セマンティックチャンキング-semantic-chunking) · [コンテキスト付与型検索（Contextual Retrieval）](./rag-and-retrieval.md#コンテキスト付与型検索contextual-retrieval-contextual-retrieval)

---

## コンテキスト圧縮抽出（Contextual Compression） (Contextual Compression)

検索チャンクを最終プロンプトへ渡す前に、軽量モデルや文単位スコアラーでクエリに関連する原文のみを抽出し、ノイズとトークン消費を削減する手法。

**プロンプト例:**

```text
リランキング後にコンテキスト圧縮抽出（Contextual Compression）ステップを追加し、小型高速モデルで無関係な定型文を除去して質問に直結する原文のみを残し、入力トークンを50%以上削減してください。
```

**タグ:** `ai-engineering` `rag` `context`

**関連用語:** [トークンバジェッティング](./llm-integration.md#トークンバジェッティング-token-budgeting) · [クロスエンコーダー・リランキング](./rag-and-retrieval.md#クロスエンコーダーリランキング-cross-encoder-reranking)

---

## 引用グラウンディング (Citation Grounding)

LLM出力のすべての事実主張に検索元チャンクIDと該当箇所を明示的に紐づけ、ユーザーによる検証と後処理での根拠ハイライトを可能にする設計。

**プロンプト例:**

```text
リサーチアシスタントに引用グラウンディング（Citation Grounding）を実装してください。各チャンクに `[doc_id:chunk_id]` を付与し、構造化出力で `claims: [{ text, source_ids }]` を必須化して、検索結果に存在しないIDの引用は拒否してください。
```

**タグ:** `ai-engineering` `rag` `reliability`

**関連用語:** [構造化出力](./llm-integration.md#構造化出力-structured-outputs) · [親ドキュメント検索](./rag-and-retrieval.md#親ドキュメント検索-parent-document-retrieval) · [情報の匂い（インフォメーションセント）](../ui-ux/information-architecture-and-systems.md#情報の匂いインフォメーションセント-information-scent)

---

## エージェンティックRAG（Agentic RAG） (Agentic RAG)

固定の1回検索パイプラインを動的ループに置き換え、LLM自身が検索要否・検索先の選択・結果の充足度判定・クエリ再構成を自律的に行うアーキテクチャ。

**プロンプト例:**

```text
静的なRAGチェーンをエージェンティックRAG（Agentic RAG）へアップグレードしてください。`search_docs` と `search_tickets` ツールを提供し、根拠不足時は最大3回までクエリを再構成して再検索できるようにしてください。
```

**タグ:** `ai-engineering` `rag` `agents`

**関連用語:** [クエリ拡張・マルチクエリ検索](./rag-and-retrieval.md#クエリ拡張マルチクエリ検索-query-expansion-multi-query-retrieval) · [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [引用グラウンディング](./rag-and-retrieval.md#引用グラウンディング-citation-grounding)

---

## GraphRAG

文書から抽出したエンティティ・関係性・階層コミュニティ要約のナレッジグラフをベクトル検索と組み合わせ、単純なチャンク検索では解けない多段関係や全体俯瞰の質問に答える手法。

**プロンプト例:**

```text
障害ポストモーテム向けにGraphRAGインデックス処理を設計してください。`(Service, depends_on, Service)` と `(Incident, caused_by, RootCause)` のトリプルをNeo4jへ抽出し、サービス間連鎖障害を2ホップ探索できるようにしてください。
```

**タグ:** `ai-engineering` `rag` `architecture`

**関連用語:** [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [エージェンティックRAG（Agentic RAG）](./rag-and-retrieval.md#エージェンティックragagentic-rag-agentic-rag)

---

## 埋め込みドリフトと再インデックス戦略 (Embedding Drift & Index Re-indexing)

埋め込みモデルやチャンク分割方式のバージョン差異によってベクトル空間が不整合になる問題と、バージョン別インデックスおよびブルーグリーン切替による安全な再構築運用。

**プロンプト例:**

```text
埋め込みドリフト（Embedding Drift）を防ぐため、各コレクションに `embedding_model` と `chunker_version` を保持し、新インデックスへ全件バックフィル完了後にエイリアスを切り替えるブルーグリーン移行スクリプトを実装してください。
```

**タグ:** `ai-engineering` `rag` `indexing` `operations`

**関連用語:** [近似最近傍（ANN）インデックス](./rag-and-retrieval.md#近似最近傍annインデックス-approximate-nearest-neighbor-ann-index) · [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering) · [ブルーグリーンデプロイメント](../devops/deployment-and-release.md#ブルーグリーンデプロイメント-blue-green-deployment) · [拡張・縮小マイグレーション（Expand-and-Contract）](../backend/database-modeling.md#拡張縮小マイグレーションexpand-and-contract-expand-and-contract-migration)

---

## 近似最近傍（ANN）インデックス (Approximate Nearest Neighbor (ANN) Index)

HNSWやIVF-PQなどの専用ベクトルインデックス構造により、わずかな厳密リコール低下と引き換えに大規模ベクトル検索を桁違いに高速化する技術。

**プロンプト例:**

```text
`document_chunks.embedding` に `m = 16`、`ef_construction = 128` でpgvectorのHNSW近似最近傍（ANN）インデックスを作成し、検索時は `hnsw.ef_search = 80` を設定して全件走査に対するrecall@10を計測してください。
```

**タグ:** `ai-engineering` `rag` `database` `performance`

**関連用語:** [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering) · [ハイブリッド検索](./rag-and-retrieval.md#ハイブリッド検索-hybrid-search) · [埋め込みドリフトと再インデックス戦略](./rag-and-retrieval.md#埋め込みドリフトと再インデックス戦略-embedding-drift-index-re-indexing)

---

## 権限対応検索（ACL-Aware Retrieval） (ACL-Aware Retrieval)

検索クエリ実行時にソース文書のアクセス制御リスト（ユーザー・グループ・テナント境界）を厳格に適用し、権限のない機密文書をLLMに一切渡さないセキュリティ設計。

**プロンプト例:**

```text
社内Wikiアシスタントに権限対応検索（ACL-Aware Retrieval）を実装してください。各チャンクに `allowed_principals` 配列を同期し、全検索リクエストで認証済みユーザーのJWTグループ一覧との積集合フィルタを必須適用してください。
```

**タグ:** `ai-engineering` `rag` `security`

**関連用語:** [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering) · [指示階層（Instruction Hierarchy）](./llm-integration.md#指示階層instruction-hierarchy-instruction-hierarchy) · [行レベルセキュリティ（RLS）](../security/authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [関係ベースアクセス制御（ReBAC）](../security/authentication-and-access-control.md#関係ベースアクセス制御rebac-relationship-based-access-control-rebac) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [フェイルクローズ認可](../security/authentication-and-access-control.md#フェイルクローズ認可-fail-closed-authorization) · [機能レベル認可不備（BFLA）](../security/failure-modes-and-anti-patterns.md#機能レベル認可不備bfla-broken-function-level-authorization-bfla)

---

## ベクトルおよび埋め込みの脆弱性（OWASP LLM08） (Vector & Embedding Weaknesses (OWASP LLM08))

RAGのベクトルDBや埋め込みパイプラインに潜むセキュリティ欠陥。テナント間インデックス漏洩、生ベクトルから機密原文を復元する埋め込み反転攻撃、類似検索を乗っ取るコーパスポイズニングを含む。

**プロンプト例:**

```text
RAGベクトルストアをOWASP LLM08のベクトル・埋め込み脆弱性（Vector & Embedding Weaknesses）から防御してください。インデックス単位でテナント名前空間を分離し、保存ベクトルを暗号化し、取り込み時に隠しプロンプト注入を除去し、公開APIからの生ベクトル返却を禁止してください。
```

**タグ:** `ai-engineering` `rag` `security` `embeddings`

**関連用語:** [権限対応検索（ACL-Aware Retrieval）](./rag-and-retrieval.md#権限対応検索acl-aware-retrieval-acl-aware-retrieval) · [データおよびモデルポイズニング（OWASP LLM04）](./failure-modes-and-anti-patterns.md#データおよびモデルポイズニングowasp-llm04-data-model-poisoning-owasp-llm04) · [メタデータ事前フィルタリング](./rag-and-retrieval.md#メタデータ事前フィルタリング-metadata-pre-filtering) · [間接プロンプトインジェクション](./evaluation-and-guardrails.md#間接プロンプトインジェクション-indirect-prompt-injection) · [マルチテナント分離](../security/authentication-and-access-control.md#マルチテナント分離-multi-tenant-isolation) · [行レベルセキュリティ（RLS）](../security/authentication-and-access-control.md#行レベルセキュリティrls-row-level-security-rls) · [構造化ログのPII・シークレットマスキング](../security/cryptography-and-secrets.md#構造化ログのpiiシークレットマスキング-structured-pii-secret-redaction-in-logs)

---

## ジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval） (Just-in-Time Context Retrieval)

エージェントの初期コンテキストにはファイルパス・スキーマ・IDなどの軽量ポインタのみを置き、実際に必要になった瞬間にツールで詳細内容を取得することで、事前RAG詰め込みによるコンテキスト劣化を防ぐ手法。

**プロンプト例:**

```text
コードベースQ&Aエージェントをジャストインタイム・コンテキスト取得（Just-in-Time Context Retrieval）へ変更してください。初期プロンプトにはリポジトリ構造とシンボル索引のみを与え、回答時に `read_file` や `grep` で該当行範囲だけを動的取得させてください。
```

**タグ:** `ai-engineering` `rag` `context` `agents`

**関連用語:** [エージェンティックRAG（Agentic RAG）](./rag-and-retrieval.md#エージェンティックragagentic-rag-agentic-rag) · [コンテキストエンジニアリング](./agent-workflows.md#コンテキストエンジニアリング-context-engineering) · [アーティファクト参照渡し（Artifact Pass-by-Reference）](./agent-workflows.md#アーティファクト参照渡しartifact-pass-by-reference-artifact-pass-by-reference) · [検索ノイズによるコンテキスト溺没（Top-K詰め込み過ぎ）](./failure-modes-and-anti-patterns.md#検索ノイズによるコンテキスト溺没top-k詰め込み過ぎ-retrieval-noise-drowning-top-k-overstuffing) · [段階的開示](../ui-ux/interaction-patterns.md#段階的開示-progressive-disclosure) · [キャッシュアサイド（遅延読み込み）](../backend/system-architecture.md#キャッシュアサイド遅延読み込み-cache-aside-lazy-loading)
