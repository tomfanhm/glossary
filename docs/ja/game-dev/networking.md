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
- [ACKビットフィールドとシーケンス番号ラップアラウンド (Ack Bitfield & Sequence Wraparound)](#ackビットフィールドとシーケンス番号ラップアラウンド-ack-bitfield-sequence-wraparound)
- [スモーレストスリー・クォータニオン圧縮 (Smallest-Three Quaternion Compression)](#スモーレストスリークォータニオン圧縮-smallest-three-quaternion-compression)
- [プライオリティ・アキュムレータ（帯域上限レプリケーション） (Priority Accumulator (Bandwidth-Capped Replication))](#プライオリティアキュムレータ帯域上限レプリケーション-priority-accumulator-bandwidth-capped-replication)
- [Good/Bad二状態UDP輻輳制御 (Binary Good/Bad Mode UDP Congestion Control)](#goodbad二状態udp輻輳制御-binary-goodbad-mode-udp-congestion-control)
- [UDP接続トークンとチャレンジレスポンス・ハンドシェイク (UDP Connect Token & Challenge-Response Handshake)](#udp接続トークンとチャレンジレスポンスハンドシェイク-udp-connect-token-challenge-response-handshake)
- [固定長パケット・シーケンスバッファ (Fixed-Size Packet Sequence Buffer)](#固定長パケットシーケンスバッファ-fixed-size-packet-sequence-buffer)
- [ハイブリッド状態同期（入力駆動＋権威補正） (Hybrid State Synchronization (Input + Authoritative Correction))](#ハイブリッド状態同期入力駆動権威補正-hybrid-state-synchronization-input-authoritative-correction)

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

---

## ACKビットフィールドとシーケンス番号ラップアラウンド (Ack Bitfield & Sequence Wraparound)

各UDPヘッダに16ビットのシーケンス番号・最新 `ack`・32ビットの `ack_bitfield` を埋め込み、半空間モジュロ比較（`sequence_greater_than`）を使うことで、専用ACKパケットなしに過去33パケットを冗長確認しつつ16ビット桁あふれを安全に処理する手法。

**プロンプト例:**

```text
独自UDPトランスポートにACKビットフィールド・ヘッダを実装してください。全パケットに `uint16 sequence`・`uint16 ack`・`uint32 ackBits` を含め、16ビット折り返し対応の順序比較と未確認パケットの損失通知を実装してください。
```

**タグ:** `game-dev` `networking` `transport`

**関連用語:** [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [固定長パケット・シーケンスバッファ](./networking.md#固定長パケットシーケンスバッファ-fixed-size-packet-sequence-buffer) · [Good/Bad二状態UDP輻輳制御](./networking.md#goodbad二状態udp輻輳制御-binary-goodbad-mode-udp-congestion-control) · [At-Least-Once配信とべき等コンシューマー](../backend/system-architecture.md#at-least-once配信とべき等コンシューマー-at-least-once-delivery-idempotent-consumer)

---

## スモーレストスリー・クォータニオン圧縮 (Smallest-Three Quaternion Compression)

単位クォータニオンのノルムが1であることを利用し、絶対値最大の成分を省略（2ビットのインデックスのみ送信し正符号へ正規化）して残り3成分を `[-1/sqrt(2), +1/sqrt(2)]` で量子化・復元することで、回転データを128ビットから約29〜32ビットへ圧縮する技法。

**プロンプト例:**

```text
スナップショットのビットパッカーにスモーレストスリー・クォータニオン圧縮を実装してください。最大絶対値成分の2ビットインデックスを書き出し、負なら符号反転したうえで残り3成分を各9ビット（計29ビット）で量子化し、受信側で第4成分を復元してください。
```

**タグ:** `game-dev` `networking` `optimization`

**関連用語:** [ビットパッキングと量子化](./networking.md#ビットパッキングと量子化-bit-packing-quantization) · [スナップショット差分圧縮](./networking.md#スナップショット差分圧縮-snapshot-delta-compression) · [スナップショットMTU分割と帯域フラッディング](./failure-modes.md#スナップショットmtu分割と帯域フラッディング-snapshot-mtu-fragmentation-bandwidth-flooding)

---

## プライオリティ・アキュムレータ（帯域上限レプリケーション） (Priority Accumulator (Bandwidth-Capped Replication))

固定パケット帯域内で多数のオブジェクトを同期するため、各ティックで優先度を累積値へ加算し、降順ソートしてMTU上限まで詰めた送信済みオブジェクトの累積値のみ0へ戻すことで、低優先オブジェクトの飢餓を防ぎつつ重要オブジェクトを高頻度同期する手法。

**プロンプト例:**

```text
サーバーのレプリケーションループにプライオリティ・アキュムレータを実装してください。毎ティック `computeEntityPriority(entity, client)` を `acc[entity]` へ加算し、降順ソートして `1200` バイトのMTU予算まで詰めた後、送信済みエンティティのみ `acc` を0へリセットしてください。
```

**タグ:** `game-dev` `networking` `optimization`

**関連用語:** [インタレスト管理と関連性フィルタリング（AOI）](./networking.md#インタレスト管理と関連性フィルタリングaoi-interest-management-relevancy) · [ハイブリッド状態同期（入力駆動＋権威補正）](./networking.md#ハイブリッド状態同期入力駆動権威補正-hybrid-state-synchronization-input-authoritative-correction) · [スナップショットMTU分割と帯域フラッディング](./failure-modes.md#スナップショットmtu分割と帯域フラッディング-snapshot-mtu-fragmentation-bandwidth-flooding) · [優先度キューパターン（Priority Queue）](../backend/concurrency-resilience.md#優先度キューパターンpriority-queue-priority-queue-pattern) · [リクエスト重要度ティアと優先度ベース負荷制限](../devops/observability-and-sre.md#リクエスト重要度ティアと優先度ベース負荷制限-request-criticality-tiers-priority-shedding)

---

## Good/Bad二状態UDP輻輳制御 (Binary Good/Bad Mode UDP Congestion Control)

平滑化RTTを監視して通常送信レート（例：30Hz）と低速退避レート（例：10Hz）を切り替え、復帰直後に再輻輳した場合は待機時間を指数バックオフで延長することで、TCPのHOLブロッキングなしにルーターのバッファブロートを防ぐ制御方式。

**プロンプト例:**

```text
ACKビットフィールドのRTT推定器にGood/Bad二状態UDP輻輳制御を追加してください。平滑化RTTが `250ms` を超えたら送信レートを `30Hz` から `10Hz` へ落とし、復帰後 `10秒` 以内に再発したら復帰待機時間を倍増（最大 `60秒`）させてください。
```

**タグ:** `game-dev` `networking` `transport`

**関連用語:** [ACKビットフィールドとシーケンス番号ラップアラウンド](./networking.md#ackビットフィールドとシーケンス番号ラップアラウンド-ack-bitfield-sequence-wraparound) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [サーバーティックレートと送信レート](./networking.md#サーバーティックレートと送信レート-server-tick-rate-snapshot-send-rate) · [バックプレッシャー](../backend/concurrency-resilience.md#バックプレッシャー-backpressure) · [適応型同時実行数制限（Adaptive Concurrency Limiting）](../backend/concurrency-resilience.md#適応型同時実行数制限adaptive-concurrency-limiting-adaptive-concurrency-limiting) · [クライアント側アダプティブスロットリング](../devops/observability-and-sre.md#クライアント側アダプティブスロットリング-client-side-adaptive-throttling)

---

## UDP接続トークンとチャレンジレスポンス・ハンドシェイク (UDP Connect Token & Challenge-Response Handshake)

HTTPS認証バックエンドが発行した短命AEAD暗号化接続トークンをパディング済みリクエストで提示させ、さらにサーバーがステートレスなチャレンジ応答で送信元IPの実在性を確認してからセッション領域を確保する安全なUDP接続手順。

**プロンプト例:**

```text
netcode.io方式のUDPハンドシェイクを実装してください。`1200` バイト以上にパディングされた接続要求で短命AEAD接続トークンを検証し、送信元IP/ポートに紐づくステートレスな暗号化チャレンジを返送して応答確認後にのみプレイヤースロットを確保してください。
```

**タグ:** `game-dev` `networking` `security`

**関連用語:** [権威サーバーアーキテクチャ](./networking.md#権威サーバーアーキテクチャ-authoritative-server-architecture) · [NATトラバーサルとリレーフォールバック](./networking.md#natトラバーサルとリレーフォールバック-nat-punchthrough-relay-fallback) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [認証付き暗号（AEAD）](../security/cryptography-and-secrets.md#認証付き暗号aead-authenticated-encryption-aead) · [短命エフェメラル認証情報](../security/authentication-and-access-control.md#短命エフェメラル認証情報-short-lived-ephemeral-credentials) · [Nonce一意性と再利用防止](../security/cryptography-and-secrets.md#nonce一意性と再利用防止-nonce-uniqueness-reuse-prevention)

---

## 固定長パケット・シーケンスバッファ (Fixed-Size Packet Sequence Buffer)

折り返す16ビットのパケットシーケンス番号を `seq % capacity` で固定長配列へマッピングし、並行する `entrySequence[]` 配列で有効性を管理することで、ゼロアロケーションかつ `O(1)` の参照・重複排除・古いスロット破棄を実現するデータ構造。

**プロンプト例:**

```text
送受信UDPパケット追跡用の固定長 `SequenceBuffer<T, 256>` を実装してください。`seq & 255` でスロットを参照し、並行配列 `uint32 entrySeq[256]`（空は `0xFFFFFFFF`）を保持して `headSequence` 更新時にスキップ範囲を自動クリアしてください。
```

**タグ:** `game-dev` `networking` `memory`

**関連用語:** [ACKビットフィールドとシーケンス番号ラップアラウンド](./networking.md#ackビットフィールドとシーケンス番号ラップアラウンド-ack-bitfield-sequence-wraparound) · [リングバッファ・イベントキューと統合（Coalescing）](./engine-architecture.md#リングバッファイベントキューと統合coalescing-ring-buffer-event-queue-coalescing) · [リライアブルUDP（カスタム信頼性レイヤー）](./networking.md#リライアブルudpカスタム信頼性レイヤー-reliable-udp-custom-reliability-layer) · [順序逆転イベント配信と古い状態の上書き](../backend/system-architecture.md#順序逆転イベント配信と古い状態の上書き-out-of-order-event-delivery-stale-overwrite)

---

## ハイブリッド状態同期（入力駆動＋権威補正） (Hybrid State Synchronization (Input + Authoritative Correction))

クライアント側で入力に基づくローカル物理シミュレーションを常時実行しつつ、権威サーバーから優先度順に剛体状態（位置・クォータニオン・線速度・角速度）の補正を配信することで、完全な決定論なしに大規模な物理インタラクションを同期する設計。

**プロンプト例:**

```text
マルチプレイの車両・木箱物理をハイブリッド状態同期で設計してください。クライアント側で全剛体をローカル模擬し、サーバーからプライオリティ順の補正状態（位置・圧縮回転・速度・角速度）を受信して100msかけて視覚誤差を滑らかに吸収してください。
```

**タグ:** `game-dev` `networking` `multiplayer`

**関連用語:** [プライオリティ・アキュムレータ（帯域上限レプリケーション）](./networking.md#プライオリティアキュムレータ帯域上限レプリケーション-priority-accumulator-bandwidth-capped-replication) · [クライアント側予測](./networking.md#クライアント側予測-client-side-prediction) · [決定論的ロックステップ](./networking.md#決定論的ロックステップ-deterministic-lockstep) · [楽観的UI](../frontend/performance.md#楽観的ui-optimistic-ui) · [イベントソーシング](../backend/system-architecture.md#イベントソーシング-event-sourcing)
