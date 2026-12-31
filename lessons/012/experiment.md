# 012 · When is the product final?

[Lesson notes](README.md) · [Runnable example and tests](recursion.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## From the product to a fold

Suppose the product of the tail `[3,4]` is already known. What work remains for `[2,3,4]`? Multiply the head by that answer. The only other decision is what to return when the list runs out.

```haskell
productRec []     = 1
productRec (x:xs) = x * productRec xs
```

At [08:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=500), Meijer suggests making `(*)` and `1` parameters. Keep the recursion over the tail and replace the two choices.

```haskell
foldR _    base []     = base
foldR step base (x:xs) = step x (foldR step base xs)

productFold :: Num a => [a] -> a
productFold = foldR (*) 1

lengthFold :: [a] -> Int
lengthFold = foldR (\_ rest -> 1 + rest) 0
```

**A fold abstracts a recurring pattern of recursion.** Both functions get the answer for the tail. Product needs the current value too. Length can ignore it. [Lesson 015](../015/README.md) explores this pattern in more detail.

For short, dense arrays, an index can mark the start of each smaller problem. Compare the two recursive calls in [recursion.mts](recursion.mts).

```ts
const productRec = (xs: readonly number[]): number => {
  const go = (i: number): number => i === xs.length ? 1 : xs[i]! * go(i + 1);
  return go(0);
};

const foldr = <A, B>(step: (x: A, rest: B) => B, base: B, xs: readonly A[]): B => {
  const go = (i: number): B => i === xs.length ? base : step(xs[i]!, go(i + 1));
  return go(0);
};
```

This TypeScript version evaluates the tail before calling the step. It uses one pending call per item and can exhaust the stack on long arrays. Haskell can leave the tail unevaluated if the step ignores it.

## Values over time

The source supplies 2, 3 and 4 at 1, 3 and 5 ms. It completes at 7 ms. **At 5 ms we have 24. Can we know it is final?** Another factor could still arrive.

Seed both calculations with 1. Use `scan` for each updated product and `reduce` for the product at successful completion. Both update their accumulators in arrival order.

| Source or action | Seeded scan | Seeded reduce |
| --- | --- | --- |
| Complete at 7 ms | 2 at 1 ms, 6 at 3 ms, 24 at 5 ms. Complete at 7 ms. | 24 and completion at 7 ms. |
| Cancel at 6 ms | All three updates already arrived. Close silently. | Close silently without a value. |
| Complete empty at 3 ms | Complete without a value. | 1 and completion at 3 ms. |
| Fail at 6 ms after 2 and 3 | 2 and 6 already arrived. Forward the error. | Forward the error without a final product. |

The seed initializes the accumulator. It causes no initial emission. Each subscription starts its own cold source on the test scheduler’s virtual clock. The runs share no execution or state.

```ts
const multiply = (x: number, y: number) => x * y;
const running$ = source$.pipe(scan(multiply, 1));
const final$ = source$.pipe(reduce(multiply, 1));
```

## A test that exposes the grouping

With these small integers, multiplication gives 24 in either direction. Change the rule to `combine a b = 10*a + b` and the seed to zero.

| Calculation on 2, 3 and 4 | Result |
| --- | --- |
| Haskell `foldr combine 0 [2,3,4]` | `20 + (30 + (40 + 0)) = 90` |
| Haskell `foldl combine 0 [2,3,4]` | `((0*10 + 2)*10 + 3)*10 + 4 = 234` |
| RxJS `scan(combine, 0)` | 2, 23 and 234 as the digits arrive |
| RxJS `reduce(combine, 0)` | 234 on completion |

**Grouping determines how the answer is built. The choice between scan and reduce determines when a subscriber can see it.**

## Verification

With Node.js 24, run these commands in a folder containing [recursion.mts](recursion.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node recursion.mts
```

GHCi and TypeScript each checked product and length on all 3,280 lists of lengths zero through seven over `[-1,0,2]`. The RxJS tests checked the outputs and subscription intervals of ten runs.
