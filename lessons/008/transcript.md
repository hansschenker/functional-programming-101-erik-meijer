# 008 · Transcript guide · Defining Functions, Part 1

[Lesson](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4) · [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%203%20-%20Defining%20Functions%20Part%201.srt) · [Slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter3.pdf) · [Hutton §§4.2–4.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/008)

This time-indexed paraphrase follows Erik Meijer’s TU Delft lecture. The [2014 subtitle file](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%203%20-%20Defining%20Functions%20Part%201.srt) and [2015 course entry](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/README.md#L23) both use Chapter 3, Part 1. The two subtitle tracks have the same 218 cue intervals, ending at 13:40.550. Code notation follows the slides.

## Conditional expressions · slides 1–3

| Replay | Follow the argument |
| --- | --- |
| [00:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=11) | The lesson asks how to define functions in Haskell. |
| [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=18) | Coming back to a familiar town after years away can be disorienting. Small changes are easier to miss than large ones. |
| [01:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=64) | Familiar-looking syntax can have a different meaning in Haskell. Pay attention to what an expression returns. |
| [02:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=121) | A conditional can choose between two possible values. In Haskell the written form is `if … then … else …`. |
| [02:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=166) | Absolute value gives a first example. Slide 2 uses `n >= 0`, leaving zero and positive inputs unchanged and negating negative inputs. |
| [03:20](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=200) | A branch can contain another conditional. Use the outer test to decide whether a number is negative, then separate zero from positive numbers. |
| [03:52](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=232) | Each conditional includes both branches, so it is clear which alternative belongs to which test. |

## Guarded equations · slides 4–5

| Replay | Follow the argument |
| --- | --- |
| [04:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=244) | When a definition opens with a conditional, the alternatives can often be read more easily as a sequence of guards. |
| [04:32](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=272) | Put the function and argument on the left and give each condition its own right-hand side. |
| [04:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=284) | `otherwise` is defined as `True`. It succeeds whenever matching reaches it. |
| [05:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=313) | The guards separate the two absolute-value cases visually. |
| [05:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=340) | For `signum`, read the guards in order. A negative input yields `-1`, zero yields `0`, and a positive input reaches `1`. |

## Boolean patterns · slides 6–9

| Replay | Follow the argument |
| --- | --- |
| [06:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=378) | Patterns can appear directly in a function’s argument positions. |
| [06:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=408) | Define negation with one equation for `False` and another for `True`. |
| [07:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=430) | Give conjunction a row for each pair of Boolean values. The function takes two Booleans and returns one. |
| [07:35](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=455) | Only one row is true. Keep that specific row, then use one fallback for every other pair. |
| [08:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=487) | The wildcard `_` accepts an argument without binding a name. |
| [08:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=504) | Meijer raises the question of how much matching must evaluate. [Test the compact and full versions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) with an undefined second argument. |
| [09:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=545) | With `True` on the left, return the other argument. With `False` on the left, return `False` immediately. |
| [09:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=598) | Equation order matters. In each equation the argument patterns are matched left to right. Guards can also help select a result. |
| [10:37](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=637) | A variable cannot be bound twice in the same left-hand side. To test equality, use distinct names and an explicit comparison. |

**Study note on [08:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=504).** In `andCompact True True = True`, a left-hand `False` rules out that equation immediately. The wildcard fallback can then return `False` without inspecting the right argument. The complete four-row version still needs to distinguish its two `False` rows. The [worksheet](DefiningFunctions.hs) checks the distinction.

## List patterns · slides 10–12

| Replay | Follow the argument |
| --- | --- |
| [10:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=655) | Square brackets abbreviate a chain of cons constructors ending in `[]`. For example, `[1,2]` means `1 : (2 : [])`. |
| [11:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=684) | To name the first value, match `(x:_)`. To name the remaining list, match `(_:xs)`. |
| [12:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=721) | `tail` returns a list of the same element type. `head` returns a single element. |
| [12:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=744) | Both functions are partial on lists because their nonempty patterns leave `[]` uncovered. |
| [12:46](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=766) | A cons pattern requires a first cell. The empty constructor cannot match it. |
| [13:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=793) | Application binds more tightly than `(:)`. Use parentheses to make the whole cons pattern one function argument. |
| [13:34](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4#t=814) | End of Part 1. [Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/009) begins with lambda expressions. |

The [worked exercises](exercises.md) use the relevant problems from slides 21–22 and Hutton §4.8. They extend the recording with executable comparisons.
