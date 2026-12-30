# 004 · First Steps, Part 2 · Review questions

[Lesson notes](README.md) · [Transcript guide](transcript.md) · [Exercises](exercises.md) · [Watch](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4)

These 18 questions consolidate the supplied YouTube Ask conversation. We filled in the two unanswered script examples from [slides 14–15](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf). The explanations draw on [TU Delft’s subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%201%20-%20First%20Steps%20Part%202.srt), [Hutton §2.5](https://netxpert.ch/functional-programming-101-erik-meijer/#book/004) and GHCi 9.6.6. The edge cases and scope test are our additions.

Predict the answer before expanding each question. To try the expressions, open [test.hs](test.hs) in GHCi.

## Files and functions

<details>
<summary>1. Why does Meijer call the file a script?</summary>

It is his teaching term for a small collection of definitions. The same Haskell source can be loaded interactively or used to build a program. A file’s length does not determine how Haskell treats it.

Replay [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=18)

</details>

<details>
<summary>2. How should I name the file?</summary>

Use `test.hs` for this exercise. The standard `.hs` suffix helps you and your tools recognize ordinary Haskell source. Check that the editor did not add a second extension such as `.txt`.

Replay [01:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=60)

</details>

<details>
<summary>3. What was missing from the first script in the Ask notes?</summary>

Slide 14 gives `double x = x + x` and `quadruple x = double (double x)`. The inner call to `double` supplies the input of the outer call. In `quadruple 10`, the two intermediate results are 20 and 40.

Replay [02:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=153)

</details>

<details>
<summary>4. When do I use ghci test.hs and when do I use :load test.hs?</summary>

Run `ghci test.hs` in a terminal to start a session. In an existing session, use `:load test.hs`. If the file is missing, compare the directory shown by `:show paths` with the location where you saved it.

Replay [02:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=169)

</details>

<details>
<summary>5. Why does take accept double 2 as an argument?</summary>

`take` needs a count. The expression `double 2` supplies 4. The parentheses give the whole expression to `take`, so `take (double 2) [1,2,3,4,5,6]` returns `[1,2,3,4]`.

Replay [03:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=201)

</details>

## Editing and reloading

<details>
<summary>6. Why does factorial 0 return 1?</summary>

The range `[1..0]` is empty, and `product []` is 1. The same range behavior gives `factorial (-1)` a misleading result of 1. The mathematical definition here assumes a nonnegative integer.

Replay [04:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=241)

</details>

<details>
<summary>7. What happens when the average is fractional?</summary>

The script uses `div` for integer division. `average [1,2]` gives 1. `average [-1,0]` gives −1. Rounding down differs from truncating toward zero on the negative example.

Replay [04:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=265)

</details>

<details>
<summary>8. How do I write the average without backticks?</summary>

Use `average ns = div (sum ns) (length ns)`. The usual prefix form takes two arguments. With backticks, the same function can sit between them. Using apostrophes around `div` is a syntax error.

Replay [04:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=291)

</details>

<details>
<summary>9. I saved the script. Why is factorial still out of scope?</summary>

In the lecture’s two-window setup, saving updates the file. The current GHCi session still has the old definitions. Enter `:reload`, look for a successful load, then try `factorial 10` again. If it fails, check `:show modules` and confirm that you edited the loaded file.

Replay [05:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=331)

</details>

## Names and layout

<details>
<summary>10. Which names can I use for functions and parameters?</summary>

Ordinary examples include `myFun`, `fun1` and `arg_2`. A name can also begin with an underscore, as in `_value`. A lone underscore is special. An uppercase name like `DoubleIt` would be read as a constructor in this position.

Replay [06:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=363)

</details>

<details>
<summary>11. Are x and x' connected automatically?</summary>

They are distinct names. In `let x = 4` followed by `let x' = x + 1`, the expression on the right establishes the relationship. The apostrophe alone specifies no operation.

Replay [06:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=386)

</details>

<details>
<summary>12. Does every type start with a capital letter?</summary>

Named type constructors such as `Int`, `Bool` and `Maybe` start with uppercase letters. In `Maybe a`, the lowercase `a` is a type variable. In an expression, an uppercase name such as `Just` can also name a data constructor.

Replay [06:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=402)

</details>

<details>
<summary>13. Do xs and xss have to be lists?</summary>

The names suggest a list and a list of lists. They impose no type. For example, GHCi accepts `let xs = 42`. Meijer calls the convention a light form of Hungarian notation because the name suggests the shape of a value. A descriptive name such as `temperatures` is equally legal.

Replay [07:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=430)

</details>

<details>
<summary>14. Which characters have to line up?</summary>

The first characters of peer definitions in the same layout group. Align their names. The equals signs can occupy different columns. Use spaces to avoid surprises from different tab widths.

Replay [08:35](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=515)

</details>

<details>
<summary>15. Does every indentation change cause a syntax error?</summary>

A misplaced line can continue the preceding item, make the file invalid or close a group. In [the scope experiment](README.md#which-definitions-belong-together), moving `c` to the outer column makes it visible at the prompt while preserving the values of `a` and `d`.

Replay [09:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=566)

</details>

<details>
<summary>16. When are braces and semicolons useful?</summary>

They can express grouping explicitly. The local definitions can be written as `where { b = 1; c = 2 }`. With ordinary layout, aligned definitions on separate lines are sufficient.

Replay [09:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=584)

</details>

## Working at the prompt

<details>
<summary>17. How do :edit, :?, and :quit fit into the workflow?</summary>

`:edit test.hs` opens that file. `:edit` by itself selects the most recently loaded module. To choose an editor, use `:set editor` followed by its command. `:?` lists commands and `:quit` ends the session.

Replay [10:45](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=645)

</details>

<details>
<summary>18. Why use :type if I can just run the expression?</summary>

`:type take (double 2)` shows that the result is still a function from a list to a list. The command can also reveal a limitation. `:type average []` reports `Int`, yet evaluating `average []` divides by zero. Type checking and testing the input assumptions answer different questions.

Replay [10:56](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=656)

</details>
