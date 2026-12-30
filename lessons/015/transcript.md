# 015 · Transcript guide · foldr

[Lesson](README.md) · [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4) · [2015 subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Higher%20order%20functions%20Part%202.srt) · [Slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf) · [Reading guide](https://netxpert.ch/functional-programming-101-erik-meijer/#book/015)

This is a timestamped paraphrase. The [2014 subtitle file](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%202%20-%20High%20order%20functions%20Part%202.srt) calls the video **Haskell Chapter 2 - High order functions Part 2**. All 255 cue intervals match [TU Delft’s 2015 Chapter 6, Part 2](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/README.md#L33). The final cue ends at 15:54.320.

## Find the common recursion · slides 8–10

| Replay | Follow Meijer’s reasoning |
| --- | --- |
| [00:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=11) | In Part 1, `map` and `filter` both followed the structure of a list. Can that repeated recursion itself become a higher-order function? |
| [00:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=50) | Meijer names the two fold directions and focuses on the right fold. Watch where the empty-list answer appears in the expansion. |
| [01:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=78) | Split the definition into the empty list and a head with a tail. Give the empty list an answer `v`. |
| [01:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=114) | In the second case combine the head with the result of applying the same function to the tail. The slide’s ⊕ stands for a general combining operation. |
| [02:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=151) | Imagine replacing each constructor with its interpretation. Meijer calls this respect for the list’s structure a homomorphism. |
| [03:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=187) | Compare the two cases for addition, multiplication and conjunction. Their steps differ, and each has its own empty answer. |
| [04:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=265) | Supply the operation and the base to `foldr`. Disjunction fits too, with `False` as its base. |

## Read the type and substitute · slides 11–13

| Replay | Follow Meijer’s reasoning |
| --- | --- |
| [05:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=317) | The replacement for `(:)` takes an `a` and a `b` and produces a `b`. The replacement for `[]` has type `b`. Together they define a function from `[a]` to `b`. |
| [05:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=349) | The empty case returns `v`. For `x:xs`, give the combining function `x` and the fold of `xs`. |
| [06:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=378) | Instead of unfolding recursive calls by hand, expose the list constructors and replace them in place. |
| [06:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=408) | Write `[1,2,3]` with three cons cells and an empty tail. The sum becomes `1 + (2 + (3 + 0))`. |
| [07:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=462) | The nesting survives the substitution. Meijer connects this idea to the Visitor pattern at [07:57](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=477). |
| [08:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=501) | Substitute multiplication and one. The product is also six for this particular list. |

## Change the result type · slides 14–17

| Replay | Follow Meijer’s reasoning |
| --- | --- |
| [08:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=532) | `length` returns an `Int` regardless of the element type. |
| [09:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=550) | Use `_` when the head’s value is irrelevant. Every cons contributes one. |
| [10:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=616) | The step `\_ n -> 1 + n` turns `1 : (2 : (3 : []))` into `1 + (1 + (1 + 0))`. |
| [10:56](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=656) | To reverse a nonempty list, reverse its tail and attach the original head as a singleton at the end. |
| [12:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=723) | The expression becomes `(([] ++ [3]) ++ [2]) ++ [1]`. Which part of this expression represents the answer for the tail? |
| [13:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=798) | Use `\x rest -> rest ++ [x]` with `[]`. The function receives `x` first even though it uses `[x]` on the right. |
| [13:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=818) | For append, retain `(:)` and substitute the second list for the empty tail of the first. |

**Notation check.** Near [13:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=780) the subtitle’s wording about cons is misleading. Slide 16 shows `rest ++ [x]`. On slide 17, `(++ ys) = foldr (:) ys` expresses equality of functions. Write `append xs ys = foldr (:) ys xs` as an executable definition.

## Why this abstraction matters · slides 18 and 24

| Replay | Follow Meijer’s reasoning |
| --- | --- |
| [14:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=852) | Once a definition fits the pattern, it can reuse the recursion already supplied by `foldr`. |
| [14:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=880) | The exercises ask for `map` and `filter` in terms of `foldr`. |
| [14:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=899) | Meijer names fusion and the banana split rule as tools for reasoning about programs. |
| [15:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=908) | In the fusion example, one fold builds a list that another consumes. Combining their actions can remove that intermediate list. |
| [15:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4#t=938) | He repeats the challenge to derive both functions and closes the lesson. |

The [worked exercises](exercises.md) go beyond the recording with the fusion conditions, a paired fold, a strictness counterexample and a compiler check.
