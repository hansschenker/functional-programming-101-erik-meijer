# 006 · 24 questions on function types and currying

[Lesson](README.md) · [Transcript guide](transcript.md) · [Supply an argument](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006) · [Exercises](exercises.md)

Questions 1–12 revisit the lecture. Questions 13–24 develop themes from the learner’s YouTube Ask discussion with Gemini. We consolidated repeated prompts and checked the examples against the slides, Hutton and GHCi. The mathematical extensions are our study notes.

## Lecture review

<details>
<summary>1. How do you read a function type?</summary>

Read `a -> b` as a function accepting an `a` and producing a `b`. Use the keyboard spelling `->`. See [00:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=50).

</details>

<details>
<summary>2. How do not and isDigit differ?</summary>

`not :: Bool -> Bool` negates a flag. `isDigit :: Char -> Bool` inspects a character. Import `Data.Char` and try `map isDigit "A7"` to get `[False,True]`.

</details>

<details>
<summary>3. Can a tuple be an input?</summary>

Yes. `add :: (Int,Int) -> Int` consumes one pair. The pattern `add (x,y)` names both components. See [02:45](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=165).

</details>

<details>
<summary>4. Can a function return a list?</summary>

`zeroto :: Int -> [Int]` returns `[0..n]`. With 3 the result is `[0,1,2,3]`. With −1 the ascending range is empty.

</details>

<details>
<summary>5. Can a function return another function?</summary>

Yes. `add' :: Int -> (Int -> Int)` takes an integer. The entire type in parentheses describes the result. See [04:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=244).

</details>

<details>
<summary>6. How do add and add' differ?</summary>

They are distinct names. `add (2,3)` and `add' 2 3` give the same sum. Only the latter definition accepts an `Int` on its own.

</details>

<details>
<summary>7. How do function arrows group?</summary>

To the right. `a -> b -> c` means `a -> (b -> c)`. In `(a -> b) -> c` the first input is itself a function. Those parentheses change the meaning.

</details>

<details>
<summary>8. How does application group?</summary>

To the left. `mult x y z` means `((mult x) y) z`. Each intermediate result stands to the left of the next argument.

</details>

<details>
<summary>9. What is mult 2 3?</summary>

A function of type `Int -> Int`. It multiplies its next input by six. Applied to 4 it gives 24. Applied to 5 it gives 30. [Try both](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006).

</details>

<details>
<summary>10. What is partial application?</summary>

Supply an argument and keep the returned function for later. At [08:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=538), supplying 1 to `add'` makes an increment function.

</details>

<details>
<summary>11. What happens on a short list?</summary>

`take 5 "Rx"` returns `"Rx"`. `drop 5 "Rx"` returns `""`. Neither requires five elements.

</details>

<details>
<summary>12. How can I practise?</summary>

Follow [12:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=753). Cover the last argument, predict the remaining type and check it with `:type`. Restore the parentheses independently in the type and in the expression.

</details>

## YouTube Ask follow-ups

<details>
<summary>13. Why does Meijer stress this lesson?</summary>

At [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=18) he emphasises functions, values and types for the remaining lectures. Recognise a returned function and `map (add' 1)`, `foldr (+) 0` and `(.) increment` become examples of the same move.

</details>

<details>
<summary>14. Is a function a morphism between sets?</summary>

In the category of sets a morphism is a total function between sets. Other categories have other kinds of arrows. Haskell permits failure and nontermination, so the simple set model has limits.

</details>

<details>
<summary>15. Do codomain and range mean the same thing?</summary>

The type `a -> b` declares `b` as the codomain. The range or image is the set of outputs actually reached. `const True :: Bool -> Bool` reaches only `True`.

</details>

<details>
<summary>16. How do identity and composition relate to these arrows?</summary>

For compatible functions, `id . f` and `f . id` give the same answers as `f`. In `g . f`, the output of `f` must fit the input of `g`. See [our composition lesson](../016/README.md#laws-of-composition).

</details>

<details>
<summary>17. Can every function be curried?</summary>

For a function on a pair, `curry :: ((a,b) -> c) -> a -> b -> c` gives the staged form. Use `\x y z -> f (x,y,z)` for a triple. A single indivisible argument has no such pair to separate.

</details>

<details>
<summary>18. Does a partial application make a partial function?</summary>

These are independent ideas. `add' 1` is a partial application that works on every defined `Int`. `head` is a partial function because it fails on `[]`.

</details>

<details>
<summary>19. Why do parentheses point in opposite directions?</summary>

In `f :: a -> (b -> c)`, the result after the first argument has type `b -> c`. In `(f x) y`, this very result becomes the function applied to `y`.

</details>

<details>
<summary>20. Does grouping dictate evaluation order?</summary>

No. Left grouping describes the syntax. Haskell can leave an unused argument unevaluated. For instance `const 42 undefined` gives 42.

</details>

<details>
<summary>21. When should I keep a tuple?</summary>

When values already occur together. `map add [(2,3),(4,5)]` consumes pairs directly. So does `map (uncurry add')`. When one input stays fixed, the curried form is convenient.

</details>

<details>
<summary>22. Why does GHCi show a different type for take 5?</summary>

The slide specialises it to `[Int] -> [Int]`. GHCi infers `[a] -> [a]`. Keeping a prefix never needs to inspect an element’s type. [Part 3](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/007) studies polymorphism.

</details>

<details>
<summary>23. How does argument order influence reuse?</summary>

`take 5` fixes a length. `flip take "Haskell"` fixes a list. With the latter, `map (flip take "Haskell") [2,4,7]` gives `["Ha","Hask","Haskell"]`.

</details>

<details>
<summary>24. How does partial application differ from composition?</summary>

In `timesSix = mult 2 3`, we fix two inputs. In `increment . timesSix`, we connect two functions. On 4 the result is 25. Swapping them gives 30. Try both in [Currying.hs](Currying.hs).

</details>

[Haskell report · Function types](https://www.haskell.org/onlinereport/haskell2010/haskellch4.html) · [Prelude · curry and uncurry](https://www.haskell.org/onlinereport/haskell2010/haskellch9.html) · [RxJS follow-up · Which factories take several arguments?](operators.md)
