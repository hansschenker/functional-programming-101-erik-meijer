# 003 · First Steps, Part 1 · Transcript guide

[Course index](../../README.md) · [Lesson notes](README.md) · [Questions](questions.md) · [TU Delft recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4) · [Original SRT](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%201%20-%20First%20Steps%20Part%201.srt)

**Erik Meijer · TU Delft FP101x · Chapter 1, Part 1**

This timestamped paraphrase follows TU Delft’s 232 subtitle cues. The [slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) supply the notation shown on screen. Use the SRT for the original wording. The timestamps point to the corresponding seconds in the TU Delft MP4. Seeking depends on the player.

## Practice and muscle memory

[00:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=1) Meijer welcomes the class back. Today’s goal is to take the first steps in Haskell.

[00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=18) He recalls watching *The Karate Kid* whenever he starts learning something unfamiliar. Daniel is impatient to learn karate. His teacher gives him repeated tasks whose purpose he cannot see yet.

[01:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=68) A programmer needs some of that repetition too. Typing and recognizing the basic forms should eventually require very little attention.

[01:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=100) Meijer repeats the wax-on, wax-off routine. He wants learners to save their attention for the problem they are trying to solve.

## GHC and GHCi

[02:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=121) The course uses the Glasgow Haskell Compiler, GHC. Meijer also mentions the playful name “Glorious Haskell Compiler.” A programmer can compile a program or work interactively, one expression at a time.

[02:40](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=160) Meijer encourages learners to use the system when working on exercises. Checking an idea with the compiler is part of programming.

[03:08](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=188) He describes the Haskell Platform available when the course was recorded. The course examples begin in a terminal.

[03:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=209) Run `ghci` and wait for the prompt. The slides show `Prelude>`.

[03:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=229) The expression `2 + 3 * 4` produces `14`. GHCi makes a convenient calculator for trying expressions.

[04:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=253) Multiplication binds more tightly than addition. Grouping `2 + 3` explicitly changes the result of `(2 + 3) * 4` to `20`. The next expression, `sqrt (3^2 + 4^2)`, produces `5.0`.

## The standard Prelude

[04:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=293) Meijer introduces the functions available in the standard Prelude. The course can do much of its early work with these.

[05:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=327) Many examples operate on lists. Later lectures will return to how to implement them.

[05:38](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=338) A list uses square brackets and commas. Applied to `[1,2,3,4,5]`, `head` returns `1` and `tail` returns `[2,3,4,5]`.

[06:07](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=367) Slide 6 requests index 2 with `[1,2,3,4,5] !! 2`. The result is `3`. Meijer explains that the first index is zero.

[06:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=396) To reach that value, the program passes the first two elements. Meijer uses the two exclamation marks as a reminder that indexing a linked list can involve a traversal.

[07:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=444) He recommends moving away from repeated indexing. Later, the course will use higher-order functions such as `map` and `filter` and patterns such as folds.

[07:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=473) With the same five-element list, `take 3` returns `[1,2,3]` and `drop 3` returns `[4,5]`. The two functions let us choose the length of the prefix.

[08:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=513) The list has length `5`. Computing `length` requires following the list to its end.

[08:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=538) Adding the five numbers with `sum` gives `15`. Multiplying them with `product` gives `120`, the factorial of five.

[09:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=561) Joining `[1,2,3]` and `[4,5]` with `++` returns the original list. Applying `reverse` to the original gives `[5,4,3,2,1]`.

[09:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=590) The immediate task is to learn the behavior of these functions. That knowledge will guide the implementations later in the course.

## Function application

[10:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=612) In the mathematical convention used in the lecture, `f(a,b) + c d` combines a function result with the product of two numbers.

[11:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=684) Meijer connects notation to frequency of use. Applying a function is so common in Haskell that the language gives it very light syntax.

[11:43](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=703) Haskell uses juxtaposition for application and an explicit multiplication sign for the product. Slide 10 reads `f a b + c * d`.

[12:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=759) Application binds more tightly than an infix operator. Slide 11 groups `f a + b` as `(f a) + b`. To supply the entire sum as the argument, use `f (a + b)`.

[13:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=792) Slide 12 compares five mathematical expressions with their Haskell forms. The [comparison table in the notes](README.md#reading-function-application) includes every row.

[13:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=822) A single application is `f x`. Two successive applications are `f x y`, grouped as `(f x) y`.

[13:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=835) When the argument of `f` is itself an application, write `f (g x)`. Meijer previews composition, which lets us name the combined function `f . g`.

[14:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=851) He leaves the final two rows for the viewer to read. The slide shows `f x (g y)` for a computed second argument and `f x * g y` for the product of two results.

[14:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=879) Part 1 ends. The next part continues Chapter 1 with Haskell scripts.

---

**Reading notes.** The spoken reference to the “second element” at [06:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=371) is clarified by the displayed index. Index 2 selects the third element. The description of the last two rows at [14:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4#t=851) comes from slide 12. The separate [YouTube Ask review](questions.md) distinguishes the supplied follow-up answers from the lecture.
