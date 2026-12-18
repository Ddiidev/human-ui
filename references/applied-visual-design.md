# Color, composition and typography in context

Use the page's purpose and actual content to sketch a visual system. Make the most important action or evidence recognizable at normal zoom before adding detail.

## Build color relationships around roles

Choose the ground, ink and most prominent action first. Derive supporting surfaces and states by changing perceived lightness and chroma. Use hue relationships as starting points, then check each functional foreground and background pair. With OKLCH, adjust lightness, chroma and hue separately. Check colors in the actual output gamut and contrast on rendered pairs. Use a second cue such as a mark, stroke, label or position for state. See [Material color roles](https://m3.material.io/styles/color/the-color-system/), [OKLCH](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch) and [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

| Relationship | Example | What to check |
| --- | --- | --- |
| Tonal base | An operations table with near white canvas, a slightly darker header, ink for values and one chromatic action. | Grouping remains clear in grayscale. The focus indicator stands out on each adjacent surface. |
| Analogous | A workshop with ivory paper, ochre pads and clay accents. Dark ink binds the screen. | Keep close hues from blending by varying lightness. Mark the selected pad with shape or inset detail. |
| Complementary accents | A cool slate console with amber transport, quiet gray pads and labels in light ink. | Reserve the strongest contrast for transport and current position. Compare selected, playing, focused and disabled states side by side. |

Choose hues from the brand, subject or content. Use violet, blue, neon, glow or gradients when the brief gives them a specific role. Treat saturation as a limited signal in a dense tool. Reserve status colors for actual states and check that state recognition survives without the color.

## Compose from relationships

1. Establish reading and action order using hierarchy, scale and position. Mark where the eye should land first and what it should find next.
2. Group controls by what they act on. Use proximity and alignment first, then use a divider, boundary or shaded surface when it conveys a change of scope or interaction.
3. Repeat the rhythm of spacing and align labels, readouts and controls to common axes. Use contrast in scale, weight or shape to distinguish roles. Check the balance of visual weight across the page, including whitespace and the focal image.
4. Sketch the narrow layout using the same task order. Check the first screen, the longest content, and the moment the main decision is made.

For a sequencer, align the track labels and pads to the beat columns. Keep the tempo value, range and playback transport close enough to read as one operation. Distinguish the editable pads from the enclosure and the readout. For a pricing page, align prices and plan attributes across plans and keep billing terms near the decision. Use the [NN/g visual design principles](https://www.nngroup.com/articles/principles-visual-design/) to diagnose the relationship that needs work.

## Research and render type before adoption

- Look up the official foundry, project or distributor specimen and the applicable web license every time you propose a family. Record the source, supported script and glyphs, available weights or axes, and loading and fallback approach. If lookup is unavailable, label the candidate unverified and keep the current font until it can be assessed.
- Assign roles for titles, reading text, labels and data. Try one complete family or a pairing with a reason for each role. Compare actual sizes, glyph widths, apertures, x-height, accents, numerals and legibility in motion or dense controls.
- Render the actual font and content in a screen image for approval. Compare the same heading, labels, values and responsive state. Confirm that the candidate font loaded. Generated concepts can show the intended style alongside a browser specimen rendered with the exact typeface. Follow the approval and `no_img` rules in [Human UI](../SKILL.md).
- For example, compare Newsreader with Source Sans 3 on a workshop title, “Baião aberto”, “Desfazer” and “104 BPM”. The serif anchors the title and the sans serves the controls. For a denser tool, test Plex Sans throughout, with tabular numerals for changing readouts. These are examples of roles to test against the brief. See [Newsreader](https://github.com/productiontype/Newsreader), [Source Sans 3](https://github.com/adobe-fonts/source-sans) and [IBM Plex](https://www.ibm.com/design/language/typography/typeface/).

## Practices from other skills

- [Anthropic frontend-design](https://github.com/anthropics/skills/blob/main/skills/frontend-design/SKILL.md) asks for an intentional aesthetic grounded in purpose and audience. Record the premise, then express it in the controls and reading hierarchy.
- [Impeccable](https://github.com/pbakaus/impeccable) separates critique and audit from visual polish and implementation. Inspect the actual page and identify which choices cause the mismatch.
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) organizes pattern, palette and type research by product type. Use that research to compare candidates against the current task, content and brand before implementing.
