# 002 · Study questions

[Course index](../../README.md) · [Lesson notes](README.md) · [Reconstructed transcript](transcript.md) · [Video](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&list=PLV2NoRZ9uxVg&index=3)

These twelve questions were written for the journal from the lecture and slides. Try each question before opening its answer. The replay links return to the part of the lecture that prompted the question.

## Where the ideas came from

<details>
<summary>1. Why does Meijer bring up the web when discussing Alonzo Church?</summary>

Church was studying the foundations of mathematics. Decades later, JavaScript programmers routinely define functions and pass them to other functions. That everyday use of functions as values is the link Meijer draws.

[Revisit 00:34](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=34s)

</details>

<details>
<summary>2. If Lisp supports assignment, can it still support functional programming?</summary>

Yes. A language can let you update variables and also let you compose expressions through their values. Compare [Part 1](../001/README.md), where Meijer defines a programming style that can be used in several languages.

[Revisit 01:47](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=107s)

</details>

<details>
<summary>3. What does ISWIM stand for, and which part of it matters here?</summary>

“If You See What I Mean.” Meijer draws attention to its functional core, where expressions can be understood without following assignments. The [historical note](README.md#two-historical-details) explains why applying that description to all of ISWIM would be too broad.

[Revisit 02:28](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=148s)

</details>

<details>
<summary>4. What connects John Backus's FP to the quicksort example?</summary>

Backus wanted program structure to help us reason about correctness. With quicksort we can ask a precise question about just two expressions. Do their conditions put each remaining element on exactly one side of the pivot?

[Revisit 02:53](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=173s)

</details>

<details>
<summary>5. Why start a programming language project to help with mathematical proofs?</summary>

Proofs often repeat the same kinds of steps. Robin Milner and colleagues developed ML so that a person could describe how to perform those steps and reuse the resulting script.

[Revisit 03:59](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=239s)

</details>

<details>
<summary>6. How do type inference and polymorphism differ?</summary>

**Inference** is how the compiler works out a type. **Polymorphism** means one definition can work at multiple types. For example, a compiler can infer that reversing a list preserves its element type. The same reversal function can then handle a list of integers or a list of strings.

[Revisit 04:32](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=272s)

</details>

<details>
<summary>7. What connects SASL, KRC, Miranda and Haskell?</summary>

David Turner's work on the first three languages influenced Haskell's approach to lazy evaluation. A calculation can wait until its result is needed. Meijer also recalls that SASL was his first functional language.

[Revisit 05:21](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=321s)

</details>

<details>
<summary>8. Why did researchers need a common language and later a stable version?</summary>

A common implementation let researchers experiment without rebuilding a complete language every time. Applications and courses also needed predictable behavior as experiments continued. Haskell 98 gave them a fixed reference, and GHC could still offer extensions.

[Revisit 06:34](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=394s)

</details>

## The Haskell tools and the sort

<details>
<summary>9. How do Haskell 98, GHC and the Haskell Platform differ?</summary>

Haskell 98 specifies the language and libraries. GHC is a compiler that implements Haskell and offers extensions. The Haskell Platform was a distribution that bundled tools and libraries. This part of the lecture describes the setup at recording time.

[Revisit 08:58](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=538s)

</details>

<details>
<summary>10. What makes the recursive calls stop?</summary>

The empty list returns immediately. For a nonempty list, the pivot is taken out before the remaining elements are divided between the two recursive calls. Even if every remaining value goes to the same side, that side has exactly one fewer element than the input.

[Revisit 10:15](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=615s)

</details>

<details>
<summary>11. What would happen to two equal values with different partition rules?</summary>

Try the list `[3, 3]`. With `<` and `>`, the second 3 is lost. With `<=` and `>=`, it goes into both sides and the output has three copies. With the slide's `<=` and `>`, it goes left exactly once and both copies survive.

[Revisit 10:40](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=640s)

</details>

<details>
<summary>12. Can the recursive structure stay the same if we change the memory strategy?</summary>

Yes. Both approaches partition the input and sort smaller parts. The list version builds two lists. An in-place version can rearrange elements within one array and sort subranges. They can give the same answer while allocating different amounts of memory.

[Revisit 11:29](https://www.youtube.com/watch?v=4KUx8Yqh0Ss&t=689s)

</details>

[Try the sorting experiment in RxJS](README.md#try-it-in-rxjs)
