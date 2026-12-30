// FP101x Lesson 003 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual, throws } from 'node:assert/strict';
import { concat, skip, take, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

// Split a finite list without changing it. Each part is shallowly frozen.
const splitAt = <T,>(n: number, xs: readonly T[]) => {
  if (!Number.isSafeInteger(n) || n < 0) throw new RangeError('Expected a nonnegative safe integer');
  return Object.freeze({
    prefix: Object.freeze(xs.slice(0, n)),
    rest: Object.freeze(xs.slice(n))
  });
};

deepStrictEqual(splitAt(2, [1, 2, 3, 4, 5]), { prefix: [1, 2], rest: [3, 4, 5] });
for (const n of [-1, 1.5, NaN, Infinity]) throws(() => splitAt(n, []), RangeError);

// Every list of up to five elements over {-1, 0, 1}, including repeated values.
const checkSplits = (xs: readonly number[]): number => {
  for (let n = 0; n <= xs.length + 1; n++) {
    const { prefix, rest } = splitAt(n, xs);
    deepStrictEqual(prefix.length, Math.min(n, xs.length));
    deepStrictEqual([...prefix, ...rest], xs);
  }
  const checks = xs.length + 2;
  if (xs.length === 5) return checks;
  return [-1, 0, 1].reduce((sum, x) => sum + checkSplits([...xs, x]), checks);
};
const checked = checkSplits([]);
deepStrictEqual(checked, 2369);

// concat subscribes to the second branch only when the first completes.
const rejoin = <T,>(n: number, source$: Observable<T>) =>
  concat(source$.pipe(take(n)), source$.pipe(skip(n)));

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, hot, expectObservable, expectSubscriptions }) => {
  const values = { a: 1, b: 2, c: 3, d: 4, e: 5 };
  const schedule = '-a-b-c-d-e-|';

  // Each subscription starts the same sequence again.
  const fresh$ = cold(schedule, values);
  expectObservable(rejoin(2, fresh$)).toBe('-a-b----c-d-e-|', values);
  expectSubscriptions(fresh$.subscriptions).toBe(['^--!', '---^----------!']);

  // One live producer, no replay. The second branch skips 3 and 4.
  const live$ = hot(schedule, values);
  expectObservable(rejoin(2, live$)).toBe('-a-b-----e-|', values);
  expectSubscriptions(live$.subscriptions).toBe(['^--!', '---^-------!']);

  // Cancel during the second subscription, before it can pass a value.
  const cancelled$ = cold(schedule, values);
  expectObservable(rejoin(2, cancelled$), '^------!').toBe('-a-b---', values);
  expectSubscriptions(cancelled$.subscriptions).toBe(['^--!', '---^---!']);
});
console.log(`Passed ${checked} split checks and all three virtual-time scenarios.`);
