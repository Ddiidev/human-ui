# Motion: behavior, progression, atmosphere

Motion is part of the interface direction. Decide it explicitly; do not interpret “minimal” as “static” or “modern effects” as a still gradient. Preserve the existing product's movement language. An explicit dynamic request needs observable behavior.

## Select by product and intent

| Context | Interaction | Scroll | Background |
| --- | --- | --- | --- |
| Operational workspace, finance or long reading | Fast selection/action feedback; stable text and rows | Native scrolling; optional chapter indicator | Usually still; an explicit request can add a faint field tied directly to user scroll |
| Calm/minimal software presentation | Border/light response; button arrow moves 2–4px; focus equivalent | Section enters once, 8–16px + opacity, 350–550ms | One or two broad accent light fields drift 20–50px over 12–24s when atmosphere is requested |
| Expressive AI/creative product | Local pointer spotlight or bounded media response; ordinary controls stay precise | Product scene progresses with the story; stagger at most 2–4 related items, 60–100ms apart | Slow field/orbit/grid within the scene; readable opaque surfaces |
| Cinematic/media experience | Controls remain immediate | Crop/chapter continuity; longer scenes only for actual narrative | Scene-owned movement with playback/pause; no scroll hijacking |

These are starting ranges, not presets. Brand, reference and explicit direction win. A dashboard does not inherit a landing page's orb background. Motion should express an action, spatial relationship or atmosphere; avoid unrelated particle clouds, fake AI processing and typewriter text that delays reading.

Bring a recommendation into the [client interview](reference-skill-ux.md#propose-motion-during-the-interview) after identifying the task and main regions. Suggest entry once for a meaningful reveal, scroll-linked progress for orientation, and a local ambient effect when atmosphere matters. Keep reading and high-frequency controls stable. For navigation between views, use the [screen and page transition recipes](navigation-motion.md).

## Make the behavior contract concrete

```text
Region / purpose:
Trigger: hover + focus | viewport entry | pointer | ambient
Response: property, direction/distance, duration/easing, once or repeat
Touch/keyboard equivalent:
Reduced-motion / no-JS / pause behavior:
Canonical token/component and runtime check:
```

Example — ordering a pizza. Keep the total next to the quantity control and update it immediately. A short pressed state reinforces a tap. The text and control states still communicate the complete result with motion disabled. Inspect [Fornalha](../examples/fornalha/index.html).

## Implementation recipes

- **Feedback:** CSS transitions on the actual interactive target; pair hover with `:focus-visible`/`:focus-within`, plus a short pressed state. Do not imply that a decorative container is clickable.
- **Scroll entry:** use the project's observer/motion library or `IntersectionObserver`; arm only below-fold regions after successful initialization, reveal once and unobserve. Content starts visible. Fragment targets and focused descendants must become visible immediately. Never require scrolling to unlock an action.
- **Scroll-driven CSS.** Use `view()` when an element's progress through a scrollport drives the effect. Use `scroll()` when the scroll position drives it, such as a reading indicator or a local change in background light. Declare `animation-timeline` after any `animation` shorthand. Gate support, keep content visible in the plain layout, and disable nonessential travel for reduced motion. [CSSWG Scroll-driven Animations draft](https://www.w3.org/TR/scroll-animations-1/) and [Chrome scroll-driven examples](https://developer.chrome.com/docs/css-ui/scroll-driven-animations).
- **Ambient field:** local `aria-hidden`, noninteractive layers animated with transform/opacity; bound their size and clip their region. Pause when the region is offscreen or document is hidden. Provide a visible keyboard-accessible pause when persistent autoplay runs alongside content; reduced motion alone is not a pause control.
- **Pointer light:** only fine pointers supporting hover; throttle DOM writes to `requestAnimationFrame`, clear on leave/pause, avoid whole-page tilt/cursor replacement. No perpetual JS frame loop for a CSS effect.
- **Timing:** shared tokens for feedback/entry/easing; individual ambient timing belongs to its scene. Animate transform/opacity where suitable, avoid layout movement and repeated large blur/shadow animation. Do not add an animation dependency when existing tools or a small native script suffice.

```css
.action { transition: transform var(--motion-feedback) var(--motion-ease); }
@media (hover: hover) and (pointer: fine) {
  .action:hover { transform: translateY(-2px); }
}
.action:focus-visible { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .action { transition: none; transform: none; }
  .ambient, [data-reveal] { animation: none; opacity: 1; transform: none; }
}
```

Scope these rules to changed components. Animation must not create overflow, unstable reading, flashing, permanently invisible content or hidden focus. Preserve useful feedback when expressive travel is disabled.

## Examples to inspect in motion

- In the [collection](../examples/index.html), compare the pale edge light, rotating linework, hover and keyboard response, native anchor scrolling and one-time entries. Pause effects and check that the background stops while navigation remains available. Preserve native wheel, keyboard and touch behavior.
- In [Dobra](../examples/dobra/index.html), switch between three versions of the same event. Scroll from the cover to the program. The paper, image crop and light field each move differently. Inspect the instruction panel, program and action at the start, middle and end, including short screens. [Compare the decisions](visual-library.md#one-event-three-directions).

## Verify behavior, not animation declarations

Check actual start/mid/end states: new section on scroll, hover/focus/press, pointer leave, pause/resume, offscreen/hidden pause, touch widths, reduced motion and no-JS. A screenshot proves one appearance; it does not prove movement. Record observed runtime transitions and remaining limits.

Sources: [W3C pause/stop/hide](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide), [MDN reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion), [MDN IntersectionObserver](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API).
