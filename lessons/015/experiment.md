# 015 · Can one subscription compute two totals?

[Lesson notes](README.md) · [Runnable example and tests](fold.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## One list

A report needs both the sum and the product of four readings. What should the report say when there are no readings? Start with a sum of 0 and a product of 1. Each step updates both parts of the same pair.

Try these expressions in GHCi.

```haskell
let xs = [1,2,3,4] :: [Int]
(foldr (+) 0 xs, foldr (*) 1 xs)
foldr (\x (s,p) -> (x+s, x*p)) (0,1) xs
```

Both give `(10,24)`. This is the **banana split rule** in action. Two folds over the same finite list become one fold whose result is a pair. The two calculations keep their own seeds and steps.

## Does the direction matter?

Subtraction makes the grouping visible.

| GHCi | Grouping | Result |
| --- | --- | --- |
| `foldr (-) 0 xs` | `1 - (2 - (3 - (4 - 0)))` | `-2` |
| `foldl (-) 0 xs` | `(((0 - 1) - 2) - 3) - 4` | `-10` |

For a dense, finite array, TypeScript’s `reduceRight` can reproduce the first grouping. Its callback receives the accumulated result first. The adapter gives the Haskell-style step its element first.

```ts
const foldr = <A, B>(step: (x: A, rest: B) => B, seed: B, xs: readonly A[]): B =>
  xs.reduceRight((rest, x) => step(x, rest), seed);
```

The array version visits every position. Haskell’s lazy `foldr` can sometimes return an answer without inspecting the whole list.

## Values over time

The source delivers 1, 2, 3 and 4 at 1, 3, 5 and 7 ms. It completes at 9 ms. **When does the subscriber receive the report?**

The running pair changes from `[0,1]` to `[1,1]`, `[3,2]`, `[6,6]` and `[10,24]`. RxJS `reduce` updates its accumulator in arrival order. It emits the final pair only when the source completes. These small integers give exact sums and products in either grouping. Floating-point rounding can break that agreement.

```ts
const totals$ = source$.pipe(reduce(accumulate, empty));
const left$ = source$.pipe(reduce(subtract, 0));
const right$ = source$.pipe(toArray(), map(fromRight));
```

Here `empty` is the pair `[0,1]`. The paired calculation retains only the running totals. The right-subtraction example buffers all readings to apply the array fold after completion. This approach needs a finite input and uses space proportional to its length.

| Independent run | Output | End |
| --- | --- | --- |
| Paired totals | `[10,24]` at 9 ms | Completion at 9 ms |
| Left subtraction | `-10` at 9 ms | Completion at 9 ms |
| Buffered right subtraction | `-2` at 9 ms | Completion at 9 ms |
| Subscribe to totals at 4 ms | `[10,24]` at 13 ms | Completion at 13 ms |
| Cancel totals at 8 ms, after all four readings | None | Silent cancellation at 8 ms |
| Empty source | `[0,1]` at 3 ms | Completion at 3 ms |
| Source fails after three readings | None | Error at 6 ms |

Each subscription starts its own cold source. The test scheduler controls the clock. There is no sharing. The subscriber who joins at 4 ms receives a fresh run, with the first reading at 5 ms.

**Takeaway.** Pairing two folds lets one subscription compute two results. Changing the direction of a fold requires a separate argument about the operation.

## Verification

With Node.js 24, run these commands in a folder containing [fold.mts](fold.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node fold.mts
```

The checks compared both ways of calculating the pair, the arrival-order calculation and right subtraction on all 1,365 lists of lengths zero through five over `{0,1,2,4}`. The virtual clock verified the output and subscription interval of all seven runs.
