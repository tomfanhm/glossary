---
title: "Technical Glossary for AI-Assisted Development"
lang: en
---

**English** | [繁體中文](../zh-Hant/README.md) | [日本語](../ja/README.md)

# Technical Glossary for AI-Assisted Development

Concise, high-leverage technical terms, plain one-sentence explanations, and ready-to-use AI coding agent prompts.

## Domains

| Domain | Focus | Topics |
| --- | --- | --- |
| **UI / UX** (`ui-ux`) | Design, layout, interaction patterns, and design systems (technology-agnostic). | [Interaction Patterns](./ui-ux/interaction-patterns.md) (5 terms) |
| **Frontend** (`frontend`) | Browser performance, state management, rendering, and accessibility engineering. | [Frontend Performance](./frontend/performance.md) (5 terms) |
| **Backend** (`backend`) | API design, database modeling, system architecture, concurrency, and resilience. | [API Design & Resilience](./backend/api-design.md) (5 terms) |
| **Testing** (`testing`) | Test strategies, mocking, contract and boundary testing, and reliability. | _Planned_ |
| **Security** (`security`) | Authentication, web/API defense, secrets, cryptography, and hardening. | _Planned_ |
| **DevOps** (`devops`) | Deployment strategies, containers, CI/CD pipelines, and observability. | _Planned_ |
| **AI Engineering** (`ai-engineering`) | LLM integration, RAG, agent workflows, evaluation, and guardrails. | _Planned_ |
| **Game Dev** (`game-dev`) | Game feel, physics, rendering optimization, and multiplayer networking. | [Game Feel & Core Mechanics](./game-dev/mechanics.md) (5 terms) |

## All Terms

### UI / UX

- [Progressive Disclosure](./ui-ux/interaction-patterns.md#progressive-disclosure) — Show only the essential options first and reveal advanced controls or details on demand so users are not overwhelmed.
- [Empty State](./ui-ux/interaction-patterns.md#empty-state) — A purposeful placeholder shown when a list, dashboard, or search result has no data yet, guiding the user toward their next action.
- [Skeleton Screen](./ui-ux/interaction-patterns.md#skeleton-screen) — A low-fidelity wireframe placeholder that mimics the final layout while content loads, reducing perceived wait time and layout shift.
- [Affordance](./ui-ux/interaction-patterns.md#affordance) — Visual or interactive cues on an element that immediately signal how a user can interact with it, such as clickable depth, drag handles, or cursor changes.
- [Micro-interaction](./ui-ux/interaction-patterns.md#micro-interaction) — A small, focused animation or tactile response tied to a single user action—like toggling a switch or copying text—that confirms the system heard the input.

### Frontend

- [Optimistic UI](./frontend/performance.md#optimistic-ui) — Update the interface immediately when the user takes an action, assuming the server request will succeed, and roll back cleanly if it fails.
- [Debounce](./frontend/performance.md#debounce) — Delay invoking a function until a burst of rapid events—such as typing or window resizing—pauses for a specified wait time.
- [Virtual Scrolling](./frontend/performance.md#virtual-scrolling) — Render only the items currently visible inside the scroll viewport (plus a small overscan buffer) instead of mounting thousands of DOM nodes at once.
- [Code Splitting](./frontend/performance.md#code-splitting) — Split a JavaScript bundle into smaller chunks loaded on demand per route or heavy component so the initial page load stays fast.
- [Memoization](./frontend/performance.md#memoization) — Cache the result of an expensive computation or component render and reuse it when inputs have not changed.

### Backend

- [Idempotency](./backend/api-design.md#idempotency) — Guarantee that repeating the same API request multiple times produces the same server state as executing it once, preventing duplicate side effects on retries.
- [Rate Limiting](./backend/api-design.md#rate-limiting) — Cap how many requests a client or token can make within a time window to protect backend services from abuse and traffic spikes.
- [Cursor Pagination](./backend/api-design.md#cursor-pagination) — Paginate large, frequently changing datasets using an opaque pointer to the last seen record instead of numeric page offsets, preventing skipped or duplicated items.
- [Webhook](./backend/api-design.md#webhook) — An HTTP callback triggered automatically by one system to push real-time event notifications to another system's URL, eliminating constant polling.
- [Circuit Breaker](./backend/api-design.md#circuit-breaker) — A fault-tolerance wrapper that temporarily stops calling a failing downstream dependency so the system can fail fast and recover instead of cascading outages.

### Game Dev

- [Coyote Time](./game-dev/mechanics.md#coyote-time) — A brief grace window after a character walks off a ledge during which pressing jump still triggers a normal jump, making platforming feel fair and responsive.
- [Input Buffering](./game-dev/mechanics.md#input-buffering) — Temporarily store an action button pressed slightly too early (such as just before landing) and execute it automatically the instant the character becomes able to act.
- [Hitstop](./game-dev/mechanics.md#hitstop) — A brief freeze-frame pause (often 30–100ms) triggered on impact in combat to emphasize weight, power, and readable contact.
- [Object Pooling](./game-dev/mechanics.md#object-pooling) — Pre-allocate and reuse frequently spawned entities—like bullets, particles, or enemies—instead of repeatedly creating and destroying them to avoid garbage-collection spikes.
- [State Machine](./game-dev/mechanics.md#state-machine) — Model an entity's behavior as a discrete set of mutually exclusive states (such as Idle, Run, Jump, Fall) with explicit transition rules to eliminate tangled boolean flags.
