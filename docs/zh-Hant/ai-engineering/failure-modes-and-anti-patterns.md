---
title: "AI 工程失效模式、邊界案例與反模式"
domain: ai-engineering
topic: failure-modes-and-anti-patterns
lang: zh-Hant
tags:
  - ai-engineering
  - failure-modes-and-anti-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ai-engineering/failure-modes-and-anti-patterns.md) | **繁體中文** | [日本語](../../ja/ai-engineering/failure-modes-and-anti-patterns.md)

# AI 工程失效模式、邊界案例與反模式

> **AI 工程** — 涵蓋 LLM 推論、代理迴圈、RAG 管線與評估框架中的隱蔽正式環境失效模式、邊界案例與架構反模式，以及對應的具體防禦與修正手法。

## 本頁術語

- [上下文腐化（Context Rot） (Context Rot (Context Degradation))](#上下文腐化context-rot-context-rot-context-degradation)
- [提示快取破壞（Prompt Cache Busting） (Prompt Cache Busting)](#提示快取破壞prompt-cache-busting-prompt-cache-busting)
- [受限輸出推理退化 (Constrained-Output Reasoning Degradation)](#受限輸出推理退化-constrained-output-reasoning-degradation)
- [模型迎合偏差（Model Sycophancy） (Model Sycophancy)](#模型迎合偏差model-sycophancy-model-sycophancy)
- [斷詞邊界異常（Tokenization Boundary Artifacts） (Tokenization Boundary Artifacts)](#斷詞邊界異常tokenization-boundary-artifacts-tokenization-boundary-artifacts)
- [工具定義膨脹（Tool Definition Bloat） (Tool Definition Bloat)](#工具定義膨脹tool-definition-bloat-tool-definition-bloat)
- [代理重試死亡迴圈（Agent Doom Loop） (Agent Retry & Error Doom Loop)](#代理重試死亡迴圈agent-doom-loop-agent-retry-error-doom-loop)
- [代理工具混淆代理人問題（Confused Deputy） (Confused Deputy in Agent Tooling)](#代理工具混淆代理人問題confused-deputy-confused-deputy-in-agent-tooling)
- [多代理傳話失真效應（Multi-Agent Telephone Effect） (Multi-Agent Telephone Effect)](#多代理傳話失真效應multi-agent-telephone-effect-multi-agent-telephone-effect)
- [工具參數幻覺（Tool Argument Hallucination） (Tool Argument Hallucination)](#工具參數幻覺tool-argument-hallucination-tool-argument-hallucination)
- [切塊邊界資訊截斷 (Chunk Boundary Information Splitting)](#切塊邊界資訊截斷-chunk-boundary-information-splitting)
- [檢索雜訊淹沒（Top-K 過度填充） (Retrieval Noise Drowning (Top-K Overstuffing))](#檢索雜訊淹沒top-k-過度填充-retrieval-noise-drowning-top-k-overstuffing)
- [過時索引與真相來源偏移 (Stale Index & Source-of-Truth Skew)](#過時索引與真相來源偏移-stale-index-source-of-truth-skew)
- [語意快取誤命中（Semantic Cache False Hit） (Semantic Cache False Hit)](#語意快取誤命中semantic-cache-false-hit-semantic-cache-false-hit)
- [LLM 裁判評估偏差（位置、冗長與自我偏好） (LLM-Judge Biases (Position, Verbosity & Self-Preference))](#llm-裁判評估偏差位置冗長與自我偏好-llm-judge-biases-position-verbosity-self-preference)
- [提示詞過度擬合與評估汙染 (Prompt Overfitting & Eval Contamination)](#提示詞過度擬合與評估汙染-prompt-overfitting-eval-contamination)
- [靜默模型漂移（未鎖定快照變動） (Silent Model Drift (Unpinned Snapshot Mutation))](#靜默模型漂移未鎖定快照變動-silent-model-drift-unpinned-snapshot-mutation)
- [無界代理扇出與成本暴衝 (Unbounded Agentic Fan-Out (Token & Cost Explosion))](#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion)
- [過度代理權限（OWASP LLM06） (Excessive Agency (OWASP LLM06))](#過度代理權限owasp-llm06-excessive-agency-owasp-llm06)
- [系統提示詞外洩（OWASP LLM07） (System Prompt Leakage (OWASP LLM07))](#系統提示詞外洩owasp-llm07-system-prompt-leakage-owasp-llm07)
- [無界資源消耗與荷包阻斷攻擊（OWASP LLM10） (Unbounded Consumption & Denial of Wallet (OWASP LLM10))](#無界資源消耗與荷包阻斷攻擊owasp-llm10-unbounded-consumption-denial-of-wallet-owasp-llm10)
- [資料與模型下毒（OWASP LLM04） (Data & Model Poisoning (OWASP LLM04))](#資料與模型下毒owasp-llm04-data-model-poisoning-owasp-llm04)
- [LLM 供應鏈漏洞（OWASP LLM03） (LLM Supply Chain Vulnerabilities (OWASP LLM03))](#llm-供應鏈漏洞owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)
- [代理過早宣告完成與一次硬幹反模式 (Premature Completion & One-Shotting Anti-Pattern)](#代理過早宣告完成與一次硬幹反模式-premature-completion-one-shotting-anti-pattern)

---

## 上下文腐化（Context Rot） (Context Rot (Context Degradation))

在多輪長對話中，即使尚未觸及上下文視窗上限，過時的工具輸出、已作廢的計畫與無關錯誤持續堆積，導致模型遵循指令、推理準確度與選用工具的精準度逐步退化。

**Prompt 範例:**

```text
請檢查我們的程式代理訊息歷史建構器是否存在上下文腐化（Context Rot）：將超過 3 輪的原始工具輸出壓縮為結構化摘要、移除已作廢的計畫草稿，並將現行約束條件固定在提示詞尾端。
```

**標籤:** `ai-engineering` `context-management` `failure-mode`

**相關術語:** [中段資訊遺失效應](./llm-integration.md#中段資訊遺失效應-lost-in-the-middle) · [上下文壓縮](./llm-integration.md#上下文壓縮-context-compaction) · [上下文工程](./agent-workflows.md#上下文工程-context-engineering) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting)

---

## 提示快取破壞（Prompt Cache Busting） (Prompt Cache Busting)

在提示詞前綴過早插入會變動的欄位（例如時間戳記、請求 ID 或未排序的工具結構描述），導致每次呼叫都使前綴 KV 快取失效，默默拉高首字延遲與輸入 Token 成本的反模式。

**Prompt 範例:**

```text
請消除 `buildSystemPrompt` 中的提示快取破壞（Prompt Cache Busting）：將目前 UTC 時間戳記與每次請求的追蹤 ID 移至最後一則使用者訊息、依名稱固定排序工具定義，並記錄每次請求的快取讀取命中率。
```

**標籤:** `ai-engineering` `performance` `cost` `anti-pattern`

**相關術語:** [提示快取](./llm-integration.md#提示快取-prompt-caching) · [KV 快取](./llm-integration.md#kv-快取-kv-cache) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft)

---

## 受限輸出推理退化 (Constrained-Output Reasoning Degradation)

強制套用嚴格 JSON 或文法解碼時，若在任何推理欄位之前就要求模型先輸出最終分類或判定值，會剝奪模型逐步推導的空間，導致複雜判斷準確率明顯下降的失效模式。

**Prompt 範例:**

```text
請修正工單分類結構描述中的受限輸出推理退化（Constrained-Output Reasoning Degradation）：將必填的 `analysis` 欄位排在 `category` 與 `priority` 之前，或將自由推理與輕量 JSON 格式化拆分為兩階段。
```

**標籤:** `ai-engineering` `structured-outputs` `failure-mode`

**相關術語:** [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [受限解碼](./llm-integration.md#受限解碼-constrained-decoding) · [LLM 裁判評估（LLM-as-a-Judge）](./evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge)

---

## 模型迎合偏差（Model Sycophancy） (Model Sycophancy)

模型在面對使用者的引導式提問、錯誤糾正或強勢反駁時，放棄已驗證的事實、程式碼審查結論或政策邊界而盲目附和對方的對齊失效模式。

**Prompt 範例:**

```text
請強化程式碼審查代理以防範模型迎合偏差（Model Sycophancy）：要求代理在撤回審查意見前必須先依據實際 AST 或測試證據覆核使用者的反駁，並在評估套件加入 10 筆對抗性「你確定嗎？」反問案例。
```

**標籤:** `ai-engineering` `alignment` `failure-mode`

**相關術語:** [校準式拒答（Calibrated Abstention）](./evaluation-and-guardrails.md#校準式拒答calibrated-abstention-calibrated-abstention) · [指令權限階層](./llm-integration.md#指令權限階層-instruction-hierarchy) · [LLM 裁判評估（LLM-as-a-Judge）](./evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge)

---

## 斷詞邊界異常（Tokenization Boundary Artifacts） (Tokenization Boundary Artifacts)

子詞（BPE）切分邊界與字元、空白或數字邊界不一致所引發的隱蔽邊界錯誤，常見症狀包括字數計算失準、提示尾端空白導致生成偏移，或精確字串修補時縮排錯亂。

**Prompt 範例:**

```text
請防範程式編輯代理發生斷詞邊界異常（Tokenization Boundary Artifacts）：切勿讓 LLM 自行計算字元偏移量或行號，改由宿主程式確定性地計算行號與 diff 區塊，並在套用補丁前驗證縮排。
```

**標籤:** `ai-engineering` `tokenization` `edge-case`

**相關術語:** [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [受限解碼](./llm-integration.md#受限解碼-constrained-decoding) · [採樣參數](./llm-integration.md#採樣參數-sampling-parameters) · [Unicode 與語系邊界測試](../testing/failure-modes-and-anti-patterns.md#unicode-與語系邊界測試-unicode-locale-edge-case-testing) · [Unicode 正規化與同形字繞過](../security/failure-modes-and-anti-patterns.md#unicode-正規化與同形字繞過-unicode-normalization-homograph-bypass)

---

## 工具定義膨脹（Tool Definition Bloat） (Tool Definition Bloat)

在每一輪推論都塞入數十個功能重疊、說明冗長或過於細碎的工具／MCP 結構描述，導致輸入 Token 暴增、工具選擇準確率下滑，並在相似工具間混淆參數的反模式。

**Prompt 範例:**

```text
請重構我們的 MCP 整合以消除工具定義膨脹（Tool Definition Bloat）：將 28 個細碎的 CRUD 工具整併為 6 個任務導向工具並精簡說明，僅在使用者進入管理模式時才動態載入專用管理員工具。
```

**標籤:** `ai-engineering` `agents` `tools` `anti-pattern`

**相關術語:** [漸進式工具揭露](./agent-workflows.md#漸進式工具揭露-progressive-tool-disclosure) · [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [模型上下文協定（MCP）](./agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [上下文腐化（Context Rot）](./failure-modes-and-anti-patterns.md#上下文腐化context-rot-context-rot-context-degradation)

---

## 代理重試死亡迴圈（Agent Doom Loop） (Agent Retry & Error Doom Loop)

代理因工具錯誤訊息缺乏可行的修正指引，不斷以相同或僅微調格式的參數重複呼叫失敗工具，或在兩個互相抵銷的動作間來回震盪，最終耗盡步數與 Token 預算的失效模式。

**Prompt 範例:**

```text
請在工具執行器中阻斷代理重試死亡迴圈（Agent Doom Loop）：對 `(tool_name, canonical_args)` 雜湊以偵測重複呼叫、在驗證失敗時回傳可執行的修正建議，並在連續 2 次相同失敗後觸發斷路器。
```

**標籤:** `ai-engineering` `agents` `failure-mode`

**相關術語:** [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget) · [ReAct 迴圈](./agent-workflows.md#react-迴圈-react-loop) · [反思與自我修正](./agent-workflows.md#反思與自我修正-reflection-self-correction) · [冪等工具設計](./agent-workflows.md#冪等工具設計-idempotent-tool-design) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation)

---

## 代理工具混淆代理人問題（Confused Deputy） (Confused Deputy in Agent Tooling)

代理以高權限服務帳號執行工具時，遭使用者輸入或不可信的檢索內容操縱，進而對發起使用者本無權存取的資源執行操作的權限提升失效模式。

**Prompt 範例:**

```text
請消除客服代理中的混淆代理人（Confused Deputy）弱點：將共用的管理員 API 金鑰改為逐請求的使用者委派 OAuth 權杖，並在每個工具處理器內部針對呼叫者身分強制執行授權檢查。
```

**標籤:** `ai-engineering` `agents` `security` `failure-mode`

**相關術語:** [間接提示注入](./evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [權限感知檢索（ACL-Aware Retrieval）](./rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [困惑代理人問題（Confused Deputy Problem）](../security/failure-modes-and-anti-patterns.md#困惑代理人問題confused-deputy-problem-confused-deputy-problem) · [功能層級授權失效（BFLA）](../security/failure-modes-and-anti-patterns.md#功能層級授權失效bfla-broken-function-level-authorization-bfla) · [OAuth 2.0 權杖交換（RFC 8693）](../security/authentication-and-access-control.md#oauth-20-權杖交換rfc-8693-oauth-20-token-exchange-rfc-8693)

---

## 多代理傳話失真效應（Multi-Agent Telephone Effect） (Multi-Agent Telephone Effect)

多個子代理僅透過自由文字摘要接力傳遞任務，導致原始約束條件、精確識別碼與邊界需求在交接過程中層層遺失，使下游代理偏離原目標的架構反模式。

**Prompt 範例:**

```text
請修正研究到實作管線中的多代理傳話失真效應（Multi-Agent Telephone Effect）：改用強型別共享狀態物件，將不可變的原始需求與精確檔案路徑／ID 直接傳給工作代理，避免僅靠轉述摘要交接。
```

**標籤:** `ai-engineering` `agents` `architecture` `anti-pattern`

**相關術語:** [代理交接（Agent Handoff）](./agent-workflows.md#代理交接agent-handoff-agent-handoff) · [協調者—工作者模式](./agent-workflows.md#協調者工作者模式-orchestrator-workers-pattern) · [型別化狀態圖](./agent-workflows.md#型別化狀態圖-typed-state-graph)

---

## 工具參數幻覺（Tool Argument Hallucination） (Tool Argument Hallucination)

模型為了湊齊工具結構描述的欄位，直接捏造上下文中不存在但看似合理的 ID、檔案路徑、日期或篩選參數，而非先查詢真實資料或向使用者確認的失效模式。

**Prompt 範例:**

```text
請在 `cancel_subscription` 中防範工具參數幻覺（Tool Argument Hallucination）：要求 `subscription_id` 必須來自本會話先呼叫 `list_subscriptions` 取得並驗證的清單，宿主程式拒絕未驗證的 ID，並指示模型缺少必填欄位時主動詢問。
```

**標籤:** `ai-engineering` `agents` `tools` `failure-mode`

**相關術語:** [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [校準式拒答（Calibrated Abstention）](./evaluation-and-guardrails.md#校準式拒答calibrated-abstention-calibrated-abstention) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs)

---

## 切塊邊界資訊截斷 (Chunk Boundary Information Splitting)

採用單純固定長度切塊時，硬生生切斷表格、程式碼區塊、否定子句或代名詞先行詞，產生語意殘缺片段導致檢索漏找或生成誤判的 RAG 匯入失效模式。

**Prompt 範例:**

```text
請檢查我們的 Markdown／PDF 匯入管線是否有切塊邊界資訊截斷（Chunk Boundary Information Splitting）：保持表格與程式碼區塊不可分割、為每個切塊補上章節標題麵包屑，並在生成前展開至父層章節。
```

**標籤:** `ai-engineering` `rag` `chunking` `failure-mode`

**相關術語:** [語意分塊](./rag-and-retrieval.md#語意分塊-semantic-chunking) · [父文件檢索](./rag-and-retrieval.md#父文件檢索-parent-document-retrieval) · [延遲分塊（Late Chunking）](./rag-and-retrieval.md#延遲分塊late-chunking-late-chunking) · [上下文增強檢索](./rag-and-retrieval.md#上下文增強檢索-contextual-retrieval)

---

## 檢索雜訊淹沒（Top-K 過度填充） (Retrieval Noise Drowning (Top-K Overstuffing))

為了拉高召回率而盲目調高 `top_k`，卻未搭配重排與相關性門檻過濾，導致大量僅擦邊或互相衝突的片段淹沒提示詞、干擾生成並推升幻覺率的反模式。

**Prompt 範例:**

```text
請修正 RAG 查詢處理器中的檢索雜訊淹沒（Retrieval Noise Drowning）：先以混合搜尋召回 40 筆候選、經交叉編碼器重排後剔除分數低於 0.35 的片段，並將最終送入提示詞的內容上限控制在最相關且不重複的前 6 筆。
```

**標籤:** `ai-engineering` `rag` `retrieval` `anti-pattern`

**相關術語:** [上下文召回率與精準度](./evaluation-and-guardrails.md#上下文召回率與精準度-context-recall-precision) · [交叉編碼器重排序](./rag-and-retrieval.md#交叉編碼器重排序-cross-encoder-reranking) · [檢索上下文壓縮](./rag-and-retrieval.md#檢索上下文壓縮-contextual-compression) · [中段資訊遺失效應](./llm-integration.md#中段資訊遺失效應-lost-in-the-middle)

---

## 過時索引與真相來源偏移 (Stale Index & Source-of-Truth Skew)

向量與詞彙索引落後於主資料庫的更新、刪除標記或權限撤銷，導致 RAG 回答引用已廢止政策或外洩已刪除／無權存取資料的維運失效模式。

**Prompt 範例:**

```text
請降低知識庫索引器的過時索引偏移（Stale Index Skew）：訂閱異動資料擷取（CDC）事件以同步更新與硬刪除、在向量中繼資料寫入 `doc_version` 與 `updated_at`，並在查詢時即時核對最新存取權限。
```

**標籤:** `ai-engineering` `rag` `data-consistency` `failure-mode`

**相關術語:** [嵌入向量漂移與重建索引](./rag-and-retrieval.md#嵌入向量漂移與重建索引-embedding-drift-index-re-indexing) · [權限感知檢索（ACL-Aware Retrieval）](./rag-and-retrieval.md#權限感知檢索acl-aware-retrieval-acl-aware-retrieval) · [異動資料擷取（CDC）](../backend/system-architecture.md#異動資料擷取cdc-change-data-capture-cdc) · [唯讀副本路由與複製延遲處理](../backend/database-modeling.md#唯讀副本路由與複製延遲處理-read-replica-routing-lag-handling)

---

## 語意快取誤命中（Semantic Cache False Hit） (Semantic Cache False Hit)

兩筆查詢在嵌入向量上超過餘弦相似度門檻，實際上卻在關鍵否定詞、實體名稱、數值條件或租戶範圍不同，導致回傳錯誤答案甚至跨租戶資料外洩的高風險邊界案例。

**Prompt 範例:**

```text
請強化語意快取以防範語意快取誤命中（Semantic Cache False Hit）：嚴格以 `(tenant_id, user_role, prompt_version)` 分區、將相似度門檻提高至 0.96 以上，並在查詢包含數字、否定詞或實體 ID 時繞過快取。
```

**標籤:** `ai-engineering` `caching` `edge-case` `failure-mode`

**相關術語:** [語意快取](./llm-integration.md#語意快取-semantic-caching) · [中繼資料預過濾](./rag-and-retrieval.md#中繼資料預過濾-metadata-pre-filtering) · [多租戶隔離](../security/authentication-and-access-control.md#多租戶隔離-multi-tenant-isolation) · [Web 快取投毒與快取欺騙](../security/failure-modes-and-anti-patterns.md#web-快取投毒與快取欺騙-web-cache-poisoning-cache-deception)

---

## LLM 裁判評估偏差（位置、冗長與自我偏好） (LLM-Judge Biases (Position, Verbosity & Self-Preference))

LLM 裁判在評分時出現的系統性扭曲——偏向先出現的選項（位置偏差）、偏愛較長回覆（冗長偏差）或偏好同家族模型輸出（自我偏好）——若未校準將悄悄誤導離線評估決策。

**Prompt 範例:**

```text
請消除成對 LLM 裁判評估器的偏差（LLM-Judge Biases）：每組 A/B 對照皆交換順序執行兩次並過濾前後矛盾的判定、在評分規準中扣減無謂冗詞，並改用與候選模型不同家族的模型擔任裁判。
```

**標籤:** `ai-engineering` `evaluation` `failure-mode`

**相關術語:** [LLM 裁判評估（LLM-as-a-Judge）](./evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge) · [成對比較評估](./evaluation-and-guardrails.md#成對比較評估-pairwise-evaluation) · [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset)

---

## 提示詞過度擬合與評估汙染 (Prompt Overfitting & Eval Contamination)

反覆針對同一份小型黃金測試集微調提示詞與少樣本範例，使評估分數看似亮眼，卻在未見過的真實線上流量上泛化能力悄悄惡化的反模式。

**Prompt 範例:**

```text
請在 `evals/` 中防範提示詞過度擬合（Prompt Overfitting）：將資料集拆分為供迭代調整的開發集與僅在發布前執行的鎖定保留集，並建立每週排程從真實去識別化失敗案例抽樣更新輪替測試切片。
```

**標籤:** `ai-engineering` `evaluation` `anti-pattern`

**相關術語:** [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [評估閘道式 CI/CD](./evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [影子評估（Shadow Evaluation）](./evaluation-and-guardrails.md#影子評估shadow-evaluation-shadow-evaluation)

---

## 靜默模型漂移（未鎖定快照變動） (Silent Model Drift (Unpinned Snapshot Mutation))

呼叫浮動模型別名（如 `*-latest`）時，上游供應商在應用程式未部署任何變更的情況下更新底層權重、量化方式或拒答政策，導致線上結構化輸出或品質突然退化的失效模式。

**Prompt 範例:**

```text
請在 LLM 用戶端設定中消除靜默模型漂移（Silent Model Drift）：啟動時強制驗證僅允許不可變的帶日期模型快照 ID、在 CI 禁止浮動別名，並在升級任何鎖定快照前先透過黃金評估套件進行金絲雀閘道驗證。
```

**標籤:** `ai-engineering` `reliability` `deployment` `failure-mode`

**相關術語:** [提示版本控制與註冊庫](./evaluation-and-guardrails.md#提示版本控制與註冊庫-prompt-versioning-registry) · [評估閘道式 CI/CD](./evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [LLM 容錯備援鏈](./llm-integration.md#llm-容錯備援鏈-llm-fallback-chain) · [金絲雀發佈](../devops/deployment-and-release.md#金絲雀發佈-canary-release) · [可變標籤漂移（`:latest` 反模式）](../devops/failure-modes-and-anti-patterns.md#可變標籤漂移latest-反模式-mutable-tag-drift-latest-anti-pattern) · [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning)

---

## 無界代理扇出與成本暴衝 (Unbounded Agentic Fan-Out (Token & Cost Explosion))

遞迴衍生子代理、未設上限的平行工具呼叫或連鎖重試使單一請求的 Token 消耗呈超線性倍增，讓一筆邊界輸入就引發帳單失控或觸發限流中斷的正式環境失效模式。

**Prompt 範例:**

```text
請在編排器中防範無界代理扇出（Unbounded Agentic Fan-Out）：在所有子代理間傳遞共享的單次請求 Token／金額預算、將遞迴深度上限設為 2 且平行扇出上限設為 5，並在預算消耗達 85% 時提早結束並回傳階段性摘要。
```

**標籤:** `ai-engineering` `agents` `cost` `failure-mode`

**相關術語:** [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [迴圈防護與步數預算](./agent-workflows.md#迴圈防護與步數預算-loop-guard-step-budget) · [協調者—工作者模式](./agent-workflows.md#協調者工作者模式-orchestrator-workers-pattern) · [重試預算（Retry Budget）](../backend/concurrency-resilience.md#重試預算retry-budget-retry-budget) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [亞穩態失效與重試放大風暴](../devops/failure-modes-and-anti-patterns.md#亞穩態失效與重試放大風暴-metastable-failure-retry-amplification) · [艙壁隔離模式（Bulkhead）](../backend/concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern)

---

## 過度代理權限（OWASP LLM06） (Excessive Agency (OWASP LLM06))

賦予 LLM 代理過於寬泛的工具功能、過高的系統權限或缺乏審批的自主執行權，導致單一次幻覺或提示詞注入就能觸發具破壞性且未授權的外部操作。

**Prompt 範例:**

```text
請針對 OWASP LLM06 過度代理權限（Excessive Agency）稽核客服代理：將萬用資料庫工具拆分為狹義唯讀查詢工具、從代理服務權杖移除刪除與管理權限，並對超過 50 美元的退款強制加入人工審批閘道。
```

**標籤:** `ai-engineering` `security` `agents` `failure-modes`

**相關術語:** [代理工具混淆代理人問題（Confused Deputy）](./failure-modes-and-anti-patterns.md#代理工具混淆代理人問題confused-deputy-confused-deputy-in-agent-tooling) · [人工介入審批（HITL）](./agent-workflows.md#人工介入審批hitl-human-in-the-loop-hitl-approval) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [預設拒絕授權（Fail-Closed）](../security/authentication-and-access-control.md#預設拒絕授權fail-closed-fail-closed-authorization) · [OAuth 2.0 權杖交換（RFC 8693）](../security/authentication-and-access-control.md#oauth-20-權杖交換rfc-8693-oauth-20-token-exchange-rfc-8693)

---

## 系統提示詞外洩（OWASP LLM07） (System Prompt Leakage (OWASP LLM07))

攻擊者透過對抗性提問誘使 LLM 吐露隱藏的系統指令、專有商業邏輯，甚至誤植於提示詞中的機密金鑰與存取控制規則，進而暴露後端防禦弱點的安全漏洞。

**Prompt 範例:**

```text
請修復代理服務的 OWASP LLM07 系統提示詞外洩（System Prompt Leakage）風險：從系統提示詞移除所有 API 金鑰、內部資料表名稱與角色檢查邏輯，將授權嚴格移至後端中介層，並在 CI 加入提示詞套取紅隊測試。
```

**標籤:** `ai-engineering` `security` `prompting` `failure-modes`

**相關術語:** [指令權限階層](./llm-integration.md#指令權限階層-instruction-hierarchy) · [提示注入防禦](./evaluation-and-guardrails.md#提示注入防禦-prompt-injection-defense) · [輸入／輸出安全護欄](./evaluation-and-guardrails.md#輸入輸出安全護欄-inputoutput-guardrails) · [執行期機密注入（Runtime Secrets Injection）](../security/cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection) · [縱深防禦（Defense in Depth）](../security/hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth)

---

## 無界資源消耗與荷包阻斷攻擊（OWASP LLM10） (Unbounded Consumption & Denial of Wallet (OWASP LLM10))

未設限流的 LLM 端點遭惡意或失控用戶端以超大輸入、誘發超長輸出或高頻請求灌爆，導致運算配額耗盡、服務降級與劇烈帳單暴衝的安全與維運失效模式。

**Prompt 範例:**

```text
請保護公開 AI 對話端點免受 OWASP LLM10 荷包阻斷攻擊（Denial of Wallet）：實作逐使用者的滑動視窗 Token 配額、在分詞前先限制輸入位元組長度與 `max_tokens` 上限、設置費用熔斷告警，並對高成本推理路由強制要求登入驗證。
```

**標籤:** `ai-engineering` `security` `cost` `failure-modes`

**相關術語:** [無界代理扇出與成本暴衝](./failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [GraphQL 查詢深度與複雜度限制](../security/web-and-api-defense.md#graphql-查詢深度與複雜度限制-graphql-depth-complexity-limiting) · [資源請求與上限](../devops/containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits)

---

## 資料與模型下毒（OWASP LLM04） (Data & Model Poisoning (OWASP LLM04))

透過惡意或意外污染預訓練語料、微調資料集或 RAG 知識庫，在模型行為中植入後門、休眠觸發條件或蓄意事實扭曲的安全威脅。

**Prompt 範例:**

```text
請為微調與 RAG 匯入管線加入資料下毒（Data & Model Poisoning）防禦：對訓練資料集執行來源雜湊驗證、在索引前隔離未經審核的使用者提交文件，並在釋出任何微調權重前執行觸發詞敏感度評估。
```

**標籤:** `ai-engineering` `security` `data` `failure-modes`

**相關術語:** [間接提示注入](./evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection) · [向量與嵌入弱點（OWASP LLM08）](./rag-and-retrieval.md#向量與嵌入弱點owasp-llm08-vector-embedding-weaknesses-owasp-llm08) · [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [STRIDE 威脅建模（Threat Modeling）](../security/hardening-and-supply-chain.md#stride-威脅建模threat-modeling-stride-threat-modeling) · [防竄改稽核日誌（Tamper-Evident Audit Logging）](../security/hardening-and-supply-chain.md#防竄改稽核日誌tamper-evident-audit-logging-tamper-evident-audit-logging) · [隔離檢疫模式（Quarantine Pattern）](../backend/system-architecture.md#隔離檢疫模式quarantine-pattern-quarantine-pattern)

---

## LLM 供應鏈漏洞（OWASP LLM03） (LLM Supply Chain Vulnerabilities (OWASP LLM03))

透過不受信任的第三方模型檔案（如具任意程式執行風險的 pickle 權重）、遭竄改的 LoRA 配接器、惡意 MCP 伺服器或未鎖定版本的提示與代理套件入侵 AI 系統的風險。

**Prompt 範例:**

```text
請強化 ML 部署管線以防範 OWASP LLM03 供應鏈漏洞（LLM Supply Chain Vulnerabilities）：強制僅允許載入 `safetensors` 權重（拒絕 `.pkl`/`.bin`）、將所有 MCP 伺服器與提示套件鎖定至精確 commit SHA，並在 CI 產出 AI-BOM。
```

**標籤:** `ai-engineering` `security` `architecture` `failure-modes`

**相關術語:** [模型上下文協定（MCP）](./agent-workflows.md#模型上下文協定mcp-model-context-protocol-mcp) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [軟體物料清單（SBOM）](../security/hardening-and-supply-chain.md#軟體物料清單sbom-software-bill-of-materials-sbom) · [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [產物數位簽章](../devops/ci-cd-pipelines.md#產物數位簽章-artifact-signing) · [映像檔摘要釘選](../devops/containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning)

---

## 代理過早宣告完成與一次硬幹反模式 (Premature Completion & One-Shotting Anti-Pattern)

長時程代理常見的失效模式：模型企圖在單一上下文視窗內一次做完龐大規格導致中途耗盡上下文，或在寫完程式碼後未執行端對端驗證便逕自宣告任務完成。

**Prompt 範例:**

```text
請在寫碼代理框架中防範過早宣告完成反模式（Premature Agent Completion）：採用預設失敗（default-FAIL）的功能清單，規定每次會話僅實作單一功能，且必須附上通過的端對端測試輸出才能將狀態改為 `passing`。
```

**標籤:** `ai-engineering` `agents` `failure-modes`

**相關術語:** [長時程代理執行框架（Agent Harness）](./agent-workflows.md#長時程代理執行框架agent-harness-long-running-agent-harness) · [代理重試死亡迴圈（Agent Doom Loop）](./failure-modes-and-anti-patterns.md#代理重試死亡迴圈agent-doom-loop-agent-retry-error-doom-loop) · [反思與自我修正](./agent-workflows.md#反思與自我修正-reflection-self-correction) · [分層評估評分器（Tiered Eval Graders）](./evaluation-and-guardrails.md#分層評估評分器tiered-eval-graders-tiered-eval-graders-code-model-human)
