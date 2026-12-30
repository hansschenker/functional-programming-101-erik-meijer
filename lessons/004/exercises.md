# 004 · First Steps practice

[Lesson notes](README.md) · [Haskell checks](Exercises.hs) · [Slides 22–23](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) · [Hutton §2.7](https://netxpert.ch/functional-programming-101-erik-meijer/#book/004)

Try each task before opening the worked answer. The slide, book and homework numbers differ. The names in the final column link to the original files at the reviewed TU Delft revision.

| Slide exercise | Task | Hutton exercise | Homework |
| --- | --- | --- | --- |
| 1 | Use the interpreter | 1 | [Part 1](../003/FirstSteps.hs) and [Part 2](test.hs) |
| 2 | Repair a script | 3 | [HW1_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex1.hs) |
| 3 and 4 | Find two definitions of `last` | 4 | [HW1_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex2.hs) |
| 5 | Find two definitions of `init` | 5 | [HW1_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex3.hs) |

## Exercise 1 · Test the workflow

Revisit [the arithmetic and list operations](../003/README.md#one-list-ten-operations) from slides 2–8. Then follow [the two-stage load](README.md#first-load) from slides 14–17. Predict which command makes `factorial` available. The downloadable `test.hs` already includes all four definitions.

<details>
<summary>Check the results</summary>

The first load gives `quadruple 10 == 40` and `take (double 2) [1,2,3,4,5,6] == [1,2,3,4]`. After you add the two definitions to the first version and save, `:reload` makes them available. Expect `factorial 10 == 3628800` and `average [1,2,3,4,5] == 3`.

For extra practice, Hutton §2.7 exercise 2 asks about arithmetic grouping. GHCi gives `32` for `(2^3)*4`, `26` for `(2*3)+(4*5)` and `3074` for `2+(3*(4^5))`.

</details>

## Repair the script

Slide 22 and Hutton’s exercise 3 contain three things to fix. Inspect the name being defined, the marks around `div` and the starting columns of the local names. This version deliberately contains errors.

```haskell
N = a 'div' length xs
  where
    a = 10
   xs = [1,2,3,4,5]
```

<details>
<summary>Reveal the repair and the four homework checks</summary>

```haskell
n = a `div` length xs
  where
    a = 10
    xs = [1,2,3,4,5]
```

The ordinary binding needs a lowercase `n`. Use backticks for the infix call. Align `xs` with `a`. The result is `10` divided by `5`, giving `2`. The runnable worksheet renames the local `a` to `total` to keep it distinct from the layout example.

[HW1_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex1.hs) stores every option inside a block comment. We extracted and loaded each option independently. The original file also uses tabs, so its appearance can differ from the slide.

| Candidate | GHCi 9.6.6 observation |
| --- | --- |
| a | Uppercase `N` is treated as a constructor that is out of scope. |
| b | Parse error at the misaligned `xs`. The quotes around `div` also need correction. |
| c | Parse error at `where` in the outer column. |
| **d** | Loads successfully and gives `n == 2`. |

</details>

## Select the last value

On a nonempty finite list, `last [1,2,3]` must give the element `3`. A singleton list containing `3` has the wrong result shape. Derive one solution using `reverse` and another using the length.

<details>
<summary>Compare three solutions and all eight candidates</summary>

```haskell
lastByReverse xs = head (reverse xs)
lastByDrop xs = head (drop (length xs - 1) xs)
lastByIndex xs = xs !! (length xs - 1)
```

Reversal moves the final value to the front. Dropping all earlier elements leaves a one-element list. Indexing uses the length minus one because positions start at zero.

We tried every definition in [HW1_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex2.hs) on `[1,2,3] :: [Int]`.

| Candidate | Result | Interpretation |
| --- | --- | --- |
| a | `[3]` | A list containing the answer |
| **b** | `3` | Drop and select |
| c | `[2,1]` | Reversed prefix |
| d | Type error for this input | Reversing the head requires a list of lists |
| **e** | `3` | Index at length minus one |
| f | Exception | Dropping the full length leaves `head []` |
| **g** | `3` | Reverse and select |
| h | `1` | Last of the reversed list |

</details>

## Remove the last value

Now `init [1,2,3]` must preserve the order of the prefix `[1,2]`. Try `[9]` as a second input. What should be left?

<details>
<summary>Compare two solutions and all seven candidates</summary>

```haskell
initByReverse xs = reverse (tail (reverse xs))
initByTake xs = take (length xs - 1) xs
```

The first definition reverses the list, removes its new head and restores the order. The second keeps the prefix directly. Both give `[]` on `[9]`. We restrict the comparison with Prelude to nonempty finite lists. On `[]`, the `take` version returns `[]`, while Prelude’s `init` fails.

We tested [HW1_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex3.hs) on `[1,2,3] :: [Int]`. The second solution above is our alternative for slide 23.

| Candidate | Result | Interpretation |
| --- | --- | --- |
| a | `[2,1]` | Correct elements in reverse order |
| b | Type error for this input | The final element would have to be a list |
| c | `[3,2]` | Reversed tail |
| d | `[1,2,3]` | Full list |
| **e** | `[1,2]` | Reverse, remove and reverse again |
| f | `[2,3]` | Tail of the original list |
| g | `[3]` | Singleton suffix |

</details>

## Repeat the checks

In the directory containing [Exercises.hs](Exercises.hs), run `ghci Exercises.hs`. Enter each of these lines at the prompt.

```haskell
(a, d, explicit, n)
lastByReverse [1,2,3]
initByTake [1,2,3]
agrees [7,7,2,7]
main
```

The first four results are `(3,6,3,2)`, `3`, `[1,2]` and `True`. The final command checks both forms of layout, the repaired definition and the five list implementations. It also checks the rule `initByTake xs ++ [lastByReverse xs] == xs`.

**Observed in GHCi 9.6.6.** All five implementations agreed with the Prelude on 3,279 nonempty lists of length 1 through 7 over `{-1,0,1}`. Every list also passed the rejoin check. These are finite checks. The candidate tables record separate runs against the archived files, including their failing cases. The conclusions are our evaluations of the code.
