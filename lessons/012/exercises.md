# Chapter 5, Part 1 · Recursive functions in GHCi

[Lesson](README.md) · [Worksheet](RecursiveFunctions.hs) · [Trace the steps](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/012) · [Hutton §6.8](https://netxpert.ch/functional-programming-101-erik-meijer/#book/012)

For each problem, decide what ends the calculation, what changes on a step and which part of the answer depends on the recursive call. The option letters refer to the linked TU Delft files.

## From a generator to a fold

Predict the output of each expression before loading the [worksheet](RecursiveFunctions.hs).

```haskell
keepEven [2,3,4]
keepRec  [2,3,4]
keepFold [2,3,4]
take 3 (keepFold [1..])
```

<details>
<summary>What happens on the step that sees 3?</summary>

The first three answers are `[2,4]`. The comprehension’s guard skips the current choice. The recursive version returns `keepRec [4]` at that step. The right fold’s step returns its second argument unchanged. All three continue looking at the remaining input. The last answer is `[2,4,6]`. The consumer has enough elements even though the range has no last value.

</details>

## Exponentiation

[HW5_Ex0](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex0.hs) · Hutton §6.8, exercises 1–3, PDF p. 97

With a nonnegative exponent, keep the base fixed and reduce the exponent. Compare `2^0`, `2^3` and `3^2`. Which version works for every exponent including zero?

<details>
<summary>Compare the eight alternatives</summary>

```haskell
power _ 0 = 1
power m n = m * power m (n-1)
```

| Choice | Result or counterexample |
| --- | --- |
| a | Starts at zero, so every multiplication still yields zero. |
| **b, e** | The same recursive call in infix and prefix notation. Both produce `2 * (2 * (2 * 1)) = 8`. |
| c | The subtraction lies outside the recursive exponent. The call repeats the same problem. |
| d | Swaps the roles of the base and exponent. The example `2^3` gives six. |
| f | A decrement of two skips the zero case for odd exponents. |
| g | Squaring the base while decrementing by one changes the problem. At exponent one the next exponent is zero, so `2^1` yields one. |
| h | Has a case for one but misses zero. On unbounded integers the recursive exponent moves away from zero. |

The [worksheet](RecursiveFunctions.hs) uses `Natural` for the exponent. It also provides `checkedFactorial` and `sumdown`. Try `map checkedFactorial [-1,0,3]` and `sumdown 3`. The results are `[Nothing,Just 1,Just 6]` and `6`.

</details>

## Conjunction

[HW5_Ex4](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex4.hs) · Slide 19 · Hutton §6.8, exercise 6a, PDF p. 98

Which functions behave like `and` on every finite list of defined Booleans? Which can decide the result immediately after a first `False`?

<details>
<summary>Test a finite list first, then a deliberately missing tail</summary>

```haskell
andRec []     = True
andRec (b:bs) = b && andRec bs
```

| Choice | Behavior |
| --- | --- |
| **a, b, e** | These follow the usual decision from left to right. The first `False` settles the answer. |
| c | The wrong empty result makes even `and [True]` fail. |
| d | Computes disjunction. |
| f, h | Return `True` on every finite list of defined Booleans. |
| g | Gives the right Boolean on those finite lists, but asks for the result of the tail first. |

All of a, b, e and g agreed with the Prelude on 2,047 finite lists. Now change only the order of the Boolean test.

```haskell
foldr (&&) True (False : undefined)
foldr (flip (&&)) True (False : undefined)
```

The first expression returns `False`. The second raises an exception when it demands the tail. With `[undefined,False]` the outcomes reverse. This is the [same question about evaluation order](../008/README.md#what-the-truth-table-misses) that arose in Chapter 3.

</details>

## Concatenation

[HW5_Ex5](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex5.hs) · Slide 19 · Hutton §6.8, exercise 6b, PDF p. 98

What is the difference between `[]` and `[[]]`? Try both, then try `[[1],[],[2]]`.

<details>
<summary>Compare the shapes and the stopping cases</summary>

```haskell
concatRec []       = []
concatRec (xs:xss) = xs ++ concatRec xss
```

| Choice | Behavior |
| --- | --- |
| a | Uses `(:)` to put each row back as one element. The nesting remains. |
| **b** | Uses `(++)` to contribute the contents of each row. An empty row contributes nothing. |
| c | Its empty result contains an extra empty row. The inferred type differs from the desired `[[a]] -> [a]`. |
| d | Recognizes a single empty row but misses the empty outer list. A complete traversal of `[[1]]` eventually hits that missing case. |

Compare the three expressions below. Each produces `[1,2]`. Only the outer list loses a level of nesting.

```haskell
[x | xs <- [[1],[],[2]], x <- xs]
concatRec [[1],[],[2]]
foldr (++) [] [[1],[],[2]]
```

</details>

## Trace two inputs

For Hutton §6.8 exercise 5, follow what remains at each step. These are the two functions used in the recording.

| Expression | Smaller problems | Answer |
| --- | --- | --- |
| `lengthRec [1,2,3]` | Add one at each of three heads. The empty list contributes zero. | `3` |
| `dropRec 3 [1,2,3,4,5]` | `dropRec 2 [2,3,4,5]`, then `dropRec 1 [3,4,5]`, then `dropRec 0 [4,5]` | `[4,5]` |

Change the second count to `-1`. The literal slide rule consumes the finite input until empty. The Prelude and `dropRec` immediately retain the entire list. This is why we state the input domain alongside a recursive definition.

## Repeat the checks

From the repository root, start GHCi.

```bash
ghci -Wall -Werror lessons/012/RecursiveFunctions.hs
```

Enter `main` to run eight groups of checks. GHC 9.6.6 passed all eight. The tests include 101 nonnegative inputs to factorial and sumdown, 3,280 lists, 14,641 pairs of lists, 143 powers, 2,047 Boolean lists and 5,461 lists of lists. The remaining checks cover grouping, boundaries and partial inputs.

The tests cover finite examples and selected observations of infinite lists. For a general proof, use the [accumulator invariant](README.md#what-the-next-call-carries) or induction. In separate checks we evaluated the TU Delft alternatives above, including the error cases. The working definitions remain in the worksheet.
