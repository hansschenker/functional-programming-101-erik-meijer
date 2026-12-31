# 011 · Practice with pairs and comprehensions

[Lesson](README.md) · [Haskell worksheet](ListComprehensions.hs) · [Prediction cards](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/011) · [Hutton §5.7](https://netxpert.ch/functional-programming-101-erik-meijer/#book/011)

Try each problem before opening the comparison. The letters refer to the pinned TU Delft source files. We tested the alternatives separately with GHC 9.6.6, including choices that fail to type-check.

## Positions

[HW4_Ex5](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex5.hs) · Slide 16 · Hutton exercise 8, PDF p. 82

Find every position of `'a'` in `"banana"` using the exercise’s `find`. It takes a key and a list of key–value pairs and returns **all** values at that key. How should you build the table?

<details>
<summary>Compare the four choices</summary>

```haskell
find :: Eq k => k -> [(k,v)] -> [v]
find key table = [v | (k,v) <- table, key == k]

positionsByFind :: Eq a => a -> [a] -> [Int]
positionsByFind x xs = find x (zip xs [0..])
```

| Choice | What happens |
| --- | --- |
| **a** | Correct. It supplies a table with finite indices through `length xs - 1`. The version above uses Meijer’s incremental alternative. |
| b | `find` expects pairs. An arbitrary list of elements cannot supply that table directly. |
| c | Adding values to indices would discard the separation between key and value. It also fails the declared type. |
| d | It confuses the index bound with the lookup key and tries to use the searched value as a numeric bound. The declared polymorphic type fails. |

Expect `[1,3,5]`. In the slide example, the four zeroes are at `[1,2,4,7]`. For a missing key, the answer is `[]`. The library function `Data.List.find` has a different contract.

</details>

## Scalar product

[HW4_Ex6](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex6.hs) · Slide 22 · Hutton exercise 9, PDF p. 82

With `[1,2,3]` and `[4,5,6]`, decide which numbers belong together. Can you get the answer with just three multiplications?

<details>
<summary>Compare the four choices</summary>

```haskell
scalarproduct :: [Int] -> [Int] -> Int
scalarproduct xs ys = sum [x*y | (x,y) <- zip xs ys]
```

| Choice | Operation | Result |
| --- | --- | --- |
| a | Multiply all nine combinations and sum them | `90` |
| **b** | Multiply corresponding components and add `4 + 10 + 18` | `32` |
| c | Add corresponding components and multiply `5 * 7 * 9` | `315` |
| d | Take a product of pairs before summing | No standard `Num (Int,Int)` instance for these inputs |

Choice b writes `zip` between its arguments using backticks. It gives the same pairs as the prefix form above.

**Change one input.** For `[1,2,3]` and `[4,5]`, the expression yields `14`. Slide 22 assumes equal lengths. Our separate `checkedProduct` enforces that condition for finite lists. It returns `Nothing` here, while two empty vectors give `Just 0`.

</details>

## Pythagorean triples

[HW4_Ex2](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex2.hs) · Slide 20 · Hutton exercise 5, PDF p. 81

This chapter review returns to independent generators from [Part 1](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/010). Find all ordered triples of positive integers at most five satisfying `x*x + y*y == z*z`. Should reversing the first two entries count?

<details>
<summary>Compare the four choices</summary>

| Choice | What happens at `5` |
| --- | --- |
| a | Requiring `z <= y <= x` prevents the hypotenuse from being largest. The list is empty. |
| b | Requiring `x <= y` keeps only `(3,4,5)`. |
| **c** | Three independent generators and the guard keep both `(3,4,5)` and `(4,3,5)`. |
| d | The third component is the sum of the squares. Even `(1,1,2)` slips through. |

The order matters. This time we need all possible candidates before applying the guard. Zipping three copies of `[1..5]` would only try triples with three identical components.

</details>

## Perfect numbers

[HW4_Ex3](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex3.hs) · Slide 21 · Hutton exercise 6, PDF p. 81

Which positive numbers through 500 equal the sum of their proper positive divisors? Work out the divisors of 6 before running the code.

<details>
<summary>Compare the four choices</summary>

| Choice | What happens |
| --- | --- |
| a | Including the number itself admits `1` and rejects `6`, because `1 + 2 + 3 + 6` is `12`. |
| **b** | The source lists factors in ascending order. Removing the last one excludes the number itself. The result is `[6,28,496]`. |
| c | Returns one Boolean per candidate instead of the successful numbers. |
| d | Compares a list of divisors directly to a number, which fails the type check. |

The original uses `init` safely for positive candidates because the list of factors always contains the candidate. The worksheet generates only proper divisors using `[1..n-1]`. Both approaches give `[1,2,3]` for 6.

</details>

## Repeat the checks

From the repository root, run the worksheet with warnings enabled.

```bash
ghci -Wall -Werror lessons/011/ListComprehensions.hs
```

In GHCi, enter `main`. Then change one argument at a time.

```haskell
pairs ([] :: [Int])
sorted [1,1,2]
sorted (1 : 3 : 2 : undefined)
positionsByFind 'a' "banana"
take 4 (positions 'b' (cycle "abc"))
(lowers "Zürich", lowersASCII "Zürich")
(scalarproduct [1,2,3] [4,5], checkedProduct [1,2,3] [4,5])
pyths 5
perfects 500
```

All eight check groups passed with GHC 9.6.6. The worksheet checks the worked definitions and edge cases. The comparisons above also record a separate review of all 16 TU Delft options.

- **3,280 lists** cover every length from 0 to 7 over `[-1,0,1]`. The checks compare `pairs` with a shift using `drop`, `sorted` with the result of sorting, and all three versions of `positions` with `elemIndices` for four keys including an absent one.
- **14,641 vector pairs** cover every pairing of the 121 lists through length four. An independent index calculation checks the products. Of these pairs, 7,381 have equal lengths. The rest check the distinction between truncation and rejection.

These finite tests can detect counterexamples. The argument for why local comparisons establish global order is in the [lesson](README.md#from-neighbors-to-a-decision).
