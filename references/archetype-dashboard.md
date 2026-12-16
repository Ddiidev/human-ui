---
id: dashboard
kind: archetype
summary: Exception → cause → drill-down.
---

# dashboard

Use when people need an overview to make decisions; do not assume every app needs metrics.

## Compose

Period/scope/freshness → one decision-critical region → comparable supporting values → explanation and drill-down. Put units/timeframes near values, align numerals and annotate missing/partial data. Use [charts](charts.md) to choose the form, scale and checks for the comparison.

## Adapt and verify

Retain the important exception and period control; simplify chart labels honestly. Tables may scroll in an explicitly labeled region; do not hide critical columns silently.

Relevant states: Loading, partial/stale data, empty range, error, permission and export feedback where implemented. Implement only what belongs to the task; static examples do not imply backend behavior.

## Concrete case

For dispatch: delayed handoffs first, then affected routes and last update; aggregate volume supports that decision. A billing overview should distinguish pending from settled.

In [Broto](../examples/broto/index.html), inspect the soil moisture history of one growing zone and compare it to its target. Change zones and verify that the labels and series still refer to the same sensor.

## Avoid / combine

KPI-card wallpaper, decorative charts, green-up/red-down shortcuts and fake fluctuating values.

The main archetype owns shell and task sequence. Secondary patterns own a named region only; style changes treatment, domain adds semantic constraints.
