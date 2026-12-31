# 016 · Function composition · Transcript guide

[Lesson](README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4) · [2015 subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%206%20-%20Higher%20order%20functions%20Part%203.srt) · [Chapter slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter6.pdf) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/016)

This guide paraphrases Erik Meijer’s lecture. The [earlier Chapter 2 file](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/YouTube-Auto-Transcript/FP101x%20-%20Programming%20in%20Haskell%20Chapter%202%20-%20High%20order%20functions%20Part%203.srt) and the 2015 Chapter 6 file have 169 matching subtitle intervals, from 00:01.240 to 10:33.760. The recording runs about 10:35. Replay links use whole seconds. Type and notation clarifications are study notes. The [YouTube Ask discussion](questions.md#youtube-ask-follow-ups) is separate.

## Combine two functions

| Replay | Slide | What to follow |
| --- | --- | --- |
| [00:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=1) | 19 | The previous lesson used `foldr` to capture a pattern of list recursion. Part 3 begins a different question. How do two functions become one? |
| [00:23](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=23) | 19 | Composition is the main operation in this lesson. Its result can itself participate in another composition. |
| [00:41](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=41) | 19 | Addition accepts two numbers and returns a number. Composition accepts two functions whose types fit and returns a function. |
| [00:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=53) | 19 | Read the dot between two Haskell functions as composition. Parenthesizing it gives the operator as a value, `(.)`. |
| [01:06](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=66) | 19 | Meijer compares the use of a dot in different programming styles. Here `f . g` forms a function even before an input is available. |
| [01:28](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=88) | 19 | The written arguments are `f :: b -> c` and `g :: a -> b`. The composite has type `a -> c`. |
| [01:48](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=108) | 19 | Look for `b`. It is the output of the function on the right and the input of the function on the left. |
| [02:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=123) | 19 | The equation `(f . g) x = f (g x)` shows which function receives the original input. |
| [02:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=146) | 19 | Given `x :: a`, first infer `g x :: b`. The type of `f` then gives `f (g x) :: c`. |
| [02:58](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=178) | 19 | The intermediate `b` disappears from the public type. A caller supplies an `a` and gets a `c`. |
| [03:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=197) | 19 | Keep the parentheses in `f (g x)`. The [grouping table](README.md#grouping-and-order) separates application, composition and arrows. Ordinary application groups left. |

## Point-free definitions

| Replay | Slide | What to follow |
| --- | --- | --- |
| [03:24](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=204) | 19 | Meijer uses `odd = not . even`. The integer goes to `even`, and its Boolean result goes to `not`. |
| [03:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=229) | 19 | Compare a definition that names the argument with one that only names the two functions. |
| [03:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=233) | 19 | Expand `not . even` to `\x -> not (even x)`. Naming `x` makes the intermediate expression visible. |
| [04:12](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=252) | 19 | A long chain can force a reader to reconstruct each missing argument to recover the intent. |
| [04:53](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=293) | 19 | Keep a short composition when the names explain it. Otherwise introduce an argument or give a stage a useful name. |

## Compose predicates and list operations

| Replay | Slide | What to follow |
| --- | --- | --- |
| [05:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=326) | 20 | Now use composition to describe operations on lists. A predicate converts each element to a decision. |
| [05:37](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=337) | 20 | Several examples can be expressed by a comprehension or a fold. See the [map](../015/exercises.md#derive-map) and [filter](../015/exercises.md#derive-filter) derivations. |
| [05:57](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=357) | 20 | A recursive structure can have its own fold. A tree, for instance, can supply one result per child to a combining function. |
| [06:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=376) | 20 | Once the structural recursion is captured, changing the combining rule defines a new operation. |
| [06:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=386) | 20 | In `all even [2,4,6,8,10]` each element satisfies `even`. Combining the decisions with `and` gives `True`. |
| [06:41](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=401) | 20 | From `and (map p xs)` derive `all p = and . map p`. Read the typed expression to decide the order. |
| [06:50](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=410) | 21 | Replacing `and` with `or` gives `any p = or . map p`. |
| [07:01](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=421) | 21 | In `any isSpace "abc def"` the fourth character settles the question. The result is `True`. |

## A prefix and its complement

| Replay | Slide | What to follow |
| --- | --- | --- |
| [07:16](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=436) | 22 | `filter` can keep a later match after rejecting an item. `takeWhile` ends the prefix at the first failure. |
| [07:41](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=461) | 22 | The empty list supplies no elements, so `takeWhile p []` gives `[]`. |
| [07:49](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=469) | 22 | On `x:xs`, a failing head ends the prefix immediately. There is no need to inspect the tail. |
| [08:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=498) | 22 | If `p x` holds, prepend `x` to `takeWhile p xs`. Slide 22 clarifies the recursive argument in the spoken example. |
| [08:26](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=506) | 22 | `takeWhile isAlpha "abc def"` yields `"abc"`. The space ends the run. `isAlpha` tests letters. |
| [08:51](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=531) | 23 | `dropWhile` discards the passing prefix. The slide uses `dropWhile isSpace "   abc"` to remove three leading spaces. |
| [09:06](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=546) | 23 | On the first failed test return `x:xs`, including the element that failed. Later elements need no further tests. |

## Practise and compare

| Replay | Slide | What to follow |
| --- | --- | --- |
| [09:25](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=565) | 24 | Meijer asks for fold versions of the list functions. [HW06 exercises 1–4](exercises.md#four-library-exercises) cover the predicates and prefixes. Slide 24 also revisits curried functions and the earlier map and filter exercises. |
| [09:42](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=582) | 24 | Use the update rule and the base answer to recognize a fold when another library uses a different name. |
| [10:13](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=613) | 24 | The closing comparison refers to the general idea of aggregation. Check which side gets the accumulated answer before equating it with `foldr`. |
| [10:30](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week3/FP101x-chapter6-part3-video.720.mp4#t=630) | 25 | The series continues with [Functional Parsers and Monads](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/017). |
