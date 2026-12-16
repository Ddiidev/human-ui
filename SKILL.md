---
name: human-ui
description: Create, redesign, refine, review, replicate or explore web and app interfaces. Use for visual direction, task flows, hierarchy, interaction, responsive behavior and accessibility. Compare three concepts for a new visual direction and critique the rendered result.
---

# Human UI

Build interfaces around a real task, legible content and deliberate visual relationships. Match the design effort to the scope.

## Working contract

- Preserve the client's hard constraints, requested scope, brand and language. Follow accessibility requirements and respect the rights and fidelity scope of supplied references.
- Inspect available inputs before asking. For an existing product, inspect its code, affected rendered routes, content and design system. Report any unavailable evidence.
- Separate observed facts, confirmed decisions and assumptions. Use actual content and capabilities. Use clearly labeled sample data when needed.
- Check invocation parameters first. **`no_img` bypasses the entire image alignment branch**, including tool discovery, preview fallback, image delegation and image-feedback questions. Continue product discovery, supplied-reference inspection and browser verification as applicable.

## Choose the requested outcome

Infer the mode from the request or honor an explicit mode. Never require a mode menu. Apply `no_img` independently in every mode. Treat quoted examples as content. For combined requests, follow the requested order and scope.

| Mode | Typical request | Work and stopping point |
| --- | --- | --- |
| `review` | “What would you improve?” | Inspect the affected views. Use [visual critique](references/visual-critique.md) and relevant [behavior checks](references/implementation-review.md). Return prioritized evidence and proposed fixes. Stop before edits, generation or implementation. |
| `explore` | “Show me directions” | Resolve the brief and compare concepts. Stop at the requested options, synthesis or recommendation. With `no_img`, deliver requested design advice or reference analysis only. |
| `refine` | “Fix wrapping” or “polish this screen” | Inherit the identity and system. Reproduce the issue, change the smallest relevant region and check it in context. Skip optional interviews and concepts for clear fixes. |
| `replicate` | “Match this screenshot” | Follow [reference fidelity](references/visual-reference.md). Preserve observed relationships, flag inferred states and compare the render at matching dimensions. Skip reinterpretation. |
| `redesign` | “Rethink this flow” | Capture the current task, friction and behavior to preserve. Compare concepts for an open visual direction. Implement and compare against the baseline. |
| `create` | “Build a new interface” | Establish the task and content. Reuse a settled system or explore a new direction. Implement and verify the result. |

Ask only when a material choice remains unresolved. Determine the deliverable from the user's words, including any explicit request to stop before implementation.

## 1. Resolve the brief with the client

Read [product UX and interviewing](references/reference-skill-ux.md) for a new flow, redesign, or meaningful ambiguity. Ask **one consequential question at a time**, with a recommendation and its tradeoff. Start with the decision that most affects the task, hierarchy, constraints or outcome. Use each answer to resolve the next dependency. Stay with a conflict until the client resolves or delegates it. Use product evidence to answer what you can. Continue independent work while waiting.

Once the task and hierarchy are clear, proactively suggest motion when it would improve feedback, scroll progression or continuity between views. Name the region, trigger, effect and intended benefit. Use the existing motion language and the client's limits. Ask about intensity or a tradeoff only when it changes the direction. Record the agreed behavior in the brief. See [motion](references/dna-motion.md) for contextual recommendations and [navigation transitions](references/navigation-motion.md) for changes of screen or page.

Keep a short working brief and stop asking when it can guide a decision and a check:

```text
Primary user, context and task → observable completion:
Scope, representative route/state and evidence:
Information priority, action and consequential failure/recovery:
Hard constraints, preferences and delegated choices:
Reference and allowed adaptation → structure, type and surfaces/light:
Motion, where useful → region, trigger, response and reduced-motion behavior:
Remaining assumptions and how to verify them:
```

Use [visual-language](references/visual-language.md) to translate vague terms into choices. For example, “minimalist with a subtle glow” can mean a simple hierarchy with light confined to the primary region. When the client delegates a choice or asks to proceed directly, move forward within known constraints and state consequential assumptions.

## 2. Ground the direction

Read the [catalog](references/catalog.md) for new surfaces or a meaningful change in direction. Select resources that resolve a decision:

- Choose a main archetype for the shell and task sequence. Use a secondary only in a named region. Use domain guidance for vocabulary, decision data and trust.
- Use [visual references](references/visual-reference.md) to inspect an agreed route, viewport or state, extract a concrete relationship and record where it applies. Keep source evidence and inferred behavior distinct.
- Make a deliberate [art direction](references/visual-language.md#develop-a-graphic-design-direction) choice for an open brief. Name the typefaces and roles, color relationships, primary image or graphic, and what changes at the next section. Compare versions on the same content when requested.
- Decide [motion](references/dna-motion.md) as part of the composition. For an expressive page, design hover and focus feedback, a transition into the next section and any ambient detail as one system. Implement the relevant effects, provide a static equivalent and test the actual movement.
- For new work, derive the first composition from the task and its content before opening bundled examples. Identify one recognizable decision that belongs to this product, such as a playable rhythm grid, a distinctive illustration or an editorial crop that leaves room for the route. When building a collection, vary the underlying tasks, composition, type and interactions across projects.
- Use the [visual library](references/visual-library.md) or [working examples](examples/README.md) only to resolve a specific question. Leave their branding, layout and copy behind unless explicitly requested. Map the relevant principle to the product's [design system](references/design-system.md).

Record the important mapping from task and hierarchy to reference region, concrete treatment and responsive behavior.

## 3. Compare three visual concepts

With **`no_img`**, continue to the requested deliverable without loading [image direction](references/image-direction.md).

For a new or reimagined visual direction or requested visual exploration, follow [image direction](references/image-direction.md). By default generate **three separate images** of the same task, content, viewport and state. Present them together and recommend one. Honor direct implementation, settled direction, requested count and tool availability. Incorporate feedback by region, including combinations of A/B/C. Resolve any open choice that affects implementation before proceeding unless delegated. Stop here for exploration.

## 4. Implement, critique and verify

- Match the structure to the job. Keep frequent actions, deciding information and relevant recovery paths discoverable. Define what the interface says, allows and preserves in each important state.
- Give text and controls enough visual weight at actual size. With no established scale, start around 16–18 px for reading, 14–16 px for secondary information and 44–52 px of height for frequent actions. Adjust for the face, input method and density. Check the meaning of each edge, radius, stroke and accent against [visual language](references/visual-language.md).
- For [charts](references/charts.md), name the comparison, prioritize data over grid lines, label units and make exact values available by touch and keyboard. Recompute the plot for the available width.
- Preserve semantic reading order, keyboard and focus behavior, touch access, contrast and reduced motion. Decide what wraps, stacks or moves at narrow widths. Test real content and locale.
- Reuse or extend the [design system](references/design-system.md) for real consumers. Reconcile affected documentation with what ships. Treat system-wide migration as its own scope.
- Inspect the rendered result using [visual critique](references/visual-critique.md). Compare it with the brief, baseline and accepted references. Fix concrete mismatches in scope, render again under the same conditions and check for regressions. Stop when the evidence supports the agreed outcome.
- Use [implementation review](references/implementation-review.md) to exercise the primary task, recovery, interactions and motion on relevant devices and states. Recheck affected paths after fixes.

Report briefly what changed, which decisions mattered, what was verified and any material limits. Visual evidence supports appearance. Runtime checks support behavior. User research and measurements support claims about actual usage and outcomes.
