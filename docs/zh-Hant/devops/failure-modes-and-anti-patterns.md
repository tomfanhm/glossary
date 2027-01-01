---
title: "DevOps 失效模式、邊界條件與反模式"
domain: devops
topic: failure-modes-and-anti-patterns
lang: zh-Hant
tags:
  - devops
  - failure-modes-and-anti-patterns
---

[← 返回詞彙表索引](../README.md) · [English](../../en/devops/failure-modes-and-anti-patterns.md) | **繁體中文** | [日本語](../../ja/devops/failure-modes-and-anti-patterns.md)

# DevOps 失效模式、邊界條件與反模式

> **DevOps 與維運** — 容易引發正式環境中斷的隱蔽失效模式、Kubernetes 執行期陷阱、基礎設施反模式與 CI/CD 邊界條件。

## 本頁術語

- [CFS CPU 節流效應 (CFS CPU Throttling)](#cfs-cpu-節流效應-cfs-cpu-throttling)
- [OOMKill（退出碼 137）與記憶體上限震盪 (OOMKill (Exit Code 137) & Memory Limit Thrashing)](#oomkill退出碼-137與記憶體上限震盪-oomkill-exit-code-137-memory-limit-thrashing)
- [PID 1 訊號處理與殭屍行程回收 (PID 1 Signal Handling & Zombie Process Reaping)](#pid-1-訊號處理與殭屍行程回收-pid-1-signal-handling-zombie-process-reaping)
- [Pod 終止與端點摘除競爭條件 (Pod Termination & Endpoint Drain Race Condition)](#pod-終止與端點摘除競爭條件-pod-termination-endpoint-drain-race-condition)
- [存活探針死亡螺旋（反模式） (Liveness Probe Death Spiral (Anti-Pattern))](#存活探針死亡螺旋反模式-liveness-probe-death-spiral-anti-pattern)
- [Conntrack 連線追蹤耗盡與 `ndots:5` DNS 放大效應 (Conntrack Exhaustion & `ndots:5` DNS Amplification)](#conntrack-連線追蹤耗盡與-ndots5-dns-放大效應-conntrack-exhaustion-ndots5-dns-amplification)
- [亞穩態失效與重試放大風暴 (Metastable Failure & Retry Amplification)](#亞穩態失效與重試放大風暴-metastable-failure-retry-amplification)
- [灰色故障（局部與非對稱劣化） (Grey Failure (Partial / Asymmetric Degradation))](#灰色故障局部與非對稱劣化-grey-failure-partial-asymmetric-degradation)
- [告警疲勞與告警抖動（反模式） (Alert Fatigue & Flapping Alerts (Anti-Pattern))](#告警疲勞與告警抖動反模式-alert-fatigue-flapping-alerts-anti-pattern)
- [自動擴縮容驚群與冷啟動震盪 (Autoscaler Thundering Herd & Cold-Start Oscillation)](#自動擴縮容驚群與冷啟動震盪-autoscaler-thundering-herd-cold-start-oscillation)
- [PodDisruptionBudget（PDB）驅逐死鎖 (PodDisruptionBudget (PDB) Drain Deadlock)](#poddisruptionbudgetpdb驅逐死鎖-poddisruptionbudget-pdb-drain-deadlock)
- [雪花伺服器與組態漂移（反模式） (Snowflake Server & Configuration Drift (Anti-Pattern))](#雪花伺服器與組態漂移反模式-snowflake-server-configuration-drift-anti-pattern)
- [單體式 IaC 狀態檔爆炸半徑（反模式） (Monolithic IaC State Blast Radius (Anti-Pattern))](#單體式-iac-狀態檔爆炸半徑反模式-monolithic-iac-state-blast-radius-anti-pattern)
- [功能旗標技術債與組合爆炸（反模式） (Feature Flag Debt & Combinatorial Explosion (Anti-Pattern))](#功能旗標技術債與組合爆炸反模式-feature-flag-debt-combinatorial-explosion-anti-pattern)
- [不可向後相容的回滾（結構與版本偏移） (Non-Backward-Compatible Rollback (Schema & Version Skew))](#不可向後相容的回滾結構與版本偏移-non-backward-compatible-rollback-schema-version-skew)
- [可變標籤漂移（`:latest` 反模式） (Mutable Tag Drift (`:latest` Anti-Pattern))](#可變標籤漂移latest-反模式-mutable-tag-drift-latest-anti-pattern)
- [CI 建置快取投毒與跨分支汙染 (CI Build Cache Poisoning & Cross-Branch Contamination)](#ci-建置快取投毒與跨分支汙染-ci-build-cache-poisoning-cross-branch-contamination)
- [時鐘偏移與憑證靜默過期懸崖 (Clock Skew & Silent Certificate Expiry Cliff)](#時鐘偏移與憑證靜默過期懸崖-clock-skew-silent-certificate-expiry-cliff)
- [級聯過載故障（骨牌式崩潰） (Cascading Overload Failure (Domino Collapse))](#級聯過載故障骨牌式崩潰-cascading-overload-failure-domino-collapse)
- [黏性工作階段與本機磁碟狀態耦合（反模式） (Sticky-Session & Local-Disk State Coupling (Anti-Pattern))](#黏性工作階段與本機磁碟狀態耦合反模式-sticky-session-local-disk-state-coupling-anti-pattern)
- [緩慢啟動與不可拋棄行程反模式 (Slow Startup & Non-Disposable Process Anti-Pattern)](#緩慢啟動與不可拋棄行程反模式-slow-startup-non-disposable-process-anti-pattern)
- [全網格連線數爆炸（`M × N` 擴展瓶頸） (Full-Mesh Connection Explosion (`M × N` Scaling Wall))](#全網格連線數爆炸m-n-擴展瓶頸-full-mesh-connection-explosion-m-n-scaling-wall)

---

## CFS CPU 節流效應 (CFS CPU Throttling)

當 Kubernetes 容器的 `limits.cpu` 設定過緊時，Linux CFS 排程器會在 100ms 配額用盡後強制暫停所有執行緒，即使宿主節點仍有閒置 CPU，仍會導致嚴重的 p99 長尾延遲飆升。

**Prompt 範例:**

```text
請稽核我們的 Kubernetes Deployment 是否存在 CFS CPU 節流（CFS CPU Throttling）：對延遲敏感的 Node.js 與 Go 服務保留精確的 `requests.cpu` 並移除過緊的 `limits.cpu`，同時新增 Prometheus 告警監控 `container_cpu_cfs_throttled_periods_total` 比例超過 25%。
```

**標籤:** `devops` `kubernetes` `containers` `performance` `failure-mode`

**相關術語:** [資源請求與上限](./containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [延遲直方圖百分位數（p50/p95/p99）](./observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99) · [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [USE 監控方法論（使用率、飽和度、錯誤）](./observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [事件迴圈飢餓與非同步執行緒阻塞](../backend/concurrency-resilience.md#事件迴圈飢餓與非同步執行緒阻塞-event-loop-starvation-blocking-async-threads) · [壓力與崩潰點測試](../testing/reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing)

---

## OOMKill（退出碼 137）與記憶體上限震盪 (OOMKill (Exit Code 137) & Memory Limit Thrashing)

當容器的 cgroup 記憶體用量（包含未感知容器上限的執行期堆積）超過 `limits.memory` 時，Linux 核心會直接以 `SIGKILL`（退出碼 137）強制終止行程，跳過優雅停機並中斷處理中的請求。

**Prompt 範例:**

```text
請消除 Go 與 Node.js Pod 的 OOMKill（退出碼 137）重啟循環：透過 Kubernetes Downward API 將 `GOMEMLIMIT` 設為 `limits.memory` 的 80%，為 Node.js 設定 `--max-old-space-size`，並針對 `OOMKilled` 終止原因建立告警。
```

**標籤:** `devops` `kubernetes` `containers` `reliability` `failure-mode`

**相關術語:** [資源請求與上限](./containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [存活探針](./containers-and-orchestration.md#存活探針-liveness-probe) · [記憶體與資源洩漏測試](../testing/reliability-and-test-quality.md#記憶體與資源洩漏測試-memory-resource-leak-testing) · [無界回應集合與負載放大](../backend/api-design.md#無界回應集合與負載放大-unbounded-collection-payload-amplification)

---

## PID 1 訊號處理與殭屍行程回收 (PID 1 Signal Handling & Zombie Process Reaping)

將應用程式或 Shell 包裝指令直接作為容器 PID 1 執行時，會導致 `SIGTERM` 被靜默忽略（拖滿 30 秒才被 `SIGKILL` 強殺），且無法回收孤兒行程，最終耗盡宿主機的 PID 資源表。

**Prompt 範例:**

```text
請修正 Dockerfile 中的 PID 1 訊號處理與殭屍行程回收問題：將 shell 格式的 `CMD npm start` 改為 exec 格式搭配 `ENTRYPOINT ["/sbin/tini", "--", "node", "dist/server.js"]`，確保 `SIGTERM` 能立即傳遞至 Node.js 並正常回收子行程。
```

**標籤:** `devops` `containers` `docker` `linux` `failure-mode`

**相關術語:** [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [零停機部署](./deployment-and-release.md#零停機部署-zero-downtime-deployment) · [多階段 Docker 建置](./containers-and-orchestration.md#多階段-docker-建置-multi-stage-docker-build) · [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user)

---

## Pod 終止與端點摘除競爭條件 (Pod Termination & Endpoint Drain Race Condition)

在 Kubernetes 終止 Pod 時，`SIGTERM` 會與非同步的 `EndpointSlice`、kube-proxy 及 Ingress 路由更新同時發生，若未透過 `preStop` 延遲緩衝，處理中的請求會打到已關閉的連線埠而回傳 502/503。

**Prompt 範例:**

```text
請修正 Pod 終止與端點摘除競爭條件（Pod Termination & Endpoint Drain Race Condition）以消除滾動更新期間的 502 錯誤：新增延遲 10 秒的 `lifecycle.preStop` 掛鉤、將 `terminationGracePeriodSeconds` 設為 45 秒，並確保在 `preStop` 結束後才關閉伺服器。
```

**標籤:** `devops` `kubernetes` `deployment` `zero-downtime` `failure-mode`

**相關術語:** [零停機部署](./deployment-and-release.md#零停機部署-zero-downtime-deployment) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [滾動更新](./deployment-and-release.md#滾動更新-rolling-update)

---

## 存活探針死亡螺旋（反模式） (Liveness Probe Death Spiral (Anti-Pattern))

將 Kubernetes `livenessProbe` 綁定到 PostgreSQL 或 Redis 等下游相依服務的健康檢查，會讓下游短暫抖動時觸發所有健康 Pod 同時重啟，把局部異常放大為全叢集雪崩中斷。

**Prompt 範例:**

```text
請重構健康檢查端點以避免存活探針死亡螺旋（Liveness Probe Death Spiral）：讓 `/healthz`（liveness）只檢查行程內事件迴圈且完全不做外部 I/O，並將資料庫與 Redis 連線檢查嚴格移至附帶短逾時的 `/readyz`（readiness）。
```

**標籤:** `devops` `kubernetes` `reliability` `anti-pattern`

**相關術語:** [存活探針](./containers-and-orchestration.md#存活探針-liveness-probe) · [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [優雅降級與回退策略](../backend/concurrency-resilience.md#優雅降級與回退策略-graceful-degradation-fallback) · [連線池耗盡與巢狀借用死鎖](../backend/database-modeling.md#連線池耗盡與巢狀借用死鎖-connection-pool-exhaustion-nested-checkout-deadlock)

---

## Conntrack 連線追蹤耗盡與 `ndots:5` DNS 放大效應 (Conntrack Exhaustion & `ndots:5` DNS Amplification)

Kubernetes 預設的 `/etc/resolv.conf` `ndots:5` 會把每次外部網域查詢放大為四次以上的搜尋網域 UDP 查詢，導致 CoreDNS 過載並耗盡 Linux `nf_conntrack` 追蹤表，引發間歇性 5 秒 DNS 逾時。

**Prompt 範例:**

```text
請針對高 QPS API Deployment 緩解 Conntrack 耗盡與 `ndots:5` DNS 放大效應：在 `dnsConfig.options` 設定 `ndots:2` 與 `single-request-reopen`，為外部 API 網域加上尾端句點 FQDN，並建立 `node_nf_conntrack_entries` 飽和度告警。
```

**標籤:** `devops` `kubernetes` `networking` `performance` `failure-mode`

**相關術語:** [Kubernetes 網路原則](./containers-and-orchestration.md#kubernetes-網路原則-kubernetes-networkpolicy) · [延遲直方圖百分位數（p50/p95/p99）](./observability-and-sre.md#延遲直方圖百分位數p50p95p99-latency-histogram-percentiles-p50p95p99) · [USE 監控方法論（使用率、飽和度、錯誤）](./observability-and-sre.md#use-監控方法論使用率飽和度錯誤-use-method-utilization-saturation-errors) · [四大黃金訊號](./observability-and-sre.md#四大黃金訊號-four-golden-signals) · [隊頭阻塞（Head-of-Line Blocking）](../backend/concurrency-resilience.md#隊頭阻塞head-of-line-blocking-head-of-line-hol-blocking)

---

## 亞穩態失效與重試放大風暴 (Metastable Failure & Retry Amplification)

系統在遭遇短暫觸發事件（如快取失效或瞬間延遲飆升）後陷入自我維持的劣化狀態，因重試風暴、佇列堆積或執行緒池耗盡，即使原始故障已排除仍無法自行恢復。

**Prompt 範例:**

```text
請強化結帳閘道以防範亞穩態失效與重試放大（Metastable Failure & Retry Amplification）：為用戶端設定 10% 重試預算上限、停用非冪等 POST 的自動重試、在 p99 延遲超過 500ms 時啟動自適應負載卸載，並補上打破惡性循環的緊急降載維運手冊。
```

**標籤:** `devops` `sre` `resilience` `distributed-systems` `failure-mode`

**相關術語:** [重試預算（Retry Budget）](../backend/concurrency-resilience.md#重試預算retry-budget-retry-budget) · [指數退避與隨機抖動](../backend/concurrency-resilience.md#指數退避與隨機抖動-exponential-backoff-with-jitter) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [混沌工程](./observability-and-sre.md#混沌工程-chaos-engineering) · [連線池耗盡與巢狀借用死鎖](../backend/database-modeling.md#連線池耗盡與巢狀借用死鎖-connection-pool-exhaustion-nested-checkout-deadlock) · [無界代理扇出與成本暴衝](../ai-engineering/failure-modes-and-anti-patterns.md#無界代理扇出與成本暴衝-unbounded-agentic-fan-out-token-cost-explosion)

---

## 灰色故障（局部與非對稱劣化） (Grey Failure (Partial / Asymmetric Degradation))

隱蔽且非對稱的系統劣化（如單一可用區異常、單張網卡掉包或磁碟變慢），控制面的健康檢查依然顯示綠燈，但部分真實使用者卻持續遭遇錯誤或逾時。

**Prompt 範例:**

```text
請為多可用區服務建立灰色故障（Grey Failure）偵測機制：依 `availability_zone` 與 `node_name` 切分可用性與 p99 延遲 SLI，當單一 AZ 錯誤率高於其他 AZ 超過 3 倍時觸發告警，並撰寫單一 AZ 流量撤離手冊。
```

**標籤:** `devops` `sre` `observability` `resilience` `failure-mode`

**相關術語:** [合成監控（主動撥測）](./observability-and-sre.md#合成監控主動撥測-synthetic-monitoring) · [服務水準指標（SLI）](./observability-and-sre.md#服務水準指標sli-service-level-indicator-sli) · [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [混沌工程](./observability-and-sre.md#混沌工程-chaos-engineering) · [腦裂與過期主節點寫入](../backend/concurrency-resilience.md#腦裂與過期主節點寫入-split-brain-stale-leader-writes)

---

## 告警疲勞與告警抖動（反模式） (Alert Fatigue & Flapping Alerts (Anti-Pattern))

針對短暫 CPU 尖峰等高雜訊原因指標直接呼叫值班人員，且缺乏持續時間（`for`）或遲滯區間設定，導致告警反覆觸發與解除，使值班工程師麻痺並漏接真正重大事故。

**Prompt 範例:**

```text
請稽核 Prometheus Alertmanager 規則以消除告警疲勞與告警抖動（Alert Fatigue & Flapping Alerts）：將高雜訊的 CPU/記憶體呼叫改為症狀導向的 SLO 燃燒率告警，加上 `for: 5m` 與 `keep_firing_for: 10m` 遲滯設定，並配置抑制規則避免上游中斷引發下游告警風暴。
```

**標籤:** `devops` `sre` `observability` `alerting` `anti-pattern`

**相關術語:** [多視窗燃燒率告警](./observability-and-sre.md#多視窗燃燒率告警-multi-window-burn-rate-alerting) · [服務水準目標（SLO）](./observability-and-sre.md#服務水準目標slo-service-level-objective-slo) · [可執行事故手冊自動化](./observability-and-sre.md#可執行事故手冊自動化-actionable-runbook-automation) · [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert) · [通知與吐司訊息疲勞](../ui-ux/failure-modes-and-anti-patterns.md#通知與吐司訊息疲勞-notification-toast-fatigue)

---

## 自動擴縮容驚群與冷啟動震盪 (Autoscaler Thundering Herd & Cold-Start Oscillation)

在部署或流量突增後，自動擴縮容頻繁抖動或大量新 Pod 同步冷啟動，瞬間同時衝擊共用資料庫與快取，反而拉高延遲並誘發下一波擴容震盪。

**Prompt 範例:**

```text
請調整 HPA 設定以防止自動擴縮容驚群與冷啟動震盪（Autoscaler Thundering Herd & Cold-Start Oscillation）：將 `behavior.scaleDown.stabilizationWindowSeconds` 設為 300 秒、限制 `scaleUp` 每分鐘最多擴增 25%、啟用 30 秒慢啟動流量爬坡，並為啟動快取預熱加入隨機抖動。
```

**標籤:** `devops` `kubernetes` `scaling` `performance` `failure-mode`

**相關術語:** [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [快取擊穿／雪崩防護（Cache Stampede Prevention）](../backend/system-architecture.md#快取擊穿雪崩防護cache-stampede-prevention-cache-stampede-prevention) · [快取穿透與快取雪崩](../backend/system-architecture.md#快取穿透與快取雪崩-cache-penetration-cache-avalanche) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing)

---

## PodDisruptionBudget（PDB）驅逐死鎖 (PodDisruptionBudget (PDB) Drain Deadlock)

在 Kubernetes 中將 `PodDisruptionBudget` 設為 `maxUnavailable: 0`，或對單副本 Deployment 設定 `minAvailable: 1`，會永久阻擋主動驅逐，導致 `kubectl drain`、節點系統修補與叢集自動縮容無限期卡死。

**Prompt 範例:**

```text
請稽核所有 `PodDisruptionBudget` 設定檔以排除 PDB 驅逐死鎖（PodDisruptionBudget Drain Deadlock）：禁止任何 `maxUnavailable: 0` 或 `minAvailable >= replicas` 的規則、強制附掛 PDB 的工作負載至少具備 2 個副本，並針對 `kube_poddisruptionbudget_status_pod_disruptions_allowed == 0` 持續超過 15 分鐘建立告警。
```

**標籤:** `devops` `kubernetes` `reliability` `anti-pattern` `failure-mode`

**相關術語:** [Pod 中斷預算（PDB）](./containers-and-orchestration.md#pod-中斷預算pdb-pod-disruption-budget-pdb) · [Pod 反親和性](./containers-and-orchestration.md#pod-反親和性-pod-anti-affinity) · [滾動更新](./deployment-and-release.md#滾動更新-rolling-update) · [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa)

---

## 雪花伺服器與組態漂移（反模式） (Snowflake Server & Configuration Drift (Anti-Pattern))

長期運作的伺服器或叢集因反覆透過 SSH 或雲端主控台手動修改而累積大量未記錄的微調，最終變成無法重現的孤品，在災難復原或跨區容錯移轉時極易失敗。

**Prompt 範例:**

```text
請消除測試與正式環境中的雪花伺服器（Snowflake Server）：在安全群組停用 SSH 進入、將所有手動調整的 NGINX 與 sysctl 設定收斂進 Packer AMI 與 Terraform 模組，並將日常雲端主控台權限收緊為唯讀。
```

**標籤:** `devops` `infrastructure` `iac` `anti-pattern`

**相關術語:** [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [基礎設施漂移偵測](./deployment-and-release.md#基礎設施漂移偵測-infrastructure-drift-detection) · [GitOps](./deployment-and-release.md#gitops) · [基礎設施即程式碼（IaC）](./deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac)

---

## 單體式 IaC 狀態檔爆炸半徑（反模式） (Monolithic IaC State Blast Radius (Anti-Pattern))

將整個組織的 VPC 網路、資料庫、IAM 與應用工作負載全塞進單一龐大的 Terraform/OpenTofu 狀態檔，會導致 plan 極慢、鎖定競爭頻繁，且一次誤操作就可能波及整個基礎設施。

**Prompt 範例:**

```text
請重構單體式 Terraform 專案以縮小 IaC 狀態檔爆炸半徑（Monolithic IaC State Blast Radius）：依生命週期與環境拆分為獨立狀態根目錄（`network`、`data-stores`、`compute-prod`、`compute-staging`），透過明確的 data source 銜接，並為有狀態資源加上 `prevent_destroy = true`。
```

**標籤:** `devops` `iac` `terraform` `architecture` `anti-pattern`

**相關術語:** [基礎設施即程式碼（IaC）](./deployment-and-release.md#基礎設施即程式碼iac-infrastructure-as-code-iac) · [遠端狀態鎖定](./deployment-and-release.md#遠端狀態鎖定-remote-state-locking) · [基礎設施漂移偵測](./deployment-and-release.md#基礎設施漂移偵測-infrastructure-drift-detection) · [GitOps](./deployment-and-release.md#gitops)

---

## 功能旗標技術債與組合爆炸（反模式） (Feature Flag Debt & Combinatorial Explosion (Anti-Pattern))

將短期發布用功能旗標無限期殘留在正式程式碼中，會讓未經測試的旗標組合呈 `2^N` 爆炸成長、膨脹設定檔體積，並在舊旗標被誤切時引發意料之外的線上故障。

**Prompt 範例:**

```text
請建立防範功能旗標技術債與組合爆炸（Feature Flag Debt & Combinatorial Explosion）的治理機制：在旗標註冊表強制填寫 `owner`、`type`（`release` 或 `ops`）與 `expires_at`，並新增 CI 檢查在 `release` 旗標全量上線且逾期未清理時阻擋建置。
```

**標籤:** `devops` `release-engineering` `maintainability` `anti-pattern`

**相關術語:** [功能開關](./deployment-and-release.md#功能開關-feature-flags) · [漸進式交付](./deployment-and-release.md#漸進式交付-progressive-delivery) · [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [回歸測試護欄](../testing/reliability-and-test-quality.md#回歸測試護欄-regression-test-guard)

---

## 不可向後相容的回滾（結構與版本偏移） (Non-Backward-Compatible Rollback (Schema & Version Skew))

當新版本已執行破壞性資料庫遷移，或在快取／佇列寫入舊版無法解析的新格式資料時，執行自動回滾反而會讓前一個版本（N-1）啟動即崩潰。

**Prompt 範例:**

```text
請防範因結構與版本偏移導致的不可向後相容回滾（Non-Backward-Compatible Rollback）：新增 CI 檢查禁止在同一個 PR 內將 `DROP COLUMN` 或欄位更名與應用改動一起發布、為 Redis 快取鍵加上結構版本前綴，並以 N-1 版本應用程式對已遷移資料庫執行相容性測試。
```

**標籤:** `devops` `deployment` `database` `release-engineering` `failure-mode`

**相關術語:** [自動回滾](./deployment-and-release.md#自動回滾-automated-rollback) · [擴展與收縮遷移](../backend/database-modeling.md#擴展與收縮遷移-expand-and-contract-migration) · [零停機部署](./deployment-and-release.md#零停機部署-zero-downtime-deployment) · [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [意外破壞性結構演進](../backend/api-design.md#意外破壞性結構演進-accidental-breaking-schema-evolution) · [消費者驅動合約測試（CDCT）](../testing/boundary-and-contract-testing.md#消費者驅動合約測試cdct-consumer-driven-contract-testing-cdct)

---

## 可變標籤漂移（`:latest` 反模式） (Mutable Tag Drift (`:latest` Anti-Pattern))

在 Dockerfile、Helm 或 CI 流程中參照浮動映像標籤（如 `:latest`、`:22-alpine`）或未鎖定的分支（`@main`），會讓相同的程式碼在不同次建置或 Pod 重啟時靜默拉取到破壞性更新或遭竄改的二進位檔。

**Prompt 範例:**

```text
請消除全儲存庫的可變標籤漂移（Mutable Tag Drift）：將所有 Dockerfile `FROM` 與 Helm 映像檔鎖定至不可變的 `@sha256:...` 摘要、將 GitHub Actions 鎖定為完整 40 字元 commit SHA，並新增 CI 規則拒絕 `:latest` 或浮動版本標籤。
```

**標籤:** `devops` `containers` `ci-cd` `supply-chain` `anti-pattern`

**相關術語:** [映像檔摘要釘選](./containers-and-orchestration.md#映像檔摘要釘選-image-digest-pinning) · [可重現建置](./ci-cd-pipelines.md#可重現建置-reproducible-build) · [CI/CD Action SHA 釘選與 OIDC 聯邦驗證](../security/hardening-and-supply-chain.md#cicd-action-sha-釘選與-oidc-聯邦驗證-cicd-action-sha-pinning-oidc-federation) · [嚴格鎖定檔與雜湊釘選](../security/hardening-and-supply-chain.md#嚴格鎖定檔與雜湊釘選-strict-lockfile-hash-pinning) · [靜默模型漂移（未鎖定快照變動）](../ai-engineering/failure-modes-and-anti-patterns.md#靜默模型漂移未鎖定快照變動-silent-model-drift-unpinned-snapshot-mutation)

---

## CI 建置快取投毒與跨分支汙染 (CI Build Cache Poisoning & Cross-Branch Contamination)

讓未受信任的 Pull Request 與受保護的正式發布分支共用可寫入的建置或相依快取，可能導致 PR 中的損毀產物、過期套件解析結果或惡意程式碼靜默汙染正式建置。

**Prompt 範例:**

```text
請強化 GitHub Actions 與 Turborepo 遠端快取以防範 CI 建置快取投毒（CI Build Cache Poisoning）：僅授予 PR 工作流程唯讀快取憑證、依分支信任層級與 lockfile 雜湊隔離快取鍵，並限制只有受保護的 `main` 與發布標籤建置可寫入快取。
```

**標籤:** `devops` `ci-cd` `security` `caching` `failure-mode`

**相關術語:** [管線產物與相依快取](./ci-cd-pipelines.md#管線產物與相依快取-pipeline-artifact-dependency-caching) · [遠端建置快取](./ci-cd-pipelines.md#遠端建置快取-remote-build-cache) · [密封式建置](./ci-cd-pipelines.md#密封式建置-hermetic-build) · [一次性 CI 執行器](./ci-cd-pipelines.md#一次性-ci-執行器-ephemeral-ci-runner) · [相依性混淆防禦（Dependency Confusion Defense）](../security/hardening-and-supply-chain.md#相依性混淆防禦dependency-confusion-defense-dependency-confusion-defense) · [建置產物與映像層密鑰外洩](../security/failure-modes-and-anti-patterns.md#建置產物與映像層密鑰外洩-secrets-leakage-in-client-bundles-image-layers)

---

## 時鐘偏移與憑證靜默過期懸崖 (Clock Skew & Silent Certificate Expiry Cliff)

節點系統時鐘不同步或未受監控的 TLS/mTLS 憑證到期，會引發突發性的全叢集中斷，導致合法的 JWT／OIDC 權杖（`nbf`/`exp`）被拒或所有節點的 TLS 交握在同一瞬間全面失敗。

**Prompt 範例:**

```text
請消除時鐘偏移與憑證靜默過期懸崖（Clock Skew & Silent Certificate Expiry Cliff）：監控 chrony/NTP 並在 `abs(node_timex_offset_seconds) > 0.1` 時告警、透過 cert-manager 以 30 天續期視窗自動化輪替 TLS/mTLS 憑證，並於任何憑證剩餘效期低於 14 天時觸發值班告警。
```

**標籤:** `devops` `sre` `security` `tls` `failure-mode`

**相關術語:** [雙向 TLS（mTLS）](../security/authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [失能開關告警（看門狗告警）](./observability-and-sre.md#失能開關告警看門狗告警-dead-mans-switch-watchdog-alert) · [零停機機密輪換（Zero-Downtime Secret Rotation）](../security/cryptography-and-secrets.md#零停機機密輪換zero-downtime-secret-rotation-zero-downtime-secret-rotation) · [OIDC 工作負載身分聯合](./ci-cd-pipelines.md#oidc-工作負載身分聯合-oidc-workload-identity-federation) · [時鐘偏移與非單調系統時間缺陷](../backend/concurrency-resilience.md#時鐘偏移與非單調系統時間缺陷-clock-skew-non-monotonic-wall-clock-bugs) · [時鐘與曆法邊界不穩定性](../testing/failure-modes-and-anti-patterns.md#時鐘與曆法邊界不穩定性-clock-calendar-boundary-flakiness)

---

## 級聯過載故障（骨牌式崩潰） (Cascading Overload Failure (Domino Collapse))

當單一副本或可用區故障時，流量湧向其餘節點並將其推過飽和點，引發無上限佇列堆積、執行緒與 GC 耗盡，最終導致全叢集如骨牌般接連崩潰，必須以有界佇列、N+2 容量餘裕與主動降載阻斷。

**Prompt 範例:**

```text
請強化訂單處理層以防範級聯過載故障（Cascading Overload Failure）：限制記憶體請求佇列上限並在滿載時立即回傳 HTTP 503、全程傳遞嚴格 RPC 截止時間、啟用用戶端自適應節流，並驗證單區失效下的 N+2 容量餘裕。
```

**標籤:** `devops` `sre` `resilience` `overload-protection` `failure-mode`

**相關術語:** [亞穩態失效與重試放大風暴](./failure-modes-and-anti-patterns.md#亞穩態失效與重試放大風暴-metastable-failure-retry-amplification) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [用戶端自適應節流](./observability-and-sre.md#用戶端自適應節流-client-side-adaptive-throttling) · [請求關鍵度分級與優先權降載](./observability-and-sre.md#請求關鍵度分級與優先權降載-request-criticality-tiers-priority-shedding) · [逾時與截止時間傳遞](../backend/concurrency-resilience.md#逾時與截止時間傳遞-timeout-deadline-propagation) · [佇列負載平滑模式（Queue-Based Load Leveling）](../backend/concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern) · [艙壁隔離模式（Bulkhead）](../backend/concurrency-resilience.md#艙壁隔離模式bulkhead-bulkhead-isolation-pattern) · [重試預算（Retry Budget）](../backend/concurrency-resilience.md#重試預算retry-budget-retry-budget)

---

## 黏性工作階段與本機磁碟狀態耦合（反模式） (Sticky-Session & Local-Disk State Coupling (Anti-Pattern))

將登入工作階段、上傳暫存檔或行程內鎖定存放在容器記憶體或本機磁碟，會迫使負載平衡器啟用黏性路由，並在 Pod 縮容、重啟或驅逐時引發使用者無預警登出、資料遺失與節點熱點傾斜。

**Prompt 範例:**

```text
請審查 Web 後端是否存在黏性工作階段與本機磁碟狀態耦合（Sticky-Session & Local-Disk State Coupling）：移除 Ingress 的 Cookie 親和性註解、將本機 `multer` 磁碟上傳與記憶體限流計數器改移至 S3 與 Redis，並驗證滾動重啟期間零工作階段中斷。
```

**標籤:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**相關術語:** [無狀態無共享行程架構](./containers-and-orchestration.md#無狀態無共享行程架構-stateless-share-nothing-process-architecture) · [後端支援服務附掛資源化](./deployment-and-release.md#後端支援服務附掛資源化-backing-services-as-attached-resources) · [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [滾動更新](./deployment-and-release.md#滾動更新-rolling-update) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading) · [分散式鎖與隔離權杖（Fencing Token）](../backend/concurrency-resilience.md#分散式鎖與隔離權杖fencing-token-distributed-lock-fencing-tokens)

---

## 緩慢啟動與不可拋棄行程反模式 (Slow Startup & Non-Disposable Process Anti-Pattern)

應用程式啟動耗時數分鐘（例如開機時同步執行資料庫遷移、預熱龐大快取或編譯資源）或忽略 `SIGTERM` 訊號，會破壞彈性自動擴縮、拖垮滾動部署速度，並在節點排空時硬生生中斷進行中的請求。

**Prompt 範例:**

```text
請修正緩慢啟動與不可拋棄行程反模式（Slow Startup & Non-Disposable Process）：將資料庫遷移抽離至部署前 `Job`、把大型快取預熱改為非同步延遲載入，並實作 `SIGTERM` 處理器在 15 秒內拒收新連線並優雅排空處理中請求。
```

**標籤:** `devops` `twelve-factor` `containers` `anti-pattern` `failure-mode`

**相關術語:** [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [Pod 終止與端點摘除競爭條件](./failure-modes-and-anti-patterns.md#pod-終止與端點摘除競爭條件-pod-termination-endpoint-drain-race-condition) · [一次性維運與遷移行程](./deployment-and-release.md#一次性維運與遷移行程-one-off-admin-migration-processes) · [自動擴縮容驚群與冷啟動震盪](./failure-modes-and-anti-patterns.md#自動擴縮容驚群與冷啟動震盪-autoscaler-thundering-herd-cold-start-oscillation) · [健康端點監控模式（Health Endpoint Monitoring）](../backend/api-design.md#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern)

---

## 全網格連線數爆炸（`M × N` 擴展瓶頸） (Full-Mesh Connection Explosion (`M × N` Scaling Wall))

當每個用戶端 Pod 都向所有後端副本建立持久 HTTP/2、gRPC 或資料庫連線時，雙層水平擴展會導致 Socket、TLS 記憶體與健康檢查開銷呈平方級（`M × N`）暴增，最終耗盡檔案描述子並壓垮服務。

**Prompt 範例:**

```text
請消除 300 個 API Pod 與 250 個後端 Pod 之間的全網格連線數爆炸（Full-Mesh Connection Explosion）：在 gRPC/Envoy 用戶端啟用決定性後端連線子集化（`subsetSize = 25`），並在 PostgreSQL 前端部署交易池模式的 PgBouncer。
```

**標籤:** `devops` `sre` `networking` `scalability` `failure-mode`

**相關術語:** [決定性後端連線子集化](./containers-and-orchestration.md#決定性後端連線子集化-deterministic-backend-subsetting) · [動態服務探索與端點解析](./containers-and-orchestration.md#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [連線池耗盡與巢狀借用死鎖](../backend/database-modeling.md#連線池耗盡與巢狀借用死鎖-connection-pool-exhaustion-nested-checkout-deadlock)
