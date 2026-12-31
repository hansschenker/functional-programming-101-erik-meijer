# 008 · Defining Functions, Part 1

[Course index](../../README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4) · [Transcript guide](transcript.md) · [28 questions](questions.md) · [Ask follow-ups](questions.md#youtube-ask-follow-ups) · [Interactive lesson](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) · [Haskell worksheet](DefiningFunctions.hs)

**Can two definitions agree on every row of a truth table and still behave differently?**

Try `False && undefined` in GHCi. It returns `False`. The first argument settles the question. Now [compare four definitions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) and swap the arguments. Which definition can still answer?

That experiment connects the three ways Meijer defines functions in this lesson. Each lets us decide which information a result depends on.

## One decision in three forms

Suppose we want the remaining items after the first. For an empty input, return `[]`. The [homework](exercises.md#safe-tail) calls this operation `safetail`.

```haskell
safeIf, safeGuard, safeTail :: [a] -> [a]

safeIf xs = if null xs then [] else tail xs

safeGuard xs
  | null xs   = []
  | otherwise = tail xs

safeTail []     = []
safeTail (_:xs) = xs
```

| Form | What it asks | Why it works here |
| --- | --- | --- |
| Conditional expression | Which of two values should I return? | Only the chosen branch is needed. The empty case avoids `tail []`. |
| Guarded equations | Which test succeeds first? | `null xs` covers the empty list. `otherwise` covers what remains. |
| Pattern matching | Which shape did I receive, and what can I name? | Matching `(_:xs)` gives us the answer `xs` directly. |

For `[10,20,30]`, the name `xs` in the first two versions refers to the entire input. In the last equation it refers to `[20,30]`. The position of a name in a pattern determines what it binds.

## Conditions and guards

A Haskell `if` produces a value. It requires an `else` branch, and both branches must have compatible types. The test has type `Bool`. A conditional can sit inside another expression, as in `10 + (if urgent then 5 else 0)`.

The signs of negative, zero and positive numbers are easier to compare when their conditions line up.

```haskell
signIf, signGuard :: Integer -> Integer
signIf n = if n < 0 then -1 else if n == 0 then 0 else 1

signGuard n
  | n < 0     = -1
  | n == 0    = 0
  | otherwise = 1
```

Try changing `n < 0` to `n <= 0`. At zero, both of the first two tests now succeed. The first wins, so zero gets the wrong sign. `otherwise` is the Prelude name for `True`. Its position makes it the fallback.

The slides use `Int`. Our [worksheet](DefiningFunctions.hs) uses `Integer` for the sign and absolute-value examples so that negating the smallest bounded integer cannot overflow.

## Read a definition from the type down

The questions from YouTube Ask bring the three techniques together. Suppose a sensor sends a list of integers. **How do we distinguish no reading from a first reading of zero?**

```haskell
classifyFirst :: [Integer] -> String
classifyFirst [] = "empty"
classifyFirst (n:_)
  | n < 0     = "negative"
  | n == 0    = "zero"
  | otherwise = "positive"
```

| Input | Matching pattern | Guard that decides | Result |
| --- | --- | --- | --- |
| `[]` | `[]` | No guard needed | `"empty"` |
| `[-3,2]` | `(n:_)` binds `n = -3` | `n < 0` | `"negative"` |
| `[0,1]` | `(n:_)` binds `n = 0` | `n == 0` | `"zero"` |
| `3 : undefined` | `(n:_)` binds `n = 3` | `otherwise` | `"positive"` |

The **signature** names the input and result types. The **pattern** establishes whether a first reading exists and gives it a name. The **guard** tests that reading. The wildcard lets the tail remain unevaluated.

Try the [prediction cards](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) or run `map classifyFirst [[],[-3,2],[0,1],[2,-3]]` in GHCi after loading [DefiningFunctions.hs](DefiningFunctions.hs). The [Ask follow-ups](questions.md#youtube-ask-follow-ups) explain the arrows, totality and order of evaluation. The [optional TypeScript comparison](experiment.md#patterns-and-type-guards) solves the same problem three ways.

## What the truth table misses

Here are two versions of conjunction. Read equations from top to bottom. Within one equation, try argument patterns from left to right.

```haskell
andTable True  True  = True
andTable True  False = False
andTable False True  = False
andTable False False = False

andCompact True True = True
andCompact _    _    = False
```

With `False` on the left, `andTable` eliminates the first two equations. To distinguish the final two, it must inspect the second argument. With the same input, `andCompact` rejects the very first `True` pattern immediately. Its fallback needs no further information.

```haskell
andLeft True  b = b
andLeft False _ = False
```

The third definition expresses the decision directly. If the first argument is true, the result is the other argument. If it is false, we already know the result.

| When the caller asks for a Boolean | Full table | Compact | Left first | Right first |
| --- | --- | --- | --- | --- |
| `False`, `True` | `False` | `False` | `False` | `False` |
| `False`, `undefined` | Error | `False` | `False` | Error |
| `undefined`, `False` | Error | Error | Error | `False` |
| `True`, `undefined` | Error | Error | Error | Error |

Here `undefined` is a deliberate test. Evaluating it raises an error. It is not a third Boolean. The fourth definition in the [browser experiment](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) inspects the second argument first.

**A detail to check at [08:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=504).** The explanation can suggest that the compact version always evaluates both arguments. A failed first pattern can rule out the whole equation before the second pattern is tried. The compact and left-first versions agree on all nine test pairs, including the cases with `undefined`. [See the language rules for pattern matching](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html#x8-600003.17.2).

## Lists and missing cases

The constructors you used in [the foldr lesson](../015/README.md) also work as patterns. The expression `x:xs` builds a nonempty list. In a function argument, `(x:xs)` recognizes that shape and names its two parts.

| Pattern | Matches | What becomes available |
| --- | --- | --- |
| `[]` | Empty list only | No elements |
| `[x]` | Exactly one element | The sole element |
| `(x:_)` | Any nonempty list | The first element |
| `(_:xs)` | Any nonempty list | The rest, possibly empty |
| `(x:y:_)` | At least two elements | The first two elements |

`head []` and `tail []` fail because neither has a valid answer in its nonempty-list equation. Our chosen rule for `safeTail []` gives an empty list. For `safeHead`, the result type `Maybe a` lets us represent the absence of a first element explicitly.

```haskell
safeHead :: [a] -> Maybe a
safeHead []    = Nothing
safeHead (x:_) = Just x
```

## Follow the recording

| Replay | [TU Delft slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter3.pdf) | Focus | [Hutton · second edition](https://netxpert.ch/functional-programming-101-erik-meijer/#book/008) |
| --- | --- | --- | --- |
| [02:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=121) | 2–3 | Conditional expressions, `abs` and `signum` | §4.2 · PDF p. 61 |
| [04:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=244) | 4–5 | Guard order and `otherwise` | §4.3 · pp. 61–62 |
| [06:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=378) | 6–9 | Match Booleans and test short-circuiting | §4.4 · pp. 62–63 |
| [10:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=655) | 10–12 | List patterns, partial functions and parentheses | §4.4 · pp. 64–65 |
| [Practice](exercises.md) | 21–22 | Safe tail, disjunction and conjunction | §4.8 · exercises 3–6, pp. 68–69 |

Run `ghci DefiningFunctions.hs` and enter `main` to repeat the checks. The [optional companion](experiment.md) explores the difference between dropping an item from each list and dropping the first list in a sequence.

## Essential statement

**A pattern describes the shape a function accepts. The order of the patterns determines how much of the input the function must inspect to produce its answer.**

[Next by topic · Defining Functions, Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/009)
