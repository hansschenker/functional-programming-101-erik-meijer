# 008 · Worked exercises

[Lesson](README.md) · [Interactive comparison](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) · [Haskell file](DefiningFunctions.hs) · [Hutton §4.8](https://netxpert.ch/functional-programming-101-erik-meijer/#book/008) · [TU Delft slides 21–22](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter3.pdf)

Meijer’s slides, Hutton’s book and the homework repository use different numbering. Start with the behavior in the first column.

| Task | Slide exercise | Hutton, second edition | Original candidates |
| --- | --- | --- | --- |
| [Safe tail](#safe-tail) | 1 | §4.8, exercise 3 | [HW3_Ex1](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex1.hs) |
| [Disjunction](#disjunction) | 2 | §4.8, exercise 4 | [HW3_Ex2](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex2.hs) |
| [Conjunction](#conjunction) | 3 and 4 | §4.8, exercises 5 and 6 | [HW3_Ex3](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex3.hs) |

## Safe tail

**Specification.** Return `[]` when the input is empty. Otherwise discard exactly one element. For every finite list `xs`, the answer should be `drop 1 xs`. Predict the results for `[]`, `[7]` and `[7,8,9]`.

<details>
<summary>Compare a conditional, guards and patterns</summary>

```haskell
safeIf xs = if null xs then [] else tail xs

safeGuard xs
  | null xs   = []
  | otherwise = tail xs

safeTail []     = []
safeTail (_:xs) = xs
```

The answers are `[]`, `[]` and `[8,9]`. The pattern version performs the test and names the result in a single match.

| HW3_Ex1 | Matches out of 3,280 | Explanation |
| --- | ---: | --- |
| a, b, d, f, h | 3,280 each | All cover the empty and nonempty cases. Choice h moves the patterns into a `case` expression. |
| c | 3 | The pattern has already removed a head. Calling `tail` on the rest removes a second one. Only the three singletons pass. There is no empty case. |
| e | 3,279 | The first equation accepts every list, so the later empty equation is unreachable. |
| g | 3,276 | It returns a singleton unchanged and leaves the empty case uncovered. |

Try `safeTail (undefined : [2,3])`. It gives `[2,3]` because the pattern only needs to establish that a cons cell exists. Then try `take 3 (safeTail [1..])`. Discarding one element requires no knowledge of the total length.

</details>

## Disjunction

The slide asks for three versions of logical OR. The book asks for four. Write one version for each column of the [browser comparison](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008). Start with the single input pair that should give `False`.

<details>
<summary>Four definitions and the original answer choices</summary>

```haskell
orTable False False = False
orTable False True  = True
orTable True  False = True
orTable True  True  = True

orCompact False False = False
orCompact _     _     = True

orLeft False b = b
orLeft True  _ = True

orRight a False = a
orRight _ True  = True
```

Each gives the same four ordinary answers. Which ones can return `True` from the first argument alone? Test `orCompact True undefined` and `orTable True undefined`.

| HW3_Ex2 | Ordinary pairs matching Prelude | Including `undefined` | Reason |
| --- | ---: | ---: | --- |
| a, b | 4/4 | 9/9 | A first `True` is sufficient. |
| c | 1/4 | 5/9 | Tests equality. For example, it returns `True` for two false inputs. |
| d, f | 4/4 | 8/9 | Comparing the arguments forces both even when the first is `True`. |
| e | 4/4 | 7/9 | The decision starts with the second argument. |
| g | 1/4 | 5/9 | Both left-hand sides require a second `True`. The second equation is unreachable and the second `False` case is missing. |
| h | 4/4 | 8/9 | The four explicit rows force the second value when the first is `True`. |

For the ordinary truth table, a, b, d, e, f and h qualify. If Prelude’s short-circuit behavior is required too, a and b pass all nine probes.

</details>

## Conjunction

Rewrite the two compact AND definitions using conditional expressions. Preserve the order in which information is needed.

<details>
<summary>Translate the patterns and test their behavior</summary>

```haskell
andNested a b = if a then (if b then True else False) else False
andIf     a b = if a then b else False
```

Slide exercise 3 starts by testing for two true inputs. Its direct translation is `andNested`. Slide exercise 4 returns the second argument when the first is true. This gives `andIf`. In the nested version, `if b then True else False` simply asks for the Boolean `b`.

| HW3_Ex3 | Ordinary pairs matching Prelude | Including `undefined` | Reason |
| --- | ---: | ---: | --- |
| a | 4/4 | 9/9 | Correct compact pattern definition. It still uses patterns. |
| b | 4/4 | 9/9 | Nested conditional, matching slide exercise 3. |
| c | 2/4 | 5/9 | For a true first argument it always returns `True`. |
| d | — | — | GHC rejects the conditional because its `else` branch is missing. |
| e | 2/4 | 7/9 | Negates the second value in the true branch. |
| f | 4/4 | 9/9 | Single conditional, matching slide exercise 4. |
| g | 4/4 | 7/9 | Tests the second argument first. |

Choice g gives a useful counterexample to swapping operands. With `a = False` and `b = undefined`, choice f returns `False` and g raises an error. Swapping the inputs reverses those outcomes.

</details>

## How to read the results

The four ordinary cases combine `False` and `True`. For the extended test, each position may also contain the expression `undefined`. That makes nine pairs. Each outcome is classified as `True`, `False` or an exception while evaluating the result. Two exceptions count as an agreement in this test even if their messages differ. A high score alone is insufficient. A definition must also cover every ordinary input.

The list comparison used all 3,280 lists of lengths zero through seven over `[-1,0,1]`. An exception counts as a failed list case. We compiled the original candidates separately so a parse error or an overlapping equation could not obscure another candidate’s result.

## Repeat the checks

Open [DefiningFunctions.hs](DefiningFunctions.hs) in GHCi with `ghci DefiningFunctions.hs`. Type the following expressions at the prompt.

```haskell
map signGuard [-3,0,2]
map safeTail [[],[7],[7,8,9]]
sameFirstTwo [7,7,9]
sameFirstTwo [7]
observe (andTable False undefined)
observe (andCompact False undefined)
observe (andLeft False undefined)
observe (andRight False undefined)
main
```

The first four results are `[-1,0,1]`, `[[],[],[8,9]]`, `True` and `False`. The test helper `observe` returns `Left "error"` for a forced exception. The four conjunction results are an error, `False`, `False` and an error.

`main` repeats the worksheet checks on 2,001 integers, 3,280 lists and all 72 cases from the interactive comparison. It also verifies the two conditional translations and several lazy list examples. The candidate-by-candidate scores above come from the separate audit of the linked TU Delft files.

**Try a proof.** For `[]`, all three safe-tail definitions give `[]`. For `x:xs`, the emptiness check is false, and `tail (x:xs)` is `xs`. These are the only two list constructors. That case analysis explains why the definitions agree whenever the input’s first constructor is available.
