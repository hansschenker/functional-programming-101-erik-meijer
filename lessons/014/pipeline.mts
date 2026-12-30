// FP101x Lesson 014 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { filter, map, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

type Predicate<A> = (value: A) => boolean;
const both = <A,>(p: Predicate<A>, q: Predicate<A>): Predicate<A> =>
  x => p(x) && q(x);
const even = (x: number) => x % 2 === 0;
const aboveTwo = (x: number) => x > 2;
const double = (x: number) => x * 2;
const keep = both(even, aboveTwo);

// Two ways to filter an immutable input. Both preserve order and duplicates.
const separate = (xs: readonly number[]) => xs.filter(even).filter(aboveTwo).map(double);
const combined = (xs: readonly number[]) => xs.filter(keep).map(double);
const input = [1, 2, 3, 4, 5, 6];
deepStrictEqual(combined(input), [8, 12]);

const checkLists = (xs: readonly number[]): number => {
  const expected = xs.flatMap(x => x % 2 === 0 && x > 2 ? [2 * x] : []);
  deepStrictEqual(separate(xs), expected);
  deepStrictEqual(combined(xs), expected);
  if (xs.length === 5) return 1;
  return 1 + [1, 2, 4, 6].reduce((n, x) => n + checkLists([...xs, x]), 0);
};
const checked = checkLists([]);
deepStrictEqual(checked, 1365);

// Each pipeline subscribes independently to the same repeatable description.
const separateStream = (source$: Observable<number>) =>
  source$.pipe(filter(even), filter(aboveTwo), map(double));
const combinedStream = (source$: Observable<number>) =>
  source$.pipe(filter(keep), map(double));

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, x: 8, y: 12 };
  const schedule = '-a-b-c-d-e-f-|';
  const compare = (source: string, output: string, lifetime: string, stop?: string) => {
    const source$ = cold<number>(source, values);
    expectObservable(separateStream(source$), stop).toBe(output, values);
    expectObservable(combinedStream(source$), stop).toBe(output, values);
    expectSubscriptions(source$.subscriptions).toBe([lifetime, lifetime]);
  };
  compare(schedule, '-------x---y-|', '^------------!');
  compare('-a-b-c-d-#', '-------x-#', '^--------!');
  compare(schedule, '-------x', '^-------!', '^-------!');
  compare('---|', '---|', '^--!');

  // Index 0 after filtering means the first even value, here 2.
  // Index 0 inside a combined predicate means the first source value, here 1.
  const source$ = cold<number>(schedule, values);
  const staged$ = source$.pipe(filter(even), filter((_, i) => i === 0), map(double));
  const merged$ = source$.pipe(filter((x, i) => even(x) && i === 0), map(double));
  expectObservable(staged$).toBe('---d---------|', values);
  expectObservable(merged$).toBe('-------------|');
  expectSubscriptions(source$.subscriptions).toBe(['^------------!', '^------------!']);
});
console.log(`Passed ${checked} list cases and five virtual-time scenarios, including the index counterexample.`);
