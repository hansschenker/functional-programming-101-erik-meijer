# 014 · Twenty questions about higher-order functions

[Lesson](README.md) · [Transcript guide](transcript.md) · [Test the examples](HigherOrder.hs) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014)

These questions draw on the learner’s YouTube Ask conversation with Gemini. Replay links return to Meijer’s explanation. The examples, corrections and proofs below extend the lecture. Try answering before expanding each question.

## Functions as arguments and results

<details>
<summary>1. How can I recognize a higher-order function?</summary>

At [00:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=59), look at the arguments and the result. If at least one is itself a function, the definition qualifies. `twice` takes a function. `twice reverse` is the resulting function waiting for a list.

</details>

<details>
<summary>2. How do I read the type of twice?</summary>

At [01:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=85), `::` reads “has type”. In `twice :: (a -> a) -> a -> a`, the first input is a function that returns the same type it takes. The next input has that type. So does the final result. We may choose numbers in one use and lists in another.

</details>

<details>
<summary>3. Why must the input and output of f fit together?</summary>

At [01:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=90), follow `twice (*2) 3` through `(*2) ((*2) 3)` to `12`. The first call supplies the second call’s input. Try `twice even (3 :: Int)`. The first result would be a `Bool`, and `even` cannot test a `Bool` for divisibility. GHCi rejects it before evaluation.

</details>

<details>
<summary>4. Why keep the first parentheses when arrows group to the right?</summary>

At [02:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=141), `(a -> a) -> a -> a` means `(a -> a) -> (a -> a)`. Removing the first pair gives `a -> a -> a -> a`, a different type. Application goes the other way. `twice f x` reads `(twice f) x`. The parentheses in `f (f x)` specify a nested call.

</details>

<details>
<summary>5. Is a higher-order function a function factory?</summary>

That is a useful way to read the result-producing case at [00:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=59). `map (+1)` makes a reusable increment-every-element function. The definition also covers consumers such as `testAtZero :: (Int -> Bool) -> Bool` with `testAtZero p = p 0`. Its result is a Boolean. The higher-order part is its argument.

</details>

## Reusable patterns and domain language

<details>
<summary>6. Which five common programming idioms can I capture this way?</summary>

The first three come from the lesson. The last two extend the idea at [02:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=173).

| Repeated task | Supply a rule | Result |
| --- | --- | --- |
| Repeat a step | `twice (+1) 3` | `5` |
| Transform every element | `map (*2) [1,2,3]` | `[2,4,6]` |
| Select matches | `filter even [2,3,4]` | `[2,4]` |
| Keep a matching prefix | `takeWhile even [2,3,4]` | `[2]` |
| Combine elements | `foldr (+) 0 [1,2,3]` | `6` |

The caller can change `even` to `odd` while leaving the traversal untouched. That is the practical benefit of avoiding repetition.

</details>

<details>
<summary>7. What does laziness contribute?</summary>

At [03:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=211), the issue is how soon an argument is evaluated. `take 3 (filter even [1..])` needs only enough input to find `2`, `4` and `6`. The producer can stop there. In contrast, `take 1 (filter (const False) [1..])` never finds a match or an end. Passing functions and evaluating on demand are separate ideas.

</details>

<details>
<summary>8. Why do higher-order functions help build a domain-specific API?</summary>

