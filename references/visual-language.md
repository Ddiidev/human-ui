# Translate visual language into decisions

Use for an aesthetic brief or unresolved visual direction. Resolve structure before effects. Existing tokens and a supplied reference outrank suggested ranges below.

## Read the sentence in layers

| Layer | Extract | Make concrete |
| --- | --- | --- |
| Product/task | What is being read, compared, created or completed? | Content priority and main action |
| Structure | Minimal, dense, editorial, immersive | Grouping, reading measure, navigation and pacing |
| Tone | Calm, welcoming, precise, raw | Copy, type roles, contrast and geometry |
| Surface/light | Paper, glow, glass, gradient, modern background | Location, color source, intensity and boundaries |
| Motion | Quiet, dynamic, physical, cinematic | Trigger + response + region + timing + reduced/touch fallback; distinguish feedback, scroll and ambient layers |

“Modern” alone gives no palette, font or layout. Infer from product evidence; clarify only if alternatives materially change direction. Reference extraction: identify column proportions, alignment, focal point, type hierarchy, spacing cadence and surface layers. Preserve those relationships before matching decorative details.

## Give the product a recognizable voice

Start with a detail the product can own. A sound editor can arrange percussion in playable rows. A trail guide can use the sight line of a ridge to frame the route name. Test the composition without the logo. If it still feels interchangeable, reconsider the subject, copy, type and decision sequence before adding effects.

- **Type.** Compare x-height, width, weight and numerals in the actual language. Pair a distinctive title treatment with readable working text. Try 16–18 px body, 14–16 px useful metadata and a stronger 16–18 px action label when starting without tokens. Use relative units so text can grow. Test accents, long names, small phones and increased text size.
- **Controls.** Give frequent actions a clear fill, outline or physical edge and room for a relaxed tap. Start near 44–52 px high with substantial padding. For dense instruments, preserve separation, keyboard operation and an unmistakable active state. Test the whole hit area.
- **Shape.** Let geometry follow use. Flush edges help tiles join. A wider radius can separate a control from the canvas. Vary the silhouette of the subject and its tools before adding another outline. Avoid reducing every surface to the same delicate rectangle or pill.
- **Presence.** Judge at normal zoom. A huge slogan over tiny text, pale strokes and low contrast rarely communicates craft. Keep the primary object or decision visible early and concentrate detail there. Respect product constraints and exact reference requests.

## Develop a graphic design direction

When asked for a designer's treatment or distinct versions, start with the subject, medium, message and intended reading distance. Use a few concrete choices together. Keep existing brand constraints and the actual task intact.

1. **Composition.** Choose what should register from a distance. Sketch the relationship between title, image, negative space and action. Decide how the mobile crop keeps the same idea.
2. **Color.** Assign colors to paper or ground, ink, interactive focus and supporting illustration. Specify values when useful. Check text contrast on the brightest and darkest parts of moving backgrounds.
3. **Type.** Name the display face, reading face and useful fallbacks. Verify font availability, accent marks, line endings and spacing with real copy. A condensed wordmark and a long paragraph need different measures.
4. **Material.** Build a recognizable graphic, texture, crop or light treatment from the subject. Verify that it still works at thumbnail scale. Keep controls legible over it.
5. **Sequence.** Decide how the transition into the next section follows the art direction. Try a printed sheet sliding into place, a photo moving within its frame or a luminous shape changing scale. Check intermediate scroll positions and a motion-free version.

## Make variations distinct

Give each direction a visual premise drawn from the subject. Keep the task, content, data, brand constraints and representative state shared. Compare the results side by side at the same viewport and scale.

| Decision | Specify for each direction |
| --- | --- |
| Composition | Focal point, grouping, alignment and relationship between content, media and action. Decide how those relationships reflow on a narrow screen. |
| Typography | Display and reading faces, roles, weights, scale and fallbacks. When a brand fixes the families, give each direction a distinct hierarchy, measure and rhythm within those faces. |
| Palette and material | Color roles for ground, text, actions and state, plus a graphic, crop or surface treatment that belongs to the subject. |
| Motion | A signature movement that follows the composition. Name the trigger, region, response, timing and reduced-motion behavior. Choose the relevant layer, such as control feedback in an instrument or a scroll reveal in a story. Apply the [motion guidance](dna-motion.md) to any ambient effects. |

