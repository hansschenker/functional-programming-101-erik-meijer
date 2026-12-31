// FP101x lesson 006 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { map, pipe, scan, share, take, type Observable, type OperatorFunction, type UnaryFunction } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// Two ways to supply an integer count and a finite list.
const takePair = <T,>([n, xs]: readonly [number, readonly T[]]) =>
  xs.slice(0, Math.max(0, n));

const takeList = (n: number) => <T,>(xs: readonly T[]) => takePair([n, xs]);

const firstTwo = takeList(2);
deepStrictEqual(firstTwo([1, 2, 3]), [1, 2]);
deepStrictEqual(firstTwo([10, 20, 30]), [10, 20]);
deepStrictEqual(firstTwo(['F', 'P', '1']), ['F', 'P']);

// Check both forms against the rule "keep positions less than n".
let lists: number[][] = [[]];
let cases = 0;
for (let length = 0; length <= 6; length++) {
  for (let n = -1; n <= 8; n++) {
    const prefix = takeList(n);
    for (const xs of lists) {
      const expected = xs.filter((_, i) => i < n);
      deepStrictEqual(takePair([n, xs]), expected);
      deepStrictEqual(prefix(xs), expected);
      cases++;
    }
  }
  lists = lists.flatMap(xs => [[...xs, 1], [...xs, 2]]);
}
deepStrictEqual(cases, 1270);

// Each arrow takes one input. The final input is an Observable.
const scale = (x: number) => (y: number): OperatorFunction<number, number> =>
  map(z => x * y * z);

const labelWith = (unit: string): OperatorFunction<number, string> =>
  map(n => n + ' ' + unit);

const timesTwo = scale(2);
const timesSix = timesTwo(3);
const distance: OperatorFunction<number, string> = pipe(timesSix, labelWith('km'));
const asUnary: UnaryFunction<Observable<number>, Observable<string>> = distance;

// Separate the two arguments that seeded scan normally accepts together.
const scanWith = <T, S>(update: (state: S, value: T, index: number) => S) =>
  (seed: S): OperatorFunction<T, S> => scan(update, seed);

const sum = (state: number, value: number) => state + value;
const runningSum = scanWith(sum);
const fromZero = runningSum(0);
const fromTen = runningSum(10);

// Configure once. Applying this operator to an Observable builds a description.
const firstTwoValues = take<number>(2);
const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));

clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 1, b: 2, c: 3 };
  const tens = { x: 10, y: 20, z: 30 };
  // Every reader gets an independent execution. Two spellings, same output.
  const data$ = cold<number>('-a-b-c-|', values);
  const full = '^------!';
  const labels = { a: '6 km', b: '12 km', c: '18 km' };
  const zero = { a: 1, b: 3, c: 6 };
  const ten = { a: 11, b: 13, c: 16 };
  const byCall$ = asUnary(data$);
  const byPipe$ = data$.pipe(distance);
  deepStrictEqual(data$.subscriptions, []);
  expectObservable(byCall$).toBe('-a-b-c-|', labels);
  expectObservable(byPipe$).toBe('-a-b-c-|', labels);
  expectObservable(fromZero(data$)).toBe('-a-b-c-|', zero);
  expectObservable(data$.pipe(scan(sum, 0))).toBe('-a-b-c-|', zero);
  expectObservable(data$.pipe(fromTen)).toBe('-a-b-c-|', ten);
  expectObservable(data$.pipe(scan(sum, 10))).toBe('-a-b-c-|', ten);
  expectObservable(data$.pipe(scan(sum))).toBe('-a-b-c-|', zero);
  expectSubscriptions(data$.subscriptions).toBe(Array(7).fill(full));

  // On an empty input the seeded scan still emits no seed.
  const empty$ = cold<number>('---|');
  expectObservable(empty$.pipe(fromTen)).toBe('---|');
  expectSubscriptions(empty$.subscriptions).toBe('^--!');

  const source$ = cold<number>('-a-b-c-|', values);
  const tens$ = cold<number>('-x-y-z-|', tens);
  const first$ = firstTwoValues(source$);
  const more$ = tens$.pipe(firstTwoValues);
  deepStrictEqual(source$.subscriptions, []);
  deepStrictEqual(tens$.subscriptions, []);

  // The clock subscribes A at 0 ms and B at 2 ms. Each starts at zero.
  expectObservable(first$).toBe('-a-(b|)', values);
  expectObservable(first$, '--^').toBe('---a-(b|)', values);
  expectObservable(more$).toBe('-x-(y|)', tens);
  expectSubscriptions(source$.subscriptions).toBe(['^--!', '--^--!']);
  expectSubscriptions(tens$.subscriptions).toBe('^--!');

  // Share the source. Each reader still has a separate counter.
  const input$ = cold<number>('-a-b-c-|', values);
  const privateCounts$ = input$.pipe(share(), firstTwoValues);
  expectObservable(privateCounts$).toBe('-a-(b|)', values);
  expectObservable(privateCounts$, '--^').toBe('---b-(c|)', values);
  expectSubscriptions(input$.subscriptions).toBe('^----!');

  // Share the result. Both readers now use one counter.
  const output$ = cold<number>('-a-b-c-|', values);
  const sharedCount$ = output$.pipe(firstTwoValues, share());
  expectObservable(sharedCount$).toBe('-a-(b|)', values);
  expectObservable(sharedCount$, '--^').toBe('---(b|)', values);
  expectSubscriptions(output$.subscriptions).toBe('^--!');

  // A short source, an error and an early departure.
  const short$ = cold<number>('-a-|', values);
  const failed$ = cold<number>('-a-#', values);
  const stopped$ = cold<number>('-a-b-c-|', values);
  expectObservable(short$.pipe(firstTwoValues)).toBe('-a-|', values);
  expectObservable(failed$.pipe(firstTwoValues)).toBe('-a-#', values);
  expectObservable(stopped$.pipe(firstTwoValues), '^-!').toBe('-a', values);
  expectSubscriptions(short$.subscriptions).toBe('^--!');
  expectSubscriptions(failed$.subscriptions).toBe('^--!');
  expectSubscriptions(stopped$.subscriptions).toBe('^-!');
});
console.log('Passed 1,270 count/list cases, 18 readers and 16 source subscription intervals.');
