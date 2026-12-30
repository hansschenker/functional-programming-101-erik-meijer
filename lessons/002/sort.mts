// FP101x study exercise · Node.js 24 + RxJS 7.8.2
// Run with node sort.mts in a project containing rxjs@7.8.2.
import { deepStrictEqual } from 'node:assert/strict';
import { bufferCount, map, of, toArray } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// A teaching example for small lists of integers. Equal values go left.
const quickSort = (values: readonly number[]): number[] => {
  const [pivot, ...rest] = values;
  if (pivot === undefined) return [];

  const left = rest.filter(value => value <= pivot);
  const right = rest.filter(value => value > pivot);
  return [...quickSort(left), pivot, ...quickSort(right)];
};

// Keep the sorting rule fixed. Change when the list is ready.
const numbers$ = of(3, 1, 4, 3, 2);
const whole$ = numbers$.pipe(toArray(), map(quickSort));
const batches$ = numbers$.pipe(bufferCount(3), map(quickSort));

whole$.subscribe(list => console.log('Whole input', list));
batches$.subscribe(list => console.log('Batch', list));

// Check every list of length 0 through 7 over {-1, 0, 1}.
const verifyLists = (values: readonly number[]): number => {
  const expected = [...values].sort((a, b) => a - b);
  deepStrictEqual(quickSort(values), expected);
  if (values.length === 7) return 1;
  return 1 + [-1, 0, 1].reduce((n, x) => n + verifyLists([...values, x]), 0);
};

deepStrictEqual(quickSort([3, 3]), [3, 3]);
const checked = verifyLists([]);
deepStrictEqual(checked, 3280);

// Each test uses its own on-demand source. One frame is one virtual millisecond.
const scheduler = new TestScheduler((actual, expected) => {
  deepStrictEqual(actual, expected);
});

scheduler.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 3, b: 1, c: 4, d: 3, e: 2 };
  const source = '-a-b-c-d-e-|';
  const all$ = cold(source, values).pipe(toArray(), map(quickSort));
  const groups$ = cold(source, values).pipe(bufferCount(3), map(quickSort));

  expectObservable(all$).toBe('-----------(s|)', { s: [1, 2, 3, 3, 4] });
  expectObservable(groups$).toBe('-----p-----(q|)', { p: [1, 3, 4], q: [2, 3] });

  // Cancel after the fourth value. Neither operator flushes a partial list.
  const stop = '^-------!';
  const first$ = cold(source, values);
  const second$ = cold(source, values);
  expectObservable(first$.pipe(toArray(), map(quickSort)), stop).toBe('--------');
  expectObservable(second$.pipe(bufferCount(3), map(quickSort)), stop)
    .toBe('-----p--', { p: [1, 3, 4] });
  expectSubscriptions(first$.subscriptions).toBe(stop);
  expectSubscriptions(second$.subscriptions).toBe(stop);

  // An empty source still gives toArray one list. No count batch was started.
  expectObservable(cold<number>('|').pipe(toArray(), map(quickSort)))
    .toBe('(s|)', { s: [] });
  expectObservable(cold<number>('|').pipe(bufferCount(3), map(quickSort)))
    .toBe('|');
});

console.log(`Passed ${checked} list checks, the duplicate example and all timing checks.`);
