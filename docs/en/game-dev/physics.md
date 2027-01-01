---
title: "Physics, Simulation & Spatial Queries"
domain: game-dev
topic: physics
lang: en
tags:
  - game-dev
  - physics
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/game-dev/physics.md) | [日本語](../../ja/game-dev/physics.md)

# Physics, Simulation & Spatial Queries

> **Game Dev** — Simulation loops, collision algorithms, spatial indexing structures, and locomotion techniques that keep gameplay physics stable, accurate, and fast.

## Terms on This Page

- [Fixed Timestep Accumulator](#fixed-timestep-accumulator)
- [Continuous Collision Detection (CCD)](#continuous-collision-detection-ccd)
- [Spatial Hash Grid](#spatial-hash-grid)
- [Quadtree & Octree](#quadtree-octree)
- [Bounding Volume Hierarchy (BVH)](#bounding-volume-hierarchy-bvh)
- [Separating Axis Theorem (SAT)](#separating-axis-theorem-sat)
- [GJK & EPA Collision](#gjk-epa-collision)
- [Swept AABB Collision](#swept-aabb-collision)
- [Verlet Integration](#verlet-integration)
- [Inverse Kinematics (IK)](#inverse-kinematics-ik)
- [Active Ragdoll & Pose Blending](#active-ragdoll-pose-blending)
- [Steering Behaviors & Boids](#steering-behaviors-boids)
- [Navigation Mesh (NavMesh)](#navigation-mesh-navmesh)
- [Flow Field Pathfinding](#flow-field-pathfinding)
- [Raycast & Shapecast Queries](#raycast-shapecast-queries)
- [Collision Layers & Bitmasks](#collision-layers-bitmasks)
- [Kinematic Character Controller](#kinematic-character-controller)
- [Deterministic Fixed-Point Simulation](#deterministic-fixed-point-simulation)
- [Semi-Implicit (Symplectic) Euler Integration](#semi-implicit-symplectic-euler-integration)
- [Runge-Kutta 4th-Order (RK4) Integration](#runge-kutta-4th-order-rk4-integration)
- [Render State Interpolation (Alpha Blending)](#render-state-interpolation-alpha-blending)
- [Inertia Tensor & Angular Momentum Integration](#inertia-tensor-angular-momentum-integration)
- [Impulse-Based Collision & Coulomb Friction](#impulse-based-collision-coulomb-friction)

---

## Fixed Timestep Accumulator

Decoupling physics updates from variable render frame rates by accumulating elapsed frame time, stepping physics in fixed increments (e.g., 1/60s), and interpolating rendered transforms by the leftover fraction.

```mermaid
flowchart LR
  DT["Frame deltaTime (Clamped)"] --> Acc["accumulator += dt"]
  Acc --> Loop{"accumulator >= fixedStep?"}
  Loop -->|Yes| Step["PhysicsStep(fixedStep); acc -= fixedStep"] --> Loop
  Loop -->|No| Render["Render(alpha = acc / fixedStep)"]
```

**Prompt Example:**

```text
Refactor the game loop to use a fixed timestep accumulator (`FIXED_DT = 1 / 60`, clamped max frame delta `0.25s`) for physics updates, and interpolate visual positions between `prevTransform` and `currTransform` using `accumulator / FIXED_DT`.
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Deterministic Fixed-Point Simulation](./physics.md#deterministic-fixed-point-simulation) · [Spring-Damper Smoothing](./mechanics.md#spring-damper-smoothing) · [requestAnimationFrame Scheduling](../frontend/performance.md#requestanimationframe-scheduling) · [Fake Clock / Deterministic Time](../testing/test-doubles-and-isolation.md#fake-clock-deterministic-time)

---

## Continuous Collision Detection (CCD)

Sweeping a collider along its displacement vector between frames to find the exact time of impact, preventing fast projectiles or dashing characters from tunneling through thin walls.

![Continuous Collision Detection (CCD)](../../../assets/diagrams/continuous-collision-detection.svg)

**Prompt Example:**

```text
Enable continuous collision detection (CCD) on high-speed projectiles by sweeping a capsule from `prevPosition` to `nextPosition` each physics step so bullets never tunnel through 1-tile-thick walls.
```

**Tags:** `game-dev` `physics` `collision`

**Related Terms:** [Swept AABB Collision](./physics.md#swept-aabb-collision) · [Raycast & Shapecast Queries](./physics.md#raycast-shapecast-queries)

---

## Spatial Hash Grid

Partitioning 2D or 3D world space into uniform cells mapped via a hash function so broad-phase collision checks and neighbor lookups run in near O(1) time for thousands of moving entities.

![Spatial Hash Grid](../../../assets/diagrams/spatial-hash-grid.svg)

**Prompt Example:**

```text
Replace the O(n²) pairwise enemy collision loop with a 2D spatial hash grid sized to `2x` the largest entity diameter, querying only the 9 surrounding cells per entity each tick.
```

**Tags:** `game-dev` `physics` `spatial-indexing` `performance`

**Related Terms:** [Quadtree & Octree](./physics.md#quadtree-octree) · [Bounding Volume Hierarchy (BVH)](./physics.md#bounding-volume-hierarchy-bvh)

---

## Quadtree & Octree

Hierarchical tree structures that recursively subdivide 2D (4 quadrants) or 3D (8 octants) space only where objects cluster, accelerating range queries and culling across unevenly distributed worlds.

![Quadtree & Octree](../../../assets/diagrams/quadtree-and-octree.svg)

**Prompt Example:**

```text
Implement a loose quadtree for the open-world 2D map with a max bucket capacity of 8 entities and max depth of 6 so range queries and viewport culling avoid scanning off-screen regions.
```

**Tags:** `game-dev` `physics` `spatial-indexing`

**Related Terms:** [Spatial Hash Grid](./physics.md#spatial-hash-grid) · [Bounding Volume Hierarchy (BVH)](./physics.md#bounding-volume-hierarchy-bvh)

---

## Bounding Volume Hierarchy (BVH)

Organizing scene geometry into a binary tree of tight nested bounding boxes (AABBs) so raycasts, broad-phase collisions, and visibility tests discard entire subtrees in logarithmic time.

![Bounding Volume Hierarchy (BVH)](../../../assets/diagrams/bounding-volume-hierarchy.svg)

**Prompt Example:**

```text
Build a dynamic AABB tree (BVH) with fat bounding boxes enlarged by a velocity margin so moving colliders only trigger tree re-insertion when they leave their fat AABB.
```

**Tags:** `game-dev` `physics` `spatial-indexing`

**Related Terms:** [Quadtree & Octree](./physics.md#quadtree-octree) · [Raycast & Shapecast Queries](./physics.md#raycast-shapecast-queries)

---

## Separating Axis Theorem (SAT)

Testing whether two convex polygons or polyhedra intersect by projecting both onto every candidate edge normal; if any axis has a gap they do not collide, otherwise the smallest overlap yields the Minimum Translation Vector (MTV).

![Separating Axis Theorem (SAT)](../../../assets/diagrams/separating-axis-theorem.svg)

**Prompt Example:**

```text
Implement 2D Separating Axis Theorem (SAT) collision between oriented bounding boxes (OBBs) and convex polygons, returning both a boolean hit flag and the Minimum Translation Vector (MTV) for depenetration.
```

**Tags:** `game-dev` `physics` `collision`

**Related Terms:** [GJK & EPA Collision](./physics.md#gjk-epa-collision) · [Swept AABB Collision](./physics.md#swept-aabb-collision)

---

## GJK & EPA Collision

Using the Gilbert-Johnson-Keerthi (GJK) algorithm to test convex shape intersection via support functions on their Minkowski difference, paired with the Expanding Polytope Algorithm (EPA) to compute exact penetration depth and contact normal.

**Prompt Example:**

```text
Implement a 3D GJK intersection test using shape `support(dir)` functions for capsules, spheres, and convex hulls, and invoke EPA only on hit to extract the penetration normal and depth.
```

**Tags:** `game-dev` `physics` `collision`

**Related Terms:** [Separating Axis Theorem (SAT)](./physics.md#separating-axis-theorem-sat) · [Continuous Collision Detection (CCD)](./physics.md#continuous-collision-detection-ccd)

---

## Swept AABB Collision

Computing exact entry/exit times and contact normals for a moving Axis-Aligned Bounding Box against static tiles using Minkowski sum expansion, enabling crisp sliding movement along walls and floors.

**Prompt Example:**

```text
Implement swept AABB collision resolution for the 2D tilemap: sort candidate tile hits by earliest time-of-impact (`tEntry`) and slide the remaining velocity along the hit surface normal.
```

**Tags:** `game-dev` `physics` `collision`

**Related Terms:** [Continuous Collision Detection (CCD)](./physics.md#continuous-collision-detection-ccd) · [Kinematic Character Controller](./physics.md#kinematic-character-controller)

---

## Verlet Integration

Updating particle positions from their current and previous positions (`next = curr + (curr - prev) + acc * dt²`) without explicit velocity variables, making iterative distance and pin constraints rock-solid for ropes, capes, and cloth.

**Prompt Example:**

```text
Build a 2D cape and rope physics solver using Verlet integration with 6 distance-constraint relaxation iterations per fixed step and pinned anchor vertices attached to the character's shoulders.
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Fixed Timestep Accumulator](./physics.md#fixed-timestep-accumulator) · [Inverse Kinematics (IK)](./physics.md#inverse-kinematics-ik)

---

## Inverse Kinematics (IK)

Solving joint rotations backward from a desired end-effector target position (using analytical 2-bone IK or FABRIK/CCD) so character feet plant naturally on slopes and hands grip objects accurately.

**Prompt Example:**

```text
Add a 2-bone analytical Inverse Kinematics (IK) foot placement pass: raycast downward from each ankle to find terrain height and normal, then adjust hip offset and knee pole vectors to plant both feet on slopes.
```

**Tags:** `game-dev` `animation` `physics`

**Related Terms:** [Active Ragdoll & Pose Blending](./physics.md#active-ragdoll-pose-blending) · [Raycast & Shapecast Queries](./physics.md#raycast-shapecast-queries)

---

## Active Ragdoll & Pose Blending

Driving physics-simulated ragdoll joints toward keyframed target poses with spring motors or blending bone transforms between physics and animation for realistic hit flinches and seamless get-up transitions.

**Prompt Example:**

```text
Implement partial ragdoll pose blending for upper-body hit reactions: drive spine and arm joints with PD torque springs toward the animated pose and smoothly blend ragdoll weight from `1.0` back to `0.0` over `0.4s`.
```

**Tags:** `game-dev` `animation` `physics`

**Related Terms:** [Inverse Kinematics (IK)](./physics.md#inverse-kinematics-ik) · [State Machine](./mechanics.md#state-machine)

---

## Steering Behaviors & Boids

Composing local steering forces—such as seek, arrive, flee, separation, alignment, cohesion, and obstacle avoidance—so autonomous agents and flocks move fluidly without rigid rail paths.

**Prompt Example:**

```text
Implement Reynolds steering behaviors for swarming enemies: combine `arrive` toward the player, `separation` from neighbors queried via the spatial hash grid, and ray-whisker `obstacleAvoidance` clamped to `maxForce`.
```

**Tags:** `game-dev` `ai` `locomotion`

**Related Terms:** [Spatial Hash Grid](./physics.md#spatial-hash-grid) · [Flow Field Pathfinding](./physics.md#flow-field-pathfinding)

---

## Navigation Mesh (NavMesh)

Representing walkable world geometry as a graph of connected convex polygons so A* pathfinding searches far fewer nodes than a grid and funnel string-pulling produces natural straight-line paths.

**Prompt Example:**

```text
Implement A* pathfinding over a 2D Navigation Mesh of convex polygons, followed by the Simple Stupid Funnel Algorithm to smooth polygon portal crossings into minimal corner-hugging waypoints.
```

**Tags:** `game-dev` `ai` `pathfinding`

**Related Terms:** [Flow Field Pathfinding](./physics.md#flow-field-pathfinding) · [Steering Behaviors & Boids](./physics.md#steering-behaviors-boids)

---

## Flow Field Pathfinding

Precomputing a single Dijkstra integration cost grid and normalized direction vector field toward a shared target so hundreds or thousands of RTS or horde units pathfind via O(1) cell lookups.

**Prompt Example:**

```text
Replace per-unit A* calls in the tower defense wave with a Flow Field: compute one Dijkstra integration field from the player's base whenever a turret is placed, generate unit-length flow vectors per tile, and steer all enemies by sampling their current cell.
```

**Tags:** `game-dev` `ai` `pathfinding` `performance`

**Related Terms:** [Navigation Mesh (NavMesh)](./physics.md#navigation-mesh-navmesh) · [Steering Behaviors & Boids](./physics.md#steering-behaviors-boids)

---

## Raycast & Shapecast Queries

Projecting mathematical rays (for hitscan weapons and line of sight) or sweeping volumetric shapes like spheres and capsules (for ground checks and thick attacks) against filtered collision layers.

**Prompt Example:**

```text
Replace the single downward ground-check raycast with a short downward sphere-cast (`radius = colliderRadius * 0.9`) filtered to the `GROUND` layer so the player stays grounded cleanly on narrow ledge edges.
```

**Tags:** `game-dev` `physics` `collision`

**Related Terms:** [Continuous Collision Detection (CCD)](./physics.md#continuous-collision-detection-ccd) · [Collision Layers & Bitmasks](./physics.md#collision-layers-bitmasks) · [Bounding Volume Hierarchy (BVH)](./physics.md#bounding-volume-hierarchy-bvh)

---

## Collision Layers & Bitmasks

Assigning each collider a category bit (`layer`) and an interaction bitmask (`mask`) so physics narrow-phase and spatial queries skip irrelevant pairs (e.g., player bullets ignoring friendly hurtboxes) in a single bitwise AND.

**Prompt Example:**

```text
Define a bitmask enum (`WORLD`, `PLAYER`, `ENEMY`, `PLAYER_BULLET`, `ENEMY_BULLET`, `TRIGGER`) and filter broad-phase pairs with `(a.layer & b.mask) !== 0 && (b.layer & a.mask) !== 0` before running narrow-phase checks.
```

**Tags:** `game-dev` `physics` `collision` `performance`

**Related Terms:** [Raycast & Shapecast Queries](./physics.md#raycast-shapecast-queries) · [Hitbox & Hurtbox Separation](./mechanics.md#hitbox-hurtbox-separation)

---

## Kinematic Character Controller

Moving the player via custom iterative sweep-and-slide collision resolution (with explicit slope limits, step-up height, and ground snapping) instead of a dynamic rigidbody, eliminating bouncy restitution and slope sliding.

**Prompt Example:**

```text
Replace the dynamic rigidbody player with a kinematic character controller implementing `moveAndSlide(velocity, maxIterations = 4)` with a `45°` walkable slope limit, `0.3m` stair step-up, and downward ground snapping.
```

**Tags:** `game-dev` `physics` `controls`

**Related Terms:** [Swept AABB Collision](./physics.md#swept-aabb-collision) · [Corner Correction](./mechanics.md#corner-correction) · [Coyote Time](./mechanics.md#coyote-time)

---

## Deterministic Fixed-Point Simulation

Eliminating cross-CPU floating-point drift by using integer fixed-point math, seeded PRNGs, and canonical entity update ordering so identical inputs always produce bit-identical simulation states.

**Prompt Example:**

```text
Make the core combat simulation deterministic by replacing `Math.random()` with a seeded `xoshiro128**` PRNG, sorting entities by numeric ID before each fixed step, and using Q16.16 fixed-point coordinates for collision math.
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Fixed Timestep Accumulator](./physics.md#fixed-timestep-accumulator) · [Command Pattern for Input & Replays](./mechanics.md#command-pattern-for-input-replays) · [Seeded PRNG](../testing/test-doubles-and-isolation.md#seeded-prng) · [Fake Clock / Deterministic Time](../testing/test-doubles-and-isolation.md#fake-clock-deterministic-time)

---

## Semi-Implicit (Symplectic) Euler Integration

Updating velocity from acceleration first and then advancing position using the newly computed velocity (`v += a * dt; x += v * dt`), providing symplectic energy-bounded stability for springs, gravity, and constraints at the same `O(1)` cost as explicit Euler.

**Prompt Example:**

```text
Switch the rigidbody and spring-damper integrator from explicit Euler to semi-implicit (symplectic) Euler by computing `velocity += acceleration * dt` before `position += velocity * dt` inside the fixed timestep loop.
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Fixed Timestep Accumulator](./physics.md#fixed-timestep-accumulator) · [Verlet Integration](./physics.md#verlet-integration) · [Runge-Kutta 4th-Order (RK4) Integration](./physics.md#runge-kutta-4th-order-rk4-integration) · [Floating-Point Equality Trap](../testing/failure-modes-and-anti-patterns.md#floating-point-equality-trap)

---

## Runge-Kutta 4th-Order (RK4) Integration

A fourth-order numerical integrator that evaluates four derivative slopes across each timestep (start, two midpoints, and end) and blends them with `(a + 2b + 2c + d) / 6`, achieving high trajectory accuracy for ballistic arcs, orbital mechanics, and smooth continuous-force simulations.

**Prompt Example:**

```text
Use an RK4 integrator for the orbital spacecraft and long-range ballistic projectile preview so predicted trajectories remain accurate over multi-second flights without requiring tiny sub-millisecond timesteps.
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Semi-Implicit (Symplectic) Euler Integration](./physics.md#semi-implicit-symplectic-euler-integration) · [Verlet Integration](./physics.md#verlet-integration) · [Fixed Timestep Accumulator](./physics.md#fixed-timestep-accumulator)

---

## Render State Interpolation (Alpha Blending)

Storing both `previousState` and `currentState` across fixed physics ticks and rendering each frame at `lerp(previous, current, alpha)` where `alpha = accumulator / fixedDt`, eliminating micro-stutter when a 60 Hz simulation renders on 120 Hz, 144 Hz, or variable-refresh monitors.

**Prompt Example:**

```text
Eliminate high-refresh-rate micro-stutter by storing `prevTransform` before each fixed 60 Hz physics step and computing the rendered transform as `lerp(prevTransform, currTransform, accumulator / FIXED_DT)` (using quaternion `slerp` for rotation).
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Fixed Timestep Accumulator](./physics.md#fixed-timestep-accumulator) · [Entity Interpolation](./networking.md#entity-interpolation) · [Double-Buffered Simulation State](./engine-architecture.md#double-buffered-simulation-state) · [requestAnimationFrame Scheduling](../frontend/performance.md#requestanimationframe-scheduling) · [Motion Choreography](../ui-ux/information-architecture-and-systems.md#motion-choreography)

---

## Inertia Tensor & Angular Momentum Integration

Integrating 3D rigidbody rotation by accumulating torque into primary angular momentum (`L`), transforming the body-space inverse inertia tensor into world space (`I^-1 = R * I_body^-1 * R^T`), and deriving angular velocity (`w = I^-1 * L`) to update the orientation quaternion accurately.

**Prompt Example:**

```text
Implement 3D rigidbody rotational dynamics using angular momentum integration: compute `worldInvInertia = R * bodyInvInertia * transpose(R)` each step, derive `angularVelocity = worldInvInertia * angularMomentum`, and integrate orientation via quaternion derivative `dq/dt = 0.5 * (0, w) * q`.
```

**Tags:** `game-dev` `physics` `simulation`

**Related Terms:** [Semi-Implicit (Symplectic) Euler Integration](./physics.md#semi-implicit-symplectic-euler-integration) · [Gimbal Lock (Euler Axis Collapse)](./failure-modes.md#gimbal-lock-euler-axis-collapse) · [Impulse-Based Collision & Coulomb Friction](./physics.md#impulse-based-collision-coulomb-friction)

---

## Impulse-Based Collision & Coulomb Friction

Resolving rigidbody contacts instantaneously by applying a normal restitution impulse (`j_n`) to stop interpenetration and a perpendicular tangential friction impulse clamped to the Coulomb friction cone (`|j_t| <= mu * j_n`), distinguishing static and dynamic friction without spongy spring forces.

**Prompt Example:**

```text
Add impulse-based collision response with Coulomb friction to the rigidbody solver: compute normal impulse `j_n` with restitution `e` (zeroed below a resting velocity threshold), then apply tangential impulse clamped to `±muStatic * j_n` or `±muDynamic * j_n`.
```

**Tags:** `game-dev` `physics` `collision`

**Related Terms:** [Inertia Tensor & Angular Momentum Integration](./physics.md#inertia-tensor-angular-momentum-integration) · [GJK & EPA Collision](./physics.md#gjk-epa-collision) · [Solver Explosion & Deep-Penetration Jitter](./failure-modes.md#solver-explosion-deep-penetration-jitter)
