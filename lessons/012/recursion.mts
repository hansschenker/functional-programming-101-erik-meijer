// FP101x Lesson 012 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { reduce, scan } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// On short, dense arrays, each index marks the start of the remaining list.
const productRec = (xs: readonly number[]): number => {
  const go = (i: number): number => i === xs.length ? 1 : xs[i]! * go(i + 1);
  return go(0);
};

const foldr = <A, B>(step: (x: A, rest: B) => B, base: B, xs: readonly A[]): B => {
  const go = (i: number): B => i === xs.length ? base : step(xs[i]!, go(i + 1));
  return go(0);
};

const multiply = (x: number, y: number) => x * y;
const count = (_: unknown, rest: number) => 1 + rest;
const combine = (a: number, b: number) => 10 * a + b;
const digits = [2, 3, 4] as const;
deepStrictEqual(productRec(digits), 24);
deepStrictEqual(foldr(multiply, 1, digits), 24);
deepStrictEqual(foldr(combine, 0, digits), 90);
deepStrictEqual(digits.reduce(combine, 0), 234);

// Compare both definitions with an independent left-to-right calculation.
type Numbers = readonly number[];
const lists = (n: number): readonly Numbers[] => n === 0 ? [[]] :
  lists(n - 1).flatMap(xs => [-1, 0, 2].map(x => [...xs, x]));
const inputs = Array.from({length: 8}, (_, n) => lists(n)).flat();
deepStrictEqual(inputs.length, 3280);
for (const xs of inputs) {
  const expected = xs.reduce(multiply, 1);
  deepStrictEqual(productRec(xs), expected);
  deepStrictEqual(foldr(multiply, 1, xs), expected);
  deepStrictEqual(foldr(count, 0, xs), xs.length);
}

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 2, b: 3, c: 4 };
  const products = { x: 2, y: 6, z: 24 };
  const source$ = cold<number>('-a-b-c-|', values);
  const final$ = source$.pipe(reduce(multiply, 1));
  const running$ = source$.pipe(scan(multiply, 1));
  expectObservable(final$).toBe('-------(z|)', products);
  expectObservable(running$).toBe('-x-y-z-|', products);

  // Stop after the last value and before completion.
  const cancel = '^-----!';
  expectObservable(final$, cancel).toBe('------');
  expectObservable(running$, cancel).toBe('-x-y-z', products);

  const numbers = { x: 2, y: 23, z: 234 };
  expectObservable(source$.pipe(reduce(combine, 0))).toBe('-------(z|)', numbers);
  expectObservable(source$.pipe(scan(combine, 0))).toBe('-x-y-z-|', numbers);
  const full = '^------!';
  expectSubscriptions(source$.subscriptions).toBe([full, full, cancel, cancel, full, full]);

  const empty$ = cold<number>('---|');
  expectObservable(empty$.pipe(reduce(multiply, 1))).toBe('---(s|)', { s: 1 });
  expectObservable(empty$.pipe(scan(multiply, 1))).toBe('---|');
  expectSubscriptions(empty$.subscriptions).toBe(['^--!', '^--!']);

  const failed$ = cold<number>('-a-b--#', values);
  expectObservable(failed$.pipe(reduce(multiply, 1))).toBe('------#');
  expectObservable(failed$.pipe(scan(multiply, 1))).toBe('-x-y--#', products);
  expectSubscriptions(failed$.subscriptions).toBe([cancel, cancel]);
});
console.log('Passed 3,280 lists and ten timed runs, including all source subscription intervals.');
