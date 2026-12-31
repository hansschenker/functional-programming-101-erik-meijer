// FP101x Lesson 005 · Node.js 24 and RxJS 7.8.2
import { deepStrictEqual } from 'node:assert/strict';
import { filter, map, share, toArray, type Observable } from 'rxjs';
import { TestScheduler } from 'rxjs/testing';

type Row = readonly [name: string, present: boolean];
type Rows = readonly Row[];
type Columns = readonly [names: readonly string[], flags: readonly boolean[]];

const isPresent = ([, present]: Row) => present;
const nameOf = ([name]: Row) => name;
const presentNames = (rows: Rows) => rows.filter(isPresent).map(nameOf);

const columnsOf = (rows: Rows): Columns =>
  [rows.map(nameOf), rows.map(isPresent)];

// Haskell's zip stops when either input runs out.
const zipRows = ([names, flags]: Columns): Rows =>
  names.slice(0, flags.length).map((name, i) => [name, flags[i]] as const);

const a: Row = ['Ada', true];
const b: Row = ['Bo', false];
const c: Row = ['Cy', true];
const register: Rows = [a, b, c];
deepStrictEqual(presentNames(register), ['Ada', 'Cy']);

// The type permits one flag for two names. A round trip loses Bo.
const uneven: Columns = [['Ada', 'Bo'], [true]];
deepStrictEqual(zipRows(uneven), [a]);
deepStrictEqual(columnsOf(zipRows(uneven)), [['Ada'], [true]]);

// Check every row list of length 0 through 6 over the three example rows.
const check = (rows: Rows): number => {
  deepStrictEqual(zipRows(columnsOf(rows)), rows);
  const expected: string[] = [];
  for (const [name, here] of rows) if (here) expected.push(name);
  deepStrictEqual(presentNames(rows), expected);
  if (rows.length === 6) return 1;
  return 1 + register.reduce((count, row) => count + check([...rows, row]), 0);
};
deepStrictEqual(check([]), 1093);

// The same question about a stream of rows and a stream of lists.
const oneAtATime = (rows$: Observable<Row>) =>
  rows$.pipe(filter(isPresent), map(nameOf));
const perList = (lists$: Observable<Rows>) => lists$.pipe(map(presentNames));
const atCompletion = (rows$: Observable<Row>) => perList(rows$.pipe(toArray()));

const clock = new TestScheduler((actual, expected) => deepStrictEqual(actual, expected));
clock.run(({ cold, expectObservable, expectSubscriptions }) => {
  const rows = { a, b, c };
  const names = { x: 'Ada', y: 'Cy' };
  const lists = { p: ['Ada', 'Cy'], e: [] };
  const full = '^------!';

  // Two private subscriptions to the rows. A separate source sends one list.
  const rows$ = cold<Row>('-a-b-c-|', rows);
  const lists$ = cold<Rows>('-----l-|', { l: register });
  expectObservable(oneAtATime(rows$)).toBe('-x---y-|', names);
  expectObservable(atCompletion(rows$)).toBe('-------(p|)', lists);
  expectObservable(perList(lists$)).toBe('-----p-|', lists);
  expectSubscriptions(rows$.subscriptions).toBe([full, full]);
  expectSubscriptions(lists$.subscriptions).toBe(full);

  // An empty list is a value. An empty stream sends no value.
  const noRows$ = cold<Row>('---|');
  const noLists$ = cold<Rows>('---|');
  const emptyList$ = cold<Rows>('-l-|', { l: [] });
  expectObservable(oneAtATime(noRows$)).toBe('---|');
  expectObservable(atCompletion(noRows$)).toBe('---(e|)', lists);
  expectObservable(perList(noLists$)).toBe('---|');
  expectObservable(perList(emptyList$)).toBe('-e-|', lists);
  expectSubscriptions(noRows$.subscriptions).toBe(['^--!', '^--!']);
  expectSubscriptions(noLists$.subscriptions).toBe('^--!');
  expectSubscriptions(emptyList$.subscriptions).toBe('^--!');

  const failed$ = cold<Row>('-a-b#', rows);
  expectObservable(oneAtATime(failed$)).toBe('-x--#', names);
  expectObservable(atCompletion(failed$)).toBe('----#');
  expectSubscriptions(failed$.subscriptions).toBe(['^---!', '^---!']);

  const stopped$ = cold<Row>('-a-b-c-|', rows);
  const leave = '^---!';
  expectObservable(oneAtATime(stopped$), leave).toBe('-x', names);
  expectObservable(atCompletion(stopped$), leave).toBe('');
  expectSubscriptions(stopped$.subscriptions).toBe([leave, leave]);

  // Two overlapping readers share one source. The late reader gets no replay.
  const source$ = cold<Row>('-a-b-c-|', rows);
  const shared$ = oneAtATime(source$).pipe(share());
  expectObservable(shared$, leave).toBe('-x', names);
  expectObservable(shared$, '--^').toBe('-----y-|', names);
  expectSubscriptions(source$.subscriptions).toBe(full);
});
console.log('Passed 1,093 row lists, uneven columns and 13 readers across 12 source subscriptions.');
