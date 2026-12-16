---
id: live-tracking
kind: archetype
summary: Current evidence → next event → exception.
---

# live-tracking

Use when location/system state changes matter; a map is supporting evidence, not mandatory.

## Compose

Identity/current status → freshness → next event/estimate → exception/contact → optional map/timeline. Separate observation from prediction; unknown ETA is an explicit state.

## Adapt and verify

Text status and recovery stay readable without map interaction. Keep touch actions accessible; avoid persistent panels obscuring focus.

Relevant states: Acquiring signal, stale/offline, denied permission, rerouting, delay, cancellation/completion and unknown ETA. Implement only what belongs to the task; static examples do not imply backend behavior.

## Concrete case

For a delivery: 'Awaiting handoff', last confirmed time, expected next event and contact route; a map cannot stand in for this information.

[Broto](../examples/broto/index.html) shows how to associate a reading with a zone, time and target. Its sensor history is fictional.

## Avoid / combine

Fake moving markers, unlabeled pulses, exact-looking unreliable estimates and color-only states. Pair with dashboard only for aggregate monitoring.

The main archetype owns shell and task sequence. Secondary patterns own a named region only; style changes treatment, domain adds semantic constraints.
