# Work with the product's design system

Read for meaningful implementation or refinement. A reference is an input to the system, not permission to replace it.

## Inspect the real source of truth

Find the current theme/tokens, component variants/states, typography, layout rules, icon family and documentation. If undocumented, repeated code and rendered patterns are an implicit system. Determine the canonical definitions before adding another token file.

Map each requested decision:
```text
Need → existing token/component → gap → smallest extension → affected usages
```
Example: “quiet glow” → existing accent/surface/border → hero-only lighting missing → local hero treatment using accent → landing hero only. Do not change every card's elevation.

## Reuse, extend, migrate

- **Reuse:** existing component fits; use its public API and states. Avoid CSS overrides that bypass it.
- **Extend:** a genuine missing variant/state; add it in the canonical layer with a concrete consumer. Distinguish semantic roles (danger, attention, selected) from raw colors.
- **Migrate:** explicit redesign/system request; identify changed tokens/components and affected surfaces. Keep coherent intermediate behavior; no silent global reskin during a local request.

New product: derive a small working system from chosen content and direction. Define only used roles: canvas/surface/text/muted/accent/border/focus, type roles, spacing relationships and component states. When movement is implemented, add shared feedback/entry timing and easing in the canonical layer; keep scene-specific ambient behavior local. Document triggers, touch/keyboard equivalents, pause and reduced-motion variants with the component. CSS variables, framework themes or existing mechanisms are preferable to duplicated literals. No new library or font family when the existing one works.

## Component contract

For changed components, capture purpose, variants, actual states, keyboard and focus behavior, accessible name, narrow-screen behavior and content limits. Specify focus entry/return for overlays, feedback for asynchronous actions and recovery when they affect the component. Use links for navigation and buttons for actions. Pair state colors with meaningful text or another perceivable cue. Test text and controls on their rendered surfaces in supported themes.

For tokens, preserve names, units and terminology where possible. A new role needs a consumer and a rationale. A global change requires a check of affected surfaces and themes. Review the component in context with its real content and states using [implementation review](implementation-review.md).

## Reconcile documentation with implementation

Update affected sections of an existing system document in each implementation iteration; include only actual changes and short rationale. Preserve its language and structure. No changelog entry for unchanged rules; no invented states.

If a document is requested, follow project placement; absent convention, use `docs/design-system.md`. Keep it in product/user language. Without a request, do not create a speculative documentation package or impose another approval question; use canonical code tokens and report meaningful documentation gaps briefly.

A compact record:
```text
Principle and audience need
Implemented tokens/roles and canonical file
Changed components: variants, states, responsive/content constraints
Actual consumers and verification
```

Compare the [ordering controls](../examples/fornalha/styles.css) with [sensor readings](../examples/broto/styles.css). Each uses the geometry, type and contrast suited to its own task.
