---
title: "Interaction Patterns"
domain: ui-ux
topic: interaction-patterns
lang: en
tags:
  - ui-ux
  - interaction-patterns
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ui-ux/interaction-patterns.md) | [日本語](../../ja/ui-ux/interaction-patterns.md)

# Interaction Patterns

> **UI / UX** — High-leverage UI/UX interaction patterns that make interfaces feel clear, responsive, and intuitive.

## Terms on This Page

- [Progressive Disclosure](#progressive-disclosure)
- [Empty State](#empty-state)
- [Skeleton Screen](#skeleton-screen)
- [Affordance](#affordance)
- [Micro-interaction](#micro-interaction)

---

## Progressive Disclosure

Show only the essential options first and reveal advanced controls or details on demand so users are not overwhelmed.

**Prompt Example:**

```text
Refactor the settings form using progressive disclosure: show only the 3 basic fields by default and place advanced options behind an expandable 'Advanced settings' section.
```

**Tags:** `ux` `information-architecture` `forms`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Empty State](./interaction-patterns.md#empty-state)

---

## Empty State

A purposeful placeholder shown when a list, dashboard, or search result has no data yet, guiding the user toward their next action.

**Prompt Example:**

```text
Add an empty state to the projects list when there are no items: display a short explanation, a subtle icon, and a primary 'Create Project' CTA button.
```

**Tags:** `ux` `onboarding` `feedback`

**Related Terms:** [Skeleton Screen](./interaction-patterns.md#skeleton-screen) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure)

---

## Skeleton Screen

A low-fidelity wireframe placeholder that mimics the final layout while content loads, reducing perceived wait time and layout shift.

**Prompt Example:**

```text
Replace the full-page loading spinner on the user profile page with a skeleton screen that matches the avatar, header, and 3-card grid layout.
```

**Tags:** `ux` `loading` `perceived-performance`

**Related Terms:** [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Empty State](./interaction-patterns.md#empty-state)

---

## Affordance

Visual or interactive cues on an element that immediately signal how a user can interact with it, such as clickable depth, drag handles, or cursor changes.

**Prompt Example:**

```text
Improve the affordance of the draggable Kanban cards by adding a subtle grip icon, hover elevation, and a grab cursor so users immediately know they can reorder them.
```

**Tags:** `ux` `visual-design` `usability`

**Related Terms:** [Micro-interaction](./interaction-patterns.md#micro-interaction) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure)

---

## Micro-interaction

A small, focused animation or tactile response tied to a single user action—like toggling a switch or copying text—that confirms the system heard the input.

**Prompt Example:**

```text
Add a subtle micro-interaction to the 'Copy API Key' button: briefly morph the copy icon into a checkmark with a 'Copied' tooltip for 1.5 seconds.
```

**Tags:** `ux` `animation` `feedback`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Optimistic UI](../frontend/performance.md#optimistic-ui)
