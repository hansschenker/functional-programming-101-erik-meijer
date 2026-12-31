# 016 · Compose a function, then test its stopping rule

[Lesson](README.md) · [Haskell worksheet](Composition.hs) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016) · [Hutton reading map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/016)

Start with [slide 19](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf). Each time you compose two functions, name the value that passes between them. Then ask how much input the resulting function needs.

## Composition

Can you build a function that tells whether a list has an odd number of elements? Use `length`, `even` and `not`. Write out the argument first. Predict the results for `"abc"` and `"abcd"`.

<details>
<summary>Match the types, remove the argument and check the laws</summary>

```haskell
compose :: (b -> c) -> (a -> b) -> a -> c
compose f g x = f (g x)

oddC :: Integral a => a -> Bool
oddC = not . even

oddLength :: [a] -> Bool
oddLength = not . even . length
```

Read `oddLength xs` as `not (even (length xs))`. The first intermediate value is an `Int`, the second a `Bool`. For `"abc"`, the successive results are `3`, `False`, `True`. For `"abcd"` they are `4`, `True`, `False`.

Try these checks with `let xs = "abc"` in GHCi.

```haskell
((not . even) . length) xs == (not . (even . length)) xs
(id . oddLength) xs == oddLength xs
(oddLength . id) xs == oddLength xs
```

Both groupings expand to the same expression. This is **associativity**. The two `id` checks show **identity** on either side. Swapping functions is a different operation. `even . not` fails because `not` returns a `Bool` and `even` needs an integral input.

The operator `(.)` groups to the right. Ordinary application groups to the left, so `compose not even` means `(compose not) even`. Parentheses in `f (g x)` tell us to pass the result of `g x` to `f`.

</details>

### Do not fear the algebra

Predict the output of `(addMany [2,3], addFive 7, addInSteps 7)`. The worksheet builds `addFive` by adding the numbers, and `addInSteps` by composing the additions. The triple is `(5,12,12)`. The tests compare both functions on 201 integers. Try replacing the second addition with multiplication. Does swapping the stages still preserve the result?

## Four library exercises

Slides 20–23 correspond to Hutton’s *Programming in Haskell*, second edition, §7.9 exercise 2a–d, PDF p. 118. In the supplied PDF the first two exercise signatures print `[Bool]` as the input. Use `(a -> Bool) -> [a] -> Bool` for the list versions on the slides. **The intermediate list** produced by `map p` has type `[Bool]`. Try `any isSpace "abc def"` to see why the original list must be allowed to contain characters.

The following tables compare the original TU Delft choices. The fold solutions also address [Meijer’s closing challenge](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=565). [Part 2](../015/exercises.md) covers `map` and `filter`.

## all

[HW6_Ex1](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex1.hs) · Slide 20 · Hutton 2a

For `[2,4,3,6]`, where does `all even` first know its answer? What makes `and . map even` type correct and `map even . and` invalid?

<details>
<summary>Reveal the composition, fold and eight choices</summary>

```haskell
allC p = and . map p
allR p = foldr (\x rest -> p x && rest) True
```

`map even` supplies Booleans to `and`. At `3`, `False && rest` gives `False` without looking at `6`. With no elements, no counterexample exists, so `all` returns `True`.

| Choice | Observation |
| --- | --- |
| **a, c** | Apply `and` to the mapped list. Choice c leaves the list argument implicit. |
| b, e | Type error. `and` produces a single `Bool` where `map p` expects a list. |
| **d** | No element fails the predicate. This is `not . any (not . p)`. |
| f | The left fold agrees on our finite inputs. It still needs to find the end even when the first element fails. |
| g | The false seed gives the wrong result on `[]` and on `[2,4]` with `even`. |
| **h** | The right fold combines mapped results using `(&&)` with the correct seed `True`. |

Try `allR even (3 : undefined)`. It returns `False`. Choice f demands the missing tail and raises an error.

</details>

## any

[HW6_Ex2](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex2.hs) · Slide 21 · Hutton 2b

What changes if a single success is enough? Compare `any even []` with `any even [2,4,3,6]`.

<details>
<summary>Reveal the composition, fold and eight choices</summary>

```haskell
anyC p = or . map p
anyR p = foldr (\x rest -> p x || rest) False
```

The empty result is `False`. The first `2` yields `True` and the rest of the input is unnecessary.

