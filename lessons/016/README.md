# 016 · Higher-Order Functions, Part 3 · Function composition

[Build a function](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4) · [Transcript guide](transcript.md) · [Questions and YouTube Ask](questions.md) · [Haskell worksheet](Composition.hs) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/016)

## Do not fear the algebra

**Addition takes two numbers and gives us a new number. Function composition takes two compatible functions and gives us a new function.**

Try [Meijer’s analogy](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=41) in GHCi. Write both operators in parentheses so that we can supply their two arguments in exactly the same way.

```haskell
let total = (+) 2 3
let isOdd = (.) not even
```

We can use the new number in another addition and the new function in another composition. Try `total + 4` and `(isOdd . length) "abc"`. The results are `9` and `True`.

| Operation | Two inputs | New value | Use it |
| --- | --- | --- | --- |
| Addition `(+)` | `2` and `3` | `2 + 3` is `5` | Add four to the sum |
| Composition `(.)` | `not` and `even` | `not . even` is a predicate | Apply it to `7` or pass it to `filter` |

On [slide 19](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf), Meijer defines `odd = not . even`. In the worksheet we call it `oddC` so that Prelude’s `odd` stays available for comparison.

```haskell
oddC :: Int -> Bool
oddC = not . even
```

There is no number in that definition. We already have a complete function. When we supply `7`, the expression `(not . even) 7` means `not (even 7)`. The intermediate Boolean is `False`, so the answer is `True`. Now try `filter oddC [1..6]`. The composed function can itself become the argument to a higher-order function.

[Try it in the browser](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016). Start with `not . even`. Predict the middle type and value, then step through the expression. Swap the functions. Why can the browser accept both orders for `(+1)` and `(*2)`, yet only one order here?

## How the types fit

```haskell
(.) :: (b -> c) -> (a -> b) -> (a -> c)
(f . g) x = f (g x)
```

In the expression `f . g`, we write `f` first. To follow the input, start at `g`. Its result supplies the argument to `f`. The shared type `b` connects the two.

| Role | General type | Example with integers |
| --- | --- | --- |
| Right function `g` | `a -> b` | `even :: Int -> Bool` |
| Left function `f` | `b -> c` | `not :: Bool -> Bool` |
| Composed function `f . g` | `a -> c` | `not . even :: Int -> Bool` |

For `even . not`, the output of `not` is `Bool`. The next function, `even`, needs an integral input. The types do not fit. The lecture uses `Int` for a concrete example. GHCi can infer the more general `Integral a => a -> Bool` for `not . even`.

When both orders type-check, their meanings can still differ.

```haskell
((+1) . (*2)) 3    -- 7     double 3, then add 1
((*2) . (+1)) 3    -- 8     add 1 to 3, then double
```

### Grouping and order

The wording near [03:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=197) can be misleading. Separate these three rules.

| Written form | How Haskell groups it | Why it matters |
| --- | --- | --- |
| `f g x` | `(f g) x` | Ordinary application associates left. Here `f` receives `g` itself. |
| `f . g . h` | `f . (g . h)` | The composition operator associates right. The input goes to `h`. |
| `a -> b -> c` | `a -> (b -> c)` | A curried function taking an `a` returns a function. |

We need the parentheses in `f (g x)`. It is the **definition of composition** that puts `g x` in the argument position. These equations describe how values depend on one another. Lazy Haskell evaluates only what the result needs.

