# 015 · Twenty questions about foldr

[Lesson](README.md) · [Transcript guide](transcript.md) · [Try a trace](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015) · [Exercises](exercises.md)

These questions build on the learner’s YouTube Ask conversation with Gemini. Replay links point to Meijer’s explanations. The laws, counterexamples and compiler experiments expand on the questions raised after the video.

## Discover the pattern

<details>
<summary>1. What does foldr do in one sentence?</summary>

At [06:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=378), imagine interpreting the list as an expression. Keep the parentheses, substitute a chosen base for `[]` and a chosen step for every `(:)`. Thus `x : (y : [])` becomes `step x (step y v)`.

</details>

<details>
<summary>2. Why are there exactly two equations?</summary>

At [01:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=89), a list can be empty or have a head and a tail. A singleton is the second case with an empty tail. That covers it without a third rule.

```haskell
foldR _    v []     = v
foldR step v (x:xs) = step x (foldR step v xs)
```

</details>

<details>
<summary>3. Is the funny plus on the slide ordinary addition?</summary>

At [02:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=130), ⊕ is a placeholder. Read `x ⊕ answer` as `step x answer`. Its arguments may even have different types. A character and a count can give a new count. No arithmetic or associativity law is required.

</details>

<details>
<summary>4. How do I read (a → b → b) → b → [a] → b?</summary>

At [05:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=323), start with the result. A list of `a` will yield a `b`. The empty list needs a `b`. At every subsequent step the head contributes an `a` and the fold of the tail contributes a `b`. The step must return a `b` for the next application. GHCi can display a more general type with a `Foldable` constraint. Here the container is a list.

</details>

<details>
<summary>5. Does the base have to be an identity element?</summary>

No. At [03:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=227), `0` for addition and `1` for multiplication are useful identities. But `foldr (:) [4,5] [1,2,3]` deliberately places a nonempty suffix at the end. Think “answer for an empty input” first.

</details>

<details>
<summary>6. Why are and [] and or [] different?</summary>

At [04:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=265), ask what evidence would change the answer. An empty list has no counterexample to “all true”, so `and []` is `True`. It has no witness to “at least one true”, so `or []` is `False`. These answers also leave a single Boolean unchanged when combined with `(&&)` and `(||)` respectively.

</details>

## Direction and demand

<details>
<summary>7. Does foldr always start by visiting the last element?</summary>

At [00:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=58), “right” is easiest to see in the parentheses. The outer call is `step x (foldr step v xs)`. A step such as `(&&)` can decide the result from `x` alone. In `foldr (&&) True (False : undefined)`, Haskell returns `False` without inspecting the missing tail.

</details>

<details>
<summary>8. Why compare foldr and foldl using subtraction?</summary>

Addition on small integers hides a change of grouping. In `foldr (-) 0 [1,2,3]` the innermost subtraction is `3 - 0`, and the final result is `2`. In `foldl (-) 0 [1,2,3]` the left grouping starts with `0 - 1` and gives `-6`. Try [subtraction in the trace](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015). Hutton §7.4 develops the left fold.

</details>

<details>
<summary>9. Can foldr produce a result from an infinite list?</summary>

Yes, if a finite amount of input suffices for what the caller demands. `take 3 (foldr (:) [] [1..])` gives `[1,2,3]`. `foldr (||) False (True : repeat False)` gives `True`. Summing all positive integers with an ordinary numeric right fold never reaches a final answer.

</details>

<details>
<summary>10. Why does length use an underscore?</summary>

At [09:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=550), `\_ n -> 1 + n` ignores the stored element. It still needs to know whether each list cell exists. Hence `length [undefined]` is `1`, while `length (1 : undefined)` cannot find the end. The distinction is between the contents and the structure carrying them.

</details>

<details>
<summary>11. How can a right fold put the first element last?</summary>

At [12:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=723), let `rest` stand for `reverse xs`. For `1:[2,3]`, the tail’s answer is `[3,2]`. The step `\x rest -> rest ++ [x]` gives `[3,2,1]`. The position of `rest` inside the step is our choice. Repeatedly appending to growing prefixes costs quadratic time when the whole output is consumed.

</details>

