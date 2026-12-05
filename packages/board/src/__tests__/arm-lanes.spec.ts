import { describe, it, expect, beforeAll } from 'vitest';
import { resolve } from 'node:path';
import { projectBoard } from '../project-board.js';
import { entryHeight, stickyLines } from '../frames-thread.js';
import type { BoardFrame, BoardItem, BoardProjection } from '../types.js';
import { ROOT, SIFT_MODEL, loadIr } from './helpers.js';

// ADR-052: the BRANCH row draws a branch moment's arms side by side, one sub-column each.
const FIXTURE = resolve(ROOT, 'packages/board/fixtures/arm-lanes');
const COL = 320;
const H = 169;

let board: BoardProjection;
let t: BoardFrame;
beforeAll(async () => {
  board = projectBoard(await loadIr(FIXTURE));
  const f = board.frames.find((x) => x.id === 'thread-N1');
  if (!f) throw new Error('no thread-N1');
  t = f;
});

const byKey = (frame: BoardFrame, kind: string, name: string, arm?: string): BoardItem => {
  const hit = frame.items.find(
    (i) =>
      i.key !== undefined &&
      i.key.split('|')[1] === kind &&
      i.key.split('|')[2] === name &&
      (arm === undefined || i.key.split('|')[5] === arm),
  );
  if (!hit) throw new Error(`no ${kind} ${name} ${arm ?? ''}`);
  return hit;
};
const moment = (frame: BoardFrame, title: string): BoardItem => {
  const hit = frame.items.find((i) => i.kind === 'moment' && i.text.includes(title));
  if (!hit) throw new Error(`no moment ${title}`);
  return hit;
};
const arms = ['N1.M2-B1', 'N1.M2-B2', 'N1.M2-B3'];
const firstOf: Record<string, [string, string]> = {
  'N1.M2-B1': ['command', 'ApproveClaim'],
  'N1.M2-B2': ['command', 'RejectClaim'],
  'N1.M2-B3': ['command', 'ReferClaim'],
};

describe('arms side by side (ADR-052 D1)', () => {
  it("places arm k's label and first entry at the column's x plus k * COL", () => {
    const m2 = moment(t, 'N1.M2');
    arms.forEach((arm, k) => {
      const [kind, name] = firstOf[arm]!;
      expect(byKey(t, kind, name, arm).x).toBe(m2.x + k * COL);
      expect(byKey(t, 'branch', ['approved', 'rejected', 'referred'][k]!, arm).x).toBe(
        m2.x + k * COL,
      );
    });
  });

  it('keeps every entry of an arm in its sub-column, below its label', () => {
    const m2 = moment(t, 'N1.M2');
    arms.forEach((arm, k) => {
      const entries = t.items.filter(
        (i) => i.widget === 'sticky' && i.key?.split('|')[5] === arm && i.kind !== 'refusal',
      );
      expect(entries.length).toBeGreaterThan(1);
      for (const e of entries) expect(e.x).toBe(m2.x + k * COL);
    });
  });

  it('shifts the next column right by the width of the arms, and widens the frame', () => {
    const m2 = moment(t, 'N1.M2');
    const m3 = moment(t, 'N1.M3');
    expect(m3.x).toBe(m2.x + arms.length * COL);
    expect(t.width).toBeGreaterThanOrEqual(m3.x + COL);
  });

  it('keeps the moment sticky, its label and the SYSTEM stack at the first sub-column', () => {
    const m1 = moment(t, 'N1.M1');
    expect(byKey(t, 'command', 'FileClaim').x).toBe(m1.x);
    const label = t.items.find(
      (i) => i.kind === 'label' && i.text === 'N1.M2 - The claim is decided',
    );
    expect(label?.x).toBe(moment(t, 'N1.M2').x);
  });
});