At [03:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=233), consider the weather example in the [lesson](README.md#build-a-tiny-weather-vocabulary). `below 5` produces a rule. `both` combines rules and returns another rule, so the result can go wherever a rule can go. A forecaster can express “from freezing up to five degrees” as `both (atLeast 0) (below 5)`. The list traversal stays in `select`.

</details>

<details>
<summary>9. Is every API an embedded language? Do I need a syntax tree?</summary>

An API exposes operations. When its vocabulary and composition rules let you express problems in a domain, it can serve as an embedded language in Haskell. In our example a rule already means a function `Reading -> Bool`. A separate representation and interpreter could help if we wanted to print, inspect or translate rules before applying them. Direct function composition suffices here.

</details>

## Map and filter

<details>
<summary>10. Does the type of map tell us exactly what it does?</summary>

At [05:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=301), `(a -> b) -> [a] -> [b]` points to `f` as a way to obtain a `b`. But `discard _ _ = []` also fits that signature. On `[1,2]`, `map id` returns `[1,2]` and `discard id` returns `[]`. The equations say how many results to keep and in what order.

</details>

<details>
<summary>11. What is a section, and how can map change the type of raw data?</summary>

At [05:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=353), `(+1)` means `\x -> x + 1`. Supplying one number gives another number. For a type change, try `map even [2,3]` to get `[True,False]` or `map Celsius [0,5]` to get `[Celsius 0,Celsius 5]`. All three use the same traversal.

</details>

<details>
<summary>12. How do I read a list comprehension?</summary>

At [06:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=387), `[f x | x <- xs]` draws `x` from `xs` and includes `f x`. At [08:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=534), `[x | x <- xs, p x]` adds a guard. A failing test contributes nothing. Write the generator with `<-`. A single `<` is a less-than comparison.

</details>

<details>
<summary>13. How does the recursive map build a list?</summary>

At [07:35](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=455), `[]` contributes `[]`. For `x:xs`, `mapR f (x:xs) = f x : mapR f xs`. The constructor `(:)` takes one element and a list. Appending two lists uses `(++)`. On `[1,3]`, the result is `2 : 4 : []` when `f` is `(+1)`.

</details>

<details>
<summary>14. What happens when a predicate fails?</summary>

At [09:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=592), `p :: a -> Bool` returns a decision about one element. A failed guard skips that element, then `filter` keeps searching. In `filter even [2,3,4]`, the `3` disappears and the `4` survives. `takeWhile even` stops at `3`.

</details>

<details>
<summary>15. Can we exchange map and filter?</summary>

[Compare both orders](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014). The test in `filter p (map f xs)` sees `f x`. To test the same thing before mapping, use `filter (p . f)`. For finite lists and total functions,

```haskell
filter p (map f xs) == map f (filter (p . f) xs)
```

For `p = even` and `f = (+1)`, this means selecting the original odd numbers before incrementing them. The [homework](exercises.md#which-values-does-the-predicate-see) asks a different question about a test on the original values.

</details>

## Reasoning about lists

<details>
<summary>16. Which algebraic laws can I use? Does fusion guarantee a speedup?</summary>

At [04:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=256), Meijer gives the motivation. Try these instances on finite lists of comparable values and total functions.

```haskell
map id xs == xs
map f (map g xs) == map (f . g) xs
filter q (filter p xs) == filter (\x -> p x && q x) xs
```

The first two are the identity and composition laws for lists. In the third, `p` gets the first decision. Compare the resulting lists with `==`. Ordinary functions have no general equality test in Haskell. Combining stages can avoid intermediate work. Actual performance depends on what the compiler produces and which results are demanded.

</details>

<details>
<summary>17. What does “defined inductively on a list” mean?</summary>

At [07:35](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=455) and [09:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=561), the two shapes are `[]` and `x:xs`. Every finite list can be built from the empty list by adding one element at a time. A structurally recursive definition follows those shapes and uses the result on the smaller tail. A proof by structural induction follows exactly the same cases.

</details>

<details>
<summary>18. How can the two equations prove the identity law?</summary>

Prove `mapR id xs = xs` for every finite list. For the empty list, the defining equation gives `mapR id [] = []`. Assume the claim for the tail `xs`. Then

```text
mapR id (x:xs)
  = id x : mapR id xs     by the nonempty equation
  = x    : mapR id xs     by the definition of id
  = x    : xs             by the assumption for the tail
```

The two cases cover all finite lists. Running many examples gives evidence. This argument explains why every finite length works.

</details>

<details>
<summary>19. Is reduction the opposite of induction?</summary>

Think of three different questions. **Construction** asks how to build `1 : 2 : []`. **Induction** asks how to prove a claim for every finite list. **Reduction** asks how to simplify an expression, for example `twice (+1) 3` to `5`. A fold can consume list structure and build another list in the same calculation. These ideas fit together without forming an opposite pair.

</details>

<details>
<summary>20. What is universal about map, filter and fold?</summary>

At [10:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=628), the shared pattern is the empty case and a step that can use the result for the tail. For a finite list, these two choices determine `foldr step base` uniquely. The step may construct a list, select a value or calculate a number. It can even ignore its second argument.

There is a second way to characterize `map` and `filter`. Fix a transformation or predicate. Say what happens to `[]`, to each singleton `[x]`, and require that joining lists with `++` joins the outputs the same way. Every finite list is a concatenation of singletons, so those decisions determine the whole result. Try the [derivation and further reading](exercises.md#from-singletons-to-foldr).

</details>
