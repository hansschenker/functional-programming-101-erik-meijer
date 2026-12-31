# 010 · Practice with generators and guards

[Lesson](README.md) · [Haskell worksheet](Comprehensions.hs) · [Interactive practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/010) · [Hutton §5.7](https://netxpert.ch/functional-programming-101-erik-meijer/#book/010)

Each question links to TU Delft’s choices at the pinned revision. Try the task before revealing the comparison. The worksheet uses fresh names so you can compare each proposed definition with the Prelude in GHCi.

## Sum of squares

[HW4_Ex0](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex0.hs) · Slide 3 · Hutton exercise 1, PDF p. 81

First try the numbers one through three. You should obtain `1 + 4 + 9 = 14`. What type must the comprehension produce for `sum`?

<details>
<summary>Compare the four alternatives for one through one hundred</summary>

```haskell
sum [x^2 | x <- [1..100]]
```

| Choice | Result | Explanation |
| --- | --- | --- |
| a | Type error | Each square is in a singleton list. The usual `sum` cannot add these lists as numbers. |
| **b** | `338350` | There is one square per input. |
| c | `200` | `const 2 x` always contributes two. |
| d | `338351` | The fold starts with one. The extra unit survives every addition. |

Check the result independently using the formula for the sum of the first hundred squares.

```haskell
sum100 == div (100*101*201) 6
```

</details>

## Copies

[HW4_Ex1](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex1.hs) · Hutton §5.1 wildcard, PDF p. 71 and exercise 4, p. 81

The target is `Int -> a -> [a]`. Try `replicate 3 True`. Then try `replicate 3 'Q'`. Why is the second test stronger?

<details>
<summary>Compare what controls the count and what supplies the value</summary>

```haskell
copies :: Int -> a -> [a]
copies n a = [a | _ <- [1..n]]
```

| Choice | What it returns | A revealing test |
| --- | --- | --- |
| a | Always emits `True` | It passes the first example by accident. Three copies of `'Q'` must give `"QQQ"`. |
| b | Repeats the count | With a count of three it produces `[3,3,3]`. |
| c | Uses the value as its own upper bound | A count of three and a value of two yield only `[2,2]`. Arbitrary element types need not support numeric enumeration. |
| **d** | Repeats the supplied value once for each step | `copies 3 'Q'` returns `"QQQ"` and `copies 0 'Q'` returns `""`. |

All four choices compile on their own with inferred types. Only d accepts the requested general signature. The wildcard discards the counter while preserving the number of choices.

</details>

## Nested pairs

[HW4_Ex4](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex4.hs) · Slides 4–8 · Hutton exercise 7, PDF p. 82

Express two generators using two comprehensions with one generator each. The lecture uses a 3 × 2 example, Hutton a 2 × 2 example and this file a 3 × 3 example. The same rule works for all three.

<details>
<summary>Check both the shape and order of the result</summary>

```haskell
viaConcat xs ys = concat [[(x,y) | y <- ys] | x <- xs]
```

| Choice | Shape or error | Test with the first row |
| --- | --- | --- |
| a | Three lists of three pairs | The row `[(1,4),(1,5),(1,6)]` is still a single nested element. |
| b | Nine singleton lists | An extra pair of brackets remains. The first two rows begin with `(1,4)` and `(2,4)`. |
| c | Parse error | The second bar sits outside the comprehension. |
| **d** | One list of nine ordered pairs | `concat` removes exactly one level. The first three pairs have `x = 1`. |

Try `viaConcat [1,1] [4,5]`. Both equal rows must remain. Try `viaConcat [1,2] []`. Each row is empty, so the result is empty too.

</details>

## Divisors

[HW4_Ex13](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex13.hs) · Slide 10 · Hutton §5.2, PDF p. 72

Supply the missing predicate. For positive `n`, read “d divides n” as asking whether dividing `n` by `d` leaves zero remainder. Test with 3 and 15 in both orders.

<details>
<summary>Which way around do the arguments go?</summary>

```haskell
divides :: Int -> Int -> Bool
d `divides` n = d /= 0 && n `mod` d == 0

divisors :: Int -> [Int]
divisors n = [d | d <- [1..n], d `divides` n]
```

| Choice | Input 15 | Explanation |
| --- | --- | --- |
| a | `[15]` | Tests whether 15 divides each candidate. |
| **b** | `[1,3,5,15]` | Tests whether each candidate divides 15. |
| c | `[15]` | Reverses the arguments and starts at two, losing one. |
| d | Type error | Without infix backticks, the expression tries to call the integer as a function. |

We chose to return `False` for a zero divisor. The positive candidate range never generates zero. For a nonpositive upper bound this range is empty, so this program makes no claim about the mathematical divisors of zero.

</details>

## Repeat the checks

From the repository root, run the following command.

```bash
ghci -Wall -Werror lessons/010/Comprehensions.hs
```

Enter `main` to run the nine groups of checks. Try these individual expressions to investigate any prediction.

```haskell
evenSquares [4,2,3,2]
take 2 (byColumn [1..3] [4,5])
dependent 3 == guarded 3
flatten [[1,2],[],[3,4]]
sum100
copies 3 'Q'
viaConcat [1,2,3] [4,5,6]
(divides 3 15, divides 15 3)
(factors 15, prime 1, primes 40)
```

GHC 9.6.6 passed all nine groups. We also compiled the original options individually to identify the type and syntax errors above.

- **101 bounds**, from 0 through 100, produced the same ordered results for the dependent and guarded versions. The lengths matched the sum of the row sizes.
- **14,641 input pairs** cover every combination of two lists up to length four over `[-1,0,1]`. Checks preserve order, repetitions, empty inputs and the expected number of pairs.
- **318 cases** compare `copies` with `replicate` for counts from −5 to 100 and three different characters.
- **500 positive inputs** compare the two divisor definitions with a remainder test. The worksheet also checks the special cases one, seven and fifteen.

For the [cross-language comparison](README.md#one-idea-across-languages), the Haskell, Python list, LINQ to Objects and ordered SQLite examples all gave `16,4,4`. The Python set and the distinct SQL query contain the same two values.
