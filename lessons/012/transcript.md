# Haskell Chapter 5 – Recursive Functions Part 1 · Transcript guide

[Lesson](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4) · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%205%20-%20Recursive%20Functions%20Part%201.srt) · [Chapter slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter5.pdf) · [Hutton reading guide](https://netxpert.ch/functional-programming-101-erik-meijer/#book/012)

This guide paraphrases Erik Meijer’s lecture in playback order. All 214 intervals in the [earlier subtitles](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%205%20-%20Recursive%20Functions%20Part%201.srt) match the pinned TU Delft file. The final cue ends at 13:28.610. Replay links use whole seconds.

## Trays, pending work and tail calls

| Replay | Slide | What to watch for |
| --- | --- | --- |
| [00:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=10) | 1 | A banana goes onto a tray each time its handling is postponed. Ask what the program would have to remember. |
| [01:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=65) | 1 | With one unfinished task per call, the stack of trays keeps growing. |
| [01:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=77) | 1 | Finishing one task before moving to the next allows the same tray to be reused. |
| [01:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=98) | 1 | Meijer names the optimization *tail call elimination*. |
| [02:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=123) | 1 | He connects recursive definitions to control structures. The [accumulator example](README.md#what-the-next-call-carries) adds the separate question of when arithmetic is evaluated. |

## Two ways to describe factorial

| Replay | Slide | What to watch for |
| --- | --- | --- |
| [02:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=146) | 2 | Start from operations we already have. Generate the integers from one through `n` and multiply them. |
| [02:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=179) | 3 | This first example uses four, so the result is `24`. |
| [03:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=206) | 4 | Compare zero and a positive predecessor step with the empty and nonempty list cases. |
| [04:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=247) | 4 | Meijer mentions historical `n+k` patterns. Use `n-1` in the expression on the right for this example. |
| [04:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=276) | 4 | One is the multiplication identity. Multiplying by the answer for the smaller input restores the missing factor. |
| [04:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=287) | 5 | The slide now uses three. Unfold to zero, then simplify the pending multiplications to six. |
| [05:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=318) | 6 | For an unbounded negative integer, subtracting one moves away from zero. The [worksheet](RecursiveFunctions.hs) makes the input restriction explicit. |
| [06:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=365) | 7 | Meijer asks when a library operation describes the problem more clearly than explicit recursion. |
| [06:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=385) | 7 | A shared pattern of recursive calls can itself become a higher-order function. |
| [06:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=411) | 7 | The cases that define a function suggest the cases for an induction proof. |

## The recurring list pattern

| Replay | Slide | What to watch for |
| --- | --- | --- |
| [07:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=423) | 8 | Examine the `product` previously used to define factorial. |
| [07:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=443) | 8 | Split the input into the empty case and a head with a tail. |
| [07:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=466) | 8 | The empty product is one. For a nonempty list, multiply the head by the tail’s product. |
| [08:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=500) | 8 | Meijer identifies the two choices we can supply to a general function. The [derivation of foldr](README.md#fold-is-abstracted-recursion) makes this suggestion explicit. |
| [08:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=511) | 9 | The list `[2,3,4]` produces `24`. The omitted factor one has no effect. |
| [09:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=540) | 9 | The call to `product` already contains the recursion. |
| [09:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=557) | 9 | Combining range generation with multiplication suggests a direct factorial definition. This is a reasoning step, independent of compiler optimization. |
| [09:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=570) | 10–11 | Length has the same two cases. It counts the head without looking at its value. |
| [10:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=627) | 12–13 | Reverse the tail and append the old head as a singleton. Trace how `[1,2,3]` becomes `[3,2,1]`. |

## Which inputs advance?

| Replay | Slide | What to watch for |
| --- | --- | --- |
| [11:09](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=669) | 14 | Revisit [Chapter 4’s zip](../011/README.md). Two nonempty lists contribute one pair, then both tails advance. |
| [11:34](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=694) | 14 | Either empty input ends the result. The slide checks the left list first. |
| [12:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=724) | 15 | Dropping elements changes both a number and a list. |
| [12:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=740) | 15 | At zero, return the remaining list. If the list is exhausted first, return `[]`. |
| [12:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=756) | 15 | The recursive call decreases the count by one and discards the head. |
| [13:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=780) | 15 | Append keeps the right argument unchanged while following the left list. |
| [13:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4#t=804) | 15 | The recording ends. Quicksort begins on slide 16 in [Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013). |

The browser comparison of a generator, a right fold and an accumulator develops the learner’s observations. It is a study exercise. The original video and subtitles remain available above.
