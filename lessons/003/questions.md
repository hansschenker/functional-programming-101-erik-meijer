# 003 · First Steps, Part 1 · Review questions

[Lesson notes](README.md) · [Transcript guide](transcript.md) · [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4) · [GHCi practice](FirstSteps.hs)

These questions draw on the YouTube Ask conversation supplied for this lesson. We combined repeated prompts, answered the missing example and checked the notation against [TU Delft’s slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf), the [subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%201%20-%20First%20Steps%20Part%201.srt) and Graham Hutton’s [§§2.1–2.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/003). The answers are our own. Empty inputs, traversal counts and the reversal rule extend the lecture.

Predict the answer before opening it. For questions about `xs`, use `let xs = [1,2,3,4,5] :: [Int]` in GHCi.

## Practice and GHCi

<details>
<summary>1. Why repeat something as simple as typing a list?</summary>

Meijer’s *Karate Kid* analogy is about attention. Each time you can write the brackets, commas and spaces without pausing, you have more attention for the problem. A useful drill is to vary just one part of an expression and predict what will change.

Replay [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=18)

</details>

<details>
<summary>2. What is the difference between GHC and GHCi?</summary>

GHC is the Glasgow Haskell Compiler. GHCi is its interactive environment. You can ask GHCi for the value or type of one expression without writing a complete program. “Glorious” is the joke in the lecture.

Replay [02:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=121)

</details>

<details>
<summary>3. How can I use GHCi to check a prediction?</summary>

Run `ghci` in a terminal. At the prompt enter `head (tail [1,2,3])`. You should see `2`. Now enter `:type tail` and look for a list on both sides of the arrow. The command `:quit` exits GHCi.

Replay [03:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=209)

</details>

<details>
<summary>4. Why does moving two parentheses change 14 to 20?</summary>

`2 + 3 * 4` groups as `2 + (3 * 4)`. In `(2 + 3) * 4` the sum supplies the left operand of multiplication. You can check both directly in GHCi.

Replay [04:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=253)

</details>

## Lists and the Prelude

<details>
<summary>5. What is the standard Prelude?</summary>

It is the module that an ordinary Haskell program imports implicitly. It supplies familiar names including `head`, `take`, `sum` and `reverse`. The standard library also contains other modules that you can import separately.

Replay [04:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=293)

</details>

<details>
<summary>6. What do head and tail return for a one-element list?</summary>

Try `head [9]` and `tail [9]`. The first returns the number `9` and the second returns the empty list `[]`. Both operations require a nonempty input.

Replay [05:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=338)

</details>

<details>
<summary>7. Which element does xs !! 2 select?</summary>

The third one. With `xs = [1,2,3,4,5]`, the values at indices 0, 1 and 2 are 1, 2 and 3. Index 2 is valid here. A negative index or one past the end causes an error when evaluated.

Replay [06:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=367)

</details>

<details>
<summary>8. Does every use of !! traverse the entire list?</summary>

For a valid index `i`, it follows `i` links and reads the element there. `xs !! 0` needs only the first cell. Reaching the last position can take time proportional to the length of the list.

Replay [06:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=396)

</details>

<details>
<summary>9. Why would repeated indexing be expensive?</summary>

Fetching positions 0 through 4 separately from the same start visits `1 + 2 + 3 + 4 + 5 = 15` cells. A single traversal visits five. To transform or select elements, later lessons will introduce `map` and `filter`.

Replay [07:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=460)

</details>

<details>
<summary>10. Do take and drop always return equally long lists?</summary>

The cut sets the length of the prefix, up to the available input. For five values, `take 3 xs` gives three and `drop 3 xs` gives two. With a cut of 8 they give all five and none. `take 1 xs` returns a list, whereas `head xs` returns an element.

Replay [07:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=473)

</details>

<details>
<summary>11. Why can take 3 finish on an infinite list while length cannot?</summary>

`take 3 [1..]` needs only enough input for three elements. `length` must discover the end, even if it never inspects the values inside the cells. There is no end to find in `[1..]`.

Replay [08:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=513)

</details>

<details>
<summary>12. What do sum and product return for an empty list?</summary>

For numbers, `sum []` gives `0` and `product []` gives `1`. Those are the starting values that leave addition and multiplication unchanged. For `[1,2,3,4,5]` the same functions give `15` and `120`.

Replay [08:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=538)

</details>

<details>
<summary>13. How do append and reverse interact?</summary>

Try `reverse ([1,2] ++ [3,4])`. The result is `[4,3,2,1]`. To get that result from these two pieces, reverse each one and swap their order. For finite lists the rule is `reverse (xs ++ ys) == reverse ys ++ reverse xs`.

Replay [09:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=561)

</details>

## Reading the notation

<details>
<summary>14. How do I translate the slide with f(a,b) + c d?</summary>

Under the slide’s convention, `c d` is a product. With a curried Haskell function, write `f a b + c * d`. A concrete version is `max 2 3 + 4 * 5`, which gives `23`. This fills in the slide question that Ask left unanswered.

Replay [10:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=612)

</details>

<details>
<summary>15. Are parentheses forbidden in Haskell function calls?</summary>

`f(x)` and `f x` are both valid ways to pass `x`. The parentheses become essential for grouping a larger argument such as `f (g x)`. Also pay attention to token boundaries. `fxy` is a single name.

Replay [11:43](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=703)

</details>

<details>
<summary>16. Does f a + b apply f to the entire sum?</summary>

The argument is `a`. Application binds more tightly than `+`, so the grouping is `(f a) + b`. With `double x = 2 * x`, compare `double 3 + 4` giving `10` with `double (3 + 4)` giving `14`.

Replay [12:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=759)

</details>

<details>
<summary>17. How does f x y differ from f (x,y) and f (g x)?</summary>

`f x y` means `(f x) y`. The result of `f x` must accept `y`. In `f (x,y)`, the function receives one pair. In `f (g x)`, it receives the result of one application. Composition captures the last pattern as `(f . g) x`.

Replay [13:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=822)

</details>

<details>
<summary>18. Does the last row on slide 12 mean multiplication or another application?</summary>

**Multiplication.** Both [slide 12](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) and Hutton §2.4 give `f x * g y`. The supplied Ask notes instead used `(f x) (g y)`, which belongs to the preceding row. With `double :: Int -> Int`, `double 3 * succ 4` gives `30`. Using `(double 3) (succ 4)` would try to apply an integer as a function. GHCi rejects it.

Replay [14:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=851)

</details>
