---
title: "RAG & Retrieval Systems"
domain: ai-engineering
topic: rag-and-retrieval
lang: en
tags:
  - ai-engineering
  - rag-and-retrieval
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ai-engineering/rag-and-retrieval.md) | [日本語](../../ja/ai-engineering/rag-and-retrieval.md)

# RAG & Retrieval Systems

> **AI Engineering** — Production retrieval-augmented generation patterns for high-recall indexing, hybrid search, reranking, permission-aware retrieval, and grounded citations.

## Terms on This Page

- [Hybrid Search](#hybrid-search)
- [Reciprocal Rank Fusion (RRF)](#reciprocal-rank-fusion-rrf)
- [Cross-Encoder Reranking](#cross-encoder-reranking)
- [Semantic Chunking](#semantic-chunking)
- [Parent-Document Retrieval](#parent-document-retrieval)
- [Contextual Retrieval](#contextual-retrieval)
- [Hypothetical Document Embeddings (HyDE)](#hypothetical-document-embeddings-hyde)
- [Query Expansion & Multi-Query Retrieval](#query-expansion-multi-query-retrieval)
- [Metadata Pre-Filtering](#metadata-pre-filtering)
- [Maximal Marginal Relevance (MMR)](#maximal-marginal-relevance-mmr)
- [Late Chunking](#late-chunking)
- [Contextual Compression](#contextual-compression)
- [Citation Grounding](#citation-grounding)
- [Agentic RAG](#agentic-rag)
- [GraphRAG](#graphrag)
- [Embedding Drift & Index Re-indexing](#embedding-drift-index-re-indexing)
- [Approximate Nearest Neighbor (ANN) Index](#approximate-nearest-neighbor-ann-index)
- [ACL-Aware Retrieval](#acl-aware-retrieval)
- [Vector & Embedding Weaknesses (OWASP LLM08)](#vector-embedding-weaknesses-owasp-llm08)
- [Just-in-Time Context Retrieval](#just-in-time-context-retrieval)

---

## Hybrid Search

Combine dense vector similarity search (capturing semantic meaning) with sparse lexical search such as BM25 (capturing exact SKUs, error codes, and proper nouns) to dramatically improve retrieval recall.

**Prompt Example:**

```text
Replace pure vector search in our documentation retriever with hybrid search combining pgvector cosine similarity and PostgreSQL `tsvector` BM25 scoring so exact API error codes and conceptual questions both rank accurately.
```

**Tags:** `ai-engineering` `rag` `retrieval`

**Related Terms:** [Reciprocal Rank Fusion (RRF)](./rag-and-retrieval.md#reciprocal-rank-fusion-rrf) · [Cross-Encoder Reranking](./rag-and-retrieval.md#cross-encoder-reranking) · [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering)

---

## Reciprocal Rank Fusion (RRF)

A score-free rank aggregation formula (`1 / (k + rank)`) that cleanly merges ranked result lists from heterogeneous retrievers (e.g., BM25 and vector search) without fragile score normalization.

**Prompt Example:**

```text
Merge the top-50 BM25 results and top-50 dense vector results using Reciprocal Rank Fusion (RRF) with `k = 60`, then pass the fused top-30 candidates to the reranker.
```

**Tags:** `ai-engineering` `rag` `retrieval`

**Related Terms:** [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Cross-Encoder Reranking](./rag-and-retrieval.md#cross-encoder-reranking) · [Query Expansion & Multi-Query Retrieval](./rag-and-retrieval.md#query-expansion-multi-query-retrieval)

---

## Cross-Encoder Reranking

A second-stage scoring model that jointly encodes the query and each candidate chunk with full cross-attention, trading slightly higher latency on top-K candidates for a large jump in top-5 precision.

**Prompt Example:**

```text
Add a second-stage cross-encoder reranking step over the top-40 hybrid search candidates using Cohere Rerank (or BGE-Reranker), keeping only the top-6 chunks above a 0.35 relevance threshold.
```

**Tags:** `ai-engineering` `rag` `retrieval`

**Related Terms:** [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Reciprocal Rank Fusion (RRF)](./rag-and-retrieval.md#reciprocal-rank-fusion-rrf) · [Lost in the Middle](./llm-integration.md#lost-in-the-middle)

---

## Semantic Chunking

Split source documents at natural topic shifts detected by drops in consecutive sentence-embedding similarity (or structural Markdown/AST boundaries) rather than arbitrary fixed character counts.

**Prompt Example:**

```text
Replace the fixed 500-character splitter in the ingestion worker with semantic chunking that respects Markdown heading hierarchy first and splits long sections where adjacent sentence cosine similarity drops below the 15th percentile.
```

**Tags:** `ai-engineering` `rag` `indexing`

**Related Terms:** [Parent-Document Retrieval](./rag-and-retrieval.md#parent-document-retrieval) · [Late Chunking](./rag-and-retrieval.md#late-chunking) · [Contextual Retrieval](./rag-and-retrieval.md#contextual-retrieval)

---

## Parent-Document Retrieval

Index small, focused child chunks for sharp embedding similarity matching, but return their surrounding larger parent section or document to the LLM so generation has full context.

**Prompt Example:**

```text
Implement parent-document retrieval in our legal contract indexer: embed 200-token child clauses linked by `parent_section_id`, deduplicate hits by parent ID at query time, and pass the full parent clause to the LLM.
```

**Tags:** `ai-engineering` `rag` `retrieval` `indexing`

**Related Terms:** [Semantic Chunking](./rag-and-retrieval.md#semantic-chunking) · [Contextual Retrieval](./rag-and-retrieval.md#contextual-retrieval) · [Token Budgeting](./llm-integration.md#token-budgeting)

---

## Contextual Retrieval

Prepend a brief, LLM-generated situational summary (document title, section purpose, entity names) to every chunk before computing embeddings and BM25 indexes so isolated chunks remain self-explanatory.

**Prompt Example:**

```text
Upgrade the offline indexing pipeline to use Contextual Retrieval: cache the full document prefix with prompt caching, generate a 2-sentence context header for each chunk, and embed and BM25-index the prepended text.
```

**Tags:** `ai-engineering` `rag` `indexing`

**Related Terms:** [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Prompt Caching](./llm-integration.md#prompt-caching) · [Late Chunking](./rag-and-retrieval.md#late-chunking)

---

## Hypothetical Document Embeddings (HyDE)

Prompt an LLM to draft a plausible hypothetical answer to the user's question, then embed that draft instead of the raw short query to bridge the vocabulary gap between questions and dense corpus passages.

**Prompt Example:**

```text
Add an optional HyDE retrieval mode for troubleshooting queries: use a fast model to generate a concise hypothetical root-cause paragraph, embed it to search our postmortem vector index, and keep raw keyword matching for exact error codes.
```

**Tags:** `ai-engineering` `rag` `retrieval`

**Related Terms:** [Query Expansion & Multi-Query Retrieval](./rag-and-retrieval.md#query-expansion-multi-query-retrieval) · [Hybrid Search](./rag-and-retrieval.md#hybrid-search)

---

## Query Expansion & Multi-Query Retrieval

Rewrite or decompose an ambiguous or compound user question into multiple targeted sub-queries, execute them in parallel, and fuse the results to cover every facet of the request.

**Prompt Example:**

```text
Before hitting the vector store, add a query expansion step that decomposes multi-part user questions into up to 4 standalone search queries, runs them concurrently, and merges hits with Reciprocal Rank Fusion.
```

**Tags:** `ai-engineering` `rag` `retrieval`

**Related Terms:** [Reciprocal Rank Fusion (RRF)](./rag-and-retrieval.md#reciprocal-rank-fusion-rrf) · [Hypothetical Document Embeddings (HyDE)](./rag-and-retrieval.md#hypothetical-document-embeddings-hyde) · [Agentic RAG](./rag-and-retrieval.md#agentic-rag)

---

## Metadata Pre-Filtering

Apply structured predicates (such as tenant ID, document version, region, or date range) before or during vector ANN traversal so irrelevant or unauthorized records never pollute top-K results.

**Prompt Example:**

```text
Update the Qdrant search query to enforce metadata pre-filtering on `tenant_id`, `product_version`, and `effective_date >= 2025-01-01` using indexed payload fields rather than post-filtering after top-K retrieval.
```

**Tags:** `ai-engineering` `rag` `retrieval` `database`

**Related Terms:** [ACL-Aware Retrieval](./rag-and-retrieval.md#acl-aware-retrieval) · [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Approximate Nearest Neighbor (ANN) Index](./rag-and-retrieval.md#approximate-nearest-neighbor-ann-index) · [Composite Index (Leftmost Prefix)](../backend/database-modeling.md#composite-index-leftmost-prefix) · [Partial Index](../backend/database-modeling.md#partial-index)

---

## Maximal Marginal Relevance (MMR)

Iteratively select retrieved chunks that maximize relevance to the query while penalizing similarity to already-selected chunks, preventing near-duplicate passages from wasting the context budget.

**Prompt Example:**

```text
Apply Maximal Marginal Relevance (MMR) with `lambda = 0.7` over the top-30 vector candidates to pick 8 diverse chunks so repeated boilerplate from similar pages does not crowd out distinct evidence.
```

**Tags:** `ai-engineering` `rag` `retrieval`

**Related Terms:** [Cross-Encoder Reranking](./rag-and-retrieval.md#cross-encoder-reranking) · [Token Budgeting](./llm-integration.md#token-budgeting)

---

## Late Chunking

Feed an entire long document through a long-context embedding transformer first so token representations attend across the whole document, then apply mean pooling per chunk boundary to preserve pronouns and cross-references.

**Prompt Example:**

```text
Switch our technical-spec embedding job to late chunking with a long-context embedder (8k tokens): compute token embeddings for the full chapter first, then pool vectors over each paragraph span so anaphoric references like 'it' stay grounded.
```

**Tags:** `ai-engineering` `rag` `indexing`

**Related Terms:** [Semantic Chunking](./rag-and-retrieval.md#semantic-chunking) · [Contextual Retrieval](./rag-and-retrieval.md#contextual-retrieval)

---

## Contextual Compression

Filter or extract only the query-relevant sentences from retrieved chunks using a lightweight extractor or sentence-level scorer before injecting them into the final generation prompt.

**Prompt Example:**

```text
Insert a contextual compression step after reranking that runs a small fast model to strip irrelevant boilerplate and keep only verbatim sentences answering the user query, cutting prompt tokens by at least 50%.
```

**Tags:** `ai-engineering` `rag` `context`

**Related Terms:** [Token Budgeting](./llm-integration.md#token-budgeting) · [Cross-Encoder Reranking](./rag-and-retrieval.md#cross-encoder-reranking)

---

## Citation Grounding

Bind every factual claim in the LLM output to explicit retrieved source IDs and character spans so users can audit answers and post-processors can verify or highlight exact evidence.

**Prompt Example:**

```text
Enforce citation grounding in our research assistant by tagging each retrieved chunk with `[doc_id:chunk_id]`, requiring inline citations in Structured Outputs (`claims: [{ text, source_ids }]`), and rejecting any claim whose `source_id` is not in the retrieved set.
```

**Tags:** `ai-engineering` `rag` `reliability`

**Related Terms:** [Structured Outputs](./llm-integration.md#structured-outputs) · [Parent-Document Retrieval](./rag-and-retrieval.md#parent-document-retrieval) · [Information Scent](../ui-ux/information-architecture-and-systems.md#information-scent)

---

## Agentic RAG

Replace a rigid single-shot retrieve-then-generate pipeline with a retrieval loop where an LLM decides whether retrieval is needed, chooses which knowledge source to query, inspects results, and reformulates queries until evidence is sufficient.

**Prompt Example:**

```text
Upgrade our static RAG chain to Agentic RAG with two search tools (`search_docs` and `search_tickets`), allowing the model to inspect retrieved snippets, refine its query up to 3 iterations if recall is weak, or answer directly when no lookup is required.
```

**Tags:** `ai-engineering` `rag` `agents`

**Related Terms:** [Query Expansion & Multi-Query Retrieval](./rag-and-retrieval.md#query-expansion-multi-query-retrieval) · [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Citation Grounding](./rag-and-retrieval.md#citation-grounding)

---

## GraphRAG

Augment vector retrieval with an extracted knowledge graph of entities, relationships, and hierarchical community summaries to answer multi-hop relational and corpus-wide thematic questions that flat chunk search misses.

**Prompt Example:**

```text
Design a GraphRAG indexing job for our incident postmortems that extracts `(Service, depends_on, Service)` and `(Incident, caused_by, RootCause)` triples into Neo4j so queries about cascading cross-service failures traverse 2-hop neighborhoods.
```

**Tags:** `ai-engineering` `rag` `architecture`

**Related Terms:** [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Agentic RAG](./rag-and-retrieval.md#agentic-rag)

---

## Embedding Drift & Index Re-indexing

Incompatibility between vector spaces produced by different embedding model versions or chunking schemas, requiring versioned index aliases and blue-green re-indexing during upgrades.

**Prompt Example:**

```text
Prevent embedding drift by storing `embedding_model` and `chunker_version` metadata on every vector collection and implementing a blue-green alias swap script that backfills a new index before switching live read traffic.
```

**Tags:** `ai-engineering` `rag` `indexing` `operations`

**Related Terms:** [Approximate Nearest Neighbor (ANN) Index](./rag-and-retrieval.md#approximate-nearest-neighbor-ann-index) · [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering) · [Blue-Green Deployment](../devops/deployment-and-release.md#blue-green-deployment) · [Expand-and-Contract Migration](../backend/database-modeling.md#expand-and-contract-migration)

---

## Approximate Nearest Neighbor (ANN) Index

Specialized vector index structures such as HNSW or IVF-PQ that trade a tiny fraction of exact recall for orders-of-magnitude faster sub-linear vector similarity search at scale.

**Prompt Example:**

```text
Create a pgvector HNSW ANN index on `document_chunks.embedding` with `m = 16` and `ef_construction = 128`, set query-time `hnsw.ef_search = 80`, and benchmark recall@10 against exact sequential scan.
```

**Tags:** `ai-engineering` `rag` `database` `performance`

**Related Terms:** [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering) · [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Embedding Drift & Index Re-indexing](./rag-and-retrieval.md#embedding-drift-index-re-indexing)

---

## ACL-Aware Retrieval

Enforce source-system document permissions (user groups, roles, tenant boundaries) directly inside the retrieval query so an LLM never sees or leaks confidential documents the requesting user lacks access to.

**Prompt Example:**

```text
Implement ACL-aware retrieval for our enterprise wiki assistant by syncing `allowed_principals` arrays onto every indexed chunk and injecting an intersection filter with the authenticated user's JWT group claims on every search request.
```

**Tags:** `ai-engineering` `rag` `security`

**Related Terms:** [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering) · [Instruction Hierarchy](./llm-integration.md#instruction-hierarchy) · [Row-Level Security (RLS)](../security/authentication-and-access-control.md#row-level-security-rls) · [Relationship-Based Access Control (ReBAC)](../security/authentication-and-access-control.md#relationship-based-access-control-rebac) · [Multi-Tenant Isolation](../security/authentication-and-access-control.md#multi-tenant-isolation) · [Fail-Closed Authorization](../security/authentication-and-access-control.md#fail-closed-authorization) · [Broken Function Level Authorization (BFLA)](../security/failure-modes-and-anti-patterns.md#broken-function-level-authorization-bfla)

---

## Vector & Embedding Weaknesses (OWASP LLM08)

Security flaws in RAG vector stores and embedding pipelines—including cross-tenant index leakage, embedding inversion attacks that reconstruct sensitive source text from raw vectors, and adversarial corpus poisoning that hijacks nearest-neighbor retrieval.

**Prompt Example:**

```text
Harden our RAG vector store against OWASP LLM08 Vector & Embedding Weaknesses: isolate tenant namespaces at the index level, encrypt stored embeddings at rest, strip hidden prompt-injection markup during ingestion, and forbid returning raw vector floats via public APIs.
```

**Tags:** `ai-engineering` `rag` `security` `embeddings`

**Related Terms:** [ACL-Aware Retrieval](./rag-and-retrieval.md#acl-aware-retrieval) · [Data & Model Poisoning (OWASP LLM04)](./failure-modes-and-anti-patterns.md#data-model-poisoning-owasp-llm04) · [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering) · [Indirect Prompt Injection](./evaluation-and-guardrails.md#indirect-prompt-injection) · [Multi-Tenant Isolation](../security/authentication-and-access-control.md#multi-tenant-isolation) · [Row-Level Security (RLS)](../security/authentication-and-access-control.md#row-level-security-rls) · [Structured PII & Secret Redaction in Logs](../security/cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs)

---

## Just-in-Time Context Retrieval

Keep only lightweight pointers (file paths, table schemas, document IDs) in the agent's initial context and fetch full content dynamically via targeted tools at the exact moment it is needed, avoiding upfront RAG overstuffing and context rot.

**Prompt Example:**

```text
Refactor our codebase Q&A agent to use just-in-time context retrieval: seed the prompt with only the repository tree and symbol index, and let the agent pull specific line ranges via `read_file` and `grep` tools only when answering a concrete question.
```

**Tags:** `ai-engineering` `rag` `context` `agents`

**Related Terms:** [Agentic RAG](./rag-and-retrieval.md#agentic-rag) · [Context Engineering](./agent-workflows.md#context-engineering) · [Artifact Pass-by-Reference](./agent-workflows.md#artifact-pass-by-reference) · [Retrieval Noise Drowning (Top-K Overstuffing)](./failure-modes-and-anti-patterns.md#retrieval-noise-drowning-top-k-overstuffing) · [Progressive Disclosure](../ui-ux/interaction-patterns.md#progressive-disclosure) · [Cache-Aside (Lazy Loading)](../backend/system-architecture.md#cache-aside-lazy-loading)
