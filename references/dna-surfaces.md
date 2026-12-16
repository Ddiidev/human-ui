# Surface DNA

Choose only a capsule and its owned region; retain existing theme tokens. Inspect actual contrast before accepting transparency, texture or light.

| Capsule | Concrete mechanism / placement | Boundaries and fallback |
| --- | --- | --- |
| `warm-paper` | Warm canvas, opaque reading surface, quiet dividers. Type and captions supply tactility. | Optional low-contrast texture outside small text; never obligatory grain/sepia/irregular corners. |
| `liquid-glass` | Local translucent control over meaningful changing imagery; backdrop blur, quiet edge highlight, crisp labels. | No stacking glass; provide opaque fallback where contrast or browser support fails. Empty flat backgrounds give glass no job. |
| `neo-brutal` | High-contrast block, visible border, solid offset shadow; pressed state reduces offset. | Use for a deliberate brand gesture, not all content. Keep input/focus recognizable; no mandatory chaos. |
| `atmospheric-depth` | Tonal field, image/environmental color or broad light behind one focal region. Opaque foreground. | No generic unrelated blobs, glowing body text or compulsory animation. Flat fallback retains hierarchy. |

For “minimal + glow”, start with [visual-language](visual-language.md), not glass. Light does not imply translucency. Use one dominant surface; a second can own a bounded control region.

Implementation sketch, adapt to the system:
```css
.scene { background: var(--canvas); }
.scene-control { background: var(--surface); border: 1px solid var(--border); }
@supports (backdrop-filter: blur(12px)) {
  .scene-control[data-glass] {
    background: color-mix(in srgb, var(--surface) 90%, transparent);
    backdrop-filter: blur(12px);
  }
}
```
This is a mechanism, not a contrast guarantee. Verify light/dark imagery, focus and fallback. Inspect the image, overlay and text separately in [Cume](../examples/cume/index.html).
