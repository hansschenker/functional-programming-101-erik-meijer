# Functional Programming 101 · Erik Meijer

A study journal for Erik Meijer’s **Functional Programming 101** at TU Delft. Lessons 001–029 follow the concepts taught through Haskell. The [original source archive](inventory/course.json) keeps the full TU Delft listing separate from our study plan.

**[Search the Haskell course](https://netxpert.ch/functional-programming-101-erik-meijer/) · [Interactive book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book) · [My progress](https://netxpert.ch/functional-programming-101-erik-meijer/#personal)**

[Haskell lectures](inventory/README.md) · [Eight-layer journal](inventory/PROGRESS.md) · [Homework index](inventory/EXERCISES.md) · [Offline copy](https://github.com/hansschenker/functional-programming-101-erik-meijer/raw/refs/heads/main/inventory/index.html)

<!-- course-summary -->

**12 chapters** · 29 Haskell lessons · 29 transcripts · 12 slide decks · 84 exercise files

**Lesson progress** · 11 complete · 1 in progress · 17 awaiting study notes

**Current lesson** · [Chapter 6 · Higher Order Functions, Part 3](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016) · **Next** · [Chapter 7 · Functional Parsers and Monads, Part 1](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/017)

<!-- /course-summary -->

**Journal progress** links to our shared work. **My progress** starts empty. Select any layer or exercise to cycle through To do, Partial and Done. Personal marks stay in this browser and can be cleared with site data. For offline search, download [index.html](inventory/index.html) and open it locally. Resource links need an internet connection.

## Video index

The [complete sequence](inventory/README.md) follows the chapter number first and the part number second. This table shows the lessons with study notes. Search for `Chapter 4 Part 2` or paste the full recording title. Use **Previous** and **Next** to move through every part, including those awaiting notes.

| Lesson notes | Chapter | Key idea | Watch and review |
| --- | --- | --- | --- |
| [001 · Introduction, Part 1](lessons/001/README.md) | 0 | Use the value of one expression as the input to another. | [Video](https://www.youtube.com/watch?v=LWUpTXqXJ_8&list=PLV2NoRZ9uxVg&index=1) · [Transcript](lessons/001/transcript.md) · [15 questions](lessons/001/questions.md) · [RxJS exercise](lessons/001/README.md#try-it-in-rxjs) |
| [002 · Introduction, Part 2](lessons/002/README.md) | 0 | Trace the history of functional programming and test quicksort with a duplicate pivot. | [Video](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&list=PLV2NoRZ9uxVg&index=3) · [Transcript](lessons/002/transcript.md) · [12 questions](lessons/002/questions.md) · [RxJS exercise](lessons/002/README.md#try-it-in-rxjs) |
| [003 · First Steps, Part 1](lessons/003/README.md) | 1 | Predict what a Haskell function receives. Try ten list operations in GHCi. | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part1-video.720.mp4) · [Transcript guide](lessons/003/transcript.md) · [18 questions](lessons/003/questions.md) · [GHCi practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/003) · [Haskell file](lessons/003/FirstSteps.hs) |
| [004 · First Steps, Part 2](lessons/004/README.md) | 1 | Edit and reload a Haskell script. Test how layout affects scope. | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4) · [Transcript guide](lessons/004/transcript.md) · [18 questions](lessons/004/questions.md) · [GHCi practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/004) · [Exercises](lessons/004/exercises.md) |
| [008 · Defining Functions, Part 1](lessons/008/README.md) | 3 | Choose between conditions, guards and patterns. Which arguments must be evaluated? | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter3-part1-video.720.mp4) · [Transcript guide](lessons/008/transcript.md) · [28 questions](lessons/008/questions.md) · [Ask follow-ups](lessons/008/questions.md#youtube-ask-follow-ups) · [Compare patterns](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/008) · [Exercises](lessons/008/exercises.md) |
| [010 · List Comprehensions, Part 1](lessons/010/README.md) | 4 | Compare generator order, dependent ranges and guards. Which choices reach the result? | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4) · [Transcript guide](lessons/010/transcript.md) · [20 questions](lessons/010/questions.md) · [Step through generators](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/010) · [Across languages](lessons/010/README.md#one-idea-across-languages) · [Exercises](lessons/010/exercises.md) |
| [011 · List Comprehensions, Part 2](lessons/011/README.md) | 4 | Pair neighbors with zip. How early can you tell a list is out of order? | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part2-video.720.mp4) · [Transcript guide](lessons/011/transcript.md) · [20 questions](lessons/011/questions.md) · [Step through zip](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/011) · [Exercises](lessons/011/exercises.md) |
| [012 · Recursive Functions, Part 1](lessons/012/README.md) | 5 | What changes at each step? Trace recursion, functional iteration and folds on the same input. | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part1-video.720.mp4) · [Transcript guide](lessons/012/transcript.md) · [20 questions](lessons/012/questions.md) · [Compare the steps](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/012) · [Exercises](lessons/012/exercises.md) |
| [013 · Recursive Functions, Part 2](lessons/013/README.md) | 5 | Split a list around its head. Compare when replication, indexing and membership can stop. | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter5-part2-video.720.mp4) · [Transcript guide](lessons/013/transcript.md) · [23 questions](lessons/013/questions.md) · [Trace quicksort](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/013) · [Exercises](lessons/013/exercises.md) |
| [014 · Higher-Order Functions, Part 1](lessons/014/README.md) | 6 | Pass functions to twice, map and filter. Which values does the predicate see? | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part1-video.720.mp4) · [Transcript guide](lessons/014/transcript.md) · [20 questions](lessons/014/questions.md) · [Compare orders](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/014) · [Exercises](lessons/014/exercises.md) |
| [015 · Higher-Order Functions, Part 2](lessons/015/README.md) | 6 | Replace list constructors with a step and a base. Trace foldr, fusion and banana split. | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part2-video.720.mp4) · [Transcript guide](lessons/015/transcript.md) · [20 questions](lessons/015/questions.md) · [Trace a fold](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/015) · [Exercises](lessons/015/exercises.md) |
| [016 · Higher-Order Functions, Part 3](lessons/016/README.md) | 6 | Function composition · Do not fear the algebra. How do two functions become one? | [Video](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4) · [Transcript guide](lessons/016/transcript.md) · [24 questions](lessons/016/questions.md) · [Compose and swap](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/016) · [Exercises](lessons/016/exercises.md) |

