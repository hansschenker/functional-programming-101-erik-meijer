# Chapter 5, Part 1 · 20 questions on recursion

[Lesson notes](README.md) · [Transcript guide](transcript.md) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/012) · [Haskell worksheet](RecursiveFunctions.hs)

These original questions draw on Meijer’s lecture, [slides 1–15](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter5.pdf), [Hutton §§6.1–6.3 and 7.3–7.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/012) and the learner’s observations about iteration, generators and folds. Predict each answer before opening it.

## Advancing one step

<details>
<summary>1. What do a generator and a recursive list function have in common?</summary>

Both can be understood one choice at a time. On a nonempty list, identify the current head and the remaining tail. A generator binds the next choice. A recursive function specifies what to do with the smaller problem.

</details>

<details>
<summary>2. Does a failed guard end the whole computation?</summary>

No. In `[x | x <- [2,3,4], even x]`, the guard skips `3`. The next generator choice is still `4`. The [three definitions](exercises.md#from-a-generator-to-a-fold) all give `[2,4]`.

</details>

<details>
<summary>3. What if one generator is nested inside another?</summary>

When a finite inner list runs out, the outer generator may supply another value. For `[(x,y) | x <- [1,2], y <- [x..2]]`, exhausting the first row still leaves `(2,2)`. See [Chapter 4](../010/README.md).

</details>

<details>
<summary>4. Does every useful result require reaching a base case?</summary>

No. `take 3 [x | x <- [1..], even x]` produces `[2,4,6]`. The consumer stops asking for elements before the source ends. A recursive definition can also produce a first list cell before its tail is known.

</details>

<details>
<summary>5. What does a tray represent in the lecture?</summary>

At [00:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=10) Meijer puts postponed work on a tray. In `x * productRec xs`, multiplication by `x` is waiting for the smaller answer.

</details>

<details>
<summary>6. How can functional iteration be written with recursion?</summary>

Pass the updated state and the remaining input to the next call. For a product, the states on `[2,3,4]` are `1`, `2`, `6` and `24`. The initial one is the seed.

</details>

<details>
<summary>7. Does a tail call guarantee constant memory?</summary>

No. At [01:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=98) the subject is reuse of call frames. A lazy accumulator may still retain deferred work. The worksheet demands the numeric update before continuing. The size of the accumulated value itself can grow.

</details>

## Stopping and making progress

<details>
<summary>8. Why is the empty product one?</summary>

One leaves every factor unchanged. Thus the final nonempty case for a singleton `[x]` becomes `x * 1`. An empty product of zero would make every finite product zero.

</details>

<details>
<summary>9. Why do the two factorial demonstrations give different numbers?</summary>

At [02:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=179) Meijer uses four and gets twenty-four. At [04:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=287) the recursive example uses three and gets six. Compare both methods at the same nonnegative input to check agreement.

</details>

<details>
<summary>10. Is a base case enough to guarantee termination?</summary>

No. Subtracting one from a negative unbounded integer moves away from zero. On its intended domain a nonnegative countdown eventually reaches zero. A finite list shrinks by one cell on each call that takes its tail.

</details>

<details>
<summary>11. What does induction add to the examples?</summary>

At [06:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=411) the definition suggests a proof. For `productRec` and `foldr (*) 1`, both empty cases yield one. If the two agree on `xs`, multiplying each answer by the same `x` proves agreement on `x:xs`. This covers finite lists of integers.

</details>

<details>
<summary>12. Where did the recursion go in product [1..n]?</summary>

At [09:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=540) Meijer points out that the traversal is already provided by `product`. For positive `n`, separating the last factor gives the product through `n-1` times `n`.

</details>

## Abstracting the repeated work

<details>
<summary>13. What exactly does foldr abstract?</summary>

At [08:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=500) Meijer separates the traversal from the two decisions specific to product. Supply one answer for `[]` and one function of the head and the recursive result for the tail. A right fold packages that pattern.

</details>

<details>
<summary>14. What changes when product becomes length?</summary>

The empty result changes from one to zero. The step becomes `\_ n -> 1+n`. It can ignore every element, so `lengthRec [undefined,undefined]` yields two.

</details>

<details>
<summary>15. How can a fold express the guard in a comprehension?</summary>

Use `foldr (\x r -> if even x then x:r else r) []`. At an even head, prepend that value. At an odd head, return the tail’s answer unchanged.

</details>

<details>
<summary>16. Why compare folds using something besides multiplication?</summary>

With `combine a b = 10*a + b`, a right fold on `[2,3,4]` with seed zero returns `90`. The left fold returns `234`. Integer multiplication gave the same result in both groupings and hid this distinction.

</details>

<details>
<summary>17. How much input does a right fold need?</summary>

The step decides. `False && anything` gives `False` even when the second argument would fail. Consequently `foldr (&&) True (False : undefined)` returns `False`. See [the conjunction alternatives](exercises.md#conjunction).

</details>

## One argument or two

<details>
<summary>18. Which part of reverse makes the simple definition expensive?</summary>

At [10:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=627) the reversed tail is followed by a singleton. The cost of appending grows with that left list. Prepending each new head to an accumulator avoids those repeated walks.

</details>

<details>
<summary>19. What determines how far zip advances?</summary>

At [11:34](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=694) each step needs two heads. Once either input ends there is no pair to produce. For example, `zipRec "ab" [1..]` gives `[('a',1),('b',2)]`.

</details>

<details>
<summary>20. How do drop and append differ when they both have two arguments?</summary>

At [12:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=756) each step of `drop` decreases the count and moves to the tail. At [13:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=780) append moves through only its left argument. This is why `take 3 (appendRec [1..] undefined)` can return `[1,2,3]`.

</details>
