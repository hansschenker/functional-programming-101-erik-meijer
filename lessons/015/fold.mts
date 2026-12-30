// FP101x Lesson 015 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { map, reduce, toArray, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// Dense, finite arrays. Haskell puts the element before the folded tail.
const foldr = <A, B>(step: (x: A, rest: B) => B, seed: B, xs: readonly A[]): B =>
  xs.reduceRight((rest, x) => step(x, rest), seed);

const subtract = (x: number, y: number) => x - y;
const fromRight = (xs: readonly number[]) => foldr(subtract, 0, xs);

// Banana split. One right fold computes the results of two right folds.
type Totals = readonly [sum: number, product: number];
const empty: Totals = [0, 1];
const separate = (xs: readonly number[]): Totals => [
  foldr((x, s) => x + s, 0, xs),
  foldr((x, p) => x * p, 1, xs)
];
const pairStep = (x: number, [sum, product]: Totals): Totals =>
  [x + sum, x * product];
const paired = (xs: readonly number[]) => foldr(pairStep, empty, xs);

// Streaming version. Each arrival extends the prefix already received.
const accumulate = ([sum, product]: Totals, x: number): Totals =>
  [sum + x, product * x];
const totals = (source$: Observable<number>) =>
  source$.pipe(reduce(accumulate, empty));
const left = (source$: Observable<number>) =>
  source$.pipe(reduce(subtract, 0));
const bufferedRight = (source$: Observable<number>) =>
  source$.pipe(toArray(), map(fromRight));

const example = [1, 2, 3, 4];
deepStrictEqual(paired(example), [10, 24]);
deepStrictEqual(fromRight(example), -2);
deepStrictEqual(example.reduce(subtract, 0), -10);

// Compare small exact integers. IEEE 754 rounding can change a regrouped sum.
const checkLists = (xs: readonly number[]): number => {
  const expected = separate(xs);
  deepStrictEqual(paired(xs), expected);
  deepStrictEqual(xs.reduce(accumulate, empty), expected);
  const alternating = xs.reduce((total, x, i) => i % 2 ? total - x : total + x, 0);
  deepStrictEqual(fromRight(xs), alternating);
  if (xs.length === 5) return 1;
  return 1 + [0, 1, 2, 4].reduce((n, x) => n + checkLists([...xs, x]), 0);
};
const checked = checkLists([]);
deepStrictEqual(checked, 1365);

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 1, b: 2, c: 3, d: 4 };
  const source$ = cold<number>('-a-b-c-d-|', values);
  expectObservable(totals(source$)).toBe('---------(x|)', { x: [10, 24] });
  expectObservable(left(source$)).toBe('---------(x|)', { x: -10 });
  expectObservable(bufferedRight(source$)).toBe('---------(x|)', { x: -2 });
  // Subscribing at 4 ms starts a fresh, independent run.
  expectObservable(totals(source$), '----^').toBe('-------------(x|)', { x: [10, 24] });
  expectObservable(totals(source$), '^-------!').toBe('');
  expectSubscriptions(source$.subscriptions).toBe([
    '^--------!', '^--------!', '^--------!', '^-------!', '----^--------!'
  ]);

  const empty$ = cold<number>('---|');
  expectObservable(totals(empty$)).toBe('---(x|)', { x: [0, 1] });
  expectSubscriptions(empty$.subscriptions).toBe('^--!');

  const failed$ = cold<number>('-a-b-c#', values);
  expectObservable(totals(failed$)).toBe('------#');
  expectSubscriptions(failed$.subscriptions).toBe('^-----!');
});
console.log(`Passed ${checked} list cases and seven virtual-time subscriptions.`);
