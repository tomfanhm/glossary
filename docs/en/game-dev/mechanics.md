---
title: "Game Feel & Core Mechanics"
domain: game-dev
topic: mechanics
lang: en
tags:
  - game-dev
  - mechanics
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/game-dev/mechanics.md) | [日本語](../../ja/game-dev/mechanics.md)

# Game Feel & Core Mechanics

> **Game Dev** — Proven game engineering patterns that make controls feel crisp, impacts feel satisfying, and runtime performance stay smooth.

## Terms on This Page

- [Coyote Time](#coyote-time)
- [Input Buffering](#input-buffering)
- [Hitstop](#hitstop)
- [Object Pooling](#object-pooling)
- [State Machine](#state-machine)
- [Variable Jump Height](#variable-jump-height)
- [Apex Gravity Modifier](#apex-gravity-modifier)
- [Corner Correction](#corner-correction)
- [Trauma-Based Screen Shake](#trauma-based-screen-shake)
- [Invincibility Frames](#invincibility-frames)
- [Hitbox & Hurtbox Separation](#hitbox-hurtbox-separation)
- [Animation Canceling](#animation-canceling)
- [Entity-Component-System (ECS)](#entity-component-system-ecs)
- [Behavior Tree](#behavior-tree)
- [Utility AI](#utility-ai)
- [AI Director](#ai-director)
- [Command Pattern for Input & Replays](#command-pattern-for-input-replays)
- [Camera Deadzone & Lookahead](#camera-deadzone-lookahead)
- [Spring-Damper Smoothing](#spring-damper-smoothing)
- [Weighted Loot Table & Pity System](#weighted-loot-table-pity-system)

---

## Coyote Time

A brief grace window after a character walks off a ledge during which pressing jump still triggers a normal jump, making platforming feel fair and responsive.

![Coyote Time](../../../assets/diagrams/coyote-time.svg)

**Prompt Example:**

```text
Add 120ms of coyote time to the player controller so pressing jump right after walking off a platform edge still executes a ground jump, and reset the timer on landing.
```

**Tags:** `game-dev` `game-feel` `platformer`

**Related Terms:** [Input Buffering](./mechanics.md#input-buffering) · [State Machine](./mechanics.md#state-machine)

---

## Input Buffering

Temporarily store an action button pressed slightly too early (such as just before landing) and execute it automatically the instant the character becomes able to act.

![Input Buffering](../../../assets/diagrams/input-buffering.svg)

**Prompt Example:**

```text
Implement a 150ms jump input buffer in the character movement script so pressing jump slightly before touching the ground immediately fires the jump on the landing frame.
```

**Tags:** `game-dev` `game-feel` `controls`

**Related Terms:** [Coyote Time](./mechanics.md#coyote-time) · [State Machine](./mechanics.md#state-machine)

---

## Hitstop

A brief freeze-frame pause (often 30–100ms) triggered on impact in combat to emphasize weight, power, and readable contact.

**Prompt Example:**

```text
Add a configurable hitstop manager that pauses attacker and target animations for 60ms on heavy melee hits while keeping camera shake and hit particles running.
```

**Tags:** `game-dev` `game-feel` `combat`

**Related Terms:** [Micro-interaction](../ui-ux/interaction-patterns.md#micro-interaction) · [State Machine](./mechanics.md#state-machine)

---

## Object Pooling

Pre-allocate and reuse frequently spawned entities—like bullets, particles, or enemies—instead of repeatedly creating and destroying them to avoid garbage-collection spikes.

```mermaid
flowchart LR
  Pool["Pre-Allocated Pool"] -->|"Acquire (No GC)"| Active["Active Bullet"]
  Active -->|"On Hit / Expire"| Reset["Reset State"]
  Reset -->|"Return"| Pool
```

**Prompt Example:**

```text
Refactor the projectile spawner to use a generic object pool pre-warmed with 100 bullets that deactivates and recycles instances on collision instead of instantiating and destroying them.
```

**Tags:** `game-dev` `performance` `memory`

**Related Terms:** [State Machine](./mechanics.md#state-machine) · [Memoization](../frontend/performance.md#memoization) · [Subscription & Listener Cleanup](../frontend/performance.md#subscription-listener-cleanup) · [Connection Pooling](../backend/database-modeling.md#connection-pooling)

---

## State Machine

Model an entity's behavior as a discrete set of mutually exclusive states (such as Idle, Run, Jump, Fall) with explicit transition rules to eliminate tangled boolean flags.

```mermaid
stateDiagram-v2
  [*] --> Idle
  Idle --> Run: Move Input
  Run --> Idle: Stop
  Idle --> Jump: Jump Input
  Run --> Jump: Jump Input
  Jump --> Fall: VelocityY < 0
  Fall --> Idle: Landed
```

**Prompt Example:**

```text
Refactor the player movement script from nested boolean flags (`isJumping`, `isDashing`, `isWallSliding`) into a finite state machine with `enter`, `update`, and `exit` hooks per state.
```

**Tags:** `game-dev` `architecture` `controls`

**Related Terms:** [Coyote Time](./mechanics.md#coyote-time) · [Input Buffering](./mechanics.md#input-buffering) · [UI State Machine](../frontend/state-and-data-fetching.md#ui-state-machine) · [Model-Based / State Machine Testing](../testing/boundary-and-contract-testing.md#model-based-state-machine-testing) · [Typed State Graph](../ai-engineering/agent-workflows.md#typed-state-graph)

---

## Variable Jump Height

Attenuating upward velocity (often by multiplying vertical speed or boosting gravity) when the player releases the jump button early, allowing precise short hops and full arcs.

**Prompt Example:**

```text
Implement variable jump height in the player controller: if the jump button is released while ascending (`velocity.y > 0`), multiply `velocity.y` by `0.5` once per jump to cut the arc cleanly.
```

**Tags:** `game-dev` `game-feel` `platformer`

**Related Terms:** [Coyote Time](./mechanics.md#coyote-time) · [Input Buffering](./mechanics.md#input-buffering) · [Apex Gravity Modifier](./mechanics.md#apex-gravity-modifier)

---

## Apex Gravity Modifier

Lowering gravity briefly near the peak of a jump for extra hang time and air control, then increasing fall gravity so descents feel snappy rather than floaty.

**Prompt Example:**

```text
Add an apex gravity modifier to the character physics: when `abs(velocity.y) < apexThreshold`, apply `0.6x` gravity and `1.2x` horizontal acceleration, and use `1.6x` gravity while falling.
```

**Tags:** `game-dev` `game-feel` `platformer`

**Related Terms:** [Variable Jump Height](./mechanics.md#variable-jump-height) · [Coyote Time](./mechanics.md#coyote-time)

---

## Corner Correction

Nudging an ascending player horizontally around the outer edge of an overhead ceiling tile when only a few pixels overlap, preventing frustrating head-bonks on tight jumps.

**Prompt Example:**

```text
Add ceiling corner correction to the jump controller: if only the outer 6 pixels of the player's top collider hit a ledge while rising, nudge the player horizontally past the corner instead of zeroing vertical velocity.
```

**Tags:** `game-dev` `game-feel` `platformer`

**Related Terms:** [Coyote Time](./mechanics.md#coyote-time) · [Variable Jump Height](./mechanics.md#variable-jump-height)

---

## Trauma-Based Screen Shake

Driving camera shake amplitude from a decaying `[0, 1]` trauma scalar raised to a power (typically `trauma²` or `trauma³`) sampled with smooth noise, so layered impacts stack naturally without jarring jitter.

**Prompt Example:**

```text
Implement a trauma-based screen shake module where impacts call `addTrauma(amount)` clamped to `[0, 1]`, trauma decays linearly over time, and camera offset/rotation uses `trauma * trauma` multiplied by Perlin noise.
```

**Tags:** `game-dev` `game-feel` `camera`

**Related Terms:** [Hitstop](./mechanics.md#hitstop) · [Spring-Damper Smoothing](./mechanics.md#spring-damper-smoothing) · [Reduced Motion Adaptation](../frontend/accessibility-engineering.md#reduced-motion-adaptation)

---

## Invincibility Frames

A brief window of damage immunity—typically paired with sprite blinking or a dodge roll—that prevents instant stunlocks on hit and rewards well-timed evasions.

**Prompt Example:**

```text
Add invincibility frames (i-frames) to the health and dodge systems: grant 0.35s of i-frames during the active roll frames and 1.0s of post-hit i-frames with a 12Hz sprite flash while ignoring incoming damage triggers.
```

**Tags:** `game-dev` `game-feel` `combat`

**Related Terms:** [Hitbox & Hurtbox Separation](./mechanics.md#hitbox-hurtbox-separation) · [Hitstop](./mechanics.md#hitstop) · [State Machine](./mechanics.md#state-machine)

---

## Hitbox & Hurtbox Separation

Decoupling offensive damage-dealing volumes (hitboxes) from defensive vulnerable volumes (hurtboxes) and movement colliders so combat spacing feels fair and readable per animation frame.

![Hitbox & Hurtbox Separation](../../../assets/diagrams/hurtbox-and-hitbox.svg)

**Prompt Example:**

```text
Refactor melee combat to separate movement colliders, hurtboxes, and frame-driven hitboxes: enable weapon hitboxes only during active attack frames and track hit entity IDs per swing to prevent multi-hitting the same target.
```

**Tags:** `game-dev` `combat` `collision`

**Related Terms:** [Invincibility Frames](./mechanics.md#invincibility-frames) · [Hitstop](./mechanics.md#hitstop) · [Animation Canceling](./mechanics.md#animation-canceling)

---

## Animation Canceling

Allowing specific high-priority actions—such as dodging, parrying, or chaining a combo—to interrupt an attack's recovery frames once its active frames finish, making combat feel responsive and expressive.

```mermaid
flowchart LR
  Startup["Startup Frames"] --> Active["Active Hit Frames"]
  Active --> Recovery["Recovery Frames"]
  Recovery -->|"Dash / Guard Input"| Cancel["Cancel Into Next Action Early"]
```

**Prompt Example:**

```text
Split each attack animation into `startup`, `active`, and `recovery` windows, and allow buffered dodge or combo inputs to cancel out of `recovery` frames immediately.
```

**Tags:** `game-dev` `combat` `game-feel`

**Related Terms:** [Hitbox & Hurtbox Separation](./mechanics.md#hitbox-hurtbox-separation) · [Input Buffering](./mechanics.md#input-buffering) · [State Machine](./mechanics.md#state-machine)

---

## Entity-Component-System (ECS)

An architectural pattern that models game objects as lightweight entity IDs composed of pure data components processed in tight loops by stateless systems, replacing brittle inheritance hierarchies.

```mermaid
flowchart LR
  E["Entity (ID #42)"] --> C1["Position Component"]
  E --> C2["Velocity Component"]
  Sys["Movement System"] -->|"Iterates Tightly Packed Arrays"| C1
  Sys --> C2
```

**Prompt Example:**

```text
Design the simulation layer using an Entity-Component-System (ECS) architecture: store `Position`, `Velocity`, and `Health` as plain data components in dense arrays and run `MovementSystem` and `DamageSystem` over matching archetypes.
```

**Tags:** `game-dev` `architecture` `performance`

**Related Terms:** [Object Pooling](./mechanics.md#object-pooling) · [State Machine](./mechanics.md#state-machine)

---

## Behavior Tree

A hierarchical AI decision structure composed of control nodes (Selector, Sequence, Decorator) and action/condition leaf nodes returning `Success`, `Failure`, or `Running`, making complex NPC logic modular and debuggable.

```mermaid
flowchart TD
  Root["Selector (?)"] --> Seq["Sequence (->): Attack"]
  Root --> Patrol["Action: Patrol"]
  Seq --> Check["Condition: Enemy In Range?"]
  Seq --> Fire["Action: Shoot"]
```

**Prompt Example:**

```text
Implement a lightweight Behavior Tree with `Selector`, `Sequence`, `Cooldown` decorator, and `Blackboard` memory for enemy patrol, chase, line-of-sight attack, and retreat behaviors.
```

**Tags:** `game-dev` `ai` `architecture`

**Related Terms:** [State Machine](./mechanics.md#state-machine) · [Utility AI](./mechanics.md#utility-ai)

---

## Utility AI

An AI decision model that scores every candidate action using normalized response curves over world inputs (distance, health, ammo) and picks the highest-utility action for organic, context-aware NPCs.

**Prompt Example:**

```text
Replace the boss's hardcoded phase branches with a Utility AI scorer: evaluate `MeleeSlash`, `GapCloser`, `Heal`, and `Retreat` via normalized `[0, 1]` response curves with hysteresis to avoid rapid action oscillation.
```

**Tags:** `game-dev` `ai` `architecture`

**Related Terms:** [Behavior Tree](./mechanics.md#behavior-tree) · [AI Director](./mechanics.md#ai-director)

---

## AI Director

A meta-controller that monitors player stress telemetry (health, kill rate, resource scarcity) and dynamically adjusts enemy wave intensity, spawn timing, and recovery drops to maintain compelling tension-and-release pacing.

**Prompt Example:**

```text
Build an AI Director state machine with `BuildUp`, `Peak`, and `Relax` phases that tracks player intensity score and throttles enemy spawn budgets and health pack drop rates accordingly.
```

**Tags:** `game-dev` `ai` `pacing`

**Related Terms:** [Utility AI](./mechanics.md#utility-ai) · [Weighted Loot Table & Pity System](./mechanics.md#weighted-loot-table-pity-system)

---

## Command Pattern for Input & Replays

Encapsulating player actions as timestamped, serializable command objects decoupled from physical keys, enabling runtime key remapping, undo, AI-driven actors, and deterministic replay playback.

**Prompt Example:**

```text
Refactor player controls to emit immutable `InputCommand` records (tick, action ID, axis vector) into a command queue so the same simulation loop supports live play, key remapping, and deterministic replay playback.
```

**Tags:** `game-dev` `architecture` `controls`

**Related Terms:** [Input Buffering](./mechanics.md#input-buffering) · [State Machine](./mechanics.md#state-machine) · [Undoable Action](../ui-ux/interaction-patterns.md#undoable-action) · [Event Sourcing](../backend/system-architecture.md#event-sourcing)

---

## Camera Deadzone & Lookahead

Keeping the camera stationary while the player moves inside a central deadzone rectangle, while biasing the framing ahead of the player's facing or velocity direction so upcoming hazards stay visible.

![Camera Deadzone & Lookahead](../../../assets/diagrams/camera-deadzone-and-lookahead.svg)

**Prompt Example:**

```text
Implement a 2D follow camera with a configurable center deadzone box and velocity-based horizontal lookahead that smoothly shifts framing in the player's travel direction without snapping on quick turnarounds.
```

**Tags:** `game-dev` `camera` `game-feel`

**Related Terms:** [Spring-Damper Smoothing](./mechanics.md#spring-damper-smoothing) · [Trauma-Based Screen Shake](./mechanics.md#trauma-based-screen-shake)

---

## Spring-Damper Smoothing

Using critically damped or underdamped harmonic spring equations instead of raw `lerp(a, b, 0.1)` to produce frame-rate-independent, velocity-preserving motion for cameras, reticles, and HUD elements.

**Prompt Example:**

```text
Replace the frame-rate-dependent `lerp(camPos, targetPos, 0.1)` call with a critically damped spring-damper function (`smoothDamp`) that preserves camera velocity and behaves identically at 30, 60, and 144 FPS.
```

**Tags:** `game-dev` `camera` `game-feel`

**Related Terms:** [Camera Deadzone & Lookahead](./mechanics.md#camera-deadzone-lookahead) · [Trauma-Based Screen Shake](./mechanics.md#trauma-based-screen-shake) · [Motion Choreography](../ui-ux/information-architecture-and-systems.md#motion-choreography)

---

## Weighted Loot Table & Pity System

Selecting drops via cumulative weight tables paired with a bad-luck protection counter that progressively boosts rare item odds until a drop occurs, preventing frustrating RNG droughts.

**Prompt Example:**

```text
Implement a data-driven weighted loot table with a persisted pity counter: increase the legendary drop weight by `+10%` after 5 consecutive misses, guarantee a drop at 10 misses, and reset the counter on success.
```

**Tags:** `game-dev` `economy` `progression`

**Related Terms:** [AI Director](./mechanics.md#ai-director) · [Seeded PRNG](../testing/test-doubles-and-isolation.md#seeded-prng) · [Cryptographically Secure PRNG (CSPRNG)](../security/cryptography-and-secrets.md#cryptographically-secure-prng-csprng)
