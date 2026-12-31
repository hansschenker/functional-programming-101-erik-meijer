# 011 · 20 questions about list comprehensions

[Lesson notes](README.md) · [Transcript guide](transcript.md) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/011) · [Worksheet](ListComprehensions.hs)

These original questions draw on Meijer’s lecture, [slides 13–22](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter4.pdf), [Hutton §§5.3–5.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/011) and the [exercises](exercises.md). Predict each result before opening the answer.

## How the inputs meet

<details>
<summary>1. How many pairs does the first zip produce?</summary>

At [00:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=44) the three letters and four numbers give `[('a',1),('b',2),('c',3)]`. The fourth number has no partner.

</details>

<details>
<summary>2. Must the lists have the same element type?</summary>

No. In `zip :: [a] -> [b] -> [(a,b)]`, `a` and `b` are independent. Each individual list still has a single element type.

</details>

<details>
<summary>3. How can we try Meijer’s alternative signature?</summary>

At [01:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=70) he considers supplying both lists in one tuple. Evaluate `uncurry zip ("abc",[1,2,3,4])`. Its result matches `zip "abc" [1,2,3,4]`. The ordinary curried version also lets you keep `zip "abc"` as a function waiting for its second list.

</details>

<details>
<summary>4. What does a second independent generator change?</summary>

With `[(x,y) | x <- "ab", y <- [1,2]]` each letter meets both numbers, giving four pairs. `zip "ab" [1,2]` makes only two. Ask whether the second list should restart for each value.

</details>

<details>
<summary>5. Can zip work when neither input has an end?</summary>

Yes. `take 3 (zip [0..] (repeat 'x'))` returns `[(0,'x'),(1,'x'),(2,'x')]`. Only three pairs are requested.

</details>

## Neighbors and ordering

<details>
<summary>6. Why does 2 occur in two different pairs?</summary>

At [01:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=112) the windows overlap. In `pairs [1,2,3,4]`, the value `2` is the successor of `1` and the predecessor of `3`.

</details>

<details>
<summary>7. How many adjacent pairs does a list of length n have?</summary>

For an ordinary finite list, `max 0 (n - 1)`. The empty and singleton cases both have no adjacent pair.

</details>

<details>
<summary>8. Why does pairs [] work even though tail [] fails?</summary>

GHC’s `zip [] ys` returns `[]` without evaluating `ys`. In `zip [] (tail [])` the partial call is therefore unneeded. Reversing those arguments would force it. `drop 1` safely handles both cases.

</details>

<details>
<summary>9. Is a repeated value allowed in a sorted list?</summary>

Yes. Slide 15 uses `<=`. Changing this to `<` would ask a different question. `[1,1,2]` is nondecreasing and fails the stricter test.

</details>

<details>
<summary>10. Why do adjacent checks suffice?</summary>

For a transitive order, `a <= b` together with `b <= c` implies `a <= c`. Repeat this argument along the list to relate any two elements in order.

</details>

<details>
<summary>11. Why are empty and singleton lists sorted?</summary>

The comprehension yields no comparisons. `and []` returns `True` because there is no failed comparison. This is also the base value in [`foldr (&&) True`](../015/README.md).

</details>

<details>
<summary>12. When does sorted stop asking for input?</summary>

At [04:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=245), `(3,2)` supplies the first `False`. Try `sorted (1 : 3 : 2 : undefined)`. An infinite list of equal numbers has no failing pair and no end at which to confirm `True`.

</details>

## Positions and strings

<details>
<summary>13. What goes wrong if we filter before numbering?</summary>

Filtering `"banana"` for `'a'` produces `"aaa"`. Numbering those letters gives `[0,1,2]`. Their original positions were `[1,3,5]`. Label the original input first, as at [06:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=365).

</details>

<details>
<summary>14. Why does the slide subtract one from length?</summary>

A list of length eight uses labels `0` through `7`. The last label is `length xs - 1`. An extra label would go unused because `zip` stops with the shorter input.

</details>

<details>
<summary>15. Can we get positions from an infinite input?</summary>

At [05:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=320) the open enumeration removes the need to find the end. `take 4 (positions 'b' (cycle "abc"))` returns `[1,4,7,10]`. If the requested match never comes, the search can run forever. For indices beyond `maxBound :: Int`, change the result type to `[Integer]`.

</details>

<details>
<summary>16. Can a Haskell list be indexed?</summary>

Yes. `"banana" !! 3` gives `'a'`. Each lookup walks the list from its beginning, and an out-of-range lookup fails. `zip xs [0..]` labels values in one forward traversal.

</details>

<details>
<summary>17. Why does positions need Eq while sorted needs Ord?</summary>

Matching a key needs equality. Comparing neighbors with `<=` needs ordering. Merely constructing a pair needs neither capability.

</details>

<details>
<summary>18. What is the difference between 'a' and "a"?</summary>

`'a'` has type `Char`. `"a"` is the singleton list `['a']`. At [06:19](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=379) this explains why `take 3 "abcde"` yields another string.

</details>

<details>
<summary>19. How can two lowercase counts both be correct?</summary>

At [08:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=488) the slide uses `isLower`. It accepts `'ü'` in `"Zürich"`, giving five lowercase letters. Hutton’s §5.4 example uses the narrower range `'a'` through `'z'`, giving four.

</details>

<details>
<summary>20. Why is truncation a decision for the caller?</summary>

The [scalar product](exercises.md#scalar-product) assumes equal dimensions. Applying `zip` to `[1,2,3]` and `[4,5]` drops the third component, yielding `14` after multiplication and addition. `checkedProduct` returns `Nothing` when dimensions differ.

</details>
