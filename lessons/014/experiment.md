# 014 · Can we combine two filters?

[Lesson notes](README.md) · [Runnable example and tests](pipeline.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## One list

Keep the even numbers greater than two, then double them. Try both expressions in GHCi.

```haskell
let xs = [1..6]
map (*2) (filter (>2) (filter even xs))
map (*2) (filter (\x -> even x && x > 2) xs)
```

Both give `[8,12]`. The first filter passes 2, 4 and 6. The second rejects 2. A combined predicate can make both decisions about the same value. The higher-order function `both` in [pipeline.mts](pipeline.mts) builds such a predicate from any two pure tests of one value.

## Values over time

Let 1 through 6 arrive at 1, 3, 5, 7, 9 and 11 ms. The source completes at 13 ms. **When can we deliver the first result?**

The first match is 4 at 7 ms. Both pipelines deliver 8 immediately. The second match is 6 at 11 ms, so both deliver 12 then. The source and virtual clock determine the arrival times. The operators add no delay. Each subscription starts an independent run without sharing.

```ts
const separate$ = source$.pipe(filter(even), filter(aboveTwo), map(double));
const combined$ = source$.pipe(filter(both(even, aboveTwo)), map(double));
```

| Source or subscriber action | Values observed in both runs | End |
| --- | --- | --- |
| All six values | 8 at 7 ms, 12 at 11 ms | Completion at 13 ms |
| Source fails at 9 ms | 8 at 7 ms | Error at 9 ms |
| Subscriber cancels at 8 ms | 8 at 7 ms | Subscription closes silently at 8 ms |
| Source completes empty | None | Completion at 3 ms |

## Which value has index zero?

Replace the second test with “keep index zero.” Each RxJS `filter` numbers the inputs it receives, starting at zero for each subscription.

```ts
const staged$ = source$.pipe(filter(even), filter((_, i) => i === 0), map(double));
const merged$ = source$.pipe(filter((x, i) => even(x) && i === 0), map(double));
```

- **Two filters.** The second filter sees 2 at index zero. Doubling it produces 4 at 3 ms.
- **One filter.** The combined test sees 1 at index zero. It rejects 1 as odd. Every later index is positive, so nothing passes.

Both stay subscribed until completion at 13 ms. Passing only index zero does not end a subscription.

**Takeaway.** Before combining predicates, check what each predicate can observe. The same value may occupy different positions in the two input sequences.

## Verification

With Node.js 24, run these commands in a folder containing [pipeline.mts](pipeline.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node pipeline.mts
```

Both list versions passed all 1,365 cases of length zero through five over `{1,2,4,6}`. The virtual clock verified outputs and subscription intervals in the four table rows and the index counterexample.
