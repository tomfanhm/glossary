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

- [無發行版極簡映像檔 (Distroless Image)](#無發行版極簡映像檔-distroless-image)
- [非 Root 容器執行身分 (Non-Root Container User)](#非-root-容器執行身分-non-root-container-user)
- [映像檔摘要釘選 (Image Digest Pinning)](#映像檔摘要釘選-image-digest-pinning)
- [無狀態無共享行程架構 (Stateless Share-Nothing Process Architecture)](#無狀態無共享行程架構-stateless-share-nothing-process-architecture)

---

## 無發行版極簡映像檔 (Distroless Image)

僅包含應用程式與必要執行期相依函式庫、完全移除 Shell 與套件管理器的極簡基礎映像檔，可大幅減少 CVE 漏洞與入侵後的橫向移動工具。

**Prompt 範例:**

```text
請將 Go 服務 Dockerfile 的最終階段改用無發行版極簡映像檔（Distroless Image）`gcr.io/distroless/static-debian12:nonroot`，搭配 `CGO_ENABLED=0` 編譯靜態執行檔，並確認映像檔內不含 Shell。
```

**標籤:** `devops` `containers` `security` `hardening`

**相關術語:** [非 Root 容器執行身分](./containers-and-orchestration.md#非-root-容器執行身分-non-root-container-user) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [伺服器端文件與媒體算繪沙盒化](../security/hardening-and-supply-chain.md#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing)

---

## 非 Root 容器執行身分 (Non-Root Container User)

以低權限的數值型 UID/GID 執行容器行程，並搭配 `runAsNonRoot: true` 與停用提權設定，降低容器逃逸時的系統受損範圍。

**Prompt 範例:**

```text
請強化 Dockerfile 與 Kubernetes Deployment，改以非 Root 容器執行身分（Non-Root Container User，UID 10001）啟動，設定 `runAsNonRoot: true`、`allowPrivilegeEscalation: false`，並移除所有 Linux capabilities（`drop: [ALL]`）。
```

**標籤:** `devops` `containers` `security` `kubernetes`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [Seccomp 系統呼叫過濾與 Linux 權能移除](../security/hardening-and-supply-chain.md#seccomp-系統呼叫過濾與-linux-權能移除-seccomp-linux-capabilities-dropping) · [最小權限原則（Principle of Least Privilege）](../security/hardening-and-supply-chain.md#最小權限原則principle-of-least-privilege-principle-of-least-privilege) · [伺服器端文件與媒體算繪沙盒化](../security/hardening-and-supply-chain.md#伺服器端文件與媒體算繪沙盒化-server-side-document-media-renderer-sandboxing)

---

## 映像檔摘要釘選 (Image Digest Pinning)

以不可變的 SHA-256 摘要（`image@sha256:...`）取代可變標籤（如 `:latest`）來參照基礎映像檔與部署清單，確保建置完全可重現並防範標籤遭竄改的供應鏈攻擊。

**Prompt 範例:**

```text
請將 Dockerfile 中的所有 `FROM` 基礎映像檔與 Helm `values.yaml` 改採映像檔摘要釘選（Image Digest Pinning，如 `node:22-alpine@sha256:...`），移除可變版本標籤。
```

**標籤:** `devops` `containers` `supply-chain` `reproducibility`

**相關術語:** [無發行版極簡映像檔](./containers-and-orchestration.md#無發行版極簡映像檔-distroless-image) · [靜默模型漂移（未鎖定快照變動）](../ai-engineering/failure-modes-and-anti-patterns.md#靜默模型漂移未鎖定快照變動-silent-model-drift-unpinned-snapshot-mutation) · [LLM 供應鏈漏洞（OWASP LLM03）](../ai-engineering/failure-modes-and-anti-patterns.md#llm-供應鏈漏洞owasp-llm03-llm-supply-chain-vulnerabilities-owasp-llm03)

---

## 無狀態無共享行程架構 (Stateless Share-Nothing Process Architecture)

讓應用程式行程保持完全無狀態，絕不將使用者工作階段、上傳檔案或需跨重啟保存的快取留在容器本機磁碟或記憶體中，所有持久狀態皆外置於後端服務，確保任一副本可隨時被銷毀與水平擴展。

**Prompt 範例:**

```text
請將 Express API 重構為無狀態無共享行程架構（Stateless Share-Nothing Process）：將 `express-session` 改存於 Redis、檔案上傳改以 S3 預簽章網址直傳而非暫存於 `/tmp`，並在 Kubernetes 啟用 `readOnlyRootFilesystem: true`。
```

**標籤:** `devops` `twelve-factor` `containers` `scalability`

**相關術語:** [不可變基礎設施](./deployment-and-release.md#不可變基礎設施-immutable-infrastructure) · [優雅關機（Graceful Shutdown）](../backend/concurrency-resilience.md#優雅關機graceful-shutdown-graceful-shutdown) · [旁路快取模式（Cache-Aside）](../backend/system-architecture.md#旁路快取模式cache-aside-cache-aside-lazy-loading)