describe('connectors of the BRANCH row (ADR-052 D2)', () => {
  it('joins the moment sticky to each arm once, at its first entry', () => {
    const m2 = moment(t, 'N1.M2');
    const fromMoment = t.connectors.filter((c) => c.from === m2.id);
    for (const arm of arms) {
      const [kind, name] = firstOf[arm]!;
      const first = byKey(t, kind, name, arm);
      const armItems = new Set(
        t.items
          .filter((i) => i.key?.split('|')[5] === arm && i.kind !== 'refusal')
          .map((i) => i.id),
      );
      const toArm = fromMoment.filter((c) => armItems.has(c.to));
      expect(toArm).toHaveLength(1);
      expect(toArm[0]).toMatchObject({ to: first.id, dashed: true, shape: 'elbowed' });
    }
  });

  it('chains the entries of an arm with straight connectors, each pair once', () => {
    const chain = ['ApproveClaim', 'ClaimApproved', 'PayOnApproved', 'PayClaim', 'ClaimPaid'];
    const kinds = ['command', 'event', 'policy', 'command', 'event'];
    const items = chain.map((n, i) => byKey(t, kinds[i]!, n, 'N1.M2-B1'));
    for (let i = 1; i < items.length; i++) {
      const pair = t.connectors.filter((c) => c.from === items[i - 1]!.id && c.to === items[i]!.id);
      expect(pair).toHaveLength(1);
      expect(pair[0]?.shape).toBe('straight');
      expect(pair[0]?.dashed).toBeUndefined();
    }
  });

  it('keeps one dashed connector from the moment sticky to each refusal, drawn below the arms', () => {
    const m2 = moment(t, 'N1.M2');
    const refusals = t.items.filter(
      (i) => i.kind === 'refusal' && i.key?.split('|')[4] === 'N1.M2',
    );
    expect(refusals.map((r) => r.text.split(' - ')[0]).sort()).toEqual([
      'AdjusterIsAvailable',
      'ClaimIsComplete',
      'PayeeIsVerified',
      'WithinCoverPeriod',
    ]);
    const armBottom = Math.max(
      ...t.items
        .filter(
          (i) =>
            i.widget === 'sticky' &&
            i.key?.split('|')[5]?.startsWith('N1.M2-') &&
            i.kind !== 'refusal',
        )
        .map((i) => i.y + i.h),
    );
    for (const r of refusals) {
      expect(r.y).toBeGreaterThan(armBottom);
      expect(r.x).toBeGreaterThanOrEqual(m2.x);
      expect(r.x).toBeLessThan(m2.x + arms.length * COL);
      expect(
        t.connectors.filter((c) => c.from === m2.id && c.to === r.id && c.dashed),
      ).toHaveLength(1);
    }
  });
});

describe('compact policy and saga steps (ADR-052 D3)', () => {
  it('draws a policy whose text fits at the compact height, in the SYSTEM stack and in an arm', () => {
    const stack = byKey(t, 'policy', 'AssessOnFiled');
    const arm = byKey(t, 'policy', 'PayOnApproved', 'N1.M2-B1');
    expect(stack.widget).toBe('sticky');
    expect(stack.h).toBe(80);
    expect(arm.h).toBe(80);
  });

  it('advances the stack by the compact height plus the gap', () => {
    const policy = byKey(t, 'policy', 'PayOnApproved', 'N1.M2-B1');
    expect(byKey(t, 'command', 'PayClaim', 'N1.M2-B1').y).toBe(policy.y + policy.h + 20);
  });

  it('keeps the full height when the text does not fit, and shortens nothing', () => {
    const name = 'CloseTheClaimOnceTheRejectionLetterHasBeenAcknowledgedByTheClaimant';
    const long = byKey(t, 'policy', name, 'N1.M2-B2');
    expect(long.h).toBe(H);
    expect(long.text.startsWith(`${name}\ntrigger ClaimRejected -> CloseClaim`)).toBe(true);
    expect(stickyLines(long.text)).toBeGreaterThan(3);
  });

  it('keeps commands, events and refusals at full height', () => {
    expect(entryHeight('command', 'A')).toBe(H);
    expect(entryHeight('event', 'A')).toBe(H);
    expect(entryHeight('saga', 'A')).toBe(80);
    expect(byKey(t, 'command', 'FileClaim').h).toBe(H);
  });
});

/** True when two rectangles share interior area. */
const overlaps = (a: BoardItem, b: BoardItem): boolean =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function overlapping(frame: BoardFrame): string[] {
  const out: string[] = [];
  frame.items.forEach((a, i) =>
    frame.items.slice(i + 1).forEach((b) => {
      if (overlaps(a, b))
        out.push(`${a.id} "${a.text.split('\n')[0]}" x ${b.id} "${b.text.split('\n')[0]}"`);
    }),
  );
  return out;
}

describe('no two items of a thread frame overlap (ADR-052 D4)', () => {
  it('on the multi-arm fixture', () => {
    expect(overlapping(t)).toEqual([]);
  });

  it('on every thread of TicketWave', async () => {
    const tw = projectBoard(await loadIr('examples/ticketwave/spec/ticketwave.moment'));
    for (const f of tw.frames.filter((x) => x.kind === 'thread'))
      expect(overlapping(f)).toEqual([]);
  });

  it('on every thread of the Sift model', async () => {
    const sift = projectBoard(await loadIr(SIFT_MODEL));
    for (const f of sift.frames.filter((x) => x.kind === 'thread')) {
      expect(overlapping(f)).toEqual([]);
    }
  });

  it('inside the frame: every item lies within its width and height', () => {
    for (const i of t.items) {
      expect(i.x + i.w).toBeLessThanOrEqual(t.width);
      expect(i.y + i.h).toBeLessThanOrEqual(t.height);
    }
  });
});
