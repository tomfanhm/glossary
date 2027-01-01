---
title: "多人連線架構與狀態同步"
domain: game-dev
topic: networking
lang: zh-Hant
tags:
  - game-dev
  - networking
---

[← 返回詞彙表索引](../README.md) · [English](../../en/game-dev/networking.md) | **繁體中文** | [日本語](../../ja/game-dev/networking.md)

# 多人連線架構與狀態同步

> **遊戲開發** — 打造低延遲手感、節省頻寬且防作弊的線上遊戲網路同步架構、延遲隱藏技術與傳輸設計模式。

## 本頁術語

- [客戶端預測 (Client-Side Prediction)](#客戶端預測-client-side-prediction)
- [伺服器校正（重播對帳） (Server Reconciliation)](#伺服器校正重播對帳-server-reconciliation)
- [實體插值 (Entity Interpolation)](#實體插值-entity-interpolation)
- [延遲補償（伺服器回溯） (Lag Compensation (Server Rewind))](#延遲補償伺服器回溯-lag-compensation-server-rewind)
- [回滾網路代碼（Rollback Netcode） (Rollback Netcode)](#回滾網路代碼rollback-netcode-rollback-netcode)
- [確定性鎖步同步 (Deterministic Lockstep)](#確定性鎖步同步-deterministic-lockstep)
- [權威伺服器架構 (Authoritative Server Architecture)](#權威伺服器架構-authoritative-server-architecture)
- [快照差異壓縮 (Snapshot Delta Compression)](#快照差異壓縮-snapshot-delta-compression)
- [興趣管理與相關性過濾（AOI） (Interest Management & Relevancy)](#興趣管理與相關性過濾aoi-interest-management-relevancy)
- [位元打包與數值量化 (Bit Packing & Quantization)](#位元打包與數值量化-bit-packing-quantization)
- [可靠 UDP（自訂可靠性傳輸層） (Reliable UDP (Custom Reliability Layer))](#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer)
- [伺服器模擬頻率與快照發送率 (Server Tick Rate & Snapshot Send Rate)](#伺服器模擬頻率與快照發送率-server-tick-rate-snapshot-send-rate)
- [航位推算與客戶端外推 (Dead Reckoning & Extrapolation)](#航位推算與客戶端外推-dead-reckoning-extrapolation)
- [自適應輸入延遲 (Adaptive Input Delay)](#自適應輸入延遲-adaptive-input-delay)
- [RPC 與狀態複製分工 (RPCs vs. State Replication)](#rpc-與狀態複製分工-rpcs-vs-state-replication)
- [主機遷移（Host Migration） (Host Migration)](#主機遷移host-migration-host-migration)
- [NAT 穿透與中繼備援 (NAT Punchthrough & Relay Fallback)](#nat-穿透與中繼備援-nat-punchthrough-relay-fallback)
- [自適應抖動緩衝區 (Adaptive Jitter Buffer)](#自適應抖動緩衝區-adaptive-jitter-buffer)
- [確認位元欄（Ack Bitfield）與序號回繞 (Ack Bitfield & Sequence Wraparound)](#確認位元欄ack-bitfield與序號回繞-ack-bitfield-sequence-wraparound)
- [最小三分量四元數壓縮（Smallest-Three） (Smallest-Three Quaternion Compression)](#最小三分量四元數壓縮smallest-three-smallest-three-quaternion-compression)
- [優先度累加器（頻寬上限狀態複製） (Priority Accumulator (Bandwidth-Capped Replication))](#優先度累加器頻寬上限狀態複製-priority-accumulator-bandwidth-capped-replication)
- [二元好壞模式 UDP 擁塞控制 (Binary Good/Bad Mode UDP Congestion Control)](#二元好壞模式-udp-擁塞控制-binary-goodbad-mode-udp-congestion-control)
- [UDP 連線權杖與挑戰回應交握 (UDP Connect Token & Challenge-Response Handshake)](#udp-連線權杖與挑戰回應交握-udp-connect-token-challenge-response-handshake)
- [固定大小封包序號緩衝區 (Fixed-Size Packet Sequence Buffer)](#固定大小封包序號緩衝區-fixed-size-packet-sequence-buffer)
- [混合狀態同步（輸入預測＋權威狀態校正） (Hybrid State Synchronization (Input + Authoritative Correction))](#混合狀態同步輸入預測權威狀態校正-hybrid-state-synchronization-input-authoritative-correction)

---

## 客戶端預測 (Client-Side Prediction)

在收到伺服器確認前，先於本地端立即執行玩家輸入的移動與動作，讓即使在 100ms 以上延遲環境中操作手感依然即時零遲滯。

**Prompt 範例:**

```text
請為玩家移動實作客戶端預測（Client-Side Prediction）：每個輸入 tick 先在本地執行共用的確定性移動函式，將 `{ seq, input, predictedPos }` 存入環形緩衝區，再將輸入封包送給伺服器。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [伺服器校正（重播對帳）](./networking.md#伺服器校正重播對帳-server-reconciliation) · [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui)

---

## 伺服器校正（重播對帳） (Server Reconciliation)

將伺服器權威快照與客戶端相同序號的預測歷史比對；若出現偏差則回退至伺服器狀態並依序重播所有尚未確認的本地輸入，平順修正不同步。

**Prompt 範例:**

```text
請在客戶端預測之上實作伺服器校正（Server Reconciliation）：收到含 `lastProcessedSeq` 的快照後清除舊輸入，若位置誤差超過 `0.05m`，則重設為伺服器座標並重播剩餘未確認輸入，同時以視覺平滑消除瞬移感。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [客戶端預測](./networking.md#客戶端預測-client-side-prediction) · [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [樂觀更新回滾不同步（Optimistic Rollback Desync）](../frontend/failure-modes-and-anti-patterns.md#樂觀更新回滾不同步optimistic-rollback-desync-optimistic-update-rollback-desync)

---

## 實體插值 (Entity Interpolation)

將遠端實體的權威快照暫存於緩衝區，並刻意以略微延遲的時間點（通常為 2 個快照間隔，約 100ms）插值繪製，使其他玩家在低頻率發包與網路抖動下依然移動平順。

**Prompt 範例:**

```text
請為遠端玩家實作 100ms 渲染延遲的實體插值（Entity Interpolation）：在快照緩衝區中找出包夾 `renderTime` 的兩筆快照 `t0` 與 `t1`，對位置做線性插值並對旋轉四元數做球面線性插值（slerp）。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [航位推算與客戶端外推](./networking.md#航位推算與客戶端外推-dead-reckoning-extrapolation) · [伺服器模擬頻率與快照發送率](./networking.md#伺服器模擬頻率與快照發送率-server-tick-rate-snapshot-send-rate) · [自適應抖動緩衝區](./networking.md#自適應抖動緩衝區-adaptive-jitter-buffer)

---

## 延遲補償（伺服器回溯） (Lag Compensation (Server Rewind))

在伺服器保留一段簡短的玩家受擊框歷史紀錄（如 250ms），當收到開火請求時暫時將目標回溯至開槍者當下所見的時間點進行命中判定，讓瞄準體感公平準確。

**Prompt 範例:**

```text
請為即時命中武器實作伺服器端延遲補償（Lag Compensation）：保留 300ms 的每 tick 受擊框歷史環形緩衝區，驗證射擊時將目標回溯至 `shotTick - interpDelay`（上限 `250ms`）執行射線檢測，完成後立即還原。
```

**標籤:** `game-dev` `networking` `combat`

**相關術語:** [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [實體插值](./networking.md#實體插值-entity-interpolation) · [攻擊框與受擊框分離](./mechanics.md#攻擊框與受擊框分離-hitbox-hurtbox-separation)

---

## 回滾網路代碼（Rollback Netcode） (Rollback Netcode)

立即執行本地輸入並預測尚未抵達的遠端輸入（通常沿用上一幀）；當實際遠端輸入抵達且與預測不符時，還原歷史快照並高速重演模擬至當前幀，廣泛用於格鬥與高速動作遊戲。

**Prompt 範例:**

```text
請實作具備 10 幀狀態快照環形緩衝區的回滾網路代碼（Rollback Netcode）：缺席的遠端輸入先沿用最後確認值預測，若預測錯誤則還原至最早分歧幀並靜默重算至當前 tick。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [自適應輸入延遲](./networking.md#自適應輸入延遲-adaptive-input-delay) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays)

---

## 確定性鎖步同步 (Deterministic Lockstep)

僅在每個邏輯回合廣播精簡的玩家指令而非全場景狀態，待所有節點指令集齊後再同步推進確定性模擬，讓上千單位的即時戰略遊戲僅需極低頻寬。

**Prompt 範例:**

```text
請建立具 2 回合指令緩衝的確定性鎖步（Deterministic Lockstep）管理器：收集每位玩家第 `N + 2` 回合的指令包、每回合比對各節點狀態校驗碼以早期偵測不同步，並僅在全員指令到齊時推進模擬。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [確定性定點數模擬](./physics.md#確定性定點數模擬-deterministic-fixed-point-simulation) · [回滾網路代碼（Rollback Netcode）](./networking.md#回滾網路代碼rollback-netcode-rollback-netcode) · [指令模式輸入與重播](./mechanics.md#指令模式輸入與重播-command-pattern-for-input-replays)

---

## 權威伺服器架構 (Authoritative Server Architecture)

將唯一的遊戲真相、碰撞判定、傷害計算與經濟背包異動完全置於伺服器端執行，將客戶端視為不可信的輸入與渲染終端，從架構層面杜絕外掛篡改。

**Prompt 範例:**

```text
請將戰鬥與金幣拾取重構為權威伺服器架構（Authoritative Server）：客戶端僅傳送操作意圖（`useSkill`、`moveInput`），由伺服器驗證冷卻、視線與傷害後再廣播權威狀態差異。
```

**標籤:** `game-dev` `networking` `security`

**相關術語:** [客戶端預測](./networking.md#客戶端預測-client-side-prediction) · [伺服器校正（重播對帳）](./networking.md#伺服器校正重播對帳-server-reconciliation) · [延遲補償（伺服器回溯）](./networking.md#延遲補償伺服器回溯-lag-compensation-server-rewind) · [BOLA／IDOR 越權存取防護](../security/web-and-api-defense.md#bolaidor-越權存取防護-bola-idor-prevention)

---

## 快照差異壓縮 (Snapshot Delta Compression)

僅針對每位客戶端最後確認的基準快照進行比對，只編碼並傳送發生變動的實體與欄位，大幅降低伺服器對外同步頻寬消耗。

**Prompt 範例:**

```text
請為每條連線實作快照差異壓縮（Snapshot Delta Compression）：記錄各客戶端的 `lastAckedSnapshotId`，以欄位變動位元遮罩僅傳送與基準快照不同的欄位，基準過期時則自動回退傳送完整關鍵幀。
```

**標籤:** `game-dev` `networking` `performance`

**相關術語:** [位元打包與數值量化](./networking.md#位元打包與數值量化-bit-packing-quantization) · [興趣管理與相關性過濾（AOI）](./networking.md#興趣管理與相關性過濾aoi-interest-management-relevancy) · [ETag 與條件式請求](../backend/api-design.md#etag-與條件式請求-etag-conditional-requests)

---

## 興趣管理與相關性過濾（AOI） (Interest Management & Relevancy)

依據空間距離、戰爭迷霧可見性或更新優先級，篩選每個客戶端應接收同步的實體清單，同時解決大規模多人頻寬瓶頸與透視外掛洩資問題。

**Prompt 範例:**

```text
請在同步伺服器加入基於格網的興趣管理（Interest Management）：透過空間雜湊網格查詢每位玩家的興趣範圍（AOI），對戰爭迷霧遮蔽的敵人不傳送座標，並將遠處實體的更新頻率降為 5 Hz。
```

**標籤:** `game-dev` `networking` `performance`

**相關術語:** [空間雜湊網格](./physics.md#空間雜湊網格-spatial-hash-grid) · [快照差異壓縮](./networking.md#快照差異壓縮-snapshot-delta-compression) · [稀疏欄位集](../backend/api-design.md#稀疏欄位集-sparse-fieldsets) · [虛擬捲動](../frontend/performance.md#虛擬捲動-virtual-scrolling)

---

## 位元打包與數值量化 (Bit Packing & Quantization)

將布林值、有界整數、定點量化浮點數與最小三元四元數依精確位元寬度寫入位元流，取代位元組對齊的 JSON 或結構體，將封包體積壓縮至 1200 位元組 MTU 之內。

**Prompt 範例:**

```text
請實作 `BitWriter`/`BitReader` 位元流序列化器：將 `[-512, 512]` 範圍的世界座標量化至 1cm 精度（每軸 17 bits），以最小三元法（Smallest-Three）編碼四元數（29 bits），並將單一 UDP 封包上限控制在 1200 bytes。
```

**標籤:** `game-dev` `networking` `performance`

**相關術語:** [快照差異壓縮](./networking.md#快照差異壓縮-snapshot-delta-compression) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer)

---

## 可靠 UDP（自訂可靠性傳輸層） (Reliable UDP (Custom Reliability Layer))

在 UDP 之上實作選擇性重傳、序號、ACK 位元欄與多通道（可靠有序／不可靠最新），讓即時狀態快照可自由丟棄過時封包，徹底避開 TCP 隊頭阻塞。

**Prompt 範例:**

```text
請在 UDP 之上封裝支援三種通道的傳輸層：`UnreliableSequenced`（移動快照）、`ReliableOrdered`（聊天與背包）與 `ReliableUnordered`（戰鬥事件），並在每個封包標頭內附帶 32 位元 ACK 位元欄。
```

**標籤:** `game-dev` `networking` `transport`

**相關術語:** [位元打包與數值量化](./networking.md#位元打包與數值量化-bit-packing-quantization) · [RPC 與狀態複製分工](./networking.md#rpc-與狀態複製分工-rpcs-vs-state-replication) · [自適應抖動緩衝區](./networking.md#自適應抖動緩衝區-adaptive-jitter-buffer) · [高韌性 WebSocket 客戶端](../frontend/state-and-data-fetching.md#高韌性-websocket-客戶端-resilient-websocket-client) · [隊頭阻塞（Head-of-Line Blocking）](../backend/concurrency-resilience.md#隊頭阻塞head-of-line-blocking-head-of-line-hol-blocking)

---

## 伺服器模擬頻率與快照發送率 (Server Tick Rate & Snapshot Send Rate)

將伺服器內部固定模擬頻率（如 60 Hz 以維持精準物理與命中判定）與對外網路廣播頻率（如 20–30 Hz）解耦，在手感精度與頻寬成本間取得最佳平衡。

**Prompt 範例:**

```text
請將專屬伺服器主迴圈設定為 `60 Hz`（`16.67ms` tick）執行物理與戰鬥模擬，並每 3 個 tick（即 `20 Hz` 發送率）對客戶端序列化與廣播一次差異快照。
```

**標籤:** `game-dev` `networking` `simulation`

**相關術語:** [固定時間步長累加器](./physics.md#固定時間步長累加器-fixed-timestep-accumulator) · [實體插值](./networking.md#實體插值-entity-interpolation)

---

## 航位推算與客戶端外推 (Dead Reckoning & Extrapolation)

當遠端實體快照延遲或遺失導致插值緩衝耗盡時，依據最後已知速度與加速度向前推算位置，並於新封包恢復後平滑混合修正軌跡。

**Prompt 範例:**

```text
請為遠端載具同步加入有界航位推算外推（Dead Reckoning）：當插值緩衝耗盡時，依速度與角速度向前外推最多 `250ms`，恢復收到封包後以三次 Hermite 樣條平滑修正位置。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [實體插值](./networking.md#實體插值-entity-interpolation) · [自適應抖動緩衝區](./networking.md#自適應抖動緩衝區-adaptive-jitter-buffer)

---

## 自適應輸入延遲 (Adaptive Input Delay)

依當前網路往返延遲（RTT）主動將本地輸入延後極少數幀（通常 1–3 幀）執行，爭取遠端輸入即時抵達的時間，大幅減少回滾網路代碼造成的畫面跳變。

**Prompt 範例:**

```text
請在回滾引擎中加入可調式輸入延遲（0–4 幀）：預設依 `ceil(oneWayLatencyMs / 16.67) - 1` 計算並上限設為 `2` 幀，在維持俐落操作感的同時將視覺回滾頻率減半。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [回滾網路代碼（Rollback Netcode）](./networking.md#回滾網路代碼rollback-netcode-rollback-netcode) · [自適應抖動緩衝區](./networking.md#自適應抖動緩衝區-adaptive-jitter-buffer)

---

## RPC 與狀態複製分工 (RPCs vs. State Replication)

將持久性的世界狀態（血量、門扇開關、裝備武器）設計為可複製屬性，僅將一次性視覺與音效事件留給遠端程序呼叫（RPC），確保中途加入或斷線重連的玩家能還原正確場景。

**Prompt 範例:**

```text
請檢視多人門扇與增益系統：將持久狀態（`isDoorOpen`、`activeBuffs`）從廣播 RPC 改為狀態複製屬性，確保中途加入與重連客戶端自動同步最新狀態，僅保留 RPC 用於一次性音效與粒子觸發。
```

**標籤:** `game-dev` `networking` `architecture`

**相關術語:** [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer)

---

## 主機遷移（Host Migration） (Host Migration)

定期將權威戰局狀態同步給備援節點，當目前的玩家主機（Listen Server）斷線時，確定性選出延遲最低的節點接手成為新主機並無縫續戰。

**Prompt 範例:**

```text
請實作 Listen Server 主機遷移（Host Migration）：依最低平均 RTT 與最長在線時間從大廳名單選出新主機，交接期間暫停戰局最多 `5s`，並以最新同步的檢查點狀態恢復模擬。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [NAT 穿透與中繼備援](./networking.md#nat-穿透與中繼備援-nat-punchthrough-relay-fallback) · [領導者選舉（Leader Election）](../backend/concurrency-resilience.md#領導者選舉leader-election-leader-election)

---

## NAT 穿透與中繼備援 (NAT Punchthrough & Relay Fallback)

透過輕量信令與 STUN 伺服器協調雙方同時發送對外 UDP 封包進行打洞（Hole Punching）以建立 P2P 直連，並在遇到對稱型 NAT 或嚴格防火牆時自動降級至中繼伺服器（Relay）。

**Prompt 範例:**

```text
請實作 P2P 連線引導模組：透過配對信令伺服器交換公網 ICE/STUN 候選位址，嘗試 `2s` UDP NAT 打洞直連，若逾時則無縫降級改走區域封包中繼伺服器（Relay）。
```

**標籤:** `game-dev` `networking` `transport`

**相關術語:** [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [主機遷移（Host Migration）](./networking.md#主機遷移host-migration-host-migration)

---

## 自適應抖動緩衝區 (Adaptive Jitter Buffer)

依封包抵達時間間隔的變異度（Jitter）動態調整接收佇列深度，並微調客戶端時鐘速率以吸收 Wi-Fi 延遲尖峰，避免畫面頓挫或延遲永久膨脹。

**Prompt 範例:**

```text
請為伺服器快照接收端實作自適應抖動緩衝區（Adaptive Jitter Buffer）：以指數移動平均（EWMA）估算抵達抖動，將目標緩衝深度設為 `1.5x` 抖動加 1 個 tick，並以 `±2%` 微調客戶端時間流速平順消化或補充佇列。
```

**標籤:** `game-dev` `networking` `transport`

**相關術語:** [實體插值](./networking.md#實體插值-entity-interpolation) · [航位推算與客戶端外推](./networking.md#航位推算與客戶端外推-dead-reckoning-extrapolation) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer)

---

## 確認位元欄（Ack Bitfield）與序號回繞 (Ack Bitfield & Sequence Wraparound)

在每個 UDP 封包標頭內嵌 16 位元序號、最新確認號 `ack` 與 32 位元 `ack_bitfield`，搭配模半區間比較（`sequence_greater_than`），讓單一封包即可冗餘確認前 33 個封包且安全跨越 16 位元序號回繞。

**Prompt 範例:**

```text
請在自訂 UDP 傳輸層中加入確認位元欄（Ack Bitfield）標頭：每個封包夾帶 `uint16 sequence`、`uint16 ack` 與 `uint32 ackBits`，以半區間模比較安全處理 16 位元序號回繞，並在未確認封包滑出視窗時觸發丟包回呼。
```

**標籤:** `game-dev` `networking` `transport`

**相關術語:** [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [固定大小封包序號緩衝區](./networking.md#固定大小封包序號緩衝區-fixed-size-packet-sequence-buffer) · [二元好壞模式 UDP 擁塞控制](./networking.md#二元好壞模式-udp-擁塞控制-binary-goodbad-mode-udp-congestion-control) · [至少一次投遞與冪等消費者](../backend/system-architecture.md#至少一次投遞與冪等消費者-at-least-once-delivery-idempotent-consumer)

---

## 最小三分量四元數壓縮（Smallest-Three） (Smallest-Three Quaternion Compression)

利用單位四元數長度為 1 的性質，捨棄絕對值最大的分量（僅傳 2 位元索引並將其轉正），將其餘三個落在 `[-1/sqrt(2), +1/sqrt(2)]` 的分量各量化為 9–10 位元，接收端再以 `sqrt(1 - a^2 - b^2 - c^2)` 還原，將旋轉資料從 128 位元壓縮至約 29–32 位元。

**Prompt 範例:**

```text
請在快照位元打包器中實作最小三分量四元數壓縮（Smallest-Three）：寫入最大絕對值分量的 2 位元索引、若該分量為負則反轉四元數正負號、將其餘三分量各量化為 9 位元（共 29 位元），解碼端再還原第四分量。
```

**標籤:** `game-dev` `networking` `optimization`

**相關術語:** [位元打包與數值量化](./networking.md#位元打包與數值量化-bit-packing-quantization) · [快照差異壓縮](./networking.md#快照差異壓縮-snapshot-delta-compression) · [快照 MTU 分片與頻寬洪泛](./failure-modes.md#快照-mtu-分片與頻寬洪泛-snapshot-mtu-fragmentation-bandwidth-flooding)

---

## 優先度累加器（頻寬上限狀態複製） (Priority Accumulator (Bandwidth-Capped Replication))

在固定封包頻寬預算下同步數百個實體的排程演算法：每 tick 將各實體的即時優先度累加至持久累加值，依累加值由高到低打包至 MTU 上限後將已發送實體歸零，確保高優先物件即時更新且低優先物件永不飢餓。

**Prompt 範例:**

```text
請在伺服器複製迴圈中實作優先度累加器（Priority Accumulator）：每 tick 將 `computeEntityPriority(entity, client)` 累加至 `acc[entity]`，降冪排序並依序序列化至 `1200` 位元組 MTU 上限，最後將已打包實體的累加值歸零。
```

**標籤:** `game-dev` `networking` `optimization`

**相關術語:** [興趣管理與相關性過濾（AOI）](./networking.md#興趣管理與相關性過濾aoi-interest-management-relevancy) · [混合狀態同步（輸入預測＋權威狀態校正）](./networking.md#混合狀態同步輸入預測權威狀態校正-hybrid-state-synchronization-input-authoritative-correction) · [快照 MTU 分片與頻寬洪泛](./failure-modes.md#快照-mtu-分片與頻寬洪泛-snapshot-mtu-fragmentation-bandwidth-flooding) · [優先權佇列模式（Priority Queue）](../backend/concurrency-resilience.md#優先權佇列模式priority-queue-priority-queue-pattern) · [請求關鍵度分級與優先權降載](../devops/observability-and-sre.md#請求關鍵度分級與優先權降載-request-criticality-tiers-priority-shedding)

---

## 二元好壞模式 UDP 擁塞控制 (Binary Good/Bad Mode UDP Congestion Control)

透過監測平滑 RTT 在「正常速率（如 30 Hz）」與「降載速率（如 10 Hz）」之間切換，並在頻繁震盪時以指數退避延長恢復等待時間，避免路由器緩衝膨脹（Bufferbloat）同時免除 TCP 隊頭阻塞。

**Prompt 範例:**

```text
請在確認位元欄 RTT 估算之上加入二元好壞模式 UDP 擁塞控制：當平滑 RTT 超過 `250ms` 時將發包率從 `30 Hz` 降至 `10 Hz`，若恢復後 `10s` 內再度擁塞則將升級等待時間加倍（上限 `60s`）。
```

**標籤:** `game-dev` `networking` `transport`

**相關術語:** [確認位元欄（Ack Bitfield）與序號回繞](./networking.md#確認位元欄ack-bitfield與序號回繞-ack-bitfield-sequence-wraparound) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [伺服器模擬頻率與快照發送率](./networking.md#伺服器模擬頻率與快照發送率-server-tick-rate-snapshot-send-rate) · [背壓控制（Backpressure）](../backend/concurrency-resilience.md#背壓控制backpressure-backpressure) · [自適應併發限制](../backend/concurrency-resilience.md#自適應併發限制-adaptive-concurrency-limiting) · [用戶端自適應節流](../devops/observability-and-sre.md#用戶端自適應節流-client-side-adaptive-throttling)

---

## UDP 連線權杖與挑戰回應交握 (UDP Connect Token & Challenge-Response Handshake)

由 HTTPS 驗證後端核發短效 AEAD 加密連線權杖（Connect Token），客戶端以填充封包提交後，遊戲伺服器再回送無狀態挑戰權杖（Challenge Token）驗證真實來源 IP，確認無誤後才配置連線工作階段。

**Prompt 範例:**

```text
請實作 netcode.io 風格的 UDP 安全交握：要求連線請求封包填充至至少 `1200` 位元組並驗證後端核發的短效 AEAD 連線權杖，接著回傳綁定來源 IP／埠號的無狀態加密挑戰碼，收到正確回應後才分配玩家槽位。
```

**標籤:** `game-dev` `networking` `security`

**相關術語:** [權威伺服器架構](./networking.md#權威伺服器架構-authoritative-server-architecture) · [NAT 穿透與中繼備援](./networking.md#nat-穿透與中繼備援-nat-punchthrough-relay-fallback) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [驗證加密（AEAD）](../security/cryptography-and-secrets.md#驗證加密aead-authenticated-encryption-aead) · [短效期臨時憑證](../security/authentication-and-access-control.md#短效期臨時憑證-short-lived-ephemeral-credentials) · [Nonce 唯一性與防重用](../security/cryptography-and-secrets.md#nonce-唯一性與防重用-nonce-uniqueness-reuse-prevention)

---

## 固定大小封包序號緩衝區 (Fixed-Size Packet Sequence Buffer)

以預先配置的循環陣列依 `seq % capacity` 映射回繞的 16 位元封包序號，並搭配平行的 `entrySequence[]` 標記陣列，實現零堆積配置的 `O(1)` 查詢、重複封包過濾與過期槽位自動驅逐。

**Prompt 範例:**

```text
請實作固定大小的 `SequenceBuffer<T, 256>` 來追蹤收發 UDP 封包：以 `seq & 255` 索引槽位並維護平行的 `uint32 entrySeq[256]`（空槽記為 `0xFFFFFFFF`），在 `headSequence` 前進時自動清除跨過的過期槽位。
```

**標籤:** `game-dev` `networking` `memory`

**相關術語:** [確認位元欄（Ack Bitfield）與序號回繞](./networking.md#確認位元欄ack-bitfield與序號回繞-ack-bitfield-sequence-wraparound) · [環形緩衝事件佇列與合併去重](./engine-architecture.md#環形緩衝事件佇列與合併去重-ring-buffer-event-queue-coalescing) · [可靠 UDP（自訂可靠性傳輸層）](./networking.md#可靠-udp自訂可靠性傳輸層-reliable-udp-custom-reliability-layer) · [亂序事件投遞與過期狀態覆寫](../backend/system-architecture.md#亂序事件投遞與過期狀態覆寫-out-of-order-event-delivery-stale-overwrite)

---

## 混合狀態同步（輸入預測＋權威狀態校正） (Hybrid State Synchronization (Input + Authoritative Correction))

讓客戶端依據輸入執行完整本地物理模擬，同時由權威伺服器透過優先度串流剛體狀態校正（座標、四元數、線速度與角速度）的網路物理架構，無須跨平台嚴格確定性即可支援大量互動物理物件。

**Prompt 範例:**

```text
請以混合狀態同步（Hybrid State Synchronization）設計多人載具與木箱物理：客戶端依輸入完整模擬所有剛體，伺服器透過優先度累加器持續下發剛體校正（座標、最小三分量四元數、線／角速度），並在 100ms 內平滑消弭視覺誤差。
```

**標籤:** `game-dev` `networking` `multiplayer`

**相關術語:** [優先度累加器（頻寬上限狀態複製）](./networking.md#優先度累加器頻寬上限狀態複製-priority-accumulator-bandwidth-capped-replication) · [客戶端預測](./networking.md#客戶端預測-client-side-prediction) · [確定性鎖步同步](./networking.md#確定性鎖步同步-deterministic-lockstep) · [樂觀 UI](../frontend/performance.md#樂觀-ui-optimistic-ui) · [事件溯源（Event Sourcing）](../backend/system-architecture.md#事件溯源event-sourcing-event-sourcing)
