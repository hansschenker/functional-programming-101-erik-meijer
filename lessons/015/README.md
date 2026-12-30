# 015 · Higher-Order Functions, Part 2 · foldr

[Part 1](../014/README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4) · [Transcript guide](transcript.md) · [20 questions](questions.md) · [Step through a fold](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/015)

**How can the same list turn into a number, a reversed list or a pair of answers without changing the recursion?**

Write `[1,2,3]` as `1 : (2 : (3 : []))`. The list already gives you the parentheses. Choose what to put in place of `[]` and what each `(:)` should do.

| Keep the nesting | Replace `[]` with | Replace `(:)` with | Result |
| --- | --- | --- | --- |
| `1 : (2 : (3 : []))` | `[]` | `(:)` | `[1,2,3]` |
| `1 + (2 + (3 + 0))` | `0` | `(+)` | `6` |
| `1 * (2 * (3 * 1))` | `1` | `(*)` | `6` |
| `1 - (2 - (3 - 0))` | `0` | `(-)` | `2` |

[Try the trace](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015). Change the list to `[2,3,4]` so that sum and product differ. Before pressing **Next step**, predict which two values the highlighted operation receives. Then choose `[]`. What happens to the step?

## The two questions behind every right fold

1. **What answer do I want for an empty list?** Call it `v`.
2. **Given the head `x` and the answer for the tail, what is my answer for the whole list?** Call this function `step`.

Here is the list-specific definition used in the lecture. The worksheet calls it `foldR` so you can compare it with the library’s `foldr`.

```haskell
foldR :: (a -> b -> b) -> b -> [a] -> b
foldR _    v []     = v
foldR step v (x:xs) = step x (foldR step v xs)
```

The input element has type `a`. The answer for the tail has type `b`, as does the answer for the whole list. **The second argument of `step` is the result for the tail.** It can be a number, a Boolean, a list or even a pair. Haskell evaluates as much of it as the step needs.

## One recursion, many meanings

Read each row as `foldr step v xs`. Use `[1,2,3]` for the number examples and `[True,False,True]` for the Boolean examples.

| Calculation | Base `v` | Step | Answer |
| --- | --- | --- | --- |
| `sum` | `0` | `(+)` | `6` |
| `product` | `1` | `(*)` | `6` |
| `and` | `True` | `(&&)` | `False` |
| `or` | `False` | `(\|\|)` | `True` |
| `length` | `0` | `\_ n -> 1 + n` | `3` |
| `reverse` | `[]` | `\x rest -> rest ++ [x]` | `[3,2,1]` |
| Append `[4,5]` | `[4,5]` | `(:)` | `[1,2,3,4,5]` |
| `map (+1)` | `[]` | `\x rest -> (x+1) : rest` | `[2,3,4]` |
| `filter even` | `[]` | `\x rest -> if even x then x : rest else rest` | `[2]` |
| Sum and product together | `(0,1)` | `\x (s,p) -> (x+s,x*p)` | `(6,6)` |

For `reverse`, suppose the tail `[2,3]` has already given `[3,2]`. The head `1` now belongs at the **end**. That explains `rest ++ [x]`. In contrast, appending `ys` to the input keeps each original `(:)` and puts `ys` where the first list ended.

## What “right” tells you

For subtraction the placement of the base changes the result.

```haskell
foldr (-) 0 [1,2,3]  -- 1 - (2 - (3 - 0))  =  2
foldl (-) 0 [1,2,3]  -- ((0 - 1) - 2) - 3  = -6
```

The parentheses describe grouping. The step decides how much input is needed. In `foldr (&&) True (False : undefined)`, the first `False` settles the answer. Trying to inspect the tail would raise an error. [Check this in GHCi](exercises.md#does-the-step-need-the-tail).

## Two ways to combine folds

Meijer mentions both rules near the end. These worked examples extend the lecture using `[1,2,3,4]`.

| Rule | How the computations relate | Example | Result |
| --- | --- | --- | --- |
| Fusion | One consumes the other’s output | Square each number and add the squares in one fold | `30` |
| Banana split | Both consume the same input | Calculate the sum and product in one fold with a pair | `(10,24)` |

[See the derivations and the compiler check](exercises.md#fusion-and-banana-split). An equivalent expression and a compiler optimization are separate claims. We checked both for this example.

## Follow the recording

| Replay | [Slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf) | Focus | Hutton · second edition |
| --- | --- | --- | --- |
| [00:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=11) | 8 | Recover the shared pattern from `map` and `filter` | §7.3 · PDF p. 104 |
| [03:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=187) | 9–10 | Derive four choices of step and base | §7.3 · pp. 104–105 |
| [05:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=317) | 11 | Read the type and equations | §7.3 · p. 105 |
| [06:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=408) | 12–13 | Expand the constructors and substitute | §7.3 · p. 105 |
| [08:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=532) | 14–15 | Ignore the head for `length` | §7.3 · pp. 105–106 |
| [10:56](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=656) | 16–17 | Derive `reverse` and append | §7.3 · p. 106 |
| [14:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=852) | 18, 24 | Explain the laws and solve the two exercises | §7.9 · exercise 3, p. 118 |

For the comparison with `foldl`, see [§7.4, pp. 107–109](https://netxpert.ch/functional-programming-101-erik-meijer/#book/015). The [transcript guide](transcript.md) matches the earlier Chapter 2 title to this Chapter 6 recording.

## Run the lesson

Keep [Foldr.hs](Foldr.hs) and [Fusion.hs](Fusion.hs) together. Start `ghci Foldr.hs` in their directory, then enter `main`. The [worksheet](exercises.md) explains the results, including the trap in TU Delft’s `map` choices. There is also an [optional experiment with timed readings](experiment.md).

## Essential statement

**The list supplies the recursive structure. The base value and the step function give that structure its meaning.**

[Next by topic · Part 3, function composition](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016) · [Course index](../../README.md)
