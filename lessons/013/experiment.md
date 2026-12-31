# 013 · When do we know enough to answer?

[Lesson notes](README.md) · [Runnable example and tests](recursion.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## One input, three questions

Take Meijer’s list `[3,2,4,1,5]`. Cover its last two elements. Which answers can you already give?

| Haskell expression | Answer | Information needed |
| --- | --- | --- |
| `elem 2 xs` | `True` | The second value is a match. |
| `xs !! 2` | `4` | The third value is at index two. |
| `qsort xs` | `[1,2,3,4,5]` | A later value can belong before everything seen so far. Here that value is `1`. |

Quicksort chooses the head as pivot and partitions only the tail. Try `[3,2,3]`. The second three goes left because it passes `<=`. The original pivot goes between the sorted parts, giving `[2,3,3]`. Two strict comparisons would lose a three.

For short, dense arrays of finite integers we can write the same two rules in TypeScript.

```ts
type Numbers = readonly number[];
const qsort = (xs: Numbers): Numbers => {
  const [pivot, ...tail] = xs;
  if (pivot === undefined) return [];
  const smaller = tail.filter(x => x <= pivot);
  const larger = tail.filter(x => x > pivot);
  return [...qsort(smaller), pivot, ...qsort(larger)];
};
```

This builds new arrays. If all the values are equal, every remaining value goes left. The repeated partitions take quadratic work, and deep calls may exhaust the stack on a large input.

## Values over time

On subscription, a cold source schedules 3, 2, 4, 1 and 5 at 1, 3, 5, 7 and 9 ms. It completes at 11 ms. Each question starts an independent run on the same virtual clock. Nothing is shared.

| Question | First decisive event | Result and subscription close |
| --- | --- | --- |
| Does 2 occur? | A match at 3 ms | `true` at 3 ms |
| What arrives at index 2? | Third value at 5 ms | `4` at 5 ms |
| Does 9 occur? | Completion without a match | `false` at 11 ms |
| What arrives at index 5? | Completion before a sixth value | `null` at 11 ms |
| What is the entire sorted list? | Successful completion | `[1,2,3,4,5]` at 11 ms |

`findIndex` gives the first matching position or `-1` on completion without a match. The mapping converts this to a Boolean. `elementAt` counts emissions from zero. We chose `null` for a missing position because our values are numbers. Haskell’s `!!` raises an error for an invalid index. Use nonnegative integer indices in this example.

`toArray` collects all the inputs before passing them to the pure sort. A source that never completes cannot deliver this final list, and its buffer grows with each arrival.

```ts
const member = (source$: Observable<number>, target: number) =>
  source$.pipe(findIndex(x => x === target), map(i => i >= 0));
const at = (source$: Observable<number>, i: number) =>
  source$.pipe(elementAt(i, null));
const sorted = (source$: Observable<number>) =>
  source$.pipe(toArray(), map(qsort));
```

## Change the ending

Ask whether **1** occurs, what arrives at index **3**, and what the sorted list is. All three are still waiting after the first three values.

| Change | What subscribers observe |
| --- | --- |
| Cancel at 6 ms | Each run closes silently. No partial array or missing-value signal is sent. |
| Source fails at 6 ms | Each pending query reports the error. A separate search for 2 already completed at 3 ms and sees no error. |
| Start with an empty source that completes at 3 ms | Membership returns `false`, indexing returns `null`, and sorting returns `[]`. |

**One match proves presence. Establishing absence requires an end. Receiving the last value and knowing it was the last value are separate events.**

## Verification

With Node.js 24, run these commands in a folder containing [recursion.mts](recursion.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node recursion.mts
```

Both the Haskell and TypeScript definitions matched their respective library sorts on all 3,280 lists of lengths zero through seven over `[-1,0,1]`. The TypeScript test freezes each input. Fifteen virtual-time runs checked the outputs and all fifteen source subscription intervals.