Looking for **Haskell Chapter 2 - High order functions**? In the 2015 inventory the earlier titles correspond to [014 · Part 1](lessons/014/README.md), [015 · Part 2](lessons/015/README.md) and [016 · Part 3](lessons/016/README.md). Follow [Hutton §§7.1–7.2](https://netxpert.ch/functional-programming-101-erik-meijer/#book/014) for map and filter, then [§7.3 and exercise 3](https://netxpert.ch/functional-programming-101-erik-meijer/#book/015) for foldr and [§7.5](https://netxpert.ch/functional-programming-101-erik-meijer/#book/016) for function composition.

## How to use the journal

The [reading guide](inventory/BOOK.md) matches each lesson to sections in Graham Hutton’s *Programming in Haskell*, second edition. Try `chapter 7` for TU Delft’s parsing lessons, `book 13` for Hutton’s parsing chapter or `§13.8` for arithmetic expressions. The [mapping data](inventory/book.json) keeps reading references separate from study progress.

Start with the question at the top of a lesson. The replay links point to the corresponding moments in the video. For First Steps, follow [Hutton §§2.1–2.4](https://netxpert.ch/functional-programming-101-erik-meijer/#book/003) in Part 1 and [§2.5](https://netxpert.ch/functional-programming-101-erik-meijer/#book/004) in Part 2. Use the transcript to revisit the explanation and open each answer to check your understanding. Independent exercises explore how the same idea works in another language.

The [lesson journal](lessons.json) holds our written notes, concepts, and timestamps. The [complete inventory](inventory/course.json) holds TU Delft’s resources and the shared progress records. Use the [update guide](inventory/PROGRESS.md#update-the-tracker) when recording new work.
