# 005 · Transcript guide · Types and Classes, Part 1

[Lesson](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4) · [2015 subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%202%20-%20Types%20and%20Classes%20Part%201.srt) · [Earlier auto-captions](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Types%20and%20Classes%20Part%201.srt) · [Slide deck](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter2.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/005)

TU Delft’s earlier file says *Chapter 6*. The 2015 file says *Chapter 2*. All 204 corresponding cues start and end at identical times, from 00:01.810 to 13:15.690. The wording differs. This guide paraphrases the 2015 subtitles and uses slides 1–10 for the Haskell notation. Times open the corresponding point in the recording.

| Replay | Slide | Listen for | Study note |
| --- | --- | --- | --- |
| [00:06](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=6) | 1 | Types and classes | The title covers a sequence of lectures. This first part ends after tuples. |
| [00:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=31) | Opening | Food groups | Food categories suggest a question for programming. Which values have properties in common? |
| [01:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=87) | 2 | A type names related values | Use a type to name a family of values. |
| [01:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=110) | 2 | The two Boolean answers | Start with the two ordinary Boolean results, `False` and `True`. |
| [02:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=124) | 2 | What bottom means | A computation can run forever. Meijer sets this possibility aside for the elementary examples. |
| [02:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=160) | 3 | A type error | `1 + False` supplies incompatible arguments to numeric addition in the standard environment. |
| [03:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=213) | 3 | When errors are caught | Static checking can reject the expression before execution. The discussion contrasts the time at which other languages detect errors. |
| [04:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=248) | 4 | Type notation | Read `e :: t` as a statement about the kind of value an expression can produce. Different languages write that statement differently. |
| [04:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=291) | 4 | Type inference | The compiler uses the surrounding definitions and the parts of the expression to find its type. An expression can parse and still fail this check. |
| [05:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=333) | 5 | Why check early? | Meijer explains his preference for catching mistakes before running the code. |
| [05:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=355) | 5 | Inspect an expression in GHCi | Enter `not False` to request a result. Add `:type` to ask for its type. |
| [06:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=391) | 5 | Compare the result with its type | The value `True` agrees with the inferred type `Bool`. At 06:45 the lecturer calls this agreement type soundness. |
| [07:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=423) | 6 | Basic types | Start with flags and characters. Single and double quotes matter. |
| [07:32](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=452) | 6 | Strings and characters | `String` is another name for `[Char]`. |
| [08:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=483) | 6 | Int and Integer | Use 500 factorial to expose the limits of fixed-width arithmetic. |
| [08:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=509) | 6 | Float | Floating-point values introduce a different precision question. |
| [08:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=516) | 7 | List types | The brackets in the value mirror the brackets in the type. All elements share one type. |
| [09:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=541) | 7 | A list of flags | The element has type `Bool`. The entire list has type `[Bool]`. |
| [09:47](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=587) | 7 | The general form | A list of characters is a string. Replace the element type with a variable to obtain `[t]`. |
| [10:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=607) | 8 | Length is independent of type | Two flags and three flags can both inhabit `[Bool]`. |
| [10:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=631) | 8 | Nested lists | The two inner character lists have different lengths and the same type. |
| [10:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=654) | 9 | Tuple types | Read a pair of flags position by position. Its type records both components. |
| [11:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=689) | 9 | Mixed positions | The middle component of a Boolean, character, Boolean triple has its own type. |
| [12:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=720) | 10 | Tuple size | Adding a third position to a pair changes its type. |
| [12:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=745) | 10 | Nested tuples | A pair can contain a character and another pair. Count only the outer positions first. |
| [12:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=759) | 10 | A tuple containing a list | A Boolean and a character list make a pair of type `(Bool,[Char])`. |
| [12:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=775) | End | Next topic | Part 2 will focus on functions. Slide 11 begins that material. |

## Three places to pause

- **04:51** · Try `:type 1 + False`. The example on slide 3 has legal syntax. The compiler cannot assign it a valid type in the standard environment. This qualifies the spoken shorthand about well-formed expressions.
- **09:38 and 10:20** · The captions omit the list brackets in two places. Slides 7–8 show `[Bool]`. Ask GHCi for `:type [False, True]` and compare it with `:type False`.
- **12:55** · The closing example is a pair. Give its second component a longer string. Does the type of the whole pair change?

[Answers and Ask follow-ups](questions.md) · [Exercise slide 25](exercises.md) · [Part 2](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006)
