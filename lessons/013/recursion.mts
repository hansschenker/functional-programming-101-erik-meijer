// FP101x Lesson 013 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { elementAt, findIndex, map, toArray, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// A teaching version for short, dense arrays of finite integers.
type Numbers = readonly number[];
const qsort = (xs: Numbers): Numbers => {
  const [pivot, ...tail] = xs;
  if (pivot === undefined) return [];
  const smaller = tail.filter(x => x <= pivot);
  const larger = tail.filter(x => x > pivot);
  return [...qsort(smaller), pivot, ...qsort(larger)];
};

deepStrictEqual(qsort([3, 2, 4, 1, 5]), [1, 2, 3, 4, 5]);
deepStrictEqual(qsort([3, 2, 3]), [2, 3, 3]);
const lists = (n: number): readonly Numbers[] => n === 0 ? [[]] :
  lists(n - 1).flatMap(xs => [-1, 0, 1].map(x => [...xs, x]));
const inputs = Array.from({length: 8}, (_, n) => lists(n)).flat();
deepStrictEqual(inputs.length, 3280);
for (const xs of inputs) {
  const expected = xs.toSorted((a, b) => a - b);
  deepStrictEqual(qsort(Object.freeze(xs)), expected);
}

const member = (source$: Observable<number>, target: number) =>
  source$.pipe(findIndex(x => x === target), map(i => i >= 0));
const at = (source$: Observable<number>, i: number) =>
  source$.pipe(elementAt(i, null));
const sorted = (source$: Observable<number>) =>
  source$.pipe(toArray(), map(qsort));

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 3, b: 2, c: 4, d: 1, e: 5 };
  const source$ = cold<number>('-a-b-c-d-e-|', values);
  expectObservable(member(source$, 2)).toBe('---(t|)', { t: true });
  expectObservable(at(source$, 2)).toBe('-----(c|)', values);
  expectObservable(member(source$, 9)).toBe('-----------(f|)', { f: false });
  expectObservable(at(source$, 5)).toBe('-----------(n|)', { n: null });
  expectObservable(sorted(source$)).toBe('-----------(s|)', { s: [1, 2, 3, 4, 5] });

  // Cancel at 6 ms. None of these three questions has an answer yet.
  const cancel = '^-----!';
  expectObservable(member(source$, 1), cancel).toBe('------');
  expectObservable(at(source$, 3), cancel).toBe('------');
  expectObservable(sorted(source$), cancel).toBe('------');
  const full = '^----------!';
  expectSubscriptions(source$.subscriptions).toBe([
    '^--!', '^----!', full, full, full, cancel, cancel, cancel
  ]);

  const empty$ = cold<number>('---|');
  expectObservable(member(empty$, 1)).toBe('---(f|)', { f: false });
  expectObservable(at(empty$, 3)).toBe('---(n|)', { n: null });
  expectObservable(sorted(empty$)).toBe('---(s|)', { s: [] });
  expectSubscriptions(empty$.subscriptions).toBe(['^--!', '^--!', '^--!']);

  // Only the successful early search has closed before the failure.
  const failed$ = cold<number>('-a-b-c#', values);
  expectObservable(member(failed$, 2)).toBe('---(t|)', { t: true });
  expectObservable(member(failed$, 1)).toBe('------#');
  expectObservable(at(failed$, 3)).toBe('------#');
  expectObservable(sorted(failed$)).toBe('------#');
  expectSubscriptions(failed$.subscriptions).toBe(['^--!', '^-----!', '^-----!', '^-----!']);
});
console.log('Passed 3,280 list checks and 15 timed runs, including all source subscription intervals.');
