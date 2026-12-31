# Haskell Chapter 5 – Recursive Functions Part 1

[Course index](../../README.md) · [Watch the recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4) · [Transcript guide](transcript.md) · [Step through the example](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/012) · [20 questions](questions.md) · [Exercises](exercises.md)

**When the program reaches 3 in `[2,3,4]`, should it stop, skip 3, or use it?**

That depends on the rule. A comprehension selecting even numbers skips `3` and keeps looking. A product of all three numbers uses it. Neither has reached the end of the list.

[Try the same input in the browser](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/012). Choose **Even only** and advance twice. The input has moved forward twice, but only one value has contributed to the result. This is the connection between the [generator in Chapter 4](../010/README.md) and the recursive call in Chapter 5.

## One step and the remaining problem

Start with the comprehension `[x | x <- xs, even x]`. The generator chooses the current value. The guard decides whether that value contributes. Writing out the recursion makes the next input visible.

```haskell
keepRec [] = []
keepRec (x:xs)
  | even x    = x : keepRec xs
  | otherwise = keepRec xs
```

| Remaining input | Generator binds | Guard | Selected so far |
| --- | --- | --- | --- |
| `[2,3,4]` | `x = 2` | Keep | `[2]` |
| `[3,4]` | `x = 3` | Skip | `[2]` |
| `[4]` | `x = 4` | Keep | `[2,4]` |
| `[]` | No next value | No test | `[2,4]` |

Both recursive branches continue with `xs`. At `[]` the function has no further work and contributes the empty suffix. A **failed guard** rejects one choice. The **base case** supplies an answer without another recursive call.

There is a third way to finish a calculation. Try `take 3 [x | x <- [1..], even x]`. The result is `[2,4,6]`. The generator could continue forever, but the caller has all it requested. With nested generators, exhausting an inner list ends just that row. The outer generator may still have another choice.

## What the next call carries

Meijer opens at [00:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=10) with bananas and trays. Each tray represents work saved for later. At [01:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=98) he gives the name *tail call elimination* to the optimization that lets a final call reuse its caller’s place.

Consider the product of all three numbers. Ask what remains to do immediately after the recursive call returns.

```haskell
productRec []     = 1
productRec (x:xs) = x * productRec xs

productIter = go 1
  where
    go acc []     = acc
    go acc (x:xs) = let next = acc*x in next `seq` go next xs
```

| Input remaining | Direct recursion · work still pending | Iteration · current accumulator |
| --- | --- | --- |
| `[2,3,4]` | `productRec [2,3,4]` | `1` |
| `[3,4]` | `2 * productRec [3,4]` | `2` |
| `[4]` | `2 * (3 * productRec [4])` | `6` |
| `[]` | `2 * (3 * (4 * 1))` | `24` |

The direct version asks for a smaller answer and multiplies it by the head. In the second version, `go` receives the updated product and the remaining input. **Functional iteration can be expressed by passing the next state to a tail-recursive call.** When the list is empty, the accumulated value is already the answer.

Notice the invariant for this example. At every row, the accumulator multiplied by the product of the remaining input is `24`. After consuming `3`, it is `6 * 4`. At the end, it is `24 * 1`. This explains why the two calculations agree.

**A detail about space.** A call in tail position leaves no operation for its caller. Haskell can still defer arithmetic inside an accumulator. Here `seq` demands the next numeric accumulator before continuing. It forces only the outer form of a value. Tail position alone gives no universal constant-memory guarantee, and even a fully evaluated `Integer` can grow.

## Fold is abstracted recursion

At [06:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=385) Meijer asks when a pattern of recursion should become a higher-order function. At [08:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=500) he points to exactly what varies in the product example, multiplication and one.

Keep the cases for `[]` and `(x:xs)`. Give the result for the empty list the name `z` and give the operation for the nonempty list the name `step`.

```haskell
foldList :: (a -> b -> b) -> b -> [a] -> b
foldList _    z []     = z
foldList step z (x:xs) = step x (foldList step z xs)
```

That is the list recursion captured by `foldr`. The step receives the current element and the result for the tail. Whether it needs that second argument depends on the step.

| Computation | Empty result | What to do with `x` and the tail result `r` | Haskell definition |
| --- | --- | --- | --- |
| Product | `1` | Multiply | `foldr (*) 1` |
| Length | `0` | Ignore `x` and add one | `foldr (\_ r -> 1+r) 0` |
| Select evens | `[]` | Prepend `x` only if even | `foldr (\x r -> if even x then x:r else r) []` |
| Reverse | `[]` | Put `x` at the end | `foldr (\x r -> r ++ [x]) []` |
| Append a fixed `ys` | `ys` | Prepend `x` | `foldr (:) ys` |
| Conjunction | `True` | Stop at the first `False` | `foldr (&&) True` |

