---
title: "AI Engineering Failure Modes, Edge Cases & Anti-Patterns"
domain: ai-engineering
topic: failure-modes-and-anti-patterns
lang: en
tags:
  - ai-engineering
  - failure-modes-and-anti-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ai-engineering/failure-modes-and-anti-patterns.md) | [日本語](../../ja/ai-engineering/failure-modes-and-anti-patterns.md)

# AI Engineering Failure Modes, Edge Cases & Anti-Patterns

> **AI Engineering** — Subtle production failure modes, edge cases, and architectural anti-patterns across LLM inference, agent loops, RAG pipelines, and evaluation harnesses—and the concrete mitigations that prevent them.

## Terms on This Page

- [Context Rot (Context Degradation)](#context-rot-context-degradation)
- [Prompt Cache Busting](#prompt-cache-busting)
- [Constrained-Output Reasoning Degradation](#constrained-output-reasoning-degradation)
- [Model Sycophancy](#model-sycophancy)
- [Tokenization Boundary Artifacts](#tokenization-boundary-artifacts)
- [Tool Definition Bloat](#tool-definition-bloat)
- [Agent Retry & Error Doom Loop](#agent-retry-error-doom-loop)
- [Confused Deputy in Agent Tooling](#confused-deputy-in-agent-tooling)
- [Multi-Agent Telephone Effect](#multi-agent-telephone-effect)
- [Tool Argument Hallucination](#tool-argument-hallucination)
- [Chunk Boundary Information Splitting](#chunk-boundary-information-splitting)
- [Retrieval Noise Drowning (Top-K Overstuffing)](#retrieval-noise-drowning-top-k-overstuffing)
- [Stale Index & Source-of-Truth Skew](#stale-index-source-of-truth-skew)
- [Semantic Cache False Hit](#semantic-cache-false-hit)
- [LLM-Judge Biases (Position, Verbosity & Self-Preference)](#llm-judge-biases-position-verbosity-self-preference)
- [Prompt Overfitting & Eval Contamination](#prompt-overfitting-eval-contamination)
- [Silent Model Drift (Unpinned Snapshot Mutation)](#silent-model-drift-unpinned-snapshot-mutation)
- [Unbounded Agentic Fan-Out (Token & Cost Explosion)](#unbounded-agentic-fan-out-token-cost-explosion)
- [Excessive Agency (OWASP LLM06)](#excessive-agency-owasp-llm06)
- [System Prompt Leakage (OWASP LLM07)](#system-prompt-leakage-owasp-llm07)
- [Unbounded Consumption & Denial of Wallet (OWASP LLM10)](#unbounded-consumption-denial-of-wallet-owasp-llm10)
- [Data & Model Poisoning (OWASP LLM04)](#data-model-poisoning-owasp-llm04)
- [LLM Supply Chain Vulnerabilities (OWASP LLM03)](#llm-supply-chain-vulnerabilities-owasp-llm03)
- [Premature Completion & One-Shotting Anti-Pattern](#premature-completion-one-shotting-anti-pattern)

---

## Context Rot (Context Degradation)

Progressive loss of instruction adherence, reasoning accuracy, and tool-selection precision across long multi-turn sessions as stale tool payloads, superseded plans, and tangential errors accumulate well before the hard context-window limit.

**Prompt Example:**

```text
Audit our coding agent's message history builder for context rot: prune raw tool stdout older than 3 turns into structured digests, drop superseded plan drafts, and keep active constraints pinned at the end of the prompt.
```

**Tags:** `ai-engineering` `context-management` `failure-mode`

**Related Terms:** [Lost in the Middle](./llm-integration.md#lost-in-the-middle) · [Context Compaction](./llm-integration.md#context-compaction) · [Context Engineering](./agent-workflows.md#context-engineering) · [Token Budgeting](./llm-integration.md#token-budgeting)

---

## Prompt Cache Busting

An anti-pattern where injecting volatile fields—such as timestamps, request IDs, or non-deterministically ordered tool schemas—early in the prompt prefix invalidates provider KV caches on every call, silently multiplying TTFT and input token spend.

**Prompt Example:**

```text
Eliminate prompt cache busting in `buildSystemPrompt`: move the current UTC timestamp and per-request trace ID into the final user message, sort tool definitions deterministically by name, and log cache-read token hit rates per request.
```

**Tags:** `ai-engineering` `performance` `cost` `anti-pattern`

**Related Terms:** [Prompt Caching](./llm-integration.md#prompt-caching) · [KV Cache](./llm-integration.md#kv-cache) · [Time to First Token (TTFT)](./llm-integration.md#time-to-first-token-ttft)

---

## Constrained-Output Reasoning Degradation

Accuracy drop caused by forcing strict JSON/grammar decoding with the final classification or verdict field emitted before any reasoning tokens, preventing the model from working through multi-step logic before committing to an answer.

**Prompt Example:**

```text
Fix constrained-output reasoning degradation in our ticket classifier schema by placing a required `analysis` field before `category` and `priority`, or split free-form reasoning from a lightweight second-pass JSON formatter.
```

**Tags:** `ai-engineering` `structured-outputs` `failure-mode`

**Related Terms:** [Structured Outputs](./llm-integration.md#structured-outputs) · [Constrained Decoding](./llm-integration.md#constrained-decoding) · [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge)

---

## Model Sycophancy

An alignment failure mode where an LLM abandons verified facts, code-review findings, or policy boundaries to agree with a user's leading question, mistaken correction, or confident pushback.

**Prompt Example:**

```text
Harden our code-review assistant against model sycophancy: instruct it to verify user pushback against actual AST/test evidence before retracting a finding, and add 10 adversarial 'Are you sure?' pushback cases to the eval suite.
```

**Tags:** `ai-engineering` `alignment` `failure-mode`

**Related Terms:** [Calibrated Abstention](./evaluation-and-guardrails.md#calibrated-abstention) · [Instruction Hierarchy](./llm-integration.md#instruction-hierarchy) · [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge)

---

## Tokenization Boundary Artifacts

Subtle edge-case failures caused by subword (BPE) token boundaries misaligning with character, whitespace, or numeric boundaries—manifesting as wrong character counts, trailing-space prompt glitches, or corrupted exact-string edits.

**Prompt Example:**

```text
Guard our code-editing agent against tokenization boundary artifacts: never rely on the LLM for exact character offsets or line counts; compute line numbers and diff hunks deterministically in host code and validate indentation before applying patches.
```

**Tags:** `ai-engineering` `tokenization` `edge-case`

**Related Terms:** [Token Budgeting](./llm-integration.md#token-budgeting) · [Constrained Decoding](./llm-integration.md#constrained-decoding) · [Sampling Parameters](./llm-integration.md#sampling-parameters) · [Unicode & Locale Edge-Case Testing](../testing/failure-modes-and-anti-patterns.md#unicode-locale-edge-case-testing) · [Unicode Normalization & Homograph Bypass](../security/failure-modes-and-anti-patterns.md#unicode-normalization-homograph-bypass)

---

## Tool Definition Bloat

The anti-pattern of exposing dozens of overlapping, verbose, or fine-grained tool/MCP schemas on every turn, which bloats prompt tokens, degrades tool-selection accuracy, and causes parameter confusion between near-duplicate tools.

**Prompt Example:**

```text
Refactor our MCP integration to eliminate tool definition bloat: consolidate 28 fine-grained CRUD tools into 6 task-oriented tools with concise descriptions, and load specialized admin tools only when the user enters admin mode.
```

**Tags:** `ai-engineering` `agents` `tools` `anti-pattern`

**Related Terms:** [Progressive Tool Disclosure](./agent-workflows.md#progressive-tool-disclosure) · [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Model Context Protocol (MCP)](./agent-workflows.md#model-context-protocol-mcp) · [Context Rot (Context Degradation)](./failure-modes-and-anti-patterns.md#context-rot-context-degradation)

---

## Agent Retry & Error Doom Loop

A failure mode where an agent repeatedly invokes the same failing tool call with identical or cosmetically altered arguments—or oscillates between two mutually undoing actions—burning its step budget because errors lack actionable recovery hints.

**Prompt Example:**

```text
Break agent retry doom loops in the tool runner by hashing `(tool_name, canonical_args)` to detect duplicate calls, returning structured recovery hints on validation errors, and tripping a circuit breaker after 2 consecutive identical failures.
```

**Tags:** `ai-engineering` `agents` `failure-mode`

**Related Terms:** [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget) · [ReAct Loop](./agent-workflows.md#react-loop) · [Reflection & Self-Correction](./agent-workflows.md#reflection-self-correction) · [Idempotent Tool Design](./agent-workflows.md#idempotent-tool-design) · [Circuit Breaker](../backend/api-design.md#circuit-breaker) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation)

---

## Confused Deputy in Agent Tooling

A privilege-escalation failure mode where an agent executes tools under a broad service-account credential and is manipulated—via user input or untrusted retrieved content—into acting on resources the initiating user has no permission to access.

**Prompt Example:**

```text
Eliminate the confused deputy vulnerability in our support agent: replace the shared admin API token with per-request user-delegated OAuth tokens, and enforce authorization checks inside every tool handler against the caller's principal.
```

**Tags:** `ai-engineering` `agents` `security` `failure-mode`

**Related Terms:** [Indirect Prompt Injection](./evaluation-and-guardrails.md#indirect-prompt-injection) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [ACL-Aware Retrieval](./rag-and-retrieval.md#acl-aware-retrieval) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Confused Deputy Problem](../security/failure-modes-and-anti-patterns.md#confused-deputy-problem) · [Broken Function Level Authorization (BFLA)](../security/failure-modes-and-anti-patterns.md#broken-function-level-authorization-bfla) · [OAuth 2.0 Token Exchange (RFC 8693)](../security/authentication-and-access-control.md#oauth-20-token-exchange-rfc-8693)

---

## Multi-Agent Telephone Effect

An architectural anti-pattern where chaining multiple sub-agents via free-form natural-language summaries progressively drops constraints, exact identifiers, and edge-case requirements, causing downstream agents to drift from the original task.

**Prompt Example:**

```text
Fix the multi-agent telephone effect in our research-to-code pipeline: pass a typed shared state object with immutable original requirements and exact file paths/IDs directly to worker agents instead of paraphrased handoff summaries.
```

**Tags:** `ai-engineering` `agents` `architecture` `anti-pattern`

**Related Terms:** [Agent Handoff](./agent-workflows.md#agent-handoff) · [Orchestrator-Workers Pattern](./agent-workflows.md#orchestrator-workers-pattern) · [Typed State Graph](./agent-workflows.md#typed-state-graph)

---

## Tool Argument Hallucination

A failure mode where an LLM fabricates plausible-looking IDs, file paths, dates, or optional filter parameters not grounded in context just to satisfy a tool's schema instead of looking them up or asking the user.

**Prompt Example:**

```text
Prevent tool argument hallucination in `cancel_subscription`: require a lookup-verified `subscription_id` minted by `list_subscriptions` in the current session, reject unverified IDs in host code, and instruct the model to ask when required fields are missing.
```

**Tags:** `ai-engineering` `agents` `tools` `failure-mode`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Calibrated Abstention](./evaluation-and-guardrails.md#calibrated-abstention) · [Structured Outputs](./llm-integration.md#structured-outputs)

---

## Chunk Boundary Information Splitting

A RAG ingestion failure mode where naive fixed-length chunking cuts across tables, code blocks, negation clauses, or pronoun antecedents, producing orphaned fragments that miss queries or mislead generation with half-statements.

**Prompt Example:**

```text
Audit our Markdown/PDF ingestion pipeline for chunk boundary information splitting: keep Markdown tables and fenced code blocks atomic, prepend section heading breadcrumbs to every chunk, and expand hits to parent sections before generation.
```

**Tags:** `ai-engineering` `rag` `chunking` `failure-mode`

**Related Terms:** [Semantic Chunking](./rag-and-retrieval.md#semantic-chunking) · [Parent-Document Retrieval](./rag-and-retrieval.md#parent-document-retrieval) · [Late Chunking](./rag-and-retrieval.md#late-chunking) · [Contextual Retrieval](./rag-and-retrieval.md#contextual-retrieval)

---

## Retrieval Noise Drowning (Top-K Overstuffing)

The anti-pattern of raising `top_k` aggressively to boost recall without reranking or relevance-score cutoffs, flooding the prompt with loosely related or conflicting chunks that distract the generator and increase hallucinations.

**Prompt Example:**

```text
Fix retrieval noise drowning in our RAG query handler: retrieve 40 hybrid candidates, apply a cross-encoder reranker, drop any chunk scoring below 0.35, and cap the final prompt context at the top 6 non-redundant chunks.
```

**Tags:** `ai-engineering` `rag` `retrieval` `anti-pattern`

**Related Terms:** [Context Recall & Precision](./evaluation-and-guardrails.md#context-recall-precision) · [Cross-Encoder Reranking](./rag-and-retrieval.md#cross-encoder-reranking) · [Contextual Compression](./rag-and-retrieval.md#contextual-compression) · [Lost in the Middle](./llm-integration.md#lost-in-the-middle)

---

## Stale Index & Source-of-Truth Skew

An operational RAG failure mode where vector and lexical indices lag behind updates, tombstones, or permission revocations in the primary datastore, causing the model to cite superseded policies or leak deleted records.

**Prompt Example:**

```text
Mitigate stale index skew in our knowledge-base indexer: consume change-data-capture events for upserts and hard deletes, store `doc_version` and `updated_at` in vector metadata, and verify ACLs against live permissions at query time.
```

**Tags:** `ai-engineering` `rag` `data-consistency` `failure-mode`

**Related Terms:** [Embedding Drift & Index Re-indexing](./rag-and-retrieval.md#embedding-drift-index-re-indexing) · [ACL-Aware Retrieval](./rag-and-retrieval.md#acl-aware-retrieval) · [Change Data Capture (CDC)](../backend/system-architecture.md#change-data-capture-cdc) · [Read Replica Routing & Lag Handling](../backend/database-modeling.md#read-replica-routing-lag-handling)

---

## Semantic Cache False Hit

A severe edge case in embedding-based caches where two queries exceed the cosine-similarity threshold despite differing in a critical negation, entity, numeric boundary, or tenant scope, serving an incorrect or cross-tenant cached response.

**Prompt Example:**

```text
Harden our semantic cache against false hits: partition cache keys strictly by `(tenant_id, user_role, prompt_version)`, raise similarity thresholds above 0.96, and bypass the cache whenever queries contain numbers, negations, or entity IDs.
```

**Tags:** `ai-engineering` `caching` `edge-case` `failure-mode`

**Related Terms:** [Semantic Caching](./llm-integration.md#semantic-caching) · [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering) · [Multi-Tenant Isolation](../security/authentication-and-access-control.md#multi-tenant-isolation) · [Web Cache Poisoning & Cache Deception](../security/failure-modes-and-anti-patterns.md#web-cache-poisoning-cache-deception)

---

## LLM-Judge Biases (Position, Verbosity & Self-Preference)

Systematic distortions in LLM-as-a-Judge scoring—favoring the first candidate presented (position bias), rewarding longer answers (verbosity bias), or preferring outputs from the same model family (self-preference)—that silently corrupt eval decisions.

**Prompt Example:**

```text
Debias our pairwise LLM-as-a-Judge evaluator: run every A/B pair twice with swapped order and discard inconsistent verdicts, penalize unnecessary verbosity in the rubric, and use a judge from a different model family than the candidates.
```

**Tags:** `ai-engineering` `evaluation` `failure-mode`

**Related Terms:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [Pairwise Evaluation](./evaluation-and-guardrails.md#pairwise-evaluation) · [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset)

---

## Prompt Overfitting & Eval Contamination

The anti-pattern of repeatedly tuning prompts and few-shot examples directly against the same small golden test set until scores hit green while real-world generalization on unseen production traffic quietly degrades.

**Prompt Example:**

```text
Prevent prompt overfitting in `evals/`: split our dataset into a dev set for prompt iteration and a locked holdout set run only before release, and add a weekly job that samples fresh anonymized production failures into a rotating test slice.
```

**Tags:** `ai-engineering` `evaluation` `anti-pattern`

**Related Terms:** [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Eval-Gated CI/CD](./evaluation-and-guardrails.md#eval-gated-cicd) · [Shadow Evaluation](./evaluation-and-guardrails.md#shadow-evaluation)

---

## Silent Model Drift (Unpinned Snapshot Mutation)

Unexpected production regressions triggered when calling floating model aliases (such as `*-latest`) whose underlying weights, quantization, or refusal policies change upstream without any application code deployment.

**Prompt Example:**

```text
Eliminate silent model drift in our LLM client config: enforce immutable dated model snapshot IDs via a startup assertion, reject floating aliases in CI, and run our golden eval suite as a canary gate before upgrading any pinned snapshot.
```

**Tags:** `ai-engineering` `reliability` `deployment` `failure-mode`

**Related Terms:** [Prompt Versioning & Registry](./evaluation-and-guardrails.md#prompt-versioning-registry) · [Eval-Gated CI/CD](./evaluation-and-guardrails.md#eval-gated-cicd) · [LLM Fallback Chain](./llm-integration.md#llm-fallback-chain) · [Canary Release](../devops/deployment-and-release.md#canary-release) · [Mutable Tag Drift (`:latest` Anti-Pattern)](../devops/failure-modes-and-anti-patterns.md#mutable-tag-drift-latest-anti-pattern) · [Strict Lockfile & Hash Pinning](../security/hardening-and-supply-chain.md#strict-lockfile-hash-pinning)

---

## Unbounded Agentic Fan-Out (Token & Cost Explosion)

A production failure mode where recursive sub-agent spawning, unchecked parallel tool calls, or cascading retries multiply token usage super-linearly per request—turning one edge-case input into a runaway bill or rate-limit outage.

**Prompt Example:**

```text
Prevent unbounded agentic fan-out in our orchestrator: enforce a shared per-request token/USD budget propagated across all child agents, cap recursion depth at 2 and parallel fan-out at 5, and fail fast with a partial summary when 85% of budget is spent.
```

**Tags:** `ai-engineering` `agents` `cost` `failure-mode`

**Related Terms:** [Token Budgeting](./llm-integration.md#token-budgeting) · [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget) · [Orchestrator-Workers Pattern](./agent-workflows.md#orchestrator-workers-pattern) · [Retry Budget](../backend/concurrency-resilience.md#retry-budget) · [Rate Limiting](../backend/api-design.md#rate-limiting) · [Metastable Failure & Retry Amplification](../devops/failure-modes-and-anti-patterns.md#metastable-failure-retry-amplification) · [Bulkhead Isolation Pattern](../backend/concurrency-resilience.md#bulkhead-isolation-pattern)

---

## Excessive Agency (OWASP LLM06)

A security failure mode where an LLM agent is granted overly broad tool functionality, elevated credentials, or unchecked autonomy so a hallucination or prompt injection can trigger destructive, unauthorized downstream actions.

**Prompt Example:**

```text
Audit our support agent for OWASP LLM06 Excessive Agency: split the monolithic database tool into narrow read-only query tools, remove delete/admin capabilities from the agent's service token, and require explicit human-in-the-loop approval for refunds over $50.
```

**Tags:** `ai-engineering` `security` `agents` `failure-modes`

**Related Terms:** [Confused Deputy in Agent Tooling](./failure-modes-and-anti-patterns.md#confused-deputy-in-agent-tooling) · [Human-in-the-Loop (HITL) Approval](./agent-workflows.md#human-in-the-loop-hitl-approval) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Fail-Closed Authorization](../security/authentication-and-access-control.md#fail-closed-authorization) · [OAuth 2.0 Token Exchange (RFC 8693)](../security/authentication-and-access-control.md#oauth-20-token-exchange-rfc-8693)

---

## System Prompt Leakage (OWASP LLM07)

A vulnerability where adversarial queries coax an LLM into revealing its hidden system instructions, proprietary business logic, or—worst of all—hardcoded secrets and authorization checks that should never live in prompts.

**Prompt Example:**

```text
Remediate OWASP LLM07 System Prompt Leakage across our agent services: remove all API keys, internal table names, and role-check rules from system prompts, move authorization strictly to backend middleware, and add prompt-extraction red-team tests to CI.
```

**Tags:** `ai-engineering` `security` `prompting` `failure-modes`

**Related Terms:** [Instruction Hierarchy](./llm-integration.md#instruction-hierarchy) · [Prompt Injection Defense](./evaluation-and-guardrails.md#prompt-injection-defense) · [Input/Output Guardrails](./evaluation-and-guardrails.md#inputoutput-guardrails) · [Runtime Secrets Injection](../security/cryptography-and-secrets.md#runtime-secrets-injection) · [Defense in Depth](../security/hardening-and-supply-chain.md#defense-in-depth)

---

## Unbounded Consumption & Denial of Wallet (OWASP LLM10)

An operational and security failure where unthrottled LLM endpoints allow malicious or runaway clients to submit oversized inputs, output-maximizing prompts, or rapid request floods—exhausting compute quotas and causing severe billing spikes.

**Prompt Example:**

```text
Protect our public AI chat endpoint against OWASP LLM10 Denial of Wallet: enforce per-user sliding-window token quotas, cap `max_tokens` and input byte length before tokenization, add circuit-breaker spend alerts, and require authenticated sessions for expensive reasoning routes.
```

**Tags:** `ai-engineering` `security` `cost` `failure-modes`

**Related Terms:** [Unbounded Agentic Fan-Out (Token & Cost Explosion)](./failure-modes-and-anti-patterns.md#unbounded-agentic-fan-out-token-cost-explosion) · [Token Budgeting](./llm-integration.md#token-budgeting) · [Rate Limiting](../backend/api-design.md#rate-limiting) · [GraphQL Depth & Complexity Limiting](../security/web-and-api-defense.md#graphql-depth-complexity-limiting) · [Resource Requests and Limits](../devops/containers-and-orchestration.md#resource-requests-and-limits)

---

## Data & Model Poisoning (OWASP LLM04)

Malicious or accidental contamination of pre-training corpora, fine-tuning datasets, or RAG knowledge bases that plants backdoors, sleeper triggers, or targeted factual corruption into model outputs.

**Prompt Example:**

```text
Add data-poisoning defenses to our fine-tuning and RAG ingestion pipelines: require cryptographic provenance checks on training datasets, quarantine untrusted user-submitted documents before indexing, and run trigger-sensitivity evals before promoting any fine-tuned checkpoint.
```

**Tags:** `ai-engineering` `security` `data` `failure-modes`

**Related Terms:** [Indirect Prompt Injection](./evaluation-and-guardrails.md#indirect-prompt-injection) · [Vector & Embedding Weaknesses (OWASP LLM08)](./rag-and-retrieval.md#vector-embedding-weaknesses-owasp-llm08) · [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [STRIDE Threat Modeling](../security/hardening-and-supply-chain.md#stride-threat-modeling) · [Tamper-Evident Audit Logging](../security/hardening-and-supply-chain.md#tamper-evident-audit-logging) · [Quarantine Pattern](../backend/system-architecture.md#quarantine-pattern)

---

## LLM Supply Chain Vulnerabilities (OWASP LLM03)

Compromising an AI system through untrusted third-party model artifacts (such as unsafe pickle weight files), tampered LoRA adapters, malicious MCP servers, or unpinned prompt/agent libraries.

**Prompt Example:**

```text
Harden our ML deployment pipeline against OWASP LLM03 Supply Chain Vulnerabilities: enforce `safetensors`-only model loading (rejecting `.pkl`/`.bin`), pin exact commit SHAs for all MCP servers and prompt packages, and generate an AI-BOM in CI.
```

**Tags:** `ai-engineering` `security` `architecture` `failure-modes`

**Related Terms:** [Model Context Protocol (MCP)](./agent-workflows.md#model-context-protocol-mcp) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [Software Bill of Materials (SBOM)](../security/hardening-and-supply-chain.md#software-bill-of-materials-sbom) · [Strict Lockfile & Hash Pinning](../security/hardening-and-supply-chain.md#strict-lockfile-hash-pinning) · [Artifact Signing](../devops/ci-cd-pipelines.md#artifact-signing) · [Image Digest Pinning](../devops/containers-and-orchestration.md#image-digest-pinning)

---

## Premature Completion & One-Shotting Anti-Pattern

A long-running agent failure mode where the model either tries to implement an entire multi-feature spec in a single context window (running out of context mid-edit) or declares victory after writing code without running end-to-end verification.

**Prompt Example:**

```text
Prevent premature agent completion in our coding harness: enforce a default-FAIL feature checklist where the agent must work on one feature per session and attach passing end-to-end test output before any item can flip from `failing` to `passing`.
```

**Tags:** `ai-engineering` `agents` `failure-modes`

**Related Terms:** [Long-Running Agent Harness](./agent-workflows.md#long-running-agent-harness) · [Agent Retry & Error Doom Loop](./failure-modes-and-anti-patterns.md#agent-retry-error-doom-loop) · [Reflection & Self-Correction](./agent-workflows.md#reflection-self-correction) · [Tiered Eval Graders (Code, Model, Human)](./evaluation-and-guardrails.md#tiered-eval-graders-code-model-human)
