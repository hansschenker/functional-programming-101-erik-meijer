# 002 · Introduction, Part 2

[Course index](../../README.md) · [Original materials](../../inventory/README.md#chapter-0) · [Part 1](../001/README.md) · [Watch Part 2](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&list=PLV2NoRZ9uxVg&index=3) · [Reconstructed transcript](transcript.md) · [12 questions](questions.md)

**Can a sorting function put every number in order and still give the wrong answer?**

Try sorting `[3, 1, 4, 3, 2]`. The result `[1, 2, 3, 4]` looks tidy. It has lost a 3. That second 3 is a useful way into Erik Meijer's closing example, and into a question John Backus asked decades earlier. How can the way we write a program help us reason about its correctness?

Part 1 used `sum [1..10]` to show how expressions fit together. Here two of the expressions we combine are calls to the very function we are defining.

## From lambda calculus to Haskell

| Video | Period | People and languages | Idea to carry forward |
| --- | --- | --- | --- |
| [00:01](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=1s) | Opening | Erik Meijer | Trace a familiar feature back to the problem it helped solve. |
| [00:16](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=16s) | 1930s | Alonzo Church · lambda calculus | Defining and applying functions began as a mathematical question. Meijer points to JavaScript, Java 8 and C++ as places the idea resurfaced. |
| [01:47](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=107s) | 1950s | John McCarthy · Lisp | Functional expressions and variable assignment can coexist in one language. |
| [02:28](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=148s) | 1960s | Peter Landin · ISWIM | How much computation can we express using functions without assignment? |
| [02:53](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=173s) | 1970s | John Backus · FP | Combine functions in ways that let us reason about the result. Backus had also helped design Fortran. |
| [03:42](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=222s) | 1970s | Robin Milner and colleagues · ML | Automate repetitive proof steps. Infer types and reuse one definition at many types. |
| [05:21](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=321s) | 1970s–1980s | David Turner · SASL, KRC, Miranda | Delay evaluation until a result is needed. At [06:08](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=368s) Meijer recalls learning SASL as his first functional language. |
| [06:34](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=394s) | 1987 | Haskell committee | Share a language so that someone studying a new type system can reuse the parser and other infrastructure. |
| [07:45](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=465s) | 1999 and 2003 | Haskell 98 | Give programmers a stable definition while language research continues. |
| [08:58](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=538s) | At recording time | Haskell Platform | Bundle an implementation and libraries for different operating systems. |
| [09:52](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=592s) | Closing example | Haskell quicksort | Read the recursive structure first. Examine memory use separately. |

### Two historical details

- **ISWIM.** Meijer highlights its pure functional core. [Landin's 1966 paper](https://jhc.sjtu.edu.cn/~yutingwang/files/fp/landin-cacm-1966.pdf#page=5) also discusses imperative features in the wider design.
- **Haskell 98.** The [original reports](https://www.haskell.org/onlinereport/preface-jfp.html) appeared in 1999. The 2003 date in the lecture matches the [journal publication of the revised report](https://www.haskell.org/definition/). The course uses Haskell 98 even though GHC offers extensions.

## The missing equals sign

At [10:40](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=640s) the spoken explanation divides the remaining values into smaller and larger ones. [Slide 17](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter0.pdf) settles the question of equality. The left side includes **every remaining value equal to the pivot**.

| Rule for the two sides | Left of 3 | Pivot | Right of 3 | Result after recursion |
| --- | --- | --- | --- | --- |
| `<` and `>` | `[1, 2]` | `[3]` | `[4]` | `[1, 2, 3, 4]` |
| `<=` and `>` | `[1, 3, 2]` | `[3]` | `[4]` | `[1, 2, 3, 3, 4]` |

The first 3 is set aside as the pivot. Only the **tail** `[1, 4, 3, 2]` is partitioned. The second 3 must belong to exactly one side.

### Read the Haskell

The following version names the function and the two partitions explicitly. It uses the comparisons from slide 17.

```haskell
quickSort :: Ord a => [a] -> [a]
quickSort [] = []
quickSort (pivot : rest) =
  quickSort left ++ [pivot] ++ quickSort right
  where
    left  = [x | x <- rest, x <= pivot]
    right = [x | x <- rest, x >  pivot]
```

Read the first list comprehension as “take each x from the rest and keep it if it is at most the pivot.” The operator `++` joins lists, so the pivot is wrapped in a one-element list.

For a finite list with a total order, three observations explain why this works.

1. **Progress.** Neither recursive call receives the chosen pivot. Each input is shorter, and the empty list is already sorted.
2. **Preservation.** Each remaining occurrence goes to exactly one side. Putting the pivot back once restores every occurrence.
3. **Order.** Once the two smaller lists are sorted, everything on the left is at most the pivot and everything on the right is greater. Joining the three pieces preserves ascending order.

At [11:29](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=689s) Meijer separates this explanation from the cost of executing it. The list version builds partitions. An in-place implementation rearranges an array and can still use stack space for recursion.

## Essential statement

*Study note*

> A correct sort must put the values in order and preserve how many times each one occurs. The input `[3, 3]` tests the part of the rule that `[3, 1, 4]` never touches.

## Try it in RxJS

*Independent TypeScript exercise · RxJS 7.8.2 · [Runnable example and tests](sort.mts)*

The same five numbers now arrive one at a time. After seeing `3, 1, 4`, can you safely publish `1, 3, 4` as the beginning of the sorted output? A later 2 would have to go before the 3. With a stream we have to decide **which values belong to the list we are sorting**.

| Boundary | First result | At normal completion |
| --- | --- | --- |
| Whole input | Wait for completion | `[1, 2, 3, 3, 4]` |
| Every three values | `[1, 3, 4]` on the third input | `[2, 3]` from the partial batch |

Both batches are in order. Joining them puts 4 before 2. The sorting function is the same in both pipelines.

```ts
import { bufferCount, map, of, toArray } from 'rxjs';

// quickSort is the pure list function in sort.mts.
const numbers$ = of(3, 1, 4, 3, 2);
const whole$ = numbers$.pipe(toArray(), map(quickSort));
const batches$ = numbers$.pipe(bufferCount(3), map(quickSort));
```

Each subscription starts a separate synchronous run here. With a source that stays open, `toArray()` keeps accumulating and cannot produce its result. The count-based version can publish each full batch. Cancel after four values on a timed source and only the first complete batch has been sent. Cancellation discards the pending values.

**Run the experiment.** In a folder containing [sort.mts](sort.mts), use Node.js 24 and RxJS 7.8.2.

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node sort.mts
```

The file compares quicksort with numeric sorting on all 3,280 lists of lengths zero through seven over `{-1, 0, 1}`. It also uses virtual time to check completion, cancellation and empty input. These are finite checks of the TypeScript version.

---

**Sources** · Erik Meijer, [FP101x - Programming in Haskell Chapter 0 - Introduction Part 2](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&list=PLV2NoRZ9uxVg&index=3), TU Delft · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%200%20-%20Introduction%20Part%202.srt) · [Chapter 0 slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter0.pdf), pp. 8–17. This is the second video in our journal and the conclusion of the course's first lecture.
