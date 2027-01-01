---
title: "Agent Workflows & Tool Orchestration"
domain: ai-engineering
topic: agent-workflows
lang: en
tags:
  - ai-engineering
  - agent-workflows
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ai-engineering/agent-workflows.md) | [日本語](../../ja/ai-engineering/agent-workflows.md)

# Agent Workflows & Tool Orchestration

> **AI Engineering** — Architectural patterns for building reliable, controllable AI agents with typed tool execution, multi-agent coordination, sandboxing, durable state, and human oversight.

## Terms on This Page

- [Tool Calling (Function Calling)](#tool-calling-function-calling)
- [Model Context Protocol (MCP)](#model-context-protocol-mcp)
- [ReAct Loop](#react-loop)
- [Plan-and-Execute Pattern](#plan-and-execute-pattern)
- [Evaluator-Optimizer Loop](#evaluator-optimizer-loop)
- [Orchestrator-Workers Pattern](#orchestrator-workers-pattern)
- [Human-in-the-Loop (HITL) Approval](#human-in-the-loop-hitl-approval)
- [Durable Agent Execution](#durable-agent-execution)
- [Tool Execution Sandboxing](#tool-execution-sandboxing)
- [Context Engineering](#context-engineering)
- [Progressive Tool Disclosure](#progressive-tool-disclosure)
- [Agent Handoff](#agent-handoff)
- [Episodic & Semantic Agent Memory](#episodic-semantic-agent-memory)
- [Reflection & Self-Correction](#reflection-self-correction)
- [Loop Guard & Step Budget](#loop-guard-step-budget)
- [Idempotent Tool Design](#idempotent-tool-design)
- [Parallel Tool Execution](#parallel-tool-execution)
- [Typed State Graph](#typed-state-graph)
- [Programmatic Tool Calling](#programmatic-tool-calling)
- [Long-Running Agent Harness](#long-running-agent-harness)
- [Artifact Pass-by-Reference](#artifact-pass-by-reference)
- [Agent Skills (Procedural Playbooks)](#agent-skills-procedural-playbooks)
- [Tool Use Examples (Few-Shot Tool Schemas)](#tool-use-examples-few-shot-tool-schemas)
- [Agent Effort-Scaling Budget](#agent-effort-scaling-budget)

---

## Tool Calling (Function Calling)

Expose strictly typed external actions with JSON Schema parameter definitions and clear descriptions so an LLM can emit structured invocation requests that host code validates and executes safely.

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

**Prompt Example:**

```text
Define strict tool-calling schemas for `get_order_status` and `issue_refund` using Zod, include concise parameter descriptions and enum constraints, and return structured error payloads instead of throwing unhandled exceptions when validation fails.
```

**Tags:** `ai-engineering` `agents` `tools`

**Related Terms:** [Structured Outputs](./llm-integration.md#structured-outputs) · [Parallel Tool Execution](./agent-workflows.md#parallel-tool-execution) · [Idempotent Tool Design](./agent-workflows.md#idempotent-tool-design) · [OpenAPI / Schema Contract Validation](../testing/boundary-and-contract-testing.md#openapi-schema-contract-validation)

---

## Model Context Protocol (MCP)

An open client-server protocol standardizing how AI applications and agents discover and invoke external tools, read structured resources, and consume reusable prompt templates across integrations.

```mermaid
flowchart LR
  Host["AI Host / IDE"] --> Client["MCP Client"]
  Client <-->|JSON-RPC| S1["MCP Server: DB"]
  Client <-->|JSON-RPC| S2["MCP Server: Git"]
  Client <-->|JSON-RPC| S3["MCP Server: Docs"]
```

**Prompt Example:**

```text
Expose our internal Jira and PagerDuty read-only integrations as a TypeScript Model Context Protocol (MCP) server over Streamable HTTP with OAuth bearer verification and per-tool JSON Schema input validation.
```

**Tags:** `ai-engineering` `agents` `tools` `architecture`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Progressive Tool Disclosure](./agent-workflows.md#progressive-tool-disclosure) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [Principle of Least Privilege](../security/hardening-and-supply-chain.md#principle-of-least-privilege) · [Scoped API Keys & Prefixing](../security/authentication-and-access-control.md#scoped-api-keys-prefixing)

---

## ReAct Loop

An iterative agent control cycle that interleaves explicit Reasoning traces with external tool Actions and Observation feedback until the task reaches a verified terminal condition.

```mermaid
flowchart LR
  Goal["User Goal"] --> Think["Reason (Thought)"]
  Think --> Act["Act (Call Tool)"]
  Act --> Obs["Observe (Tool Output)"]
  Obs --> Check{"Goal Met?"}
  Check -->|No| Think
  Check -->|Yes| Final["Final Answer"]
```

**Prompt Example:**

```text
Implement a bounded ReAct loop for the incident triage agent that alternates between reasoning, executing read-only log/metrics tools, and inspecting tool observations, terminating once a root-cause hypothesis is confirmed or 8 steps are reached.
```

**Tags:** `ai-engineering` `agents` `workflows`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget) · [Reflection & Self-Correction](./agent-workflows.md#reflection-self-correction)

---

## Plan-and-Execute Pattern

Separate upfront multi-step planning (often by a strong reasoning model) from step-by-step execution (often by faster models or deterministic code), replanning only when a step fails or new facts emerge.

```mermaid
flowchart TD
  Goal["Complex Task"] --> Planner["Planner LLM: Create Step List"]
  Planner --> Exec["Executor: Run Next Step"]
  Exec --> Replan{"Adjust Plan?"}
  Replan -->|Yes| Planner
  Replan -->|More Steps| Exec
  Replan -->|Done| Result["Final Output"]
```

**Prompt Example:**

```text
Refactor the migration agent to use a Plan-and-Execute pattern: generate a typed JSON checklist of ordered file transformations upfront with a reasoning model, execute each step with a fast model, and trigger replanning only on test failures.
```

**Tags:** `ai-engineering` `agents` `workflows`

**Related Terms:** [ReAct Loop](./agent-workflows.md#react-loop) · [Orchestrator-Workers Pattern](./agent-workflows.md#orchestrator-workers-pattern) · [Typed State Graph](./agent-workflows.md#typed-state-graph)

---

## Evaluator-Optimizer Loop

Pair a generator LLM with a separate evaluator (deterministic checks or a rubric-guided critic LLM) that scores outputs and feeds targeted revision feedback back to the generator until quality thresholds pass or max iterations hit.

```mermaid
flowchart LR
  Task["Input Task"] --> Gen["Generator LLM"]
  Gen --> Draft["Draft Output"]
  Draft --> Eval["Evaluator LLM (Rubric)"]
  Eval -->|Pass| Done["Accept Output"]
  Eval -->|Fail + Critique| Gen
```

**Prompt Example:**

```text
Build an evaluator-optimizer loop for SQL report generation: the generator drafts the query, an evaluator runs `EXPLAIN` plus a rubric check for missing tenant filters, and feeds concrete fix instructions back for up to 3 revisions.
```

**Tags:** `ai-engineering` `agents` `workflows`

**Related Terms:** [Reflection & Self-Correction](./agent-workflows.md#reflection-self-correction) · [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget) · [Structured Outputs](./llm-integration.md#structured-outputs)

---

## Orchestrator-Workers Pattern

A central coordinator LLM dynamically decomposes a complex request into independent subtasks, fans them out to isolated specialist worker agents in parallel, and synthesizes their structured results.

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

**Prompt Example:**

```text
Implement an orchestrator-workers workflow for PR review: the orchestrator partitions changed files by subsystem, spawns parallel read-only workers for security, performance, and API contract review, and merges their JSON findings into one deduplicated summary.
```

**Tags:** `ai-engineering` `agents` `architecture`

**Related Terms:** [Plan-and-Execute Pattern](./agent-workflows.md#plan-and-execute-pattern) · [Agent Handoff](./agent-workflows.md#agent-handoff) · [Context Engineering](./agent-workflows.md#context-engineering)

---

## Human-in-the-Loop (HITL) Approval

Pause agent execution at an explicit interrupt checkpoint before high-impact or irreversible tool calls (such as payments, deletions, or external emails) so a human can approve, edit arguments, or reject the action.

```mermaid
flowchart LR
  Agent["AI Agent"] --> Action["High-Risk Action"]
  Action --> Gate{"Human Approval?"}
  Gate -->|Approve| Exec["Execute Tool"]
  Gate -->|Edit| Adjust["Modify Params"] --> Exec
  Gate -->|Reject| Abort["Cancel & Inform Agent"]
```

**Prompt Example:**

```text
Add a Human-in-the-Loop (HITL) interrupt gate before any tool marked `risk: 'high'` (like `issue_refund` or `send_customer_email`): persist the pending tool call to the database, notify the operator UI, and resume execution only upon signed approval.
```

**Tags:** `ai-engineering` `agents` `safety`

**Related Terms:** [Durable Agent Execution](./agent-workflows.md#durable-agent-execution) · [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Typed State Graph](./agent-workflows.md#typed-state-graph) · [Step-Up Authentication](../security/authentication-and-access-control.md#step-up-authentication) · [Destructive Confirmation](../ui-ux/interaction-patterns.md#destructive-confirmation) · [Confirmation Fatigue (Reflexive Dismissal)](../ui-ux/failure-modes-and-anti-patterns.md#confirmation-fatigue-reflexive-dismissal)

---

## Durable Agent Execution

Persist every agent step, LLM response, and tool result as an append-only checkpoint so long-running or HITL-paused workflows survive process restarts and resume from the last completed step without replaying prior side effects.

```mermaid
flowchart LR
  S1["Step 1: Plan"] --> CP1[("Checkpoint")]
  CP1 --> S2["Step 2: Tool Call"]
  S2 --> Crash["Crash / Restart"]
  Crash -.->|Resume from Checkpoint| CP1
  S2 --> CP2[("Checkpoint")]
  CP2 --> S3["Step 3: Finish"]
```

**Prompt Example:**

```text
Run our multi-hour research agent on a durable execution engine (such as Temporal or a Postgres-backed state checkpointer) so every LLM turn and tool call is checkpointed by `run_id` and `step_index`, enabling crash recovery without re-running completed steps.
```

**Tags:** `ai-engineering` `agents` `reliability`

**Related Terms:** [Human-in-the-Loop (HITL) Approval](./agent-workflows.md#human-in-the-loop-hitl-approval) · [Idempotent Tool Design](./agent-workflows.md#idempotent-tool-design) · [Typed State Graph](./agent-workflows.md#typed-state-graph) · [Idempotent Background Jobs & Checkpointing](../backend/concurrency-resilience.md#idempotent-background-jobs-checkpointing)

---

## Tool Execution Sandboxing

Run agent-generated code, shell commands, or browser actions inside isolated, ephemeral microVMs or locked-down containers with strict CPU, memory, timeout, filesystem, and egress network limits.

**Prompt Example:**

```text
Execute agent-generated Python data-analysis scripts inside an ephemeral sandbox container (e.g., Firecracker/E2B/gVisor) with no outbound internet access, read-only input mounts, a 15-second timeout, and a 512MB RAM cap.
```

**Tags:** `ai-engineering` `agents` `security`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Model Context Protocol (MCP)](./agent-workflows.md#model-context-protocol-mcp) · [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget) · [Sandboxed Untrusted Code Execution](../security/hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Network Egress Filtering](../security/hardening-and-supply-chain.md#network-egress-filtering) · [Seccomp & Linux Capabilities Dropping](../security/hardening-and-supply-chain.md#seccomp-linux-capabilities-dropping)

---

## Context Engineering

The systematic discipline of curating the exact set of instructions, tool schemas, retrieved memory, and compressed observations placed in an agent's context window on every turn to maximize reasoning reliability.

**Prompt Example:**

```text
Refactor the coding agent's turn builder around explicit context engineering: inject only the active task spec, recently edited file diffs, relevant episodic memories, and summarized tool logs rather than dumping raw unfiltered stdout into every turn.
```

**Tags:** `ai-engineering` `agents` `context`

**Related Terms:** [Progressive Tool Disclosure](./agent-workflows.md#progressive-tool-disclosure) · [Context Compaction](./llm-integration.md#context-compaction) · [Token Budgeting](./llm-integration.md#token-budgeting)

---

## Progressive Tool Disclosure

Expose only a minimal core set of tools (or a tool-search meta-tool) initially and dynamically load domain-specific tool schemas on demand, preventing context bloat and tool-selection confusion when dozens of integrations exist.

**Prompt Example:**

```text
Implement progressive tool disclosure for our 60-tool workspace assistant: start each session with only a `discover_tools` search tool and 4 core tools, then dynamically attach matched tool schemas into the active tool registry for subsequent turns.
```

**Tags:** `ai-engineering` `agents` `tools` `context`

**Related Terms:** [Context Engineering](./agent-workflows.md#context-engineering) · [Model Context Protocol (MCP)](./agent-workflows.md#model-context-protocol-mcp) · [Token Budgeting](./llm-integration.md#token-budgeting) · [Progressive Disclosure](../ui-ux/interaction-patterns.md#progressive-disclosure)

---

## Agent Handoff

Explicitly transfer conversation ownership, scoped tool permissions, and a concise typed state payload from one specialized agent to another (e.g., from triage to billing specialist) without leaking irrelevant history.

```mermaid
flowchart LR
  User["User"] --> Triage["Triage Agent"]
  Triage -->|Billing| Bill["Billing Specialist"]
  Triage -->|Tech Bug| Tech["Support Specialist"]
  Bill --> User
  Tech --> User
```

**Prompt Example:**

```text
Implement an explicit `handoff_to_agent` tool that transfers control from the Triage Agent to the Billing Specialist Agent with a validated `{ customer_id, intent, verified_facts }` payload and switches the active system prompt and tool allowlist.
```

**Tags:** `ai-engineering` `agents` `workflows`

**Related Terms:** [Orchestrator-Workers Pattern](./agent-workflows.md#orchestrator-workers-pattern) · [Typed State Graph](./agent-workflows.md#typed-state-graph) · [Context Engineering](./agent-workflows.md#context-engineering)

---

## Episodic & Semantic Agent Memory

Persist structured long-term memories across sessions—distinguishing episodic records of past task outcomes from semantic facts/preferences—with scoped retrieval, decay, and user-editable forgetting.

**Prompt Example:**

```text
Add cross-session episodic and semantic memory scoped by `user_id`: after each session ends, extract verified user preferences and solved-issue summaries into a memory store with timestamps, retrieve top-5 relevant memories at session start, and expose a delete API.
```

**Tags:** `ai-engineering` `agents` `memory`

**Related Terms:** [Context Engineering](./agent-workflows.md#context-engineering) · [Metadata Pre-Filtering](./rag-and-retrieval.md#metadata-pre-filtering) · [Context Compaction](./llm-integration.md#context-compaction)

---

## Reflection & Self-Correction

Feed concrete external verification signals—such as TypeScript compiler errors, failing unit tests, linter diagnostics, or SQL syntax errors—back into the agent loop so it repairs its own output grounded in real feedback.

**Prompt Example:**

```text
Add a self-correction loop to the code-patch agent that runs `tsc --noEmit` and affected unit tests after every edit, feeding only the failing diagnostics and stack traces back to the model for up to 3 repair attempts.
```

**Tags:** `ai-engineering` `agents` `reliability`

**Related Terms:** [Evaluator-Optimizer Loop](./agent-workflows.md#evaluator-optimizer-loop) · [ReAct Loop](./agent-workflows.md#react-loop) · [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget)

---

## Loop Guard & Step Budget

Enforce hard caps on agent iterations, wall-clock duration, and total spend, paired with cycle detection that aborts or escalates when the agent repeats identical failing tool calls.

```mermaid
flowchart LR
  Step["Agent Step"] --> Inc["Increment Counter"]
  Inc --> Check{"Steps <= Max & No Repeat?"}
  Check -->|Yes| Next["Continue Loop"] --> Step
  Check -->|No| Stop["Halt & Return Fallback"]
```

**Prompt Example:**

```text
Implement a loop guard in the agent runner that enforces `max_steps: 12`, `max_cost_usd: 0.50`, and detects when the same `(tool_name, args_hash)` is invoked twice consecutively, injecting a recovery hint or aborting cleanly.
```

**Tags:** `ai-engineering` `agents` `safety` `cost`

**Related Terms:** [ReAct Loop](./agent-workflows.md#react-loop) · [Token Budgeting](./llm-integration.md#token-budgeting) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation)

---

## Idempotent Tool Design

Design state-mutating agent tools to accept deterministic idempotency keys and return current state on retries so network timeouts, model retries, or workflow replays never create duplicate tickets, charges, or emails.

**Prompt Example:**

```text
Refactor all write tools (`create_ticket`, `send_slack_alert`, `update_subscription`) for idempotent tool design by deriving a deterministic `idempotency_key` from `(run_id, step_index, tool_name)` and deduplicating calls at the API boundary.
```

**Tags:** `ai-engineering` `agents` `tools` `reliability`

**Related Terms:** [Idempotency](../backend/api-design.md#idempotency) · [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Durable Agent Execution](./agent-workflows.md#durable-agent-execution) · [Idempotent Background Jobs & Checkpointing](../backend/concurrency-resilience.md#idempotent-background-jobs-checkpointing) · [Idempotency Testing](../testing/boundary-and-contract-testing.md#idempotency-testing)

---

## Parallel Tool Execution

Execute multiple independent tool calls emitted in a single LLM turn concurrently (e.g., via `Promise.allSettled`) while preserving per-call result ordering and isolating individual tool failures.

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

**Prompt Example:**

```text
Update the agent dispatcher to run read-only tool calls returned in the same assistant turn concurrently using `Promise.allSettled` with a concurrency cap of 5, mapping each result back to its exact `tool_call_id`.
```

**Tags:** `ai-engineering` `agents` `performance`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Time to First Token (TTFT)](./llm-integration.md#time-to-first-token-ttft) · [Bounded Worker Pool (Semaphore Concurrency)](../backend/concurrency-resilience.md#bounded-worker-pool-semaphore-concurrency) · [Structured Concurrency](../backend/concurrency-resilience.md#structured-concurrency)

---

## Typed State Graph

Model an agent workflow as an explicit finite state machine or directed graph with a schema-validated state object and deterministic transition edges, keeping control flow predictable instead of relying purely on open-ended prompts.

```mermaid
stateDiagram-v2
  [*] --> GatherContext
  GatherContext --> DraftPlan
  DraftPlan --> ExecuteTool
  ExecuteTool --> VerifyOutput
  VerifyOutput --> DraftPlan: Needs Revision
  VerifyOutput --> [*]: Approved
```

**Prompt Example:**

```text
Model our customer onboarding workflow as a typed state graph with explicit nodes (`classify`, `gather_docs`, `verify_kyc`, `escalate`, `complete`), Zod-validated state transitions, and deterministic routing edges based on tool outputs.
```

**Tags:** `ai-engineering` `agents` `architecture`

**Related Terms:** [Plan-and-Execute Pattern](./agent-workflows.md#plan-and-execute-pattern) · [Durable Agent Execution](./agent-workflows.md#durable-agent-execution) · [Human-in-the-Loop (HITL) Approval](./agent-workflows.md#human-in-the-loop-hitl-approval) · [State Machine](../game-dev/mechanics.md#state-machine) · [UI State Machine](../frontend/state-and-data-fetching.md#ui-state-machine)

---

## Programmatic Tool Calling

Execute multi-step tool orchestration by having the LLM emit a sandboxed script that calls tools asynchronously, loops, filters, and aggregates large intermediate payloads locally before returning only the distilled result to the model context.

**Prompt Example:**

```text
Refactor our analytics agent to use programmatic tool calling: expose the billing and usage MCP endpoints as async functions inside a sandboxed Python container so the model can filter and aggregate 500 records in code without stuffing raw JSON into the context window.
```

**Tags:** `ai-engineering` `agents` `tools` `context`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Tool Execution Sandboxing](./agent-workflows.md#tool-execution-sandboxing) · [Model Context Protocol (MCP)](./agent-workflows.md#model-context-protocol-mcp) · [Context Engineering](./agent-workflows.md#context-engineering) · [Parallel Tool Execution](./agent-workflows.md#parallel-tool-execution) · [Sandboxed Untrusted Code Execution](../security/hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Pipes and Filters Pattern](../backend/system-architecture.md#pipes-and-filters-pattern) · [Gameplay Bytecode VM](../game-dev/engine-architecture.md#gameplay-bytecode-vm)

---

## Long-Running Agent Harness

An outer execution scaffold that enables an agent to work reliably across multiple discrete context windows by maintaining structured handoff artifacts (progress logs, feature checklists, git commits) and running fresh-context verification between sessions.

**Prompt Example:**

```text
Design a long-running agent harness for our overnight refactoring pipeline: initialize a machine-readable `feature_list.json` and append-only `progress.md`, commit verified increments after each task, and spawn a fresh-context verifier session before marking any item complete.
```

**Tags:** `ai-engineering` `agents` `workflows` `architecture`

**Related Terms:** [Durable Agent Execution](./agent-workflows.md#durable-agent-execution) · [Context Compaction](./llm-integration.md#context-compaction) · [Evaluator-Optimizer Loop](./agent-workflows.md#evaluator-optimizer-loop) · [Premature Completion & One-Shotting Anti-Pattern](./failure-modes-and-anti-patterns.md#premature-completion-one-shotting-anti-pattern) · [Test Harness](../testing/test-architecture.md#test-harness) · [Idempotent Background Jobs & Checkpointing](../backend/concurrency-resilience.md#idempotent-background-jobs-checkpointing)

---

## Artifact Pass-by-Reference

Persist large subagent outputs, tool payloads, or generated documents directly to shared external storage and pass only lightweight handles (file paths, IDs, brief summaries) between agents to prevent context bloat and telephone-game distortion.

**Prompt Example:**

```text
Update our multi-agent research workflow to use artifact pass-by-reference: have each worker write full scraped findings to `artifacts/<task_id>.md` and return only `{ artifact_path, key_claims, citation_count }` to the lead orchestrator.
```

**Tags:** `ai-engineering` `agents` `context` `architecture`

**Related Terms:** [Orchestrator-Workers Pattern](./agent-workflows.md#orchestrator-workers-pattern) · [Multi-Agent Telephone Effect](./failure-modes-and-anti-patterns.md#multi-agent-telephone-effect) · [Context Engineering](./agent-workflows.md#context-engineering) · [Just-in-Time Context Retrieval](./rag-and-retrieval.md#just-in-time-context-retrieval) · [Claim-Check Pattern](../backend/system-architecture.md#claim-check-pattern) · [Valet Key Pattern](../backend/api-design.md#valet-key-pattern)

---

## Agent Skills (Procedural Playbooks)

Self-contained, versioned directories bundling a concise instruction manual (such as `SKILL.md`), reference docs, and helper scripts that an agent loads on demand to acquire specialized workflows without bloating its permanent system prompt.

**Prompt Example:**

```text
Package our database migration conventions as an on-demand Agent Skill in `.agents/skills/db-migrations/SKILL.md` with a concise frontmatter trigger description, rollback checklist, and dry-run validation script.
```

**Tags:** `ai-engineering` `agents` `context` `workflows`

**Related Terms:** [Progressive Tool Disclosure](./agent-workflows.md#progressive-tool-disclosure) · [Context Engineering](./agent-workflows.md#context-engineering) · [Model Context Protocol (MCP)](./agent-workflows.md#model-context-protocol-mcp) · [Tool Definition Bloat](./failure-modes-and-anti-patterns.md#tool-definition-bloat)

---

## Tool Use Examples (Few-Shot Tool Schemas)

Augment JSON Schema tool definitions with concrete, canonical invocation examples illustrating parameter formats, date/ID conventions, and optional-field combinations to cut down malformed or semantically wrong tool calls.

**Prompt Example:**

```text
Add 3 concrete `input_examples` to our `create_support_ticket` tool definition showing minimal, escalated-SLA, and multi-attachment invocations so the model stops inventing invalid priority strings and timestamp formats.
```

**Tags:** `ai-engineering` `agents` `tools` `prompting`

**Related Terms:** [Tool Calling (Function Calling)](./agent-workflows.md#tool-calling-function-calling) · [Structured Outputs](./llm-integration.md#structured-outputs) · [Tool Argument Hallucination](./failure-modes-and-anti-patterns.md#tool-argument-hallucination)

---

## Agent Effort-Scaling Budget

Explicit complexity tiers and runtime resource caps (subagent count, tool calls per worker, search depth) embedded in orchestrator prompts and controllers so simple queries finish cheaply while complex tasks scale out proportionally.

**Prompt Example:**

```text
Add an effort-scaling budget to our research orchestrator: classify queries into `quick` (1 agent, <=3 tool calls), `standard` (2-3 subagents, <=8 calls each), or `deep` (up to 5 subagents, <=15 calls each) and enforce the selected caps in runtime middleware.
```

**Tags:** `ai-engineering` `agents` `workflows` `cost`

**Related Terms:** [Orchestrator-Workers Pattern](./agent-workflows.md#orchestrator-workers-pattern) · [Loop Guard & Step Budget](./agent-workflows.md#loop-guard-step-budget) · [Token Budgeting](./llm-integration.md#token-budgeting) · [Unbounded Agentic Fan-Out (Token & Cost Explosion)](./failure-modes-and-anti-patterns.md#unbounded-agentic-fan-out-token-cost-explosion) · [Timeout & Deadline Propagation](../backend/concurrency-resilience.md#timeout-deadline-propagation)
