---
title: "代理工作流與工具編排"
domain: ai-engineering
topic: agent-workflows
lang: zh-Hant
tags:
  - ai-engineering
  - agent-workflows
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ai-engineering/agent-workflows.md) | **繁體中文** | [日本語](../../ja/ai-engineering/agent-workflows.md)

# 代理工作流與工具編排

> **AI 工程** — 建構可靠且可控 AI 代理的核心架構模式，涵蓋型別安全工具呼叫、多代理協作、沙箱隔離、持久化狀態與人工審批機制。

## 本頁術語

- [工具呼叫（Tool Calling） (Tool Calling (Function Calling))](#工具呼叫tool-calling-tool-calling-function-calling)
- [模型上下文協定（MCP） (Model Context Protocol (MCP))](#模型上下文協定mcp-model-context-protocol-mcp)
- [ReAct 迴圈 (ReAct Loop)](#react-迴圈-react-loop)
- [規劃與執行分離模式 (Plan-and-Execute Pattern)](#規劃與執行分離模式-plan-and-execute-pattern)
- [評估—優化循環 (Evaluator-Optimizer Loop)](#評估優化循環-evaluator-optimizer-loop)
- [協調者—工作者模式 (Orchestrator-Workers Pattern)](#協調者工作者模式-orchestrator-workers-pattern)
- [人工介入審批（HITL） (Human-in-the-Loop (HITL) Approval)](#人工介入審批hitl-human-in-the-loop-hitl-approval)
- [持久化代理執行 (Durable Agent Execution)](#持久化代理執行-durable-agent-execution)
- [工具執行沙箱隔離 (Tool Execution Sandboxing)](#工具執行沙箱隔離-tool-execution-sandboxing)
- [上下文工程 (Context Engineering)](#上下文工程-context-engineering)
- [漸進式工具揭露 (Progressive Tool Disclosure)](#漸進式工具揭露-progressive-tool-disclosure)
- [代理交接（Agent Handoff） (Agent Handoff)](#代理交接agent-handoff-agent-handoff)
- [情節與語意代理記憶 (Episodic & Semantic Agent Memory)](#情節與語意代理記憶-episodic-semantic-agent-memory)
- [反思與自我修正 (Reflection & Self-Correction)](#反思與自我修正-reflection-self-correction)
- [迴圈防護與步數預算 (Loop Guard & Step Budget)](#迴圈防護與步數預算-loop-guard-step-budget)
- [冪等工具設計 (Idempotent Tool Design)](#冪等工具設計-idempotent-tool-design)
- [並行工具執行 (Parallel Tool Execution)](#並行工具執行-parallel-tool-execution)
- [型別化狀態圖 (Typed State Graph)](#型別化狀態圖-typed-state-graph)
- [程式化工具呼叫（Programmatic Tool Calling） (Programmatic Tool Calling)](#程式化工具呼叫programmatic-tool-calling-programmatic-tool-calling)
- [長時程代理執行框架（Agent Harness） (Long-Running Agent Harness)](#長時程代理執行框架agent-harness-long-running-agent-harness)
- [產物參照傳遞（Artifact Pass-by-Reference） (Artifact Pass-by-Reference)](#產物參照傳遞artifact-pass-by-reference-artifact-pass-by-reference)
- [代理技能模組（Agent Skills） (Agent Skills (Procedural Playbooks))](#代理技能模組agent-skills-agent-skills-procedural-playbooks)
- [工具呼叫範例（Tool Use Examples） (Tool Use Examples (Few-Shot Tool Schemas))](#工具呼叫範例tool-use-examples-tool-use-examples-few-shot-tool-schemas)
- [代理投入度分級預算（Effort-Scaling Budget） (Agent Effort-Scaling Budget)](#代理投入度分級預算effort-scaling-budget-agent-effort-scaling-budget)

---

## 工具呼叫（Tool Calling） (Tool Calling (Function Calling))

以嚴格的 JSON Schema 參數定義與清晰描述對模型公開外部動作，讓 LLM 輸出結構化的呼叫請求並由宿主程式驗證後安全執行。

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

**Prompt 範例:**

```text
請用 Zod 為 `get_order_status` 與 `issue_refund` 定義嚴格的工具呼叫（Tool Calling）結構描述，附上清楚的參數說明與列舉限制，並在驗證失敗時回傳結構化錯誤而非未捕獲例外。
```

**標籤:** `ai-engineering` `agents` `tools`

**相關術語:** [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [並行工具執行](./agent-workflows.md#並行工具執行-parallel-tool-execution) · [冪等工具設計](./agent-workflows.md#冪等工具設計-idempotent-tool-design) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation)

---

## 模型上下文協定（MCP） (Model Context Protocol (MCP))

標準化 AI 應用與代理如何探索並呼叫外部工具、讀取結構化資源及取用可重用提示範本的開放式用戶端—伺服器協定。

```mermaid
flowchart LR
  Host["AI Host / IDE"] --> Client["MCP Client"]
  Client <-->|JSON-RPC| S1["MCP Server: DB"]
  Client <-->|JSON-RPC| S2["MCP Server: Git"]
  Client <-->|JSON-RPC| S3["MCP Server: Docs"]
```

**Prompt 範例:**

```text
請以 TypeScript 將內部的 Jira 與 PagerDuty 唯讀整合封裝為模型上下文協定（MCP）伺服器，透過 Streamable HTTP 提供服務，並加上 OAuth Bearer 驗證與逐工具 JSON Schema 輸入檢查。
```

**標籤:** `ai-engineering` `agents` `tools` `architecture`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [漸進式工具揭露](./agent-workflows.md#漸進式工具揭露-progressive-tool-disclosure) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [權限限定 API 金鑰與前綴設計](../security/authentication-and-access-control.md#權限限定-api-金鑰與前綴設計-scoped-api-keys-prefixing)

---

## ReAct 迴圈 (ReAct Loop)

交替執行推理思考（Reasoning）、外部工具行動（Acting）與觀察回饋（Observation）的迭代代理控制循環，直到任務達成可驗證的終止條件。

```mermaid
flowchart LR
  Goal["User Goal"] --> Think["Reason (Thought)"]
  Think --> Act["Act (Call Tool)"]
  Act --> Obs["Observe (Tool Output)"]
  Obs --> Check{"Goal Met?"}
  Check -->|No| Think
  Check -->|Yes| Final["Final Answer"]
```

**Prompt 範例:**

```text
請為事故分流代理實作具步數上限的 ReAct 迴圈（ReAct Loop）：交替進行推理、呼叫唯讀日誌與指標工具並檢視結果，在確認根因假設或達到 8 步時終止。
```

**標籤:** `ai-engineering` `agents` `workflows`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget) · [反思與自我修正](./agent-workflows.md#反思與自我修正-reflection-self-correction)

---

## 規劃與執行分離模式 (Plan-and-Execute Pattern)

將前期的多步驟任務規劃（常由高推理能力模型負責）與逐步驟執行（可由高速模型或確定性程式執行）分離，僅在步驟失敗或出現新資訊時重新規劃。

```mermaid
flowchart TD
  Goal["Complex Task"] --> Planner["Planner LLM: Create Step List"]
  Planner --> Exec["Executor: Run Next Step"]
  Exec --> Replan{"Adjust Plan?"}
  Replan -->|Yes| Planner
  Replan -->|More Steps| Exec
  Replan -->|Done| Result["Final Output"]
```

**Prompt 範例:**

```text
請將遷移代理重構為規劃與執行分離模式（Plan-and-Execute Pattern）：先由推理模型產出有序的型別化檔案修改清單，再交由高速模型逐步執行，僅在測試失敗時觸發重新規劃。
```

**標籤:** `ai-engineering` `agents` `workflows`

**相關術語:** [ReAct 迴圈](./agent-workflows.md#react-迴圈-react-loop) · [協調者—工作者模式](./agent-workflows.md#協調者工作者模式-orchestrator-workers-pattern) · [型別化狀態圖](./agent-workflows.md#型別化狀態圖-typed-state-graph)

---

## 評估—優化循環 (Evaluator-Optimizer Loop)

將生成模型與獨立評估者（確定性檢查或依評分規準運作的審查模型）配對，由評估者回饋具體修正意見讓生成器反覆改進，直到達標或觸及迭代上限。

```mermaid
flowchart LR
  Task["Input Task"] --> Gen["Generator LLM"]
  Gen --> Draft["Draft Output"]
  Draft --> Eval["Evaluator LLM (Rubric)"]
  Eval -->|Pass| Done["Accept Output"]
  Eval -->|Fail + Critique| Gen
```

**Prompt 範例:**

```text
請為 SQL 報表生成建立評估—優化循環（Evaluator-Optimizer Loop）：生成器產出查詢後，由評估者執行 `EXPLAIN` 並檢查是否遺漏租戶過濾條件，將具體修正建議回饋最多 3 輪。
```

**標籤:** `ai-engineering` `agents` `workflows`

**相關術語:** [反思與自我修正](./agent-workflows.md#反思與自我修正-reflection-self-correction) · [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs)

---

## 協調者—工作者模式 (Orchestrator-Workers Pattern)

由中央協調模型動態將複雜任務拆解為獨立子任務，並行分派給具隔離上下文的專責工作者代理執行，最後彙整各工作者的結構化成果。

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

**Prompt 範例:**

```text
請以協調者—工作者模式（Orchestrator-Workers Pattern）實作 PR 審查流程：協調者依子系統切分變更檔案，並行派發安全性、效能與 API 契約三個唯讀審查代理，最後去重彙整為單一 JSON 報告。
```

**標籤:** `ai-engineering` `agents` `architecture`

**相關術語:** [規劃與執行分離模式](./agent-workflows.md#規劃與執行分離模式-plan-and-execute-pattern) · [代理交接（Agent Handoff）](./agent-workflows.md#代理交接agent-handoff-agent-handoff) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering)

---

## 人工介入審批（HITL） (Human-in-the-Loop (HITL) Approval)

在代理即將執行高風險或不可逆工具呼叫（例如扣款、刪除資料或寄送外部郵件）前暫停並建立中斷檢查點，待人工核准、修改參數或駁回後再繼續執行。

```mermaid
flowchart LR
  Agent["AI Agent"] --> Action["High-Risk Action"]
  Action --> Gate{"Human Approval?"}
  Gate -->|Approve| Exec["Execute Tool"]
  Gate -->|Edit| Adjust["Modify Params"] --> Exec
  Gate -->|Reject| Abort["Cancel & Inform Agent"]
```

**Prompt 範例:**

```text
請為所有標記為 `risk: 'high'` 的工具（如 `issue_refund` 或 `send_customer_email`）加上人工介入審批（HITL）閘道：將待執行的工具呼叫持久化至資料庫，通知管理介面，待簽核通過後再恢復執行。
```

**標籤:** `ai-engineering` `agents` `safety`

**相關術語:** [持久化代理執行](./agent-workflows.md#持久化代理執行-durable-agent-execution) · [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [型別化狀態圖](./agent-workflows.md#型別化狀態圖-typed-state-graph) · [進階升級驗證（Step-Up Authentication）](../security/authentication-and-access-control.md#進階升級驗證step-up-authentication-step-up-authentication) · [破壞性操作確認](../ui-ux/interaction-patterns.md#破壞性操作確認-destructive-confirmation) · [確認疲勞（反射性略過）](../ui-ux/failure-modes-and-anti-patterns.md#確認疲勞反射性略過-confirmation-fatigue-reflexive-dismissal)

---

## 持久化代理執行 (Durable Agent Execution)

將代理的每一步狀態、LLM 回應與工具結果以只增不改的檢查點持久化，讓長時運行或等待人工審批的工作流在程序重啟後能從最後完成點恢復，不重複觸發先前副作用。

```mermaid
flowchart LR
  S1["Step 1: Plan"] --> CP1[("Checkpoint")]
  CP1 --> S2["Step 2: Tool Call"]
  S2 --> Crash["Crash / Restart"]
  Crash -.->|Resume from Checkpoint| CP1
  S2 --> CP2[("Checkpoint")]
  CP2 --> S3["Step 3: Finish"]
```

**Prompt 範例:**

```text
請將長時研究代理部署於持久化執行引擎（如 Temporal 或基於 Postgres 的狀態檢查點器），依 `run_id` 與 `step_index` 記錄每一輪模型與工具結果，確保當機恢復時不重跑已完成步驟。
```

**標籤:** `ai-engineering` `agents` `reliability`

**相關術語:** [人工介入審批（HITL）](./agent-workflows.md#人工介入審批hitl-human-in-the-loop-hitl-approval) · [冪等工具設計](./agent-workflows.md#冪等工具設計-idempotent-tool-design) · [型別化狀態圖](./agent-workflows.md#型別化狀態圖-typed-state-graph) · [冪等背景任務與檢查點續跑](../backend/concurrency-resilience.md#冪等背景任務與檢查點續跑-idempotent-background-jobs-checkpointing)

---

## 工具執行沙箱隔離 (Tool Execution Sandboxing)

將代理生成的程式碼、殼層指令或瀏覽器操作限制在短生命週期的隔離微虛擬機或鎖定容器中執行，並強制套用 CPU、記憶體、逾時、檔案系統與對外網路限制。

**Prompt 範例:**

```text
請將代理產生的 Python 資料分析腳本放入短生命週期沙箱（如 Firecracker/E2B/gVisor）執行：禁止對外連網、輸入目錄設為唯讀、限制 15 秒逾時與 512MB 記憶體上限。
```

**標籤:** `ai-engineering` `agents` `security`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [模型上下文協定（MCP）](./agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](../security/hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [網路出站過濾（Network Egress Filtering）](../security/hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping)

---

## 上下文工程 (Context Engineering)

系統化策展代理每一輪上下文視窗內的指令、工具定義、檢索記憶與精簡觀察結果的工程實踐，藉此排除雜訊並最大化推理可靠度。

**Prompt 範例:**

```text
請以明確的上下文工程（Context Engineering）原則重構程式代理的訊息組裝器：每輪僅注入當前任務規格、近期修改檔案差異、相關記憶與摘要後的工具日誌，而非直接塞入未過濾的原始標準輸出。
```

**標籤:** `ai-engineering` `agents` `context`

**相關術語:** [漸進式工具揭露](./agent-workflows.md#漸進式工具揭露-progressive-tool-disclosure) · [上下文壓縮](./llm-integration.md#上下文壓縮-context-compaction) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting)

---

## 漸進式工具揭露 (Progressive Tool Disclosure)

初始僅向模型提供精簡核心工具（或工具搜尋元工具），待需要時再動態載入特定領域的工具定義，避免數十個整合工具同時塞入上下文造成膨脹與誤選。

**Prompt 範例:**

```text
請為擁有 60 個工具的工作區助理實作漸進式工具揭露（Progressive Tool Disclosure）：工作階段開始時只載入 `discover_tools` 搜尋工具與 4 個核心工具，後續再動態掛載命中的領域工具定義。
```

**標籤:** `ai-engineering` `agents` `tools` `context`

**相關術語:** [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [模型上下文協定（MCP）](./agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [漸進式揭露](../ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure)

---

## 代理交接（Agent Handoff） (Agent Handoff)

將對話主控權、限定範圍的工具權限與精簡的型別化狀態載荷從一個專責代理明確移交給另一個代理（例如從分流代理移交給帳務專員代理），同時避免無關歷史造成干擾。

```mermaid
flowchart LR
  User["User"] --> Triage["Triage Agent"]
  Triage -->|Billing| Bill["Billing Specialist"]
  Triage -->|Tech Bug| Tech["Support Specialist"]
  Bill --> User
  Tech --> User
```

**Prompt 範例:**

```text
請實作明確的 `handoff_to_agent` 工具，將控制權從分流代理交接（Agent Handoff）給帳務專員代理：傳遞經驗證的 `{ customer_id, intent, verified_facts }` 狀態載荷，並切換生效的系統提示與工具白名單。
```

**標籤:** `ai-engineering` `agents` `workflows`

**相關術語:** [協調者—工作者模式](./agent-workflows.md#協調者工作者模式-orchestrator-workers-pattern) · [型別化狀態圖](./agent-workflows.md#型別化狀態圖-typed-state-graph) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering)

---

## 情節與語意代理記憶 (Episodic & Semantic Agent Memory)

跨工作階段持久化結構化長期記憶——區分過往任務經驗（情節記憶）與穩定事實偏好（語意記憶）——並支援權限範圍檢索、時效衰減與使用者可控刪除。

**Prompt 範例:**

```text
請實作依 `user_id` 隔離的跨工作階段情節與語意代理記憶（Episodic & Semantic Agent Memory）：每次會話結束後萃取使用者偏好與已解決問題摘要並加上時間戳，開新會話時檢索前 5 筆相關記憶，並提供刪除 API。
```

**標籤:** `ai-engineering` `agents` `memory`

**相關術語:** [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering) · [上下文壓縮](./llm-integration.md#上下文壓縮-context-compaction)

---

## 反思與自我修正 (Reflection & Self-Correction)

將具體的外部驗證訊號（如 TypeScript 編譯錯誤、單元測試失敗、Linter 診斷或 SQL 語法錯誤）回饋進代理迴圈，讓模型依據真實回饋自動修復自身輸出。

**Prompt 範例:**

```text
請在程式碼修補代理中加入反思與自我修正（Reflection & Self-Correction）迴圈：每次編輯後自動執行 `tsc --noEmit` 與受影響的單元測試，僅將失敗診斷與堆疊追蹤回饋給模型，最多嘗試修復 3 次。
```

**標籤:** `ai-engineering` `agents` `reliability`

**相關術語:** [評估—優化循環](./agent-workflows.md#評估優化循環-evaluator-optimizer-loop) · [ReAct 迴圈](./agent-workflows.md#react-迴圈-react-loop) · [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget)

---

## 迴圈防護與步數預算 (Loop Guard & Step Budget)

對代理迭代次數、執行總時長與最高花費設定硬性上限，並搭配重複偵測機制，在代理反覆呼叫相同失敗工具時即時中止或升級交由人工處理。

```mermaid
flowchart LR
  Step["Agent Step"] --> Inc["Increment Counter"]
  Inc --> Check{"Steps <= Max & No Repeat?"}
  Check -->|Yes| Next["Continue Loop"] --> Step
  Check -->|No| Stop["Halt & Return Fallback"]
```

**Prompt 範例:**

```text
請在代理執行器中加入迴圈防護與步數預算（Loop Guard & Step Budget）：設定 `max_steps: 12`、`max_cost_usd: 0.50`，若偵測到連續兩次呼叫相同的 `(tool_name, args_hash)`，則注入引導提示或安全中止。
```

**標籤:** `ai-engineering` `agents` `safety` `cost`

**相關術語:** [ReAct 迴圈](./agent-workflows.md#react-迴圈-react-loop) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation)

---

## 冪等工具設計 (Idempotent Tool Design)

讓會改變外部狀態的代理工具接受確定性冪等金鑰並在重試時回傳既有結果，避免網路逾時、模型重試或工作流重播導致重複開單、重複扣款或重複寄信。

**Prompt 範例:**

```text
請以冪等工具設計（Idempotent Tool Design）重構所有寫入型工具（`create_ticket`、`send_slack_alert`、`update_subscription`）：由 `(run_id, step_index, tool_name)` 推導確定性 `idempotency_key` 並在 API 邊界去重。
```

**標籤:** `ai-engineering` `agents` `tools` `reliability`

**相關術語:** [冪等性](../backend/api-design.md#冪等性-idempotency) · [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [持久化代理執行](./agent-workflows.md#持久化代理執行-durable-agent-execution) · [冪等背景任務與檢查點續跑](../backend/concurrency-resilience.md#冪等背景任務與檢查點續跑-idempotent-background-jobs-checkpointing) · [冪等性測試](../testing/boundary-and-contract-testing.md#冪等性測試-idempotency-testing)

---

## 並行工具執行 (Parallel Tool Execution)

將單一 LLM 回合中產出的多個互不相依工具呼叫以並行方式執行（例如透過 `Promise.allSettled`），同時維持各呼叫結果的對應順序並隔離單一工具失敗。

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

**Prompt 範例:**

```text
請更新代理分派器，讓同一回合中回傳的多個唯讀工具呼叫透過 `Promise.allSettled` 並行執行（並行上限設為 5），並將每筆結果精確對應回各自的 `tool_call_id`。
```

**標籤:** `ai-engineering` `agents` `performance`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [有界工作者池（信號量併發上限）](../backend/concurrency-resilience.md#有界工作者池信號量併發上限-bounded-worker-pool-semaphore-concurrency) · [結構化併發（Structured Concurrency）](../backend/concurrency-resilience.md#結構化併發structured-concurrency-structured-concurrency)

---

## 型別化狀態圖 (Typed State Graph)

將代理工作流建模為具備明確結構驗證狀態物件與確定性轉換邊的有限狀態機或有向圖，讓控制流程可預測、可測試，而非完全依賴開放式提示詞。

```mermaid
stateDiagram-v2
  [*] --> GatherContext
  GatherContext --> DraftPlan
  DraftPlan --> ExecuteTool
  ExecuteTool --> VerifyOutput
  VerifyOutput --> DraftPlan: Needs Revision
  VerifyOutput --> [*]: Approved
```

**Prompt 範例:**

```text
請將客戶開戶工作流建模為型別化狀態圖（Typed State Graph），定義明確節點（`classify`、`gather_docs`、`verify_kyc`、`escalate`、`complete`）、Zod 驗證的狀態轉換，以及依工具輸出決定的確定性路由邊。
```

**標籤:** `ai-engineering` `agents` `architecture`

**相關術語:** [規劃與執行分離模式](./agent-workflows.md#規劃與執行分離模式-plan-and-execute-pattern) · [持久化代理執行](./agent-workflows.md#持久化代理執行-durable-agent-execution) · [人工介入審批（HITL）](./agent-workflows.md#人工介入審批hitl-human-in-the-loop-hitl-approval) · [狀態機](../game-dev/mechanics.md#狀態機-state-machine) · [UI 狀態機](../frontend/state-and-data-fetching.md#ui-狀態機-ui-state-machine)

---

## 程式化工具呼叫（Programmatic Tool Calling） (Programmatic Tool Calling)

讓模型在沙箱環境中撰寫並執行腳本來非同步呼叫工具、進行迴圈與過濾聚合，將龐大的中間結果留在程式記憶體內，僅把精煉後的最終輸出回傳至模型上下文。

**Prompt 範例:**

```text
請將分析代理重構為程式化工具呼叫（Programmatic Tool Calling）：在沙箱 Python 容器內將帳單與用量 MCP 端點封裝為非同步函式，讓模型以程式碼過濾並彙總 500 筆資料，避免把原始 JSON 塞爆上下文視窗。
```

**標籤:** `ai-engineering` `agents` `tools` `context`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [模型上下文協定（MCP）](./agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [並行工具執行](./agent-workflows.md#並行工具執行-parallel-tool-execution) · [不可信程式碼沙箱執行（Sandboxed Code Execution）](../security/hardening-and-supply-chain.md#不可信程式碼沙箱執行sandboxed-code-execution-sandboxed-untrusted-code-execution) · [管線與過濾器模式（Pipes and Filters）](../backend/system-architecture.md#管線與過濾器模式pipes-and-filters-pipes-and-filters-pattern) · [遊戲邏輯位元組碼虛擬機](../game-dev/engine-architecture.md#遊戲邏輯位元組碼虛擬機-gameplay-bytecode-vm)

---

## 長時程代理執行框架（Agent Harness） (Long-Running Agent Harness)

包覆在多會話代理外層的執行腳手架，透過結構化交接產物（進度日誌、功能檢核表、Git 提交紀錄）與跨會話的全新上下文驗證，讓代理能跨越多次上下文視窗穩定推進大型任務。

**Prompt 範例:**

```text
請為夜間重構管線設計長時程代理執行框架（Long-Running Agent Harness）：初始化機器可讀的 `feature_list.json` 與僅附加的 `progress.md`，每完成一項驗證即提交 Git，並在標記完成前啟動全新上下文的驗證會話。
```

**標籤:** `ai-engineering` `agents` `workflows` `architecture`

**相關術語:** [持久化代理執行](./agent-workflows.md#持久化代理執行-durable-agent-execution) · [上下文壓縮](./llm-integration.md#上下文壓縮-context-compaction) · [評估—優化循環](./agent-workflows.md#評估優化循環-evaluator-optimizer-loop) · [代理過早宣告完成與一次硬幹反模式](./failure-modes-and-anti-patterns.md#代理過早宣告完成與一次硬幹反模式-premature-completion-one-shotting-anti-pattern) · [測試治具](../testing/test-architecture.md#測試治具-test-harness) · [冪等背景任務與檢查點續跑](../backend/concurrency-resilience.md#冪等背景任務與檢查點續跑-idempotent-background-jobs-checkpointing)

---

## 產物參照傳遞（Artifact Pass-by-Reference） (Artifact Pass-by-Reference)

讓子代理將龐大的輸出、工具回傳或生成文件直接寫入共享外部儲存空間，代理之間僅傳遞輕量參照（檔案路徑、識別碼與精簡摘要），避免上下文膨脹與多層轉述失真。

**Prompt 範例:**

```text
請將多代理研究工作流改為產物參照傳遞（Artifact Pass-by-Reference）：讓各子代理把完整調查結果寫入 `artifacts/<task_id>.md`，並僅回傳 `{ artifact_path, key_claims, citation_count }` 給主編排代理。
```

**標籤:** `ai-engineering` `agents` `context` `architecture`

**相關術語:** [協調者—工作者模式](./agent-workflows.md#協調者工作者模式-orchestrator-workers-pattern) · [多代理傳話失真效應（Multi-Agent Telephone Effect）](./failure-modes-and-anti-patterns.md#多代理傳話失真效應multi-agent-telephone-effect-multi-agent-telephone-effect) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [即時上下文檢索（Just-in-Time Context Retrieval）](./rag-and-retrieval.md#即時上下文檢索just-in-time-context-retrieval-just-in-time-context-retrieval) · [領取單模式（Claim-Check Pattern）](../backend/system-architecture.md#領取單模式claim-check-pattern-claim-check-pattern) · [代客泊車金鑰模式（Valet Key）](../backend/api-design.md#代客泊車金鑰模式valet-key-valet-key-pattern)

---

## 代理技能模組（Agent Skills） (Agent Skills (Procedural Playbooks))

將精簡的操作手冊（如 `SKILL.md`）、參考文件與輔助腳本封裝成獨立且可版本控管的目錄，讓代理在需要時按需載入領域工作流，而不必將所有規範塞入常駐系統提示詞。

**Prompt 範例:**

```text
請將我們的資料庫遷移規範封裝為按需載入的代理技能模組（Agent Skill），放置於 `.agents/skills/db-migrations/SKILL.md`，包含精簡的觸發描述、回滾檢核清單與預演驗證腳本。
```

**標籤:** `ai-engineering` `agents` `context` `workflows`

**相關術語:** [漸進式工具揭露](./agent-workflows.md#漸進式工具揭露-progressive-tool-disclosure) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [模型上下文協定（MCP）](./agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [工具定義膨脹（Tool Definition Bloat）](./failure-modes-and-anti-patterns.md#工具定義膨脹tool-definition-bloat-tool-definition-bloat)

---

## 工具呼叫範例（Tool Use Examples） (Tool Use Examples (Few-Shot Tool Schemas))

在工具的 JSON Schema 定義之外附上具體且具代表性的呼叫範例，示範參數格式、日期與識別碼慣例及選填欄位組合，顯著降低格式錯誤或語意偏差的工具呼叫。

**Prompt 範例:**

```text
請為 `create_support_ticket` 工具定義補上 3 組具體的 `input_examples`（基本工單、升級 SLA、多附件），讓模型不再臆造無效的優先權字串與時間戳記格式。
```

**標籤:** `ai-engineering` `agents` `tools` `prompting`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [工具參數幻覺（Tool Argument Hallucination）](./failure-modes-and-anti-patterns.md#工具參數幻覺tool-argument-hallucination-tool-argument-hallucination)

---

## 代理投入度分級預算（Effort-Scaling Budget） (Agent Effort-Scaling Budget)

在編排器提示詞與執行期控制器中明定任務複雜度分級與資源上限（子代理數量、工具呼叫次數、檢索深度），讓簡單查詢保持低成本高速回應，複雜調查則按比例擴展投入。

**Prompt 範例:**

```text
請為研究編排器加入代理投入度分級預算（Effort-Scaling Budget）：將查詢分為 `quick`（1 代理、最多 3 次呼叫）、`standard`（2–3 子代理、各最多 8 次）與 `deep`（最多 5 子代理、各最多 15 次），並在執行期中介層強制控管上限。
```

**標籤:** `ai-engineering` `agents` `workflows` `cost`

**相關術語:** [協調者—工作者模式](./agent-workflows.md#協調者工作者模式-orchestrator-workers-pattern) · [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [無界代理扇出與成本暴衝](./failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation)
