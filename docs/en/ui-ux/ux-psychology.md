---
title: "UX Psychology & Cognitive Laws"
domain: ui-ux
topic: ux-psychology
lang: en
tags:
  - ui-ux
  - ux-psychology
---

[← Back to Glossary Index](../README.md) · **English** | [繁體中文](../../zh-Hant/ui-ux/ux-psychology.md) | [日本語](../../ja/ui-ux/ux-psychology.md)

# UX Psychology & Cognitive Laws

> **UI / UX** — Evidence-based cognitive psychology principles and UX laws that help AI agents design lower-friction flows, clearer choices, and higher-trust experiences.

## Terms on This Page

- [Hick's Law](#hicks-law)
- [Fitts's Law](#fittss-law)
- [Cognitive Load](#cognitive-load)
- [Chunking](#chunking)
- [Recognition Over Recall](#recognition-over-recall)
- [Doherty Threshold](#doherty-threshold)
- [Law of Proximity](#law-of-proximity)
- [Law of Common Region](#law-of-common-region)
- [Von Restorff Effect](#von-restorff-effect)
- [Zeigarnik Effect](#zeigarnik-effect)
- [Poka-Yoke (Error Prevention)](#poka-yoke-error-prevention)
- [Mental Model Alignment](#mental-model-alignment)
- [Perceived Performance](#perceived-performance)
- [Banner Blindness](#banner-blindness)
- [Choice Overload](#choice-overload)
- [Goal-Gradient Effect](#goal-gradient-effect)
- [Serial Position Effect](#serial-position-effect)
- [Law of Uniform Connectedness](#law-of-uniform-connectedness)
- [Law of Similarity](#law-of-similarity)

---

## Hick's Law

The time it takes a user to make a decision increases logarithmically with the number and complexity of choices; simplify menus, onboarding steps, and action groups to speed up decisions.

```mermaid
flowchart LR
  Many["12 Flat Unorganized Options -> Slow Decision"]
  Grouped["3 Clear Categories -> Fast Progressive Choice"]
```

**Prompt Example:**

```text
Apply Hick's Law to the top navigation bar: consolidate the 11 top-level links into 5 clear categories and surface only the 1 primary CTA button in the header.
```

**Tags:** `ux-psychology` `decision-making` `navigation`

**Related Terms:** [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure) · [Choice Overload](./ux-psychology.md#choice-overload) · [Cognitive Load](./ux-psychology.md#cognitive-load)

---

## Fitts's Law

The time to acquire a target depends on its distance and size; make frequent primary controls generously sized and close to the user's cursor or thumb, while placing destructive actions farther away.

![Fitts's Law](../../../assets/diagrams/fitts-law.svg)

**Prompt Example:**

```text
Apply Fitts's Law to the modal footer and mobile toolbar: expand the primary 'Save Changes' button hit target, keep it anchored in easy reach, and separate the 'Delete' button to the opposite edge.
```

**Tags:** `ux-psychology` `ergonomics` `interaction`

**Related Terms:** [Affordance](./interaction-patterns.md#affordance) · [Direct Manipulation](./interaction-patterns.md#direct-manipulation) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation)

---

## Cognitive Load

The total working-memory effort required to understand and operate an interface; eliminate extraneous visual noise, jargon, and unnecessary steps so users spend mental energy on their goal, not the UI.

**Prompt Example:**

```text
Reduce cognitive load on the checkout screen: remove promotional sidebars, group shipping and billing into clear sections, and replace internal error codes with plain-English instructions.
```

**Tags:** `ux-psychology` `usability` `clarity`

**Related Terms:** [Hick's Law](./ux-psychology.md#hicks-law) · [Chunking](./ux-psychology.md#chunking) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure)

---

## Chunking

Breaking dense data, long forms, or raw strings (such as card numbers, phone numbers, or multi-section settings) into scannable groups of 3–5 related items so working memory parses them effortlessly.

**Prompt Example:**

```text
Apply chunking to the 18-field onboarding questionnaire by splitting it into 3 focused steps of 4–6 related fields each, and format credit card and phone inputs into spaced digit groups as the user types.
```

**Tags:** `ux-psychology` `information-architecture` `forms`

**Related Terms:** [Cognitive Load](./ux-psychology.md#cognitive-load) · [Law of Proximity](./ux-psychology.md#law-of-proximity) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy)

---

## Recognition Over Recall

Surface available options, recent searches, visual previews, and inline hints directly in the UI rather than forcing users to remember exact commands, IDs, or values from earlier screens.

**Prompt Example:**

```text
Design the filter bar around recognition over recall: show recent queries, clickable field/operator suggestions, and human-readable teammate names with avatars instead of requiring raw syntax or user IDs.
```

**Tags:** `ux-psychology` `usability` `search`

**Related Terms:** [Command Palette](./interaction-patterns.md#command-palette) · [Smart Defaults](./interaction-patterns.md#smart-defaults) · [Cognitive Load](./ux-psychology.md#cognitive-load) · [Keyboard Type-Ahead Selection](../frontend/accessibility-engineering.md#keyboard-type-ahead-selection)

---

## Doherty Threshold

Productivity and user flow soar when the system responds with visible feedback within ~400ms; when real work takes longer, provide immediate optimistic feedback, skeletons, or progress indicators.

**Prompt Example:**

```text
Keep interactions inside the Doherty Threshold (<400ms): show an immediate pressed state and skeleton transition when switching dashboard tabs, and display a determinate progress bar for exports exceeding 1 second.
```

**Tags:** `ux-psychology` `perceived-performance` `feedback`

**Related Terms:** [Skeleton Screen](./interaction-patterns.md#skeleton-screen) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Perceived Performance](./ux-psychology.md#perceived-performance) · [Interaction to Next Paint (INP) Optimization](../frontend/performance.md#interaction-to-next-paint-inp-optimization) · [Time to First Token (TTFT)](../ai-engineering/llm-integration.md#time-to-first-token-ttft) · [Progressive Hydration](../frontend/rendering-and-architecture.md#progressive-hydration) · [Main-Thread Yielding (`scheduler.yield()`)](../frontend/performance.md#main-thread-yielding-scheduleryield) · [Reasoning Effort Tuning](../ai-engineering/llm-integration.md#reasoning-effort-tuning)

---

## Law of Proximity

Elements placed closer to one another are perceived as belonging to the same group; use tighter inner spacing (e.g., label-to-input 6px) and wider outer spacing (e.g., field-to-field 20px) to clarify relationships without borders.

![Law of Proximity](../../../assets/diagrams/gestalt-proximity.svg)

**Prompt Example:**

```text
Fix the form spacing using the Law of Proximity: tighten each label to 6px above its input and increase the gap between separate fields to 20px so every label unmistakably belongs to its own control.
```

**Tags:** `ux-psychology` `gestalt` `spacing`

**Related Terms:** [Negative Space](./visual-hierarchy-and-layout.md#negative-space) · [Law of Common Region](./ux-psychology.md#law-of-common-region) · [Chunking](./ux-psychology.md#chunking)

---

## Law of Common Region

Elements sharing a clearly defined boundary—such as a card, tinted surface, or subtle container—are immediately perceived as a unified functional group even when multiple data types sit inside.

![Law of Common Region](../../../assets/diagrams/gestalt-common-region.svg)

**Prompt Example:**

```text
Use the Law of Common Region to group the billing address, payment method, and invoice email inside one subtle tinted panel so users understand all three affect the same subscription.
```

**Tags:** `ux-psychology` `gestalt` `layout`

**Related Terms:** [Law of Proximity](./ux-psychology.md#law-of-proximity) · [Figure-Ground Separation](./visual-hierarchy-and-layout.md#figure-ground-separation) · [Bento Grid](./visual-hierarchy-and-layout.md#bento-grid)

---

## Von Restorff Effect

Among multiple similar items, the one that differs visually is most likely to be noticed and remembered; use it sparingly to highlight a recommended tier or primary action without over-decorating peers.

**Prompt Example:**

```text
Apply the Von Restorff Effect to the 3-tier pricing table: keep Starter and Enterprise visually neutral, and elevate only the 'Pro' plan with an accent border, subtle elevation, and a 'Most Popular' badge.
```

**Tags:** `ux-psychology` `visual-design` `conversion`

**Related Terms:** [Focal Point](./visual-hierarchy-and-layout.md#focal-point) · [Choice Overload](./ux-psychology.md#choice-overload) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy)

---

## Zeigarnik Effect

People remember and feel motivated to finish incomplete tasks better than completed ones; use visible step progress bars and profile-completion checklists to gently encourage users to finish setup flows.

**Prompt Example:**

```text
Leverage the Zeigarnik Effect in workspace onboarding: display a persistent '3 of 5 setup steps complete (60%)' progress bar with checkmarks for finished items and direct deep-links for the remaining two.
```

**Tags:** `ux-psychology` `onboarding` `motivation`

**Related Terms:** [Contextual Onboarding](./interaction-patterns.md#contextual-onboarding) · [Chunking](./ux-psychology.md#chunking)

---

## Poka-Yoke (Error Prevention)

Designing proactive constraints—such as disabling past return dates, enforcing input masks, or greying out invalid combinations—so user errors are prevented before they can even happen.

**Prompt Example:**

```text
Apply Poka-Yoke error prevention to the hotel date-range picker: disable dates before today, automatically prevent selecting a checkout date earlier than check-in, and clamp guest counts to room capacity.
```

**Tags:** `ux-psychology` `safety` `forms`

**Related Terms:** [Inline Validation](./interaction-patterns.md#inline-validation) · [Destructive Confirmation](./interaction-patterns.md#destructive-confirmation) · [Smart Defaults](./interaction-patterns.md#smart-defaults) · [Double-Submit & Duplicate Mutation Race](../frontend/failure-modes-and-anti-patterns.md#double-submit-duplicate-mutation-race)

---

## Mental Model Alignment

Structuring navigation, labels, and workflows around how users naturally think about their work rather than mirroring internal database tables, microservices, or org charts.

**Prompt Example:**

```text
Audit the sidebar navigation for mental model alignment: rename internal backend terms like 'Ledger Entities' and 'Webhook Sinks' to user-facing concepts like 'Invoices' and 'Integrations' grouped by daily workflow.
```

**Tags:** `ux-psychology` `information-architecture` `terminology`

**Related Terms:** [Recognition Over Recall](./ux-psychology.md#recognition-over-recall)

---

## Perceived Performance

How fast an interface feels to the human brain regardless of raw server latency—improved through instant visual feedback, layout-matching skeletons, progressive content reveal, and clear progress milestones.

**Prompt Example:**

```text
Improve perceived performance on the AI report generator: render the report header immediately, stream section outlines as they arrive, and replace the generic spinner with step-by-step status labels ('Gathering data' -> 'Drafting insights').
```

**Tags:** `ux-psychology` `loading` `feedback`

**Related Terms:** [Doherty Threshold](./ux-psychology.md#doherty-threshold) · [Skeleton Screen](./interaction-patterns.md#skeleton-screen) · [Optimistic UI](../frontend/performance.md#optimistic-ui) · [Interaction to Next Paint (INP) Optimization](../frontend/performance.md#interaction-to-next-paint-inp-optimization) · [Speculative Prefetching](../frontend/performance.md#speculative-prefetching) · [Streaming SSR](../frontend/rendering-and-architecture.md#streaming-ssr) · [LCP Sub-Parts Breakdown](../frontend/performance.md#lcp-sub-parts-breakdown) · [Third-Party Facade Pattern](../frontend/performance.md#third-party-facade-pattern) · [Progressive Hydration](../frontend/rendering-and-architecture.md#progressive-hydration) · [Critical Rendering Path & Render-Blocking Control](../frontend/rendering-and-architecture.md#critical-rendering-path-render-blocking-control) · [Import on Visibility](../frontend/performance.md#import-on-visibility)

---

## Banner Blindness

Users subconsciously ignore page elements that visually resemble advertisements or generic top-of-page promotional strips; place critical system alerts inline near the affected action with sober, functional styling.

**Prompt Example:**

```text
Avoid banner blindness for the expiring API token warning: instead of a colorful full-width promotional strip at the top of the page, place a concise inline callout directly beside the token table with a 'Rotate Token' action.
```

**Tags:** `ux-psychology` `visual-design` `alerts`

**Related Terms:** [Focal Point](./visual-hierarchy-and-layout.md#focal-point) · [Actionable Error State](./interaction-patterns.md#actionable-error-state)

---

## Choice Overload

Presenting too many indistinguishable options triggers analysis paralysis and drop-off; cap visible tiers or templates, highlight a clear recommended choice, and move niche alternatives behind a secondary toggle.

**Prompt Example:**

```text
Eliminate choice overload in the template gallery: show 6 curated starter templates grouped by goal with a 'Recommended for SaaS' tag, and tuck the remaining 40 community templates behind a searchable 'Browse All' view.
```

**Tags:** `ux-psychology` `decision-making` `conversion`

**Related Terms:** [Hick's Law](./ux-psychology.md#hicks-law) · [Von Restorff Effect](./ux-psychology.md#von-restorff-effect) · [Progressive Disclosure](./interaction-patterns.md#progressive-disclosure)

---

## Goal-Gradient Effect

Users accelerate their effort as they perceive themselves getting closer to a goal; break long setups into visible milestones and pre-credit initial progress (such as account creation) to boost completion rates.

**Prompt Example:**

```text
Apply the Goal-Gradient Effect to the 4-step workspace setup checklist: pre-check step 1 ('Account Created') so the progress bar starts at 25%, highlight the next concrete milestone, and celebrate completion on the final step.
```

**Tags:** `ux-psychology` `onboarding` `motivation`

**Related Terms:** [Zeigarnik Effect](./ux-psychology.md#zeigarnik-effect) · [Perceived Performance](./ux-psychology.md#perceived-performance) · [Contextual Onboarding](./interaction-patterns.md#contextual-onboarding)

---

## Serial Position Effect

People best remember and locate the first and last items in a sequence (primacy and recency effects); anchor the highest-priority actions or destinations at the leading and trailing edges of navigation bars and lists.

**Prompt Example:**

```text
Reorder the 5-item mobile bottom tab bar using the Serial Position Effect: place 'Home' in the first slot and the primary 'Profile / Account' hub in the last slot, tucking lower-frequency views into the middle slots.
```

**Tags:** `ux-psychology` `navigation` `memory`

**Related Terms:** [Hick's Law](./ux-psychology.md#hicks-law) · [Von Restorff Effect](./ux-psychology.md#von-restorff-effect) · [Navigation Depth Balance](./information-architecture-and-systems.md#navigation-depth-balance)

---

## Law of Uniform Connectedness

Elements linked by explicit visual connectors—such as lines, stepper tracks, or bracket rails—are perceived as more strongly related than elements grouped by proximity or similarity alone.

**Prompt Example:**

```text
Use the Law of Uniform Connectedness in the CI/CD deployment timeline: draw a continuous vertical track connecting dependent pipeline stages with directional status nodes so users immediately trace execution order.
```

**Tags:** `ux-psychology` `gestalt` `visual-design`

**Related Terms:** [Law of Proximity](./ux-psychology.md#law-of-proximity) · [Law of Common Region](./ux-psychology.md#law-of-common-region) · [Visual Hierarchy](./visual-hierarchy-and-layout.md#visual-hierarchy)

---

## Law of Similarity

Elements sharing visual traits—color, shape, border radius, or typography—are perceived as belonging to the same functional group even when separated; keep interactive controls visually distinct from static metadata tags.

**Prompt Example:**

```text
Fix the Law of Similarity conflict on the issue card: give read-only status pills a subtle flat fill with rounded corners and reserve solid fills or outline borders exclusively for clickable filter buttons so users stop clicking static labels.
```

**Tags:** `ux-psychology` `gestalt` `visual-design`

**Related Terms:** [Law of Proximity](./ux-psychology.md#law-of-proximity) · [Law of Common Region](./ux-psychology.md#law-of-common-region) · [Affordance](./interaction-patterns.md#affordance)
