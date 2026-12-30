# 004 · When is an average ready?

[Lesson notes](README.md) · [Runnable example and tests](average.mts)

*Optional study exercise · TypeScript and RxJS 7.8.2*

## One list

Try the lecture’s definition in GHCi. Predict the second result before pressing Enter.

```haskell
let average ns = sum ns `div` length ns
average [1,2,3,4,5]
average [-1,0]
```

The results are `3` and `-1`. Haskell’s `div` rounds down, so half of −1 becomes −1. The definition requires a nonempty list because an empty list gives a divisor of zero. The [TypeScript exercise](average.mts) uses exact integer arithmetic and chooses `null` for an empty input.

## Two ways to report an average

Suppose the numbers 1 through 5 arrive at 1, 3, 5, 7 and 9 ms. The source completes at 11 ms. **What can we report at 5 ms?**

Both calculations keep the sum and count. The running calculation can already report `div 6 3`, giving `2`. The final calculation waits for completion. Keeping the exact totals avoids feeding rounded answers back into the next calculation.

| Source behavior | Final average with `reduce` | Running average with `scan` |
| --- | --- | --- |
| All five values | `3` at 11 ms | `1, 1, 2, 2, 3` at the five arrival times |
| −1 and 0 at 1 and 3 ms, completion at 5 ms | `-1` at 5 ms | `-1, -1` at 1 and 3 ms |
| Empty, completion at 3 ms | `null` at 3 ms | Completes without a value |
| Error at 5 ms after 1 and 2 | Only the error | Two results of `1`, then the error |
| Cancellation at 4 ms after 1 and 2 | No result | Two results of `1` |

The virtual clock sets the arrival times. Each subscription starts an independent, repeatable run, with no shared execution. Cancellation closes the subscription without a completion signal.

```ts
const final$ = source$.pipe(reduce(add, empty), map(finish));
const running$ = source$.pipe(scan(add, empty), map(finish));
```

## Verification

With Node.js 24, run these commands in a folder containing [average.mts](average.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node average.mts
```

The tests passed for all 3,280 lists of length zero through seven over `{-2,0,1}`. We also compared the 3,279 nonempty cases with the Haskell definition in GHC 9.6.6. All matched. The virtual clock confirmed the outputs and subscription intervals in all five scenarios.
