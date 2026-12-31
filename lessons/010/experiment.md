# 010 · Does a dependent generator determine the order of arrival?

[Lesson notes](README.md) · [Runnable example and tests](generators.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## Which pairs belong together?

On slide 7, each choice of `x` determines where the next generator starts.

```haskell
[(x,y) | x <- [1..3], y <- [x..3]]
```

| First choice | Values of y | Pairs in this row |
| --- | --- | --- |
| 1 | 1, 2, 3 | (1,1), (1,2), (1,3) |
| 2 | 2, 3 | (2,2), (2,3) |
| 3 | 3 | (3,3) |

**Why six pairs?** The rows have three, two and one element. Haskell finishes each row before moving to the next. We could also start from all nine candidates and keep just the ones that pass a guard.

```haskell
[(x,y) | x <- [1..3], y <- [1..3], y >= x]
```

For small finite arrays the same choice appears in TypeScript. Here `range` includes both endpoints. The inner `map` builds a row and the outer `flatMap` joins the rows in order.

```ts
const dependent = (n: number) =>
  range(1, n).flatMap(x => range(x, n).map(y => pair(x, y)));

const guarded = (n: number) =>
  range(1, n).flatMap(x => range(1, n).filter(y => y >= x).map(y => pair(x, y)));
```

For a nonnegative integer bound `n`, the dependent version generates exactly `n * (n + 1) / 2` candidates. The guarded version considers `n * n` candidates and keeps the same pairs in the same order.

## Values over time

Imagine each row arrives from a separate source. **Can (2,2) arrive before (1,2)?** The answer depends on when the second row starts.

In our experiment, subscribing starts a cold source that sends 1, 2 and 3 at 1, 2 and 3 ms and completes at 4 ms. Each row sends its first value 2 ms after its own subscription, sends any remaining values 4 ms apart and completes 2 ms after its last value. The sources and virtual clock supply these times.

| What happens | Queue with `concatMap` | Allow overlap with `mergeMap` |
| --- | --- | --- |
| Rows start at | 1, 13, 21 ms | 1, 2, 3 ms |
| First three pairs | (1,1) at 3 ms, (1,2) at 7 ms, (1,3) at 11 ms | (1,1) at 3 ms, (2,2) at 4 ms, (3,3) at 5 ms |
| Remaining pairs | (2,2) at 15 ms, (2,3) at 19 ms, (3,3) at 23 ms | (1,2) at 7 ms, (2,3) at 8 ms, (1,3) at 11 ms |
| Output completes | 25 ms | 13 ms |
| Cancel instead at 6 ms | One pair received. Close row 1 and discard queued inputs 2 and 3. | Three pairs received. Close all three rows. |

Both full runs produce the six pairs. Only the queued run preserves the Haskell order here. At 4 ms the outer source has finished, yet each run still has work to do. Cancellation stops that work silently. All four subscriptions are independent and nothing is shared.

The function `row` chooses the source for `x` and keeps that value available when a `y` arrives. Both descriptions use exactly the same function.

```ts
const row = (x: X) => ys[x].pipe(map(y => pair(x, y)));

const serial$ = xs$.pipe(concatMap(row));
const overlap$ = xs$.pipe(mergeMap(row));
```

**The dependency determines which values can occur in each row. The flattening policy determines when each row can start.**

## Verification

With Node.js 24, run these commands in a folder containing [generators.mts](generators.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node generators.mts
```

GHCi and TypeScript agreed that the dependent and guarded forms give identical lists for every bound from 0 through 100. The TypeScript checks also verify the count. Four virtual-time runs check the output and all 14 source subscriptions, including the two cancellations.
