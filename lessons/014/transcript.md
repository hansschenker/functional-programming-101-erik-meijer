# 014 · Transcript guide

[Lesson notes](README.md) · [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4) · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Higher%20order%20functions%20Part%201.srt) · [Chapter slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/014)

This is a time-indexed paraphrase of Meijer’s lecture. The slides supply the Haskell notation. The [earlier Chapter 2 subtitles](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%202%20-%20High%20order%20functions%20Part%201.srt) and the Chapter 6 file above share the same 177 timing intervals, ending at 11:07.420.

## Passing functions · slides 1–3

| Replay | Follow the argument |
| --- | --- |
| [00:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=14) | After a joke about the camera and a reference to bananas, lenses, barbed wire and envelopes, Meijer introduces higher-order functions. |
| [00:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=59) | A function can receive another function, return a function, or do both. |
| [01:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=72) | Start with `twice f x = f (f x)`. Read `::` as “has type”. |
| [01:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=90) | Suppose `x` has type `a`. The result of the inner call must fit the outer call to the same `f`. This gives `f :: a -> a`. |
| [02:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=141) | Read `(a -> a) -> a -> a` from the right. Keep the first parentheses so the whole function is the first argument. |
| [02:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=173) | Factor a repeated programming pattern into a function. Each caller supplies the part that changes. |
| [03:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=211) | Lazy evaluation lets a function decide how much of its input it needs. This can avoid evaluating an argument prematurely. |
| [03:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=233) | A collection of operations that combine functions can give programmers a vocabulary for expressing problems in a particular domain. |
| [04:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=256) | A property proved for the shared pattern can apply to many different choices of function. |

## Transforming each value · slides 4–5

| Replay | Follow the argument |
| --- | --- |
| [05:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=301) | `map :: (a -> b) -> [a] -> [b]`. A function capable of producing one `b` from an `a` gives us a way to transform the elements. |
| [05:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=353) | `(+1)` is a section. Applying it at each position of `[1,3,5,7]` gives `[2,4,6,8]`. |
| [06:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=387) | In `[f x \| x <- xs]`, the generator supplies each `x` and the expression to the left of the bar supplies its result. |
| [07:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=421) | A recursive definition exposes the cases needed in a proof. Compare it later with the definition of `filter`. |
| [07:35](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=455) | The empty list maps to the empty list. For a nonempty list, attach `f x` to the result of mapping the tail. |

## Selecting values · slides 6–7

| Replay | Follow the argument |
| --- | --- |
| [08:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=498) | `filter :: (a -> Bool) -> [a] -> [a]`. A predicate answers a yes-or-no question about each input. |
| [08:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=519) | `filter even [1..10]` keeps `[2,4,6,8,10]`. |
| [08:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=534) | The comprehension `[x \| x <- xs, p x]` returns the original `x` when its guard succeeds. |
| [09:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=561) | The empty case again returns `[]`. Split a nonempty list into `x` and `xs`. |
| [09:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=592) | If `p x` holds, attach `x` to the filtered tail. Otherwise return just the filtered tail. Either way, keep considering later elements. |
| [10:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4#t=628) | Both functions use the same two list cases and the recursive result for the tail. Meijer leaves the common abstraction, a fold, for [Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015). |

The [questions](questions.md) and [worked exercises](exercises.md) extend the video with a weather API, laws, counterexamples and an induction proof.
