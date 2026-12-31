# 008 · 28 questions about defining functions

[Lesson](README.md) · [Transcript guide](transcript.md) · [Browser experiment](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) · [Worksheet](DefiningFunctions.hs)

Questions 1–20 cover Meijer’s lecture, the TU Delft exercises and [Hutton §§4.2–4.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/008). [Questions 21–28](#youtube-ask-follow-ups) extend the learner’s YouTube Ask discussion. Open an answer after making a prediction. The examples involving `undefined` test exactly which parts of the input Haskell needs.

## Conditions and guards

<details>
<summary>1. What does it mean that if is an expression?</summary>

At [02:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=121), the conditional chooses a value. In `10 + (if True then 5 else 0)`, the conditional supplies the second input to addition, so the entire expression evaluates to `15`.

</details>

<details>
<summary>2. Why is else required?</summary>

At [03:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=200), ask what value a caller would receive when the test is false. A complete conditional specifies both possibilities. `if a then b` by itself is a syntax error, as [homework choice 3d](exercises.md#conjunction) demonstrates.

</details>

<details>
<summary>3. Must the two branches return the same type?</summary>

Yes. GHC must find a common result type even if the input makes one branch unreachable. `if True then (1 :: Int) else False` fails to type-check. On the other hand, `if True then (1 :: Int) else undefined` gives `1`. The unused branch has a compatible type and is never evaluated.

</details>

<details>
<summary>4. How do absolute value and sign differ?</summary>

At [02:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=166) and [03:34](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=214), try `-7`, `0` and `7`. Absolute value gives `7`, `0` and `7`. Sign gives `-1`, `0` and `1`. One retains magnitude. The other classifies the input relative to zero.

</details>

<details>
<summary>5. When do guards help?</summary>

At [04:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=256), a function begins by making a decision. Writing each test above the corresponding result keeps related cases together. For sign, the three tests read as negative, zero and everything remaining. A small `if` can be easier inside a larger expression.

</details>

<details>
<summary>6. Is otherwise a special keyword?</summary>

At [04:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=284), the Prelude defines `otherwise = True`. Put it first and later guards on that equation have no opportunity to run. Put it last and it serves as a fallback.

</details>

<details>
<summary>7. What happens if the pattern matches but its guards fail?</summary>

Matching continues with the next equation, if one exists. In the [worksheet](DefiningFunctions.hs), `sameFirstTwo [7,8]` matches the two-element prefix, but `7 == 8` fails. The fallback returns `False`. If every equation fails, demanding the result raises a pattern-match error.

</details>

## Patterns and evaluation

<details>
<summary>8. How does a pattern differ from a guard?</summary>

A pattern can recognize a constructor and bind parts of the input. A Boolean guard can then ask a question about those parts. In `sameFirstTwo (x:y:_) | x == y = True`, the pattern establishes that at least two elements exist. The guard compares them.

</details>

<details>
<summary>9. Why is negation a good first example?</summary>

At [06:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=408), each Boolean constructor gets one equation. `negateBool False = True` and `negateBool True = False` cover both ordinary values. There is no separate equality test to write.

</details>

<details>
<summary>10. Does an underscore mean False?</summary>

No. At [08:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=487), `_` is a wildcard. It matches any input and introduces no name. In `andLeft False _ = False`, it can match `True`, `False` or an unevaluated expression. The left pattern has already decided the answer.

</details>

<details>
<summary>11. What is the difference between a wildcard and a variable?</summary>

Both can match without inspecting the value. A variable gives you a name to use later. In `andLeft True b = b`, binding `b` is cheap, but observing the returned Boolean requires evaluating `b`. In `andLeft False _ = False`, the second input is never used.

</details>

<details>
<summary>12. Does the compact conjunction always inspect both arguments?</summary>

Try `andCompact False undefined` at [08:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=504). The first pattern in the specific equation expects `True`. It immediately fails on `False`. The next equation accepts anything, so the result is `False`. Compare `andTable False undefined`. Distinguishing its two remaining rows forces the missing argument. [Run the comparison](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008).

</details>

<details>
<summary>13. Can I swap the arguments of AND?</summary>

On ordinary Booleans, yes. With partial inputs, `False && undefined` returns `False` while `undefined && False` raises an error. An equation valid for all four truth-table rows may fail when the computation of an input itself can fail or never finish.

</details>

<details>
<summary>14. Why does equation order matter?</summary>

At [09:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=598), the first successful equation supplies the result. If `bad _ _ = False` comes before `bad True True = True`, even two true arguments produce `False`. GHC can warn that the second equation is unreachable. Within an equation, ordinary argument patterns are tried left to right.

</details>

<details>
<summary>15. Why is a repeated variable in one pattern illegal?</summary>

At [10:37](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=637), writing `same b b = True` attempts to bind the same name twice. To test equality, use `same a b = a == b`. GHC then infers that the input type must support equality. You may use multiple wildcards because none binds a name.

</details>

## Lists and coverage

<details>
<summary>16. What does a list look like underneath the brackets?</summary>

At [10:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=655), `[1,2,3]` is `1 : (2 : (3 : []))`. Each `(:)` attaches one element to a list. In a pattern the same constructor lets us separate the first element and the remaining list. This is the structure that [foldr](../015/README.md) interprets.

</details>

<details>
<summary>17. How do [x], (x:xs) and (x:y:_) differ?</summary>

`[x]` requires exactly one element. `(x:xs)` accepts any nonempty list. For a singleton, `xs` is `[]`. The pattern `(x:y:_)` accepts at least two elements and ignores what follows. Recognizing a prefix does not require counting the whole list.

</details>

<details>
<summary>18. Why are the parentheses around a cons pattern necessary?</summary>

At [13:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=793), application binds more tightly than `(:)`. In `first (x:_) = x`, the parentheses make the whole pattern one argument of `first`. Without them, `first x:_` would group `first x` together before the cons operator.

</details>

<details>
<summary>19. Why can safeTail return [] while safeHead needs a different answer?</summary>

At [12:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=744), compare the types. A function returning `[a]` can always produce `[]`. For a completely general `a`, an empty list contains no element of that type to return. `Maybe a` gives us a way to distinguish `Nothing` from `Just x` without inventing a value.

</details>

<details>
<summary>20. How do I know that I have tested enough cases?</summary>

Begin with one example per constructor. Add boundary examples wherever a guard changes truth value. For `safeTail`, try `[]`, `[7]` and `[7,8,9]`. To check what the function demands, try `safeTail (undefined : [8,9])`. Then give a short argument covering every input shape. The [verification section](exercises.md#repeat-the-checks) shows how tests and this case analysis complement each other.

</details>

## YouTube Ask follow-ups

These answers consolidate the supplied Gemini discussion and check the examples against the [slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter3.pdf), [transcript](transcript.md) and [Haskell worksheet](DefiningFunctions.hs). Questions 27–28 extend the lecture with a separate TypeScript comparison.

<details>
<summary>21. What does a Haskell function definition look like?</summary>

At [06:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=408), try writing negation. The first line is a **type signature**. Each following equation pairs an argument pattern with a result.

```haskell
negateBool :: Bool -> Bool
negateBool False = True
negateBool True  = False
```

Read `::` as “has type” and `->` as “takes an input and returns a result”. The signature is usually optional because Haskell infers types. Compare the lecture’s examples below. The types are simplified to focus on the inputs and outputs.

| Example | Type | Read it aloud |
| --- | --- | --- |
| Absolute value on the slide | `Int -> Int` | One bounded integer in, one out |
| Negation | `Bool -> Bool` | One Boolean in, one out |
| Conjunction | `Bool -> Bool -> Bool` | Given one Boolean, return a function that takes another Boolean |
| First element | `[a] -> a` | A list in, one element of the same type out |
| Remaining elements | `[a] -> [a]` | A list in, a list with the same element type out |

In `[a] -> a`, the same type variable connects the element type to the result. For `head "abc"` that type is `Char`. The type alone does not guarantee the list is nonempty. GHCi may also display a diagnostic constraint such as `HasCallStack` for `head` and `tail`.

</details>

<details>
<summary>22. Why does a two-argument function have two arrows?</summary>

At [07:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=430), `Bool -> Bool -> Bool` groups as `Bool -> (Bool -> Bool)`. Supplying just the first argument produces a reusable function. Type these lines in GHCi.

```haskell
:type (&&)
:type (&&) True
map ((&&) True) [False,True]
```

The types are `Bool -> Bool -> Bool` and `Bool -> Bool`. The last line gives `[False,True]`. This is currying. It is also the link to [Higher-Order Functions](../014/README.md#from-quadruple-to-twice).

</details>

<details>
<summary>23. Is “Haskell has no statements” the reason every if has an else?</summary>

At [02:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=158), the useful point is that an ordinary Haskell conditional is an expression. Its grammar requires both branches, and both must have a common type. Only the chosen branch is evaluated when a result is demanded. The language report itself uses the word “statement” inside [do expressions](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html#x8-470003.14). The lecture’s shorthand describes this style of defining pure functions.

Providing two branches does not guarantee a successful answer. `if True then 7 else undefined` returns `7`, but switching the test to `False` exposes the error.

</details>

<details>
<summary>24. Can a single definition use both patterns and guards?</summary>

Yes. In [classifyFirst](README.md#read-a-definition-from-the-type-down), `[]` has an answer before any guard needs to run. The nonempty pattern `(n:_)` binds the first number. Only now can guards test whether `n` is negative or zero. The first successful guard supplies the result. A later guard that would raise an error is harmless if it is never reached.

Try `classifyFirst (3 : undefined)`. It returns `"positive"`. Change the input to `[undefined]` and the first numeric comparison now needs a value it cannot obtain.

</details>

<details>
<summary>25. Must the compiler perform every pattern test in written order?</summary>

The observable result must respect the order of the equations. This includes whether a result can be produced at all. A compiler can share tests or optimize a decision without changing that behavior. The [language rules](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html#x8-600003.17.2) explain the distinction between a successful match, a failed match and a match that cannot deliver an answer.

One correction to the Ask notes at [08:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=504) is especially useful. Writing patterns in both argument positions does not guarantee that both inputs are inspected. A left-hand `False` immediately rules out the row `andCompact True True = True`. The wildcard fallback can answer without touching the second input. [Compare the full truth table](README.md#what-the-truth-table-misses).

</details>

<details>
<summary>26. Is a function total once all its patterns are covered?</summary>

Exhaustive patterns close one source of failure. Totality also requires a defined result for every input in the stated domain. For example, `bad _ = error "no result"` covers every input shape yet never gives a result.

For finite lists with defined elements, `head` is partial because it fails on `[]`. Our `safeHead :: [a] -> Maybe a` gives `Nothing` for `[]` and `Just x` for `(x:_)`. The extra constructor records the absence of a value. A list introduced by `[]` and a list starting with zero are now easy to distinguish.

</details>

<details>
<summary>27. Does TypeScript have guarded equations or type guards?</summary>

In the TypeScript version we tested, an ordered sequence of `if` branches can express the same choices as the guards on `classifyFirst`. A **type guard** answers a different question. It gives the compiler information about which type a value has in a branch. For instance, `item.kind === 'value'` lets TypeScript narrow a tagged union before you read `item.value`. Only then do the numeric comparisons classify the value.

[Compare a type predicate, a switch and ts-pattern](experiment.md#patterns-and-type-guards).

</details>

<details>
<summary>28. When is a switch sufficient, and what does ts-pattern add?</summary>

A `switch` on a single tag is often enough. An explicit `never` check catches a forgotten variant. The `ts-pattern` library lets you combine object patterns and predicates in an expression that returns a result. Its `.exhaustive()` method asks the type checker to account for all remaining variants.

Both check coverage of a modeled input type. Neither proves that each branch returns the intended answer. The [companion](patterns.mts) checks for missing cases at compile time and wrong answers at runtime. It also shows why a JavaScript `number` needs a decision about `NaN` that an `Integer` in Haskell never requires.

</details>
