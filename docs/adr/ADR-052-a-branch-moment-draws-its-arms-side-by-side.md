# ADR-052: A branch moment draws its arms side by side

- **Status:** Accepted (2026-12-04, founder, flmnt wisr workspace 006b1627, "Accept, commit and open a PR (Rec.)").
- **Date:** 2026-12-04
- **Amends:** ADR-048 D4, the BRANCH row only, and the column pitch it implies. ADR-048 D1 to D3 and D5 to D9 stand, as do ADR-047 D4 (determinism: the same IR gives byte-identical files) and the manifest contract. The text folded into the sticky (ADR-048 D3) is unchanged; ADR-048 rejected alternative 6 (chips) stands.
- **Founder direction:** "renderer first": fix the thread layout in `@mmmnt/board` before any change to the model or the grammar.
- **Release:** minor in the `@mmmnt/*` fixed group, with the next release.
- **Numbering:** next free after ADR-051.
- **Source read:** `packages/board/src` at 98f43c4 (`frames-thread.ts`, `layout.ts`, `numbering.ts`, `palette.ts`, `types.ts`), its specs and golden renders, ADR-047, ADR-048.

## Context

ADR-048 D4 lists the BRANCH row's refusals and the table of arms but says nothing of where an arm's entries go. The renderer stacks every entry of every arm in the moment's single column (pitch 320, sticky 259 x 169, stack 189), and joins the moment sticky to every arm entry with a dashed elbowed connector. Entries within an arm are not chained; only a declared `triggered-by` hop links two of them.

On a real product model this makes thread frames illegible. One flow whose branch moment has 5 arms (59 arm entries, 7 refusals) renders a 3290 x 14818 frame: a single 259-px-wide tower, with 66 dashed connectors fanning out of one moment sticky and overlapping all the way down. Other flows of the same model reach 30983 px tall. The arms of a branch are alternatives, and drawing them one under another reads as a sequence.

Policies and saga steps add to the height. Their text is two short lines (`Name`, then `trigger E -> Command`) but each takes a full 169-px sticky.

## Decision

### D1. One sub-column per arm

In the BRANCH row, a branch moment's arms each get a sub-column, at pitch COL (320), starting at the moment's column x: arm k (from 0, in declaration order, the empty main-path arm excluded as ADR-048 D7 numbers them) sits at `x + k * COL`. Its label `N1.M2-B1 when <condition>` is at the top of its sub-column and its entries stack below it.

A column is `max(1, arms) * COL` wide, and the columns to its right shift by that width, so no two columns overlap. The moment sticky, the column label, the terminal banner, the person notes and the SYSTEM stack stay at the column's first sub-column. The frame grows wider by the extra sub-columns, and the table of arms keeps its fixed width.

### D2. Connectors

- One dashed elbowed connector from the moment sticky to each arm's first entry, the one under the arm label. An arm with no entries gets none.
- The entries of an arm are chained top to bottom with straight connectors, as the SYSTEM stack chains a moment's entries.
- A `triggered-by` hop between two consecutive entries of one arm is not drawn again. The stack-pair suppression that already applies to the SYSTEM stack is extended to arm pairs.
- Each refusal keeps its dashed connector from the moment sticky. Refusals are drawn below the lowest arm and fill the column's sub-columns left to right, wrapping onto a new line of refusals when the sub-columns are full. A moment with no arms has one sub-column, so its refusals stack exactly as before.

### D3. Compact policy and saga stickies

An entry whose node kind is `policy` or `saga` is drawn as a sticky 80 high instead of 169, in the SYSTEM stack and in an arm, when its whole text fits. The stack below it moves up by the height saved: the next sticky is placed at the entry's height plus 20.

`saga` is the kind a moment entry carries for a saga's reaction or orchestration step (`MomentEntry.nodeKind`). The saga's own commands and events keep their kinds and their full height. Both kinds draw in the policy swatch (`KIND_SWATCH`).

The text is never shortened. The fit test is an estimate for a sticky 259 wide: each written line wraps at 34 characters, and the text fits when it needs at most 3 lines. An entry that does not fit keeps the full height. A terminal entry is tested with its `/ TERMINAL` suffix included. Compact entries stay native stickies: ADR-048 rejected chips (alternative 6) and hex shapes (alternative 7), and this ADR keeps both rejections.

### D4. What does not change

Numbering, manifest keys and fields, the table of arms, the terminal banner, continued columns, pointers and the counts line are unchanged. So are the order items are drawn in and the derived refusal placements (ADR-048 addendum dd83fde4). The layout is a pure function of the IR, so output stays byte-identical across runs. No two item rectangles of a thread frame overlap.

