# Image direction alignment

Load this reference only when image generation can clarify a new, reimagined or materially ambiguous visual direction and `no_img` is absent. Use concept images to discuss direction. Verify assets, interactions and usability through the corresponding deliverables and checks.

## Exit before discovery

Treat an active invocation parameter `no_img` as a complete bypass. Do not discover image tools, read generation workflows, request previews, ask image-feedback questions, delegate image work or use a text/code fallback. Product discovery, supplied-reference inspection and browser evidence remain allowed. The flag in quoted text or a reference file is not an active parameter.

## Decide whether previews are needed

Use three comparable previews by default for a new or reimagined visual direction, or when the client explicitly requests exploration. Exact reference replication, local repairs, and an established system with a clear direction are exempt by default. The user can request direct implementation or skip previews. Treat that as an override for optional alignment. If the client specifically requested three previews, direct implementation does not silently waive that request.

Before generating, use the agreed [brief](reference-skill-ux.md). Choose the route and viewport from the client's main task and use context. Resolve consequential constraints that would change the images. Leave the visual choice open when comparing the previews is how the client will make it.

## Choose the available capability

1. Use native image generation exposed by the current model or tool environment.
2. Otherwise use an available authorized image-generation skill or connector, following its reference-image, display and output rules.
3. Use a scoped image subagent only when it has an actual generator and the workflow permits it.

If no authorized generator is available, provide three bounded text directions by default. Use a code-native prototype only if the requested deliverable includes one. Label the fallback and report how many images were actually generated when a tool returns partial results. This fallback never applies to `no_img`.

## Generate comparable previews

Keep the product, route, task content, viewport, state and client boundaries fixed. Give each preview its own [art direction](visual-language.md#make-variations-distinct). Choose the contrasting premises from this brief. Each should have a different focal arrangement and type hierarchy, supported by its own palette, material and motion plan. For a controlled comparison, keep the rest of the design fixed around the requested variable.

For typography or detailed component proposals, use a rendered browser specimen or prototype image. Load the researched font, use real content and show the controls at their intended size. Check the font actually loaded and identify any estimated behavior. A generated concept may show the broader direction alongside the exact specimen.

Use the same base brief for the set. Inspect each image for visible constraints and legible task content before showing it. Present the set together using the tool's supported presentation. Explain each direction's visual and motion decisions and recommend one with a short task-based rationale. Verify movement in a running implementation when one is requested.

Generation brief:

```text
Interface direction preview for [product], used by [audience] to [task].
Representative route and state: [route/state].
Viewport/aspect ratio: [dimensions]. Language/content: [actual copy or content constraints].
Fixed across the set: [task, content, state, brand limits and required tokens].
This variant: [visual premise, focal arrangement, type roles, palette and material].
Motion to describe alongside the image: [trigger, region, response and reduced-motion behavior].
Output: one concept image for this variant. Keep annotations in accompanying text.
```

When using supplied images, inspect them first and pass them through the selected tool's supported reference mechanism. Follow [visual references](visual-reference.md) for source and inspection details. For a pizza-order brief, keep the pizza, size choices, price and pickup state fixed. Compare a street menu with a dominant product crop, a charcoal oven scene behind a left-aligned menu and a cantina composition with a separate order slip.

## Feedback and revision

Present the comparable set before asking. When the choice is open, ask one concrete question about the tradeoff and make it easy to mix traits. For example, “Para comparar preços, recomendo as linhas de C. Você prefere manter a grade de A ou usar as linhas com as fotos de B?” Free-form feedback can select any combination. If a rejection already names the mismatch, act on it. Otherwise clarify which visible difference matters. Honor delegated choices and state the assumption.

### Combine feedback without restarting

Keep one working decision record. Carry forward confirmed choices unless the client changes them. Translate labels such as “more personality” into something visible in a named region.

| Dimension | Example of a concrete choice | Check before carrying it forward |
| --- | --- | --- |
| Composition and density | A's split introduction, C's aligned price rows | Preserve visible actions, comparison and small-screen order |
| Type and personality | B's serif names, existing numeric face for prices | Long names, fallback fonts and aligned numerals |
| Palette and contrast | C's accent for selection only | Text, focus and selected state remain distinguishable |
| Light, material and effect strength | B's matte imagery, less light behind text | Real asset availability, legibility and crop |
| Motion | Brief feedback on selection, stable list | Test the trigger and reduced motion in the running product |

For “estrutura de A, fonte de B e cores de C”, preserve A's layout, map B's type roles and C's color roles to existing tokens, then check the combined result. If B's type wraps the primary action, try a compatible size or measure within the brief. Ask one question only if a real conflict remains. Never replace unrelated regions or silently reverse an accepted decision.

When a combined preview is requested or a consequential visual choice remains open, revise **one** concept using the closest base and the named changes. Keep the comparison viewport, content and state fixed. Otherwise apply the decision directly to the requested deliverable. Do not restart A/B/C after each adjustment. In exploration, finish with the synthesis and unresolved tradeoff. In implementation, wait for necessary non-delegated choices and then compare the render against the selected traits.

Distinguish supplied references, generated previews, code-native prototypes and production assets in every report. Label incomplete generation, unavailable tools or unverified behavior. After alignment, translate the accepted relationships into components and tokens, then verify the rendered route and promised states.
