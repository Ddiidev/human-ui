---
id: workspace
kind: archetype
summary: Context → work list/editor → task tools.
---

# workspace

Use for repeated stateful work: operations, editing, configuration or CRUD.

## Compose

Stable navigation → scope/title/action → list or editor → contextual detail/tools. Use rows for comparable records, a focused editor for creation. Keep frequent actions near their objects; density follows expertise and task frequency.

## Adapt and verify

Collapse supporting navigation, not the current task. Prioritize record identity/status/action; preserve selection and save state across detail navigation.

Relevant states: Unsaved/failed save, empty collection, permissions, selection/bulk feedback and consequential destructive recovery where relevant. Implement only what belongs to the task; static examples do not imply backend behavior.

## Concrete case

For a repair team: agenda rows with time, customer, status and a focused detail view.

Try [Batuque](../examples/batuque/index.html) for a time-based editing grid or [Trama](../examples/trama/index.html) for direct manipulation with undo.

## Avoid / combine

Cosmetic navigation rewrites, modal chains, ambiguous saves, hiding frequent actions for purity and adding an unrelated dashboard.

The main archetype owns shell and task sequence. Secondary patterns own a named region only; style changes treatment, domain adds semantic constraints.
