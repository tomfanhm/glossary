---
title: "RAG 與檢索增強系統"
domain: ai-engineering
topic: rag-and-retrieval
lang: zh-Hant
tags:
  - ai-engineering
  - rag-and-retrieval
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ai-engineering/rag-and-retrieval.md) | **繁體中文** | [日本語](../../ja/ai-engineering/rag-and-retrieval.md)

# RAG 與檢索增強系統

> **AI 工程** — 打造高召回率索引、混合檢索、重排序、權限感知檢索與可溯源引用的正式環境 RAG 架構模式。

## 本頁術語

- [混合檢索 (Hybrid Search)](#混合檢索-hybrid-search)
- [倒數排名融合（RRF） (Reciprocal Rank Fusion (RRF))](#倒數排名融合rrf-reciprocal-rank-fusion-rrf)
- [交叉編碼器重排序 (Cross-Encoder Reranking)](#交叉編碼器重排序-cross-encoder-reranking)
- [語意分塊 (Semantic Chunking)](#語意分塊-semantic-chunking)
- [父文件檢索 (Parent-Document Retrieval)](#父文件檢索-parent-document-retrieval)
- [上下文增強檢索 (Contextual Retrieval)](#上下文增強檢索-contextual-retrieval)
- [假設性文件嵌入（HyDE） (Hypothetical Document Embeddings (HyDE))](#假設性文件嵌入hyde-hypothetical-document-embeddings-hyde)
- [查詢擴展與多查詢檢索 (Query Expansion & Multi-Query Retrieval)](#查詢擴展與多查詢檢索-query-expansion-multi-query-retrieval)
- [中繼資料預過濾 (Metadata Pre-Filtering)](#中繼資料預過濾-metadata-pre-filtering)
- [最大邊際相關性（MMR） (Maximal Marginal Relevance (MMR))](#最大邊際相關性mmr-maximal-marginal-relevance-mmr)
- [延遲分塊（Late Chunking） (Late Chunking)](#延遲分塊late-chunking-late-chunking)
- [檢索上下文壓縮 (Contextual Compression)](#檢索上下文壓縮-contextual-compression)
- [引用溯源錨定 (Citation Grounding)](#引用溯源錨定-citation-grounding)
- [代理式 RAG（Agentic RAG） (Agentic RAG)](#代理式-ragagentic-rag-agentic-rag)
- [圖譜增強檢索（GraphRAG） (GraphRAG)](#圖譜增強檢索graphrag-graphrag)
- [嵌入向量漂移與重建索引 (Embedding Drift & Index Re-indexing)](#嵌入向量漂移與重建索引-embedding-drift-index-re-indexing)
- [近似最近鄰（ANN）索引 (Approximate Nearest Neighbor (ANN) Index)](#近似最近鄰ann索引-approximate-nearest-neighbor-ann-index)
- [權限感知檢索（ACL-Aware Retrieval） (ACL-Aware Retrieval)](#權限感知檢索acl-aware-retrieval-acl-aware-retrieval)
- [向量與嵌入弱點（OWASP LLM08） (Vector & Embedding Weaknesses (OWASP LLM08))](#向量與嵌入弱點owasp-llm08-vector-embedding-weaknesses-owasp-llm08)
- [即時上下文檢索（Just-in-Time Context Retrieval） (Just-in-Time Context Retrieval)](#即時上下文檢索just-in-time-context-retrieval-just-in-time-context-retrieval)

---

## 混合檢索 (Hybrid Search)

同時結合稠密向量語意檢索（捕捉概念意義）與稀疏詞法檢索如 BM25（精準命中型號、錯誤碼與專有名詞），顯著提升檢索召回率。

**Prompt 範例:**

```text
請將文件檢索器從純向量搜尋改為混合檢索（Hybrid Search），結合 pgvector 餘弦相似度與 PostgreSQL `tsvector` 詞法評分，確保精確的 API 錯誤碼與概念型問題都能準確排序。
```

**標籤:** `ai-engineering` `rag` `retrieval`

**相關術語:** [倒數排名融合（RRF）](./rag-and-retrieval.md#倒數排名融合rrf-reciprocal-rank-fusion-rrf) · [交叉編碼器重排序](./rag-and-retrieval.md#交叉編碼器重排序-cross-encoder-reranking) · [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering)

---

## 倒數排名融合（RRF） (Reciprocal Rank Fusion (RRF))

不依賴原始分數尺度的排名聚合公式（`1 / (k + rank)`），能穩健合併來自異質檢索器（如 BM25 與向量檢索）的排序清單，免去脆弱的分數正規化。

**Prompt 範例:**

```text
請使用倒數排名融合（Reciprocal Rank Fusion, RRF，`k = 60`）合併前 50 筆 BM25 結果與前 50 筆向量檢索結果，再將融合後的前 30 筆候選送入重排序模型。
```

**標籤:** `ai-engineering` `rag` `retrieval`

**相關術語:** [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [交叉編碼器重排序](./rag-and-retrieval.md#交叉編碼器重排序-cross-encoder-reranking) · [查詢擴展與多查詢檢索](./rag-and-retrieval.md#查詢擴展與多查詢檢索-query-expansion-multi-query-retrieval)

---

## 交叉編碼器重排序 (Cross-Encoder Reranking)

在二階段檢索中將查詢與每個候選片段共同輸入交叉注意力模型評分，以些微延遲換取前幾名結果精準度的大幅躍升。

**Prompt 範例:**

```text
請在混合檢索取回前 40 筆候選後加入交叉編碼器重排序（Cross-Encoder Reranking）階段，使用 BGE-Reranker 或 Cohere Rerank 評分，僅保留分數高於 0.35 的前 6 筆片段。
```

**標籤:** `ai-engineering` `rag` `retrieval`

**相關術語:** [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [倒數排名融合（RRF）](./rag-and-retrieval.md#倒數排名融合rrf-reciprocal-rank-fusion-rrf) · [中段資訊遺失效應](./llm-integration.md#中段資訊遺失效應-lost-in-the-middle)

---

## 語意分塊 (Semantic Chunking)

依據相鄰句向量相似度的陡降點（或 Markdown/AST 結構邊界）切分文件，而非盲目以固定字元數截斷，以維持每個片段的語意完整。

**Prompt 範例:**

```text
請將匯入工作程式中的固定 500 字元切分器改為語意分塊（Semantic Chunking）：優先依 Markdown 標題階層切分，過長段落則在相鄰句餘弦相似度低於第 15 百分位處斷開。
```

**標籤:** `ai-engineering` `rag` `indexing`

**相關術語:** [父文件檢索](./rag-and-retrieval.md#父文件檢索-parent-document-retrieval) · [延遲分塊（Late Chunking）](./rag-and-retrieval.md#延遲分塊late-chunking-late-chunking) · [上下文增強檢索](./rag-and-retrieval.md#上下文增強檢索-contextual-retrieval)

---

## 父文件檢索 (Parent-Document Retrieval)

建立索引時以精細的子片段進行高精準度向量比對，檢索命中後則回傳其所屬的較大父段落或完整章節給 LLM，兼顧精準匹配與完整脈絡。

**Prompt 範例:**

```text
請在合約索引管線中實作父文件檢索（Parent-Document Retrieval）：將 200 詞元的子條款加上 `parent_section_id` 進行嵌入，查詢命中後依父 ID 去重並將完整父章節送給模型。
```

**標籤:** `ai-engineering` `rag` `retrieval` `indexing`

**相關術語:** [語意分塊](./rag-and-retrieval.md#語意分塊-semantic-chunking) · [上下文增強檢索](./rag-and-retrieval.md#上下文增強檢索-contextual-retrieval) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting)

---

## 上下文增強檢索 (Contextual Retrieval)

在計算向量嵌入與建立 BM25 索引前，先為每個片段加上由 LLM 生成的簡短情境脈絡前綴（包含文件主題、章節背景與實體名稱），避免孤立片段失去指代意義。

**Prompt 範例:**

```text
請升級離線索引管線以採用上下文增強檢索（Contextual Retrieval）：透過提示快取固定整份文件前綴，為每個片段生成 2 句脈絡標頭後再同時建立向量與 BM25 索引。
```

**標籤:** `ai-engineering` `rag` `indexing`

**相關術語:** [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [提示快取](./llm-integration.md#提示快取-prompt-caching) · [延遲分塊（Late Chunking）](./rag-and-retrieval.md#延遲分塊late-chunking-late-chunking)

---

## 假設性文件嵌入（HyDE） (Hypothetical Document Embeddings (HyDE))

先由 LLM 針對使用者問題草擬一段合理的假設答案，再將該草稿轉為向量去檢索知識庫，藉此彌合簡短問句與長篇文件之間的語彙落差。

**Prompt 範例:**

```text
請為故障排除查詢加入可選的假設性文件嵌入（HyDE）模式：用高速模型生成一段簡短的假設根因說明，將其向量化後檢索事故報告索引，同時保留精確錯誤碼的關鍵字比對。
```

**標籤:** `ai-engineering` `rag` `retrieval`

**相關術語:** [查詢擴展與多查詢檢索](./rag-and-retrieval.md#查詢擴展與多查詢檢索-query-expansion-multi-query-retrieval) · [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search)

---

## 查詢擴展與多查詢檢索 (Query Expansion & Multi-Query Retrieval)

將模糊或複合式使用者問題改寫、拆解為多個精準子查詢，並行檢索後再融合結果，確保涵蓋問題的每個面向。

**Prompt 範例:**

```text
請在查詢向量資料庫前加入查詢擴展（Query Expansion）步驟：將複合問題拆解為最多 4 個獨立檢索子句，並行執行後以倒數排名融合合併結果。
```

**標籤:** `ai-engineering` `rag` `retrieval`

**相關術語:** [倒數排名融合（RRF）](./rag-and-retrieval.md#倒數排名融合rrf-reciprocal-rank-fusion-rrf) · [假設性文件嵌入（HyDE）](./rag-and-retrieval.md#假設性文件嵌入hyde-hypothetical-document-embeddings-hyde) · [代理式 RAG（Agentic RAG）](./rag-and-retrieval.md#代理式-ragagentic-rag-agentic-rag)

---

## 中繼資料預過濾 (Metadata Pre-Filtering)

在向量近似最近鄰搜尋之前或遍歷當下套用結構化條件（如租戶 ID、文件版本、地區或日期區間），避免無關或未授權文件擠佔前 K 筆結果。

**Prompt 範例:**

```text
請更新 Qdrant 搜尋查詢，改為在已建索引的 payload 欄位上針對 `tenant_id`、`product_version` 與 `effective_date >= 2025-01-01` 執行中繼資料預過濾（Metadata Pre-Filtering），而非取回前 K 筆後才後過濾。
```

**標籤:** `ai-engineering` `rag` `retrieval` `database`

**相關術語:** [權限感知檢索（ACL-Aware Retrieval）](./rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [近似最近鄰（ANN）索引](./rag-and-retrieval.md#近似最近鄰ann索引-approximate-nearest-neighbor-ann-index) · [複合索引（最左前綴原則）](../backend/database-modeling.md#複合索引最左前綴原則-composite-index-leftmost-prefix) · [部分索引](../backend/database-modeling.md#部分索引-partial-index)

---

## 最大邊際相關性（MMR） (Maximal Marginal Relevance (MMR))

在挑選檢索片段時同時追求與查詢的高相關性，並懲罰與已選片段過於相似的候選項，避免高度重複的段落浪費上下文預算。

**Prompt 範例:**

```text
請對前 30 筆向量候選套用最大邊際相關性（MMR，`lambda = 0.7`）選出 8 個具多樣性的片段，防止來自相似頁面的重複樣板文字排擠其他獨立證據。
```

**標籤:** `ai-engineering` `rag` `retrieval`

**相關術語:** [交叉編碼器重排序](./rag-and-retrieval.md#交叉編碼器重排序-cross-encoder-reranking) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting)

---

## 延遲分塊（Late Chunking） (Late Chunking)

先將整篇長文件送入長上下文嵌入模型，讓每個詞元都能取得全文注意力語境，最後再依分段邊界各自池化出片段向量，完整保留代名詞與跨段指代。

**Prompt 範例:**

```text
請將技術規格書的嵌入作業改為延遲分塊（Late Chunking）並搭配 8k 長上下文嵌入模型：先計算整章的詞元向量，再依段落區間進行池化，讓「它」這類代名詞仍保有完整語意。
```

**標籤:** `ai-engineering` `rag` `indexing`

**相關術語:** [語意分塊](./rag-and-retrieval.md#語意分塊-semantic-chunking) · [上下文增強檢索](./rag-and-retrieval.md#上下文增強檢索-contextual-retrieval)

---

## 檢索上下文壓縮 (Contextual Compression)

在將檢索片段送入最終生成提示前，透過輕量擷取模型或句級評分器只保留與查詢直接相關的原句，剔除無關雜訊並節省詞元成本。

**Prompt 範例:**

```text
請在重排序之後加入檢索上下文壓縮（Contextual Compression）步驟：用小型高速模型去除無關樣板內容，只保留直接回應問題的原文句子，將輸入詞元至少縮減 50%。
```

**標籤:** `ai-engineering` `rag` `context`

**相關術語:** [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [交叉編碼器重排序](./rag-and-retrieval.md#交叉編碼器重排序-cross-encoder-reranking)

---

## 引用溯源錨定 (Citation Grounding)

要求 LLM 輸出的每項事實陳述都明確綁定檢索來源 ID 與原文區段，方便使用者查核答案，並讓後處理程式驗證或標亮確切證據。

**Prompt 範例:**

```text
請在研究助理中強制實作引用溯源錨定（Citation Grounding）：為每個檢索片段標上 `[doc_id:chunk_id]`，透過結構化輸出要求回傳 `claims: [{ text, source_ids }]`，並拒絕引用不存在於本次檢索清單之 ID 的陳述。
```

**標籤:** `ai-engineering` `rag` `reliability`

**相關術語:** [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [父文件檢索](./rag-and-retrieval.md#父文件檢索-parent-document-retrieval) · [資訊氣味](../ui-ux/information-architecture-and-systems.md#資訊氣味-information-scent)

---

## 代理式 RAG（Agentic RAG） (Agentic RAG)

以動態檢索迴圈取代單次固定檢索管線，讓 LLM 自主判斷是否需要檢索、挑選知識來源、檢視檢索結果並在證據不足時改寫查詢重試。

**Prompt 範例:**

```text
請將靜態 RAG 管線升級為代理式 RAG（Agentic RAG），提供 `search_docs` 與 `search_tickets` 兩個搜尋工具，讓模型在召回不足時最多改寫查詢 3 次，不需要查表時則直接作答。
```

**標籤:** `ai-engineering` `rag` `agents`

**相關術語:** [查詢擴展與多查詢檢索](./rag-and-retrieval.md#查詢擴展與多查詢檢索-query-expansion-multi-query-retrieval) · [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [引用溯源錨定](./rag-and-retrieval.md#引用溯源錨定-citation-grounding)

---

## 圖譜增強檢索（GraphRAG） (GraphRAG)

在向量檢索之外結合由文件萃取出的實體、關聯與階層社群摘要知識圖譜，以回答平面片段搜尋難以處理的多跳關聯與全域主題問題。

**Prompt 範例:**

```text
請為事故檢討報告設計 GraphRAG 索引作業，將 `(Service, depends_on, Service)` 與 `(Incident, caused_by, RootCause)` 三元組寫入 Neo4j，使跨服務連鎖故障查詢能遍歷兩跳關聯鄰域。
```

**標籤:** `ai-engineering` `rag` `architecture`

**相關術語:** [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [代理式 RAG（Agentic RAG）](./rag-and-retrieval.md#代理式-ragagentic-rag-agentic-rag)

---

## 嵌入向量漂移與重建索引 (Embedding Drift & Index Re-indexing)

不同版本嵌入模型或分塊策略產生的向量空間互不相容，升級時必須透過版本化索引別名與藍綠重建索引來避免檢索品質崩壞。

**Prompt 範例:**

```text
請在每個向量集合記錄 `embedding_model` 與 `chunker_version` 以防範嵌入向量漂移（Embedding Drift），並實作藍綠別名切換腳本，待新索引全量回填完成後再切換線上讀取流量。
```

**標籤:** `ai-engineering` `rag` `indexing` `operations`

**相關術語:** [近似最近鄰（ANN）索引](./rag-and-retrieval.md#近似最近鄰ann索引-approximate-nearest-neighbor-ann-index) · [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering) · [藍綠部署](../devops/deployment-and-release.md#藍綠部署-blue-green-deployment) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration)

---

## 近似最近鄰（ANN）索引 (Approximate Nearest Neighbor (ANN) Index)

如 HNSW 或 IVF-PQ 等專用向量索引結構，以極微小的精確召回率取捨換取大規模向量相似度搜尋數個數量級的速度提升。

**Prompt 範例:**

```text
請在 `document_chunks.embedding` 建立 pgvector HNSW 近似最近鄰（ANN）索引（`m = 16`、`ef_construction = 128`），查詢時設定 `hnsw.ef_search = 80`，並與全表精確掃描比對 recall@10。
```

**標籤:** `ai-engineering` `rag` `database` `performance`

**相關術語:** [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering) · [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [嵌入向量漂移與重建索引](./rag-and-retrieval.md#嵌入向量漂移與重建索引-embedding-drift-index-re-indexing)

---

## 權限感知檢索（ACL-Aware Retrieval） (ACL-Aware Retrieval)

在檢索查詢階段即嚴格套用來源系統的文件存取控制清單（使用者群組、角色與租戶邊界），確保 LLM 絕對不會讀到或洩漏請求者無權存取的機密文件。

**Prompt 範例:**

```text
請為企業知識庫助理實作權限感知檢索（ACL-Aware Retrieval）：同步每筆片段的 `allowed_principals` 陣列，並在每次搜尋強制套用與使用者 JWT 群組宣告的交集過濾條件。
```

**標籤:** `ai-engineering` `rag` `security`

**相關術語:** [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering) · [指令權限階層](./llm-integration.md#指令權限階層-instruction-hierarchy) · [資料列層級安全性（RLS）](../security/authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [關聯型存取控制（ReBAC）](../security/authentication-and-access-control.md#關聯型存取控制rebac-relationship-based-access-control-rebac) · [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [預設拒絕授權（Fail-Closed）](../security/authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [功能層級授權失效（BFLA）](../security/failure-modes-and-anti-patterns.md#功能層級授權失效bfla-broken-function-level-authorization-bfla)

---

## 向量與嵌入弱點（OWASP LLM08） (Vector & Embedding Weaknesses (OWASP LLM08))

RAG 向量資料庫與嵌入管線中的安全風險，涵蓋跨租戶索引資料外洩、從原始向量反推機密原文的嵌入反演攻擊，以及蓄意污染語料以劫持相似度檢索的攻擊手法。

**Prompt 範例:**

```text
請針對 OWASP LLM08 向量與嵌入弱點（Vector & Embedding Weaknesses）強化 RAG 向量庫：在索引層級隔離租戶命名空間、靜態加密儲存向量、匯入時剝除隱藏提示注入標記，並禁止公開 API 回傳原始向量浮點陣列。
```

**標籤:** `ai-engineering` `rag` `security` `embeddings`

**相關術語:** [權限感知檢索（ACL-Aware Retrieval）](./rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [資料與模型下毒（OWASP LLM04）](./failure-modes-and-anti-patterns.md#資料與模型下毒owasp-llm04-data-model-poisoning-owasp-llm04) · [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering) · [間接提示注入](./evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection) · [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [資料列層級安全性（RLS）](../security/authentication-and-access-control.md#資料列層級安全性rls-row-level-security-rls) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs)

---

## 即時上下文檢索（Just-in-Time Context Retrieval） (Just-in-Time Context Retrieval)

僅在代理初始上下文保留輕量指標（檔案路徑、資料表結構、文件識別碼），等到任務真正需要時才透過精準工具動態載入完整內容，避免前期過度塞入 RAG 片段而引發上下文腐化。

**Prompt 範例:**

```text
請將程式碼庫問答代理重構為即時上下文檢索（Just-in-Time Context Retrieval）：初始提示僅提供目錄樹與符號索引，讓代理在回答具體問題時才透過 `read_file` 與 `grep` 工具動態讀取特定行號區段。
```

**標籤:** `ai-engineering` `rag` `context` `agents`

**相關術語:** [代理式 RAG（Agentic RAG）](./rag-and-retrieval.md#代理式-ragagentic-rag-agentic-rag) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [產物參照傳遞（Artifact Pass-by-Reference）](./agent-workflows.md#產物參照傳遞artifact-pass-by-reference-artifact-pass-by-reference) · [檢索雜訊淹沒（Top-K 過度填充）](./failure-modes-and-anti-patterns.md#檢索雜訊淹沒top-k-過度填充-retrieval-noise-drowning-top-k-overstuffing) · [漸進式揭露](../ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading)
