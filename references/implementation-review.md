# Implementation review

Use after implementation or to inspect an existing product. Select checks from the affected behavior, supported environments and failure cost. In review mode use read-only inspection or isolated fixtures. Leave product files and live records unchanged.

Pair [visual critique](visual-critique.md) with the behavior checks below. Revisit the same route, viewport and state after each scoped correction. Triage defects by their effect on the task and distinguish missing evidence from observed failures.

## Render and interaction

- Open the actual target route at supported viewports and near meaningful breakpoints. Verify the order, wrapping and overflow of real content. Check sticky regions and safe areas where they can obscure content, focus or controls.
- Exercise the main task and a meaningful recovery. Trigger reachable states affected by the change, including pending saves, empty results, permission failures and interruptions. Check back, cancel, retry and restoration of input or position where relevant.
- Check keyboard, pointer and touch equivalents, as well as focus visibility and restoration. Verify accessible names, roles and values for changed controls. Test notifications and errors with the available accessibility tools. Exercise critical announcements with a screen reader when relevant and available.
- Check long labels, missing media and supported locales. Test text resizing and relevant reflow, including a 320 CSS pixel width for vertically scrolling WCAG reflow checks, with exceptions for intrinsically two-dimensional content. Inspect orientation and right-to-left layouts when in scope.

## Motion and media

- Trigger promised interactions and scroll effects. Confirm timing, pause controls and applicable static fallbacks.
- Enable reduced motion and verify that meaning and task completion remain intact.
- For [screen and page transitions](navigation-motion.md), use real links or controls and inspect a running animation. Repeat Back and Forward, check focus and scroll context, and exercise direct links and the immediate fallback.
- Check image dimensions, meaningful crops, alt text, loading priority and responsive sources. Reserve image space and inspect layout shift.

## Performance and evidence

- For changes affecting load or responsiveness, review font fallback, image weight and interaction on a representative constrained device or throttled profile. Use lab runs to diagnose Core Web Vitals risks. Use field data for claims about actual users.
- Check progressive enhancement and partial-failure behavior where the product supports them.
- Record route, viewport, browser, state, evidence and material limits. Scope conclusions to what the checks establish.

Primary references for semantics, reflow and loading include [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [ARIA APG](https://www.w3.org/WAI/ARIA/apg/patterns/), [Reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html), [Core Web Vitals](https://web.dev/articles/vitals) and [Responsive images](https://web.dev/learn/design/responsive-images).
