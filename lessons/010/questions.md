# 010 · 20 questions about list comprehensions

[Lesson](README.md) · [Transcript guide](transcript.md) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/010) · [Haskell worksheet](Comprehensions.hs)

These are our own review questions based on Meijer’s lecture, [slides 2–12](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter4.pdf), [Hutton §§5.1–5.2](https://netxpert.ch/functional-programming-101-erik-meijer/#book/010) and [HW04](exercises.md). The final questions develop the learner’s observation about query notation. Try each example before opening its answer.

## Choices and results

<details>
<summary>1. What does the bar separate?</summary>

In `[x*x | x <- [1..5]]`, the left side specifies the result for one choice. The right side tells us how to make the choices. Meijer reads this example at [03:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=235).

</details>

<details>
<summary>2. What makes a clause a generator?</summary>

At [04:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=267) the clause `x <- [1..5]` provides a list and a pattern. Each successive element is matched against the pattern. Here it simply gets the name `x`.

</details>

<details>
<summary>3. Does a comprehension automatically remove duplicates?</summary>

No. `[x*x | x <- [-2,2]]` yields `[4,4]`. Both elements contribute even though their squares are equal. A mathematical set of these squares contains a single member.

</details>

<details>
<summary>4. Why does traversing a list require no equality test?</summary>

A nonempty list provides its head and tail. Visiting those cells never requires comparing their contents. For example, `[f 3 | f <- [(+1),(*2)]]` yields `[4,6]` without testing the two functions for equality.

</details>

<details>
<summary>5. What does a wildcard contribute?</summary>

In `[1 | _ <- "abc"]`, each character contributes one result, while its identity is ignored. This gives `[1,1,1]`. Summing it counts the characters. The [copies exercise](exercises.md#copies) uses the same idea.

</details>

## Order and dependency

<details>
<summary>6. Which value changes first in the slide 4 example?</summary>

At [05:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=316), `y` ranges over `[4,5]` for each `x`. The first two results are `(1,4)` and `(1,5)`.

</details>

<details>
<summary>7. Does exchanging the two generators turn (x,y) into (y,x)?</summary>

No. At [05:41](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=341) the pair expression stays intact. Now the first two pairs are `(1,4)` and `(2,4)`. Only the order of visiting the choices changed.

</details>

<details>
<summary>8. How many pairs come from two independent lists?</summary>

For ordinary finite lists of lengths `m` and `n`, each first choice gets all `n` second choices. That makes `m*n` pairs, including repetitions. One empty input gives zero pairs.

</details>

<details>
<summary>9. Why does the dependent example have only six pairs?</summary>

At [07:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=464) the range for `y` starts at `x`. Its lengths are three, two and one. Every generated pair already satisfies `y >= x`.

</details>

<details>
<summary>10. Can the second generator be moved ahead of the first?</summary>

In `y <- [x..3]`, the lower bound needs `x`. Moving this clause before the binding of `x` leaves it out of scope unless a different, outer `x` is available.

</details>

<details>
<summary>11. How can the guard and dependent range give the same output?</summary>

For each `x` from one through three, filtering `[1..3]` by `y >= x` leaves exactly `[x..3]`. The row order is unchanged. The guard checks nine candidates while the dependent generator supplies six.

</details>

<details>
<summary>12. What if the inner list never ends?</summary>

With `take 4 [(x,y) | x <- [1,2], y <- [1..]]`, the four pairs all start with `1`. Haskell visits nested choices depth first, so the second row is never reached.

</details>

## Flattening and guards

<details>
<summary>13. How does a list of lists become a single list?</summary>

At [09:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=554) the outer generator binds a row `xs`. The inner generator binds each `x` in that row. The expression returns `x`. An empty row contributes nothing.

</details>

<details>
<summary>14. Does concat remove every level of nesting?</summary>

It removes one level. For example, `concat [[[1],[2]],[[3]]]` gives `[[1],[2],[3]]`. The elements of the rows were themselves lists.

</details>

<details>
<summary>15. How does a guard differ from a generator?</summary>

A generator supplies bindings. A guard evaluates a Boolean with the bindings already available. In `[x | x <- [1..10], even x]`, the guard leaves `[2,4,6,8,10]`.

</details>

<details>
<summary>16. Which number belongs on the left of mod?</summary>

At [11:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=682) the candidate divisor is on the right. The test asks whether dividing 15 by three leaves zero remainder. The [divisors exercise](exercises.md#divisors) makes the argument order explicit.

</details>

<details>
<summary>17. Why is one excluded by the lecture’s test?</summary>

`factors 1` returns `[1]`. The comparison list `[1,1]` has two entries, so the lists differ. One is not prime.

</details>

<details>
<summary>18. Does prime 15 need all four factors?</summary>

No. Comparing `[1,3,5,15]` with `[1,15]` stops when three and fifteen differ. GHCi can confirm the same behavior with `(1 : 3 : undefined) == [1,15]`.

</details>

## Across languages

<details>
<summary>19. Which parts of the query correspond to a Haskell generator, guard and result?</summary>

At [06:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=402) Meijer connects the notation to LINQ and SQL. In the [comparison](README.md#one-idea-across-languages), `from` supplies values, `where` keeps qualifying choices and `select` constructs the output. SQL uses `ORDER BY` to specify the sequence you want.

</details>

<details>
<summary>20. What does the repeated two reveal?</summary>

On `[4,2,3,2]`, squaring the even values produces `[16,4,4]` in a Haskell list. The mathematical set has two distinct members. SQL ordinarily retains both rows with a square of four. `SELECT DISTINCT` removes repeated result rows.

</details>
