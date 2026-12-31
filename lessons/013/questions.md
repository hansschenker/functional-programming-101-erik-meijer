# Chapter 5, Part 2 · 23 questions on quicksort and list operations

[Lesson notes](README.md) · [Transcript guide](transcript.md) · [Interactive practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013) · [Haskell worksheet](RecursiveLists.hs)

Questions 1–12 review the lecture and exercises. [Questions 13–23](#youtube-ask-follow-ups) consolidate the YouTube Ask discussion supplied with this lesson. The answers are our own explanations, checked against the TU Delft materials, Hutton and the examples below. Array representation and resizing extend the short discussion in the recording.

## Read the recursion

<details>
<summary>1. How does quicksort split the list?</summary>

At [01:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=83), the first element becomes the pivot. With `[3,2,4,1,5]`, the remaining values `2` and `1` pass `<= 3`. The values `4` and `5` pass `> 3`. The pivot belongs between the two sorted answers.

</details>

<details>
<summary>2. Why do both comprehensions use the tail?</summary>

The head already has a place in the result. Putting it back among the candidates could reproduce the whole input on the left. Try the thought experiment on `[3]`. If the pivot were included again, the call on `[3]` would repeat.

</details>

<details>
<summary>3. How many recursive calls can one nonempty list produce?</summary>

The definition contains two recursive calls, one for each partition. Either partition can be empty. For a fully expanded example with five elements there are five pivot calls and six empty calls, including the first call in the total of eleven.

</details>

<details>
<summary>4. What exactly happens at a singleton?</summary>

At [04:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=294), expand `q [7]` into `q [] ++ [7] ++ q []`. Both empty calls give `[]`, leaving `[7]`. The only explicit base case on slide 17 is the empty list.

</details>

<details>
<summary>5. Is a sorted result enough to prove correctness?</summary>

No. `[1,2,3]` is ordered but is missing a three if the input was `[3,2,3,1]`. Compare the [duplicate-pivot test](README.md#why-the-split-works) with the [earlier lecture](../002/README.md#the-missing-equals-sign).

</details>

<details>
<summary>6. Why can an already sorted list make this version slow?</summary>

Taking the smallest element as pivot leaves the next call almost as large. For five ascending values, the successive tail lengths are four, three, two, one and zero. Their sum grows quadratically with the input length.

</details>

<details>
<summary>7. Why does replicate recurse on the number?</summary>

At [06:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=374) the value can have any type. We can copy a function, a character or another list without knowing its structure. Only the requested count determines how many copies remain.

</details>

<details>
<summary>8. What do zero copies and one copy of an empty list produce?</summary>

`replicate 0 []` gives `[]`, while `replicate 1 []` gives `[[]]`. The latter contains one element, and that element happens to be a list.

</details>

<details>
<summary>9. Why does each indexing step subtract one?</summary>

Once the head is removed, every remaining position has shifted one place to the left. At [09:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=551), the old index two becomes one in the tail and then zero in the next tail.

</details>

<details>
<summary>10. Why does elem require Eq a?</summary>

At [10:43](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=643) Meijer draws attention to `a == x`. The function must be able to compare values of the element type. `Eq` supplies equality. The function has no need to order those values.

</details>

<details>
<summary>11. How does the guard in elem differ from a comprehension guard?</summary>

On a failed match, `elemRec` calls itself with a shorter list. On success it returns a Boolean immediately. A comprehension guard selects which choices contribute to an output list. Its caller determines how much of that list to inspect.

</details>

<details>
<summary>12. Where does the right fold from Part 1 reappear?</summary>

`elemFold a = foldr (\x rest -> a == x || rest) False`. The step ignores `rest` after a match. By contrast, the direct quicksort definition makes two calls on newly formed sublists. Its recursion has a different shape.

</details>

## YouTube Ask follow-ups

<details>
<summary>13. How do I read the damaged symbols in the quicksort slide?</summary>

The type arrow is `->`. The generator arrow in `a <- xs` means take successive candidates from `xs`. The guard `a <= x` means less than or equal to the pivot. The original [slide 17](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter5.pdf) and the [tested code](RecursiveLists.hs) agree.

</details>

<details>
<summary>14. Why does the lecture build new lists instead of sorting in place?</summary>

At [01:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=111) Meijer explains his teaching goal. Two comprehensions make the recursive subproblems visible directly. A common array implementation uses swaps and subarray bounds instead. The pivot idea is shared. The storage and update strategies differ.

</details>

<details>
<summary>15. Is q the name of a different sorting function?</summary>

No. At [03:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=201) Meijer shortens `qsort` to `q` for the drawing. The letter sequence “sq” in the supplied summary was a transcription slip. Slide 18 traces `[3,2,4,1,5]`. Hutton §1.5 uses `[3,5,1,4,2]`.

</details>

<details>
<summary>16. What if all the values are equal?</summary>

For `[3,3,3]`, the first pivot leaves `[3,3]` on the left and `[]` on the right. The next pivot leaves `[3]`. All three occurrences survive. This is an unbalanced tree even though the list is already in order.

</details>

<details>
<summary>17. Why does indexing need two stopping cases?</summary>

For nonnegative indices there are two outcomes. At zero on a nonempty list the head is the answer. If the list is empty there is no answer, even at zero. The standard [Prelude definition](https://www.haskell.org/onlinereport/haskell2010/haskellch9.html) also rejects negative indices explicitly.

</details>

<details>
<summary>18. What happens when the index is out of bounds?</summary>

`"abc" !! 3` raises an error. The largest valid index is two. The worksheet’s `indexMaybe "abc" 3` returns `Nothing`, while `indexMaybe "abc" 2` returns `Just 'c'`. This lets the caller handle absence as an ordinary value.

</details>

<details>
<summary>19. Why is indexing a list slower than indexing an array?</summary>

Each list cell gives access to a head and a tail. At index two we follow two tail links and then inspect the third cell. A dense array with integer indices can locate the target slot by offset. Neither cost includes whatever work is required to evaluate a stored expression.

</details>

<details>
<summary>20. How does Haskell represent an array?</summary>

The standard [Data.Array](https://www.haskell.org/onlinereport/haskell2010/haskellch14.html) type `Array i e` is immutable and boxed. An index selects a slot, whose value can be evaluated later. Bounds are explicit. In GHCi, try `import Data.Array (listArray, (!))` and then `listArray (1,3 :: Int) "abc" ! 2`. It gives `'b'`. A list indexed at two gives `'c'` because its indices start at zero.

</details>

<details>
<summary>21. Is resizing a dynamic array constant time?</summary>

An individual resize may copy all existing slots and cost linear time. With capacity doubling, the copies across many appends form a geometric sum. Growing through capacities 1, 2, 4 and 8 copies at most 1 + 2 + 4 = 7 old slots for the first eight appends. The amortized cost per append is constant. See [Open Data Structures §2.1](https://opendatastructures.org/ods-python/2_1_ArrayStack_Fast_Stack_O.html).

</details>

<details>
<summary>22. When should I choose a list?</summary>

For prepending, matching on head and tail, or consuming a prefix that may come from an infinite source, a list fits naturally. For frequent random access into an already built sequence, consider an array. If you merely want the position of each item during one pass, `zip xs [0..]` avoids repeated indexing.

</details>

<details>
<summary>23. Can elem answer without reaching the end?</summary>

Yes. `elem 4 [1..]` returns `True`. A search for zero in the same growing list of positive integers, using `Integer`, never returns `False`. A positive result needs one witness. A negative result from this search needs the end.

</details>
