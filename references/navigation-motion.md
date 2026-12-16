# Screen and page transitions

Use this guide when movement can clarify navigation. Connect the transition to a known task, such as opening an item's details, moving through a guided flow, or returning to a list with its context intact. Keep feedback immediate on frequently repeated actions.

## Choose the transition from the relationship

- **List to detail.** Carry the selected item's image or another stable identifier into its detail view. Use a short fade if the views lack a useful shared element. On return, restore position and selection through the app's navigation behavior.
- **Ordered steps.** Use a short, consistent directional cue when the direction adds meaning. Keep a visible step label and accessible progress. Use the current route or step to determine direction on Back and Forward.
- **Fast peer views.** Use immediate replacement or a short local fade. Keep navigation and the current-view indicator reachable throughout.

Specify source view and destination, trigger, the region that moves, and how focus and scroll should behave. Keep a direct rendering path for reduced motion, unsupported browsers, and interrupted transitions.

## Screens within one document

Use the current router or view state to decide what to render. If available, wrap the existing DOM commit in `document.startViewTransition()`. Render pending or error states separately and start the animation only when the destination view is ready. Keep URL and history updates in the navigation layer. Update the active region's semantics, document title and focus when needed. Retain native anchor behavior for in-page navigation where suitable.

```js
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function showView(commitView) {
  if (reduceMotion.matches || !document.startViewTransition) {
    commitView();
    return;
  }

  document.startViewTransition(commitView);
}
```

The callback commits the prepared view. Keep route data fetching outside it. Test rapid navigation and stale responses wherever transitions wrap asynchronous routes. See the [order review](../examples/fornalha/index.html) and [same-document implementation guide](https://developer.chrome.com/docs/web-platform/view-transitions/same-document).

## Pages with separate documents

Keep ordinary links and enable cross-document transitions in CSS on both pages. Both documents must share an origin. Serve the local example over HTTP so its pages share an origin. The browser controls which navigations are eligible and keeps the regular page load available.

```css
@view-transition { navigation: auto; }

.collection-feature img,
.detail-feature img {
  view-transition-name: featured-piece;
}

::view-transition-group(featured-piece) {
  animation-duration: 280ms;
}

@media (prefers-reduced-motion: reduce) {
  @view-transition { navigation: none; }
}
```

The selectors represent one visible element per page. Use the same name on matching elements and a unique name within each rendered view. For unrelated destinations, use an unpaired transition or immediate navigation. If a product requires dynamic names, use the browser's navigation events where supported and clear temporary names after capture so history restores cleanly. See the [trail story](../examples/cume/index.html), [elevation profile](../examples/cume/perfil.html), and [cross-document implementation guide](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document).

## Verify navigation and motion together

- Use the actual link or control. Observe an active transition and its end state. For a shared element, verify the named animation group alongside the old and new snapshots.
- Exercise Back and Forward, direct links, refresh, keyboard entry and narrow widths. Check focus placement, scroll context and URL. Repeat with reduced motion and with animation unavailable.
- Keep scrolling and key controls usable. Scope fades or displacement to the regions the user needs to track. Preserve the same visible outcome when motion is disabled.

Specifications and accessibility guidance include [CSS View Transitions Level 1](https://www.w3.org/TR/css-view-transitions-1/), [Level 2 working draft](https://www.w3.org/TR/css-view-transitions-2/), and [W3C guidance on animation from interactions](https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html).
