# 004 · First Steps, Part 2 · Transcript guide

[Course index](../../README.md) · [Lesson notes](README.md) · [Questions](questions.md) · [TU Delft recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4) · [Original SRT](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%201%20-%20First%20Steps%20Part%202.srt)

**Erik Meijer · TU Delft FP101x · Chapter 1, Part 2**

This guide paraphrases the 196 cues in the TU Delft subtitles. The [slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) supply the code and punctuation. The replay links point to seconds in the original MP4. Seeking depends on your player.

## From expressions to scripts

[00:00](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=0) In Part 1 we typed individual expressions. Meijer now shows how to keep several definitions together and load them into GHCi.

[00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=18) He calls the short programs used in class *scripts*. He also uses the word *program* himself.

[00:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=44) A script is a text file containing definitions. The usual `.hs` suffix makes it easy to recognize the source file.

[01:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=104) Keep an editor open beside GHCi. Change a definition in the editor, save it and try an expression in the interpreter. Meijer describes this as the course’s everyday workflow.

## Your first two definitions

[02:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=153) Save `test.hs`. The first definition adds a number to itself. The second applies that first function twice. Slide 14 supplies the intact lines missing from the pasted Ask material.

```haskell
double x = x + x
quadruple x = double (double x)
```

[02:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=169) Start GHCi with `test.hs`. The functions defined in the file are available alongside the standard Prelude.

[03:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=192) `quadruple 10` gives `40`. The inner call doubles ten and the outer call doubles twenty.

[03:21](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=201) The slide combines the new function with a familiar one. In `take (double 2) [1,2,3,4,5,6]`, the count is four, so the result is `[1,2,3,4]`.

## Edit and reload

[03:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=219) With the interpreter still running, return to the editor and add definitions for factorial and average.

[04:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=241) The range `[1..n]` supplies the numbers for `product`. Meijer uses this to express factorial in a single line.

[04:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=265) To calculate an integer average, divide the sum of the elements by their count. His aim here is to practise working with GHCi.

[04:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=291) Backticks let a function appear between two arguments. The expressions ``x `f` y`` and `f x y` describe the same function call. Slide 16 uses this notation with `div`.

[05:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=331) Enter `:reload` to bring the new definitions into the current session. Slide 17 shows `factorial 10` giving `3628800` and `average [1,2,3,4,5]` giving `3`.

[05:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=349) Repeat this cycle each time you change the script. Save the edit, reload and try the expression.

## Reading names and indentation

[06:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=363) For the ordinary function and parameter names in this chapter, begin with a lowercase letter.

[06:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=386) A prime can distinguish related names such as `x`, `x'` and `x''`.

[06:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=402) Meijer introduces the uppercase convention for named types. The [lesson notes](README.md#names-carry-clues) also distinguish type variables and constructors.

[07:10](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=430) He compares the trailing `s` in a name such as `xs` with a mild form of Hungarian notation. The name hints at the shape of the value.

[07:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=469) Two suffix letters, as in `xss`, often indicate a list of lists. Short names are common for these parameters.

[08:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=497) Whitespace matters. Slide 19 shows three arrangements of the same definitions. For a group of peers, align the names at the same starting column.

[09:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=566) Slide 20 has an outer group containing `a` and `d`. The `where` attached to `a` holds a second group containing `b` and `c`.

[09:44](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=584) Explicit braces and separators can express the same grouping. The layout rule lets a reader see the two groups in the indentation.

## Commands and exercises

[10:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=614) Meijer reviews how the interpreter can help with exercises throughout the course.

[10:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=636) Use `:reload` after editing the current script. Use `:load` to choose a file.

[10:45](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=645) Use `:edit` with a filename or let GHCi select the current file.

[10:56](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=656) Meijer often asks GHCi to infer a type with `:type` and then brings that information back to the editor.

[11:11](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=671) `:?` lists the commands. At [11:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=683) he jokes about keeping the interpreter open for the whole course before mentioning `:quit`.

[11:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=699) The course teaches functional programming broadly. This particular chapter gives practice with the Haskell interpreter, so its exercises use GHCi.

[12:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=745) Meijer closes the lesson.

---

**After watching.** Slides 22–23 contain [five exercises](exercises.md). The worked answers are separate from the talk. For the book’s explanation of scripts, names and layout, see [Hutton §2.5](https://netxpert.ch/functional-programming-101-erik-meijer/#book/004).
