# Chapter 5, Part 2 · Three exercises from the recording

[Lesson](README.md) · [Worksheet](RecursiveLists.hs) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013) · [Hutton §6.8](https://netxpert.ch/functional-programming-101-erik-meijer/#book/013)

Each problem links to the original TU Delft options. Predict the answer, then open the comparison. The names in our [Haskell worksheet](RecursiveLists.hs) let you compare your definitions directly with the Prelude.

## Replication

[HW5_Ex6](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex6.hs) · Slide 20 · Hutton exercise 6c, PDF p. 98 · [05:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=346)

Try to produce three copies of `'Q'`. Which argument should change on each call? Which case returns a list containing no copies?

<details>
<summary>Check the countdown and all four choices</summary>

```haskell
replicateRec :: Int -> a -> [a]
replicateRec n _ | n <= 0 = []
replicateRec n x = x : replicateRec (n-1) x
```

The first call contributes `'Q'` and leaves a count of two. The next two calls supply two more characters. At zero, `[]` finishes the string `"QQQ"`.

| Choice | What happens |
| --- | --- |
| a | The base case returns a bare value. The other case tries to build a list of such values. The types conflict. |
| b | The arguments of `(:)` are reversed. The tail must be a list of the head’s element type. |
| c | Stopping at one with `[]` leaves one copy missing. Three gives `"QQ"`. |
| **d** | Works for the lecture’s nonnegative counts. The original base case checks exactly zero. |

Compare `take 3 (replicated (-1) 'Q')` in the original choice d with `replicate (-1) 'Q'`. The former supplies `"QQQ"` before reaching any stopping case. Prelude returns `""`. Our guard makes the behavior for negative counts explicit.

</details>

## Indexing

[HW5_Ex7](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex7.hs) · Slide 20 · Hutton exercise 6d, PDF p. 98 · [07:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=436)

What should `"abc" !! 1` give? Count from zero and keep track of both the current suffix and the number of steps left.

<details>
<summary>Check valid positions and the missing case</summary>

The first step changes `"abc"` and index one into `"bc"` and index zero. Return its head, `'b'`.

| Choice | What happens |
| --- | --- |
| a | Counts from one. It gives `'a'` at index one. |
| b | Uses numeric zero for an empty list. That cannot work for an arbitrary element type, and zero might itself be a legitimate answer. |
| **c** | Correct on valid zero-based indices. It omits the empty-list pattern, so demanding an out-of-range position can trigger a pattern-match error. |
| d | Returns a singleton list, giving `"b"` rather than a character. |

The worksheet’s `indexRec` makes the error cases explicit. When a missing position is expected, change the result type instead.

```haskell
indexMaybe :: [a] -> Int -> Maybe a
indexMaybe _ i | i < 0 = Nothing
indexMaybe [] _        = Nothing
indexMaybe (x:_) 0     = Just x
indexMaybe (_:xs) i    = indexMaybe xs (i-1)
```

Try `map (indexMaybe "abc") [-1,0,2,3]`. Expect `[Nothing,Just 'a',Just 'c',Nothing]`. Now try `indexMaybe [1..] 3`. It succeeds without having to find the length of the list.

</details>

## Membership

[HW5_Ex8](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex8.hs) · Slide 20 · Hutton exercise 6e, PDF p. 98 · [09:37](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=577)

Search for two in `[3,2,4,1,5]`. What must the recursive call receive after the comparison with three fails?

<details>
<summary>Check whether each miss makes progress</summary>

```haskell
elemRec :: Eq a => a -> [a] -> Bool
elemRec _ []     = False
elemRec a (x:xs)
  | a == x    = True
  | otherwise = elemRec a xs
```

| Choice | What happens |
| --- | --- |
| **a** | A miss removes the current head. A match immediately returns `True`. |
| b | Repeats the original nonempty list on a miss. Searching for two in `[3,2]` gets stuck on three. |
| c | The supplied guard lacks an equals sign. Its empty case would also incorrectly claim success. |
| d | Checks the first element only. The match in the second position goes unnoticed. |

Verify short-circuiting with `elemRec 2 (3 : 2 : undefined)`. The result is `True` because the match ends the search. For a miss, use a finite list to observe `False`.

</details>

## Optional chapter practice

Slides 21–22 continue after the exercises Meijer demonstrates. They give a second way to organize a recursive sort. Quicksort does the comparisons when splitting. Merge sort divides by position and does the comparisons when combining.

### Merge

[HW5_Ex9](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex9.hs) · Slide 21 · Hutton exercise 7, PDF p. 98

Merge two already sorted lists. At each step, emit the smaller head and advance only the list that supplied it. Ties may be taken from the left.

<details>
<summary>What happens on [1] and [2]?</summary>

| Choice | Output | Explanation |
| --- | --- | --- |
| a | `[1]` | Consumes both heads while emitting just one. |
| b | `[2,2]` | Emits the wrong head, then keeps it for another step. |
| c | `[2,1]` | Selects the larger head first. |
| **d** | `[1,2]` | Selects one head and keeps the other available. |

Try `merge [2,5,6] [1,3,4,5]`. Both copies of five must survive. The result is `[1,2,3,4,5,5,6]`.

</details>

### Merge sort

[HW5_Ex10](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex10.hs) · Slide 22 · Hutton exercise 8, PDF pp. 98–99

Why must this particular halving algorithm explicitly stop at a singleton, while the lecture’s quicksort handles a singleton with the usual pivot rule?

<details>
<summary>Check that both recursive inputs shrink</summary>

| Choice | Explanation |
| --- | --- |
| a | Halving `[x]` gives `[]` and `[x]`. The same singleton reappears. |
| **b** | Stops at lengths zero and one. Longer inputs split into two strictly shorter lists. Merge combines the sorted halves. |
| c | Concatenating the two answers leaves `[2,1]` unchanged. |
| d | Makes another sorting call on a full-length list. On `[2,1]` the same problem reappears. |

In quicksort the singleton’s only value becomes the pivot, leaving two empty lists. In merge sort neither half removes a pivot. The stopping cases follow from how the problem is divided.

</details>

## Repeat the checks

From the repository root, start GHCi and enter `main`.

```bash
ghci -Wall -Werror lessons/013/RecursiveLists.hs
```

GHC 9.6.6 passed eight groups of checks. The worksheet compares the working definitions with Prelude functions and `Data.List.sort`. We examined the pinned homework alternatives separately, identifying non-shrinking calls from their definitions.

- **3,280 lists** of lengths zero through seven over `[-1,0,1]` test both sorting algorithms. An intentionally broken version demonstrates the lost-duplicate failure.
- **303 replication cases** cover counts zero through 100 and three characters. A separate check covers a negative count.
- **1,641 valid indices** across 364 lists check both indexing functions. Each list also gets a negative index and a one-past-the-end index.
- **1,456 membership queries** compare explicit recursion, a right fold and the Prelude. Additional checks exercise a match before an undefined tail and on an infinite list.
- **3,136 pairs of sorted lists** test the merge operation, including empty inputs and equal heads.
