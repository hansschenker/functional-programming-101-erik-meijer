# 006 · From types to applications

[Lesson](README.md) · [Currying.hs](Currying.hs) · [Interactive practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006) · [Slides 11–18 and 26](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter2.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/006)

TU Delft’s 2015 archive has no HW02 directory. These exercises use the recording, the slides and selected problems from Graham Hutton’s second edition. The checks are our own.

## Put the parentheses back

Cover the last column and read each row aloud. Ask which input comes next.

| Expression or type | Grouping | With parentheses restored |
| --- | --- | --- |
| `Int -> Int -> Int` | Type | `Int -> (Int -> Int)` |
| `Int -> Int -> Int -> Int` | Type | `Int -> (Int -> (Int -> Int))` |
| `mult 2 3 4` | Application | `((mult 2) 3) 4` |
| `map (mult 2 3) xs` | Application | `(map ((mult 2) 3)) xs` |
| `(a -> b) -> a -> b` | Type | `(a -> b) -> (a -> b)` |

The first parentheses around `a -> b` in the last row are necessary. That argument is itself a function. Removing them changes the type.

## Ask for the remaining type

Load [Currying.hs](Currying.hs). At each step, predict what remains before asking GHCi.

```haskell
:type mult
:type mult 2
:type mult 2 3
:type mult 2 3 4
mult 2 3 4
map (mult 2 3) [1,2,4]
```

<details>
<summary>Check the four types and the two values</summary>

The types are `Int -> Int -> Int -> Int`, `Int -> Int -> Int`, `Int -> Int` and `Int`. The values are `24` and `[6,12,24]`. Asking GHCi to display `mult 2 3` directly requires a way to print a function. Use `:type` or apply it to an example input.

</details>

## Change the order of the inputs

Which function could generate headlines of different lengths for a fixed title? Which one gives the same maximum length to every title?

```haskell
map (flip take "Haskell") [2,4,7]
map (take 5) ["functional","Haskell","Rx"]
map (drop 5) ["functional","Haskell","Rx"]
```

<details>
<summary>Check the three lists</summary>

```haskell
["Ha","Hask","Haskell"]
["funct","Haske","Rx"]
["ional","ll",""]
```

`flip take "Haskell"` has type `Int -> [Char]`. `take 5` has type `[a] -> [a]`. One fixes the text and the other fixes the count.

</details>

## Adapt an existing function

Use `curry` and `uncurry` from the Prelude. Leave both original definitions untouched.

```haskell
curry add 2 3
uncurry add' (2,3)
map (curry add 1) [1,2,3]
map (uncurry add') [(2,3),(4,5)]
```

The first two calls give 5. The next two give `[2,3,4]` and `[5,9]`. Try `:type add (2 :: Int)` to see what happens when the original pair is missing. `add` requires `(Int,Int)`.

## Hutton and slide exercises

For §3.11 exercise 2 on PDF p. 58, write one possible definition for each type. We name the three-input addition `add3` to keep the slide’s pair example available.

| Type to inhabit | A definition | Check |
| --- | --- | --- |
| `Int -> Int -> Int -> Int` | `add3 x y z = x + y + z` | `add3 2 3 4` gives 9 |
| `a -> (a,a)` | `copy x = (x,x)` | `copy True` gives `(True,True)` |
| `(a -> b) -> a -> b` | `apply f x = f x` | `apply increment 8` gives 9 |

For exercise 3 and slide 26, predict the types of four functions. Use exercise 4’s GHCi check on PDF p. 59. The constrained examples `double` and `palindrome` are useful preparation for [Part 3](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/007).

| Name | Type | Reason |
| --- | --- | --- |
| `second` | `[a] -> a` | The answer has the list’s element type. The input needs at least two elements. |
| `swap` | `(a,b) -> (b,a)` | The input is one pair. |
| `pair` | `a -> b -> (a,b)` | Fixing the first element returns a function that can build many pairs. |
| `twice` | `(a -> a) -> a -> a` | The first result must fit the same function again. |

Finally, try §4.8 exercise 7 on PDF p. 69. Rewrite `mult` as three nested lambdas. Compare your version with `multLambda` in the worksheet. Test both on several inputs. General function equality is unavailable in GHCi, so compare the results at each input.

## Repeat the checks

From the repository root, run the first command for the checks and the second for interactive practice.

```bash
ghc -Wall -Werror -ignore-dot-ghci lessons/006/Currying.hs -e main
ghci lessons/006/Currying.hs
```

| Check in GHC 9.6.6 | Observed |
| --- | --- |
| All integer pairs with components from −5 to 5 | 121 agreed for pair addition, curried addition and both adapters. |
| All triples from the same range | 1,331 agreed for staged calls, nested lambdas and direct multiplication. |
| All lists of length 0–7 over −1, 0 and 1 | 3,280 passed the prefix, suffix and composition checks. |
| Map the same partial function over three numbers | `[6,12,24]` |

The [RxJS exercise](experiment.md#verification) independently tests whether a configured operator can be reused and how sharing changes its state.
