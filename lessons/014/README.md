# 014 · Higher-Order Functions, Part 1

[Course index](../../README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4) · [Transcript guide](transcript.md) · [20 questions](questions.md) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014) · [Haskell worksheet](HigherOrder.hs)

**Keep the even numbers in `[2,3,4]` and add one to each. Should the result contain even numbers?**

Read the request in two steps. The test selects `2` and `4`. Adding one gives `[3,5]`. If we add one first, the test sees `[3,4,5]` and keeps only `4`. [Try both orders](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014) and change the function to `(*2)`. Which numbers does the test see now?

| Haskell expression | What `even` sees | Result |
| --- | --- | --- |
| `map (+1) (filter even [2,3,4])` | Original values `[2,3,4]` | `[3,5]` |
| `filter even (map (+1) [2,3,4])` | Transformed values `[3,4,5]` | `[4]` |

## Follow the lesson

The [2014 subtitle archive](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/) lists **Haskell Chapter 2 - High order functions Part 1**. All 177 cue times match the [2015 subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Higher%20order%20functions%20Part%201.srt). This journal uses [TU Delft’s 2015 sequence](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/README.md#L32), where this recording is Chapter 6, Part 1.

| Replay | [Slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf) | Question | [Hutton · second edition](https://netxpert.ch/functional-programming-101-erik-meijer/#book/014) |
| --- | --- | --- | --- |
| [00:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=59) | 2 | What does `twice` need from its argument? | §7.1 · PDF pp. 100–101 |
| [02:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=173) | 3 | Which parts of a calculation can we reuse? | §7.1 |
| [05:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=301) | 4–5 | What can change when we `map` a function? | §7.2 · pp. 101–103 |
| [08:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=498) | 6–7 | What does the predicate in `filter` decide? | §7.2 |
| [10:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=628) | 5 and 7 | Where does the recursion repeat? | §7.3 · preview for Part 2 |

## From quadruple to twice

In [First Steps](../004/README.md), `quadruple x = double (double x)` repeated one particular operation. Which part could we change? Replace both occurrences of `double` with the same parameter `f`.

```haskell
twice :: (a -> a) -> a -> a
twice f x = f (f x)
```

A higher-order function accepts a function or returns one. Here we can see both roles. Supply `(*2)` and the result is a function waiting for a number. Supply `3` and it calculates `2 * 2 * 3`, giving `12`. Supply `reverse` instead and `twice reverse` restores the order of any finite list.

| Read this | Group it like this | Why it matters |
| --- | --- | --- |
| `(a -> a) -> a -> a` | `(a -> a) -> (a -> a)` | Type arrows group to the right. The first argument is itself a function. |
| `twice f x` | `(twice f) x` | Application groups to the left. We can reuse `twice f`. |
| `f (f x)` | Inner result becomes outer input | The output type of `f` must fit its input type. |

## What stays the same

| Function | Rule supplied by the caller | Reusable pattern |
| --- | --- | --- |
| `twice` | `a -> a` | Apply that rule twice to one input. |
| `map` | `a -> b` | Produce one result per position, in order. The element type may change. |
| `filter` | `a -> Bool` | Keep each passing value in its original order, including duplicates. |

A list comprehension says what to collect. The recursive equations show exactly how each input contributes. The worksheet gives these versions distinct names so they can be compared with the library functions.

```haskell
mapC f xs    = [f x | x <- xs]
filterC p xs = [x | x <- xs, p x]

mapR _ []     = []
mapR f (x:xs) = f x : mapR f xs

filterR _ [] = []
filterR p (x:xs)
  | p x       = x : filterR p xs
  | otherwise = filterR p xs
```

Cover the right-hand sides. Both definitions handle `[]` and `(x:xs)` and reuse the result for `xs`. Only the decision about `x` differs. That observation leads to `foldr` in [Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015).

## Build a tiny weather vocabulary

This extension puts the lecture’s API idea to work. A weather station reports whole Celsius degrees. A forecaster wants readings below freezing today and readings from zero up to five degrees tomorrow.

```haskell
newtype Reading = Celsius Int deriving (Eq, Show)
type Rule = Reading -> Bool

below limit (Celsius t)   = t < limit
atLeast limit (Celsius t) = t >= limit
both p q x = p x && q x

select :: Rule -> [Int] -> [Reading]
select rule = filter rule . map Celsius
frostReadings = select (below 0)
```

`map Celsius` turns each raw number into a domain value. `below 0` makes a reusable test for that value. `both` builds a new test from two existing tests. The forecaster can now express a new requirement without writing a new list traversal.

```haskell
frostReadings [-3,0,5,-1]                       -- [Celsius (-3),Celsius (-1)]
select (both (atLeast 0) (below 5)) [-3,0,5,-1] -- [Celsius 0]
```

## Check your understanding

1. [Predict nine GHCi results](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014) and compare the two operation orders.
2. [Solve TU Delft HW6_Ex0 and Hutton §7.9 exercise 1](exercises.md). Explain which values the predicate receives.
3. [Prove the identity law](questions.md#reasoning-about-lists) and [run the checks](exercises.md#repeat-the-checks). The [optional experiment](experiment.md) asks when two filters can be combined.

## Essential statement

**A higher-order function captures a pattern of computation. The function you pass supplies the rule that varies.**

In `map Celsius`, the pattern is one result per input. In `filter (below 0)`, the pattern is selection. Their order determines which values the rule can see.
