# 006 · Which RxJS operator factories take several arguments together?

[Haskell lesson](README.md) · [TypeScript and RxJS experiment](experiment.md) · [Run the examples](curried.mts) · [Reproduce the inventory](audit-operators.mjs)

**RxJS 7.8.2** · 41 factory names have a non-deprecated call that can take two or more configuration arguments together. Only four always require at least two. The difference matters when we try to supply a seed, a time interval or a concurrency limit later.

## Two different questions

1. **How many inputs does the operator accept?** An [`OperatorFunction<T, R>`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/types.ts#L26-L40) is a unary function from `Observable<T>` to `Observable<R>`. That is the shape that fits into `pipe`.
2. **How do we supply the configuration?** A factory can take no arguments, one argument, an options object, several positional arguments or a variable number. It returns the operator. Each call in a fully curried version takes one argument.

Consider the seeded form of [`scan`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/scan.ts). We can supply the source separately, but RxJS groups the update and seed in one call.

| Expression | What we get |
| --- | --- |
| `scan(sum, 0)` | A unary operator with its seed fixed |
| `scan(sum)` | A unary operator using the first emission as its initial state |
| `scan(sum)(0)` | A type error. The next input must be an Observable. |
| `scanWith(sum)(0)` | Our explicitly curried helper, ready to receive the source |

## Complete inventory

Count **configuration arguments at the factory call**. Exclude the source applied afterwards. An object with five fields is one argument. A callback with three parameters also counts as one argument. We classify overloads separately and then report each exported name once.

| Group | Configuration call | Count | Names |
| --- | --- | ---: | --- |
| A | Requires multiple arguments in every current overload | 4 | `bufferToggle`, `mergeScan`, `switchScan`, `windowToggle` |
| B | Allows extra positional arguments in a current overload | 28 | `auditTime`, `bufferCount`, `bufferTime`, `connect`, `debounceTime`, `delay`, `distinct`, `distinctUntilChanged`, `distinctUntilKeyChanged`, `elementAt`, `expand`, `first`, `groupBy`, `last`, `mergeMap`, `observeOn`, `reduce`, `sampleTime`, `scan`, `sequenceEqual`, `shareReplay`, `subscribeOn`, `takeWhile`, `throttle`, `throttleTime`, `timeout`, `windowCount`, `windowTime` |
| C | Accepts a variable number of arguments | 9 | `combineLatestWith`, `concatWith`, `endWith`, `mergeWith`, `onErrorResumeNextWith`, `raceWith`, `startWith`, `withLatestFrom`, `zipWith` |

The 41 names in A–C are the practical list for new code. Some of them also support one argument. For example, `mergeMap(project)` and `mergeMap(project, 2)` are both valid. `mergeMap(project)(2)` would try to use `2` as the source. For a variadic factory such as `startWith`, a chain of one-argument calls would need a way to declare when configuration ends.

### Compatibility forms

| Group | Configuration call | Count | Names |
| --- | --- | ---: | --- |
| D | Multiple arguments only in deprecated overloads of a current name | 10 | `concatMap`, `delayWhen`, `every`, `exhaustMap`, `filter`, `find`, `findIndex`, `map`, `switchMap`, `tap` |
| E | Deprecated name accepting multiple arguments | 15 | `combineLatest`, `concat`, `concatMapTo`, `flatMap`, `merge`, `mergeMapTo`, `multicast`, `onErrorResumeNext`, `partition`, `pluck`, `publishReplay`, `race`, `switchMapTo`, `timeoutWith`, `zip` |

Including D and E gives **66 names** that accept multiple configuration arguments somewhere in the 7.8.2 declarations. In group D, the familiar one-argument form remains available. For example, [`map(project, thisArg)`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/operators/map.ts#L5-L7) uses a deprecated second argument. `map(project)` remains current. In E, `timeoutWith` is the fifth name that requires multiple arguments in every overload.

### Remaining names

| Group | Configuration call | Count | Names |
| --- | --- | ---: | --- |
| F | At most one argument, including a one-argument form | 36 | `audit`, `buffer`, `bufferWhen`, `catchError`, `combineAll`, `combineLatestAll`, `count`, `debounce`, `defaultIfEmpty`, `finalize`, `mapTo`, `max`, `mergeAll`, `min`, `publish`, `publishBehavior`, `repeat`, `repeatWhen`, `retry`, `retryWhen`, `sample`, `share`, `single`, `skip`, `skipLast`, `skipUntil`, `skipWhile`, `take`, `takeLast`, `takeUntil`, `throwIfEmpty`, `timeInterval`, `timestamp`, `window`, `windowWhen`, `zipAll` |
| G | Zero arguments only | 12 | `concatAll`, `dematerialize`, `exhaust`, `exhaustAll`, `ignoreElements`, `isEmpty`, `materialize`, `pairwise`, `publishLast`, `refCount`, `switchAll`, `toArray` |

The last two groups include legacy names. `take(2)` is a useful example of the two-stage shape. `pairwise()` takes no configuration. Both produce unary operators. Currying alone cannot tell us when a source runs or whether readers share its execution.

## Supply the seed later

```ts
import { scan, type OperatorFunction } from 'rxjs'

const scanWith = <T, S>(update: (state: S, value: T, index: number) => S) =>
  (seed: S): OperatorFunction<T, S> => scan(update, seed)

const sum = (state: number, value: number) => state + value
const runningSum = scanWith(sum)
const fromZero = runningSum(0)
const fromTen = runningSum(10)
```

For a source emitting 1, 2 and 3, `source$.pipe(fromZero)` produces 1, 3 and 6. Reuse the same update in `source$.pipe(fromTen)` and the results are 11, 13 and 16. Neither seed is automatically emitted. The [executable checks](curried.mts) compare both with the built-in seeded call and check the unseeded case. This helper covers a stable state type and an explicit seed.

## Scope and reproduction

We examined the public TypeScript declarations for [`rxjs/operators`](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/operators/index.ts) and the [root entry point](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/index.ts). The former exports 113 runtime names. The latter contributes `onErrorResumeNextWith` to the union. Of the 114 names, 90 have a non-deprecated form. Aliases are counted by name. For example, `flatMap` and `mergeMap` refer to the same implementation.

Use the pipeable versions of `combineLatest`, `concat`, `merge`, `onErrorResumeNext`, `partition`, `race` and `zip` from `rxjs/operators` for this count. The same spellings at the package root are different functions. The deprecated pipeable `partition` is an important exception to the ordinary result shape. Its unary function returns a **pair** of Observables. It is included in the export inventory. Standalone creation functions, `pipe` itself and user-written operators are outside this inventory.

Run in this directory using Node.js 24. The audit reads the declaration of each overload, checks deprecation tags including aliases, and checks every row against this page. JavaScript’s `Function.length` alone would miss overloads and rest arguments.

```bash
npm install --no-save --package-lock=false rxjs@7.8.2 typescript@5.9.3 @types/node@24
node audit-operators.mjs
node curried.mts
```
