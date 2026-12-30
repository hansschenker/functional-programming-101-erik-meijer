# 002 · Reconstructed transcript

[Course index](../../README.md) · [Lesson notes](README.md) · [Review questions](questions.md) · [Video](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&list=PLV2NoRZ9uxVg&index=3)

**Erik Meijer · FP101x · Chapter 0, Introduction, Part 2**

The supplied captions mix English and Dutch and misidentify several names. This reading version paraphrases the talk in English. It keeps the ten section markers from the upload, with names and technical terms checked against the [TU Delft subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%200%20-%20Introduction%20Part%202.srt) and [Chapter 0 slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter0.pdf). Select a time to replay the passage. The links are approximate, and the final entry uses the course subtitles where the supplied captions break off.

## 1 · Introduction

[00:01](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=1s) Meijer welcomes the class back to FP101x. In this part of the introduction he looks at the origins of functional programming before showing a complete Haskell example.

## 2 · History of Functional Programming

[00:16](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=16s) Looking at Java and JavaScript, it is easy to assume that their functional features are recent. Many of the ideas were developed decades before those languages appeared.

[00:34](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=34s) In the 1930s Alonzo Church developed the lambda calculus while investigating the foundations of mathematics. The theory gave programmers a way to think about defining functions and applying them to arguments.

[01:06](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=66s) Meijer points to the central role of functions in JavaScript. In that sense, he suggests, the lambda calculus helps power the web.

[01:22](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=82s) Java 8 and C++ provide other examples of languages that adopted lambda expressions.

## 3 · Lisp

[01:47](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=107s) In the 1950s John McCarthy developed Lisp. Meijer introduces it as an early functional language and draws attention to its mixture of ideas.

[02:05](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=125s) Lisp drew on the lambda calculus while retaining assignment. A programmer could use functional expressions and also change the value of a variable.

[02:28](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=148s) Peter Landin's ISWIM followed in the 1960s. Its name expands to “If You See What I Mean.”

[02:44](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=164s) Meijer uses ISWIM to illustrate computing with pure functions, without assigning new values to variables. The [historical note](README.md#two-historical-details) distinguishes this part of ISWIM from the broader design.

## 4 · Functional Programming

[02:53](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=173s) John Backus, one of the designers of Fortran, later developed a language called FP. Its name stands for functional programming.

[03:16](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=196s) FP emphasized higher-order functions. Backus wanted a way to build programs that also made it easier to reason about whether they were correct.

## 5 · ML

[03:42](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=222s) Robin Milner and his collaborators developed ML in the 1970s. Like Lisp, it offered a combination of functional and imperative features.

[03:59](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=239s) ML began as a way to write scripts for constructing mathematical proofs. Many proof steps followed familiar patterns, so a program could perform those repetitive steps.

[04:32](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=272s) Type inference meant that a programmer could write a function and let the compiler work out its type.

[04:40](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=280s) Polymorphism allowed one definition to work at different types. For a list of elements of type T, the element type might be an integer, a string or even a list.

[05:04](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=304s) Meijer remarks on how long it took ideas familiar to researchers to become commonplace in mainstream languages.

## 6 · David Turner

[05:21](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=321s) David Turner's work in the 1970s and 1980s led from SASL to KRC and then to Miranda. Meijer introduces lazy evaluation here and leaves the detailed comparison with strict evaluation for later.

[05:51](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=351s) Haskell also uses lazy evaluation. Meijer traces much of its design back to Turner's work.

[06:08](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=368s) Meijer recalls that SASL was the first functional language he learned as a computer science student in the 1980s. That experience helps explain his affection for the language.

[06:26](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=386s) He describes SASL as an ancestor of Haskell and hopes to return to it later in the course.

## 7 · History of Haskell

[06:34](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=394s) Around 1987, researchers began work on Haskell as a shared language for experiments in functional programming.

[06:51](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=411s) Imagine trying out a new type system. Building a parser and the rest of a language implementation first would take considerable effort. A common language lets researchers concentrate on their particular experiment.

[07:16](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=436s) Researchers used Haskell for many such experiments. It also became useful in its own right and serves as the teaching language for FP101x.

## 8 · Haskell 98

[07:45](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=465s) Meijer draws attention to the publication of the Haskell 98 report in 2003. The [publication note](README.md#two-historical-details) explains which edition appeared that year.

[07:53](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=473s) A language used for research acquires experimental features. People building and maintaining software need a consistent set of features they can rely on.

[08:24](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=504s) Haskell continued to evolve. The course chooses Haskell 98 as its common subset.

[08:33](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=513s) GHC supports extensions beyond that subset. Meijer leaves them outside the scope of this introduction.

## 9 · Haskell Platform

[08:58](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=538s) Meijer points students to the course website for software and alternative ways of completing the exercises.

[09:13](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=553s) At the time of the recording, the Haskell Platform brought an implementation and standard libraries together for Windows, Mac and Linux.

[09:30](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=570s) He describes Haskell's use in industry and its influence on the design of other languages.

## 10 · Haskell Program

[09:52](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=592s) The closing program illustrates how much of a sorting algorithm can be expressed in a few lines of Haskell. Meijer walks through quicksort.

[10:15](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=615s) Start with the empty list. It is already in order, so sorting it gives the empty list back.

[10:33](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=633s) For a nonempty list, the pattern `x:xs` separates the first element `x` from the remaining elements `xs`. The first element becomes the pivot.

[10:40](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=640s) Form two lists from the remaining elements. Meijer describes smaller and larger values. **Slide 17 clarifies the equality case.** Values equal to the pivot join the smaller values in `ys`. Only values strictly greater go into `zs`.

[10:56](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=656s) Sort both smaller lists by applying the same function recursively.

[11:15](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=675s) Join the sorted left list, a one-element list containing the pivot, and the sorted right list. The result is in ascending order.

[11:29](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=689s) Meijer points out what the short program illustrates. It exposes the recursive structure of quicksort and builds new lists along the way.

[11:44](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=704s) An in-place implementation can rearrange values in one array instead of creating two new lists for each partition. The two versions have different storage costs.

[12:05](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=725s) Start with the version that makes the design easy to understand. If efficiency warrants it, revisit the implementation and decide where changing state would help.

[12:13](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=733s) Meijer closes the first lecture. The official subtitles continue beyond the supplied excerpt with a reminder about the exercises and a farewell until the next lecture.

---

[Compare the two partition rules](README.md#the-missing-equals-sign) · [Check your understanding](questions.md)
