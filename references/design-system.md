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

## Controls as a family

Start with the controls the task needs. Put repeated visual or behavioral rules into the existing primitives. Use variables for shared spacing, type, state colors, divider, focus and motion. Define a local variant when geometry or behavior carries meaning. A container can be open, divided or enclosed depending on its role. A reader card, a panel and an interactive pad can share typography and spacing while keeping different edges and depths.

| Component | Design and verification |
| --- | --- |
| Button | Set primary and secondary roles. Compare default, hover, pressed, keyboard focus and disabled. Check loading or toggle feedback where the action has those states. |
| Selector | Keep the label, selected value and affordance visible. Style the native select's closed state as needed. Use a custom widget only when native behavior cannot meet a task requirement, and verify opening, selection, dismissal and keyboard return. |
| Range | Keep a labeled native range for a single continuous value when it fits. Design track, filled region, thumb, value and focus together. Verify keyboard increments, touch, bounds and contrast. Follow [WAI slider guidance](https://www.w3.org/WAI/ARIA/apg/patterns/slider/) when implementing custom behavior. |
| Icon | Reuse one family with consistent sizing, stroke, weight and optical alignment. Use a real vector or an existing icon component for play, pause and other actions. Use text where it clarifies intent and keep a programmatic name when the icon stands alone. |
| Card, panel and pad | Give each a reason for its boundary, fill or elevation. Use whitespace and dividers for groups that only need structure. Use clear geometry or state marks for surfaces that can be pressed. |

Capture a representative screen with these controls side by side and inspect them at normal size. Exercise the states in the browser using keyboard and touch where applicable. Review the shared visual decisions and confirm that each component remains recognizable by function. See [Spectrum design tokens](https://spectrum.adobe.com/foundations/design-data/design-tokens) and [GOV.UK component examples](https://design-system.service.gov.uk/components/).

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
