// FP101x Lesson 016 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { every, filter, findIndex, map, pipe, skipWhile, takeWhile, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

type Predicate<A> = (x: A) => boolean;
// In compose(f, g), the value travels through g: A → B, then f: B → C.
const compose = <A, B, C>(f: (b: B) => C, g: (a: A) => B) => (x: A) => f(g(x));
const even = (x: number) => x % 2 === 0;
const not = (b: boolean) => !b;
const odd = compose(not, even);
const oddInFlowOrder = pipe(even, not);

// Every value passes exactly when there is no counterexample.
const some = <A,>(p: Predicate<A>) => (xs: readonly A[]) => xs.some(p);
const all = <A,>(p: Predicate<A>) => compose(not, some(compose(not, p)));

// One search for the first failure gives both sides of the split.
const span = <A,>(p: Predicate<A>, xs: readonly A[]) => {
  const i = xs.findIndex(compose(not, p));
  const cut = i < 0 ? xs.length : i;
  return [xs.slice(0, cut), xs.slice(cut)] as const;
};
const example = [2, 4, 1, 6];
deepStrictEqual(span(even, example), [[2, 4], [1, 6]]);
deepStrictEqual(example.filter(even), [2, 4, 6]);
deepStrictEqual(example.map(odd), [false, false, true, false]);

// ASCII examples only. Data.Char in Haskell also covers other characters.
const letter = (c: string) => /^[A-Za-z]$/.test(c);
const space = (c: string) => c === ' ';
const text = [...'abc def'];
deepStrictEqual(all(letter)(text), false);
deepStrictEqual(some(space)(text), true);
deepStrictEqual(span(letter, text).map(xs => xs.join('')), ['abc', ' def']);
deepStrictEqual(span(space, [...'  abc'])[1].join(''), 'abc');

// Check the split and the two quantifiers on dense finite integer arrays.
const check = (xs: readonly number[]): number => {
  const [prefix, suffix] = span(even, xs);
  deepStrictEqual([...prefix, ...suffix], xs);
  deepStrictEqual(prefix.every(even), true);
  deepStrictEqual(suffix.length === 0 || odd(suffix[0]), true);
  deepStrictEqual(xs.map(odd), xs.map(oddInFlowOrder));
  deepStrictEqual(all(even)(xs), xs.every(even));
  deepStrictEqual(xs.some(even), !xs.every(odd));
  if (xs.length === 6) return 1;
  return 1 + [1, 2, 4].reduce((n, x) => n + check([...xs, x]), 0);
};
deepStrictEqual(check([]), 1093);

const any = <A,>(p: Predicate<A>) => (source$: Observable<A>) =>
  source$.pipe(findIndex(p), map(i => i >= 0));

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const values = { a: 2, b: 4, c: 1, d: 6 };
  const answers = { t: true, f: false };
  const full = '^--------!';
  const hit = '^!';
  const boundary = '^----!';
  const source$ = cold<number>('-a-b-c-d-|', values);
  expectObservable(source$.pipe(every(even))).toBe('-----(f|)', answers);
  expectObservable(source$.pipe(any(even))).toBe('-(t|)', answers);
  expectObservable(source$.pipe(takeWhile(even))).toBe('-a-b-|', values);
  expectObservable(source$.pipe(skipWhile(even))).toBe('-----c-d-|', values);
  expectObservable(source$.pipe(filter(even))).toBe('-a-b---d-|', values);
  expectObservable(source$.pipe(map(odd))).toBe('-f-f-t-f-|', answers);
  expectObservable(source$.pipe(map(even), map(not))).toBe('-f-f-t-f-|', answers);
  expectSubscriptions(source$.subscriptions).toBe([boundary, hit, boundary, full, full, full, full]);

  // Without a counterexample or match, the Boolean answer needs completion.
  const evens$ = cold<number>('-a-b-|', values);
  expectObservable(evens$.pipe(every(even))).toBe('-----(t|)', answers);
  expectObservable(evens$.pipe(any(odd))).toBe('-----(f|)', answers);
  expectObservable(evens$.pipe(takeWhile(even))).toBe('-a-b-|', values);
  expectObservable(evens$.pipe(skipWhile(even))).toBe('-----|');
  expectSubscriptions(evens$.subscriptions).toBe(Array(4).fill(boundary));

  const empty$ = cold<number>('---|');
  expectObservable(empty$.pipe(every(even))).toBe('---(t|)', answers);
  expectObservable(empty$.pipe(any(even))).toBe('---(f|)', answers);
  expectObservable(empty$.pipe(takeWhile(even))).toBe('---|');
  expectObservable(empty$.pipe(skipWhile(even))).toBe('---|');
  expectSubscriptions(empty$.subscriptions).toBe(Array(4).fill('^--!'));

  // The same failure reaches only the subscriptions still open at 6 ms.
  const failed$ = cold<number>('-a-b-c#', values);
  expectObservable(failed$.pipe(every(even))).toBe('-----(f|)', answers);
  expectObservable(failed$.pipe(any(even))).toBe('-(t|)', answers);
  expectObservable(failed$.pipe(takeWhile(even))).toBe('-a-b-|', values);
  expectObservable(failed$.pipe(skipWhile(even))).toBe('-----c#', values);
  expectObservable(failed$.pipe(filter(even))).toBe('-a-b--#', values);
  expectSubscriptions(failed$.subscriptions).toBe([boundary, hit, boundary, '^-----!', '^-----!']);

  // The reader leaves at 4 ms, before 1 arrives.
  const cancelled$ = cold<number>('-a-b-c-d-|', values);
  const leave = '^---!';
  expectObservable(cancelled$.pipe(every(even)), leave).toBe('');
  expectObservable(cancelled$.pipe(any(odd)), leave).toBe('');
  expectObservable(cancelled$.pipe(takeWhile(even)), leave).toBe('-a-b', values);
  expectObservable(cancelled$.pipe(skipWhile(even)), leave).toBe('');
  expectSubscriptions(cancelled$.subscriptions).toBe(Array(4).fill(leave));
});
console.log('Passed 1,093 list cases and 24 timed runs with source subscription checks.');
