# Critique the rendered interface

Use for a review or after implementing a visible change. Scale the inspection to the changed region and the consequences of getting it wrong. A local repair can need just one crop in context and a narrow-width check.

## Establish a comparable view

Start with the task and the evidence that would demonstrate completion. For an existing surface, inspect the baseline before changing it when available. Compare the actual render with the brief, accepted traits and supplied reference at the same route, viewport, zoom, content, theme and state. Let fonts and assets settle. Inspect the first viewport, then the relevant region in context. Repeat at a width where the composition changes.

Use local screenshots or direct visual inspection, including with `no_img`. Avoid capturing private data. If only a screenshot is available, state which behavior and responsive assumptions remain untested. If only code is available, label findings as code-based and skip claims about final appearance.

## Read the screen twice

First identify what draws attention, what the person can do next and what evidence supports that choice. Compare those observations to the intended task. This is a design assessment, never a measurement of actual eye movements.

Then inspect the relevant relationships.

| Question | Evidence to look for | Smallest useful intervention |
| --- | --- | --- |
| What competes with the main decision? | A decorative metric outweighs an overdue item or the action is visually detached from its target | Demote the distraction or bring the target, consequence and action together |
| Does spacing express meaning? | A value is closer to the next label than its own, or equal gaps hide groups | Adjust the inner and outer gaps, align shared edges and recheck wrapping |
| Is the type doing distinct jobs? | Long names collide with prices, captions mimic buttons or the brand voice disappears | Inspect actual font loading, weight, measure, line breaks and numeral alignment |
| Do the controls belong to the same system? | The range resembles a browser default, icons have different weights or buttons and panels share the same silhouette | Compare the selector arrow, track and thumb, action icons, focus and state cues in context. Trace repeated decisions back to the [component definitions](design-system.md#controls-as-a-family) |
| Does color convey priority? | Every surface glows or the accent competes with selection and focus | Mark the role of each color. Compare the screen in grayscale, then check contrast on the real surfaces and verify that selected states have a second cue |
| Does the screen feel finished and specific? | Unexplained blank areas, placeholder copy, inconsistent edges, generic icons or decorative duplication | Use the product's real data and vocabulary. Compare [concrete alternatives](generic-patterns.md) |
| Can I read and operate this at normal size? | The heading shouts over fine type, the main action is a hairline box or labels fit only in a zoomed screenshot | Inspect computed sizes, actual weight, contrast and hit areas. Regroup content before shrinking it |
| Would this work unchanged with another logo? | A template introduction pushes the actual instrument out of view, or the same box frames every object | Surface the strongest product evidence first. Give the work area, actions and reading surfaces distinct roles |
| Can I name the result of the [chart](charts.md)? | Unlabeled curves, faint marks or overlapping ticks conceal the decision | Restore a scale, direct units and selected value. Read the first, last and extreme samples back against the data |
| Does the chosen direction survive implementation? | The accepted crop, palette roles, light source or hierarchy changed between concept and render | Compare one region at a time and restore the accepted relationship within system constraints |
| What fails at another width or state? | A sticky action covers errors, a missing photo breaks alignment, or focus disappears on return | Reflow or reserve space and exercise the affected state |

## Decide, correct and stop

Rank findings by impact. Lead with blocked tasks, hidden consequences or lost context, then avoidable friction, then optional polish. For each actionable finding give location and state, observed evidence, likely consequence, a bounded correction and a way to verify it. Separate preference from defects. Report a clean result when supported.

Example — “Na lista a 390 px, o preço cai abaixo da foto seguinte. A associação com a peça fica ambígua. Agrupe preço e nome na mesma linha de produto e confira o maior nome a 320 e 390 px.”

- **Review only.** Return the findings and evidence limits. Do not change the product or generate alternatives.
- **Implementation.** Address the highest-impact concrete mismatch in scope. Render the same view again, compare it with the previous result, then check adjacent widths, states and [interactions](implementation-review.md). Keep improvements that solve the issue without regressions. Undo only your own unsuccessful experiment.
- **Stop** when the task and agreed visual relationships hold, only optional tastes remain, or progress requires missing evidence or a conflicting client decision. Report the specific limit. Do not keep restyling a settled direction or force a revision to satisfy a quota.
