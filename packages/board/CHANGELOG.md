# @mmmnt/board

## 0.17.0

### Minor Changes

- [#247](https://github.com/mmmnt/mmmnt/pull/247) [`1f9df21`](https://github.com/mmmnt/mmmnt/commit/1f9df21f901a8cd9d4cb4b7be0c63731d3d19533) Thanks [@listenrightmeow](https://github.com/listenrightmeow)! - board: a branch moment draws its arms side by side (ADR-052, Proposed).

  - The BRANCH row gives each arm of a branch moment its own sub-column, 320 apart, starting at the moment's column. Columns to the right shift so nothing overlaps, and the frame widens to fit.
  - The moment sticky joins each arm once, at its first entry, with a dashed elbowed connector. It used to join every arm entry. The entries of an arm are chained with straight connectors, as the SYSTEM stack is, and a `triggered-by` hop between two consecutive entries of one arm is not drawn twice.
  - Refusals keep their dashed connector from the moment sticky. They are drawn below the arms, across the column's sub-columns.
  - Policy and saga-step stickies whose text fits are 80 high instead of 169, in the SYSTEM stack and in arms. No text is shortened, and an entry whose text does not fit keeps the full height.

  Thread frames with arms get wider and much shorter. On one product model the tallest thread went from 30983 to 10516 px, and a branch moment's sticky went from 67 connectors to 13. Every `thread-*.svg`, `board.svg` and the frame placements in `manifest.json` change. Nodes, keys, edges, numbering and the table of arms do not. `moment board` bundles `@mmmnt/board`, so its output changes the same way.

### Patch Changes

- Updated dependencies []:
  - @mmmnt/core@0.17.0

## 0.16.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/core@0.16.0

## 0.15.0

### Patch Changes

- Updated dependencies [[`98ba180`](https://github.com/mmmnt/mmmnt/commit/98ba180e76b8b6fee2b6c8d4500657e7b2b5f75a), [`c7f6001`](https://github.com/mmmnt/mmmnt/commit/c7f6001899078840d2218d5afcb9e02e41cb6aed)]:
  - @mmmnt/core@0.15.0

## 0.14.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/core@0.14.0

## 0.13.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/core@0.13.0

## 0.12.0

### Patch Changes

- Updated dependencies []:
  - @mmmnt/core@0.12.0

## 0.11.0

### Minor Changes

- [`988be77`](https://github.com/mmmnt/mmmnt/commit/988be77d9f1d68acec0a0f3b0a023a5f423798f0) Thanks [@listenrightmeow](https://github.com/listenrightmeow)! - Add `@mmmnt/board` and `moment board` (ADR-047, ADR-048). The package projects a parsed model (its IR, not the `.moment` text) onto a numbered board that follows the Sift reference execution: a generated Legend and Grammar, a Context Map, a caption frame per context, a frame per aggregate, a Services frame, Projection & Query, Policies, Invariant Coverage and a thread frame per flow, placed on a deterministic grid (`board.svg` plus one SVG per frame) with native stickies in the nearest named colour and the exact hexes printed in the Legend. A thread has moments as numbered columns, a SYSTEM stack, a BRANCH row of refusals with a table of arms, a terminal banner and continued columns; cause, condition, process owner and alternative emits are written into the sticky. `manifest.json` lists every node with its kind, name, context, flow, moment id, arm and a stable key, and every frame with its number and placement, so a board can be compared with a board of record. Flows are numbered by an id token in the flow name (`N1 - Title`); an unnumbered flow fails `moment board` with exit 1. Context numbers come from a name token, the order of `manifest.yaml`, or the load order. `--pointers <file>` adds spec pointers from a sidecar. A closure sweep over the IR fails when a property is neither carried nor listed as unrendered with a reason. No grammar, IR or existing output changes.

### Patch Changes

- fix(board): commandText takes outcomes by destructuring so the ADR-041 sweep finds no direct read

- Updated dependencies []:
  - @mmmnt/core@0.11.0
