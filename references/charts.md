# Make the chart answer a question

Start with one sentence the user should be able to verify, such as “The last soil reading is below the target” or “Only the 18h screening has 20 seats left.” Name the series, time window, unit and comparison. Use a number or table alone when shape adds no information.

## Pick an encoding that preserves the data

| Question | Start with | Check |
| --- | --- | --- |
| Which option can fit the group? | Aligned horizontal bars with direct values and a zero baseline | Preserve one scale, category order and readable long labels. State capacity separately. |
| When did it cross the target? | Time series with a labeled band or threshold and a visible selected point | Scale by elapsed time. Break lines at missing intervals. Distinguish measured samples from estimates. |
| How does altitude vary over distance? | A profile with distance on the horizontal axis | Preserve distance spacing, show the vertical extent and identify interpolation. Label a nonzero baseline clearly. |
| Which groups explain the total? | Sorted bars or accurately sized segments with counts | State the denominator, verify the sum and keep small categories readable. |
| What is the exact record? | A table with aligned numbers, units and row names | Keep a text equivalent accessible for charts with interactive inspection. |

## Compose and test

- Give the signal enough area. Start with the label widths and the extremes of the data. Reserve room for the first and last tick, negative values, the longest locale and a focused marker.
- For a prominent chart, try a 3–4 CSS pixel line, clearly visible points on selection and 14–16 pixel labels. Tune for output size and density. Keep grid lines quiet, primary data distinct and the threshold identifiable without relying on hue. Use fill only where it conveys a range or silhouette.
- Use honest geometry. Do not smooth away peaks, extrapolate through gaps or use stroke width to disguise small changes. Identify a scale break, stale window, missing baseline or partial period.
- On narrow screens, recompute tick spacing, simplify secondary marks or isolate scrolling to the plot. Preserve the units and endpoints. Avoid shrinking an entire desktop SVG, text included.
- Make the selected time, exact value and unit visible outside the pointer target. Support touch and keyboard inspection, announce the value and provide a text summary or table. Keep comparison context stable when a series changes.
- Verify the plotted first, middle and last values against the source. Try a flat series, missing data, one point, large magnitudes and a narrow viewport as the product allows. Recheck labels after filtering, resizing and zooming.

Inspect the [humidity history](../examples/broto/index.html), [trail profile](../examples/cume/perfil.html) and [seat comparison](../examples/index.html#laboratorio) for these three different questions. The examples use fictional data. Keep operational data and product constraints authoritative.
