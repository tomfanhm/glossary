---
title: "容器化與編排架構"
domain: devops
topic: containers-and-orchestration
lang: zh-Hant
tags:
  - devops
  - containers-and-orchestration
---

[← 返回詞彙表索引](../README.md) · [English](../../en/devops/containers-and-orchestration.md) | **繁體中文** | [日本語](../../ja/devops/containers-and-orchestration.md)

# 容器化與編排架構

> **DevOps 與維運** — 打造精簡映像檔、高韌性排程與安全執行期生命週期的正式環境容器化與 Kubernetes 編排模式。

## 本頁術語

- [多階段 Docker 建置 (Multi-Stage Docker Build)](#多階段-docker-建置-multi-stage-docker-build)
- [無發行版極簡映像檔 (Distroless Image)](#無發行版極簡映像檔-distroless-image)
- [Docker 映像層快取 (Docker Layer Caching)](#docker-映像層快取-docker-layer-caching)
- [非 Root 容器執行身分 (Non-Root Container User)](#非-root-容器執行身分-non-root-container-user)
- [臨時除錯容器 (Ephemeral Debug Container)](#臨時除錯容器-ephemeral-debug-container)
- [存活探針 (Liveness Probe)](#存活探針-liveness-probe)
- [就緒探針 (Readiness Probe)](#就緒探針-readiness-probe)
- [啟動探針 (Startup Probe)](#啟動探針-startup-probe)
- [水平 Pod 自動擴縮器（HPA） (Horizontal Pod Autoscaler (HPA))](#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa)
- [Pod 中斷預算（PDB） (Pod Disruption Budget (PDB))](#pod-中斷預算pdb-pod-disruption-budget-pdb)
- [資源請求與上限 (Resource Requests and Limits)](#資源請求與上限-resource-requests-and-limits)
- [邊車模式 (Sidecar Pattern)](#邊車模式-sidecar-pattern)
- [初始化容器 (Init Container)](#初始化容器-init-container)
- [Pod 反親和性 (Pod Anti-Affinity)](#pod-反親和性-pod-anti-affinity)
- [Kubernetes 網路原則 (Kubernetes NetworkPolicy)](#kubernetes-網路原則-kubernetes-networkpolicy)
- [映像檔摘要釘選 (Image Digest Pinning)](#映像檔摘要釘選-image-digest-pinning)
- [Kubernetes Operator 模式（CRD 與控制器） (Kubernetes Operator Pattern (CRD + Controller))](#kubernetes-operator-模式crd-與控制器-kubernetes-operator-pattern-crd-controller)
- [服務網格（控制平面與資料平面） (Service Mesh (Control Plane & Data Plane))](#服務網格控制平面與資料平面-service-mesh-control-plane-data-plane)
- [Kubernetes Ingress 與 Gateway API 路由 (Kubernetes Ingress & Gateway API Routing)](#kubernetes-ingress-與-gateway-api-路由-kubernetes-ingress-gateway-api-routing)
- [動態服務探索與端點解析 (Dynamic Service Discovery & Endpoint Resolution)](#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution)
- [決定性後端連線子集化 (Deterministic Backend Subsetting)](#決定性後端連線子集化-deterministic-backend-subsetting)
- [無狀態無共享行程架構 (Stateless Share-Nothing Process Architecture)](#無狀態無共享行程架構-stateless-share-nothing-process-architecture)

---

## 多階段 Docker 建置 (Multi-Stage Docker Build)

透過多個 `FROM` 階段將編譯工具與開發相依套件隔離在建置階段，最終映像檔僅保留執行期所需檔案，大幅縮小體積並降低攻擊面。

**Prompt 範例:**

```text
請將這個 Dockerfile 重構為多階段 Docker 建置（Multi-Stage Docker Build）：在 `node:22-alpine` 建置階段編譯 TypeScript 並移除 devDependencies，最後只將 `dist/` 與正式環境的 `node_modules` 複製到執行階段映像檔。
```

**標籤:** `devops` `containers` `docker` `build-optimization`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [Docker 映像層快取](./containers-and-orchestration.md#docker-映像層快取-docker-layer-caching) · [臨時測試容器（Testcontainers）](../testing/test-doubles-and-isolation.md#臨時測試容器testcontainers-ephemeral-containers-testcontainers)

---

## 無發行版極簡映像檔 (Distroless Image)

僅包含應用程式與必要執行期相依函式庫、完全移除 Shell 與套件管理器的極簡基礎映像檔，可大幅減少 CVE 漏洞與入侵後的橫向移動工具。

**Prompt 範例:**

```text
請將 Go 服務 Dockerfile 的最終階段改用無發行版極簡映像檔（Distroless Image）`gcr.io/distroless/static-debian12:nonroot`，搭配 `CGO_ENABLED=0` 編譯靜態執行檔，並確認映像檔內不含 Shell。
```

**標籤:** `devops` `containers` `security` `hardening`

**相關術語:** [多階段 Docker 建置](./containers-and-orchestration.md#多階段-docker-建置-multi-stage-docker-build) · [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [臨時除錯容器](./containers-and-orchestration.md#臨時除錯容器-ephemeral-debug-container) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [伺服器端文件與媒體算繪沙盒化](../security/hardening-and-supply-chain.md#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing)

---

## Docker 映像層快取 (Docker Layer Caching)

依檔案變動頻率由低到高排列 Dockerfile 指令並搭配 BuildKit `--mount=type=cache`，讓未異動的相依套件層在重建時直接命中快取，大幅縮短建置時間。

**Prompt 範例:**

```text
請針對 Docker 映像層快取（Docker Layer Caching）最佳化 Dockerfile：先複製 `package.json` 與 `pnpm-lock.yaml` 再安裝相依套件，使用 BuildKit `--mount=type=cache` 快取 pnpm store，並將 `COPY . .` 移到最後。
```

**標籤:** `devops` `containers` `docker` `build-optimization`

**相關術語:** [多階段 Docker 建置](./containers-and-orchestration.md#多階段-docker-建置-multi-stage-docker-build)

---

## 非 Root 容器執行身分 (Non-Root Container User)

以低權限的數值型 UID/GID 執行容器行程，並搭配 `runAsNonRoot: true` 與停用提權設定，降低容器逃逸時的系統受損範圍。

**Prompt 範例:**

```text
請強化 Dockerfile 與 Kubernetes Deployment，改以非 Root 容器執行身分（Non-Root Container User，UID 10001）啟動，設定 `runAsNonRoot: true`、`allowPrivilegeEscalation: false`，並移除所有 Linux capabilities（`drop: [ALL]`）。
```

**標籤:** `devops` `containers` `security` `kubernetes`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [臨時除錯容器](./containers-and-orchestration.md#臨時除錯容器-ephemeral-debug-container) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [伺服器端文件與媒體算繪沙盒化](../security/hardening-and-supply-chain.md#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing)

---

## 臨時除錯容器 (Ephemeral Debug Container)

透過 `kubectl debug` 動態掛載臨時診斷容器並共享目標 Pod 的行程命名空間，無需在正式環境的極簡或 Distroless 映像檔內建 Shell 與除錯工具即可線上排錯。

**Prompt 範例:**

```text
請為無 Shell 的正式環境 Pod 撰寫臨時除錯容器（Ephemeral Debug Container）排錯指引（`kubectl debug -it pod/api-1 --image=nicolaka/netshoot --target=api`），並補上僅授權值班 SRE 操作 `pods/ephemeralcontainers` 的 RBAC 規則。
```

**標籤:** `devops` `kubernetes` `containers` `debugging`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user)

---

## 存活探針 (Liveness Probe)

定期檢查容器行程是否陷入死結或無法自行恢復的健康探測機制；為避免引發連鎖重啟風暴，探針不應檢查外部資料庫或下游相依服務。

**Prompt 範例:**

```text
請為 Deployment 加上 HTTP 存活探針（Liveness Probe）指向 `/healthz/live`，僅驗證行程本身可回應而不查詢 PostgreSQL 或 Redis，並設定 `periodSeconds: 10` 與 `failureThreshold: 3`。
```

**標籤:** `devops` `kubernetes` `reliability` `health-checks`

**相關術語:** [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [健康端點監控模式（Health Endpoint Monitoring）](../backend/api-design.md#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern)

---

## 就緒探針 (Readiness Probe)

決定 Pod 是否已準備好加入 Service 端點並接收實際流量的探測機制；當服務尚未預熱完成或正在關閉排空時，會將其移出負載平衡而不直接殺掉容器。

**Prompt 範例:**

```text
請實作 `/healthz/ready` 端點與 Kubernetes 就緒探針（Readiness Probe），確認資料庫連線池與快取已就緒，並在啟動未完成或收到關閉訊號排空連線時回傳 503。
```

**標籤:** `devops` `kubernetes` `reliability` `health-checks`

**相關術語:** [存活探針](./containers-and-orchestration.md#存活探針-liveness-probe) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [健康端點監控模式（Health Endpoint Monitoring）](../backend/api-design.md#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern)

---

## 啟動探針 (Startup Probe)

專為啟動較慢的容器設計的一次性初始化探測機制，在容器完全啟動前暫緩執行存活與就緒探針，避免容器因啟動時間較長而陷入無限重啟迴圈。

**Prompt 範例:**

```text
請在 `/healthz/live` 設定啟動探針（Startup Probe），配置 `failureThreshold: 30` 與 `periodSeconds: 5`，讓 JVM 服務最多有 150 秒完成啟動，之後再由較嚴格的 `livenessProbe` 接手監控。
```

**標籤:** `devops` `kubernetes` `reliability` `health-checks`

**相關術語:** [存活探針](./containers-and-orchestration.md#存活探針-liveness-probe) · [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [健康端點監控模式（Health Endpoint Monitoring）](../backend/api-design.md#健康端點監控模式health-endpoint-monitoring-health-endpoint-monitoring-pattern)

---

## 水平 Pod 自動擴縮器（HPA） (Horizontal Pod Autoscaler (HPA))

依據 CPU、記憶體或自訂業務指標（如佇列深度、每秒請求數）自動調整 Kubernetes 副本數，並透過冷卻穩定視窗防止頻繁擴縮震盪。

**Prompt 範例:**

```text
請撰寫 `autoscaling/v2` 的水平 Pod 自動擴縮器（HPA），讓 Worker Deployment 依據平均 CPU 使用率 70% 與自訂佇列深度指標在 3 到 25 個副本間自動擴縮，並將縮容穩定視窗 `scaleDown.stabilizationWindowSeconds` 設為 300 秒。
```

**標籤:** `devops` `kubernetes` `autoscaling` `capacity`

**相關術語:** [資源請求與上限](./containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [Pod 中斷預算（PDB）](./containers-and-orchestration.md#pod-中斷預算pdb-pod-disruption-budget-pdb) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure) · [競爭消費者模式（Competing Consumers）](../backend/system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing) · [運算資源整合模式（Compute Resource Consolidation）](../backend/system-architecture.md#運算資源整合模式compute-resource-consolidation-compute-resource-consolidation-pattern) · [佇列負載平滑模式（Queue-Based Load Leveling）](../backend/concurrency-resilience.md#佇列負載平滑模式queue-based-load-leveling-queue-based-load-leveling-pattern)

---

## Pod 中斷預算（PDB） (Pod Disruption Budget (PDB))

限制在節點排空、叢集升級或自動縮容等計畫性維護期間，同一服務最多可同時驅逐的 Pod 數量，確保服務維持最低可用副本數。

**Prompt 範例:**

```text
請為結帳服務建立 Pod 中斷預算（Pod Disruption Budget），設定 `minAvailable: 2`（搭配至少 3 個副本），確保節點升級時不會同時中斷所有執行個體。
```

**標籤:** `devops` `kubernetes` `reliability` `availability`

**相關術語:** [Pod 反親和性](./containers-and-orchestration.md#pod-反親和性-pod-anti-affinity) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa)

---

## 資源請求與上限 (Resource Requests and Limits)

在 Kubernetes 中宣告排程保留量（`requests`）與 cgroup 強制上限（`limits`），防止鄰居效應造成資源搶占、CFS CPU 節流或非預期的 OOMKill。

**Prompt 範例:**

```text
請為 Pod 設定明確的資源請求與上限（Resource Requests and Limits）：`requests` 設為 `cpu: 250m`、`memory: 512Mi`，`limits` 僅鎖定 `memory: 512Mi`（省略 CPU limit 以避免 CFS 節流），確保記憶體穩定並提供 HPA 計算基準。
```

**標籤:** `devops` `kubernetes` `scheduling` `performance`

**相關術語:** [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [壓力與崩潰點測試](../testing/reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing) · [運算資源整合模式（Compute Resource Consolidation）](../backend/system-architecture.md#運算資源整合模式compute-resource-consolidation-compute-resource-consolidation-pattern) · [無界資源消耗與荷包阻斷攻擊（OWASP LLM10）](../ai-engineering/failure-modes-and-anti-patterns.md#無界資源消耗與荷包阻斷攻擊owasp-llm10-unbounded-consumption-denial-of-wallet-owasp-llm10)

---

## 邊車模式 (Sidecar Pattern)

在同一個 Kubernetes Pod 內並行部署輔助容器，負責 mTLS 代理、日誌收集或憑證同步等橫切維運功能，避免將基礎設施邏輯耦合進應用程式碼。

**Prompt 範例:**

```text
請使用 Kubernetes 原生邊車模式（Sidecar Pattern，在 `initContainers` 中設定 `restartPolicy: Always`），將 Cloud SQL Auth Proxy 與 API 容器部署於同一 Pod，確保代理先於主程式啟動並在主程式結束後才關閉。
```

**標籤:** `devops` `kubernetes` `architecture` `containers`

**相關術語:** [初始化容器](./containers-and-orchestration.md#初始化容器-init-container) · [雙向 TLS（mTLS）](../security/authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [零信任服務間網路（Zero-Trust Networking）](../security/hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking) · [大使模式（Ambassador Pattern）](../backend/system-architecture.md#大使模式ambassador-pattern-ambassador-pattern)

---

## 初始化容器 (Init Container)

在主應用程式容器啟動前先執行並必須成功結束的專用容器，常用於等待相依服務就緒、產生設定檔或預先拉取密鑰至共享磁碟區。

**Prompt 範例:**

```text
請在 Deployment 加入初始化容器（Init Container），等待上游 PostgreSQL 服務可接受連線並將執行期設定檔寫入共享的 `emptyDir` 磁碟區後，再啟動主應用程式容器。
```

**標籤:** `devops` `kubernetes` `lifecycle` `containers`

**相關術語:** [邊車模式](./containers-and-orchestration.md#邊車模式-sidecar-pattern) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [執行期機密注入（Runtime Secrets Injection）](../security/cryptography-and-secrets.md#執行期機密注入runtime-secrets-injection-runtime-secrets-injection)

---

## Pod 反親和性 (Pod Anti-Affinity)

透過排程規則（或 `topologySpreadConstraints`）將同一服務的副本分散部署至不同節點與可用區，避免單一主機或機房故障導致整個服務中斷。

**Prompt 範例:**

```text
請在 Deployment 加入 `topologySpreadConstraints` 與基於 `topology.kubernetes.io/zone` 和 `kubernetes.io/hostname` 的 Pod 反親和性（Pod Anti-Affinity），確保 API 副本均勻分散於不同可用區與節點。
```

**標籤:** `devops` `kubernetes` `scheduling` `availability`

**相關術語:** [Pod 中斷預算（PDB）](./containers-and-orchestration.md#pod-中斷預算pdb-pod-disruption-budget-pdb) · [領導者選舉（Leader Election）](../backend/concurrency-resilience.md#領導者選舉leader-election-leader-election) · [腦裂與過期主節點寫入](../backend/concurrency-resilience.md#腦裂與過期主節點寫入-split-brain-stale-leader-writes)

---

## Kubernetes 網路原則 (Kubernetes NetworkPolicy)

在 Kubernetes 中以宣告式定義 Layer 3/4 防火牆規則，預設封鎖所有進出流量並僅明確放行必要的 Pod 間與外部連線，落實微隔離安全架構。

**Prompt 範例:**

```text
請為 `payments` 命名空間撰寫預設全部拒絕的 Kubernetes 網路原則（NetworkPolicy），並新增白名單規則：僅允許來自 `api-gateway` Pod 的 8080 埠入口流量，以及通往 DNS 與 Postgres CIDR 的出口流量。
```

**標籤:** `devops` `kubernetes` `security` `networking`

**相關術語:** [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [邊車模式](./containers-and-orchestration.md#邊車模式-sidecar-pattern) · [零信任服務間網路（Zero-Trust Networking）](../security/hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking) · [網路出站過濾（Network Egress Filtering）](../security/hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering) · [DNS 重綁定與檢查期 IP 繞過](../security/failure-modes-and-anti-patterns.md#dns-重綁定與檢查期-ip-繞過-dns-rebinding-time-of-check-ip-bypass)

---

## 映像檔摘要釘選 (Image Digest Pinning)

以不可變的 SHA-256 摘要（`image@sha256:...`）取代可變標籤（如 `:latest`）來參照基礎映像檔與部署清單，確保建置完全可重現並防範標籤遭竄改的供應鏈攻擊。

**Prompt 範例:**

```text
請將 Dockerfile 中的所有 `FROM` 基礎映像檔與 Helm `values.yaml` 改採映像檔摘要釘選（Image Digest Pinning，如 `node:22-alpine@sha256:...`），移除可變版本標籤。
```

**標籤:** `devops` `containers` `supply-chain` `reproducibility`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [軟體物料清單（SBOM）](../security/hardening-and-supply-chain.md#軟體物料清單sbom-software-bill-of-materials-sbom) · [靜默模型漂移（未鎖定快照變動）](../ai-engineering/failure-modes-and-anti-patterns.md#靜默模型漂移未鎖定快照變動-silent-model-drift-unpinned-snapshot-mutation) · [LLM 供應鏈漏洞（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llm-供應鏈漏洞owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## Kubernetes Operator 模式（CRD 與控制器） (Kubernetes Operator Pattern (CRD + Controller))

將複雜有狀態服務的領域維運知識（如故障轉移、版本升級、備份輪替）封裝為自訂資源定義（CRD）與持續協調控制器，讓叢集能以宣告式自動執行原本仰賴人工的維運操作。

**Prompt 範例:**

```text
請使用 Kubebuilder 以 Go 建立 `TenantCluster` CRD 的 Kubernetes Operator 模式（Operator Pattern）控制器，讓 `Reconcile` 迴圈透過具冪等性的 Finalizer 自動管理 StatefulSet 升級、定期快照備份與狀態回報。
```

**標籤:** `devops` `kubernetes` `automation` `cloud-native`

**相關術語:** [宣告式協調迴圈](./deployment-and-release.md#宣告式協調迴圈-declarative-reconciliation-loop) · [GitOps](./deployment-and-release.md#gitops) · [Pod 中斷預算（PDB）](./containers-and-orchestration.md#pod-中斷預算pdb-pod-disruption-budget-pdb) · [自動化備份還原驗證（資料完整性演練）](./observability-and-sre.md#自動化備份還原驗證資料完整性演練-automated-backup-restore-verification-data-integrity-drill) · [水平分片模式（Horizontal Sharding）](../backend/database-modeling.md#水平分片模式horizontal-sharding-horizontal-sharding-pattern)

---

## 服務網格（控制平面與資料平面） (Service Mesh (Control Plane & Data Plane))

將服務間的 mTLS 身分驗證、L7 流量切分、重試與黃金訊號遙測等橫切面邏輯從應用程式碼抽離，交由集中控制平面驅動的底層代理資料平面（Envoy 邊車或 Ambient/eBPF）統一執行。

**Prompt 範例:**

```text
請為 `checkout` 命名空間設定 Istio/Cilium 服務網格（Service Mesh）：強制啟用嚴格 `PeerAuthentication` mTLS、撰寫明確的 L7 `AuthorizationPolicy` 權限原則，並配置 90/10 權重的 `VirtualService` 金絲雀路由。
```

**標籤:** `devops` `networking` `kubernetes` `cloud-native`

**相關術語:** [邊車模式](./containers-and-orchestration.md#邊車模式-sidecar-pattern) · [雙向 TLS（mTLS）](../security/authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [零信任服務間網路（Zero-Trust Networking）](../security/hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking) · [eBPF 核心層可觀測性與網路加速](./observability-and-sre.md#ebpf-核心層可觀測性與網路加速-ebpf-kernel-level-observability-networking) · [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [閘道卸載模式（Gateway Offloading）](../backend/api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [大使模式（Ambassador Pattern）](../backend/system-architecture.md#大使模式ambassador-pattern-ambassador-pattern) · [OAuth 2.0 權杖交換（RFC 8693）](../security/authentication-and-access-control.md#oauth-20-權杖交換rfc-8693-oauth-20-token-exchange-rfc-8693)

---

## Kubernetes Ingress 與 Gateway API 路由 (Kubernetes Ingress & Gateway API Routing)

透過統一且分權的 L7 入口抽象（Gateway API `Gateway`/`HTTPRoute` 或 Ingress）對外暴露叢集內部服務，集中處理 TLS 終止、網域與路徑路由、標頭改寫及權重式流量切分。

**Prompt 範例:**

```text
請將舊版 NGINX Ingress 註解遷移至 Kubernetes Gateway API（`Gateway` 與 `HTTPRoute`），整合 cert-manager 進行 TLS 終止、設定 `/api/v2` 路徑前綴路由，並以 95/5 權重配置金絲雀後端目標。
```

**標籤:** `devops` `kubernetes` `networking` `traffic-management`

**相關術語:** [服務網格（控制平面與資料平面）](./containers-and-orchestration.md#服務網格控制平面與資料平面-service-mesh-control-plane-data-plane) · [金絲雀發佈](./deployment-and-release.md#金絲雀發佈-canary-release) · [流量鏡像（影子流量）](./deployment-and-release.md#流量鏡像影子流量-traffic-shadowing) · [Kubernetes 網路原則](./containers-and-orchestration.md#kubernetes-網路原則-kubernetes-networkpolicy) · [閘道路由模式（Gateway Routing）](../backend/api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [閘道卸載模式（Gateway Offloading）](../backend/api-design.md#閘道卸載模式gateway-offloading-gateway-offloading-pattern) · [客戶端不同步攻擊（CSD）與暫停式不同步](../security/failure-modes-and-anti-patterns.md#客戶端不同步攻擊csd與暫停式不同步-client-side-desync-csd-pause-based-desync) · [虛擬修補與邊緣補償控制](../security/hardening-and-supply-chain.md#虛擬修補與邊緣補償控制-virtual-patching-compensating-edge-controls) · [撞庫攻擊與自動化濫用防禦](../security/hardening-and-supply-chain.md#撞庫攻擊與自動化濫用防禦-credential-stuffing-automated-abuse-defense) · [HTTP 103 Early Hints 早期提示](../frontend/performance.md#http-103-early-hints-早期提示-103-early-hints)

---

## 動態服務探索與端點解析 (Dynamic Service Discovery & Endpoint Resolution)

在執行期透過叢集 DNS、Headless Service SRV 記錄或具備健康感知的服務註冊表動態解析短生命週期容器與 Pod 的 IP，避免寫死靜態主機位址並在縮放或重建時自動更新端點。

**Prompt 範例:**

```text
請設定 gRPC 用戶端採用 Kubernetes Headless Service 動態服務探索（Service Discovery，`dns:///orders-headless.prod.svc.cluster.local:50051`），搭配用戶端輪詢負載平衡，讓新增與移除的 Pod IP 自動生效並避免 L4 長連線分布不均。
```

**標籤:** `devops` `networking` `kubernetes` `microservices`

**相關術語:** [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [Pod 終止與端點摘除競爭條件](./failure-modes-and-anti-patterns.md#pod-終止與端點摘除競爭條件-pod-termination-endpoint-drain-race-condition) · [Conntrack 連線追蹤耗盡與 `ndots:5` DNS 放大效應](./failure-modes-and-anti-patterns.md#conntrack-連線追蹤耗盡與-ndots5-dns-放大效應-conntrack-exhaustion-ndots5-dns-amplification) · [服務網格（控制平面與資料平面）](./containers-and-orchestration.md#服務網格控制平面與資料平面-service-mesh-control-plane-data-plane) · [閘道聚合模式（Gateway Aggregation）](../backend/api-design.md#閘道聚合模式gateway-aggregation-gateway-aggregation-pattern) · [晶洞模式（Geode Pattern／全球雙活架構）](../backend/system-architecture.md#晶洞模式geode-pattern全球雙活架構-geode-pattern) · [閘道路由模式（Gateway Routing）](../backend/api-design.md#閘道路由模式gateway-routing-gateway-routing-pattern) · [斷路器](../backend/api-design.md#斷路器-circuit-breaker)

---

## 決定性後端連線子集化 (Deterministic Backend Subsetting)

將每個用戶端實例決定性地分配至固定大小 `K`（通常為 20–100）的均衡後端副本子集，而非連向全部 `N` 個後端，在維持負載均勻的前提下避免大規模叢集發生 `M × N` 連線與記憶體耗盡。

**Prompt 範例:**

```text
請在我們的 Envoy/gRPC 服務探索解析器中實作 Google SRE 決定性後端連線子集化（Deterministic Backend Subsetting，`subsetSize = 32`），透過分輪決定性洗牌避免 500 個前端 Pod 與 400 個後端 Pod 建立全網格長連線。
```

**標籤:** `devops` `sre` `networking` `load-balancing`

**相關術語:** [動態服務探索與端點解析](./containers-and-orchestration.md#動態服務探索與端點解析-dynamic-service-discovery-endpoint-resolution) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [用戶端自適應節流](./observability-and-sre.md#用戶端自適應節流-client-side-adaptive-throttling) · [連線池耗盡與巢狀借用死鎖](../backend/database-modeling.md#連線池耗盡與巢狀借用死鎖-connection-pool-exhaustion-nested-checkout-deadlock)

---

## 無狀態無共享行程架構 (Stateless Share-Nothing Process Architecture)

讓應用程式行程保持完全無狀態，絕不將使用者工作階段、上傳檔案或需跨重啟保存的快取留在容器本機磁碟或記憶體中，所有持久狀態皆外置於後端服務，確保任一副本可隨時被銷毀與水平擴展。

**Prompt 範例:**

```text
請將 Express API 重構為無狀態無共享行程架構（Stateless Share-Nothing Process）：將 `express-session` 改存於 Redis、檔案上傳改以 S3 預簽章網址直傳而非暫存於 `/tmp`，並在 Kubernetes 啟用 `readOnlyRootFilesystem: true`。
```

**標籤:** `devops` `twelve-factor` `containers` `scalability`

**相關術語:** [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading)
