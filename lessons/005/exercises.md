# 005 · Predict first, then ask GHCi

[Lesson](README.md) · [Types.hs](Types.hs) · [Interactive practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/005) · [Slides 25–26](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter2.pdf) · [Hutton §3.11](https://netxpert.ch/functional-programming-101-erik-meijer/#book/005)

TU Delft’s 2015 snapshot has no HW02 folder. We use the chapter slides, Hutton’s exercises and our own checks. Exercise 1 on slide 25 revisits today’s values. Its last line looks ahead to functions. The definitions on slide 26 belong with the next parts.

## Label the outer structure

Work through slide 25 and Hutton §3.11 exercise 1 on PDF p. 58. Cover the answer table. For each value, decide whether it is a list or a tuple. Work inwards one level at a time. Then enter these commands in GHCi.

```haskell
:type ['a','b','c']
:type ('a','b','c')
:type [(False,'0'),(True,'1')]
:type ([False,True],['0','1'])
:type [tail,init,reverse]
```

<details>
<summary>Check the five answers</summary>

| Value | Inferred type | Reason |
| --- | --- | --- |
| Three letters in square brackets | `[Char]` | Each element has type `Char`. |
| Three letters in parentheses | `(Char,Char,Char)` | Each position contributes a type. |
| A list containing two pairs | `[(Bool,Char)]` | Every element has the same pair type. |
| A pair containing two lists | `([Bool],[Char])` | The two positions have different list types. |
| A list of three functions | `[[a] -> [a]]` | Each function accepts a list and returns a list with that element type. The outer brackets enclose the whole function type. |

The book’s third example uses a letter where the slide uses a digit. Both `'O'` and `'0'` have type `Char`. Also, `:type` does not try to print a function or call `tail` on an empty list.

</details>

## Build a value from its type

For exercise 2 on PDF p. 58, start with `bools :: [Bool]` and `nums :: [[Int]]`. Write one value for each. Include an empty inner list. For exercise 4 on p. 59, ask GHCi to check your choices.

```haskell
let bools = [True,False,True]
let nums = [[1],[],[2,3]] :: [[Int]]
:type bools
:type nums
map length nums
```

Expect `[Bool]`, `[[Int]]` and `[1,0,2]`. The annotation fixes the numeric type. Leave the other definitions for function types and polymorphism.

## Spot the error

Predict which commands succeed. Enter them one at a time.

| GHCi input | Observation in GHCi 9.6.6 |
| --- | --- |
| `:type [True,'P']` | Type error. The elements disagree. |
| `:type (True,'P')` | `(Bool, Char)`. The components have separate positions. |
| `:type 1 + False` | Type error. No instance for `Num Bool`. |
| `:type if True then True else 'x'` | Type error. The branches disagree. |
| `:type (div 1 0 :: Int)` | `Int`. No division is performed. |
| `div 1 0 :: Int` | Evaluation raises a divide-by-zero exception. |

## Count the possibilities

Load [Types.hs](Types.hs). What should the list of choices look like when there are **zero** positions to fill?

```haskell
pairs
bitLists 0
bitLists 2
map (length . bitLists) [0..8]
```

<details>
<summary>Compare the counts</summary>

There is exactly one way to fill zero positions. The answer is `[[]]`, a list containing the empty list. At length two we get `[[False,False],[False,True],[True,False],[True,True]]`. The counts are `[1,2,4,8,16,32,64,128,256]`. An extra flag doubles the choices.

</details>

## Can we recover both columns?

The worksheet adds a third attendance row. Compare the complete columns with the shortened example.

```haskell
present rows
uncurry zip columns == rows
uncurry zip shortColumns
unzip (uncurry zip shortColumns) == shortColumns
```

Expect `["Ada","Cy"]`, `True`, `[("Ada",True)]` and `False`. For two finite lists, `zip` keeps exactly as many pairs as the shorter list has elements. Splitting the pairs with `unzip` therefore recovers both original lists exactly when their lengths agree.

## Repeat the checks

From the repository root with GHC installed, run the checks or load the examples interactively.

```bash
ghc -Wall -Werror -ignore-dot-ghci lessons/005/Types.hs -e main
ghci lessons/005/Types.hs
```

| Check in GHC 9.6.6 | Observed |
| --- | --- |
| Distinct fully defined Boolean pairs | 4 |
| Boolean lists at each length from 0 through 8 | All nine counts equal the expected powers of two. |
| All pairs of Boolean lists with each length from 0 through 3 | 15 possible lists per column, hence 225 pairs |
| Lossless column round trips | 85 of 225, exactly the equal-length cases |

Why 85? There are `1² + 2² + 4² + 8²` equal-length pairs. The other 140 lose at least one element. The [optional experiment](experiment.md#verification) tests the related question of when a reader can see a row.
