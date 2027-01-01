# Technical Glossary for AI-Assisted Development

[English](./docs/en/README.md) | [繁體中文](./docs/zh-Hant/README.md) | [日本語](./docs/ja/README.md)

A multi-language, multi-domain technical glossary designed to help developers build complete software projects from start to finish with AI coding agents. Every entry pairs a **concise one-sentence explanation** with a **ready-to-use prompt example**, compiled from a single YAML source of truth (`data/`) for both **GitHub** and **Obsidian**.

Currently tracking **767 high-leverage terms** across **3 languages** (`en`, `zh-Hant`, `ja`).

## 8-Domain Roadmap (v1.0)

| Domain | Scope | Status |
| --- | --- | --- |
| `ui-ux` | Design, layout, interaction patterns, and design systems (technology-agnostic). | [Edge Cases, Failure Modes & Anti-Patterns](./docs/en/ui-ux/failure-modes-and-anti-patterns.md) (21), [Information Architecture & Design Systems](./docs/en/ui-ux/information-architecture-and-systems.md) (21), [Interaction Patterns](./docs/en/ui-ux/interaction-patterns.md) (23), [UX Psychology & Cognitive Laws](./docs/en/ui-ux/ux-psychology.md) (19), [Visual Hierarchy & Layout](./docs/en/ui-ux/visual-hierarchy-and-layout.md) (21) |
| `frontend` | Browser performance, state management, rendering, and accessibility engineering. | [Accessibility Engineering](./docs/en/frontend/accessibility-engineering.md) (28), [Frontend Failure Modes, Edge Cases & Anti-Patterns](./docs/en/frontend/failure-modes-and-anti-patterns.md) (14), [Frontend Performance](./docs/en/frontend/performance.md) (28), [Rendering & Frontend Architecture](./docs/en/frontend/rendering-and-architecture.md) (19), [State Management & Data Fetching](./docs/en/frontend/state-and-data-fetching.md) (20) |
| `backend` | API design, database modeling, system architecture, concurrency, and resilience. | [API Design & Integration](./docs/en/backend/api-design.md) (21), [Concurrency, Resilience & Fault Tolerance](./docs/en/backend/concurrency-resilience.md) (18), [Database Modeling & Transactions](./docs/en/backend/database-modeling.md) (18), [System Architecture & Distributed Messaging](./docs/en/backend/system-architecture.md) (21) |
| `testing` | Test strategies, mocking, contract and boundary testing, and reliability. | [Boundary, Contract & Advanced Verification](./docs/en/testing/boundary-and-contract-testing.md) (16), [Test Edge Cases, Failure Modes & Anti-Patterns](./docs/en/testing/failure-modes-and-anti-patterns.md) (24), [Test Reliability, Concurrency & Suite Health](./docs/en/testing/reliability-and-test-quality.md) (19), [Test Architecture & Strategy](./docs/en/testing/test-architecture.md) (23), [Test Doubles, Mocking & Isolation](./docs/en/testing/test-doubles-and-isolation.md) (23) |
| `security` | Authentication, web/API defense, secrets, cryptography, and hardening. | [Authentication & Access Control](./docs/en/security/authentication-and-access-control.md) (16), [Cryptography & Secrets Management](./docs/en/security/cryptography-and-secrets.md) (17), [Security Failure Modes & Anti-Patterns](./docs/en/security/failure-modes-and-anti-patterns.md) (24), [Hardening & Supply Chain Security](./docs/en/security/hardening-and-supply-chain.md) (15), [Web & API Defense](./docs/en/security/web-and-api-defense.md) (22) |
| `devops` | Deployment strategies, containers, CI/CD pipelines, and observability. | [CI/CD Pipelines & Build Engineering](./docs/en/devops/ci-cd-pipelines.md) (15), [Containers & Orchestration](./docs/en/devops/containers-and-orchestration.md) (4), [Deployment & Release Engineering](./docs/en/devops/deployment-and-release.md) (14), [DevOps Failure Modes, Edge Cases & Anti-Patterns](./docs/en/devops/failure-modes-and-anti-patterns.md) (11), [Observability & Site Reliability Engineering](./docs/en/devops/observability-and-sre.md) (13) |
| `ai-engineering` | LLM integration, RAG, agent workflows, evaluation, and guardrails. | [Agent Workflows & Tool Orchestration](./docs/en/ai-engineering/agent-workflows.md) (24), [Evaluation, Observability & Guardrails](./docs/en/ai-engineering/evaluation-and-guardrails.md) (22), [AI Engineering Failure Modes, Edge Cases & Anti-Patterns](./docs/en/ai-engineering/failure-modes-and-anti-patterns.md) (23), [LLM Integration & Inference Architecture](./docs/en/ai-engineering/llm-integration.md) (18), [RAG & Retrieval Systems](./docs/en/ai-engineering/rag-and-retrieval.md) (18) |
| `game-dev` | Game feel, physics, rendering optimization, and multiplayer networking. | [Game Engine Architecture & Data-Oriented Patterns](./docs/en/game-dev/engine-architecture.md) (12), [Game Engineering Failure Modes, Edge Cases & Anti-Patterns](./docs/en/game-dev/failure-modes.md) (19), [Game Feel & Core Mechanics](./docs/en/game-dev/mechanics.md) (20), [Multiplayer Networking & Synchronization](./docs/en/game-dev/networking.md) (23), [Physics, Simulation & Spatial Queries](./docs/en/game-dev/physics.md) (23), [Rendering, Shaders & Frame-Time Optimization](./docs/en/game-dev/rendering.md) (17) |

## Using with Obsidian

This repository supports two Obsidian workflows:

1. **Lightweight Mode (zero build step):** Open the `docs/` folder (or a single language folder like `docs/en/`) directly as an Obsidian vault. Every generated topic page includes YAML frontmatter (`title`, `domain`, `topic`, `lang`, `tags`) and standard relative Markdown links that work identically on GitHub and in Obsidian.
2. **Atomic Vault Mode (Graph View & multi-language quick switcher):** Run `npm run build:obsidian` to generate an atomic-note vault under `vault/` (one note per term with `aliases` in English, Traditional Chinese, and Japanese for `Cmd+O` / `Ctrl+O` search, plus `[[wikilinks]]` for Graph View and Backlinks). Open `vault/` in Obsidian.

## Repository Structure

```text
data/<domain>/<topic>.yaml   # Single source of truth (edit here)
schemas/glossary.schema.json # JSON Schema (Draft 2020-12) for validation
scripts/validate.mjs         # Validates schema, IDs, translations, and related links
scripts/build-docs.mjs       # Compiles data/ -> docs/<lang>/ and root README.md
scripts/build-obsidian.mjs   # Compiles data/ -> vault/ (gitignored atomic notes)
docs/<lang>/<domain>/        # Generated GitHub + Obsidian-compatible Markdown docs
```

## Contributing

1. Add or edit terms in `data/<domain>/<topic>.yaml` (never edit generated files in `docs/` directly).
2. Include complete `en`, `zh-Hant`, and `ja` translations (`name`, `summary`, `prompt_example`).
3. Validate and rebuild documentation before opening a pull request:

```bash
npm install
npm run validate
npm run build
```

4. Optionally generate the local Obsidian atomic vault:

```bash
npm run build:obsidian
```
