# 006 · Types and Classes, Part 2 · Function types and curried functions

[Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4) · [Transcript guide](transcript.md) · [Slides 11–18](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter2.pdf) · [24 questions](questions.md) · [Supply one argument at a time](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/006)

The earlier title *Programming in Haskell Chapter 6 - Types and Classes Part 2* corresponds to **Chapter 2, Part 2** in TU Delft’s 2015 archive. Graham Hutton’s *Programming in Haskell*, second edition, covers the topic in §§3.5–3.6.

## Stop before the last argument

At [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=18) Erik Meijer asks us to pay particular attention to functions, values and types. We will need them throughout the remaining lectures. At [12:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=753) he asks us to practise putting the parentheses back until it feels natural.

Here is a way to test your understanding. **What have we calculated when we write `mult 2 3`?**

```haskell
mult :: Int -> Int -> Int -> Int
mult x y z = x * y * z
```

| Expression | Type of the result | What we have |
| --- | --- | --- |
| `mult` | `Int -> Int -> Int -> Int` | A function ready for its first integer |
| `mult 2` | `Int -> Int -> Int` | A function with 2 fixed |
| `mult 2 3` | `Int -> Int` | A function that multiplies its input by six |
| `mult 2 3 4` | `Int` | The number 24 |

The third row is the key. Give that result a name, pass it to another function, or use it more than once.

```haskell
timesSix = mult 2 3
map timesSix [1,2,4]     -- [6,12,24]
```

[Try it in the browser](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006). Select `mult`, choose 2 and 3, then stop. Predict the remaining type. Choose 4 and then change only the final argument to 5. What stayed the same?

## Read one arrow at a time

A function is itself a value, and it has a type. Read `a -> b` as “give me an `a` and I return a `b`.” Type the arrow as `->`. The result `b` can itself be a function.

| Function | Input type | Result type | Example |
| --- | --- | --- | --- |
| `not` | `Bool` | `Bool` | `not False` gives `True` |
| `isDigit` from `Data.Char` | `Char` | `Bool` | `isDigit '7'` gives `True` |
| `add` | `(Int,Int)` | `Int` | `add (2,3)` gives `5` |
| `zeroto` | `Int` | `[Int]` | `zeroto 3` gives `[0,1,2,3]` |
| `add'` | `Int` | `Int -> Int` | `add' 2` gives a function that adds two |

The lecture calls the input type the domain and the output type the range. In mathematical terms the declared output type is the **codomain**. The actual range can be smaller. A function that always returns `True` can have type `Bool -> Bool` even though it never returns `False`.

## One pair or one argument at a time?

```haskell
add :: (Int, Int) -> Int
add (x, y) = x + y

add' :: Int -> (Int -> Int)
add' x y = x + y
```

Both `add (2,3)` and `add' 2 3` produce 5. The interesting difference appears earlier. `add` expects one pair. `add'` expects one integer and returns a function. The apostrophe is simply part of its name.

| Idea | Example | What changes? |
| --- | --- | --- |
| Currying | `curry add` | A function on a pair becomes a function taking the two inputs in stages. |
| Partial application | `add' 1` | Supplying an actual argument gives us a reusable increment function. |
| Uncurrying | `uncurry add'` | The function can now consume an existing pair. |
| Composition | `add' 1 . timesSix` | The output of one function becomes the input to another. |

Use `map add [(2,3),(4,5)]` when the data already arrives in pairs. Use `map (add' 1) [2,4]` when one number is fixed. The first gives `[5,9]` and the second `[3,5]`.

## The two grouping rules

| Where? | What we write | With parentheses restored |
| --- | --- | --- |
| A function type groups to the **right** | `Int -> Int -> Int -> Int` | `Int -> (Int -> (Int -> Int))` |
| An application groups to the **left** | `mult x y z` | `((mult x) y) z` |

After applying `mult` to `x`, the whole result to the right of the first arrow is the type of `mult x`. Repeat the same move for `y`. These rules describe how to read an expression. They set no requirement to evaluate every argument from left to right.

Hutton’s §4.8 exercise 7 makes the returned functions visible using lambdas.

```haskell
multLambda :: Int -> Int -> Int -> Int
multLambda = \x -> (\y -> (\z -> x * y * z))
```

Substituting 2 for `x` leaves `\y -> (\z -> 2 * y * z)`. Substituting 3 for `y` leaves `\z -> 2 * 3 * z`. That last expression is precisely the rule we gave to `map`.

## Why argument order matters

At [09:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=582), Meijer chooses how many elements to keep before choosing a list. The slide uses lists of integers. GHCi also accepts lists of characters.

```haskell
firstFive = take 5
afterFive = drop 5

map firstFive ["functional","Haskell","Rx"]  -- ["funct","Haske","Rx"]
map afterFive ["functional","Haskell","Rx"]  -- ["ional","ll",""]
```

We could put the list first with `flip take`. Now `flip take "Haskell"` fixes the text and waits for a count. Applying it to 2, 4 and 7 gives `"Ha"`, `"Hask"` and `"Haskell"`. **Which input stays fixed across the calls you want to make?** That question helps us choose an argument order.

## Why the rest of the course depends on this

Try removing the final input from expressions we have already studied. Read the remaining type as a promise about the next input.

| Lesson | Partial application | Ready to receive |
| --- | --- | --- |
| [Map and filter](../014/README.md) | `map (add' 1)` | A list of integers |
| [Right folds](../015/README.md) | `foldr (+) (0 :: Int)` | A collection of integers, here a list |
| [Composition](../016/README.md) | `(.) increment` | A function that produces an `Int` |
| [Lists and tuples](../005/README.md#can-a-name-lose-its-flag) | `zip ["Ada","Bo"]` | A list of values to pair with the names |

The first two arguments to `foldr` choose how to combine values and what to return on an empty list. We can name that calculation before we have any data. Composition takes this one step further. Its first argument is itself a function.

## Practise and verify

[Load Currying.hs](Currying.hs) · [Parentheses, types and Hutton exercises](exercises.md) · [YouTube Ask follow-ups](questions.md#youtube-ask-follow-ups)

| Replay | Topic | Hutton, second edition · PDF pages |
| --- | --- | --- |
| [00:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=50) | Function types, pairs and lists | §3.5, pp. 47–48 |
| [03:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=219) | Returning a function | §3.6, pp. 48–49 |
| [06:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=390) | Three arguments, one at a time | §3.6, p. 49 and §4.8 exercise 7, p. 69 |
| [08:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=538) | Partial application | §3.6, pp. 49–50 |
| [11:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=665) | The two grouping conventions | §2.4, p. 36 and §3.6, pp. 49–50 |

The optional [RxJS experiment](experiment.md#from-a-unary-operator-to-a-curried-factory) applies the same reasoning to `OperatorFunction<T, R>`. The [operator inventory](operators.md) distinguishes unary operators from factories that accept several configuration arguments together.

## Essential Statements

> **A function can return another function. The remaining type tells us what we can do next.**

> **Currying makes the arguments available one at a time. Partial application turns the arguments we already know into a reusable function for the ones still to come.**

> **Partial application fixes an input. Composition connects an output to the next input.**

[Previous · Types and Classes, Part 1](../005/README.md) · [Next · Types and Classes, Part 3](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/007)
