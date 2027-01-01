---
title: "Multiplayer Networking & Synchronization"
domain: game-dev
topic: networking
lang: en
tags:
  - game-dev
  - networking
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/game-dev/networking.md) | [日本語](../../ja/game-dev/networking.md)

# Multiplayer Networking & Synchronization

> **Game Dev** — Netcode architectures, latency-hiding techniques, bandwidth optimizations, and transport patterns for responsive, cheat-resistant online games.

## Terms on This Page

- [Client-Side Prediction](#client-side-prediction)
- [Server Reconciliation](#server-reconciliation)
- [Entity Interpolation](#entity-interpolation)
- [Lag Compensation (Server Rewind)](#lag-compensation-server-rewind)
- [Rollback Netcode](#rollback-netcode)
- [Deterministic Lockstep](#deterministic-lockstep)
- [Authoritative Server Architecture](#authoritative-server-architecture)
- [Snapshot Delta Compression](#snapshot-delta-compression)
- [Interest Management & Relevancy](#interest-management-relevancy)
- [Bit Packing & Quantization](#bit-packing-quantization)
- [Reliable UDP (Custom Reliability Layer)](#reliable-udp-custom-reliability-layer)
- [Server Tick Rate & Snapshot Send Rate](#server-tick-rate-snapshot-send-rate)
- [Dead Reckoning & Extrapolation](#dead-reckoning-extrapolation)
- [Adaptive Input Delay](#adaptive-input-delay)
- [RPCs vs. State Replication](#rpcs-vs-state-replication)
- [Host Migration](#host-migration)
- [NAT Punchthrough & Relay Fallback](#nat-punchthrough-relay-fallback)
- [Adaptive Jitter Buffer](#adaptive-jitter-buffer)
- [Ack Bitfield & Sequence Wraparound](#ack-bitfield-sequence-wraparound)
- [Smallest-Three Quaternion Compression](#smallest-three-quaternion-compression)
- [Priority Accumulator (Bandwidth-Capped Replication)](#priority-accumulator-bandwidth-capped-replication)
- [Binary Good/Bad Mode UDP Congestion Control](#binary-goodbad-mode-udp-congestion-control)
- [UDP Connect Token & Challenge-Response Handshake](#udp-connect-token-challenge-response-handshake)
- [Fixed-Size Packet Sequence Buffer](#fixed-size-packet-sequence-buffer)
- [Hybrid State Synchronization (Input + Authoritative Correction)](#hybrid-state-synchronization-input-authoritative-correction)

---

## Client-Side Prediction

Applying the local player's movement and action inputs immediately on the client without waiting for a server round-trip so controls feel instant even at 100ms+ latency.

**Prompt Example:**

```text
Implement client-side prediction for player movement: run the shared deterministic movement function locally on every input tick, store each `{ seq, input, predictedPos }` in a ring buffer, and send the input packet to the server.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Server Reconciliation](./networking.md#server-reconciliation) · [Authoritative Server Architecture](./networking.md#authoritative-server-architecture) · [Command Pattern for Input & Replays](./mechanics.md#command-pattern-for-input-replays) · [Optimistic UI](../frontend/performance.md#optimistic-ui)

---

## Server Reconciliation

Comparing an authoritative server state snapshot against the client's stored prediction for the same input sequence number; if they diverge, snapping to the server state and replaying all unacknowledged inputs in order.

**Prompt Example:**

```text
Add server reconciliation on top of client-side prediction: when snapshot `lastProcessedSeq` arrives, discard older buffered inputs, compare positions, and if error exceeds `0.05m`, reset to the server state and replay remaining inputs with exponential visual smoothing.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Client-Side Prediction](./networking.md#client-side-prediction) · [Authoritative Server Architecture](./networking.md#authoritative-server-architecture) · [Optimistic Update Rollback Desync](../frontend/failure-modes-and-anti-patterns.md#optimistic-update-rollback-desync)

---

## Entity Interpolation

Buffering incoming authoritative snapshots for remote entities and rendering them slightly in the past (typically 2 snapshot intervals, ~100ms) so remote players glide smoothly despite low send rates and packet jitter.

**Prompt Example:**

```text
Implement entity interpolation for remote players using a 100ms render delay buffer: find the two surrounding snapshots `t0 <= renderTime <= t1`, linearly interpolate position, and slerp quaternion orientation.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Dead Reckoning & Extrapolation](./networking.md#dead-reckoning-extrapolation) · [Server Tick Rate & Snapshot Send Rate](./networking.md#server-tick-rate-snapshot-send-rate) · [Adaptive Jitter Buffer](./networking.md#adaptive-jitter-buffer)

---

## Lag Compensation (Server Rewind)

Recording a short rolling history (e.g., 250ms) of player hitbox transforms on the server so when a shot arrives, the server temporarily rewinds targets to the shooter's perceived timestamp to validate hits fairly.

**Prompt Example:**

```text
Implement server-side lag compensation for hitscan weapons: retain a 300ms ring buffer of player hurtbox transforms per tick, rewind targets to `shotTick - interpDelay` (clamped to `250ms` max) during raycast validation, and restore transforms afterward.
```

**Tags:** `game-dev` `networking` `combat`

**Related Terms:** [Authoritative Server Architecture](./networking.md#authoritative-server-architecture) · [Entity Interpolation](./networking.md#entity-interpolation) · [Hitbox & Hurtbox Separation](./mechanics.md#hitbox-hurtbox-separation)

---

## Rollback Netcode

Executing local inputs immediately while predicting missing remote inputs (usually repeating the last known input); when actual remote inputs arrive and differ, restoring a saved snapshot and fast-forwarding simulation to the current frame.

**Prompt Example:**

```text
Implement a rollback netcode loop with a 10-frame state snapshot ring buffer: predict missing remote inputs by repeating the last confirmed input, and on misprediction restore the earliest diverged frame and re-simulate silently up to the current tick.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Deterministic Fixed-Point Simulation](./physics.md#deterministic-fixed-point-simulation) · [Adaptive Input Delay](./networking.md#adaptive-input-delay) · [Command Pattern for Input & Replays](./mechanics.md#command-pattern-for-input-replays)

---

## Deterministic Lockstep

Synchronizing multiplayer simulations by broadcasting only compact player commands per turn/tick and advancing the simulation only after every peer's commands arrive, enabling RTS games with thousands of units on minimal bandwidth.

**Prompt Example:**

```text
Build a deterministic lockstep turn manager with a 2-turn command buffer: collect each player's hashed command bundle for turn `N + 2`, verify per-turn state checksums across peers to catch desyncs early, and step the simulation only when all bundles arrive.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Deterministic Fixed-Point Simulation](./physics.md#deterministic-fixed-point-simulation) · [Rollback Netcode](./networking.md#rollback-netcode) · [Command Pattern for Input & Replays](./mechanics.md#command-pattern-for-input-replays)

---

## Authoritative Server Architecture

Running the canonical game simulation, collision checks, damage calculation, and inventory mutations exclusively on the server while treating clients as untrusted input senders and visual renderers to prevent cheating.

**Prompt Example:**

```text
Refactor combat and currency pickups to an authoritative server model: clients send only action intents (`useSkill`, `moveInput`), while the server validates cooldowns, line of sight, and damage before broadcasting authoritative state deltas.
```

**Tags:** `game-dev` `networking` `security`

**Related Terms:** [Client-Side Prediction](./networking.md#client-side-prediction) · [Server Reconciliation](./networking.md#server-reconciliation) · [Lag Compensation (Server Rewind)](./networking.md#lag-compensation-server-rewind) · [BOLA / IDOR Prevention](../security/web-and-api-defense.md#bola-idor-prevention)

---

## Snapshot Delta Compression

Encoding and transmitting only the entities and fields that changed relative to each client's last acknowledged baseline snapshot, dramatically cutting outbound server bandwidth.

**Prompt Example:**

```text
Implement snapshot delta compression per connection: track each client's `lastAckedSnapshotId`, diff current entity fields against that baseline using a field-dirty bitmask, and fall back to a full keyframe if the baseline expired.
```

**Tags:** `game-dev` `networking` `performance`

**Related Terms:** [Bit Packing & Quantization](./networking.md#bit-packing-quantization) · [Interest Management & Relevancy](./networking.md#interest-management-relevancy) · [ETag & Conditional Requests](../backend/api-design.md#etag-conditional-requests)

---

## Interest Management & Relevancy

Filtering which world entities are replicated to each client based on spatial proximity, visibility/fog-of-war, or update priority so server bandwidth and anti-cheat exposure scale cleanly with player count.

**Prompt Example:**

```text
Add grid-based interest management to the replication server: query each client's AOI (Area of Interest) radius via a spatial hash grid, suppress enemy positions hidden by fog-of-war, and throttle distant entities to 5 Hz.
```

**Tags:** `game-dev` `networking` `performance`

**Related Terms:** [Spatial Hash Grid](./physics.md#spatial-hash-grid) · [Snapshot Delta Compression](./networking.md#snapshot-delta-compression) · [Sparse Fieldsets](../backend/api-design.md#sparse-fieldsets) · [Virtual Scrolling](../frontend/performance.md#virtual-scrolling)

---

## Bit Packing & Quantization

Writing booleans, bounded integers, range-quantized floats, and smallest-three quaternions at exact bit widths into a bitstream instead of byte-aligned JSON or structs, shrinking packet payloads to fit under the ~1200-byte MTU.

**Prompt Example:**

```text
Implement a `BitWriter`/`BitReader` serializer that quantizes world coordinates within `[-512, 512]` to 1cm precision (17 bits per axis), packs quaternions with smallest-three encoding (29 bits), and caps UDP packets at 1200 bytes.
```

**Tags:** `game-dev` `networking` `performance`

**Related Terms:** [Snapshot Delta Compression](./networking.md#snapshot-delta-compression) · [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer)

---

## Reliable UDP (Custom Reliability Layer)

Layering selective reliability, sequence numbers, ACK bitfields, and separate ordered/unreliable channels over UDP so real-time state snapshots drop stale packets freely without suffering TCP's head-of-line blocking.

**Prompt Example:**

```text
Build a UDP transport wrapper supporting three channels—`UnreliableSequenced` (for movement snapshots), `ReliableOrdered` (for chat/inventory), and `ReliableUnordered` (for combat events)—using a 32-bit ACK bitfield in every packet header.
```

**Tags:** `game-dev` `networking` `transport`

**Related Terms:** [Bit Packing & Quantization](./networking.md#bit-packing-quantization) · [RPCs vs. State Replication](./networking.md#rpcs-vs-state-replication) · [Adaptive Jitter Buffer](./networking.md#adaptive-jitter-buffer) · [Resilient WebSocket Client](../frontend/state-and-data-fetching.md#resilient-websocket-client) · [Head-of-Line (HoL) Blocking](../backend/concurrency-resilience.md#head-of-line-hol-blocking)

---

## Server Tick Rate & Snapshot Send Rate

Decoupling the server's internal fixed simulation frequency (e.g., 60 Hz for crisp physics and hit detection) from its outbound network broadcast cadence (e.g., 20–30 Hz) to balance gameplay precision with CPU and bandwidth budgets.

**Prompt Example:**

```text
Configure the dedicated server loop to step physics and combat at `60 Hz` (`16.67ms` tick) while serializing and broadcasting delta snapshots to clients every 3rd tick (`20 Hz` send rate).
```

**Tags:** `game-dev` `networking` `simulation`

**Related Terms:** [Fixed Timestep Accumulator](./physics.md#fixed-timestep-accumulator) · [Entity Interpolation](./networking.md#entity-interpolation)

---

## Dead Reckoning & Extrapolation

Predicting a remote entity's forward position using its last known velocity and acceleration when snapshots arrive late or drop, then smoothly blending toward the corrected trajectory once fresh packets resume.

**Prompt Example:**

```text
Add bounded dead-reckoning extrapolation to remote vehicle sync: if the interpolation buffer runs dry, extrapolate position using velocity and angular velocity for up to `250ms` max, then blend corrections with a cubic Hermite spline.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Entity Interpolation](./networking.md#entity-interpolation) · [Adaptive Jitter Buffer](./networking.md#adaptive-jitter-buffer)

---

## Adaptive Input Delay

Intentionally delaying local input execution by a small, configurable frame count (typically 1–3 frames) tuned to current RTT so remote inputs arrive in time, dramatically reducing visual rollback snaps in fighting and action games.

**Prompt Example:**

```text
Add configurable input delay (0–4 frames) to the rollback engine: recommend `ceil(oneWayLatencyMs / 16.67) - 1` capped at `2` frames by default so local feel stays crisp while cutting visual rollback frequency in half.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Rollback Netcode](./networking.md#rollback-netcode) · [Adaptive Jitter Buffer](./networking.md#adaptive-jitter-buffer)

---

## RPCs vs. State Replication

Modeling persistent world state (health, open doors, equipped weapon) as replicated properties rather than fire-and-forget Remote Procedure Calls (RPCs), reserving RPCs strictly for transient one-off effects so late-joining players always reconstruct the exact world state.

**Prompt Example:**

```text
Audit the multiplayer door and buff systems: convert persistent state (`isDoorOpen`, `activeBuffs`) from multicast RPCs into replicated properties so late-joining and reconnecting clients automatically receive the current state, keeping RPCs only for transient sound/VFX triggers.
```

**Tags:** `game-dev` `networking` `architecture`

**Related Terms:** [Authoritative Server Architecture](./networking.md#authoritative-server-architecture) · [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer)

---

## Host Migration

Periodically replicating authoritative session state snapshots to backup peers so if the current listen-server host disconnects, the lowest-latency peer is deterministically elected as the new host and resumes the match seamlessly.

**Prompt Example:**

```text
Implement listen-server host migration: elect the next host by lowest average RTT and highest uptime from the lobby roster, pause gameplay for up to `5s` during handoff, and re-seed simulation state from the latest replicated checkpoint.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Authoritative Server Architecture](./networking.md#authoritative-server-architecture) · [NAT Punchthrough & Relay Fallback](./networking.md#nat-punchthrough-relay-fallback) · [Leader Election](../backend/concurrency-resilience.md#leader-election)

---

## NAT Punchthrough & Relay Fallback

Using a lightweight signaling/STUN server to coordinate simultaneous outbound UDP packets (hole punching) for direct peer-to-peer connections, automatically falling back to a TURN/packet relay when symmetric NATs or strict firewalls block direct traffic.

**Prompt Example:**

```text
Implement a P2P connection bootstrapper that exchanges public ICE/STUN candidates via the matchmaking signaling server, attempts UDP NAT punchthrough for `2s`, and seamlessly falls back to a regional packet relay if direct packets time out.
```

**Tags:** `game-dev` `networking` `transport`

**Related Terms:** [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer) · [Host Migration](./networking.md#host-migration)

---

## Adaptive Jitter Buffer

Dynamically sizing the incoming packet queue based on rolling inter-arrival variance (jitter) and packet loss, subtly speeding up or slowing down playback clock rate to absorb Wi-Fi spikes without permanent latency inflation.

**Prompt Example:**

```text
Implement an adaptive jitter buffer for incoming server snapshots: compute rolling arrival jitter (`EWMA`), target a buffer depth of `1.5x` jitter + 1 tick, and gently adjust client simulation time scale by `±2%` to drain or refill the buffer without stutter.
```

**Tags:** `game-dev` `networking` `transport`

**Related Terms:** [Entity Interpolation](./networking.md#entity-interpolation) · [Dead Reckoning & Extrapolation](./networking.md#dead-reckoning-extrapolation) · [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer)

---

## Ack Bitfield & Sequence Wraparound

Embedding a 16-bit packet sequence number, latest `ack`, and a 32-bit `ack_bitfield` in every UDP header using modular half-range comparison (`sequence_greater_than`) so each packet redundantly acknowledges 33 prior packets without separate ACK frames and survives 16-bit wraparound cleanly.

**Prompt Example:**

```text
Add an ack-bitfield reliability header to our custom UDP transport: pack `uint16 sequence`, `uint16 ack`, and `uint32 ackBits` in every packet, implement half-range modular comparison for 16-bit wraparound, and trigger packet-loss callbacks when unacked entries age out.
```

**Tags:** `game-dev` `networking` `transport`

**Related Terms:** [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer) · [Fixed-Size Packet Sequence Buffer](./networking.md#fixed-size-packet-sequence-buffer) · [Binary Good/Bad Mode UDP Congestion Control](./networking.md#binary-goodbad-mode-udp-congestion-control) · [At-Least-Once Delivery & Idempotent Consumer](../backend/system-architecture.md#at-least-once-delivery-idempotent-consumer)

---

## Smallest-Three Quaternion Compression

Compressing unit rotation quaternions from 128 bits down to ~29–32 bits by dropping the largest-magnitude component (sending its 2-bit index), flipping signs so it is positive, quantizing the remaining three components in `[-1/sqrt(2), +1/sqrt(2)]`, and reconstructing the omitted component via `sqrt(1 - a^2 - b^2 - c^2)`.

**Prompt Example:**

```text
Implement smallest-three quaternion compression in the snapshot bit-packer: write the 2-bit index of the largest absolute component, negate the quaternion if that component is negative, quantize the other three to 9 bits each (29 bits total), and reconstruct the fourth component on decode.
```

**Tags:** `game-dev` `networking` `optimization`

**Related Terms:** [Bit Packing & Quantization](./networking.md#bit-packing-quantization) · [Snapshot Delta Compression](./networking.md#snapshot-delta-compression) · [Snapshot MTU Fragmentation & Bandwidth Flooding](./failure-modes.md#snapshot-mtu-fragmentation-bandwidth-flooding)

---

## Priority Accumulator (Bandwidth-Capped Replication)

Allocating a fixed per-packet bandwidth budget across hundreds of replicated objects by adding each object's base priority to a persistent accumulator every tick, sorting descending to pack the highest-priority objects that fit, and resetting sent objects' accumulators to zero so low-priority entities never starve.

**Prompt Example:**

```text
Implement a priority accumulator in the server replication loop: each tick add `computeEntityPriority(entity, client)` to `acc[entity]`, sort descending, serialize entities until hitting the `1200`-byte MTU budget, and reset `acc[entity] = 0` for every entity included.
```

**Tags:** `game-dev` `networking` `optimization`

**Related Terms:** [Interest Management & Relevancy](./networking.md#interest-management-relevancy) · [Hybrid State Synchronization (Input + Authoritative Correction)](./networking.md#hybrid-state-synchronization-input-authoritative-correction) · [Snapshot MTU Fragmentation & Bandwidth Flooding](./failure-modes.md#snapshot-mtu-fragmentation-bandwidth-flooding) · [Priority Queue Pattern](../backend/concurrency-resilience.md#priority-queue-pattern) · [Request Criticality Tiers & Priority Shedding](../devops/observability-and-sre.md#request-criticality-tiers-priority-shedding)

---

## Binary Good/Bad Mode UDP Congestion Control

Protecting real-time UDP game streams from router bufferbloat without TCP's head-of-line blocking by tracking smoothed RTT and switching between a "good" send rate (e.g., 30 Hz) and a "bad" fallback rate (e.g., 10 Hz) with exponential penalty backoff if connections flap back into congestion.

**Prompt Example:**

```text
Add binary good/bad mode UDP congestion control on top of the ack-bitfield RTT estimator: drop the client send rate from `30 Hz` to `10 Hz` whenever smoothed RTT exceeds `250ms`, and double the recovery hold timer (up to `60s`) if congestion recurs within `10s` of upgrading.
```

**Tags:** `game-dev` `networking` `transport`

**Related Terms:** [Ack Bitfield & Sequence Wraparound](./networking.md#ack-bitfield-sequence-wraparound) · [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer) · [Server Tick Rate & Snapshot Send Rate](./networking.md#server-tick-rate-snapshot-send-rate) · [Backpressure](../backend/concurrency-resilience.md#backpressure) · [Adaptive Concurrency Limiting](../backend/concurrency-resilience.md#adaptive-concurrency-limiting) · [Client-Side Adaptive Throttling](../devops/observability-and-sre.md#client-side-adaptive-throttling)

---

## UDP Connect Token & Challenge-Response Handshake

Securing dedicated UDP game servers by having an HTTPS auth backend mint a short-lived AEAD-encrypted Connect Token that clients present inside a padded connection request, followed by a stateless server Challenge-Response verifying the client's return IP before allocating any session state.

**Prompt Example:**

```text
Implement a netcode.io-style UDP handshake: verify the backend-signed, short-lived AEAD Connect Token on padded `>= 1200`-byte connection requests, reply with an encrypted stateless Challenge Token bound to the source IP/port, and allocate a player slot only after receiving the echoed challenge.
```

**Tags:** `game-dev` `networking` `security`

**Related Terms:** [Authoritative Server Architecture](./networking.md#authoritative-server-architecture) · [NAT Punchthrough & Relay Fallback](./networking.md#nat-punchthrough-relay-fallback) · [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer) · [Authenticated Encryption (AEAD)](../security/cryptography-and-secrets.md#authenticated-encryption-aead) · [Short-Lived Ephemeral Credentials](../security/authentication-and-access-control.md#short-lived-ephemeral-credentials) · [Nonce Uniqueness & Reuse Prevention](../security/cryptography-and-secrets.md#nonce-uniqueness-reuse-prevention)

---

## Fixed-Size Packet Sequence Buffer

Mapping wrapping 16-bit packet sequence numbers into a pre-allocated ring array indexed by `seq % capacity` alongside a parallel `entrySequence[]` array, delivering `O(1)` lookup, duplicate packet rejection, and automatic stale-slot eviction with zero per-packet heap allocations.

**Prompt Example:**

```text
Implement a fixed-size `SequenceBuffer<T, 256>` for tracking sent/received UDP packets: index slots via `seq & 255`, store a parallel `uint32 entrySeq[256]` sentinel array (`0xFFFFFFFF` for empty), and clear skipped slots whenever `headSequence` advances.
```

**Tags:** `game-dev` `networking` `memory`

**Related Terms:** [Ack Bitfield & Sequence Wraparound](./networking.md#ack-bitfield-sequence-wraparound) · [Ring-Buffer Event Queue & Coalescing](./engine-architecture.md#ring-buffer-event-queue-coalescing) · [Reliable UDP (Custom Reliability Layer)](./networking.md#reliable-udp-custom-reliability-layer) · [Out-of-Order Event Delivery & Stale Overwrite](../backend/system-architecture.md#out-of-order-event-delivery-stale-overwrite)

---

## Hybrid State Synchronization (Input + Authoritative Correction)

A networked-physics architecture where clients run a full local physics simulation fed by player inputs while the authoritative server streams priority-ordered rigidbody state corrections (position, quaternion, linear/angular velocity), enabling dense interactive physics scenes without strict cross-machine determinism.

**Prompt Example:**

```text
Architect the multiplayer vehicle and crate physics using hybrid state synchronization: simulate all rigidbodies locally on the client from inputs, stream priority-accumulated server state corrections (`pos`, `smallest-three quat`, `vel`, `angVel`), and smoothly blend visual error over 100ms.
```

**Tags:** `game-dev` `networking` `multiplayer`

**Related Terms:** [Priority Accumulator (Bandwidth-Capped Replication)](./networking.md#priority-accumulator-bandwidth-capped-replication) · [Client-Side Prediction](./networking.md#client-side-prediction) · [Deterministic Lockstep](./networking.md#deterministic-lockstep) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Event Sourcing](../backend/system-architecture.md#event-sourcing)
