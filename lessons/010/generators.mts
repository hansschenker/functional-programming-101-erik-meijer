// FP101x Lesson 010 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { concatMap, map, mergeMap } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

type Pair = readonly [number, number];
const pair = (x: number, y: number): Pair => [x, y];

// Small, inclusive integer ranges. If the start exceeds the end, the range is empty.
const range = (start: number, end: number) =>
  Array.from({ length: Math.max(0, end - start + 1) }, (_, i) => start + i);

const dependent = (n: number) =>
  range(1, n).flatMap(x => range(x, n).map(y => pair(x, y)));

const guarded = (n: number) =>
  range(1, n).flatMap(x => range(1, n).filter(y => y >= x).map(y => pair(x, y)));

deepStrictEqual(dependent(3), [[1,1], [1,2], [1,3], [2,2], [2,3], [3,3]]);
for (const n of range(0, 100)) {
  const result = dependent(n);
  deepStrictEqual(result, guarded(n));
  deepStrictEqual(result.length, n * (n + 1) / 2);
}

// Each letter in the expected output identifies one pair in Haskell order.
const [a, b, c, d, e, f] = dependent(3);
const output = { a, b, c, d, e, f };
type X = 1 | 2 | 3;
const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const xs$ = cold<X>('-abc|', { a: 1, b: 2, c: 3 });
  // The three possible [x..3] rows, each with times relative to subscription.
  const ys = {
    1: cold<number>('--a---b---c-|', { a: 1, b: 2, c: 3 }),
    2: cold<number>('--b---c-|', { b: 2, c: 3 }),
    3: cold<number>('--c-|', { c: 3 })
  };
  const row = (x: X) => ys[x].pipe(map(y => pair(x, y)));

  const serial$ = xs$.pipe(concatMap(row));
  const overlap$ = xs$.pipe(mergeMap(row));
  expectObservable(serial$).toBe('---a---b---c---d---e---f-|', output);
  expectObservable(overlap$).toBe('---adf-be--c-|', output);

  // Repeating both runs with cancellation at 6 ms leaves the full runs intact.
  const cancel = '^-----!';
  expectObservable(serial$, cancel).toBe('---a', output);
  expectObservable(overlap$, cancel).toBe('---adf', output);
  expectSubscriptions(xs$.subscriptions).toBe(Array(4).fill('^---!'));
  expectSubscriptions(ys[1].subscriptions).toBe([
    '-^-----------!', '-^-----------!', '-^----!', '-^----!'
  ]);
  // Rows 2 and 3 start first in both overlapping runs, then in the full serial run.
  expectSubscriptions(ys[2].subscriptions).toBe([
    '--^-------!', '--^---!', '-------------^-------!'
  ]);
  expectSubscriptions(ys[3].subscriptions).toBe([
    '---^---!', '---^--!', '---------------------^---!'
  ]);
});
console.log('Passed 101 bounds, four timed runs and 14 source subscriptions.');
