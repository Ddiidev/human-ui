# Visual reference workflow

Use this guide when a supplied screenshot, site, video frame or other visual reference informs a design. Extract reusable relationships and record the permitted scope for brand, assets and reproduction.

## Extract before interpreting

Record observations and design decisions in the brief.

```text
Source / route / viewport / capture date:
Provenance: supplied | inspected locally | public URL | generated concept
Rights and limits: assets, logo, copy, data and brand elements we may reuse:
Shell: navigation, columns, container, alignment lines, reading order:
Priority: focal point, primary action, supporting evidence:
Type: display/body/metadata roles, measure, scale and contrast:
Surface: background, borders, depth, image treatment and light:
States: default, loading, empty, error, success, permission and focus:
Responsive clues: what stays, stacks, scrolls or changes priority:
Observed / inferred / proposed:
```

Capture the relationships that make the screen work. Record dimensions when visible or measured. Label inferred behavior and inspect it in a live interface when relevant.

## Choose the view that answers the question

- **Full page** checks shell, hierarchy, pacing and section ownership.
- **Comparison crop/detail** checks one region such as a card, form, hero or data row. Keep the crop labelled and retain enough context to identify its role.
- **State or interaction** shows a real or explicitly proposed state, such as validation, focus, expanded content or a paused animation. Verify behavior separately in the live interface.
- **Narrow adaptation** shows how the same task works at a mobile or constrained width. Reflow the content and preserve decision data, task priority and recovery paths.

Use the smallest set of views that resolves the design decision. Link the inspected route or local HTML when available.

## Three-mode comparison

Use [image direction](image-direction.md) when generating three concept images. Anchor all three to the same inspected reference and constraints. A reference may include multiple supporting views, such as a detail crop and a narrow screenshot. The concept set uses a common framing and state so visible differences answer the design question.

Compare task clarity, reference fidelity, product fit, accessibility risk and implementation cost. Ask about the single meaningful tradeoff that remains if the choice is open. Record [combined traits](image-direction.md#combine-feedback-without-restarting) by region. Skip this whole comparison with `no_img`.

## Provenance and limits

Keep a source filename or URL, route, known viewport, capture date and inspection status where available. Identify supplied, locally rendered, public or generated material. Verify usage rights for logos, photography, fonts and copy intended to ship. Use fictional data in examples and label generated images as visual concepts. Re-inspect historical references if the current decision depends on their appearance or fidelity.

## Map references to the product

Translate the reference into decisions about which information appears together, what the user compares, where the action sits, which state is visible and how the layout reflows. Reuse existing tokens and components first. Choose visual treatments that support the task and fit the product's identity.