See Hutton §§2.4 and 3.6 and the Haskell 2010 Report on [application](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html), [function types](https://www.haskell.org/onlinereport/haskell2010/haskellch4.html) and [Prelude fixities](https://www.haskell.org/onlinereport/haskell2010/haskellch9.html).

## Point-free style

Meijer’s [readability advice](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=252) is easiest to apply when we put the versions side by side. Each row below gives alternative ways to write one definition.

| With a named input | With a lambda | Point-free |
| --- | --- | --- |
| `oddC n = not (even n)` | `oddC = \n -> not (even n)` | `oddC = not . even` |
| `oddLength xs = odd (length xs)` | `oddLength = \xs -> odd (length xs)` | `oddLength = odd . length` |

The omitted input is sometimes called the *point*. In `odd . length` each name tells the reader something useful. Try saying `not . even . length . takeWhile isAlpha . dropWhile isSpace` aloud. A name for the intermediate result helps.

```haskell
import Data.Char (isAlpha, isSpace)

firstWord :: String -> String
firstWord = takeWhile isAlpha . dropWhile isSpace

oddFirstWord :: String -> Bool
oddFirstWord text = odd (length (firstWord text))
```

Here a word means the initial run of letters after leading whitespace. On `"  abc def"`, the inner composition drops two spaces and takes `"abc"`. Its length is three, so `oddFirstWord` returns `True`. We can also write `oddFirstWord = odd . length . firstWord`. Choose the version that makes the stages easiest to recognize.

## Laws of composition

What can we combine with a value and leave it unchanged? With numbers, add zero. With functions, compose with `id`, defined by `id x = x`.

| Question | Integer addition | Function composition |
| --- | --- | --- |
| How do we combine two values? | `m + n` | `f . g` |
| What leaves either side unchanged? | `0 + n = n = n + 0` | `id . f = f = f . id` on every input |
| Can we regroup? | `(l + m) + n = l + (m + n)` | `(f . g) . h = f . (g . h)` on every input |
| Can we swap? | Yes | Only when the types fit, and even then the result may change |

Try `(0 + 7, (id . not . even) 7)` in GHCi. The result is `(7,True)`. To check a law about functions, apply the two sides to an input. Ordinary Haskell functions have no general equality test.

**Associativity** lets us change the grouping without changing which function receives the input. **Identity** gives us a function that leaves its input unchanged. For ordinary functions, compare the results on the same argument.

```haskell
((f . g) . h) x = (f . (g . h)) x
(id . f) x      = f x
(f . id) x      = f x
```

Both sides of the first equation expand to `f (g (h x))`. Swapping stages is a different operation, as `7` and `8` showed earlier.

Hutton §7.5 connects this directly to [Part 2](../015/README.md). For a list of functions with the same input and output type, use `(.)` as the step and `id` as the empty answer.

```haskell
addMany :: [Integer] -> Integer
addMany = foldr (+) 0

composeMany :: [a -> a] -> a -> a
composeMany = foldr (.) id
```

`composeMany [(+1), (*2)]` builds a function. Applying it to `3` gives `7`. An empty list of functions gives `id`, so `composeMany [] 3` gives `3`. The two-function operator is more flexible. It can connect different types such as `Int` and `Bool`.

### Add the numbers or compose the additions?

Make the analogy concrete. We can add `2` and `3` first, or we can turn each number into a function and compose those functions.

```haskell
addFive n = n + addMany [2, 3]
addInSteps = composeMany [(+2), (+3)] :: Integer -> Integer
```

Try both on `7`. The first gives `7 + (2 + 3) = 12`. The second gives `(7 + 3) + 2 = 12`. In fact, for every integer `n`, `addFive n == addInSteps n`. The empty list makes the connection even clearer. Adding zero leaves `n` alone, just as applying `id` does. The different answers from `(+1)` and `(*2)` above remind us why we still have to respect the order of arbitrary functions.

## Composition in the library

At [06:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=386) Meijer turns to `all`. Start with the slide, recognize `map`, then remove the final list argument.

```haskell
-- Three equivalent right-hand sides for a list of values.
allA p xs = and [p x | x <- xs]
allB p xs = and (map p xs)
allC p    = and . map p

anyC p    = or  . map p
```

For a fixed `p :: a -> Bool`, `map p` turns `[a]` into `[Bool]`. Both `and` and `or` accept that intermediate type. Only the final decision changes. `allC p` is point-free in `xs` and still names the predicate `p`. On `[]`, `allC p` returns `True` and `anyC p` returns `False`.

A second application of composition is `firstWord` above. To see why each stage matters, use the **same predicate** on the same input in three ways.

| Expression | Result | What happens at the first space? |
| --- | --- | --- |
| `takeWhile isAlpha "abc def"` | `"abc"` | End the prefix before the space. |
| `dropWhile isAlpha "abc def"` | `" def"` | Return the suffix starting with the space. |
| `filter isAlpha "abc def"` | `"abcdef"` | Skip the space and continue checking later characters. |

Join the first two answers and the original string returns. For any finite list and total predicate, `takeWhile p xs ++ dropWhile p xs == xs`. Slide 23 switches to `isSpace` to remove leading whitespace.

## Follow the recording

The earlier [Chapter 2 subtitles](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%202%20-%20High%20order%20functions%20Part%203.srt) and the [2015 Chapter 6 subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Higher%20order%20functions%20Part%203.srt) have the same 169 cue intervals. Both titles lead to lesson 016. Pages below count from the cover of Hutton’s second-edition PDF.

| Replay | Slides | What to follow | Hutton |
| --- | --- | --- | --- |
| [00:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=23) | 19 | Build a function from two functions | §7.5, pp. 109–110 |
| [01:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=88) | 19 | Trace `a`, `b` and `c` | §2.4, p. 36 and §3.6, p. 49 |
| [03:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=204) | 19 | Rewrite `odd` and compare styles | §7.5, pp. 109–110 |
| [05:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=326) | 20–21 | Compose `map p` with `and` or `or` | §7.2, pp. 101–103 and §7.3, pp. 104–106 |
| [07:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=436) | 22–23 | Keep or remove a prefix | §7.2, pp. 103–104 |
| [09:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=565) | 24 | Practise deriving list operations | §7.9, exercise 2a–d, p. 118 |

[Open the worked exercises](exercises.md). Load `Composition.hs` in GHCi and run `main`. The [optional companion](experiment.md) follows the same composition into TypeScript and RxJS, including what happens to a subscription at the first failing value.

## Essential statements

**A number produced by addition can be added again. A function produced by composition can be composed again.**

**The intermediate type tells us which functions fit together. The order tells us what the resulting function means.**

**A good point-free definition lets the reader see the stages of a computation. When those stages disappear, give them names.**

[Previous · Part 2 · foldr](../015/README.md) · [Next · Functional Parsers and Monads, Part 1](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/017)
