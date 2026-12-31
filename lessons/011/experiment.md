# 011 · When can the next pair appear?

[Lesson notes](README.md) · [Runnable example and tests](zip.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## Two lists

What happens to the fourth number when there are only three letters?

```haskell
zip "abc" [1,2,3,4]  -- [('a',1),('b',2),('c',3)]
```

Each position needs a partner in both lists. The fourth number has none. For dense, finite arrays we can calculate the output length before reading any values.

```ts
type Pair<A, B> = readonly [A, B];
const zipLists = <A, B>(xs: readonly A[], ys: readonly B[]): readonly Pair<A, B>[] =>
  Array.from({ length: Math.min(xs.length, ys.length) }, (_, i) => [xs[i]!, ys[i]!] as const);
```

## Values over time

Now the letters arrive at 1, 2 and 3 ms. Their source completes at 4 ms. The numbers are scheduled for 5, 8, 11 and 14 ms. **Can the first pair arrive after the letters have finished?**

```ts
const zipped$ = zip(letters$, numbers$);
```

| Time | Source action | Waiting letters | Subscriber receives |
| --- | --- | --- | --- |
| 1–3 ms | Letters a, b and c arrive | a, b, c | Nothing yet |
| 4 ms | Letters complete | a, b, c | Nothing yet |
| 5 ms | 1 arrives | b, c | `['a',1]` |
| 8 ms | 2 arrives | c | `['b',2]` |
| 11 ms | 3 arrives | None | `['c',3]`, then completion |

RxJS pairs the first arrival from each source, then the second, and so on. The sources and virtual clock determine timing. Each pair is ready when its later member arrives. A faster source can accumulate a growing queue of unpaired values.

At 11 ms the completed letter source has no values left. A fourth pair is impossible, so `zip` closes the number subscription before 4 arrives.

| Change one condition | Result |
| --- | --- |
| Subscribe again at 6 ms | Independent pairs at 11, 14 and 17 ms. Each cold source starts afresh without sharing. |
| Cancel at 7 ms | Only the first pair arrives. The remaining subscription closes silently. |
| The letter source completes empty at 2 ms | No pairs. Completion at 2 ms drops the number already waiting. |
| One pair forms at 2 ms and the letter source fails at 3 ms | The error arrives at 3 ms. The waiting letter is discarded and the other subscription closes. |

## Neighbors in one sequence

Meijer’s `pairs xs = zip xs (tail xs)` pairs each element with its successor. Applied to `[1,2,3,4]`, it returns `[(1,2),(2,3),(3,4)]`. This lets us check ordering by testing each neighboring pair with `<=`.

For a source emitting 1, 2, 3 and 4 at 1, 3, 5 and 7 ms, compare two descriptions.

```ts
const adjacent$ = source$.pipe(pairwise());
const shifted$ = zip(source$, source$.pipe(skip(1)));
```

Both produce the three pairs at 3, 5 and 7 ms in this repeatable example. The subscription counts explain the difference. **`pairwise()` subscribes once** and remembers the previous reading. **The shifted expression subscribes twice.** If each subscription starts a new measurement, the two runs may disagree. Use `pairwise()` when the question concerns consecutive readings in one run.

## Verification

With Node.js 24, run these commands in a folder containing [zip.mts](zip.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node zip.mts
```

All 121 lists of lengths zero through four over `[-1,0,1]` passed the adjacency and ordering checks. Pairing every list with every other list, including itself, covered 14,641 combinations. Seven virtual-time runs checked outputs and the lifetimes of all 13 source subscriptions.
