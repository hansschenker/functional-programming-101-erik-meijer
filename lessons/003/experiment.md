# 003 · Can we put the two parts back together?

[Lesson notes](README.md) · [Runnable example and tests](split.mts)

*Optional study exercise · TypeScript and RxJS 7.8.2*

Split `[1,2,3,4,5]` after the second element. Joining `[1,2]` to `[3,4,5]` gives the original list. What happens if the five numbers arrive over time and we start listening for the rest only after receiving the first two?

## One list

For a finite list of integers and a nonnegative count, try this in GHCi.

```haskell
let xs = [1,2,3,4,5]
take 2 xs ++ drop 2 xs == xs
```

Both functions see the same list. The result is `True`. In [split.mts](split.mts), the pure TypeScript function `splitAt(n, xs)` returns the same two parts as frozen arrays. A count of zero leaves the entire list in the second part. A count beyond the end leaves the second part empty.

## Two subscriptions

The source offers 1, 2, 3, 4 and 5 at virtual times 1, 3, 5, 7 and 9 ms, then completes at 11 ms. An on-demand source measures those times from each subscription. A live source uses one shared clock and has no replay here.

`take(2)` passes the first two values and closes its subscription at 3 ms. Only then does `concat` subscribe to the second branch. **Which two values will `skip(2)` see first?**

```ts
const joined$ = concat(source$.pipe(take(2)), source$.pipe(skip(2)));
```

| Source | Values skipped | Output values | Output times in ms | End |
| --- | --- | --- | --- | --- |
| Independent, repeatable runs | 1, 2 | 1, 2, 3, 4, 5 | 1, 3, 8, 10, 12 | Completes at 14 ms |
| One live run without replay | 3, 4 | 1, 2, 5 | 1, 3, 9 | Completes at 11 ms |
| Independent runs, cancelled at 7 ms | 1, 2 | 1, 2 | 1, 3 | Second subscription closes at 7 ms |

For the repeatable source, the values match the list but the timing changes. On the live source, 1 and 2 have already gone by when the second branch joins. Cancelling the independent run stops delivery without a completion signal.

## Verification

With Node.js 24, run these commands in a folder containing [split.mts](split.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node split.mts
```

The checks passed for 2,369 list and count pairs. The virtual clock confirmed the outputs and subscription intervals in all three rows.
