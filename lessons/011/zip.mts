// FP101x Lesson 011 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { every, pairwise, skip, zip, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// The shorter length bounds both indices for dense, finite arrays.
type Pair<A, B> = readonly [A, B];
const zipLists = <A, B>(xs: readonly A[], ys: readonly B[]): readonly Pair<A, B>[] =>
  Array.from({ length: Math.min(xs.length, ys.length) }, (_, i) => [xs[i]!, ys[i]!] as const);

const pairs = <A,>(xs: readonly A[]) => zipLists(xs, xs.slice(1));
const sorted = (xs: readonly number[]) => pairs(xs).every(([x, y]) => x <= y);
const inOrder = (source$: Observable<number>) =>
  source$.pipe(pairwise(), every(([x, y]) => x <= y));

deepStrictEqual(zipLists(['a', 'b', 'c'], [1, 2, 3, 4]), [['a', 1], ['b', 2], ['c', 3]]);
deepStrictEqual(pairs([1, 2, 3, 4]), [[1, 2], [2, 3], [3, 4]]);
deepStrictEqual(sorted([1, 3, 2, 4]), false);

// Check the length and each projected component, including repeated elements.
type Numbers = readonly number[];
const lists = (n: number): readonly Numbers[] => n === 0 ? [[]] :
  lists(n - 1).flatMap(xs => [-1, 0, 1].map(x => Object.freeze([...xs, x])));
const inputs = [0, 1, 2, 3, 4].flatMap(lists);
for (const xs of inputs) {
  for (const ys of inputs) {
    const zs = zipLists(xs, ys);
    deepStrictEqual(zs.length, Math.min(xs.length, ys.length));
    deepStrictEqual(zs.map(([x]) => x), xs.slice(0, ys.length));
    deepStrictEqual(zs.map(([, y]) => y), ys.slice(0, xs.length));
  }
  deepStrictEqual(pairs(xs), xs.slice(1).map((x, i) => [xs[i], x]));
  deepStrictEqual(sorted(xs), xs.every((x, i) => xs.slice(i + 1).every(y => x <= y)));
}
deepStrictEqual(inputs.length, 121);

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const letters$ = cold<string>('-abc|');
  const numbers$ = cold<number>('-----u--v--w--x-|', { u: 1, v: 2, w: 3, x: 4 });
  const zipped$ = zip(letters$, numbers$);
  const output = { p: ['a', 1], q: ['b', 2], r: ['c', 3] };
  // All three letters are waiting when their source completes at 4 ms.
  expectObservable(zipped$).toBe('-----p--q--(r|)', output);
  expectObservable(zipped$, '^------!').toBe('-----p', output);
  expectObservable(zipped$, '------^').toBe('-----------p--q--(r|)', output);
  expectSubscriptions(letters$.subscriptions).toBe(['^---!', '^---!', '------^---!']);
  expectSubscriptions(numbers$.subscriptions).toBe(['^----------!', '^------!', '------^----------!']);

  const empty$ = cold<string>('--|');
  const waiting$ = cold<number>('-u--v-|', { u: 1, v: 2 });
  expectObservable(zip(empty$, waiting$)).toBe('--|');
  expectSubscriptions(empty$.subscriptions).toBe('^-!');
  expectSubscriptions(waiting$.subscriptions).toBe('^-!');

  const failed$ = cold<string>('-ab#');
  const slower$ = cold<number>('--u-v-|', { u: 1, v: 2 });
  expectObservable(zip(failed$, slower$)).toBe('--p#', output);
  expectSubscriptions(failed$.subscriptions).toBe('^--!');
  expectSubscriptions(slower$.subscriptions).toBe('^--!');

  // One source subscription for pairwise. Two for the translated list formula.
  const values = { a: 1, b: 2, c: 3, d: 4 };
  const neighbors = { p: [1, 2], q: [2, 3], r: [3, 4] };
  const single$ = cold<number>('-a-b-c-d-|', values);
  expectObservable(single$.pipe(pairwise())).toBe('---p-q-r-|', neighbors);
  expectSubscriptions(single$.subscriptions).toBe('^--------!');

  const repeated$ = cold<number>('-a-b-c-d-|', values);
  expectObservable(zip(repeated$, repeated$.pipe(skip(1)))).toBe('---p-q-r-|', neighbors);
  expectSubscriptions(repeated$.subscriptions).toBe(['^--------!', '^--------!']);

  // When is the answer certain? Each cold input has a single subscription.
  const verdict = { t: true, f: false };
  const descent$ = cold<number>('-a-c-b-d-|', values);
  expectObservable(inOrder(descent$)).toBe('-----(f|)', verdict);
  expectSubscriptions(descent$.subscriptions).toBe('^----!');

  const ties$ = cold<number>('-a-a-b-d-|', values);
  expectObservable(inOrder(ties$)).toBe('---------(t|)', verdict);
  expectSubscriptions(ties$.subscriptions).toBe('^--------!');

  const singleton$ = cold<number>('-a-|', values);
  expectObservable(inOrder(singleton$)).toBe('---(t|)', verdict);
  expectSubscriptions(singleton$.subscriptions).toBe('^--!');

  const open$ = cold<number>('-a-b-c-d---', values);
  expectObservable(inOrder(open$), '^-----!').toBe('------');
  expectSubscriptions(open$.subscriptions).toBe('^-----!');
});
console.log('Passed 14,641 list combinations, 121 adjacency and order checks, and eleven timed runs.');
