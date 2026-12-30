# 001 · Introduction, Part 1

[Course index](../../README.md) · [Original materials](../../inventory/README.md#chapter-0) · [Watch the video](https://www.youtube.com/watch?v=LWUpTXqXJ_8&list=PLV2NoRZ9uxVg&index=1&t=12s) · [Read the transcript](transcript.md) · [Review 15 questions](questions.md)

**How can you add the numbers from 1 to 10 without writing a loop or naming a running total?**

Erik Meijer uses that small problem to introduce a way of designing programs. Ask what value you need, then look for an expression that produces it. If a function already accepts that value, you can put the two together.

## Four moments in the lecture

| Start | Topic | What to listen for |
| --- | --- | --- |
| [00:01](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=1s) | Welcome to FP101x | In the wet-matches story, the goal is to make a fire. Haskell plays the role of the matches. What can you still do when you change tools? |
| [02:09](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=129s) | The software crisis | Large programs cost time and money. How can we deliver sooner and stay confident that the result works? Meijer asks what language features let us express the goal clearly and concisely. |
| [04:18](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=258s) | Defining functional style | A strict definition starts with mathematical functions. The course asks how we can compose expressions through the values they produce. |
| [06:14](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=374s) | Comparing code approaches | Follow the changing value of `total` in Java, then look for the value that connects the two parts of the Haskell example. |

At [03:12](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=192s), Meijer traces the ideas to lambda calculus. At [05:54](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=354s), he points to lambda expressions, which let us supply a function as a value.

## Where does the partial sum go?

These two snippets reconstruct the examples described in the lecture. Both compute **55**.

### Java · [06:14](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=374s)

```java
int total = 0;
for (int i = 1; i <= 10; i++) {
    total = total + i;
}
```

After the first three iterations, `total` has held the values `1`, `3` and `6`. The fourth iteration reads `6` and writes `10`. Each iteration depends on the preceding assignment. The variable is **local** to the surrounding block. Mutation can happen without any global variable.

### Haskell · [07:15](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=435s)

```haskell
sum [1..10]
```

| Part | Role | What it contributes |
| --- | --- | --- |
| `[1..10]` | Argument expression | One list containing the integers from 1 through 10 |
| `sum` | Function | A rule for adding the elements |
| `sum [1..10]` | Function application | One number, `55`, ready to use in another expression |

The work of accumulating the total is inside `sum`. The caller supplies **one list**. Haskell can supply the elements as they are needed. The expression does not require building the entire list in memory first.

Meijer mentions Java 8 streams at [07:59](https://www.youtube.com/watch?v=LWUpTXqXJ_8&t=479s) and leaves the details for a later lesson.

## Essential statement

*Study note*

> An expression produces a value. We compose expressions when we use that value as input to a larger expression.

## Test the idea

Keep the numbers from 1 through 10 and change the question. How many numbers are there? Then keep the question about the sum and change the numbers to 3 through 5. Which part of the expression changes each time?

<details>
<summary>Check your prediction</summary>

| Question | Haskell expression | Result | What changed? |
| --- | --- | ---: | --- |
| Add the numbers | `sum [1..10]` | 55 | Starting point |
| Count the numbers | `length [1..10]` | 10 | Function |
| Add a shorter range | `sum [3..5]` | 12 | Argument |
| Double the original sum | `2 * sum [1..10]` | 110 | The whole expression became part of a larger one |

</details>

## Try it in RxJS

*Independent TypeScript exercise using RxJS 7.8.2. This section extends the lecture.*

What changes when the numbers arrive one at a time? The source supplies the numbers. The addition function says how to combine two of them. The operator determines **when the consumer sees a result**.

```ts
import { range, reduce, scan } from 'rxjs';

const add = (total: number, value: number) => total + value;
const numbers$ = range(1, 10);

const final$ = numbers$.pipe(reduce(add, 0));
const running$ = numbers$.pipe(scan(add, 0));

final$.subscribe(value => console.log('final', value));
running$.subscribe(value => console.log('running', value));
```

| Pipeline | When it emits | Values seen by the consumer |
| --- | --- | --- |
| `reduce(add, 0)` | Once, when the source completes normally | `55` |
| `scan(add, 0)` | After each input | `1, 3, 6, 10, 15, 21, 28, 36, 45, 55` |

Defining the pipelines produces no numbers. Each subscription starts a fresh synchronous run of `range` with its own accumulator. Both finish before their respective `subscribe` calls return. If a consumer cancels a longer-running source before completion, `reduce` sends no final total and `scan` stops sending updates.

**How would you translate `[3..5]`?** Haskell uses an inclusive upper bound. RxJS `range` takes a start and a count, so `range(3, 3)` emits 3, 4 and 5. The sum is 12.

---

**Source** · Erik Meijer, [FP101x - Programming in Haskell Chapter 0 - Introduction Part 1](https://www.youtube.com/watch?v=LWUpTXqXJ_8), published by Functional Programming on 27 January 2021. The supplied video description credits © TU Delft, CC BY-NC-SA. The [edited transcript](transcript.md) and [study questions](questions.md) document their sources separately.

[Continue to 002 · Introduction, Part 2](../002/README.md)
