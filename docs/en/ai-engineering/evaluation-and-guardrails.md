---
title: "Evaluation, Observability & Guardrails"
domain: ai-engineering
topic: evaluation-and-guardrails
lang: en
tags:
  - ai-engineering
  - evaluation-and-guardrails
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ai-engineering/evaluation-and-guardrails.md) | [日本語](../../ja/ai-engineering/evaluation-and-guardrails.md)

# Evaluation, Observability & Guardrails

> **AI Engineering** — Production practices for measuring LLM and agent quality, tracing nested runs, gating prompt releases, and defending against prompt injection, hallucinations, and data leakage.

## Terms on This Page

- [LLM-as-a-Judge](#llm-as-a-judge)
- [Golden Evaluation Dataset](#golden-evaluation-dataset)
- [Faithfulness & Groundedness Eval](#faithfulness-groundedness-eval)
- [Context Recall & Precision](#context-recall-precision)
- [Pairwise Evaluation](#pairwise-evaluation)
- [Pass@k & Pass^k Reliability](#passk-passk-reliability)
- [Trajectory Evaluation](#trajectory-evaluation)
- [Prompt Injection Defense](#prompt-injection-defense)
- [Indirect Prompt Injection](#indirect-prompt-injection)
- [Input/Output Guardrails](#inputoutput-guardrails)
- [PII Redaction & Tokenization](#pii-redaction-tokenization)
- [Hallucination Detection](#hallucination-detection)
- [LLM Tracing & Span Observability](#llm-tracing-span-observability)
- [Prompt Versioning & Registry](#prompt-versioning-registry)
- [Shadow Evaluation](#shadow-evaluation)
- [Automated Red Teaming](#automated-red-teaming)
- [Eval-Gated CI/CD](#eval-gated-cicd)
- [Calibrated Abstention](#calibrated-abstention)
- [Capability vs. Regression Evals](#capability-vs-regression-evals)
- [Tiered Eval Graders (Code, Model, Human)](#tiered-eval-graders-code-model-human)
- [Eval-Driven Development (EDD)](#eval-driven-development-edd)
- [Production-Trace Eval Flywheel](#production-trace-eval-flywheel)
- [Improper Output Handling Defense](#improper-output-handling-defense)
- [Eval Transcript Review & Grader Calibration](#eval-transcript-review-grader-calibration)

---

## LLM-as-a-Judge

Use a calibrated frontier LLM with an explicit scoring rubric, few-shot anchors, and binary or narrow-scale criteria to grade open-ended model outputs at scale while periodically validating agreement against human raters.

**Prompt Example:**

```text
Implement an LLM-as-a-Judge evaluator for customer support drafts using Structured Outputs (`{ reasoning, pass, failure_category }`), a strict binary rubric for policy compliance, and a script that computes Cohen's kappa against 50 human-labeled examples.
```

**Tags:** `ai-engineering` `evaluation` `quality`

**Related Terms:** [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Pairwise Evaluation](./evaluation-and-guardrails.md#pairwise-evaluation) · [Structured Outputs](./llm-integration.md#structured-outputs) · [Test Oracle Design](../testing/reliability-and-test-quality.md#test-oracle-design) · [Metamorphic Testing](../testing/boundary-and-contract-testing.md#metamorphic-testing)

---

## Golden Evaluation Dataset

A curated, version-controlled suite of representative production inputs, edge cases, and expected answers or assertions used to benchmark prompt, retrieval, and model changes without regressions.

**Prompt Example:**

```text
Create a versioned golden evaluation dataset in `evals/datasets/support-v1.jsonl` containing 60 real anonymized queries (including edge cases and unanswerable questions), expected source doc IDs, and deterministic assertions for automated regression runs.
```

**Tags:** `ai-engineering` `evaluation` `testing`

**Related Terms:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [Eval-Gated CI/CD](./evaluation-and-guardrails.md#eval-gated-cicd) · [Trajectory Evaluation](./evaluation-and-guardrails.md#trajectory-evaluation) · [Approval Testing](../testing/test-architecture.md#approval-testing) · [Test Oracle Design](../testing/reliability-and-test-quality.md#test-oracle-design)

---

## Faithfulness & Groundedness Eval

Measure the fraction of atomic claims in a generated answer that are strictly entailed by the retrieved context chunks, isolating generation hallucinations from retrieval misses.

**Prompt Example:**

```text
Add a faithfulness evaluation metric to our RAG eval harness that decomposes each generated answer into atomic statements, checks whether each statement is supported by the retrieved chunks, and fails the run if mean faithfulness drops below 0.92.
```

**Tags:** `ai-engineering` `evaluation` `rag`

**Related Terms:** [Citation Grounding](./rag-and-retrieval.md#citation-grounding) · [Hallucination Detection](./evaluation-and-guardrails.md#hallucination-detection) · [Context Recall & Precision](./evaluation-and-guardrails.md#context-recall-precision)

---

## Context Recall & Precision

Retrieval-specific metrics measuring whether all ground-truth supporting passages were retrieved (recall) and whether relevant chunks rank ahead of irrelevant noise (precision), enabling independent retriever tuning.

**Prompt Example:**

```text
Split our RAG benchmark into retrieval vs. generation metrics by computing Context Recall@10, Context Precision@5, and MRR against labeled chunk IDs so we can optimize hybrid search and reranking independently of the generator prompt.
```

**Tags:** `ai-engineering` `evaluation` `rag`

**Related Terms:** [Faithfulness & Groundedness Eval](./evaluation-and-guardrails.md#faithfulness-groundedness-eval) · [Hybrid Search](./rag-and-retrieval.md#hybrid-search) · [Cross-Encoder Reranking](./rag-and-retrieval.md#cross-encoder-reranking)

---

## Pairwise Evaluation

Compare outputs from two candidate prompts or models side by side in a blind A/B judgment—swapping presentation order to cancel position bias—which yields much higher consistency than absolute 1–5 scoring.

**Prompt Example:**

```text
Build a pairwise evaluation runner comparing `prompt_v2` against `prompt_v1` across our 100-item golden set: run every pair twice with swapped A/B positions, count only consistent wins, and report win-rate with a 95% confidence interval.
```

**Tags:** `ai-engineering` `evaluation` `quality`

**Related Terms:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Differential Testing](../testing/boundary-and-contract-testing.md#differential-testing)

---

## Pass@k & Pass^k Reliability

Stochastic evaluation metrics where `pass@k` measures the probability of at least one success in `k` attempts (capability ceiling), while `pass^k` measures the probability that all `k` attempts succeed (production consistency).

**Prompt Example:**

```text
Update our agent benchmark runner to execute each test case 5 independent trials and report both `pass@5` and `pass^5` so we catch flaky tool-calling prompts that look fine on single-run spot checks.
```

**Tags:** `ai-engineering` `evaluation` `agents`

**Related Terms:** [Trajectory Evaluation](./evaluation-and-guardrails.md#trajectory-evaluation) · [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Sampling Parameters](./llm-integration.md#sampling-parameters) · [Flaky Test Quarantine](../testing/reliability-and-test-quality.md#flaky-test-quarantine) · [Flaky Retry Masking](../testing/failure-modes-and-anti-patterns.md#flaky-retry-masking)

---

## Trajectory Evaluation

Grade an agent's complete execution trace—verifying which tools were invoked, with what arguments, in what order, and how many steps were spent—rather than judging only the final text response.

**Prompt Example:**

```text
Add trajectory evaluation assertions to our support agent test suite that verify `lookup_order` is always called before `issue_refund`, no forbidden write tools are invoked on read-only queries, and total tool calls stay at or below 4.
```

**Tags:** `ai-engineering` `evaluation` `agents`

**Related Terms:** [Pass@k & Pass^k Reliability](./evaluation-and-guardrails.md#passk-passk-reliability) · [LLM Tracing & Span Observability](./evaluation-and-guardrails.md#llm-tracing-span-observability) · [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Model-Based / State Machine Testing](../testing/boundary-and-contract-testing.md#model-based-state-machine-testing)

---

## Prompt Injection Defense

Defense-in-depth controls combining privilege separation, least-privilege tool permissions, structured delimiters, and deterministic output/action validators so untrusted inputs cannot hijack agent behavior.

**Prompt Example:**

```text
Harden our document-summarization agent with prompt injection defense: isolate document text in tagged user blocks, strip tool-calling privileges during summarization turns, and validate any URLs in the output against an allowlist.
```

**Tags:** `ai-engineering` `security` `guardrails`

**Related Terms:** [Indirect Prompt Injection](./evaluation-and-guardrails.md#indirect-prompt-injection) · [Instruction Hierarchy](./llm-integration.md#instruction-hierarchy) · [Input/Output Guardrails](./evaluation-and-guardrails.md#inputoutput-guardrails) · [Defense in Depth](../security/hardening-and-supply-chain.md#defense-in-depth) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege)

---

## Indirect Prompt Injection

An attack vector where malicious instructions are hidden inside external data an agent retrieves—such as web pages, emails, PDFs, or support tickets—tricking the LLM into exfiltrating secrets or triggering unauthorized tools.

**Prompt Example:**

```text
Protect our email-triage agent against indirect prompt injection by treating fetched email bodies as untrusted data, blocking automatic Markdown image rendering that could exfiltrate data via query strings, and requiring HITL approval for any outbound action.
```

**Tags:** `ai-engineering` `security` `rag` `agents`

**Related Terms:** [Prompt Injection Defense](./evaluation-and-guardrails.md#prompt-injection-defense) · [Instruction Hierarchy](./llm-integration.md#instruction-hierarchy) · [Human-in-the-Loop (HITL) Approval](./agent-workflows.md#human-in-the-loop-hitl-approval) · [Context-Aware Output Encoding & HTML Sanitization](../security/web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [SSRF Prevention & Egress Allowlisting](../security/web-and-api-defense.md#ssrf-prevention-egress-allowlisting) · [Second-Order Injection](../security/failure-modes-and-anti-patterns.md#second-order-injection)

---

## Input/Output Guardrails

Low-latency deterministic checks and compact classifier models running in parallel with or around the LLM to enforce topic boundaries, policy compliance, toxicity limits, and schema invariants before responses reach users.

**Prompt Example:**

```text
Add async input/output guardrails to the banking chat gateway: run a fast topic-boundary and prompt-injection classifier in parallel with input validation, and scan streamed output chunks for unauthorized financial advice or leaked internal IDs.
```

**Tags:** `ai-engineering` `guardrails` `safety`

**Related Terms:** [Prompt Injection Defense](./evaluation-and-guardrails.md#prompt-injection-defense) · [PII Redaction & Tokenization](./evaluation-and-guardrails.md#pii-redaction-tokenization) · [Calibrated Abstention](./evaluation-and-guardrails.md#calibrated-abstention)

---

## PII Redaction & Tokenization

Detect and replace personally identifiable information (emails, SSNs, card numbers, phone numbers) with reversible opaque placeholders (e.g., `<PERSON_1>`) before sending prompts to third-party LLM APIs, then rehydrate only authorized fields in responses.

**Prompt Example:**

```text
Insert a PII redaction middleware before all external LLM calls using Presidio/regex detectors to replace emails, phone numbers, and tax IDs with per-request tokens (`<EMAIL_1>`), storing the mapping strictly in ephemeral memory and never in LLM traces.
```

**Tags:** `ai-engineering` `security` `guardrails` `privacy`

**Related Terms:** [Input/Output Guardrails](./evaluation-and-guardrails.md#inputoutput-guardrails) · [LLM Tracing & Span Observability](./evaluation-and-guardrails.md#llm-tracing-span-observability) · [Structured PII & Secret Redaction in Logs](../security/cryptography-and-secrets.md#structured-pii-secret-redaction-in-logs) · [Application-Layer Field-Level Encryption](../security/cryptography-and-secrets.md#application-layer-field-level-encryption)

---

## Hallucination Detection

Automated post-generation verification using Natural Language Inference (NLI) entailment models, claim-level cross-checking against retrieved sources, or token logprob uncertainty to flag or block unsupported claims in real time.

**Prompt Example:**

```text
Add a real-time hallucination detection gate for our medical-summary endpoint that runs a lightweight NLI entailment model comparing each generated sentence against the source chart notes, flagging any contradicted or neutral claim for clinician review.
```

**Tags:** `ai-engineering` `guardrails` `reliability`

**Related Terms:** [Faithfulness & Groundedness Eval](./evaluation-and-guardrails.md#faithfulness-groundedness-eval) · [Citation Grounding](./rag-and-retrieval.md#citation-grounding) · [Logprobs](./llm-integration.md#logprobs)

---

## LLM Tracing & Span Observability

Emit OpenTelemetry-compatible hierarchical traces capturing every retrieval step, prompt template version, model parameters, tool execution, latency, and token cost per request so engineers can debug failures and curate eval cases from production.

**Prompt Example:**

```text
Instrument our RAG and agent pipeline with OpenTelemetry GenAI semantic conventions (exporting to Langfuse/Arize Phoenix) so every user request produces nested spans for retrieval, reranking, LLM calls, tool executions, prompt version, and USD cost.
```

**Tags:** `ai-engineering` `observability` `operations`

**Related Terms:** [Trajectory Evaluation](./evaluation-and-guardrails.md#trajectory-evaluation) · [Time to First Token (TTFT)](./llm-integration.md#time-to-first-token-ttft) · [PII Redaction & Tokenization](./evaluation-and-guardrails.md#pii-redaction-tokenization) · [OpenTelemetry (OTel) Instrumentation](../devops/observability-and-sre.md#opentelemetry-otel-instrumentation) · [Distributed Tracing](../devops/observability-and-sre.md#distributed-tracing) · [Correlation ID Propagation](../devops/observability-and-sre.md#correlation-id-propagation)

---

## Prompt Versioning & Registry

Store prompt templates, model identifiers, and sampling configs as immutable versioned artifacts with typed variable schemas and environment labels (`staging`, `production`) so prompt updates are auditable, diffable, and instantly rollbackable.

**Prompt Example:**

```text
Extract all hardcoded system prompts into a typed prompt registry (`prompts/<name>/v<n>.yaml`) with Zod variable validation, immutable content hashes logged on every LLM trace, and a single config flag to roll back to a previous version.
```

**Tags:** `ai-engineering` `operations` `governance`

**Related Terms:** [Eval-Gated CI/CD](./evaluation-and-guardrails.md#eval-gated-cicd) · [LLM Tracing & Span Observability](./evaluation-and-guardrails.md#llm-tracing-span-observability) · [Shadow Evaluation](./evaluation-and-guardrails.md#shadow-evaluation) · [GitOps](../devops/deployment-and-release.md#gitops)

---

## Shadow Evaluation

Asynchronously replay a sampled percentage of live production requests against a candidate model or prompt without exposing candidate outputs to users, safely comparing latency, cost, schema validity, and judge scores on real traffic.

**Prompt Example:**

```text
Add an asynchronous shadow evaluation mode to the LLM gateway that mirrors 5% of production requests to the candidate smaller model in a background worker, logging latency, cost delta, and LLM-as-a-Judge parity without affecting user responses.
```

**Tags:** `ai-engineering` `evaluation` `operations`

**Related Terms:** [Pairwise Evaluation](./evaluation-and-guardrails.md#pairwise-evaluation) · [Prompt Versioning & Registry](./evaluation-and-guardrails.md#prompt-versioning-registry) · [Model Routing](./llm-integration.md#model-routing) · [Traffic Shadowing](../devops/deployment-and-release.md#traffic-shadowing) · [Canary Release](../devops/deployment-and-release.md#canary-release)

---

## Automated Red Teaming

Continuously probe an AI application with adversarial attack suites—covering jailbreaks, system-prompt extraction, indirect injection, PII leakage, and unauthorized tool abuse—to uncover vulnerabilities before attackers do.

**Prompt Example:**

```text
Integrate an automated red-teaming suite (e.g., Promptfoo redteam) into our pre-release workflow that generates adversarial multi-turn probes for system-prompt extraction, unauthorized refund tool calls, and cross-tenant data leakage, failing if attack success rate exceeds 0%.
```

**Tags:** `ai-engineering` `security` `evaluation`

**Related Terms:** [Prompt Injection Defense](./evaluation-and-guardrails.md#prompt-injection-defense) · [Indirect Prompt Injection](./evaluation-and-guardrails.md#indirect-prompt-injection) · [Input/Output Guardrails](./evaluation-and-guardrails.md#inputoutput-guardrails) · [STRIDE Threat Modeling](../security/hardening-and-supply-chain.md#stride-threat-modeling) · [SAST & DAST Security Gates](../security/hardening-and-supply-chain.md#sast-dast-security-gates)

---

## Eval-Gated CI/CD

Run automated offline evaluations as a required pull-request check whenever prompts, retrieval config, tool schemas, or model versions change, blocking merges if key accuracy, faithfulness, or latency metrics regress beyond tolerance.

**Prompt Example:**

```text
Add a GitHub Actions workflow for eval-gated CI/CD triggered on changes under `prompts/**` or `src/rag/**`: run the golden dataset eval suite, post a metric diff table as a PR comment, and fail the check if faithfulness or JSON schema validity drops by more than 2%.
```

**Tags:** `ai-engineering` `evaluation` `operations`

**Related Terms:** [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Prompt Versioning & Registry](./evaluation-and-guardrails.md#prompt-versioning-registry) · [Faithfulness & Groundedness Eval](./evaluation-and-guardrails.md#faithfulness-groundedness-eval) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates) · [Deployment Environment Approval Gate](../devops/ci-cd-pipelines.md#deployment-environment-approval-gate) · [Regression Test Guard](../testing/reliability-and-test-quality.md#regression-test-guard)

---

## Calibrated Abstention

Explicitly instruct, threshold, and evaluate an LLM to refuse to guess and return a structured 'insufficient evidence' response when retrieved context is empty, contradictory, or low-confidence instead of fabricating plausible answers.

**Prompt Example:**

```text
Implement calibrated abstention in our compliance Q&A bot: if the top reranked chunk scores below 0.30 or the model cannot cite a supporting clause, return `{ status: 'abstain', reason, suggested_escalation }` and track abstention precision/recall in our eval suite.
```

**Tags:** `ai-engineering` `guardrails` `reliability`

**Related Terms:** [Faithfulness & Groundedness Eval](./evaluation-and-guardrails.md#faithfulness-groundedness-eval) · [Hallucination Detection](./evaluation-and-guardrails.md#hallucination-detection) · [Logprobs](./llm-integration.md#logprobs) · [Partial Failure & Degraded State UI](../ui-ux/failure-modes-and-anti-patterns.md#partial-failure-degraded-state-ui)

---

## Capability vs. Regression Evals

Separate agent benchmarks into capability evals (hard tasks starting with low pass rates to guide hill-climbing) and regression evals (near-100% pass rate gates blocking backsliding), graduating solved capability tasks into the regression suite.

**Prompt Example:**

```text
Split our coding-agent eval suite into `evals/regression/` (must stay >=98% pass in CI) and `evals/capability/` (tracking frontier multi-file refactors), and add a script to promote tasks that reach 95% pass@1 for three consecutive runs into the regression suite.
```

**Tags:** `ai-engineering` `evaluation` `testing`

**Related Terms:** [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Eval-Gated CI/CD](./evaluation-and-guardrails.md#eval-gated-cicd) · [Pass@k & Pass^k Reliability](./evaluation-and-guardrails.md#passk-passk-reliability) · [Eval-Driven Development (EDD)](./evaluation-and-guardrails.md#eval-driven-development-edd) · [Regression Test Guard](../testing/reliability-and-test-quality.md#regression-test-guard) · [Threshold Test](../testing/reliability-and-test-quality.md#threshold-test)

---

## Tiered Eval Graders (Code, Model, Human)

Layer fast deterministic code graders (unit tests, exit codes, schema/state assertions) first, rubric-driven model graders for nuanced open-ended quality second, and periodic human grading to calibrate automated judges.

**Prompt Example:**

```text
Implement a tiered eval grader pipeline for our SQL agent: run deterministic query-execution and result-set equality checks first, invoke a rubric-based LLM judge only on explanation clarity for passing queries, and sample 5% of runs for weekly human calibration.
```

**Tags:** `ai-engineering` `evaluation` `reliability`

**Related Terms:** [LLM-as-a-Judge](./evaluation-and-guardrails.md#llm-as-a-judge) · [Trajectory Evaluation](./evaluation-and-guardrails.md#trajectory-evaluation) · [LLM-Judge Biases (Position, Verbosity & Self-Preference)](./failure-modes-and-anti-patterns.md#llm-judge-biases-position-verbosity-self-preference) · [Eval Transcript Review & Grader Calibration](./evaluation-and-guardrails.md#eval-transcript-review-grader-calibration) · [Test Oracle Design](../testing/reliability-and-test-quality.md#test-oracle-design) · [Testing Trophy](../testing/test-architecture.md#testing-trophy)

---

## Eval-Driven Development (EDD)

Define task-specific evaluation datasets, scoring criteria, and baseline metrics before iterating on prompts, tools, or model selection, requiring measurable eval improvements rather than ad-hoc spot checks to ship changes.

**Prompt Example:**

```text
Before rewriting the ticket-routing prompt, apply Eval-Driven Development: create a 50-case labeled JSONL benchmark covering ambiguous intents, record the current baseline F1 and latency, and gate our prompt/model iterations on beating that baseline.
```

**Tags:** `ai-engineering` `evaluation` `workflows`

**Related Terms:** [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Eval-Gated CI/CD](./evaluation-and-guardrails.md#eval-gated-cicd) · [Capability vs. Regression Evals](./evaluation-and-guardrails.md#capability-vs-regression-evals) · [Prompt Versioning & Registry](./evaluation-and-guardrails.md#prompt-versioning-registry) · [Specification by Example (Tests as Data)](../testing/boundary-and-contract-testing.md#specification-by-example-tests-as-data) · [Regression Test Guard](../testing/reliability-and-test-quality.md#regression-test-guard) · [Shift-Left Pipeline Quality Gates](../devops/ci-cd-pipelines.md#shift-left-pipeline-quality-gates)

---

## Production-Trace Eval Flywheel

Continuously harvest failed, thumbs-down, or edge-case production LLM traces, scrub PII, label expected behavior, and promote them into regression eval suites so live failure modes permanently harden future releases.

**Prompt Example:**

```text
Build a production-trace eval flywheel job that exports flagged traces with user thumbs-down or tool errors from OpenTelemetry, redacts PII, formats them as draft golden test cases, and opens a weekly PR to append approved cases to `evals/regression.jsonl`.
```

**Tags:** `ai-engineering` `evaluation` `observability`

**Related Terms:** [LLM Tracing & Span Observability](./evaluation-and-guardrails.md#llm-tracing-span-observability) · [PII Redaction & Tokenization](./evaluation-and-guardrails.md#pii-redaction-tokenization) · [Golden Evaluation Dataset](./evaluation-and-guardrails.md#golden-evaluation-dataset) · [Capability vs. Regression Evals](./evaluation-and-guardrails.md#capability-vs-regression-evals) · [Distributed Tracing](../devops/observability-and-sre.md#distributed-tracing) · [OpenTelemetry (OTel) Instrumentation](../devops/observability-and-sre.md#opentelemetry-otel-instrumentation) · [Regression Test Guard](../testing/reliability-and-test-quality.md#regression-test-guard)

---

## Improper Output Handling Defense

Treat all LLM-generated text as untrusted user input—applying context-aware HTML/Markdown sanitization, strict schema validation, and parameterized queries before rendering in browsers or passing outputs to databases, shells, or downstream APIs (OWASP LLM05).

**Prompt Example:**

```text
Harden our AI report renderer against OWASP LLM05 Improper Output Handling: sanitize LLM Markdown with DOMPurify blocking raw HTML and `javascript:` links, validate chart configs against a strict Zod schema, and never interpolate model output into raw SQL or `eval`.
```

**Tags:** `ai-engineering` `security` `guardrails`

**Related Terms:** [Input/Output Guardrails](./evaluation-and-guardrails.md#inputoutput-guardrails) · [Indirect Prompt Injection](./evaluation-and-guardrails.md#indirect-prompt-injection) · [Structured Outputs](./llm-integration.md#structured-outputs) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [Context-Aware Output Encoding & HTML Sanitization](../security/web-and-api-defense.md#context-aware-output-encoding-html-sanitization) · [Parameterized Queries & SQL Injection Defense](../security/web-and-api-defense.md#parameterized-queries-sql-injection-defense) · [OS Command Injection & Argument Injection](../security/failure-modes-and-anti-patterns.md#os-command-injection-argument-injection) · [Trusted Types API for DOM XSS Prevention](../security/web-and-api-defense.md#trusted-types-api-for-dom-xss-prevention)

---

## Eval Transcript Review & Grader Calibration

Systematically inspect raw multi-turn agent transcripts alongside grader verdicts to expose flawed rubrics, reward hacking, environment bugs, and subtle failure patterns hidden behind aggregate pass-rate numbers.

**Prompt Example:**

```text
Add a transcript review CLI command that exports the full tool-call trace, final state diff, and grader rationale for all failed and borderline eval runs as a compact Markdown bundle so engineers can audit grader accuracy before trusting score changes.
```

**Tags:** `ai-engineering` `evaluation` `observability`

**Related Terms:** [Trajectory Evaluation](./evaluation-and-guardrails.md#trajectory-evaluation) · [Tiered Eval Graders (Code, Model, Human)](./evaluation-and-guardrails.md#tiered-eval-graders-code-model-human) · [LLM-Judge Biases (Position, Verbosity & Self-Preference)](./failure-modes-and-anti-patterns.md#llm-judge-biases-position-verbosity-self-preference) · [LLM Tracing & Span Observability](./evaluation-and-guardrails.md#llm-tracing-span-observability) · [Test Oracle Design](../testing/reliability-and-test-quality.md#test-oracle-design) · [Approval Testing](../testing/test-architecture.md#approval-testing)
