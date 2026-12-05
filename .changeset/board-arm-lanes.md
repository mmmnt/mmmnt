---
'@mmmnt/board': minor
'@mmmnt/cli': minor
---

board: a branch moment draws its arms side by side (ADR-052, Proposed).

- The BRANCH row gives each arm of a branch moment its own sub-column, 320 apart, starting at the moment's column. Columns to the right shift so nothing overlaps, and the frame widens to fit.
- The moment sticky joins each arm once, at its first entry, with a dashed elbowed connector. It used to join every arm entry. The entries of an arm are chained with straight connectors, as the SYSTEM stack is, and a `triggered-by` hop between two consecutive entries of one arm is not drawn twice.
- Refusals keep their dashed connector from the moment sticky. They are drawn below the arms, across the column's sub-columns.
- Policy and saga-step stickies whose text fits are 80 high instead of 169, in the SYSTEM stack and in arms. No text is shortened, and an entry whose text does not fit keeps the full height.

Thread frames with arms get wider and much shorter. On one product model the tallest thread went from 30983 to 10516 px, and a branch moment's sticky went from 67 connectors to 13. Every `thread-*.svg`, `board.svg` and the frame placements in `manifest.json` change. Nodes, keys, edges, numbering and the table of arms do not. `moment board` bundles `@mmmnt/board`, so its output changes the same way.
