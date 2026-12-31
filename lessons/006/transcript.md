# 006 · Transcript guide · Types and Classes, Part 2

[Lesson](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4) · [2015 subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%202%20-%20Types%20and%20Classes%20Part%202.srt) · [Earlier captions](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Types%20and%20Classes%20Part%202.srt) · [Slide deck](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter2.pdf) · [Hutton map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/006)

The original TU Delft captions use *Chapter 6*. The 2015 source uses *Chapter 2*. All 199 corresponding cues match in time, ending at 13:09.510. This is our timestamped paraphrase of the 2015 subtitles. The notation follows slides 11–18. Slide 19 begins Part 3.

| Replay | Slide | Topic | What to listen for |
| --- | --- | --- | --- |
| [00:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=10) | Opening | Function types | This part examines the types of functions. |
| [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=18) | Opening | Why this matters | Meijer asks beginners to practise the connection between functions, values and types because it recurs throughout the course. |
| [00:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=50) | 11 | Mapping values | Input and output each have a type. |
| [01:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=61) | 11 | Boolean negation | `not :: Bool -> Bool` gives a Boolean for a Boolean. |
| [01:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=73) | 11 | Recognising a digit | `isDigit :: Char -> Bool` decides whether a character is one of the decimal digits 0–9. |
| [01:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=98) | 11 | Domain and output | Read `t1 -> t2` by saying which type goes in and which type comes out. |
| [02:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=127) | 12 | Type the arrow | In a Haskell source file the keyboard spelling of the arrow is `->`. |
| [02:45](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=165) | 12 | One pair as input | `add (x,y)` receives one pair and adds its two fields. |
| [03:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=190) | 12 | A list as output | `zeroto n` builds the range `[0..n]`. |
| [03:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=219) | 13 | Functions as results | The freedom to choose the result type includes returning another function. |
| [04:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=244) | 13 | One integer at a time | The first integer supplied to `add'` produces a function that still needs one integer. |
| [04:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=276) | 13 | Functions are values | A function can be passed around just as an integer or list can. |
| [04:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=299) | 13 | Right grouping | Restore parentheses in `Int -> Int -> Int` so the result type is visible. |
| [05:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=329) | 14 | Compare two additions | The final sums agree. Only the curried form accepts an integer by itself as its first input. |
| [05:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=358) | 14 | The name Curry | The instructor connects the vocabulary and the language name to Haskell B. Curry. |
| [06:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=390) | 15 | More than two arguments | A function that takes a triple can be reformulated as three nested functions. |
| [07:02](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=422) | 15 | Stop after x, then after y | `mult x` still accepts two arguments in stages. `mult x y` accepts just one more. |
| [07:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=456) | 15 | Two directions | Read the function result on the right side of an arrow. Group the applications from the left. |
| [08:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=494) | 15 | How the rules fit | Each application gives a result to which the next argument can be supplied. |
| [08:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=510) | 16 | Why curry? | Consider what one can do before all the inputs are available. |
| [08:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=538) | 16 | Partial application | Give `add'` the value 1. The returned function increments its next input. |
| [09:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=582) | 16 | Keep a prefix | `take 5` is ready to accept a list. A shorter list is kept in full. |
| [10:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=608) | 16 | Remove a prefix | `drop 5` accepts a list and returns what follows the first five elements. |
| [10:35](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=635) | 16 | Lightweight syntax | Haskell lets us define and apply curried functions with very little punctuation. |
| [11:05](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=665) | 17 | Arrows group right | `Int -> Int -> Int -> Int` means `Int -> (Int -> (Int -> Int))`. |
| [11:45](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=705) | 18 | Applications group left | `mult x y z` means `((mult x) y) z`. |
| [12:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=734) | 18 | When to use a tuple | Curried definitions are common. A tuple is useful when the input already comes as a unit. |
| [12:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part2-video.720.mp4#t=753) | End | Practise both groupings | The closing exercise is to restore the parentheses in types and expressions until the grouping becomes familiar. |

## Read alongside the slides

- At **04:04**, listen for the change from a pair to a function result. Slide 13 writes the curried name as `add'`. The spoken names can sound identical.
- At **05:02**, it is the parentheses around the result type that can be omitted. The arrows remain.
- At **09:58**, slide 16 shows `take 5` on lists of integers. GHCi reports the more general type `[a] -> [a]`.
- At **12:33**, pause and try the [parentheses exercise](exercises.md#put-the-parentheses-back) before replaying the two conventions.

[Try five functions in the browser](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006) · [Review questions](questions.md) · [Next part](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/007)
