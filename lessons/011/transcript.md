# 011 · Transcript guide · List Comprehensions, Part 2

[Lesson notes](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4) · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%204%20-%20List%20Comprehensions%20Part%202.srt) · [Chapter slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter4.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/011)

This is our time-indexed paraphrase of Erik Meijer’s lecture. All 146 cue intervals in the [earlier subtitles](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%204%20-%20List%20Comprehensions%20Part%202.srt) line up with the pinned 2015 file. The last cue ends at 09:10.960. Replay links use whole seconds in the 720p recording.

## Which elements meet?

| Replay | Slide | What to follow |
| --- | --- | --- |
| [00:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=1) | 13 | Meijer introduces the second part with a way of combining lists. |
| [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=18) | 13 | Read the two input types separately. The output list contains one pair type. |
| [00:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=44) | 13 | Match three letters with four numbers. Watch for the one number that has no letter. |
| [01:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=70) | 13 | Meijer considers taking a single pair of lists. GHCi’s `uncurry zip` lets you try that calling convention. |
| [01:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=90) | 14 | Start from the desired result. Neighboring pairs overlap by one element. |
| [02:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=144) | 14 | Place the tail alongside the original list. Its first element is the original list’s second element. |
| [02:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=167) | 14 | The corrected trace begins with `(1,2)`, continues with `(2,3)` and ends with `(3,4)`. |

## What can a pair tell us?

| Replay | Slide | What to follow |
| --- | --- | --- |
| [03:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=191) | 15 | The generator gives each pair names. Compare them and combine the Booleans using `and`. |
| [03:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=229) | 15 | All three comparisons on `[1,2,3,4]` succeed. The slide uses `<=`, so equal neighbors also pass. |
| [04:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=245) | 15 | The pair `(3,2)` settles the question on `[1,3,2,4]`. |
| [04:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=262) | 16 | Switch from neighbors to labels. Haskell lists support `!!`, but reaching index `i` requires walking past the preceding cells. |
| [05:09](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=309) | 16 | The slide labels a finite list using zero through `length xs - 1`. |
| [05:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=320) | 16 | Successive indices can also be generated as needed. Only the part used by `zip` matters. |
| [05:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=344) | 16 | Locate the zeroes in `[1,0,0,1,0,1,1,0]`. The result is `[1,2,4,7]`. |
| [06:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=365) | 16 | Keep the two steps in order. Attach positions to all values, then select matching positions. |

## What changes for a string?

| Replay | Slide | What to follow |
| --- | --- | --- |
| [06:19](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=379) | 17 | Read `"abc"` as `['a','b','c']`. The usual list functions still apply. |
| [06:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=418) | 18 | The subtitle drops the last letter. The slide uses `length "abcde"`, which gives `5`. For `"abcd"` the answer is `4`. |
| [07:09](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=429) | 18 | Try `take 3 "abcde"` and then repeat the opening `zip` example with a string. |
| [07:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=469) | 17–18 | Relate the string literal to the list built one character at a time using `(:)` and `[]`. |
| [08:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=488) | 19 | Select characters satisfying `isLower`, then take the length. |
| [08:34](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=514) | 19 | Of the seven letters in `"Haskell"`, the uppercase initial is the only one excluded. |
| [08:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4#t=529) | 19 | Meijer closes the lecture and points to practice. |

The [remaining slides](exercises.md) offer three chapter exercises. The worked solutions, tests with `undefined` and comparison using `"Zürich"` are study additions.
