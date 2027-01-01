---
title: "Game Engine Architecture & Data-Oriented Patterns"
domain: game-dev
topic: engine-architecture
lang: en
tags:
  - game-dev
  - engine-architecture
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/game-dev/engine-architecture.md) | [日本語](../../ja/game-dev/engine-architecture.md)

# Game Engine Architecture & Data-Oriented Patterns

> **Game Dev** — Structural, behavioral, sequencing, and cache-friendly memory patterns that decouple gameplay systems, prevent update-order bugs, and keep per-frame CPU overhead predictable.

## Terms on This Page

- [Hierarchical State Machine (HSM)](#hierarchical-state-machine-hsm)
- [Pushdown Automaton (State Stack)](#pushdown-automaton-state-stack)
- [Double-Buffered Simulation State](#double-buffered-simulation-state)
- [Ring-Buffer Event Queue & Coalescing](#ring-buffer-event-queue-coalescing)
- [Type Object Pattern (Data-Driven Archetypes)](#type-object-pattern-data-driven-archetypes)
- [Subclass Sandbox Pattern](#subclass-sandbox-pattern)
- [Gameplay Bytecode VM](#gameplay-bytecode-vm)
- [Flyweight Intrinsic/Extrinsic Split](#flyweight-intrinsicextrinsic-split)
- [Hot/Cold Data Splitting](#hotcold-data-splitting)
- [Contiguous Packed Array (Swap-and-Pop)](#contiguous-packed-array-swap-and-pop)
- [Intrusive Free List (In-Place Pool Recycling)](#intrusive-free-list-in-place-pool-recycling)
- [Service Locator with Null Service](#service-locator-with-null-service)

---

## Hierarchical State Machine (HSM)

Organizing gameplay states into parent superstates and child substates so shared transitions and input handlers (such as jumping or taking damage while `Grounded`) are defined once on the superstate instead of duplicated across every leaf state.

```mermaid
stateDiagram-v2
  state Grounded {
    [*] --> Idle
    Idle --> Walk
    Walk --> Run
  }
  Grounded --> Airborne: Jump / Walk Off Ledge
  Airborne --> Grounded: Touch Ground
```

**Prompt Example:**

```text
Refactor the player's flat FSM into a Hierarchical State Machine (HSM): group `Idle`, `Run`, and `Crouch` under a `Grounded` superstate that handles `Jump` and `Fall` transitions once, letting leaf states bubble unhandled events upward.
```

**Tags:** `game-dev` `architecture` `state`

**Related Terms:** [State Machine](./mechanics.md#state-machine) · [Pushdown Automaton (State Stack)](./engine-architecture.md#pushdown-automaton-state-stack) · [Behavior Tree](./mechanics.md#behavior-tree) · [UI State Machine](../frontend/state-and-data-fetching.md#ui-state-machine) · [Model-Based / State Machine Testing](../testing/boundary-and-contract-testing.md#model-based-state-machine-testing)

---

## Pushdown Automaton (State Stack)

Extending a finite state machine with a LIFO stack of active states so temporary interruptions (like opening a pause menu, triggering a dialogue overlay, or flinching mid-attack) can be pushed on top and popped cleanly to resume the exact prior state.

```mermaid
flowchart LR
  S1["Stack: [Gameplay]"] -->|"Push Pause"| S2["Stack: [Gameplay, Pause]"]
  S2 -->|"Push Settings"| S3["Stack: [Gameplay, Pause, Settings]"]
  S3 -->|"Pop"| S2
```

**Prompt Example:**

```text
Implement a pushdown automaton (state stack) for the game UI and modal flow: push `PauseMenu` over `Gameplay` and `SettingsModal` over `PauseMenu`, forwarding input only to the top state while optionally rendering underlying states.
```

**Tags:** `game-dev` `architecture` `state`

**Related Terms:** [State Machine](./mechanics.md#state-machine) · [Hierarchical State Machine (HSM)](./engine-architecture.md#hierarchical-state-machine-hsm) · [Command Pattern for Input & Replays](./mechanics.md#command-pattern-for-input-replays) · [UI State Machine](../frontend/state-and-data-fetching.md#ui-state-machine) · [Hub-and-Spoke Navigation](../ui-ux/information-architecture-and-systems.md#hub-and-spoke-navigation)

---

## Double-Buffered Simulation State

Maintaining separate `current` (read-only) and `next` (write-only) state buffers during a simulation tick and swapping them atomically at tick end, guaranteeing that all entities perceive the exact same world snapshot regardless of iteration order.

```mermaid
flowchart LR
  Read["Current Buffer (Read-Only)"] --> Sim["Simulation Step"]
  Sim --> Write["Next Buffer (Write)"]
  Write -->|"Swap Buffers at Frame End"| Read
```

**Prompt Example:**

```text
Eliminate order-dependent AI and cellular-automata artifacts by double-buffering the grid/actor state: read neighbor values exclusively from `currentBuffer`, write results to `nextBuffer`, and swap buffer references once all updates finish.
```

**Tags:** `game-dev` `architecture` `simulation`

**Related Terms:** [Implicit Update-Order Coupling (Script Execution Race)](./failure-modes.md#implicit-update-order-coupling-script-execution-race) · [Swapchain Buffering & Frame Pacing](./rendering.md#swapchain-buffering-frame-pacing) · [Deterministic Fixed-Point Simulation](./physics.md#deterministic-fixed-point-simulation) · [CQRS (Command Query Responsibility Segregation)](../backend/system-architecture.md#cqrs-command-query-responsibility-segregation)

---

## Ring-Buffer Event Queue & Coalescing

Decoupling event producers from consumers using a fixed-capacity circular array with head/tail indices—avoiding heap allocations—and coalescing duplicate pending events (such as five simultaneous hit-sound triggers) into a single higher-priority entry before dispatch.

**Prompt Example:**

```text
Build a zero-allocation ring-buffer event queue for the audio subsystem with `head`/`tail` wraparound indices, and coalesce duplicate `PlaySound(clipId)` requests in the pending window by keeping the highest volume instead of spawning overlapping voices.
```

**Tags:** `game-dev` `architecture` `performance`

**Related Terms:** [Per-Frame Garbage Collection (GC) Stutter](./failure-modes.md#per-frame-garbage-collection-gc-stutter) · [Command Pattern for Input & Replays](./mechanics.md#command-pattern-for-input-replays) · [Object Pooling](./mechanics.md#object-pooling) · [Backpressure](../backend/concurrency-resilience.md#backpressure) · [Queue-Based Load Leveling Pattern](../backend/concurrency-resilience.md#queue-based-load-leveling-pattern)

---

## Type Object Pattern (Data-Driven Archetypes)

Replacing rigid subclass hierarchies (`FireGoblin extends Goblin extends Monster`) with a single runtime class holding a reference to a data-defined archetype object (`Breed` or `ItemDef`), enabling designers to author and hot-reload new entity types via JSON or assets without compiling code.

**Prompt Example:**

```text
Replace the hard-coded enemy subclass hierarchy with a Type Object pattern: create a single `Enemy` runtime class referencing an immutable `EnemyBreed` loaded from JSON, supporting optional `parentBreed` fallback inheritance for stat overrides.
```

**Tags:** `game-dev` `architecture` `data-driven`

**Related Terms:** [Entity-Component-System (ECS)](./mechanics.md#entity-component-system-ecs) · [Flyweight Intrinsic/Extrinsic Split](./engine-architecture.md#flyweight-intrinsicextrinsic-split) · [Subclass Sandbox Pattern](./engine-architecture.md#subclass-sandbox-pattern)

---

## Subclass Sandbox Pattern

Defining a curated set of `protected` engine primitives (`playSound`, `spawnVfx`, `applyImpulse`) on a base class so dozens of designer-authored abilities or scripted behaviors implement a single virtual `activate()` method without coupling directly to engine singletons.

**Prompt Example:**

```text
Refactor the 25 skill classes to use the Subclass Sandbox pattern: expose `protected` helper operations (`spawnProjectile`, `playSfx`, `dealAreaDamage`) on `AbilityBase` injected with subsystem references once, so subclasses never import global engine managers.
```

**Tags:** `game-dev` `architecture` `decoupling`

**Related Terms:** [Type Object Pattern (Data-Driven Archetypes)](./engine-architecture.md#type-object-pattern-data-driven-archetypes) · [Service Locator with Null Service](./engine-architecture.md#service-locator-with-null-service) · [Gameplay Bytecode VM](./engine-architecture.md#gameplay-bytecode-vm) · [Test-Specific Subclass](../testing/test-doubles-and-isolation.md#test-specific-subclass)

---

## Gameplay Bytecode VM

Encoding spells, card effects, or moddable AI behaviors as compact stack-based bytecode instructions executed by an in-engine virtual machine with a per-tick instruction budget—enabling safe sandboxing, hot-reloading, and deterministic serialization.

**Prompt Example:**

```text
Design a minimal stack-based gameplay bytecode VM for card effects with opcodes (`PUSH_CONST`, `GET_STAT`, `ADD`, `DEAL_DAMAGE`, `BRANCH_IF_ZERO`) and a strict `MAX_INSTRUCTIONS_PER_CAST = 256` budget to prevent infinite-loop mods.
```

**Tags:** `game-dev` `architecture` `scripting`

**Related Terms:** [Subclass Sandbox Pattern](./engine-architecture.md#subclass-sandbox-pattern) · [Type Object Pattern (Data-Driven Archetypes)](./engine-architecture.md#type-object-pattern-data-driven-archetypes) · [Deterministic Fixed-Point Simulation](./physics.md#deterministic-fixed-point-simulation) · [Sandboxed Untrusted Code Execution](../security/hardening-and-supply-chain.md#sandboxed-untrusted-code-execution) · [Programmatic Tool Calling](../ai-engineering/agent-workflows.md#programmatic-tool-calling)

---

## Flyweight Intrinsic/Extrinsic Split

Separating immutable, memory-heavy shared asset state (meshes, textures, terrain movement costs = intrinsic) from tiny per-instance contextual data (world transform, tint, durability = extrinsic) so massive worlds with hundreds of thousands of tiles or props fit cleanly in RAM.

**Prompt Example:**

```text
Refactor the 512x512 tilemap using a Flyweight intrinsic/extrinsic split: store shared `TerrainType` definitions (texture UV, friction, walkability) as immutable singletons and represent each grid cell as a compact `uint8` index plus dynamic extrinsic overlays.
```

**Tags:** `game-dev` `memory` `performance`

**Related Terms:** [Type Object Pattern (Data-Driven Archetypes)](./engine-architecture.md#type-object-pattern-data-driven-archetypes) · [Draw Call Batching & GPU Instancing](./rendering.md#draw-call-batching-gpu-instancing) · [Structure of Arrays (SoA)](./rendering.md#structure-of-arrays-soa)

---

## Hot/Cold Data Splitting

Splitting entity structs into a tightly packed "hot" block containing fields read every frame (position, velocity, active flags) and a separate "cold" block for rarely touched metadata (display name, lore, loot drops), keeping CPU cache lines dense during inner-loop updates.

**Prompt Example:**

```text
Apply hot/cold data splitting to the `NpcActor` struct: keep `pos`, `vel`, `hp`, and `stateFlags` in a contiguous 32-byte hot array for the 60 Hz simulation loop, and move `displayName`, `dialogueId`, and `lootTable` to a parallel cold table indexed by entity ID.
```

**Tags:** `game-dev` `performance` `memory`

**Related Terms:** [Structure of Arrays (SoA)](./rendering.md#structure-of-arrays-soa) · [Contiguous Packed Array (Swap-and-Pop)](./engine-architecture.md#contiguous-packed-array-swap-and-pop) · [Frame Budget & Flamegraph Profiling](./rendering.md#frame-budget-flamegraph-profiling) · [Covering Index (Index-Only Scan)](../backend/database-modeling.md#covering-index-index-only-scan)

---

## Contiguous Packed Array (Swap-and-Pop)

Keeping all active entities or particles packed contiguously in indices `[0 .. activeCount - 1]` and removing a dead element in `O(1)` by swapping it with the last active element and decrementing `activeCount`, eliminating branchy `if (isActive)` checks and cache gaps.

**Prompt Example:**

```text
Refactor the particle array to a contiguous packed array using swap-and-pop removal: iterate `0 .. activeCount - 1` without an `isAlive` branch, and when a particle expires, overwrite its slot with `particles[activeCount - 1]` and decrement `activeCount`.
```

**Tags:** `game-dev` `performance` `memory`

**Related Terms:** [Hot/Cold Data Splitting](./engine-architecture.md#hotcold-data-splitting) · [Structure of Arrays (SoA)](./rendering.md#structure-of-arrays-soa) · [Intrusive Free List (In-Place Pool Recycling)](./engine-architecture.md#intrusive-free-list-in-place-pool-recycling)

---

## Intrusive Free List (In-Place Pool Recycling)

Repurposing the unused memory of inactive objects inside an object pool (via a union or next-index slot) to form an embedded singly linked list of free slots, enabling `O(1)` acquire and release with zero linear scanning and zero auxiliary memory overhead.

**Prompt Example:**

```text
Upgrade the fixed-size bullet pool to use an intrusive free list: store `nextFreeIndex` inside inactive slots and maintain a `firstFree` head index so spawning and despawning bullets are strictly `O(1)` with no linear pool scans.
```

**Tags:** `game-dev` `memory` `performance`

**Related Terms:** [Object Pooling](./mechanics.md#object-pooling) · [Contiguous Packed Array (Swap-and-Pop)](./engine-architecture.md#contiguous-packed-array-swap-and-pop) · [Per-Frame Garbage Collection (GC) Stutter](./failure-modes.md#per-frame-garbage-collection-gc-stutter)

---

## Service Locator with Null Service

Providing decoupled global access to engine subsystems (audio, analytics, haptics) behind an abstract interface that defaults to a safe no-op Null Service—eliminating scattered null checks and allowing seamless headless-server runs, unit tests, and logging decorators.

**Prompt Example:**

```text
Replace direct `AudioManager.instance` calls with a `ServiceLocator<IAudioService>` initialized by default to `NullAudioService`, and add a `LoggedAudioDecorator` that wraps the active provider in debug builds without modifying callers.
```

**Tags:** `game-dev` `architecture` `decoupling`

**Related Terms:** [Subclass Sandbox Pattern](./engine-architecture.md#subclass-sandbox-pattern) · [State Machine](./mechanics.md#state-machine) · [Ring-Buffer Event Queue & Coalescing](./engine-architecture.md#ring-buffer-event-queue-coalescing) · [Test Seam](../testing/test-doubles-and-isolation.md#test-seam) · [Dummy Object](../testing/test-doubles-and-isolation.md#dummy-object) · [Hexagonal Architecture (Ports & Adapters)](../backend/system-architecture.md#hexagonal-architecture-ports-adapters)
