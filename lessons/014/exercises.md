# 014 · Worked exercises

[Lesson](README.md) · [Haskell worksheet](HigherOrder.hs) · [Interactive comparison](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/014)

## Which values does the predicate see?

[TU Delft HW06, exercise 0](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex0.hs) and Graham Hutton’s *Programming in Haskell*, second edition, §7.9 exercise 1 (PDF p. 118) ask about the same comprehension.

```haskell
[f x | x <- xs, p x]
```

Take `xs = [2,3,4]`, `p = even` and `f = (+1)`. Before opening the answer, work out what happens to `3`. Does its successor `4` get into the result?

<details>
<summary>Compare the four alternatives</summary>

| Choice | Expression | Result | What happened? |
| --- | --- | --- | --- |
| a | `map p (map f xs)` | `[False,True,False]` | Reports decisions about transformed values. |
| b | `filter p (map f xs)` | `[4]` | Tests after adding one. The original `3` supplies the only match. |
| c | `map f (filter p xs)` | `[3,5]` | Tests `2`, `3` and `4`, then increments the two matches. |
| d | `map f (takeWhile p xs)` | `[3]` | Stops at `3` and misses `4`. |

**Choice c** works in general. For an empty list both expressions return `[]`. For `x:xs`, both prepend `f x` precisely when `p x` holds and continue with `xs`. This argument also explains why later matches and duplicates survive.

Check the types too. Given `p :: a -> Bool` and `f :: a -> b`, the predicate needs values of type `a`. After `map f`, a list holds values of type `b`. Choices a and b can fail to type-check when the two types differ. Choice d has the right type but stops searching too early.

</details>

## Move a test across a transformation

The weather API first converts whole degrees to `Reading` and then tests `below 0`. Write the equivalent test on the raw integers. Which expression is well typed?

```haskell
let raw = [-3,0,5,-1] :: [Int]
filter (below 0) (map Celsius raw)
map Celsius (filter ((below 0) . Celsius) raw)
map Celsius (filter (<0) raw)
```

All three give `[Celsius (-3),Celsius (-1)]`. The test on raw input must ask the same question as the test on its transformed value. Here `((below 0) . Celsius) t` simplifies to `t < 0`. Applying `below 0` directly to an `Int` would be a type error.

## From singletons to foldr

**Extension beyond Part 1.** Suppose `h [] = []` and `h (xs ++ ys) = h xs ++ h ys`. Then `h [2,3,4]` must equal `h [2] ++ h [3] ++ h [4]`. Only the singleton rule is missing.

| Operation | Contribution of `[x]` | Result for `[2,3,4]` |
| --- | --- | --- |
| `map (+1)` | `[x+1]` | `[3,4,5]` |
| `filter even` | `[x]` if even, otherwise `[]` | `[2,4]` |

Every finite list can be split this way. For the more general recursion, give `foldr` an answer for `[]` and a rule for `x:xs`. The name `rest` stands for the result of folding `xs`.

```haskell
mapFold f    = foldr (\x rest -> f x : rest) []
filterFold p = foldr (\x rest -> if p x then x : rest else rest) []
```

No associativity assumption is needed. For example `foldr (-) 0 [1,2,3]` means `1 - (2 - (3 - 0))`, giving `2`. The right grouping describes the expression. A lazy step can return a result without evaluating the entire tail first.

Continue with [Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015), Hutton §7.3 and §7.9 exercise 3. The more formal question in the Ask notes is explored in Jeremy Kun’s [The Universal Properties of Map, Fold, and Filter](https://www.jeremykun.com/2013/09/30/the-universal-properties-of-map-fold-and-filter/).

## Repeat the checks

From this folder, start `ghci HigherOrder.hs`. Then enter the following lines in GHCi.

```haskell
:type twice
twice reverse [1,2,3]
mapR (+1) [1,3,5,7]
filterC even [1..10]
take 3 (filterR even [1..])
main
```

The type is `(a -> a) -> a -> a`. Expect `[1,2,3]`, `[2,4,6,8]`, `[2,4,6,8,10]` and `[2,4,6]`. Run `main` for the checks below, or use `runghc HigherOrder.hs` in a shell.

| Check | Observed with GHC 9.6.6 |
| --- | --- |
| Comprehensions, recursion and folds compared with Prelude `map` and `filter` | Passed on all 3,280 lists of lengths 0–7 over `[-1,0,1]` |
| Identity, map composition, combined predicates and moving a predicate across `map` | Passed on the same lists for the functions in the worksheet |
| Exercise 0, choices b, c and d | Matched the comprehension in 46,201, 65,600 and 32,264 cases respectively, out of 65,600 each |
| Weather rules, the infinite prefix and all four choices on `[2,3,4]` | Passed |

The comparison uses five predicates and four transformations per list. Choice a returns Booleans for these inputs, so it only appears in the concrete example. The [induction proof](questions.md#reasoning-about-lists) illustrates how to go beyond finite tests.
