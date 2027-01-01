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

---

## Coyote Time

A brief grace window after a character walks off a ledge during which pressing jump still triggers a normal jump, making platforming feel fair and responsive.

**Prompt Example:**

```text
Add 120ms of coyote time to the player controller so pressing jump right after walking off a platform edge still executes a ground jump, and reset the timer on landing.
```

**Tags:** `game-dev` `game-feel` `platformer`

**Related Terms:** [Input Buffering](./mechanics.md#input-buffering) · [State Machine](./mechanics.md#state-machine)

---

## Input Buffering

Temporarily store an action button pressed slightly too early (such as just before landing) and execute it automatically the instant the character becomes able to act.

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

**Prompt Example:**

```text
Refactor the projectile spawner to use a generic object pool pre-warmed with 100 bullets that deactivates and recycles instances on collision instead of instantiating and destroying them.
```

**Tags:** `game-dev` `performance` `memory`

**Related Terms:** [State Machine](./mechanics.md#state-machine) · [Memoization](../frontend/performance.md#memoization)

---

## State Machine

Model an entity's behavior as a discrete set of mutually exclusive states (such as Idle, Run, Jump, Fall) with explicit transition rules to eliminate tangled boolean flags.

**Prompt Example:**

```text
Refactor the player movement script from nested boolean flags (`isJumping`, `isDashing`, `isWallSliding`) into a finite state machine with `enter`, `update`, and `exit` hooks per state.
```

**Tags:** `game-dev` `architecture` `controls`

**Related Terms:** [Coyote Time](./mechanics.md#coyote-time) · [Input Buffering](./mechanics.md#input-buffering)
