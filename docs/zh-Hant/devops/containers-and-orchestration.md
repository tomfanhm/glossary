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

**相關術語:** [多階段 Docker 建置](./containers-and-orchestration.md#多階段-docker-建置-multi-stage-docker-build) · [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [臨時除錯容器](./containers-and-orchestration.md#臨時除錯容器-ephemeral-debug-container) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege)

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

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [臨時除錯容器](./containers-and-orchestration.md#臨時除錯容器-ephemeral-debug-container) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege)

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

**相關術語:** [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe)

---

## 就緒探針 (Readiness Probe)

決定 Pod 是否已準備好加入 Service 端點並接收實際流量的探測機制；當服務尚未預熱完成或正在關閉排空時，會將其移出負載平衡而不直接殺掉容器。

**Prompt 範例:**

```text
請實作 `/healthz/ready` 端點與 Kubernetes 就緒探針（Readiness Probe），確認資料庫連線池與快取已就緒，並在啟動未完成或收到關閉訊號排空連線時回傳 503。
```

**標籤:** `devops` `kubernetes` `reliability` `health-checks`

**相關術語:** [存活探針](./containers-and-orchestration.md#存活探針-liveness-probe) · [啟動探針](./containers-and-orchestration.md#啟動探針-startup-probe) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown)

---

## 啟動探針 (Startup Probe)

專為啟動較慢的容器設計的一次性初始化探測機制，在容器完全啟動前暫緩執行存活與就緒探針，避免容器因啟動時間較長而陷入無限重啟迴圈。

**Prompt 範例:**

```text
請在 `/healthz/live` 設定啟動探針（Startup Probe），配置 `failureThreshold: 30` 與 `periodSeconds: 5`，讓 JVM 服務最多有 150 秒完成啟動，之後再由較嚴格的 `livenessProbe` 接手監控。
```

**標籤:** `devops` `kubernetes` `reliability` `health-checks`

**相關術語:** [存活探針](./containers-and-orchestration.md#存活探針-liveness-probe) · [就緒探針](./containers-and-orchestration.md#就緒探針-readiness-probe)

---

## 水平 Pod 自動擴縮器（HPA） (Horizontal Pod Autoscaler (HPA))

依據 CPU、記憶體或自訂業務指標（如佇列深度、每秒請求數）自動調整 Kubernetes 副本數，並透過冷卻穩定視窗防止頻繁擴縮震盪。

**Prompt 範例:**

```text
請撰寫 `autoscaling/v2` 的水平 Pod 自動擴縮器（HPA），讓 Worker Deployment 依據平均 CPU 使用率 70% 與自訂佇列深度指標在 3 到 25 個副本間自動擴縮，並將縮容穩定視窗 `scaleDown.stabilizationWindowSeconds` 設為 300 秒。
```

**標籤:** `devops` `kubernetes` `autoscaling` `capacity`

**相關術語:** [資源請求與上限](./containers-and-orchestration.md#資源請求與上限-resource-requests-and-limits) · [Pod 中斷預算（PDB）](./containers-and-orchestration.md#pod-中斷預算pdb-pod-disruption-budget-pdb) · [負載卸載（Load Shedding）](../backend/concurrency-resilience.md#負載卸載load-shedding-load-shedding) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure) · [競爭消費者模式（Competing Consumers）](../backend/system-architecture.md#競爭消費者模式competing-consumers-competing-consumers-pattern) · [尖峰流量測試](../testing/reliability-and-test-quality.md#尖峰流量測試-spike-testing)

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

**相關術語:** [水平 Pod 自動擴縮器（HPA）](./containers-and-orchestration.md#水平-pod-自動擴縮器hpa-horizontal-pod-autoscaler-hpa) · [連線池管理](../backend/database-modeling.md#連線池管理-connection-pooling) · [壓力與崩潰點測試](../testing/reliability-and-test-quality.md#壓力與崩潰點測試-stress-breakpoint-testing)

---

## 邊車模式 (Sidecar Pattern)

在同一個 Kubernetes Pod 內並行部署輔助容器，負責 mTLS 代理、日誌收集或憑證同步等橫切維運功能，避免將基礎設施邏輯耦合進應用程式碼。

**Prompt 範例:**

```text
請使用 Kubernetes 原生邊車模式（Sidecar Pattern，在 `initContainers` 中設定 `restartPolicy: Always`），將 Cloud SQL Auth Proxy 與 API 容器部署於同一 Pod，確保代理先於主程式啟動並在主程式結束後才關閉。
```

**標籤:** `devops` `kubernetes` `architecture` `containers`

**相關術語:** [初始化容器](./containers-and-orchestration.md#初始化容器-init-container) · [雙向 TLS（mTLS）](../security/authentication-and-access-control.md#雙向-tlsmtls-mutual-tls-mtls) · [零信任服務間網路（Zero-Trust Networking）](../security/hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking)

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

**相關術語:** [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [邊車模式](./containers-and-orchestration.md#邊車模式-sidecar-pattern) · [零信任服務間網路（Zero-Trust Networking）](../security/hardening-and-supply-chain.md#零信任服務間網路zero-trust-networking-zero-trust-service-to-service-networking) · [網路出站過濾（Network Egress Filtering）](../security/hardening-and-supply-chain.md#網路出站過濾network-egress-filtering-network-egress-filtering)

---

## 映像檔摘要釘選 (Image Digest Pinning)

以不可變的 SHA-256 摘要（`image@sha256:...`）取代可變標籤（如 `:latest`）來參照基礎映像檔與部署清單，確保建置完全可重現並防範標籤遭竄改的供應鏈攻擊。

**Prompt 範例:**

```text
請將 Dockerfile 中的所有 `FROM` 基礎映像檔與 Helm `values.yaml` 改採映像檔摘要釘選（Image Digest Pinning，如 `node:22-alpine@sha256:...`），移除可變版本標籤。
```

**標籤:** `devops` `containers` `supply-chain` `reproducibility`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [軟體物料清單（SBOM）](../security/hardening-and-supply-chain.md#軟體物料清單sbom-software-bill-of-materials-sbom) · [靜默模型漂移（未鎖定快照變動）](../ai-engineering/failure-modes-and-anti-patterns.md#靜默模型漂移未鎖定快照變動-silent-model-drift-unpinned-snapshot-mutation)
