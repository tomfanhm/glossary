# AGENTS.md

Instructions for AI coding agents and contributors maintaining this technical glossary.

## Repository Overview

This repository is a multi-language (`en`, `zh-Hant`, `ja`), multi-domain technical glossary focused on **high-leverage, practical terms for solo developers and vibe coding**.

- **Single source of truth**: `data/<domain>/<topic>.yaml` (edit YAML files here; never edit generated files in `docs/` or `vault/` directly).
- **Schema**: `schemas/glossary.schema.json`.
- **Validation & Build**:
  - `npm run validate` — validates schema, IDs, translations, and `related` references.
  - `npm run build` — compiles `data/` into `docs/<lang>/` and updates `README.md`.
  - `npm run build:obsidian` — compiles `data/` into `vault/`.

## Strict Exclusion Rules (Do Not Include)

All future contributions and agent runs MUST strictly enforce these three rules. Any term that violates any rule below must be excluded or removed:

1. **No Framework / Tool-Specific Jargon**:
   - Exclude terms tied to a specific framework, library, cloud vendor, or tool (e.g., `useEffect`, `Kubernetes Pod`, `Redis Streams`, `Unity Coroutine`).
   - Only include technology-agnostic, transferable concepts (e.g., `Memoization`, `Graceful Shutdown`, `Object Pooling`).
2. **No Hyperscale / Big-Tech Architecture Terms**:
   - Exclude distributed-systems or enterprise-scale concepts that solo developers / vibe coders almost never need when building personal or small-team projects (e.g., `Raft Consensus`, `Paxos`, `Geo-Replication`, `Consistent Hashing`, `Multi-Region Active-Active`, `Service Mesh`).
   - Keep practical architecture terms that directly help small-to-medium apps stay clean and reliable (e.g., `Idempotency`, `Rate Limiting`, `Soft Delete`, `Optimistic Locking`).
3. **No Pure Theory Terms That Do Not Change Prompt Output**:
   - Exclude academic, historical, or abstract theory terms where mentioning the term in a prompt does not concretely change *how* an AI coding agent designs, structures, optimizes, or implements code (e.g., `Turing Completeness`, `CAP Theorem` as pure theory, `Big-O Notation` basics).
   - Every term must pass the **Prompt Leverage Test**: *"Does naming this term in a prompt produce noticeably better code, UX, or architecture from an AI coding agent?"*

## Editing & Maintenance Checklist

1. Edit or add terms only in `data/<domain>/<topic>.yaml` with complete `en`, `zh-Hant`, and `ja` translations (`name`, `summary`, `prompt_example`).
2. If removing terms, delete any dangling `id`s from `related` arrays across all YAML files, and remove any topic YAML file that becomes empty.
3. Run `npm run validate`, `npm run build`, and `npm run build:obsidian` and ensure all exit with code `0`.
