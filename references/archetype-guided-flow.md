---
id: guided-flow
kind: archetype
summary: Necessary input → review → commitment → confirmation.
---

# guided-flow

Use for a bounded setup, booking, application or checkout. Steps reflect the real process.

## Compose

Task title/current step → necessary fields with labels/hints → relevant constraints → action. Add review before consequential submission; totals/target/commitment must be visible. Use an ordered flow only when order matters.

## Adapt and verify

Keep task first. Stack fields in logical order; avoid visual panels pushing the form below decoration. Labels and errors stay attached to controls.

Relevant states: Validation/server errors, back navigation, preserved safe input, optional steps, resume, cancellation, loading and confirmation when relevant. Implement only what belongs to the task; static examples do not imply backend behavior.

## Concrete case

For a booking: dates/guests → available choice → total/policies → review and confirm. Back edits return with previous input, not a blank form.

In [Fornalha](../examples/fornalha/index.html), adjust the size and quantity, review the subtotal and return to edit before confirming the simulated order.

## Avoid / combine

Decorative 50/50 splits, fake progress, disabled controls without explanation, surprise totals and slow motion. Use GOV.UK guidance via [UX](reference-skill-ux.md).

The main archetype owns shell and task sequence. Secondary patterns own a named region only; style changes treatment, domain adds semantic constraints.
