---
title: "LLM 整合與推論架構"
domain: ai-engineering
topic: llm-integration
lang: zh-Hant
tags:
  - ai-engineering
  - llm-integration
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ai-engineering/llm-integration.md) | **繁體中文** | [日本語](../../ja/ai-engineering/llm-integration.md)

# LLM 整合與推論架構

> **AI 工程** — 在正式環境中整合大型語言模型的核心模式，涵蓋結構化輸出、低延遲串流、成本控管與多模型容錯路由。

## 本頁術語

- [結構化輸出 (Structured Outputs)](#結構化輸出-structured-outputs)
- [受限解碼 (Constrained Decoding)](#受限解碼-constrained-decoding)
- [提示快取 (Prompt Caching)](#提示快取-prompt-caching)
- [語意快取 (Semantic Caching)](#語意快取-semantic-caching)
- [模型路由 (Model Routing)](#模型路由-model-routing)
- [LLM 容錯備援鏈 (LLM Fallback Chain)](#llm-容錯備援鏈-llm-fallback-chain)
- [推測解碼 (Speculative Decoding)](#推測解碼-speculative-decoding)
- [詞元預算控管 (Token Budgeting)](#詞元預算控管-token-budgeting)
- [上下文壓縮 (Context Compaction)](#上下文壓縮-context-compaction)
- [中段資訊遺失效應 (Lost in the Middle)](#中段資訊遺失效應-lost-in-the-middle)
- [詞元串流傳輸 (Token Streaming)](#詞元串流傳輸-token-streaming)
- [首字延遲時間（TTFT） (Time to First Token (TTFT))](#首字延遲時間ttft-time-to-first-token-ttft)
- [KV 快取 (KV Cache)](#kv-快取-kv-cache)
- [批次推論 API (Batch Inference API)](#批次推論-api-batch-inference-api)
- [對數機率（Logprobs） (Logprobs)](#對數機率logprobs-logprobs)
- [採樣參數 (Sampling Parameters)](#採樣參數-sampling-parameters)
- [指令權限階層 (Instruction Hierarchy)](#指令權限階層-instruction-hierarchy)
- [模型蒸餾 (Model Distillation)](#模型蒸餾-model-distillation)
- [預測性輸出（Predicted Outputs） (Predicted Outputs)](#預測性輸出predicted-outputs-predicted-outputs)
- [推理力度調校（Reasoning Effort Tuning） (Reasoning Effort Tuning)](#推理力度調校reasoning-effort-tuning-reasoning-effort-tuning)
- [結構化拒答處理（Structured Refusal Handling） (Structured Refusal Handling)](#結構化拒答處理structured-refusal-handling-structured-refusal-handling)
- [強化式微調（Reinforcement Fine-Tuning, RFT） (Reinforcement Fine-Tuning (RFT))](#強化式微調reinforcement-fine-tuning-rft-reinforcement-fine-tuning-rft)
- [直接偏好最佳化（Direct Preference Optimization, DPO） (Direct Preference Optimization (DPO))](#直接偏好最佳化direct-preference-optimization-dpo-direct-preference-optimization-dpo)
- [確定性邏輯分流（Deterministic Logic Offloading） (Deterministic Logic Offloading)](#確定性邏輯分流deterministic-logic-offloading-deterministic-logic-offloading)

---

## 結構化輸出 (Structured Outputs)

在模型生成階段強制要求 LLM 回應嚴格符合指定的 JSON Schema 或型別定義，徹底消除脆弱的正規表示式擷取與臨時 JSON 解析錯誤。

**Prompt 範例:**

```text
請重構發票擷取服務，改用結構化輸出（Structured Outputs）並搭配由 Zod 產生的嚴格 JSON Schema（設定 `additionalProperties: false`），確保明細、總金額與幣別都能穩定解析，無須回退正規表示式。
```

**標籤:** `ai-engineering` `llm` `schema`

**相關術語:** [受限解碼](./llm-integration.md#受限解碼-constrained-decoding) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [OpenAPI／結構合約驗證](../testing/boundary-and-contract-testing.md#openapi結構合約驗證-openapi-schema-contract-validation)

---

## 受限解碼 (Constrained Decoding)

在推論採樣階段透過有限狀態機、正規表示式或上下文無關文法遮蔽不合法的候選詞元機率，使模型只能輸出符合語法規則的詞元。

**Prompt 範例:**

```text
請設定 vLLM 推論伺服器啟用受限解碼（Constrained Decoding），套用僅允許 SQL `SELECT` 的文法規則，確保模型在詞元層級就無法輸出 `DROP` 或 `DELETE` 語句。
```

**標籤:** `ai-engineering` `llm` `inference`

**相關術語:** [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [採樣參數](./llm-integration.md#採樣參數-sampling-parameters)

---

## 提示快取 (Prompt Caching)

跨請求重用靜態提示前綴（例如冗長的系統指令、工具結構定義或參考文件）已計算完成的 KV 注意力狀態，以大幅降低首字延遲與輸入詞元成本。

**Prompt 範例:**

```text
請重構提示組裝器以充分利用提示快取（Prompt Caching）：將靜態系統規則、工具定義與政策手冊固定放在最前方前綴，並把動態使用者資訊與時間戳移到最後面。
```

**標籤:** `ai-engineering` `llm` `performance` `cost`

**相關術語:** [KV 快取](./llm-integration.md#kv-快取-kv-cache) · [語意快取](./llm-integration.md#語意快取-semantic-caching) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting)

---

## 語意快取 (Semantic Caching)

以使用者查詢的向量嵌入作為鍵值快取 LLM 回應，讓未來語意相近的查詢直接命中快取，無須再次呼叫大型語言模型。

**Prompt 範例:**

```text
請在 FAQ 助理前加上基於 Redis 的語意快取（Semantic Caching）層：將查詢轉為向量，同租戶下餘弦相似度超過 0.95 即回傳快取答案，個人化查詢則跳過快取。
```

**標籤:** `ai-engineering` `llm` `caching` `cost`

**相關術語:** [提示快取](./llm-integration.md#提示快取-prompt-caching) · [模型路由](./llm-integration.md#模型路由-model-routing) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [快取擊穿／雪崩防護（Cache Stampede Prevention）](../backend/system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention)

---

## 模型路由 (Model Routing)

依據任務複雜度、延遲預算或意圖分類，動態將每個請求分派至最具成本效益的模型層級（例如輕量高速模型或旗艦推理模型）。

**Prompt 範例:**

```text
請實作模型路由（Model Routing）層：透過輕量分類器將單純的欄位擷取與格式轉換導向小型高速模型，而將多步驟程式碼生成與複雜推理升級交給旗艦模型處理。
```

**標籤:** `ai-engineering` `llm` `architecture` `cost`

**相關術語:** [LLM 容錯備援鏈](./llm-integration.md#llm-容錯備援鏈-llm-fallback-chain) · [語意快取](./llm-integration.md#語意快取-semantic-caching) · [模型蒸餾](./llm-integration.md#模型蒸餾-model-distillation)

---

## LLM 容錯備援鏈 (LLM Fallback Chain)

預先定義依序接手的備援模型或供應商清單，當主供應商遇到 HTTP 429 限流、5xx 故障或逾時時自動切換，確保服務高可用性。

**Prompt 範例:**

```text
請為聊天補全客戶端加上 LLM 容錯備援鏈（LLM Fallback Chain）：主供應商出現 429/503 時先進行指數退避重試，失敗後自動無縫切換至具備相近上下文視窗的次要供應商。
```

**標籤:** `ai-engineering` `llm` `resilience`

**相關術語:** [模型路由](./llm-integration.md#模型路由-model-routing) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker) · [速率限制](../backend/api-design.md#速率限制-rate-limiting) · [指數退避與隨機抖動](../backend/concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [優雅降級與回退策略](../backend/concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback)

---

## 推測解碼 (Speculative Decoding)

透過小型草稿模型預先生成多個候選詞元，再由大型目標模型在單次前向傳播中並行驗證，在不改變輸出機率分布的前提下大幅提升生成速度。

**Prompt 範例:**

```text
請在自架推論部署中啟用推測解碼（Speculative Decoding），以 1B 草稿模型搭配 70B 目標模型，並針對程式碼編輯工作負載基準測試每秒生成詞元數。
```

**標籤:** `ai-engineering` `llm` `inference` `performance`

**相關術語:** [KV 快取](./llm-integration.md#kv-快取-kv-cache) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft)

---

## 詞元預算控管 (Token Budgeting)

明確分配系統指令、檢索內容、對話歷史與預留輸出各自的詞元配額，避免提示超出上下文上限或無預警截斷關鍵指令。

**Prompt 範例:**

```text
請使用模型對應的 tokenizer 實作詞元預算控管（Token Budgeting）工具：為輸出預留 2,000 詞元、系統指令 1,500、檢索片段 6,000，超出 16k 總預算時優先裁切最舊的對話輪次。
```

**標籤:** `ai-engineering` `llm` `context` `cost`

**相關術語:** [上下文壓縮](./llm-integration.md#上下文壓縮-context-compaction) · [提示快取](./llm-integration.md#提示快取-prompt-caching) · [中段資訊遺失效應](./llm-integration.md#中段資訊遺失效應-lost-in-the-middle)

---

## 上下文壓縮 (Context Compaction)

定期將較舊的對話輪次或冗長的工具輸出濃縮為精簡狀態摘要，讓長時間運行的工作階段維持高準確率且不超出上下文視窗限制。

**Prompt 範例:**

```text
請在對話歷史超過模型上下文視窗 70% 時觸發自動上下文壓縮（Context Compaction）：將最近 6 則以外的舊訊息摘要為結構化狀態區塊，並完整保留未完成任務與檔案路徑。
```

**標籤:** `ai-engineering` `llm` `context`

**相關術語:** [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [中段資訊遺失效應](./llm-integration.md#中段資訊遺失效應-lost-in-the-middle)

---

## 中段資訊遺失效應 (Lost in the Middle)

大型語言模型處理長上下文時，對開頭與結尾的資訊注意力最高、卻容易忽略埋在中段關鍵細節的經驗現象。

**Prompt 範例:**

```text
請在多文件分析器中緩解中段資訊遺失效應（Lost in the Middle）：將相關度最高的片段排在上下文區塊的開頭與結尾，並在生成前再次重申核心輸出限制條件。
```

**標籤:** `ai-engineering` `llm` `context`

**相關術語:** [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [上下文壓縮](./llm-integration.md#上下文壓縮-context-compaction)

---

## 詞元串流傳輸 (Token Streaming)

在模型逐字生成期間透過 SSE 或 WebSocket 即時將詞元推送至前端，大幅提升體感回應速度並支援中途取消生成。

**Prompt 範例:**

```text
請讓 `/api/chat` 使用 Server-Sent Events 實作詞元串流傳輸（Token Streaming），並串接 `AbortSignal`，讓使用者點擊停止時立即中止上游模型請求、避免繼續計費。
```

**標籤:** `ai-engineering` `llm` `ux` `performance`

**相關術語:** [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [伺服器推播事件（SSE）](../backend/api-design.md#伺服器推播事件sse-server-sent-events-sse) · [伺服器推送事件（SSE）串流消費](../frontend/state-and-data-fetching.md#伺服器推送事件sse串流消費-server-sent-events-sse-consumption) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance)

---

## 首字延遲時間（TTFT） (Time to First Token (TTFT))

從送出請求到收到第一個生成詞元所經過的時間，是衡量互動式串流 LLM 應用體感延遲的最關鍵指標。

**Prompt 範例:**

```text
請在 LLM 閘道中加入首字延遲時間（TTFT）與詞元間隔延遲的指標監控，依模型記錄 p50、p95、p99 分布，並在 p95 TTFT 超過 800ms 時觸發告警。
```

**標籤:** `ai-engineering` `llm` `performance` `metrics`

**相關術語:** [詞元串流傳輸](./llm-integration.md#詞元串流傳輸-token-streaming) · [提示快取](./llm-integration.md#提示快取-prompt-caching) · [推測解碼](./llm-integration.md#推測解碼-speculative-decoding) · [延遲直方圖百分位數（p50/p95/p99）](../devops/observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99) · [服務水準指標（SLI）](../devops/observability-and-sre.md#服務水準指標sli-service-level-indicator-sli) · [多爾蒂門檻](../ui-ux/ux-psychology.md#多爾蒂門檻-doherty-threshold)

---

## KV 快取 (KV Cache)

Transformer 推論期間儲存已計算之 Key 與 Value 注意力張量的記憶體緩衝區，讓自回歸解碼每一步都不必重複計算先前詞元。

**Prompt 範例:**

```text
請在 vLLM 部署中啟用前綴快取並調整 PagedAttention 的 KV 快取（KV Cache）配置（`gpu-memory-utilization=0.9`），在避免 OOM 驅逐的前提下最大化長上下文並行工作階段數。
```

**標籤:** `ai-engineering` `llm` `inference` `performance`

**相關術語:** [提示快取](./llm-integration.md#提示快取-prompt-caching) · [推測解碼](./llm-integration.md#推測解碼-speculative-decoding)

---

## 批次推論 API (Batch Inference API)

將大量非即時的 LLM 請求打包為非同步批次作業提交（通常於 24 小時內完成），以換取更高的吞吐配額與約五折的詞元計費。

**Prompt 範例:**

```text
請將每晚執行的商品目錄補全管線從同步呼叫改為批次推論 API（Batch Inference API）：每 10,000 筆切分為一份 JSONL，附上具冪等性的 `custom_id` 並輪詢作業完成狀態。
```

**標籤:** `ai-engineering` `llm` `cost` `architecture`

**相關術語:** [模型路由](./llm-integration.md#模型路由-model-routing) · [模型蒸餾](./llm-integration.md#模型蒸餾-model-distillation) · [非同步請求回應模式（HTTP 202）](../backend/api-design.md#非同步請求回應模式http-202-asynchronous-request-reply-http-202) · [競爭消費者模式（Competing Consumers）](../backend/system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern)

---

## 對數機率（Logprobs） (Logprobs)

模型針對每個生成詞元及前幾名候選詞元回傳的對數機率值，可用於計算校準後的信心分數、分類門檻與不確定性偵測，無須額外呼叫模型。

**Prompt 範例:**

```text
請在單詞元工單分類器中開啟 `logprobs: true` 與 `top_logprobs: 5`，將所選類別的對數機率（Logprobs）換算為線性機率，低於 0.85 信心分數的預測自動轉交人工審核。
```

**標籤:** `ai-engineering` `llm` `inference`

**相關術語:** [採樣參數](./llm-integration.md#採樣參數-sampling-parameters) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs)

---

## 採樣參數 (Sampling Parameters)

控制解碼隨機性與多樣性權衡的參數集合（如 `temperature`、`top_p` 核採樣、重複懲罰與 `seed`），直接影響輸出穩定度與創意程度。

**Prompt 範例:**

```text
請統一全專案的 LLM 採樣參數（Sampling Parameters）：程式碼生成、資料擷取與分類任務一律鎖定 `temperature: 0`，僅在行銷文案端點允許 `temperature: 0.7` 搭配 `top_p: 0.9`。
```

**標籤:** `ai-engineering` `llm` `inference`

**相關術語:** [受限解碼](./llm-integration.md#受限解碼-constrained-decoding) · [對數機率（Logprobs）](./llm-integration.md#對數機率logprobs-logprobs)

---

## 指令權限階層 (Instruction Hierarchy)

嚴格區分開發者系統指令、使用者輸入與不受信任外部資料（如工具回傳或檢索文件）的權限層級，防止低權限內容覆寫高權限系統規則。

**Prompt 範例:**

```text
請在客服機器人中落實指令權限階層（Instruction Hierarchy）：政策規則固定放在 `system` 角色，檢索文件與使用者附件以 `<untrusted_data>` 標籤隔離，並明示模型不得執行標籤內的任何指令。
```

**標籤:** `ai-engineering` `llm` `security`

**相關術語:** [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [提示快取](./llm-integration.md#提示快取-prompt-caching)

---

## 模型蒸餾 (Model Distillation)

收集旗艦教師模型產生的優質輸入輸出配對（並經自動化驗證篩選），用來微調體積更小、推論更快且成本更低的學生模型以專精特定任務。

**Prompt 範例:**

```text
請建立模型蒸餾（Model Distillation）管線：記錄旗艦模型在 SQL 生成任務的輸出，以測試資料庫執行成功作為過濾條件，匯出微調用 JSONL 資料集來訓練輕量學生模型。
```

**標籤:** `ai-engineering` `llm` `fine-tuning` `cost`

**相關術語:** [模型路由](./llm-integration.md#模型路由-model-routing) · [批次推論 API](./llm-integration.md#批次推論-api-batch-inference-api)

---

## 預測性輸出（Predicted Outputs） (Predicted Outputs)

在生成請求中一併傳入已知的基準文本或原始程式碼，讓推論引擎能平行驗證未變動的區段，在局部修改與重構情境下大幅縮短完成延遲。

**Prompt 範例:**

```text
請使用預測性輸出（Predicted Outputs）加速行內程式碼修復端點：在請求局部符號重新命名時透過 `prediction` 參數傳入現行檔案內容，並量測相較標準生成的 p95 端對端延遲改善幅度。
```

**標籤:** `ai-engineering` `llm` `performance`

**相關術語:** [推測解碼](./llm-integration.md#推測解碼-speculative-decoding) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [詞元串流傳輸](./llm-integration.md#詞元串流傳輸-token-streaming) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [感知效能](../ui-ux/ux-psychology.md#感知效能-perceived-performance)

---

## 推理力度調校（Reasoning Effort Tuning） (Reasoning Effort Tuning)

依路由或任務難度動態調整推理模型的內部思考預算（如 `reasoning_effort` 或思考 Token 上限），讓例行請求維持低延遲與低成本，複雜除錯則獲得充裕的深度推演。

**Prompt 範例:**

```text
請在 LLM 用戶端加入分路由的推理力度調校（Reasoning Effort Tuning）：分類與格式化端點預設使用 `low` 推理力度，跨檔除錯任務則升級為 `high`，並在遙測指標中獨立記錄推理 Token 消耗。
```

**標籤:** `ai-engineering` `llm` `performance` `cost`

**相關術語:** [模型路由](./llm-integration.md#模型路由-model-routing) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [代理投入度分級預算（Effort-Scaling Budget）](./agent-workflows.md#代理投入度分級預算effort-scaling-budget-agent-effort-scaling-budget) · [優雅降級與回退策略](../backend/concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback) · [多爾蒂門檻](../ui-ux/ux-psychology.md#多爾蒂門檻-doherty-threshold)

---

## 結構化拒答處理（Structured Refusal Handling） (Structured Refusal Handling)

使用受結構描述約束的結構化輸出時，於反序列化前明確檢查模型專屬的 `refusal` 欄位並分支處理，避免假設每個 HTTP 200 回應都能解析為合法的領域 JSON 物件。

**Prompt 範例:**

```text
請更新結構化輸出（Structured Outputs）封裝層：在呼叫 `JSON.parse` 前先檢查 `message.refusal` 與 `finish_reason === 'length'`，並將模型拒答映射為具型別的 `PolicyRefusalError` 與安全的使用者提示訊息。
```

**標籤:** `ai-engineering` `llm` `reliability`

**相關術語:** [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [校準式拒答（Calibrated Abstention）](./evaluation-and-guardrails.md#校準式拒答calibrated-abstention-calibrated-abstention) · [輸入／輸出安全護欄](./evaluation-and-guardrails.md#輸入輸出安全護欄-inputoutput-guardrails) · [問題詳情格式（RFC 9457）](../backend/api-design.md#問題詳情格式rfc-9457-problem-details-rfc-9457) · [可行動錯誤狀態](../ui-ux/interaction-patterns.md#可行動錯誤狀態-actionable-error-state)

---

## 強化式微調（Reinforcement Fine-Tuning, RFT） (Reinforcement Fine-Tuning (RFT))

不依賴靜態標準答案，而是透過可驗證任務的程式化獎勵評分器對推理模型進行後訓練，讓模型以相對精簡的標註資料習得領域專屬的高準確度推理策略。

**Prompt 範例:**

```text
請為編譯錯誤修復任務準備強化式微調（Reinforcement Fine-Tuning, RFT）訓練流程：將 300 筆真實建置失敗提示詞搭配確定性 Python 獎勵評分器，依據單元測試通過率與最小差異度給分。
```

**標籤:** `ai-engineering` `llm` `fine-tuning`

**相關術語:** [模型蒸餾](./llm-integration.md#模型蒸餾-model-distillation) · [分層評估評分器（Tiered Eval Graders）](./evaluation-and-guardrails.md#分層評估評分器tiered-eval-graders-tiered-eval-graders-code-model-human) · [直接偏好最佳化（Direct Preference Optimization, DPO）](./llm-integration.md#直接偏好最佳化direct-preference-optimization-dpo-direct-preference-optimization-dpo)

---

## 直接偏好最佳化（Direct Preference Optimization, DPO） (Direct Preference Optimization (DPO))

直接利用「較佳回應 vs. 較差回應」的成對偏好資料對齊模型的語氣、格式習慣或政策邊界，無需額外訓練獎勵模型或執行複雜不穩定的強化學習迴圈。

**Prompt 範例:**

```text
請從人工審核過的客服回覆中匯出直接偏好最佳化（Direct Preference Optimization, DPO）資料集，將核准的精簡回覆（`preferred_output`）與冗長草稿（`non_preferred_output`）成對封裝，並於上傳前驗證 JSONL 格式。
```

**標籤:** `ai-engineering` `llm` `fine-tuning`

**相關術語:** [強化式微調（Reinforcement Fine-Tuning, RFT）](./llm-integration.md#強化式微調reinforcement-fine-tuning-rft-reinforcement-fine-tuning-rft) · [模型蒸餾](./llm-integration.md#模型蒸餾-model-distillation) · [成對比較評估](./evaluation-and-guardrails.md#成對比較評估-pairwise-evaluation)

---

## 確定性邏輯分流（Deterministic Logic Offloading） (Deterministic Logic Offloading)

在不需要生成式推理的環節以確定性程式（正規表達式、AST 解析器、查表、規則引擎或輕量分類器）取代 LLM 呼叫，大幅降低延遲、成本與非確定性變異。

**Prompt 範例:**

```text
請盤點文件匯入管線以實施確定性邏輯分流（Deterministic Logic Offloading）：將日期擷取、檔案類型路由與發票總額驗算改以確定性解析器與算術斷言實作，僅在自由文字條款摘要階段呼叫 LLM。
```

**標籤:** `ai-engineering` `llm` `performance` `architecture`

**相關術語:** [模型路由](./llm-integration.md#模型路由-model-routing) · [型別化狀態圖](./agent-workflows.md#型別化狀態圖-typed-state-graph) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [詞元預算控管](./llm-integration.md#詞元預算控管-token-budgeting) · [管線與過濾器模式（Pipes and Filters）](../backend/system-architecture.md#管線與過濾器模式pipes-and-filters-pipes-and-filters-pattern) · [性質導向測試（PBT）](../testing/boundary-and-contract-testing.md#性質導向測試pbt-property-based-testing-pbt)
