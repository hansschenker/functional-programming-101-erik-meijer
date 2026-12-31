# 010 · Transcript guide · List Comprehensions, Part 1

[Lesson](README.md) · [Watch the recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4) · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%204%20-%20List%20Comprehensions%20Part%201.srt) · [Chapter slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter4.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/010)

This is our time-indexed paraphrase of Erik Meijer’s lecture. The [2014 subtitles](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%204%20-%20List%20Comprehensions%20Part%201.srt) and the pinned TU Delft file share all 212 cue intervals. The last cue ends at 13:14.309. The links below open the 720p recording at whole seconds.

## From sets to sequences

| Replay | Slide | What to listen for |
| --- | --- | --- |
| [00:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=1) | 1 | Meijer introduces comprehensions as a way to express computations over collections. |
| [00:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=31) | 1 | Different loop constructs address the recurring task of visiting items. |
| [00:56](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=56) | 1 | Mathematical sets suggest a notation for specifying the values we want. |
| [01:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=71) | 1 | Removing duplicates requires a way to recognize equal values. Arbitrary functions have no general computable equality test. |
| [01:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=107) | 1 | A nonempty list exposes its first element and the rest. Traversal works without comparing elements. |
| [02:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=179) | 2 | Squaring each member of the set from one to five gives five distinct squares. |
| [03:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=235) | 3 | Translate the example to `[x^2 | x <- [1..5]]`. The result is an ordered list. |

## Multiple generators

| Replay | Slide | What to listen for |
| --- | --- | --- |
| [04:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=267) | 4 | The generator introduces a variable and specifies its source. |
| [04:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=299) | 4 | For each of three choices of `x`, choose each of two values of `y`. |
| [05:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=331) | 5 | The later generator works like the inner loop. It completes one row before the outer value changes. |
| [05:41](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=341) | 5–6 | Swap the clauses while keeping the pair expression `(x,y)` fixed. |
| [06:15](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=375) | 6 | The new output starts `(1,4),(2,4),(3,4)`. |
| [06:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=382) | 6 | Meijer connects the idea to comprehension syntax across languages. |
| [06:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=402) | 6 | Listen for LINQ, followed by SQL at 06:49. Our [comparison](README.md#one-idea-across-languages) tests the boundaries of the analogy. |

## Dependencies and flattening

| Replay | Slide | What to listen for |
| --- | --- | --- |
| [07:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=449) | 7 | A later generator may use a variable bound earlier in the same comprehension. |
| [07:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=464) | 7 | The second range begins at the current `x`. Its lower bound changes each time. |
| [07:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=479) | 7 | With `x = 1` the first row has three pairs. |
| [08:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=496) | 7 | With `x = 2` the first available `y` is now two. The final row gives just `(3,3)`. |
| [09:02](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=542) | 8 | The input to `concat` is a list whose elements are themselves lists. |
| [09:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=554) | 8 | Bind each row to `xs`, then each element of that row to `x`. Return `x`. |
| [09:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=582) | 8 | Three rows of lengths three, two and one give the flat sequence `[1,2,3,4,5,6]`. |

## Guards and the final example

| Replay | Slide | What to listen for |
| --- | --- | --- |
| [10:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=604) | 9 | A predicate can reject the current choice. |
| [10:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=622) | 9 | Apply `even` to the numbers one through ten. The surviving list starts at two. |
| [10:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=646) | 9 | Meijer gives the Haskell name “guard” and relates it to `where` in query syntax. |
| [11:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=663) | 10 | Generate candidate divisors from one through the positive input. |
| [11:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=682) | 10 | A zero remainder keeps a candidate. For 15 the result is `[1,3,5,15]`. |
| [11:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=702) | 11 | Turn the list of factors into a Boolean by comparing it with `[1,n]`. |
| [12:02](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=722) | 11 | Contrast 15, whose second factor is three, with seven, which has exactly two factors. |
| [12:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=748) | 12 | Use the new predicate as a guard over an inclusive range starting at two. |
| [12:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=771) | 12 | The list through 40 has twelve elements. The lecture uses this example for clarity and acknowledges its computational cost. |

The duplicate-value experiment, guard comparison and exercises are study additions. [Part 2](../011/README.md) starts with `zip` on slide 13.
