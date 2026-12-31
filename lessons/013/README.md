# Haskell Chapter 5 – Recursive Functions Part 2

[Course index](../../README.md) · [Watch the recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4) · [Transcript guide](transcript.md) · [Trace the calls](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013) · [Questions and YouTube Ask](questions.md) · [Exercises](exercises.md)

**How can we know where `3` belongs before we have sorted anything else?**

Start with Meijer’s list `[3,2,4,1,5]`. Put the first `3` aside. Look only at the four remaining numbers. Two belong on the left of `3` and two belong on the right. That fixes the pivot’s place. We still need to sort each side.

In [Part 1](../012/README.md) we usually advanced from a list to its tail. Here the tail supplies **two smaller problems**. [Step through the tree](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013), then try the input with a repeated pivot. Predict which side receives the extra copy.

## Read the two equations

```haskell
qsort :: [Int] -> [Int]
qsort [] = []
qsort (x:xs) = qsort smaller ++ [x] ++ qsort larger
  where
    smaller = [a | a <- xs, a <= x]
    larger  = [b | b <- xs, b > x]
```

On slide 17, `x` is the pivot and `xs` is the tail. Both [list comprehensions](../010/README.md) draw from `xs`. The two guards decide which values each recursive call receives. The expression `[x]` makes the pivot a one-element list so that `(++)` can join all three lists.

### Trace the lecture example

At [03:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=201) Meijer shortens `qsort` to `q`. Read each row as one call. The last column gives the answer once both smaller problems are solved.

| Call | Tail values ≤ pivot | Pivot | Tail values > pivot | Returned list |
| --- | --- | --- | --- | --- |
| `q [3,2,4,1,5]` | `[2,1]` | `3` | `[4,5]` | `[1,2,3,4,5]` |
| `q [2,1]` | `[1]` | `2` | `[]` | `[1,2]` |
| `q [1]` | `[]` | `1` | `[]` | `[1]` |
| `q [4,5]` | `[]` | `4` | `[5]` | `[4,5]` |
| `q [5]` | `[]` | `5` | `[]` | `[5]` |

There is just one written base case, `q [] = []`. Slide 18 abbreviates the two singleton calculations. Expanding one shows why the singleton stays unchanged.

```haskell
q [1] = q [] ++ [1] ++ q []
      = []   ++ [1] ++ []
      = [1]
```

The final combination is `[1,2] ++ [3] ++ [4,5]`. The full definition has five nonempty calls and six empty calls for this example. The browser visits the left side first to explain the equations. Actual evaluation in lazy Haskell depends on how much of the result is requested.

## Why the split works

For a finite list of integers, check three things.

1. **Progress.** Removing the pivot leaves one fewer value. Each recursive input comes entirely from that shorter tail. Even a split with one empty side makes progress.
2. **Preservation.** Every tail occurrence satisfies exactly one of `a <= x` and `a > x`. Reinserting the original pivot once preserves the number of copies of every value.
3. **Order.** Assume the two smaller answers are sorted. No value on the left exceeds the pivot, and every value on the right is greater. Joining the three parts therefore gives a sorted result. The empty list begins the induction.

