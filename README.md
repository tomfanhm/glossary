# Technical Glossary for AI-Assisted Development

[English](./docs/en/README.md) | [繁體中文](./docs/zh-Hant/README.md) | [日本語](./docs/ja/README.md)

A multi-language, multi-domain technical glossary designed to help developers build complete software projects from start to finish with AI coding agents. Every entry pairs a **concise one-sentence explanation** with a **ready-to-use prompt example**, compiled from a single YAML source of truth (`data/`) for both **GitHub** and **Obsidian**.

Currently tracking **20 high-leverage terms** across **3 languages** (`en`, `zh-Hant`, `ja`).

## 8-Domain Roadmap (v1.0)

| Domain | Scope | Status |
| --- | --- | --- |
| `ui-ux` | Design, layout, interaction patterns, and design systems (technology-agnostic). | [Interaction Patterns](./docs/en/ui-ux/interaction-patterns.md) (5) |
| `frontend` | Browser performance, state management, rendering, and accessibility engineering. | [Frontend Performance](./docs/en/frontend/performance.md) (5) |
| `backend` | API design, database modeling, system architecture, concurrency, and resilience. | [API Design & Resilience](./docs/en/backend/api-design.md) (5) |
| `testing` | Test strategies, mocking, contract and boundary testing, and reliability. | _Planned_ |
| `security` | Authentication, web/API defense, secrets, cryptography, and hardening. | _Planned_ |
| `devops` | Deployment strategies, containers, CI/CD pipelines, and observability. | _Planned_ |
| `ai-engineering` | LLM integration, RAG, agent workflows, evaluation, and guardrails. | _Planned_ |
| `game-dev` | Game feel, physics, rendering optimization, and multiplayer networking. | [Game Feel & Core Mechanics](./docs/en/game-dev/mechanics.md) (5) |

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
