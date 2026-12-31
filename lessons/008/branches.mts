// FP101x Lesson 008 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { map, skip, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// A guard and the two list cases, for dense, finite arrays.
const safeTail = <A,>(xs: readonly A[]): readonly A[] =>
  xs.length === 0 ? [] : xs.slice(1);

const byShape = <A,>(xs: readonly A[]): readonly A[] => {
  if (xs.length === 0) return [];
  const [, ...rest] = xs;
  return rest;
};

type Snapshot = readonly number[];
const tailOfEach = (source$: Observable<Snapshot>): Observable<Snapshot> =>
  source$.pipe(map(safeTail));
const afterFirst = (source$: Observable<Snapshot>): Observable<Snapshot> =>
  source$.pipe(skip(1));

// Independent specification: retain exactly the positions after index zero.
const checkLists = (xs: Snapshot): number => {
  const input = Object.freeze(xs);
  const expected = input.filter((_, i) => i > 0);
  deepStrictEqual(safeTail(input), expected);
  deepStrictEqual(byShape(input), expected);
  if (input.length === 7) return 1;
  return 1 + [-1, 0, 1].reduce((n, x) => n + checkLists([...input, x]), 0);
};
const checked = checkLists([]);
deepStrictEqual(checked, 3280);

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const lists = { a: [10, 20, 30], b: [], c: [40], d: [50, 60] };
  const tails = { x: [20, 30], y: [], z: [60] };
  const source$ = cold<Snapshot>('-a-b-c-d-|', lists);
  expectObservable(tailOfEach(source$)).toBe('-x-y-y-z-|', tails);
  expectObservable(afterFirst(source$)).toBe('---b-c-d-|', lists);

  // Cancel after the second snapshot. Neither pipeline sends completion.
  expectObservable(tailOfEach(source$), '^---!').toBe('-x-y', tails);
  expectObservable(afterFirst(source$), '^---!').toBe('---b', lists);

  // A later subscription has its own first snapshot.
  expectObservable(tailOfEach(source$), '----^').toBe('-----x-y-y-z-|', tails);
  expectObservable(afterFirst(source$), '----^').toBe('-------b-c-d-|', lists);
  expectSubscriptions(source$.subscriptions).toBe([
    '^--------!', '^--------!', '^---!', '^---!', '----^--------!', '----^--------!'
  ]);

  const oneEmpty$ = cold<Snapshot>('-b-|', lists);
  expectObservable(tailOfEach(oneEmpty$)).toBe('-y-|', tails);
  expectObservable(afterFirst(oneEmpty$)).toBe('---|');
  expectSubscriptions(oneEmpty$.subscriptions).toBe(['^--!', '^--!']);

  const noLists$ = cold<Snapshot>('---|');
  expectObservable(tailOfEach(noLists$)).toBe('---|');
  expectObservable(afterFirst(noLists$)).toBe('---|');
  expectSubscriptions(noLists$.subscriptions).toBe(['^--!', '^--!']);

  const failed$ = cold<Snapshot>('-a-#', lists);
  expectObservable(tailOfEach(failed$)).toBe('-x-#', tails);
  expectObservable(afterFirst(failed$)).toBe('---#');
  expectSubscriptions(failed$.subscriptions).toBe(['^--!', '^--!']);
});
console.log(`Passed ${checked} list cases and twelve virtual-time subscriptions.`);