[Chapter 0’s duplicate test](../002/README.md#the-missing-equals-sign) is useful here. Try `[3,2,3,1]`. Both results below look ordered. Which one actually sorts the input?

| Guards | Left input | Right input | Result |
| --- | --- | --- | --- |
| `<=` and `>` | `[2,3,1]` | `[]` | `[1,2,3,3]` |
| `<` and `>` | `[2,1]` | `[]` | `[1,2,3]` |

The second version silently loses a copy. Moving equality to the right instead, using `<` and `>=`, would also preserve every integer. The lecture puts equality on the left.

### What the list version costs

This implementation constructs lists. Many array implementations partition by swapping elements in place. Both use the same idea of a pivot and smaller problems. They differ in how they store and rearrange the values.

For a fully demanded result, balanced partitions take roughly `O(n log n)` work. Choosing the first element of an already ascending list leaves subproblems of sizes `0` and `n-1` at every level. Equal values all go left and produce the opposite imbalance. Both give quadratic worst-case work. Compare the two tree shapes in the [interactive trace](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013).

## Three recursive exercises

Meijer’s question at [06:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=374) is worth carrying into every exercise. **Which input gets smaller, and what information lets us stop?**

| Operation | What changes? | What stays fixed? | When is the answer known? |
| --- | --- | --- | --- |
| `replicate n a` | Count decreases | Value `a` | At zero, the remaining output is `[]` |
| `xs !! i` | Tail advances and index decreases | The original target position | At zero on a nonempty list, return its head. An invalid index fails. |
| `elem a xs` | Tail advances on a miss | Value `a` | A match gives `True` immediately. An empty list gives `False`. |

The worksheet gives these operations fresh names so you can compare them with Prelude functions.

```haskell
replicateRec :: Int -> a -> [a]
replicateRec n _ | n <= 0 = []
replicateRec n a = a : replicateRec (n-1) a

indexRec :: [a] -> Int -> a
indexRec _ i | i < 0 = error "negative index"
indexRec [] _        = error "index beyond the end"
indexRec (x:_) 0     = x
indexRec (_:xs) i    = indexRec xs (i-1)

elemRec :: Eq a => a -> [a] -> Bool
elemRec _ []     = False
elemRec a (x:xs)
  | a == x    = True
  | otherwise = elemRec a xs
```

The lecture assumes a nonnegative count. We use `n <= 0` to match Prelude behavior for negative counts too. For indexing, the explicit negative guard and the empty-list error name both failure cases. The optional `indexMaybe` in [RecursiveLists.hs](RecursiveLists.hs) returns `Nothing` for either failure.

### Why indexing needs two stopping cases

For a nonnegative index, the countdown can reach zero with a cell available, or the list can run out first. Look at index two on the lecture list.

| Current list | Remaining index | Decision |
| --- | --- | --- |
| `[3,2,4,1,5]` | `2` | Skip `3` |
| `[2,4,1,5]` | `1` | Skip `2` |
| `[4,1,5]` | `0` | Return `4` |

For `[] !! 0`, the count is already zero but there is no head to return. The shape of the list matters as much as the count.

### Why only membership needs equality

Replicating a value uses it as it stands. Indexing locates a cell by position. Membership must ask whether two values are equal, so the type includes `Eq a =>`. A match settles the question without evaluating the rest of the list.

```haskell
elemRec 2 (3 : 2 : undefined)    -- True
elemRec 2 [3,2,4,1,5]           -- True
indexRec [3,2,4,1,5] 2          -- 4
```

The [right fold from Part 1](../012/README.md#fold-is-abstracted-recursion) can express the same search as `foldr (\x rest -> a == x || rest) False`. Once the equality succeeds, `(||)` has no need for `rest`. A search for a missing value in an infinite list may never finish.

## Lists and arrays

A valid zero-based list index `i` requires following `i` tails and inspecting one more cell. Repeatedly asking for every index from the start of a linked list can turn a linear traversal into quadratic work. If you want each value with its position, [zip the list with successive indices](../011/README.md#give-each-value-its-original-position) once.

A conventional dense array with integer indices supports constant-time slot lookup. Haskell’s `Data.Array.Array` is immutable and boxed, so looking up a slot and evaluating its value are separate costs. A dynamic array is another design. Appending with geometric growth is amortized constant time, while a single resize that copies the elements takes linear time.

The [YouTube Ask follow-ups](questions.md#youtube-ask-follow-ups) include a worked array example and a reason to choose one representation for a particular task.

## Follow the recording

| Replay | [TU Delft slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter5.pdf) | Focus | [Hutton · second edition](https://netxpert.ch/functional-programming-101-erik-meijer/#book/013) |
| --- | --- | --- | --- |
| [00:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=44) | 16 | Split, sort and combine | §6.4 · PDF p. 89 |
| [02:15](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=135) | 17 | Two guards and the pivot | §1.5 · pp. 29–30 and §1.7, exercise 5, p. 32 |
| [03:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=201) | 18 | Trace `[3,2,4,1,5]` | §1.5 · p. 30 uses a different input |
| [05:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=346) | 20 | Replication | §6.8 · exercise 6c, p. 98 |
| [07:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=436) | 20 | Zero-based indexing | §6.8 · exercise 6d, p. 98 |
| [09:37](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=577) | 20 | Membership and equality | §6.8 · exercise 6e, p. 98 and §3.9, p. 52 |

Load [RecursiveLists.hs](RecursiveLists.hs) and enter `main` to repeat the checks. The [optional timed experiment](experiment.md#values-over-time) asks when a search, a position lookup and a whole-list sort have enough information to answer.

## Essential statements

**The pivot fixes the relationship between the two smaller problems. A correct partition preserves every occurrence, and removing the pivot guarantees progress.**

**The question determines when recursion can stop. A match proves presence. Proving absence requires reaching the end.**

[Previous · Chapter 5, Part 1 · Recursive Functions](../012/README.md) · [Next · Chapter 6, Part 1 · Higher-Order Functions](../014/README.md)
