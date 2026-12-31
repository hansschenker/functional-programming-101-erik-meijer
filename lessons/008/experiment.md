# 008 · Which first item should disappear?

[Lesson notes](README.md) · [Runnable example and tests](branches.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## One list or many?

A sensor sends a list of readings with each update. **Should we discard the first reading in every update, or the first update of the session?** Try both interpretations on a list of lists.

```haskell
safeTail :: [a] -> [a]
safeTail []     = []
safeTail (_:xs) = xs
```

The empty case returns an empty list. The other pattern guarantees a head exists and ignores it. Both cases are disjoint. If you instead use the general rule `safeTail xs = tail xs`, put it **after** the empty case. A variable pattern also matches `[]`, and calling `tail []` raises an error.

```haskell
let updates = [[10,20,30],[],[40],[50,60]]
map safeTail updates  -- [[20,30],[],[],[60]]
safeTail updates      -- [[],[40],[50,60]]
```

In TypeScript we can guard the empty case or use array destructuring to bind the remaining readings. The worksheet checks both definitions against the rule “keep every position after index zero”.

```ts
const safeTail = <A,>(xs: readonly A[]): readonly A[] =>
  xs.length === 0 ? [] : xs.slice(1);
```

## Values over time

Suppose the source now delivers each snapshot separately. Compare these two descriptions.

```ts
const readings$ = source$.pipe(map(safeTail));
const updates$ = source$.pipe(skip(1));
```

| Time | Incoming snapshot | Keep the tail of each snapshot | Skip the first update |
| --- | --- | --- | --- |
| 1 ms | `[10,20,30]` | `[20,30]` | No emission |
| 3 ms | `[]` | `[]` | `[]` |
| 5 ms | `[40]` | `[]` | `[40]` |
| 7 ms | `[50,60]` | `[60]` | `[50,60]` |
| 9 ms | Complete | Complete | Complete |

An empty list is an emitted value. At 1 ms the subscriber to `updates$` receives nothing. At 3 ms that same subscriber receives one value containing zero readings.

Each subscription starts a fresh run of the cold source without sharing. The source and virtual clock set the times. Both operators act immediately.

- Subscribe at 4 ms. The first snapshot arrives at 5 ms and completion moves to 13 ms. Each subscription counts its own first update.
- Cancel at 4 ms after starting at zero. Both subscriptions close silently after the second snapshot.
- Let the source fail at 3 ms after just the first snapshot. Both subscribers receive the error, even though only one has received a value.

## Verification

Run these commands with Node.js 24 in a folder containing [branches.mts](branches.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node branches.mts
```

Both list definitions passed all 3,280 lists of lengths zero through seven over `[-1,0,1]`. Twelve virtual-time subscriptions verified values, timing and subscription lifetimes, including a source that emits one empty list and a source that completes without emitting.
