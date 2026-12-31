# 008 · Twenty questions about defining functions

[Lesson](README.md) · [Transcript guide](transcript.md) · [Browser experiment](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) · [Worksheet](DefiningFunctions.hs)

These are original review questions based on Meijer’s lecture, the TU Delft exercises and [Hutton §§4.2–4.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/008). Open an answer after making a prediction. The examples involving `undefined` test exactly which parts of the input Haskell needs.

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
