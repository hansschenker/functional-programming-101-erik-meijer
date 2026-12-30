# 001 · Edited transcript

[Course index](../../README.md) · [Lesson notes](README.md) · [Study questions](questions.md) · [Watch from the beginning](https://www.youtube.com/watch?v=LWUpTXqXJ_8)

**Erik Meijer** · [FP101x - Programming in Haskell Chapter 0 - Introduction Part 1](https://www.youtube.com/watch?v=LWUpTXqXJ_8) · © TU Delft · CC BY-NC-SA as credited in the supplied video description. This adaptation follows the same terms. See the [video description](https://www.youtube.com/watch?v=LWUpTXqXJ_8) for the original license notice.

Edited from the supplied captions. Lines have been joined into paragraphs, repeated timestamp text removed, and punctuation, minor transcription errors and code notation cleaned up. Times link to the start of each passage. The four headings mark sections of this video within course Chapter 0.

## 1 · Welcome to FP101x

[00:01](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=1s) · Welcome, everybody, to the FP101x functional programming MOOC. I'm really happy that we can do this one as a MOOC with exercises and everything.

[00:16](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=16s) · Let's get started immediately. One thing that I wanted to tell you before we get going is that this is a MOOC about functional programming. That's what the title says, FP101, functional programming.

[00:23](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=23s) · So this is not a course on Haskell. We're using Haskell as a functional language, but we're not learning to program Haskell per se. Let me tell you a little bit of a story.

[00:42](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=42s) · I travel a lot, going to conferences, giving courses, et cetera. And during those travels I have ample time to watch TV.

[00:55](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=55s) · One night I was zapping through the channels and there was one of those survival shows where this guy was trying to make up camp at night and trying to make a fire, but his matches were wet.

[01:11](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=71s) · He could have gotten in a panic and said, “My matches are wet. I cannot make a fire.”

[01:17](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=77s) · What he did instead is he took a cell phone and his knife and he took the battery out of his cell phone, opened the battery and then the battery started to combust.

[01:31](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=91s) · That's what he used to start a fire. And this is the same attitude that I want to teach you in this course.

[01:39](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=99s) · While we're learning to do functional programming using Haskell, Haskell is our matches. When at work you don't have matches available, you still can do functional programming.

[01:47](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=107s) · Sometimes you have to smash your cell phone and open your battery to start a fire. Don't think that this is about Haskell per se. We're going to teach functional programming using Haskell. All right, let's get started then.

## 2 · The software crisis

[02:09](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=129s) · What's the problem that we're trying to solve? The problem is the so-called software crisis. We all know as developers that writing code is pretty difficult.

[02:21](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=141s) · We're writing huge programs and what we need to do is to reduce the time and the cost of development. We want to deliver software fast and we want to deliver correct software.

[02:37](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=157s) · The question is, how can we make programs such that we are confident that our programs work? And how can we make code such that this code is delivered fast?

[02:51](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=171s) · It doesn't take years to deliver, but it takes months or as long as it needs to be. One way to do that, and we see this now in all modern programming languages, is to add features to our languages that allow programs to be written clearly, concisely and at a high level of abstraction.

[03:12](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=192s) · And the techniques that we use in these modern languages are all based on functional programming. These techniques are all based on concepts from the lambda calculus.

[03:25](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=205s) · And Haskell is a functional language that is pure and therefore a really good vehicle to teach these concepts.

[03:38](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=218s) · Functional languages therefore provide a very elegant framework to write code at a high level of abstraction.

[03:46](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=226s) · But as I said, Haskell is just our vehicle. What we learn in this course, you will be able to apply this to any language. Even if you're programming in assembly or in Java or in PHP or in JavaScript, all the ideas that you will learn here you can apply immediately in whatever language you happen to use.

[04:07](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=247s) · What is a functional programming language?

## 3 · Defining functional style

[04:18](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=258s) · The ideas about that vary. There's no real clear definition.

[04:24](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=264s) · If we take a very purist approach, a functional language is a language in which we program using mathematical functions.

[04:32](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=272s) · And that definition applies to Haskell, which is a pure language, one of the very few functional programming languages that is pure. But of course, when I say that we can use these techniques to program also in other languages, we cannot use that definition.

[04:52](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=292s) · What we'll use in this course is the following definition. Functional programming is a style of programming in which expressions are more important than using statements.

[05:04](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=304s) · What we want to do is we want to compose programs using expressions. And these expressions deliver a value, so we take two expressions that deliver a value and compose them in a bigger expression.

[05:18](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=318s) · Compare and contrast that with writing your program using statements. When you compose statements, the statements have an implicit side effect on the global state and they communicate values via that global state.

[05:33](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=333s) · Whereas in an expression-based programming style, expressions return values and we compose these values directly. A functional programming language is a language that supports and encourages writing code using expressions.

[05:54](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=354s) · As I said before, most modern languages now support this style. And they support the style specifically by supporting lambda expressions.

[06:05](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=365s) · We'll see examples of functional programming in many, many languages as we progress through this course.

## 4 · Comparing code approaches

[06:14](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=374s) · Let's start with our first fragment of code here. This is some old-fashioned Java where we're computing the sum of the integers from one to ten.

[06:27](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=387s) · The way we do that, as I said, in the traditional imperative style, is based on doing statements. The first thing we do is we declare a variable `total` of type `int`. We initialize it with zero and then we write a `for` loop with a loop variable.

[06:46](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=406s) · That `int i` that you see there. And then we assign to that, the `total` variable, the `total` variable plus `i`.

[06:53](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=413s) · Here you see that the program is written in an imperative style. We have statements, we have mutable state and we imperatively execute statement after statement, updating the state to compute the result.

[07:15](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=435s) · Now here is how you would write that same program in Haskell. The first thing you see is that it's much more concise, but the other thing is that there's no statement. It's just two expressions.

[07:32](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=452s) · The expression you see here on the right, `[1..10]`, creates a list of the integers from one to ten. And then we just sum those integers up.

[07:44](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=464s) · So here you see that we're composing the code by having an expression, one that creates this list from one to ten, and then we apply that value to a function `sum` that will sum things up for us.

[07:59](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=479s) · In Java 8 you can write the same code using Java 8 streams. We will dive deeper into Java 8 in a future lesson, but for now here is the way we do this in Haskell.

[08:14](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=494s) · Thank you and see you in part two.
