---
title: "AI 輔助開發技術詞彙表"
lang: zh-Hant
---

[English](../en/README.md) | **繁體中文** | [日本語](../ja/README.md)

# AI 輔助開發技術詞彙表

精簡、高槓桿的技術術語、一句話白話解釋，以及可直接貼給 AI 程式代理使用的提示詞範例。

## 技術領域

| 領域 | 涵蓋重點 | 主題清單 |
| --- | --- | --- |
| **UI / UX 設計** (`ui-ux`) | 設計、版面配置、互動模式與設計系統（不限技術棧）。 | [互動模式](./ui-ux/interaction-patterns.md) (5 個術語) |
| **前端工程** (`frontend`) | 瀏覽器效能、狀態管理、渲染最佳化與無障礙工程。 | [前端效能](./frontend/performance.md) (5 個術語) |
| **後端工程** (`backend`) | API 設計、資料庫建模、系統架構、並發與系統韌性。 | [API 設計與韌性](./backend/api-design.md) (5 個術語) |
| **軟體測試** (`testing`) | 測試策略、模擬替身、契約與邊界測試及系統可靠度。 | _規劃中_ |
| **資訊安全** (`security`) | 身份驗證、網頁與 API 防護、密鑰管理、密碼學與系統強化。 | _規劃中_ |
| **DevOps 與維運** (`devops`) | 部署策略、容器化、CI/CD 流程與系統可觀測性。 | _規劃中_ |
| **AI 工程** (`ai-engineering`) | LLM 整合、RAG、代理人工作流、評測與護欄設計。 | _規劃中_ |
| **遊戲開發** (`game-dev`) | 遊戲手感、物理機制、渲染最佳化與連線架構。 | [遊戲手感與核心機制](./game-dev/mechanics.md) (5 個術語) |

## 全部術語索引

### UI / UX 設計

- [漸進式揭露 (Progressive Disclosure)](./ui-ux/interaction-patterns.md#漸進式揭露-progressive-disclosure) — 先只顯示最核心的選項，等使用者需要時再展開進階設定或細節，避免一次呈現過多資訊造成負擔。
- [空狀態 (Empty State)](./ui-ux/interaction-patterns.md#空狀態-empty-state) — 當清單、儀表板或搜尋結果尚無資料時顯示的引導畫面，用來說明原因並提示使用者的下一步操作。
- [骨架屏 (Skeleton Screen)](./ui-ux/interaction-patterns.md#骨架屏-skeleton-screen) — 在內容載入期間顯示與最終排版相似的低保真佔位區塊，以降低等待感並避免版面跳動。
- [可供性 (Affordance)](./ui-ux/interaction-patterns.md#可供性-affordance) — 介面元素上的視覺或互動線索，讓使用者一眼就知道該如何操作，例如按鈕陰影、拖曳手把或游標變化。
- [微互動 (Micro-interaction)](./ui-ux/interaction-patterns.md#微互動-micro-interaction) — 綁定在單一操作上的細緻動畫或回饋（例如切換開關、複製文字），用來即時確認系統已收到使用者的操作。

### 前端工程

- [樂觀 UI (Optimistic UI)](./frontend/performance.md#樂觀-ui-optimistic-ui) — 在使用者執行操作後先假設後端請求會成功並立即更新畫面，若請求失敗再平順回滾並提示錯誤。
- [防抖 (Debounce)](./frontend/performance.md#防抖-debounce) — 在連續快速觸發事件（如輸入文字或縮放視窗）時延後執行函式，直到停止觸發並超過指定時間後才真正執行一次。
- [虛擬捲動 (Virtual Scrolling)](./frontend/performance.md#虛擬捲動-virtual-scrolling) — 只渲染目前出現在可視捲動範圍內的項目（加上少量緩衝區），避免一次掛載數千個 DOM 節點導致畫面卡頓。
- [程式碼分割 (Code Splitting)](./frontend/performance.md#程式碼分割-code-splitting) — 將 JavaScript 打包檔依路由或大型元件拆分為較小的區塊並按需載入，以縮短初次載入時間。
- [記憶化 (Memoization)](./frontend/performance.md#記憶化-memoization) — 快取耗時計算或元件渲染的結果，當輸入參數沒有變化時直接重用快取結果，避免不必要的重複運算。

### 後端工程

- [冪等性 (Idempotency)](./backend/api-design.md#冪等性-idempotency) — 確保同一個 API 請求重複送出多次時，對系統狀態造成的結果與只執行一次完全相同，避免重試導致重複扣款或重複建立資料。
- [速率限制 (Rate Limiting)](./backend/api-design.md#速率限制-rate-limiting) — 限制單一客戶端或金鑰在指定時間區間內可發送的請求次數，以保護後端服務免於濫用與突發流量衝擊。
- [游標分頁 (Cursor Pagination)](./backend/api-design.md#游標分頁-cursor-pagination) — 使用指向最後一筆資料的不透明游標取代傳統數字位移量來分頁，避免資料頻繁變動時出現漏項或重複，同時提升大表查詢效能。
- [Webhook](./backend/api-design.md#webhook) — 由來源系統在事件發生時主動發送 HTTP 回呼通知至目標網址的機制，用來即時傳遞事件並避免不斷輪詢。
- [斷路器 (Circuit Breaker)](./backend/api-design.md#斷路器-circuit-breaker) — 當下游相依服務持續失敗時暫時切斷呼叫的容錯保護機制，讓系統快速失敗並等待恢復，避免故障連鎖擴散。

### 遊戲開發

- [土狼時間 (Coyote Time)](./game-dev/mechanics.md#土狼時間-coyote-time) — 角色離開平台邊緣後的極短寬限時間，在此期間按下跳躍仍會判定為有效起跳，讓平台跳躍手感更順手且公平。
- [輸入緩衝 (Input Buffering)](./game-dev/mechanics.md#輸入緩衝-input-buffering) — 將玩家稍微提早按下的指令（例如快著地前的跳躍或攻擊）短暫保留，待角色一進入可操作狀態就立刻自動觸發。
- [頓幀 (Hitstop)](./game-dev/mechanics.md#頓幀-hitstop) — 攻擊命中瞬間短暫停格（通常為 30–100ms）的演出技巧，用來強化打擊重量感、力量感與命中辨識度。
- [物件池 (Object Pooling)](./game-dev/mechanics.md#物件池-object-pooling) — 預先建立並重複使用高頻生成的物件（如子彈、粒子或敵人），避免不斷建立與銷毀造成的記憶體配置與垃圾回收卡頓。
- [狀態機 (State Machine)](./game-dev/mechanics.md#狀態機-state-machine) — 將實體行為拆分為互斥的離散狀態（如待機、奔跑、跳躍、下落）與明確的轉換規則，避免大量布林旗標交錯導致的狀態錯誤。