For example, `foldr (&&) True (False : undefined)` returns `False`. The head decides the answer, so the tail is never demanded. The equations describe how results fit together. They do not require evaluating the entire input first.

The accumulator version has a different reusable pattern. Its step receives the answer **so far** and the next element. With `Data.List.foldl'` the numeric example becomes `foldl' (*) 1`. Try changing the operation to `combine a b = 10*a + b`.

| Same input `[2,3,4]` | Grouping | Result |
| --- | --- | --- |
| `foldr combine 0` | `combine 2 (combine 3 (combine 4 0))` | `90` |
| `foldl' combine 0` | `combine (combine (combine 0 2) 3) 4` | `234` |

Multiplication on these integers hid the difference. The second operation exposes it. [Chapter 6, Part 2](../015/README.md) develops the right fold further. In this lesson we arrived at it by comparing recursive definitions.

## Recursion on numbers

With a natural number, the smaller problem is its predecessor. With a nonempty list, the smaller problem is its tail. The base case must be reachable.

```haskell
factorial 0 = 1
factorial n = n * factorial (n-1)
```

At [04:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=287), `factorial 3` expands to `3 * (2 * (1 * 1))`, giving `6`. The earlier example uses `product [1..4]`, giving `24`. For nonnegative integers, splitting the last factor `n` from `product [1..n]` explains the recurrence. The empty product is `1`.

**Try a negative input on paper.** Starting at `-1` on unbounded integers, the next arguments are `-2`, `-3` and so on. Zero gets farther away. The range `[1..(-1)]` is empty, so its product gives `1`. Neither behavior supplies a factorial for a negative number. The [worksheet](RecursiveFunctions.hs) uses `Natural` for the recursive argument, `Integer` for exact products and `checkedFactorial (-1) == Nothing` at the input boundary.

## Which arguments change?

| Function | When the recursion stops | Next problem | What one step contributes |
| --- | --- | --- | --- |
| `length xs` | Empty list | Tail | One, regardless of the head |
| `reverse xs` | Empty list | Tail | Append the head after reversing the tail |
| `zip xs ys` | Either list ends | Both tails | One pair |
| `drop n xs` | Count exhausted or list empty | Decrement the count and discard one head | The remaining suffix |
| `xs ++ ys` | Left list ends | Left tail and unchanged `ys` | One head from the left |

The slide’s `drop` stops at zero and assumes a nonnegative count. The Prelude accepts any nonpositive count as a request to keep the input. Compare `dropSlide (-1) "abc"` with `dropRec (-1) "abc"` in the worksheet.

There is a cost to the simple `reverse` definition. Each `++ [x]` walks the growing left operand when the whole answer is demanded. That gives quadratic work. An accumulator that prepends one element at a time, `foldl' (flip (:)) []`, does linear work.

## Follow the recording

| Replay | [TU Delft slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter5.pdf) | Focus | [Hutton · second edition](https://netxpert.ch/functional-programming-101-erik-meijer/#book/012) |
| --- | --- | --- | --- |
| [00:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=10) | 1 | Pending work and tail calls | §7.4 · PDF p. 107, related reading |
| [02:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=146) | 2–3 | Factorial via product | §6.1 · pp. 83–84 |
| [03:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=206) | 4–7 | Direct recursion, negative inputs and induction | §§6.1, 6.8 · pp. 83–84, 97 |
| [07:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=423) | 8–9 | Product and abstraction | §§6.2, 7.3 · pp. 85, 104–106 |
| [09:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=570) | 10–13 | Length and reverse | §6.2 · p. 86 |
| [11:09](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=669) | 14–15 | Zip, drop and append | §§6.2–6.3 · pp. 86–89 |

Run `ghci RecursiveFunctions.hs` in this folder and enter `main`. The [worked exercises](exercises.md) cover exponentiation, conjunction and concatenation. The [optional experiment](experiment.md#values-over-time) compares a running product with a final product over time.

The comprehension comparison, strict accumulator and order-sensitive test extend Meijer’s lecture. See also the [Haskell Prelude equations](https://www.haskell.org/onlinereport/haskell2010/haskellch9.html), [strict evaluation](https://www.haskell.org/onlinereport/haskell2010/haskellch6.html) and [Data.List folds](https://www.haskell.org/onlinereport/haskell2010/haskellch20.html).

## Essential statements

**Recursion explains how a result depends on a smaller problem. Iteration carries an updated state into the next step. A fold makes a recurring pattern of recursion reusable.**

**A generator supplies the next choice. A guard decides whether it contributes. The caller decides how much of a lazy result it needs.**

[Previous · Chapter 4, Part 2 · List Comprehensions](../011/README.md) · [Next · Chapter 5, Part 2 · Recursive Functions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013)
