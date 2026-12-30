// FP101x Lesson 004 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual, ok } from 'node:assert/strict';
import { map, reduce, scan, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

type Totals = Readonly<{ sum: bigint; count: bigint }>;
const empty: Totals = { sum: 0n, count: 0n };
const add = ({ sum, count }: Totals, n: bigint): Totals =>
  ({ sum: sum + n, count: count + 1n });

const finish = ({ sum, count }: Totals): bigint | null => {
  if (count === 0n) return null;
  // BigInt division truncates toward zero. Haskell div rounds down.
  const quotient = sum / count;
  return sum % count < 0n ? quotient - 1n : quotient;
};

const average = (ns: readonly bigint[]) => finish(ns.reduce(add, empty));
const finalAverage = (source$: Observable<bigint>) =>
  source$.pipe(reduce(add, empty), map(finish));
const runningAverage = (source$: Observable<bigint>) =>
  source$.pipe(scan(add, empty), map(finish));

deepStrictEqual(average([1n, 2n, 3n, 4n, 5n]), 3n);
deepStrictEqual(average([-1n, 0n]), -1n);
deepStrictEqual(average([-3n, -1n]), -2n);

// The floor q is characterized by q * count <= sum < (q + 1) * count.
const checkLists = (ns: readonly bigint[]): number => {
  const q = average(ns);
  if (ns.length === 0) deepStrictEqual(q, null);
  else {
    const sum = ns.reduce((a, b) => a + b, 0n);
    const count = BigInt(ns.length);
    ok(q !== null && q * count <= sum && sum < (q + 1n) * count);
  }
  if (ns.length === 7) return 1;
  return 1 + [-2n, 0n, 1n].reduce((total, n) => total + checkLists([...ns, n]), 0);
};
const checked = checkLists([]);
deepStrictEqual(checked, 3280);

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 1n, b: 2n, c: 3n, d: 4n, e: 5n, n: -1n, z: 0n };
  const results = { ...values, x: null };
  // Two independent subscriptions per case. One frame is one virtual millisecond.
  const check = (input: string, final: string, running: string, lifetime: string, cancel = false) => {
    const source$ = cold<bigint>(input, values);
    const stop = cancel ? lifetime : undefined;
    expectObservable(finalAverage(source$), stop).toBe(final, results);
    expectObservable(runningAverage(source$), stop).toBe(running, results);
    expectSubscriptions(source$.subscriptions).toBe([lifetime, lifetime]);
  };
  check('-a-b-c-d-e-|', '-----------(c|)', '-a-a-b-b-c-|', '^----------!');
  check('-n-z-|', '-----(n|)', '-n-n-|', '^----!');
  check('---|', '---(x|)', '---|', '^--!');
  check('-a-b-#', '-----#', '-a-a-#', '^----!');
  check('-a-b-c-d-e-|', '----', '-a-a', '^---!', true);
});
console.log(`Passed ${checked} list checks and five virtual-time scenarios.`);
