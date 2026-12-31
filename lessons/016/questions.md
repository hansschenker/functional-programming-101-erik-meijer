# 016 · 24 questions on function composition

[Lesson](README.md) · [Try the compositions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016) · [Transcript guide](transcript.md) · [Worked exercises](exercises.md)

Questions 1–12 review the lecture and Hutton’s composition laws. Questions 13–24 group the learner’s YouTube Ask discussion by idea. We checked the examples and corrected the notation. These are our study answers.

## Building a function

<details>
<summary>1. What does the dot in f . g produce?</summary>

A function. We can bind `h = f . g` now and apply `h` to several inputs later. The definition is `(f . g) x = f (g x)`. See [00:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=53).

</details>

<details>
<summary>2. Why is composition a higher-order function?</summary>

Its two arguments are functions, and its result is also a function. Compare this with a predicate such as `even`, which takes a number and returns a Boolean.

</details>

<details>
<summary>3. How do we read the type of (.)?</summary>

Use [01:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=88) to read the two supplied functions in written order. First comes `f :: b -> c`, then `g :: a -> b`. Once they are composed, callers see `a -> c`.

</details>

<details>
<summary>4. How can I find the intermediate value?</summary>

Put an input on the right. For `(not . even) 7`, expand to `not (even 7)`. The value passed between the stages is `False`. The final result is `True`.

</details>

<details>
<summary>5. Why does reversing not and even fail?</summary>

`even` can supply the `Bool` required by `not`. In `even . not`, `not` would have to supply an integral value to `even`. Try `:type even . not` in GHCi and compare with `:type not . even`.

</details>

<details>
<summary>6. If both orders type-check, are their answers equal?</summary>

Try the two orders of `(+1)` and `(*2)` on `3`. Doubling before adding gives `7`. Adding before doubling gives `8`. Composition generally does not commute.

</details>

<details>
<summary>7. What does associativity let us change?</summary>

The grouping. `((f . g) . h) x` and `(f . (g . h)) x` both expand to `f (g (h x))`. The input still goes to `h` in each expression.

</details>

<details>
<summary>8. What is the identity for composition?</summary>

`id x = x`. Composing `id` on either side of a function leaves the result on each input unchanged. This makes `id` the answer for an empty list of composable endofunctions, each of type `a -> a`.

</details>

<details>
<summary>9. Can composition itself be folded?</summary>

Yes. In Hutton §7.5, `foldr (.) id` turns a list of functions of type `a -> a` into one function. Try `foldr (.) id [(+1),(*2)] 3`. The result is `7`.

</details>

<details>
<summary>10. How can I compose three functions with different types?</summary>

`not . even . length` turns a list into a Boolean. `length` produces an `Int`, `even` produces a `Bool`, and `not` consumes that `Bool`. This works even though the three functions do not all have the same type.

</details>

<details>
<summary>11. How is Part 3 connected to Parts 1 and 2?</summary>

[Part 1](../014/README.md) passed functions into `map` and `filter`. [Part 2](../015/README.md) supplied the step of a fold. Here we construct a new function to pass to either. Try `filter (not . even) [1..6]`.

</details>

<details>
<summary>12. Can we see the effect of composition inside map?</summary>

Compare `map (not . even) [1,2,3]` with `map not (map even [1,2,3])`. Both give `[True,False,True]`. For these pure functions we can perform the two transformations together for each element.

</details>

## YouTube Ask follow-ups

<details>
<summary>13. How far does the addition analogy go?</summary>

As you observed, each operation returns another value we can reuse. With functions we also need compatible types. The identity for addition is `0` and the identity for composition is `id`. Ordinary integer addition commutes. Function composition generally does not.

</details>

<details>
<summary>14. Does function application associate to the right?</summary>

No. The [03:17 wording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=197) and the Ask explanation mix up three rules. Ordinary application `f g x` groups as `(f g) x`. The operator `(.)` and the type arrow `->` each associate to the right. To pass `g x` as one argument, write `f (g x)`. See the [Haskell Report §3.3](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html) and [the grouping table](README.md#grouping-and-order).

</details>

<details>
<summary>15. Why does the shared b look backwards?</summary>

In `(b -> c) -> (a -> b) -> (a -> c)`, `b` is the **input of the first function written** and the **output of the second**. Starting from `x :: a` makes the order clear. `g x` has type `b` and `f (g x)` has type `c`.

</details>

<details>
<summary>16. What is point-free style good for?</summary>

A definition can name the operations and leave their common input implicit. At [03:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=229), `odd = not . even` is short enough to read aloud. Expand it to `odd n = not (even n)` whenever the order feels uncertain.

</details>

<details>
<summary>17. Can I see a hard-to-read composition with the input restored?</summary>

Try `not . even . length . takeWhile isAlpha . dropWhile isSpace`. With names, write `firstWord text = takeWhile isAlpha (dropWhile isSpace text)` and `oddFirstWord text = odd (length (firstWord text))`. Now the reader can check the meaning of a word separately from its length.

</details>

<details>
<summary>18. Is the example not . even . (*2) useful?</summary>

It is well typed on integers, but doubling an integer always gives an even number. The final answer is always `False`. A good experiment has inputs that distinguish the possible results. Use `not . even . length` on `"ab"` and `"abc"` instead.

</details>

<details>
<summary>19. Why does all p = and . map p keep the p?</summary>

`map p` is the function from `[a]` to `[Bool]`. It needs a predicate. `allC p = and . map p` removes the argument `xs` but still binds `p`. In the isolated definition `allC = and . map p`, `p` would be out of scope. A fully point-free version is `allC = (and .) . map`. Which version would you prefer to read?

</details>

<details>
<summary>20. How do all and any differ on an empty list?</summary>

`all even []` is `True` because there is no counterexample. `any even []` is `False` because there is no witness. Compare the fold seeds and the stopping rules in [HW06](exercises.md#all).

</details>

<details>
<summary>21. Do we have to finish mapping before we can answer?</summary>

No. `or . map isSpace` can decide as soon as a space appears. `(or . map isSpace) (' ' : undefined)` gives `True`. Dually, a single `False` lets `and` stop. The intermediate list explains how the functions fit together without requiring a complete list in memory.

</details>

<details>
<summary>22. Are list comprehensions and folds interchangeable on every data type?</summary>

[At 05:57](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=357) the general idea is to define a fold suited to the recursive structure. For a binary tree, a combining function can receive separate answers for its left and right children. A list comprehension directly builds a list. A list-style fold over a traversal can lose the branching shape.

</details>

<details>
<summary>23. How does the while analogy separate takeWhile, dropWhile and filter?</summary>

On `[2,4,1,6]` with `even`, `takeWhile` returns `[2,4]`. Its complement `dropWhile` returns `[1,6]`, including the first failure. `filter` can accept a later match, so it returns `[2,4,6]`. The paired prefix and suffix reconstruct the input.

</details>

<details>
<summary>24. Does a library name such as Aggregate guarantee a right fold?</summary>

No. [The closing comparison](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=613) concerns the shared idea of accumulating an answer. Seeded [LINQ to Objects Aggregate](https://learn.microsoft.com/en-us/dotnet/api/system.linq.enumerable.aggregate) updates an accumulator in source order. With subtraction and seed zero, `foldl (-) 0 [1,2,3]` gives `-6`, whereas `foldr (-) 0 [1,2,3]` gives `2`. Check grouping with a non-associative operation.

</details>