| Choice | Observation |
| --- | --- |
| a | Type error. The result of `or` cannot supply the list argument of `map`. |
| **b** | `or . map p` uses the first success. |
| c | Counting the filtered list agrees on our finite examples but demands its end. |
| **d** | Skip the initial failures with `dropWhile (not . p)`. A nonempty suffix proves a match. |
| e | `null . filter p` asks whether there are **no** matches. |
| **f** | Negate the claim that every element fails. |
| **g** | The right fold above uses `False` for an empty list. |
| h | The seed `True` incorrectly declares success on `[]`. |

`anyR even (2 : undefined)` returns `True`. Choice c raises an error while trying to count the remaining matches.

</details>

## takeWhile

[HW6_Ex3](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex3.hs) · Slide 22 · Hutton 2c

Which values survive `takeWhile even [2,4,3,6]`? Use the final `6` to distinguish a prefix from a filter.

<details>
<summary>Reveal the prefix and four choices</summary>

```haskell
takeWhileR p = foldr (\x rest -> if p x then x : rest else []) []
```

The failure at `3` discards the entire recursive answer for the remaining input. Compare this with `filter`, which would keep searching for later matches.

| Choice | Result | Reason |
| --- | --- | --- |
| a | `[2,4,6]` | Continues after the boundary. |
| **b** | `[2,4]` | Ends the prefix at the first failure. |
| c | `[]` | Never prepends the passing heads. |
| d | `[6,4,2]` | Prepends every match to a left-fold accumulator. |

</details>

## dropWhile

[HW6_Ex4](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex4.hs) · Slide 23 · Hutton 2d

The prefix ended just before `3`. Who keeps the `3`? What happens to the later `6`?

<details>
<summary>Reveal the suffix, four choices and a fold that keeps enough information</summary>

| Choice | Result for `even` on `[2,4,3,6]` | Reason |
| --- | --- | --- |
| **a** | `[3,6]` | Returns the entire remaining list at the first failure. |
| b | `[6]` | Loses the boundary element. |
| c | `[3]` | Discards even values everywhere. |
| d | `[6,3]` | Retains the suffix in reverse order. |

Why does a simple list accumulator make this harder than `takeWhile`? The recursive answers for `[]` and `[6]` are both `[]`. Prepend `3` to each input and the required answers are `[3]` and `[3,6]`. A step given only `3` and `[]` cannot tell them apart.

Keep a pair containing the original list and the result of dropping its passing prefix. Use `snd` to extract the answer.

```haskell
dropWhileR :: (a -> Bool) -> [a] -> [a]
dropWhileR p = snd . foldr step ([], [])
  where
    step x ~(xs, suffix) = (whole, if p x then suffix else whole)
      where whole = x : xs
```

At `6` the pair is `([6],[])`. At `3` both components are `[3,6]`. Passing heads `4` and `2` preserve the second component. These are equations for the suffixes. Haskell can return the boundary before inspecting the rest.

The tilde in `~(xs, suffix)` delays unpacking the recursive pair. Putting the test inside the second component lets the first component reproduce later cells without testing them. Try `head (dropWhileR even (3 : undefined))`. You get `3`.

</details>

## Repeat the checks

Run `ghci Composition.hs` and enter `main`, or run `runghc Composition.hs`. The [worksheet](Composition.hs) passed nine groups with GHC 9.6.6.

| Check | Observed |
| --- | --- |
| Composition and oddness | Agreed on 201 integers from −100 through 100 |
| Associativity, both identities and odd length | Agreed on 3,280 lists of length 0–7 over `[-1,0,1]` |
| Four library functions and their laws | Agreed with the Prelude for each of five predicates on those lists, giving 16,400 cases |
| Empty, partial and infinite inputs | Obtained the expected Boolean or finite prefix without forcing the unavailable tail or retesting past the boundary |

In a separate check we loaded all 24 TU Delft choices individually. Three failed to type-check. We compared the other 21 against the Prelude on the same 16,400 cases per choice. The bold choices also preserve the intended early answers. The finite comparisons alone cannot establish that property.

Try the two laws together. For `let xs = [2,4,3,6]`, predict the answer to each line.

```haskell
allR even xs == not (anyR odd xs)
(takeWhileR even xs, dropWhileR even xs) == span even xs
takeWhileR even xs ++ dropWhileR even xs == xs
```

All three give `True`. The first relates two Boolean decisions. The other two show how a single boundary divides the input. See the [timed experiment](experiment.md) to explore what a reader can learn before the source finishes.
