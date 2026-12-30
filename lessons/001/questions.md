# 001 · Study questions

[Course index](../../README.md) · [Lesson notes](README.md) · [Edited transcript](transcript.md) · [Video](https://www.youtube.com/watch?v=LWUpTXqXJ_8)

These 15 questions come from the answered prompts in the supplied YouTube AI conversation. The questions are grouped by topic and the answers rewritten for study. Timestamps point to the related lecture passages. The examples and qualifications in the answers are study notes, separate from Erik Meijer's words.

Try answering each question before opening it.

## What the course teaches

<details>
<summary>1. What is the main point of the introduction?</summary>

The course teaches a way to build programs that you can take from one language to another. In the wet-matches story, the tool can change while the goal stays the same. In programming, Meijer's goal is to help us build large systems more quickly and with greater confidence. The sum from 1 to 10 is his first example.

[Revisit 00:23](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=23s)

</details>

<details>
<summary>2. What does functional programming mean in this course?</summary>

Meijer's working definition gives priority to expressions. Build a larger computation by passing the result of one expression into another. This definition lets us look for functional style inside a Java or JavaScript program as well as a Haskell program.

[Revisit 04:52](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=292s)

</details>

## Expressions and values

<details>
<summary>3. What is an expression in simple terms?</summary>

An expression is a piece of code you can evaluate to get a value. For example, wherever a calculation needs the number `5`, you can also write `2 + 3`.

[Revisit 05:04](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=304s)

</details>

<details>
<summary>4. What kinds of values can an expression produce?</summary>

A value can be a number, a list or even a function. In the lecture's example, `[1..10]` denotes a list, `sum` denotes a function, and `sum [1..10]` denotes a number.

[Revisit 05:33](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=333s)

</details>

<details>
<summary>5. What does it mean to say that expressions return values?</summary>

The result is available to the surrounding expression. In `2 * sum [1..10]`, multiplication can use the result of the sum directly. You can check the reasoning by replacing the pure subexpression with `55`, giving `2 * 55`.

[Revisit 05:40](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=340s)

</details>

<details>
<summary>6. How do expressions differ from statements?</summary>

In the Java loop, `total + i` computes a value. The statement `total = total + i;` stores that value for the next iteration. Java even allows an assignment to be used as an expression. The useful question is how the next step gets its input. Does it receive a value directly, or read something that an earlier step changed?

[Revisit 05:18](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=318s)

</details>

## Lambda calculus and lambda expressions

<details>
<summary>7. How does lambda calculus relate to expressions?</summary>

Two ideas are especially useful here. **Abstraction** makes a function by naming a parameter and giving a body. **Application** supplies an argument to a function. For example, the Haskell expression `(\x -> x + 1) 4` applies a function to 4 and gives 5. The example illustrates the connection Meijer mentions.

[Revisit 03:12](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=192s)

</details>

<details>
<summary>8. In what sense is Haskell based on lambda calculus?</summary>

Functions are values that can be defined, passed around and applied to arguments. Haskell makes these ideas easy to see. Its type system and built-in language features give programmers more than the small core of lambda calculus.

[Revisit 03:25](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=205s)

</details>

<details>
<summary>9. What is a lambda expression?</summary>

It is an expression that defines a function without requiring a separate name. In Haskell, `\x -> x + 1` describes a function. By itself it does not add one to any particular number.

[Revisit 05:54](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=354s)

</details>

<details>
<summary>10. How do lambda expressions work in practice?</summary>

You can pass the rule itself to a function that knows how to apply it. In `map (\x -> x + 1) [1,2,3]`, the lambda supplies the rule and `map` applies it to each element. The result is `[2,3,4]`. This is an additional example of the language feature Meijer mentions.

[Revisit 05:54](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=354s)

</details>

## The Java loop and the Haskell sum

<details>
<summary>11. Does imperative programming require global state?</summary>

No. Meijer describes passing information through changes to state. The Java example uses a local variable, `total`. The important property here is that its value can change and the next iteration depends on that change.

[Revisit 06:27](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=387s)

</details>

<details>
<summary>12. What happens when the loop runs statement after statement?</summary>

The initial total is 0. For `i = 1`, the loop writes 1. For `i = 2`, it reads 1 and writes 3. For `i = 3`, it reads 3 and writes 6. Each pass needs the result of the previous one. After the tenth pass, the total is 55.

[Revisit 07:06](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=426s)

</details>

<details>
<summary>13. Does the Haskell example mean that all Haskell code consists only of expressions?</summary>

The sum is a single expression built from two smaller expressions. That is the specific point of this example. Haskell programs also contain declarations, and Haskell uses the term “statement” for steps in `do` notation. The whole `do` block is itself an expression.

[Revisit 07:15](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=435s)

</details>

<details>
<summary>14. How do you apply a function to an expression?</summary>

In Haskell, write the function followed by its argument. In `sum [1..10]`, the function is `sum` and the argument is `[1..10]`. A space expresses application. You can replace the argument with another suitable expression, such as `[2,4,6]`, and get `12`.

[Revisit 07:44](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=464s)

</details>

<details>
<summary>15. Does sum receive ten arguments or one list?</summary>

One list. The expression `[1..10]` describes the ten integers in order, and `sum` takes that list as its single argument. Adding the elements yields 55. You can check the result by pairing the ends. The five pairs, from `1 + 10` through `5 + 6`, each add up to 11.

[Revisit 07:52](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=472s)

</details>
