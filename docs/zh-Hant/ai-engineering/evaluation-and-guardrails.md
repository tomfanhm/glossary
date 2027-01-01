---
title: "評估、可觀測性與安全護欄"
domain: ai-engineering
topic: evaluation-and-guardrails
lang: zh-Hant
tags:
  - ai-engineering
  - evaluation-and-guardrails
---

[← 返回詞彙表索引](../README.md) · [English](../../en/ai-engineering/evaluation-and-guardrails.md) | **繁體中文** | [日本語](../../ja/ai-engineering/evaluation-and-guardrails.md)

# 評估、可觀測性與安全護欄

> **AI 工程** — 衡量 LLM 與代理品質、追蹤巢狀呼叫鏈、建立發布評估閘道，以及防範提示注入、幻覺與資料外洩的正式環境實務。

## 本頁術語

- [LLM 裁判評估（LLM-as-a-Judge） (LLM-as-a-Judge)](#llm-裁判評估llm-as-a-judge-llm-as-a-judge)
- [黃金評估資料集 (Golden Evaluation Dataset)](#黃金評估資料集-golden-evaluation-dataset)
- [忠實度與依據性評估 (Faithfulness & Groundedness Eval)](#忠實度與依據性評估-faithfulness-groundedness-eval)
- [上下文召回率與精準度 (Context Recall & Precision)](#上下文召回率與精準度-context-recall-precision)
- [成對比較評估 (Pairwise Evaluation)](#成對比較評估-pairwise-evaluation)
- [Pass@k 與 Pass^k 可靠度指標 (Pass@k & Pass^k Reliability)](#passk-與-passk-可靠度指標-passk-passk-reliability)
- [執行軌跡評估 (Trajectory Evaluation)](#執行軌跡評估-trajectory-evaluation)
- [提示注入防禦 (Prompt Injection Defense)](#提示注入防禦-prompt-injection-defense)
- [間接提示注入 (Indirect Prompt Injection)](#間接提示注入-indirect-prompt-injection)
- [輸入／輸出安全護欄 (Input/Output Guardrails)](#輸入輸出安全護欄-inputoutput-guardrails)
- [提示個資遮罩與代幣化 (PII Redaction & Tokenization)](#提示個資遮罩與代幣化-pii-redaction-tokenization)
- [幻覺偵測 (Hallucination Detection)](#幻覺偵測-hallucination-detection)
- [LLM 追蹤與跨度可觀測性 (LLM Tracing & Span Observability)](#llm-追蹤與跨度可觀測性-llm-tracing-span-observability)
- [提示版本控制與註冊庫 (Prompt Versioning & Registry)](#提示版本控制與註冊庫-prompt-versioning-registry)
- [影子評估（Shadow Evaluation） (Shadow Evaluation)](#影子評估shadow-evaluation-shadow-evaluation)
- [自動化紅隊演練 (Automated Red Teaming)](#自動化紅隊演練-automated-red-teaming)
- [評估閘道式 CI/CD (Eval-Gated CI/CD)](#評估閘道式-cicd-eval-gated-cicd)
- [校準式拒答（Calibrated Abstention） (Calibrated Abstention)](#校準式拒答calibrated-abstention-calibrated-abstention)
- [能力評估與回歸評估分流（Capability vs. Regression Evals） (Capability vs. Regression Evals)](#能力評估與回歸評估分流capability-vs-regression-evals-capability-vs-regression-evals)
- [分層評估評分器（Tiered Eval Graders） (Tiered Eval Graders (Code, Model, Human))](#分層評估評分器tiered-eval-graders-tiered-eval-graders-code-model-human)
- [評估驅動開發（Eval-Driven Development） (Eval-Driven Development (EDD))](#評估驅動開發eval-driven-development-eval-driven-development-edd)
- [線上追蹤評估飛輪（Production-Trace Eval Flywheel） (Production-Trace Eval Flywheel)](#線上追蹤評估飛輪production-trace-eval-flywheel-production-trace-eval-flywheel)
- [不當輸出處理防禦（OWASP LLM05） (Improper Output Handling Defense)](#不當輸出處理防禦owasp-llm05-improper-output-handling-defense)
- [評估軌跡審查與評分器校準（Transcript Review） (Eval Transcript Review & Grader Calibration)](#評估軌跡審查與評分器校準transcript-review-eval-transcript-review-grader-calibration)

---

## LLM 裁判評估（LLM-as-a-Judge） (LLM-as-a-Judge)

以校準過的旗艦模型搭配明確評分規準、少樣本錨點與二元或精簡量尺，大規模評分開放式模型輸出，並定期與人工標註核對一致性。

**Prompt 範例:**

```text
請為客服回覆草稿實作 LLM 裁判評估器（LLM-as-a-Judge）：以結構化輸出回傳 `{ reasoning, pass, failure_category }`，採用嚴格的政策合規二元規準，並撰寫腳本對照 50 筆人工標註計算 Cohen's kappa。
```

**標籤:** `ai-engineering` `evaluation` `quality`

**相關術語:** [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [成對比較評估](./evaluation-and-guardrails.md#成對比較評估-pairwise-evaluation) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [測試預言機設計](../testing/reliability-and-test-quality.md#測試預言機設計-test-oracle-design) · [蛻變測試](../testing/boundary-and-contract-testing.md#蛻變測試-metamorphic-testing)

---

## 黃金評估資料集 (Golden Evaluation Dataset)

經過策展並納入版本控制的代表性線上輸入、邊界案例與預期答案或斷言集合，用來在調整提示詞、檢索策略或模型版本時偵測品質退化。

**Prompt 範例:**

```text
請在 `evals/datasets/support-v1.jsonl` 建立版本化的黃金評估資料集（Golden Evaluation Dataset），收錄 60 筆去識別化真實查詢（含邊界案例與無解問題）、預期來源文件 ID 與自動化回歸測試斷言。
```

**標籤:** `ai-engineering` `evaluation` `testing`

**相關術語:** [LLM 裁判評估（LLM-as-a-Judge）](./evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge) · [評估閘道式 CI/CD](./evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [執行軌跡評估](./evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [核准測試](../testing/test-architecture.md#核准測試-approval-testing) · [測試預言機設計](../testing/reliability-and-test-quality.md#測試預言機設計-test-oracle-design)

---

## 忠實度與依據性評估 (Faithfulness & Groundedness Eval)

衡量生成答案中每一項原子陳述有多少比例嚴格由檢索到的上下文所支持，將「生成幻覺」與「檢索漏找」兩種問題清楚區隔。

**Prompt 範例:**

```text
請在 RAG 評估框架中加入忠實度評估（Faithfulness Eval）指標：將每則生成答案拆解為原子陳述並逐一驗證是否受檢索片段支持，平均忠實度低於 0.92 即判定評估失敗。
```

**標籤:** `ai-engineering` `evaluation` `rag`

**相關術語:** [引用溯源錨定](./rag-and-retrieval.md#引用溯源錨定-citation-grounding) · [幻覺偵測](./evaluation-and-guardrails.md#幻覺偵測-hallucination-detection) · [上下文召回率與精準度](./evaluation-and-guardrails.md#上下文召回率與精準度-context-recall-precision)

---

## 上下文召回率與精準度 (Context Recall & Precision)

專為檢索階段設計的指標，分別衡量所有必要證據段落是否都有被找回（召回率）以及相關片段是否排在無關雜訊之前（精準度），讓檢索器得以獨立調校。

**Prompt 範例:**

```text
請將 RAG 基準測試拆分為檢索與生成兩組指標：對照標註片段 ID 計算 Context Recall@10、Context Precision@5 與 MRR，使我們能獨立優化混合檢索與重排序而不受生成提示干擾。
```

**標籤:** `ai-engineering` `evaluation` `rag`

**相關術語:** [忠實度與依據性評估](./evaluation-and-guardrails.md#忠實度與依據性評估-faithfulness-groundedness-eval) · [混合檢索](./rag-and-retrieval.md#混合檢索-hybrid-search) · [交叉編碼器重排序](./rag-and-retrieval.md#交叉編碼器重排序-cross-encoder-reranking)

---

## 成對比較評估 (Pairwise Evaluation)

以盲測方式並排比較兩個候選提示詞或模型的輸出，並透過交換 A/B 呈現順序消除位置偏誤，其一致性遠高於直接給 1 到 5 分的絕對評分。

**Prompt 範例:**

```text
請建立成對比較評估（Pairwise Evaluation）執行器，在 100 筆黃金資料上比對 `prompt_v2` 與 `prompt_v1`：每組對調 A/B 順序各評一次，僅採計兩次一致的勝出結果並輸出含 95% 信賴區間的勝率。
```

**標籤:** `ai-engineering` `evaluation` `quality`

**相關術語:** [LLM 裁判評估（LLM-as-a-Judge）](./evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge) · [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [差分測試](../testing/boundary-and-contract-testing.md#差分測試-differential-testing)

---

## Pass@k 與 Pass^k 可靠度指標 (Pass@k & Pass^k Reliability)

衡量非確定性模型與代理表現的多次試驗指標：`pass@k` 衡量 `k` 次嘗試內至少成功一次的能力上限，`pass^k` 則衡量連續 `k` 次全數成功的線上穩定度。

**Prompt 範例:**

```text
請更新代理基準測試執行器，對每個測試案例獨立執行 5 次試驗並同時回報 `pass@5` 與 `pass^5`，藉此揪出單次抽測看似正常、實則不穩定的工具呼叫提示。
```

**標籤:** `ai-engineering` `evaluation` `agents`

**相關術語:** [執行軌跡評估](./evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [採樣參數](./llm-integration.md#採樣參數-sampling-parameters) · [不穩定測試隔離區](../testing/reliability-and-test-quality.md#不穩定測試隔離區-flaky-test-quarantine) · [不穩定測試重試遮蔽](../testing/failure-modes-and-anti-patterns.md#不穩定測試重試遮蔽-flaky-retry-masking)

---

## 執行軌跡評估 (Trajectory Evaluation)

針對代理完整的執行過程進行評分——驗證呼叫了哪些工具、帶入何種參數、執行先後順序與步數效率——而不只檢查最終的文字回答。

**Prompt 範例:**

```text
請在客服代理測試套件中加入執行軌跡評估（Trajectory Evaluation）斷言：驗證呼叫 `issue_refund` 前必定先執行 `lookup_order`、唯讀查詢絕不觸發寫入工具，且總工具呼叫次數不超過 4 次。
```

**標籤:** `ai-engineering` `evaluation` `agents`

**相關術語:** [Pass@k 與 Pass^k 可靠度指標](./evaluation-and-guardrails.md#passk-與-passk-可靠度指標-passk-passk-reliability) · [LLM 追蹤與跨度可觀測性](./evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [工具呼叫（Tool Calling）](./agent-workflows.md#工具呼叫tool-calling-tool-calling-function-calling) · [模型導向／狀態機測試](../testing/boundary-and-contract-testing.md#模型導向狀態機測試-model-based-state-machine-testing)

---

## 提示注入防禦 (Prompt Injection Defense)

結合權限隔離、最小權限工具設計、結構化分隔符號與確定性輸出／動作驗證的縱深防禦機制，防止不受信任輸入劫持代理行為。

**Prompt 範例:**

```text
請為文件摘要代理強化提示注入防禦（Prompt Injection Defense）：以標籤區塊隔離文件內容、在摘要回合移除工具呼叫權限，並以白名單驗證輸出中的所有網址。
```

**標籤:** `ai-engineering` `security` `guardrails`

**相關術語:** [間接提示注入](./evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection) · [指令權限階層](./llm-integration.md#指令權限階層-instruction-hierarchy) · [輸入／輸出安全護欄](./evaluation-and-guardrails.md#輸入輸出安全護欄-inputoutput-guardrails) · [縱深防禦（Defense in Depth）](../security/hardening-and-supply-chain.md#縱深防禦defense-in-depth-defense-in-depth) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege)

---

## 間接提示注入 (Indirect Prompt Injection)

攻擊者將惡意指令埋藏於代理所檢索的外部資料（如網頁、電子郵件、PDF 或客服工單）中，誘使 LLM 外洩機密或觸發未授權工具呼叫的攻擊手法。

**Prompt 範例:**

```text
請防範郵件分流代理遭受間接提示注入（Indirect Prompt Injection）：將擷取的郵件內文標記為不受信任資料、阻擋可能透過查詢參數外洩資料的 Markdown 圖片渲染，並對所有外發動作強制要求人工審批。
```

**標籤:** `ai-engineering` `security` `rag` `agents`

**相關術語:** [提示注入防禦](./evaluation-and-guardrails.md#提示注入防禦-prompt-injection-defense) · [指令權限階層](./llm-integration.md#指令權限階層-instruction-hierarchy) · [人工介入審批（HITL）](./agent-workflows.md#人工介入審批hitl-human-in-the-loop-hitl-approval) · [情境感知輸出編碼與 HTML 淨化](../security/web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [SSRF 防護與對外連線白名單](../security/web-and-api-defense.md#ssrf-防護與對外連線白名單-ssrf-prevention-egress-allowlisting) · [二階注入（Second-Order Injection）](../security/failure-modes-and-anti-patterns.md#二階注入second-order-injection-second-order-injection)

---

## 輸入／輸出安全護欄 (Input/Output Guardrails)

與主模型並行或在前後執行的低延遲確定性檢查與輕量分類器，用來在回應送達使用者前強制執行主題邊界、政策合規、毒性過濾與格式不變量。

**Prompt 範例:**

```text
請在銀行客服閘道加入非同步輸入／輸出安全護欄（Input/Output Guardrails）：輸入端並行執行高速主題邊界與提示注入分類器，輸出端即時掃描串流片段以攔截未授權投資建議或內部 ID 外洩。
```

**標籤:** `ai-engineering` `guardrails` `safety`

**相關術語:** [提示注入防禦](./evaluation-and-guardrails.md#提示注入防禦-prompt-injection-defense) · [提示個資遮罩與代幣化](./evaluation-and-guardrails.md#提示個資遮罩與代幣化-pii-redaction-tokenization) · [校準式拒答（Calibrated Abstention）](./evaluation-and-guardrails.md#校準式拒答calibrated-abstention-calibrated-abstention)

---

## 提示個資遮罩與代幣化 (PII Redaction & Tokenization)

在將提示送往第三方 LLM API 前，先偵測並以可逆的不透明佔位符（如 `<PERSON_1>`）取代電子郵件、身分證字號、卡號等個人資料，僅於授權範圍內在回應端還原。

**Prompt 範例:**

```text
請在所有外部 LLM 呼叫前插入個資遮罩與代幣化（PII Redaction & Tokenization）中介軟體：偵測並以單次請求代幣（如 `<EMAIL_1>`）替換信箱、電話與稅籍編號，對照表僅存於暫存記憶體且絕不寫入追蹤日誌。
```

**標籤:** `ai-engineering` `security` `guardrails` `privacy`

**相關術語:** [輸入／輸出安全護欄](./evaluation-and-guardrails.md#輸入輸出安全護欄-inputoutput-guardrails) · [LLM 追蹤與跨度可觀測性](./evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [結構化日誌個資與機密遮罩](../security/cryptography-and-secrets.md#結構化日誌個資與機密遮罩-structured-pii-secret-redaction-in-logs) · [應用層欄位級加密（Field-Level Encryption）](../security/cryptography-and-secrets.md#應用層欄位級加密field-level-encryption-application-layer-field-level-encryption)

---

## 幻覺偵測 (Hallucination Detection)

在生成完成後透過自然語言推論（NLI）蘊含模型、來源文件逐句核對或詞元對數機率不確定性，即時標記或攔截缺乏證據支持的虛構陳述。

**Prompt 範例:**

```text
請為病歷摘要端點加上即時幻覺偵測（Hallucination Detection）閘道：以輕量 NLI 蘊含模型將每句生成結果與原始病歷筆記比對，任何矛盾或無根據的陳述皆標記交由醫師覆核。
```

**標籤:** `ai-engineering` `guardrails` `reliability`

**相關術語:** [忠實度與依據性評估](./evaluation-and-guardrails.md#忠實度與依據性評估-faithfulness-groundedness-eval) · [引用溯源錨定](./rag-and-retrieval.md#引用溯源錨定-citation-grounding) · [對數機率（Logprobs）](./llm-integration.md#對數機率logprobs-logprobs)

---

## LLM 追蹤與跨度可觀測性 (LLM Tracing & Span Observability)

輸出相容於 OpenTelemetry 的階層式追蹤資料，完整記錄每次請求的檢索步驟、提示版本、模型參數、工具呼叫、延遲與詞元成本，方便工程師除錯並從線上流量挑選評估案例。

**Prompt 範例:**

```text
請以 OpenTelemetry GenAI 語意慣例為 RAG 與代理管線加入 LLM 追蹤與跨度可觀測性（LLM Tracing & Span Observability），匯出至 Langfuse 或 Phoenix，記錄檢索、重排序、模型呼叫、工具執行、提示版本與美元成本。
```

**標籤:** `ai-engineering` `observability` `operations`

**相關術語:** [執行軌跡評估](./evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [首字延遲時間（TTFT）](./llm-integration.md#首字延遲時間ttft-time-to-first-token-ttft) · [提示個資遮罩與代幣化](./evaluation-and-guardrails.md#提示個資遮罩與代幣化-pii-redaction-tokenization) · [OpenTelemetry（OTel）遙測埋點](../devops/observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [分散式追蹤](../devops/observability-and-sre.md#分散式追蹤-distributed-tracing) · [關聯 ID 傳遞](../devops/observability-and-sre.md#關聯-id-傳遞-correlation-id-propagation)

---

## 提示版本控制與註冊庫 (Prompt Versioning & Registry)

將提示範本、模型識別碼與採樣設定儲存為具型別變數結構與環境標籤（如 `staging`、`production`）的不可變版本製品，讓每次修改皆可稽核、比對差異並即時回滾。

**Prompt 範例:**

```text
請將寫死在程式碼中的系統提示抽離至型別化提示註冊庫（`prompts/<name>/v<n>.yaml`），加入 Zod 變數驗證、於每筆追蹤記錄不可變雜湊值，並支援以單一設定旗標即時回滾版本。
```

**標籤:** `ai-engineering` `operations` `governance`

**相關術語:** [評估閘道式 CI/CD](./evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [LLM 追蹤與跨度可觀測性](./evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [影子評估（Shadow Evaluation）](./evaluation-and-guardrails.md#影子評估shadow-evaluation-shadow-evaluation) · [GitOps](../devops/deployment-and-release.md#gitops)

---

## 影子評估（Shadow Evaluation） (Shadow Evaluation)

將抽樣比例的線上真實請求非同步重播至候選模型或新版提示，且不將候選結果回傳給使用者，安全比較真實流量下的延遲、成本、格式合法性與評分表現。

**Prompt 範例:**

```text
請在 LLM 閘道加入非同步影子評估（Shadow Evaluation）模式：於背景工作程式中將 5% 線上請求鏡像至候選小型模型，記錄延遲、成本差異與裁判評分對比，且完全不影響使用者回應。
```

**標籤:** `ai-engineering` `evaluation` `operations`

**相關術語:** [成對比較評估](./evaluation-and-guardrails.md#成對比較評估-pairwise-evaluation) · [提示版本控制與註冊庫](./evaluation-and-guardrails.md#提示版本控制與註冊庫-prompt-versioning-registry) · [模型路由](./llm-integration.md#模型路由-model-routing) · [流量鏡像（影子流量）](../devops/deployment-and-release.md#流量鏡像影子流量-traffic-shadowing) · [金絲雀發佈](../devops/deployment-and-release.md#金絲雀發佈-canary-release)

---

## 自動化紅隊演練 (Automated Red Teaming)

持續以對抗式攻擊測試套件（涵蓋越獄、系統提示套出、間接注入、個資外洩與工具濫用）探測 AI 應用，在真正遭受攻擊前主動揪出安全弱點。

**Prompt 範例:**

```text
請在發布前流程整合自動化紅隊演練（Automated Red Teaming，如 Promptfoo redteam），針對系統提示套出、未授權退款呼叫與跨租戶資料外洩產生多輪對抗探針，只要攻擊成功率大於 0% 即阻斷發布。
```

**標籤:** `ai-engineering` `security` `evaluation`

**相關術語:** [提示注入防禦](./evaluation-and-guardrails.md#提示注入防禦-prompt-injection-defense) · [間接提示注入](./evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection) · [輸入／輸出安全護欄](./evaluation-and-guardrails.md#輸入輸出安全護欄-inputoutput-guardrails) · [STRIDE 威脅建模（Threat Modeling）](../security/hardening-and-supply-chain.md#stride-威脅建模threat-modeling-stride-threat-modeling) · [SAST 與 DAST 安全品質關卡](../security/hardening-and-supply-chain.md#sast-與-dast-安全品質關卡-sast-dast-security-gates)

---

## 評估閘道式 CI/CD (Eval-Gated CI/CD)

每當提示詞、檢索設定、工具結構描述或模型版本異動時，於 Pull Request 自動執行離線評估，若準確率、忠實度或延遲退化超出容忍值即阻擋合併。

**Prompt 範例:**

```text
請建立評估閘道式 CI/CD（Eval-Gated CI/CD）GitHub Actions 工作流：只要 `prompts/**` 或 `src/rag/**` 有異動便執行黃金資料集評估、在 PR 留言貼出指標差異表，若忠實度或 JSON 結構通過率下降超過 2% 即判定失敗。
```

**標籤:** `ai-engineering` `evaluation` `operations`

**相關術語:** [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [提示版本控制與註冊庫](./evaluation-and-guardrails.md#提示版本控制與註冊庫-prompt-versioning-registry) · [忠實度與依據性評估](./evaluation-and-guardrails.md#忠實度與依據性評估-faithfulness-groundedness-eval) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates) · [部署環境核准閘道](../devops/ci-cd-pipelines.md#部署環境核准閘道-deployment-environment-approval-gate) · [回歸測試護欄](../testing/reliability-and-test-quality.md#回歸測試護欄-regression-test-guard)

---

## 校準式拒答（Calibrated Abstention） (Calibrated Abstention)

明確指示模型並搭配門檻與評估機制，在檢索上下文為空、互相矛盾或信心不足時拒絕臆測，改回傳結構化的「證據不足」回應而非編造看似合理的答案。

**Prompt 範例:**

```text
請在法遵問答機器人中實作校準式拒答（Calibrated Abstention）：若重排序最高分低於 0.30 或模型無法引用支持條文，則回傳 `{ status: 'abstain', reason, suggested_escalation }`，並在評估套件中追蹤拒答的精準度與召回率。
```

**標籤:** `ai-engineering` `guardrails` `reliability`

**相關術語:** [忠實度與依據性評估](./evaluation-and-guardrails.md#忠實度與依據性評估-faithfulness-groundedness-eval) · [幻覺偵測](./evaluation-and-guardrails.md#幻覺偵測-hallucination-detection) · [對數機率（Logprobs）](./llm-integration.md#對數機率logprobs-logprobs) · [部分失敗與降級狀態介面](../ui-ux/failure-modes-and-anti-patterns.md#部分失敗與降級狀態介面-partial-failure-degraded-state-ui)

---

## 能力評估與回歸評估分流（Capability vs. Regression Evals） (Capability vs. Regression Evals)

將評估套件拆分為探索上限的能力評估（初期通過率較低、用來引導改進）與守護底線的回歸評估（要求接近 100% 通過以阻擋退化），並在能力題穩定達標後升級納入回歸套件。

**Prompt 範例:**

```text
請將寫碼代理的評估套件拆分為 `evals/regression/`（CI 必須維持 >=98% 通過率）與 `evals/capability/`（追蹤跨檔重構等進階題），並撰寫腳本將連續三次達到 95% pass@1 的題目升級至回歸套件。
```

**標籤:** `ai-engineering` `evaluation` `testing`

**相關術語:** [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [評估閘道式 CI/CD](./evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [Pass@k 與 Pass^k 可靠度指標](./evaluation-and-guardrails.md#passk-與-passk-可靠度指標-passk-passk-reliability) · [評估驅動開發（Eval-Driven Development）](./evaluation-and-guardrails.md#評估驅動開發eval-driven-development-eval-driven-development-edd) · [回歸測試護欄](../testing/reliability-and-test-quality.md#回歸測試護欄-regression-test-guard) · [門檻測試（品質閘門）](../testing/reliability-and-test-quality.md#門檻測試品質閘門-threshold-test)

---

## 分層評估評分器（Tiered Eval Graders） (Tiered Eval Graders (Code, Model, Human))

優先執行快速且確定性的程式碼評分器（單元測試、結構與狀態斷言），其次以準則導向的模型評分器評估開放式語意品質，並輔以定期人工抽檢校準自動評分器。

**Prompt 範例:**

```text
請為 SQL 代理實作分層評估評分器（Tiered Eval Graders）：先跑確定性的查詢執行與結果集比對檢查，僅針對通過的查詢呼叫準則式 LLM 裁判評估說明清晰度，並每週抽樣 5% 交由人工校準。
```

**標籤:** `ai-engineering` `evaluation` `reliability`

**相關術語:** [LLM 裁判評估（LLM-as-a-Judge）](./evaluation-and-guardrails.md#llm-裁判評估llm-as-a-judge-llm-as-a-judge) · [執行軌跡評估](./evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [LLM 裁判評估偏差（位置、冗長與自我偏好）](./failure-modes-and-anti-patterns.md#llm-裁判評估偏差位置冗長與自我偏好-llm-judge-biases-position-verbosity-self-preference) · [評估軌跡審查與評分器校準（Transcript Review）](./evaluation-and-guardrails.md#評估軌跡審查與評分器校準transcript-review-eval-transcript-review-grader-calibration) · [測試預言機設計](../testing/reliability-and-test-quality.md#測試預言機設計-test-oracle-design) · [測試獎盃模型](../testing/test-architecture.md#測試獎盃模型-testing-trophy)

---

## 評估驅動開發（Eval-Driven Development） (Eval-Driven Development (EDD))

在修改提示詞、工具定義或切換模型之前，先建立貼合任務的評估資料集、評分標準與基線指標，讓每次迭代都以可量化的評估增益作為上線依據，而非憑感覺抽測。

**Prompt 範例:**

```text
在改寫工單分派提示詞前，請採用評估驅動開發（Eval-Driven Development）：先建立涵蓋模糊意圖的 50 筆標註 JSONL 基準集、記錄目前基線 F1 與延遲，並以超越基線作為後續提示詞與模型調整的合併條件。
```

**標籤:** `ai-engineering` `evaluation` `workflows`

**相關術語:** [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [評估閘道式 CI/CD](./evaluation-and-guardrails.md#評估閘道式-cicd-eval-gated-cicd) · [能力評估與回歸評估分流（Capability vs. Regression Evals）](./evaluation-and-guardrails.md#能力評估與回歸評估分流capability-vs-regression-evals-capability-vs-regression-evals) · [提示版本控制與註冊庫](./evaluation-and-guardrails.md#提示版本控制與註冊庫-prompt-versioning-registry) · [實例化規格（測試即資料）](../testing/boundary-and-contract-testing.md#實例化規格測試即資料-specification-by-example-tests-as-data) · [回歸測試護欄](../testing/reliability-and-test-quality.md#回歸測試護欄-regression-test-guard) · [左移管線品質閘道](../devops/ci-cd-pipelines.md#左移管線品質閘道-shift-left-pipeline-quality-gates)

---

## 線上追蹤評估飛輪（Production-Trace Eval Flywheel） (Production-Trace Eval Flywheel)

持續蒐集正式環境中失敗、獲負評或邊界情境的 LLM 追蹤紀錄，經去識別化與預期結果標註後納入回歸評估套件，使真實失誤永久轉化為防護網。

**Prompt 範例:**

```text
請建立線上追蹤評估飛輪（Production-Trace Eval Flywheel）排程：從 OpenTelemetry 匯出帶有負評或工具錯誤的追蹤紀錄、自動遮罩個資、轉為黃金測試案例草稿，並每週開立 PR 將審核通過的案例併入 `evals/regression.jsonl`。
```

**標籤:** `ai-engineering` `evaluation` `observability`

**相關術語:** [LLM 追蹤與跨度可觀測性](./evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [提示個資遮罩與代幣化](./evaluation-and-guardrails.md#提示個資遮罩與代幣化-pii-redaction-tokenization) · [黃金評估資料集](./evaluation-and-guardrails.md#黃金評估資料集-golden-evaluation-dataset) · [能力評估與回歸評估分流（Capability vs. Regression Evals）](./evaluation-and-guardrails.md#能力評估與回歸評估分流capability-vs-regression-evals-capability-vs-regression-evals) · [分散式追蹤](../devops/observability-and-sre.md#分散式追蹤-distributed-tracing) · [OpenTelemetry（OTel）遙測埋點](../devops/observability-and-sre.md#opentelemetryotel遙測埋點-opentelemetry-otel-instrumentation) · [回歸測試護欄](../testing/reliability-and-test-quality.md#回歸測試護欄-regression-test-guard)

---

## 不當輸出處理防禦（OWASP LLM05） (Improper Output Handling Defense)

將所有 LLM 生成內容一律視為不可信輸入，在渲染至瀏覽器或傳入資料庫、命令列與下游 API 前，強制執行情境感知編碼消毒、嚴格結構驗證與參數化查詢。

**Prompt 範例:**

```text
請強化 AI 報表渲染器以防範 OWASP LLM05 不當輸出處理（Improper Output Handling）：使用 DOMPurify 淨化 LLM Markdown 並封鎖原始 HTML 與 `javascript:` 連結、以嚴格 Zod 結構驗證圖表設定，且嚴禁將模型輸出直接拼接進 SQL 或 `eval`。
```

**標籤:** `ai-engineering` `security` `guardrails`

**相關術語:** [輸入／輸出安全護欄](./evaluation-and-guardrails.md#輸入輸出安全護欄-inputoutput-guardrails) · [間接提示注入](./evaluation-and-guardrails.md#間接提示注入-indirect-prompt-injection) · [結構化輸出](./llm-integration.md#結構化輸出-structured-outputs) · [工具執行沙箱隔離](./agent-workflows.md#工具執行沙箱隔離-tool-execution-sandboxing) · [情境感知輸出編碼與 HTML 淨化](../security/web-and-api-defense.md#情境感知輸出編碼與-html-淨化-context-aware-output-encoding-html-sanitization) · [參數化查詢與 SQL 注入防禦](../security/web-and-api-defense.md#參數化查詢與-sql-注入防禦-parameterized-queries-sql-injection-defense) · [作業系統指令注入與參數注入](../security/failure-modes-and-anti-patterns.md#作業系統指令注入與參數注入-os-command-injection-argument-injection) · [防範 DOM XSS 的 Trusted Types API](../security/web-and-api-defense.md#防範-dom-xss-的-trusted-types-api-trusted-types-api-for-dom-xss-prevention)

---

## 評估軌跡審查與評分器校準（Transcript Review） (Eval Transcript Review & Grader Calibration)

定期將代理完整的多輪執行軌跡與評分器判定並列檢視，揪出被整體通過率掩蓋的評分準則漏洞、獎勵駭客行為、環境異常與隱性失效模式。

**Prompt 範例:**

```text
請新增評估軌跡審查（Transcript Review）CLI 指令，將所有失敗與邊界案例的完整工具呼叫紀錄、最終狀態差異與評分理由匯出成精簡 Markdown 報告，方便工程師在採信分數變化前稽核評分器準確度。
```

**標籤:** `ai-engineering` `evaluation` `observability`

**相關術語:** [執行軌跡評估](./evaluation-and-guardrails.md#執行軌跡評估-trajectory-evaluation) · [分層評估評分器（Tiered Eval Graders）](./evaluation-and-guardrails.md#分層評估評分器tiered-eval-graders-tiered-eval-graders-code-model-human) · [LLM 裁判評估偏差（位置、冗長與自我偏好）](./failure-modes-and-anti-patterns.md#llm-裁判評估偏差位置冗長與自我偏好-llm-judge-biases-position-verbosity-self-preference) · [LLM 追蹤與跨度可觀測性](./evaluation-and-guardrails.md#llm-追蹤與跨度可觀測性-llm-tracing-span-observability) · [測試預言機設計](../testing/reliability-and-test-quality.md#測試預言機設計-test-oracle-design) · [核准測試](../testing/test-architecture.md#核准測試-approval-testing)
