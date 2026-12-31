# Haskell Chapter 4 – List Comprehensions Part 2

[Course index](../../README.md) · [Watch the recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4) · [Transcript guide](transcript.md) · [Try the pairs](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/011) · [20 questions](questions.md) · [Exercises](exercises.md)

**How much of `[1,3,2,4]` must we inspect to know it is out of order?**

The first comparison, `1 <= 3`, succeeds. The next one, `3 <= 2`, fails. We have our answer before we reach `4`. [Step through the comparisons](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/011), then try a list with two equal neighbors.

## Choose the pairs first

In [Part 1](../010/README.md), each choice of `x` determined where the next generator started. Keep the same three numbers and change just the pairing rule. Can you predict the size of each result?

| With `xs = [1,2,3]` | Which values meet? | Pairs |
| --- | --- | ---: |
| `[(x,y) \| x <- xs, y <- xs]` | Every value meets every value | 9 |
| `[(x,y) \| x <- xs, y <- [x..3]]` | Each value meets itself and all larger values | 6 |
| `zip xs xs` | Each value meets the value at the same position | 3 |
| `zip xs (tail xs)` | Each value meets its immediate successor | 2 |

For `x = 1`, the first two rules both give three pairs. The third gives only `(1,1)`. The last gives only `(1,2)`. Shifting the second list by one place changes the question we can answer.

Imagine labeling the letters in `"abc"` with the numbers `[1,2,3,4]`. Should each letter get one number, or should it meet every number?

```haskell
zip :: [a] -> [b] -> [(a,b)]
```

Each output pair contains the next unused element from each list. Their types may differ. As soon as one list ends, there is no next pair. For ordinary finite lists, the result has length `min (length xs) (length ys)`.

```haskell
zip "abc" [1,2,3,4]                       -- [('a',1),('b',2),('c',3)]
[(x,y) | x <- "abc", y <- [1,2,3,4]]     -- 12 pairs, including ('a',4)
```

Two independent generators start the second list again for each letter. With `zip`, the comprehension has **one generator of pairs**. That choice changes which comparisons or products are possible.

## From neighbors to a decision

Shift the second copy of the list one place to the left. The element that ends one pair now begins the next.

```haskell
pairs :: [a] -> [(a,a)]
pairs xs = zip xs (tail xs)

sorted :: Ord a => [a] -> Bool
sorted xs = and [x <= y | (x,y) <- pairs xs]
```

| Position | Value | Successor | Test | What do we know? |
| --- | --- | --- | --- | --- |
| 0 | 1 | 3 | `1 <= 3` | Still possible |
| 1 | 3 | 2 | `3 <= 2` | The list is out of order |
| 2 | 2 | 4 | Unneeded | `and` already has its answer |
| 3 | 4 | None | No pair | The shifted list is shorter |

For a lawful ordering, transitivity connects the local comparisons. If every neighbor is in order, every earlier value is at most every later one. Slide 15 uses `<=`, so ties are allowed. On `[]` and `[7]` there are no comparisons to fail. Both give `and []`, which is `True`.

