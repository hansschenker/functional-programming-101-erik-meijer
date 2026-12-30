# 015 · Derive, test and fuse right folds

[Lesson notes](README.md) · [Interactive trace](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015) · [Haskell worksheet](Foldr.hs) · [Compiler example](Fusion.hs) · [Hutton §7.9, exercise 3](https://netxpert.ch/functional-programming-101-erik-meijer/#book/015)

Meijer sets the problem at [14:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=880) and [15:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=938). [Slide 24, exercise 3](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf) and Hutton’s second edition, PDF p. 118, ask for the same two functions. The TU Delft homework files contain candidate definitions. Check what they compute before choosing.

## Derive map

Start with Part 1. An empty input gives `[]`. In `map f (x:xs) = f x : map f xs`, give the recursive result `map f xs` the name `rest`. What expression remains?

<details>
<summary>Derivation and comparison with HW6_Ex5</summary>

```haskell
mapR :: (a -> b) -> [a] -> [b]
mapR f = foldr (\x rest -> f x : rest) []
```

Check the order with `mapR (+1) [2,3,4]`. The first output must be `3` and the last `5`. Compare [TU Delft HW6_Ex5](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex5.hs).

| Choice | Behavior | Observation |
| --- | --- | --- |
| a | Right fold appending each transformed head to the tail’s answer | `[5,4,3]` |
| b | Concatenates each `f x` with the tail’s answer | Requires a list-valued `f` and flattens one level |
| c | Left fold prepending each transformed value | `[5,4,3]` |
| d | Left fold appending each transformed value | `[3,4,5]` on this finite input |

**None of the four is the requested right-fold definition of ordinary `map`.** Choice d agrees on finite lists but must reach the end before returning the first cell. Repeated end-appends are also expensive. Choice b behaves like `concatMap`. With `f x = [x,x+1]`, it gives `[2,3,3,4,4,5]` where `map` gives `[[2,3],[3,4],[4,5]]`.

</details>

## Derive filter

Again the empty answer is `[]`. This time a step has two possibilities. If `p x` is true, what should it add? What should happen to the filtered tail when `p x` is false?

<details>
<summary>Derivation and comparison with HW6_Ex6</summary>

```haskell
filterR :: (a -> Bool) -> [a] -> [a]
filterR p = foldr (\x rest -> if p x then x : rest else rest) []
```

For `filterR even [2,3,4]`, keeping `2` must preserve the later `4`. Compare [TU Delft HW6_Ex6](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex6.hs).

| Choice | Result | Explanation |
| --- | --- | --- |
| a | `[4,2]` | The left fold prepends later matches. |
| b | `[2,4]` | The right fold prepends a passing head to the filtered tail. |
| c | `[4,2]` | The right fold places a passing head after the filtered tail. |
| d | Type error | The first input of a left-fold step is the accumulator. The candidate treats it as the next element. |

**Choice b** gives the required definition. Passing `rest` through on failure means later matches still appear.

</details>

## Does the step need the tail?

Try a list with a good first cell and a deliberately unavailable tail. This lets you see demand without waiting for an infinite calculation.

```haskell
let partial = 2 : error "tail demanded" :: [Int]
head (mapR (+1) partial)          -- 3
head (mapD (+1) partial)          -- raises "tail demanded"
foldr (&&) True (False : undefined) -- False
take 4 (filterR even [1..])       -- [2,4,6,8]
```

`mapD` is choice d from exercise 5. A left fold must discover the end of the input spine before releasing its result. The right fold used by `mapR` can produce the first cons cell immediately.

## Fusion and banana split

In GHCi, enter `let xs = [1,2,3,4] :: [Int]` for both examples. These are our extensions of the rules Meijer names at [14:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=899).

### One stage consumes another

The expression `foldr (+) 0 (map square xs)` describes a list of squares followed by addition. Let `square x = x*x`. To derive a single fold, ask how the consumer `sumR` handles each producer case.

| Producer case | What the consumer computes |
| --- | --- |
| `[]` | `sumR [] = 0` |
| `square x : rest` | `sumR (square x : rest) = square x + sumR rest` |

The right side of the second equation only needs the sum of `rest`. Give that number the name `s`. The new step is `\x s -> x*x + s`.

```haskell
foldr (+) 0 (map (\x -> x*x) xs)  -- 30
foldr (\x s -> x*x + s) 0 xs      -- 30
```

This is the base and step proof of the [fusion law](questions.md#structure-and-laws) for this particular program. As a further exercise, combine `sum (map (+1) (filter even xs))`. The function `sumSelected` in [Foldr.hs](Foldr.hs) does this for any predicate and integer-valued transformation. Try `sumSelected even (+1) xs` to get `8`.

### Two calculations share one input

The banana split rule pairs two answers, each with its own base and step. For these finite, total lists, pair addition with multiplication.

```haskell
(foldr (+) 0 xs, foldr (*) 1 xs)            -- (10,24)
foldr (\x (s,p) -> (x+s, x*p)) (0,1) xs    -- (10,24)
```

| Right-hand suffix | Sum | Product |
| --- | --- | --- |
| `[]` | 0 | 1 |
| `[4]` | 4 | 4 |
| `[3,4]` | 7 | 12 |
| `[2,3,4]` | 9 | 24 |
| `[1,2,3,4]` | 10 | 24 |

Project the first component and you recover the sum equations. Project the second and you recover the product equations. That proves the paired result for finite lists by induction. See [Hutton’s tutorial on fold](https://people.cs.nott.ac.uk/pszgmh/fold.pdf) for the general reasoning.

## When strictness matters

Does the fusion rule from question 17 apply unchanged to a missing list? Let `h` ignore its input and let the new step ignore each element.

```haskell
let h = const (42 :: Int) :: Int -> Int
let k _ r = r
let missing = undefined :: [Int]
h (foldr (+) 0 missing)   -- 42
foldr k (h 0) missing     -- raises Prelude.undefined
```

On a finite list of integers each result is `42`. The base and step equations hold. But `h` can return `42` without ever asking for the list. A top-level `foldr` must distinguish `[]` from `x:xs`. The missing list exposes that difference. This is why the general lazy law needs extra care about strictness.

## Inspect the compiler output

[The two definitions in Fusion.hs](Fusion.hs) isolate the sum-of-squares example. From this directory, run the following in a shell.

```bash
ghc -O2 -fforce-recomp -c Fusion.hs -ddump-rule-firings -ddump-simpl -dsuppress-all
```

With GHC 9.6.6 we observed the `map` and `fold/build` rules fire. In the optimized Core, GHC wrote `sumSquares = sumSquaresFused`. Both names used the same recursive computation and it built no list of squares. This observation applies to that build. The [GHC guide to rewrite rules](https://downloads.haskell.org/ghc/9.6.6/docs/users_guide/exts/rewrite_rules.html) explains why sharing or inlining can change rule firing.

## Repeat the checks

Keep [Foldr.hs](Foldr.hs) and [Fusion.hs](Fusion.hs) in the same directory. Run `ghci Foldr.hs` and enter `main`, or run `runghc Foldr.hs`. The suite catches both intentional errors above.

| What we checked | Observed with GHC 9.6.6 |
| --- | --- |
| The lecture definitions, subtraction, append, fusion and paired results | Passed for 3,280 lists of length 0–7 over `[-1,0,1]` |
| Exercise 5 on four transformations | Choices a and c each matched 640 times. Choice d and `mapR` matched all 13,120 finite cases. |
| Exercise 6 on five predicates | Choices a and c each matched 10,984 times. Choice b and `filterR` matched all 16,400 cases. |
| Filter, map and sum combined | Passed all 65,600 list, predicate and transformation combinations |
| Short-circuiting, partial lists and infinite prefixes | All expected values and failures observed |

The counts describe bounded experiments. The derivations explain the general cases. The [optional timed example](experiment.md) examines when a subscriber can receive both totals.