<details>
<summary>12. If we leave cons alone, what can still change?</summary>

At [13:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=829), the empty-list answer alone controls the suffix. `foldr (:) [] xs` reconstructs the original list. `foldr (:) ys xs` appends `ys` to it. You can derive this by replacing only the final `[]` in the constructor expression.

</details>

## Structure and laws

<details>
<summary>13. What does Meijer mean by a homomorphism over lists?</summary>

At [02:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=168) and [07:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=462), Meijer is talking about the two constructors. If `h = foldr step v`, then `h [] = v` and `h (x:xs) = step x (h xs)`. The correspondence preserves how each case is built. The result can be a number.

Preserving concatenation is a separate claim. For subtraction, writing `h = foldr (-) 0` gives `h ([1] ++ [2]) = -1`. There is no general rule letting us replace `++` with the given step over independent results. For example `h ([1,2] ++ [3]) = 2` but `h [1,2] - h [3] = -4`.

</details>

<details>
<summary>14. How close is this to the Visitor pattern?</summary>

At [07:57](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=477), the useful analogy is that a data structure can support new operations by supplying a case for each variant. A list fold gives one answer for empty and one handler for cons. That handler receives the result for the tail. A general visitor may control traversal itself or inspect the original children directly. The fold fixes a particular recursion pattern.

</details>

<details>
<summary>15. Why is map a fold if it still returns a list?</summary>

At [14:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=880), ask the two questions again. An empty input maps to `[]`. Given a mapped tail, prepend `f x`. Hence `mapR f = foldr (\x rest -> f x : rest) []`. The output type of this fold is itself a list. For `filter`, the step can pass the tail through unchanged. [Derive both](exercises.md#derive-map).

</details>

<details>
<summary>16. What is fusion, and where did the intermediate list go?</summary>

At [15:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=908), one stage constructs a list and a second stage consumes it. When the second stage is addition, the contribution of `x` in a list of squares is simply `x*x`. Write `foldr (\x s -> x*x + s) 0 xs`. The step can add that contribution directly. Eliminating an intermediate structure this way is called **deforestation**.

</details>

<details>
<summary>17. What does it mean for the outer function to distribute over the fold?</summary>

For finite lists of total values with total functions, compare `h (foldr g a xs)` with `foldr k b xs`. It suffices to establish two equations.

```text
h a         = b
h (g x acc) = k x (h acc)
```

The base equation handles `[]`. The step equation pushes `h` through one layer of `g`. Applying the hypothesis for the tail gives the same result at the next length. In the [sum-of-squares example](exercises.md#fusion-and-banana-split), `g` puts a square on a list and `k` adds the square to a number.

</details>

<details>
<summary>18. When would an attempted fusion be wrong? Why mention strictness?</summary>

A proposed step can lose information. Suppose `h = abs`, `g = (+)` and the old tail totals could be `2` or `-2`. Both become `2` under `h`. Adding a head of `1` before taking the absolute value gives either `3` or `1`. No step that sees only `1` and `2` can recover both answers.

For partial or infinite inputs there is an additional issue. A standard sufficient condition for the general lazy fusion law is strictness of `h`, meaning `h undefined = undefined`, together with the equations on the relevant domain. [Try the counterexample](exercises.md#when-strictness-matters). Finite induction on total inputs needs no extra strictness premise.

</details>

<details>
<summary>19. How does the banana split rule differ from fusion?</summary>

At [14:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=899), Meijer names the rule. A useful picture is two questions about the same input. For `[1,2,3,4]`, one fold computes `10` and another computes `24`. Use a pair with the starting answers `(0,1)` and update each part independently. This combines parallel calculations in the mathematical sense. It requires no parallel hardware. Ordinary producer-consumer fusion addresses successive stages.

</details>

<details>
<summary>20. Does writing foldr guarantee that GHC will optimize my program?</summary>

No. An algebraic derivation shows which replacement preserves the answer. GHC also needs to recognize an applicable rewrite after inlining and other transformations. For example, sharing the intermediate list with another consumer may make eliminating it undesirable. We [inspected GHC’s output](exercises.md#inspect-the-compiler-output) for a specific program and compiler version. A claim about speed or memory would need a separate measurement.

</details>