**Try a stronger test.** In GHCi, evaluate `sorted (1 : 3 : 2 : undefined)`. It returns `False`. This is the same short-circuiting we saw in [Defining Functions](../008/README.md#what-the-truth-table-misses). The last value could be anything. An endlessly increasing list has no such finite stopping point for `True`.

The definition on the slide works even when `xs` is empty. GHC’s `zip` sees the empty first list and has no reason to evaluate `tail []`. To remove that reliance on argument order, use `zip xs (drop 1 xs)`. Both versions produce the same pairs on finite lists of values.

## Which lesson comes next?

Try the same idea on the course itself. Write each lesson as a numeric `(chapter, part)` pair. For Chapter 4, Part 2, we want the entry immediately after `(4,2)`. The title plays no role.

```haskell
lessons = [(3,2),(4,1),(4,2),(5,1),(5,2)]
nextLesson key xs = [b | (a,b) <- pairs xs, a == key]
```

| Question | Result | Why? |
| --- | --- | --- |
| `nextLesson (4,1) lessons` | `[(4,2)]` | Stay in Chapter 4 and advance one part. |
| `nextLesson (4,2) lessons` | `[(5,1)]` | Move from the last part to the next chapter. |
| `nextLesson (5,2) lessons` | `[]` | The sample ends here. |

The generator supplies adjacent entries. The guard selects the one whose left side matches the current lesson. The result expression keeps its right side. [Try “Course order” in the interactive exercise](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/011).

**What if we remove `(4,2)`?** The remaining entries still pass `sorted`, but the successor of `(4,1)` changes to `(5,1)`. Checking order and checking for missing lessons are separate tasks.

## Give each value its original position

Suppose we want every occurrence of `'a'` in `"banana"`. Filtering first would leave `"aaa"` and lose the original positions. Attach the labels before deciding which to keep.

```haskell
positions :: Eq a => a -> [a] -> [Int]
positions x xs = [i | (y,i) <- zip xs [0..], x == y]
```

| Step | Result |
| --- | --- |
| Pair each character with its index | `[('b',0),('a',1),('n',2),('a',3),('n',4),('a',5)]` |
| Keep matches | `[('a',1),('a',3),('a',5)]` |
| Return the second component | `[1,3,5]` |

Slide 16 first computes the last index with `length xs - 1`. At [05:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=320) Meijer suggests `[0..]`, the version Hutton uses. It can supply the first match without finding the end. Try `take 4 (positions 'b' (cycle "abc"))` to get `[1,4,7,10]`. The signature fixes the indices to bounded `Int`. Use `[Integer]` as the result type for truly unbounded indices.

## Strings use the same operations

In Haskell, `String` is a synonym for `[Char]`. The comprehension below selects lowercase characters. Counting the selected list answers a different question from finding their positions.

```haskell
import Data.Char (isLower)

lowers :: String -> Int
lowers xs = length [x | x <- xs, isLower x]
```

| Input | Slide 19 with `isLower` | Hutton §5.4 with `'a'` through `'z'` |
| --- | --- | --- |
| `"Haskell"` | 6 | 6 |
| `"Zürich"` | 5 | 4 |
| `"42!"` | 0 | 0 |

The difference is `'ü'`. The generator and `length` stay the same. Changing the guard changes what counts as a lowercase letter.

## Follow the recording

| Replay | [TU Delft slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter4.pdf) | Try this | [Hutton · second edition](https://netxpert.ch/functional-programming-101-erik-meijer/#book/011) |
| --- | --- | --- | --- |
| [00:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=11) | 13 | Predict the fate of the fourth number | §5.3 · PDF p. 73 |
| [01:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=90) | 14 | Pair a list with its tail | §5.3 · pp. 73–74 |
| [03:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=191) | 15 | Locate the first failed comparison | §5.3 · p. 74 |
| [04:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=262) | 16 | Find the four zeroes in the example | §5.3 · p. 74 |
| [06:19](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=379) | 17–18 | Use list operations on strings | §5.4 · pp. 74–75 |
| [08:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=488) | 19 | Compare two lowercase predicates | §5.4 · p. 75 |
| [Practice](exercises.md) | 20–22 and HW04 | Try positions and scalar products, then review triples and factors | §5.7 · exercises 5–6 and 8–9, pp. 81–82 |

Load [ListComprehensions.hs](ListComprehensions.hs) in GHCi and enter `main` to run the worksheet checks. The [RxJS experiment](experiment.md#when-can-we-decide) asks when `pairwise()` and `every` can settle the same ordering question for readings that arrive over time.

## Essential statement

**Choose which values belong together before you decide what to do with them. Pair a value with its neighbor to test order, with its index to find it, or with another vector’s value to multiply them.**

[Previous · Chapter 4, Part 1 · List Comprehensions](../010/README.md) · [Next · Chapter 5, Part 1 · Recursive Functions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/012)