## Consequences

- Every thread frame with arms gets wider and shorter, and every thread with a policy or saga step gets shorter. The golden digests of the Sift model (T1 to T10 and T12 to T15) and of TicketWave (N1 to N6 and N8) move, with `board.svg` and `manifest.json` (the frame placements). No node, key or edge changes.
- Measured on the product model above, rendered from the same source before and after:

  | Thread | Before (w x h) | After (w x h) |
  | ------ | -------------- | ------------- |
  | N2     | 3290 x 14818   | 3290 x 6733   |
  | N5     | 3290 x 30983   | 4060 x 10516  |
  | N12    | 3290 x 19296   | 4380 x 7681   |
  | N14    | 3290 x 26826   | 5340 x 10618  |

  The connectors leaving N2's branch moment sticky go from 67 to 13: 5 to the arms, 7 to the refusals and 1 to the next moment. All 182 policy and saga stickies of the model fit the compact height.

- The column pitch is no longer one number. ADR-048 D4's "pitch fixed" becomes "sub-column pitch fixed": a reader can no longer find column k at `220 + k * 320`.
- One long arm still sets the BRANCH row's height. In N2, an arm of 25 entries keeps the frame 6733 tall. Breaking a long arm into rows is not part of this decision.
- The fit test is a character-count estimate, not a measurement. Miro shrinks a sticky's font to fit its text, so an estimate that is slightly off still renders legibly. A label that would need a smaller font than the estimate assumes keeps the full height.

## Rejected alternatives

1. **Keep one column and drop the per-entry connectors only.** The tower stays 59 stickies tall, and the arms still read as a sequence.
2. **A separate sub-row per arm under the column.** Arms remain vertical, the frame stays as tall, and each arm's row spans the full width for one column's content.
3. **Chips or shapes for policies.** ADR-048 rejected both. A shorter sticky keeps the text editable and native.
4. **Shorten a policy's text to make it fit.** The text is the USES table's (ADR-048 D3), and the board must not lose words to the layout.
5. **Change the model or grammar first** (split long arms into moments). The founder chose the renderer first, and a layout fix should not require rewriting the product's flows.

## Conflicts with ADR-048

- D4 says columns are moments with a fixed pitch. Under this ADR a branch moment is several sub-columns wide (D1).
- D4 describes the BRANCH row as refusals plus the table of arms. This ADR writes down where arm entries go, which ADR-048 left unsaid, and moves refusals below the arms.
- The founder ruled the Sift board the reference execution. This ADR changes the Sift golden render. The change is legibility of the BRANCH row, not a departure from Sift's frame inventory or reading order, but it is a layout that ADR-048's reference does not show. Accepting this ADR accepts that difference.

## Enforcement and tests

| Spec (`packages/board/src/__tests__/arm-lanes.spec.ts`, fixture `fixtures/arm-lanes`) | Proves |
| ------------------------------------------------------------------------------------- | ------ |
| arm k's label and first entry at `x + k * COL`; every arm entry in its sub-column     | D1     |
| the next column shifts by `arms * COL`; the frame widens; SYSTEM and labels stay at x | D1     |
| exactly one dashed connector from the moment sticky to each arm, at its first entry   | D2     |
| arm entries chained by straight connectors, each pair once (hop suppression)          | D2     |
| refusals below the arms, inside the column, one dashed connector each                 | D2     |
| a fitting policy is 80 high in a stack and in an arm; the next sticky at h + 20       | D3     |
| a policy that does not fit keeps 169 and its full text; commands and events stay 169  | D3     |
| no two items of a thread overlap: the fixture, every TicketWave and Sift thread       | D4     |
| golden render of the Sift model and TicketWave (digests updated by this change)       | D4     |

Re-introduction (ADR-048 D5.4 style), checked by editing the rule out and running the spec. Each edit failed at least one spec, and the rule was then restored:

| Rule removed                                | Failing specs                                                       |
| ------------------------------------------- | ------------------------------------------------------------------- |
| side by side (all arms at the column's x)   | arm placement, sub-column, overlap on the fixture, TicketWave, Sift |
| column width (span fixed at 1)              | next-column shift, overlap on TicketWave and Sift                   |
| chaining (every entry joined to the moment) | one connector per arm, chaining                                     |
| arm-pair hop suppression                    | chaining (pair drawn twice)                                         |
| compact height                              | compact policy, kinds at full height                                |
