---
title: "マルチプレイヤー通信と状態同期"
domain: game-dev
topic: networking
lang: ja
tags:
  - game-dev
  - networking
---

[← 用語集インデックスへ戻る](../README.md) · [English](../../en/game-dev/networking.md) | [繁體中文](../../zh-Hant/game-dev/networking.md) | **日本語**

# マルチプレイヤー通信と状態同期

> **ゲーム開発** — 低遅延な操作感・帯域最適化・チート耐性を実現するオンラインゲーム向けネットコード設計、遅延隠蔽技術、トランスポートパターン。

## このページの用語

- [クライアント側予測 (Client-Side Prediction)](#クライアント側予測-client-side-prediction)
- [サーバー調停（リコンシリエーション） (Server Reconciliation)](#サーバー調停リコンシリエーション-server-reconciliation)
- [エンティティ補間 (Entity Interpolation)](#エンティティ補間-entity-interpolation)
- [ラグ補償（サーバー巻き戻し） (Lag Compensation (Server Rewind))](#ラグ補償サーバー巻き戻し-lag-compensation-server-rewind)
- [ロールバックネットコード (Rollback Netcode)](#ロールバックネットコード-rollback-netcode)
- [決定論的ロックステップ (Deterministic Lockstep)](#決定論的ロックステップ-deterministic-lockstep)
- [権威サーバーアーキテクチャ (Authoritative Server Architecture)](#権威サーバーアーキテクチャ-authoritative-server-architecture)
- [スナップショット差分圧縮 (Snapshot Delta Compression)](#スナップショット差分圧縮-snapshot-delta-compression)
- [インタレスト管理と関連性フィルタリング（AOI） (Interest Management & Relevancy)](#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy)
- [ビットパッキングと量子化 (Bit Packing & Quantization)](#ビットパッキングと量子化-bit-packing-quantization)
- [リライアブルUDP（カスタム信頼性レイヤー） (Reliable UDP (Custom Reliability Layer))](#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer)
- [サーバーティックレートと送信レート (Server Tick Rate & Snapshot Send Rate)](#サーバーティックレートと送信レート-server-tick-rate-snapshot-send-rate)
- [デッドレコニングと外挿補間 (Dead Reckoning & Extrapolation)](#デッドレコニングと外挿補間-dead-reckoning-extrapolation)
- [適応型入力遅延 (Adaptive Input Delay)](#適応型入力遅延-adaptive-input-delay)
- [RPCと状態レプリケーションの使い分け (RPCs vs. State Replication)](#rpcと状態レプリケーションの使い分け-rpcs-vs-state-replication)
- [ホストマイグレーション (Host Migration)](#ホストマイグレーション-host-migration)
- [NATトラバーサルとリレーフォールバック (NAT Punchthrough & Relay Fallback)](#natトラバーサルとリレーフォールバック-nat-punchthrough-relay-fallback)
- [適応型ジッターバッファ (Adaptive Jitter Buffer)](#適応型ジッターバッファ-adaptive-jitter-buffer)

---

## クライアント側予測 (Client-Side Prediction)

サーバーからの応答を待たずにローカルでプレイヤーの移動・行動入力を即座に適用し、100ms超の遅延環境でも遅延を感じさせない操作感を実現する手法。

**プロンプト例:**

```text
プレイヤー移動にクライアント側予測（Client-Side Prediction）を実装してください。各入力tickで共有の決定論的移動関数をローカル実行し、`{ seq, input, predictedPos }` をリングバッファへ保存してからサーバーへ送信してください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [サーバー調停（リコンシリエーション）](./networking.md#サーバー調停リコンシリエーション-server-reconciliation) · [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui)

---

## サーバー調停（リコンシリエーション） (Server Reconciliation)

サーバーから届いた権威スナップショットと同一入力シーケンス番号のローカル予測結果を比較し、ズレがあればサーバー状態へ戻して未確認入力を再実行する同期補正手法。

**プロンプト例:**

```text
クライアント側予測の上にサーバー調停（Server Reconciliation）を追加してください。`lastProcessedSeq` 付きスナップショットを受信したら古い入力を破棄し、誤差が `0.05m` を超えた場合はサーバー座標へ戻して残余入力を再シミュレーションしてください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [クライアント側予測](./networking.md#クライアント側予測-client-side-prediction) · [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [楽観的更新のロールバック不整合](../frontend/failure-modes-and-anti-patterns.md#楽観的更新のロールバック不整合-optimistic-update-rollback-desync)

---

## エンティティ補間 (Entity Interpolation)

リモートエンティティのスナップショットをバッファに保持し、わずかに過去（通常2送信間隔・約100ms前）の時刻で2状態間を補間描画することで、低送信レートやジッター下でも滑らかな動きを保つ手法。

**プロンプト例:**

```text
リモートプレイヤー用に100ms遅延バッファによるエンティティ補間（Entity Interpolation）を実装してください。`t0 <= renderTime <= t1` となる2つのスナップショットから位置を線形補間し、回転はクォータニオンのslerpで補間してください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [デッドレコニングと外挿補間](./networking.md#デッドレコニングと外挿補間-dead-reckoning-extrapolation) · [サーバーティックレートと送信レート](./networking.md#サーバーティックレートと送信レート-server-tick-rate-snapshot-send-rate) · [適応型ジッターバッファ](./networking.md#適応型ジッターバッファ-adaptive-jitter-buffer)

---

## ラグ補償（サーバー巻き戻し） (Lag Compensation (Server Rewind))

サーバー上に直近数百ミリ秒分のプレイヤー判定履歴を保持し、射撃パケット受信時に射撃者が見ていた過去時刻へ一時的に当たり判定を巻き戻して命中検証を行う仕組み。

**プロンプト例:**

```text
ヒットスキャン武器向けにサーバー側ラグ補償（Lag Compensation）を実装してください。300ms分のハートボックス履歴をリングバッファで保持し、射撃検証時に `shotTick - interpDelay`（最大250ms）へ巻き戻してレイキャスト後に復元してください。
```

**タグ:** `game-dev` `networking` `combat`

**関連用語:** [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [エンティティ補間](./networking.md#エンティティ補間-entity-interpolation) · [ヒットボックスとハートボックスの分離](./mechanics.md#ヒットボックスとハートボックスの分離-hitbox-hurtbox-separation)

---

## ロールバックネットコード (Rollback Netcode)

ローカル入力を即座に実行しつつ未着のリモート入力を予測し、実入力到着時に予測と食い違っていれば保存済みスナップショットへ戻って現在フレームまで高速再計算する同期方式。

**プロンプト例:**

```text
10フレーム分の状態スナップショット用リングバッファを持つロールバックネットコードを実装してください。未着のリモート入力は直前入力の継続と予測し、不一致時は最古の分岐フレームから現在tickまで描画なしで再シミュレーションしてください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [適応型入力遅延](./networking.md#適応型入力遅延-adaptive-input-delay) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays)

---

## 決定論的ロックステップ (Deterministic Lockstep)

ワールド状態ではなく各ターンの軽量なプレイヤーコマンドのみを全端末へ共有し、全員分が揃ってから決定論的シミュレーションを進めることで数千ユニットのRTSを低帯域で同期する方式。

**プロンプト例:**

```text
2ターン先行のコマンドバッファを持つ決定論的ロックステップ管理機構を実装してください。ターン `N + 2` の全プレイヤーコマンドが揃った時点でシミュレーションを進め、状態チェックサム照合で非同期を即検知できるようにしてください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [決定論的固定小数点シミュレーション](./physics.md#決定論的固定小数点シミュレーション-deterministic-fixed-point-simulation) · [ロールバックネットコード](./networking.md#ロールバックネットコード-rollback-netcode) · [入力・リプレイ向けコマンドパターン](./mechanics.md#入力リプレイ向けコマンドパターン-command-pattern-for-input-replays)

---

## 権威サーバーアーキテクチャ (Authoritative Server Architecture)

正当なゲーム状態の更新・衝突判定・ダメージ計算・インベントリ操作をすべてサーバー側で実行し、クライアントを信頼しない入力・描画端末として扱うことでチートを根本防止する設計。

**プロンプト例:**

```text
戦闘とアイテム取得を権威サーバー構成へリファクタリングしてください。クライアントは操作意図（`useSkill`・`moveInput`）のみを送り、クールダウン・視線・ダメージをサーバーで検証したうえで状態差分を配信してください。
```

**タグ:** `game-dev` `networking` `security`

**関連用語:** [クライアント側予測](./networking.md#クライアント側予測-client-side-prediction) · [サーバー調停（リコンシリエーション）](./networking.md#サーバー調停リコンシリエーション-server-reconciliation) · [ラグ補償（サーバー巻き戻し）](./networking.md#ラグ補償サーバー巻き戻し-lag-compensation-server-rewind) · [BOLA／IDOR（オブジェクトレベル認可不備）対策](../security/web-and-api-defense.md#bolaidorオブジェクトレベル認可不備対策-bola-idor-prevention)

---

## スナップショット差分圧縮 (Snapshot Delta Compression)

各クライアントが最後にACKした基準スナップショットと現在状態を比較し、変化したエンティティとフィールドだけをビットマスク付きで送信してサーバー帯域を大幅に削減する手法。

**プロンプト例:**

```text
接続ごとにスナップショット差分圧縮を実装してください。各クライアントの `lastAckedSnapshotId` を追跡し、フィールド変更ビットマスクで差分のみを送信しつつ、基準が期限切れの場合はフルキーフレームへフォールバックしてください。
```

**タグ:** `game-dev` `networking` `performance`

**関連用語:** [ビットパッキングと量子化](./networking.md#ビットパッキングと量子化-bit-packing-quantization) · [インタレスト管理と関連性フィルタリング（AOI）](./networking.md#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy) · [ETagと条件付きリクエスト](../backend/api-design.md#etagと条件付きリクエスト-etag-conditional-requests)

---

## インタレスト管理と関連性フィルタリング（AOI） (Interest Management & Relevancy)

空間距離・視界（戦場の霧）・優先度に応じて各クライアントへ同期するエンティティを絞り込み、大規模マルチプレイの帯域拡張性とウォールハック対策を両立する仕組み。

**プロンプト例:**

```text
レプリケーションサーバーに空間ハッシュグリッドベースのインタレスト管理（AOI）を追加してください。戦場の霧で隠れた敵の座標は送信せず、遠距離エンティティの同期頻度は5Hzへ間引いてください。
```

**タグ:** `game-dev` `networking` `performance`

**関連用語:** [空間ハッシュグリッド](./physics.md#空間ハッシュグリッド-spatial-hash-grid) · [スナップショット差分圧縮](./networking.md#スナップショット差分圧縮-snapshot-delta-compression) · [スパースフィールドセット](../backend/api-design.md#スパースフィールドセット-sparse-fieldsets) · [仮想スクロール](../frontend/performance.md#仮想スクロール-virtual-scrolling)

---

## ビットパッキングと量子化 (Bit Packing & Quantization)

真偽値・範囲付き整数・量子化浮動小数点数・Smallest-Threeクォータニオンを最小ビット幅でビットストリームへ詰め込み、UDPパケットをMTU（約1200バイト）未満に収める最適化。

**プロンプト例:**

```text
`BitWriter`/`BitReader` を実装してください。`[-512, 512]` のワールド座標を1cm精度（各軸17bit）へ量子化し、クォータニオンはSmallest-Three法（29bit）で圧縮して、UDPパケットを1200バイト以下に収めてください。
```

**タグ:** `game-dev` `networking` `performance`

**関連用語:** [スナップショット差分圧縮](./networking.md#スナップショット差分圧縮-snapshot-delta-compression) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer)

---

## リライアブルUDP（カスタム信頼性レイヤー） (Reliable UDP (Custom Reliability Layer))

UDP上にシーケンス番号・ACKビットフィールド・複数チャネル（信頼あり順序保証／信頼なし最新優先）を構築し、TCPのヘッドオブラインブロッキングを回避するゲーム通信層。

**プロンプト例:**

```text
全パケットヘッダに32ビットACKビットフィールドを含め、`UnreliableSequenced`（移動スナップショット）・`ReliableOrdered`（チャット／インベントリ）・`ReliableUnordered`（戦闘イベント）の3チャネルを持つUDPラッパーを実装してください。
```

**タグ:** `game-dev` `networking` `transport`

**関連用語:** [ビットパッキングと量子化](./networking.md#ビットパッキングと量子化-bit-packing-quantization) · [RPCと状態レプリケーションの使い分け](./networking.md#rpcと状態レプリケーションの使い分け-rpcs-vs-state-replication) · [適応型ジッターバッファ](./networking.md#適応型ジッターバッファ-adaptive-jitter-buffer) · [耐障害WebSocketクライアント](../frontend/state-and-data-fetching.md#耐障害websocketクライアント-resilient-websocket-client) · [ヘッドオブライン（HoL）ブロッキング](../backend/concurrency-resilience.md#ヘッドオブラインholブロッキング-head-of-line-hol-blocking)

---

## サーバーティックレートと送信レート (Server Tick Rate & Snapshot Send Rate)

物理や当たり判定の精度を保つサーバー内部の固定シミュレーション周波数（例：60Hz）と、クライアントへのネットワーク送信頻度（例：20〜30Hz）を分離して精度と帯域を両立する設計。

**プロンプト例:**

```text
専用サーバーループの物理・戦闘シミュレーションを `60 Hz`（`16.67ms` tick）で回しつつ、クライアントへの差分スナップショット送信は3 tickごと（`20 Hz`）に分離してください。
```

**タグ:** `game-dev` `networking` `simulation`

**関連用語:** [固定タイムステップ・アキュムレータ](./physics.md#固定タイムステップアキュムレータ-fixed-timestep-accumulator) · [エンティティ補間](./networking.md#エンティティ補間-entity-interpolation)

---

## デッドレコニングと外挿補間 (Dead Reckoning & Extrapolation)

パケット遅延や損失で補間バッファが枯渇した際、直前の速度・加速度からリモートエンティティの未来位置を予測し、通信回復時に滑らかに軌道修正する手法。

**プロンプト例:**

```text
リモート車両同期に上限付きデッドレコニング外挿を追加してください。補間バッファが空になったら速度と角速度で最大 `250ms` まで外挿し、新パケット到着後は3次エルミートスプラインで滑らかに補正してください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [エンティティ補間](./networking.md#エンティティ補間-entity-interpolation) · [適応型ジッターバッファ](./networking.md#適応型ジッターバッファ-adaptive-jitter-buffer)

---

## 適応型入力遅延 (Adaptive Input Delay)

現在のRTTに応じてローカル入力の適用を意図的に1〜3フレーム遅らせることでリモート入力の到着猶予を確保し、ロールバック時の視覚的なワープを大幅に減らす調整手法。

**プロンプト例:**

```text
ロールバックエンジンに0〜4フレームの設定可能な入力遅延を追加してください。デフォルトでは `ceil(oneWayLatencyMs / 16.67) - 1`（上限2フレーム）を適用し、操作感を保ちながら視覚ロールバックの発生率を抑えてください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [ロールバックネットコード](./networking.md#ロールバックネットコード-rollback-netcode) · [適応型ジッターバッファ](./networking.md#適応型ジッターバッファ-adaptive-jitter-buffer)

---

## RPCと状態レプリケーションの使い分け (RPCs vs. State Replication)

HP・扉の開閉・装備状態などの持続的な状態はレプリケーションプロパティとして同期し、RPCは一回限りの演出イベントに限定することで、途中参加や再接続クライアントでも常に正しい世界状態を復元できる設計原則。

**プロンプト例:**

```text
マルチプレイの扉とバフ機構を見直し、持続状態（`isDoorOpen`・`activeBuffs`）をマルチキャストRPCから状態レプリケーションへ移行してください。途中参加クライアントにも自動同期されるようにし、RPCは一時的なSE・VFXトリガーのみに限定してください。
```

**タグ:** `game-dev` `networking` `architecture`

**関連用語:** [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer)

---

## ホストマイグレーション (Host Migration)

リッスンサーバー方式で権威セッション状態を定期的にバックアップピアへ複製しておき、現ホスト切断時に最低遅延ピアを新ホストへ昇格させて試合を継続する仕組み。

**プロンプト例:**

```text
リッスンサーバーのホストマイグレーションを実装してください。ロビー名簿から平均RTT最小・稼働時間最長のピアを次期ホストに選出し、最大5秒の引き継ぎポーズ後に最新チェックポイントから試合を再開してください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [NATトラバーサルとリレーフォールバック](./networking.md#natトラバーサルとリレーフォールバック-nat-punchthrough-relay-fallback) · [リーダー選出（Leader Election）](../backend/concurrency-resilience.md#リーダー選出leader-election-leader-election)

---

## NATトラバーサルとリレーフォールバック (NAT Punchthrough & Relay Fallback)

シグナリング／STUNサーバーで同時UDP送信によるホールパンチング（P2P直接接続）を試み、対称型NATや厳格なファイアウォールで失敗した場合は自動的にリレーサーバーへ切り替える接続設計。

**プロンプト例:**

```text
マッチメイキングのシグナリングサーバー経由でICE/STUN候補を交換し、2秒間UDP NATホールパンチングを試行したうえで、タイムアウト時は自動的にリージョンリレーサーバーへフォールバックするP2P接続層を実装してください。
```

**タグ:** `game-dev` `networking` `transport`

**関連用語:** [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [ホストマイグレーション](./networking.md#ホストマイグレーション-host-migration)

---

## 適応型ジッターバッファ (Adaptive Jitter Buffer)

パケット到着間隔のばらつき（ジッター）に応じて受信バッファ深度を動的調整し、クライアント時刻進行を微小に伸縮させることで、Wi-Fi遅延スパイクによるカクつきと恒常的な遅延増大を防ぐ仕組み。

**プロンプト例:**

```text
サーバースナップショット受信用の適応型ジッターバッファを実装してください。EWMAで到着ジッターを算出し、目標バッファ長を `1.5x` ジッター + 1 tickに設定したうえで、クライアント時間倍率を `±2%` 微調整して滑らかに追従させてください。
```

**タグ:** `game-dev` `networking` `transport`

**関連用語:** [エンティティ補間](./networking.md#エンティティ補間-entity-interpolation) · [デッドレコニングと外挿補間](./networking.md#デッドレコニングと外挿補間-dead-reckoning-extrapolation) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer)
