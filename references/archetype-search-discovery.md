---
id: search-discovery
kind: archetype
summary: Intent → constraints → confidence → recovery.
---

# search-discovery

Use when search/filter/exploration is the main job or a bounded inventory module.

## Compose

Query → available/active filters → result count/sort → comparable results → detail. Make result relevance understandable; preserve query, filters and position on return. Exploration may start with useful categories instead of an empty giant search box.

## Adapt and verify

Keep active constraints and result count visible. Disclose infrequent filters; preserve a clear way to edit/remove each. Do not force wide desktop filter rails into tiny screens.

Relevant states: Initial, loading, partial, no-result, corrected-query, offline/error. No results: retain input and offer a targeted relaxation. Implement only what belongs to the task; static examples do not imply backend behavior.

## Concrete case

In a visual atlas, use distinctive selectors for recognition and keep the selected entry visible alongside its identity. See [Órbita](../examples/orbita/index.html).

## Avoid / combine

Hidden active filters, destructive resets, generic spinners and visual weight unrelated to relevance.

The main archetype owns shell and task sequence. Secondary patterns own a named region only; style changes treatment, domain adds semantic constraints.
