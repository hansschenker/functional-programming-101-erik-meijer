# 003 · First Steps, Part 1

[Course index](../../README.md) · [Previous lesson](../002/README.md) · [Watch at TU Delft](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4) · [Transcript guide](transcript.md) · [18 questions](questions.md) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/003)

**What does `double 3 + 4` double?**

If you expect 14, draw a circle around the argument you think `double` receives. Then open a terminal, start `ghci` and type these three lines.

```haskell
let double x = 2 * x
double 3 + 4
double (3 + 4)
```

The first result is **10**. The second is **14**. Haskell groups function application more tightly than `+`. The parentheses change the input from `3` to `3 + 4`.

That small prediction is the kind of practice Erik Meijer recommends at [01:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=68). His *Karate Kid* example gives us a routine for the rest of the lesson. Predict a result, test it and change one thing. Once you can see the grouping at a glance, you can concentrate on what the program computes.

## Follow the lesson

| Replay | Focus | TU Delft slides | Graham Hutton, second edition |
| --- | --- | --- | --- |
| [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=18) | Why repeat small exercises? | 1 · Opening | Meijer’s introduction |
| [02:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=121) | GHC and its interactive prompt, GHCi | 2–3 | §§2.1–2.2 · PDF pp. 33–34 |
| [03:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=229) | Group arithmetic expressions | 4 | §2.2 · PDF p. 34 |
| [04:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=293) | Explore Prelude functions on lists | 5–8 | §2.3 · PDF pp. 34–35 |
| [10:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=612) | Read function application and multiplication | 9–12 | §2.4 · PDF p. 36 |

[Chapter 1 slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) · [Original subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%201%20-%20First%20Steps%20Part%201.srt) · [Programming in Haskell · book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/003)

The lecture uses GHCi as a calculator. Compare `2 + 3 * 4` with `(2 + 3) * 4`. They give `14` and `20`. Now try `sqrt (3^2 + 4^2)`. The entire sum is the argument of `sqrt`, giving `5.0`. The prompt shown in the recording is `Prelude>`. Type the expression alone at your own prompt.

## One list, ten operations

The Prelude supplies the functions below in a standard GHCi session. Enter `let xs = [1,2,3,4,5] :: [Int]` once. Cover the result column and predict whether each expression gives a single value or a list.

| Expression | Result | What to notice |
| --- | --- | --- |
| `head xs` | `1` | The first element |
| `tail xs` | `[2,3,4,5]` | The remaining list |
| `xs !! 2` | `3` | Index 0 is the first position |
| `take 3 xs` | `[1,2,3]` | A prefix of at most three elements |
| `drop 3 xs` | `[4,5]` | What remains after that prefix |
| `length xs` | `5` | Count the elements |
| `sum xs` | `15` | Add them |
| `product xs` | `120` | Multiply them |
| `[1,2,3] ++ [4,5]` | `[1,2,3,4,5]` | Join two lists in order |
| `reverse xs` | `[5,4,3,2,1]` | Read the elements in reverse order |