Compare without the option names and with color muted. Each pair should still have a recognizably different composition and type hierarchy. Review their actual motion separately at the same point in the task. If two directions read alike, revise their visual premise, grouping or movement before showing the set. If the request is a controlled comparison of one trait, hold the other decisions steady.

Share a short rationale or a visual guide when the deliverable calls for comparison. If variants run in the same interface, share content and behavior where possible. Keep the user's selection or work in progress when they switch. When a layout changes the spatial meaning of a control, align its interaction with the new arrangement.

After defining your own premise, use the [visual library](visual-library.md#compare-the-same-task-across-directions) to check specific decisions. Dobra gives one fair the cadence of a folding poster, a photo essay or an opening light field. Broto changes the encoding from a curve to hourly bars with the same exact readings. Batuque rotates the time axis and remaps the arrow keys while keeping the edited beat.

## Worked brief: minimalist + subtle glow + modern background

**Interpretation:** short navigation; one clear promise/action; a useful product preview; quiet utility regions. Brightness accents the focal product or primary action, not every component.

A starting recipe for a new software landing page:
- Content width roughly 64–76rem; text measure 38–60ch; mobile edge spacing 1–1.5rem. Adapt to content and existing grid.
- Hero: text and concrete product evidence; stack on narrow screens. Background can be a near-flat tonal field plus one broad radial light behind the preview.
- Use the brand accent as the light source; start around 6–14% opacity and assess the render. Keep text and form surfaces opaque; no glowing body copy.
- Use spacing and alignment for hierarchy. One local edge highlight can separate the preview; lower sections return to ordinary surfaces.
- Minimalism limits competing signals, not all movement. For a dynamic presentation, use short hover/focus feedback, one-time section entries and slow localized background drift. Keep utility/reading regions stable; map the concrete triggers and ranges with [motion](dna-motion.md).

Example CSS mechanism, **not a required theme**:

```css
.hero {
  background: radial-gradient(ellipse at 78% 40%,
    color-mix(in srgb, var(--accent) 12%, transparent), transparent 58%),
    var(--canvas);
}
.preview { border: 1px solid var(--border); background: var(--surface); }
```

A dark brand can use the same hierarchy with different tokens. A medical booking form can keep a subtle background light outside an opaque, legible task panel. A dense operations page can localize the treatment to its overview, leaving rows calm.

For a new or reimagined direction, use [image direction](image-direction.md) to compare three concepts when allowed. Act on concrete feedback immediately. Clarify only the unresolved relationship if the rejection leaves a consequential choice open.

## Other translations

- **Premium:** precise type/alignment, deliberate spacing, strong content evidence; neither beige nor sparse by default.
- **Friendly:** clear language and forgiving recovery; rounded geometry optional.
- **Technical:** stable units, rows, meaningful density; monospace for identifiers, not all copy.
- **Editorial:** distinct display/body/metadata roles and section cadence; not mandatory serif or paper texture.
- **Cinematic:** a focal scene with stable legible controls; no automatic fullscreen media or scroll hijacking.
- **Bold/raw:** a coherent base with one deliberate contrast or construction gesture; not arbitrary chaos.

## Use trend signals with product fit

Trends suggest treatments, not product structures or universal palettes. Canva's [2026 trend report](https://www.canva.com/newsroom/news/design-trends-2026/) highlights tactile material, imperfect collage and authored annotation; use those cues when material history or curation helps people judge a physical object. Figma's [web design trends](https://www.figma.com/resource-library/web-design-trends/) covers expressive type, saturated color, motion and neo-brutalist construction; use them for a strong event or creative identity while keeping time, place, price and access scannable. Remove any trend layer that weakens the task or makes the UI interchangeable.

## Avoid interchangeable output

Ask: could this screen serve an unrelated product after replacing its logo? If yes, add product-specific relationships, vocabulary and evidence. Repeated cards, centered slogans, gradient text, giant pills and icon grids are not prohibited individually; require a reason for each. Do not invent social proof or decorative charts to fill space.

Use [before and after comparisons](generic-patterns.md) to diagnose a specific issue. Choose a [visual example](visual-library.md) by the relationship it demonstrates and [inspect the render](visual-critique.md) before keeping the treatment.
