# Chapter 5, Part 2 · Transcript guide

[Lesson](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4) · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%205%20-%20Recursive%20Functions%20Part%202.srt) · [Chapter slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter5.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/013)

This time-indexed paraphrase follows Erik Meijer’s lecture. The [2014 file](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%205%20-%20Recursive%20Functions%20Part%202.srt) and the pinned TU Delft subtitles have 186 matching intervals from 00:01.480 to 11:45.170. The replay links use whole seconds. The [YouTube Ask discussion](questions.md#youtube-ask-follow-ups) is separate from the transcript.

## Why the pivot helps

| Replay | Slide | What to follow |
| --- | --- | --- |
| [00:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=1) | 16 | Meijer returns to the recursion lesson and previews the exercises. |
| [00:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=24) | 16 | Revisit the [earlier sorting example](../002/README.md#the-missing-equals-sign) with the tools from Chapters 3 and 4. |
| [00:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=44) | 16 | Break the sorting problem into two smaller problems whose results are easy to join. |
| [01:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=64) | 16 | The empty list needs no further work. |
| [01:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=83) | 16 | Set aside the head. Put every tail value less than or equal to it on one side and every greater value on the other. |
| [01:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=111) | 16 | Meijer contrasts this list-based explanation with swapping values inside an array. |
| [02:15](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=135) | 17 | Match the two rules to the equations. The empty pattern returns `[]`. The nonempty pattern exposes the head and tail. |
| [02:34](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=154) | 17 | Each comprehension takes its candidates from the same tail. Only its guard changes. |
| [02:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=174) | 17 | Recursively sort both lists. Insert the singleton pivot between them using `(++)`. |

## Walk the tree

| Replay | Slide | What to follow |
| --- | --- | --- |
| [03:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=201) | 18 | The slide abbreviates `qsort` to `q`. |
| [03:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=211) | 18 | Choose three from `[3,2,4,1,5]`. |
| [03:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=227) | 18 | The two recursive arguments are `[2,1]` and `[4,5]`. The initial split leaves the first list out of order. |
| [04:02](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=242) | 18 | Two separates `[1]` from `[]`. |
| [04:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=263) | 18 | Four separates `[]` from `[5]`. |
| [04:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=287) | 18 | Empty lists already have answers. |
| [04:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=294) | 18 | Meijer invites us to verify a singleton. The definition still sorts the two empty parts. |
| [05:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=311) | 18 | Join `[1,2]`, `[3]` and `[4,5]` to read the ordered list. |

## Replication, indexing and membership

| Replay | Slide | What to follow |
| --- | --- | --- |
| [05:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=333) | 20 | Meijer selects three exercises. Slide 19’s conjunction and concatenation are in our [Part 1 worksheet](../012/exercises.md). |
| [05:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=346) | 20 | The function receives a count and a value and produces a list of copies. |
| [06:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=374) | 20 | The count supplies the recursive structure. The copied value is unchanged. |
| [06:32](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=392) | 20 | Zero copies give `[]`. |
| [06:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=402) | 20 | Prepend one copy to the result for the smaller count. |
| [07:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=436) | 20 | Indexing makes the cost of sequential access visible. |
| [07:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=472) | 20 | Both the list and the integer can get smaller. |
| [08:09](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=489) | 20 | The zeroth element of a nonempty list is its head. |
| [08:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=513) | 20 | An empty list has no element to return. At 08:49 Meijer discusses this as an error. |
| [09:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=551) | 20 | Discard the head and decrease the index. |
| [09:37](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=577) | 20 | For membership, decide whether a value occurs anywhere in the list. |
| [10:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=611) | 20 | Searching an empty list gives `False`. |
| [10:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=623) | 20 | Compare the sought value with the head. Return `True` on a match, otherwise search the tail. |
| [10:43](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=643) | 20 | The equality operation explains the `Eq a` constraint in the signature. |
| [11:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4#t=676) | 20 | Meijer closes with a reminder to practise the remaining exercises. |

Slide 20 supplies the signatures. The [working definitions](RecursiveLists.hs) reconstruct the spoken solutions and make the boundary conditions explicit. Slides 21–22 supply [additional sorting practice](exercises.md#optional-chapter-practice) beyond the three worked examples in the video.