**Return to [quicksort](../002/README.md#the-missing-equals-sign).** Why did the previous lesson write `left ++ [pivot] ++ right`? Both inputs to `++` must be lists. The brackets give the single pivot the shape the next operation expects.

### What does the next function receive?

Our [reading question for §2.3](../../inventory/BOOK.md#chapter-1) asks about `head (tail [1,2,3])`. The inner expression `tail [1,2,3]` supplies `[2,3]` to `head`, which returns `2`. For a different result shape, try `take 1 (tail [1,2,3])`. It returns `[2]`.

The difference matters for empty input. `take 1 []` gives `[]`. Both `head []` and `tail []` fail when their results are demanded. For a nonempty list, `take 1 xs == [head xs]` and `drop 1 xs == tail xs`.

### The cost of reaching a position

At [06:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=396) Meijer traces the work behind `!!`. To reach index 2, skip the cells for 1 and 2, then read 3. For a valid index `i`, the number of cells visited is `i + 1`. Selecting the first value therefore takes constant time. Selecting the last value of an ordinary list of length `n` takes linear time. `length` must also walk the entire list to find the end.

A loop that fetches every position from the beginning visits `1 + 2 + … + n` cells. A single traversal visits `n`. This explains the suggestion at [07:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=460) to learn `map`, `filter` and folds. For this lesson, compare `take 3 [1..]`, which produces `[1,2,3]`, with the impossible task of reaching the end of that infinite list.

## Reading function application

At [11:41](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=701) the common mathematical shorthand for a product changes roles. In the slide’s mathematical convention, `c d` means multiplication. In Haskell `c d` applies `c` to `d`. To multiply, write `c * d`. The whole expression on slides 9–10 becomes `f a b + c * d`.

| Mathematical notation on slide 12 | Haskell | How to group it |
| --- | --- | --- |
| `f(x)` | `f x` | Apply `f` to `x` |
| `f(x,y)` | `f x y` | `(f x) y` for a curried function |
| `f(g(x))` | `f (g x)` | Supply the result of `g x` to `f` |
| `f(x,g(y))` | `f x (g y)` | `(f x) (g y)` |
| `f(x)g(y)` | `f x * g y` | `(f x) * (g y)` |

**One correction to YouTube Ask.** The supplied answers repeated the fourth row’s application in the fifth row. [Slide 12](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) and Hutton §2.4 both show a product. Try these two expressions with the [worksheet](FirstSteps.hs) loaded. Here `double` takes and returns an `Int`, and `succ 4` gives `5`.

| Expression | What GHCi sees | Outcome |
| --- | --- | --- |
| `double 3 * succ 4` | `6 * 5` | `30` |
| `(double 3) (succ 4)` | An attempt to use `6` as a function | Type error |

Three details help when reading unfamiliar code.

- **Spacing.** `fxy` is one identifier. `f x y` applies a function to two arguments in succession. `f(x)` is valid Haskell because the parentheses group the single argument `x`.
- **Arguments.** `f (x,y)` supplies one pair. `f x y` supplies `x` and then `y` to the function returned by `f x`. Try `:type max` and `:type (max (3 :: Int))`.
- **Grouping.** `f (g x)` describes which expression supplies the argument. Haskell evaluates only as much as the result needs. For a preview of composition, compare `(double . succ) 4` with `double (succ 4)`.

## Verify the split

If you cut a list after `n` items, what must happen when you join the pieces? Try `n` equal to 0, 3 and 8 with the same five elements.

```haskell
let rejoins n ys = take n ys ++ drop n ys == ys
rejoins 3 xs
rejoins 8 xs
rejoins 0 ([] :: [Int])
```

Each result is `True`. Once the prefix contains every element, the remainder is empty. At zero the prefix is empty and the remainder is the original list.

[FirstSteps.hs](FirstSteps.hs) includes the examples and a repeatable check. Save it locally, then run the following command in its directory.

```bash
ghci FirstSteps.hs
```

At the prompt try `xs`, `double 3 + 4` and `rejoins 3 xs`. Enter `main` to run all checks, then `:quit` to leave. You can also use `runghc FirstSteps.hs`.

**Observed with GHCi 9.6.6** · 23 examples passed. The split and rejoin check passed for every list of length 0 through 7 over `{-1,0,1}` at every cut from −1 through 8. That gives 3,280 lists and 32,800 checks. These finite tests include duplicates, negative cuts and cuts beyond the end.

## Essential statement

> To read a functional expression, find the value each function receives. In `head (tail xs)`, the tail supplies a list. In `head xs + 1`, the head supplies a number to addition.

[Review the 18 questions](questions.md) · [Independent experiment for journal layers 5–7](experiment.md)

---

The timeline follows Erik Meijer’s FP101x lecture at TU Delft. The reading references use Graham Hutton, [*Programming in Haskell*, second edition](https://doi.org/10.1017/9781316784099). The [Haskell Report §3.3](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html#x8-260003.3) specifies left association. The drills, checks and teaching notes are our own.
