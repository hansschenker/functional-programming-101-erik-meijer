# 008 · Which first item should disappear?

[Lesson notes](README.md) · [Timed example](branches.mts) · [Patterns and type guards](#patterns-and-type-guards) · [TypeScript comparison](patterns.mts)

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

## Patterns and type guards

**Can a TypeScript type guard do the job of a Haskell guarded equation?** Try the [first-reading example](README.md#read-a-definition-from-the-type-down) in both languages. It has two separate decisions. Find out whether there is a reading, then classify its sign.

| Input | Haskell result | TypeScript result |
| --- | --- | --- |
| `[]` | `"empty"` | `'empty'` |
| `[-3,2]` | `"negative"` | `'negative'` |
| `[0,1]` | `"zero"` | `'zero'` |
| `[2,-3]` | `"positive"` | `'positive'` |
| `[NaN]` | Outside the `Integer` domain | `'unordered'` |

In Haskell, `classifyFirst (n:_)` binds the first reading. The guards `n < 0` and `n == 0` then select results. In [patterns.mts](patterns.mts), the function `first` separates the two list cases for dense arrays of numbers, preserving zero as a real reading.

```ts
type First =
  | { readonly kind: 'empty' }
  | { readonly kind: 'value'; readonly value: number };

const hasValue = (item: First): item is Extract<First, { kind: 'value' }> =>
  item.kind === 'value';
```

The predicate `hasValue` narrows the type inside the true branch. The numeric tests choose a result. A type predicate is a promise to the compiler, so its implementation must be accurate.

| Approach | What makes the next operation safe? | Best fit here |
| --- | --- | --- |
| `withGuard` | `hasValue(item)` tells TypeScript when `item.value` exists. | One test and a fallback |
| `withSwitch` | Each `case` narrows `item.kind`. An explicit `never` check rejects an unhandled variant. | A small set of tags |
| `withPatterns` | Object patterns combine the tag and a predicate on the nested number. `.exhaustive()` checks coverage. | Multiple nested conditions yielding one value |

The library version is an expression. Its ordered cases resemble the Haskell definition.

```ts
const withPatterns = (item: First): Sign =>
  match<First, Sign>(item)
    .with({ kind: 'empty' }, () => 'empty')
    .with({ kind: 'value', value: P.when(n => n < 0) }, () => 'negative')
    .with({ kind: 'value', value: P.when(n => n === 0) }, () => 'zero')
    .with({ kind: 'value', value: P.when(n => n > 0) }, () => 'positive')
    .with({ kind: 'value' }, () => 'unordered')
    .exhaustive();
```

Why does the last branch exist? In JavaScript, `NaN` passes none of the three comparisons. A simple fallback of `'positive'` would misclassify it. Moving the broad `'value'` pattern ahead of the numeric cases would also change the result. Coverage alone cannot establish that the rules are in the right order.

**Try removing a case.** The file includes two intentionally incomplete definitions. The `@ts-expect-error` directives verify that the compiler rejects them. Temporarily remove those two directives to see the missing-variant diagnostics. In the switch, a remaining value cannot be passed to `never`. In the matcher, the incomplete expression cannot call `.exhaustive()`.

Run the following in a separate folder containing [patterns.mts](patterns.mts) with Node.js 24.

```bash
npm install --no-save --package-lock=false ts-pattern@5.9.2 typescript@5.9.3 @types/node@24
npx tsc --noEmit --strict --noUncheckedIndexedAccess --module NodeNext --target ES2022 --types node patterns.mts
node patterns.mts
```

All three versions passed eight cases each, including negative zero, both infinities and `NaN`. The two missing-case tests were rejected as expected. For the underlying rules see [TypeScript narrowing and exhaustiveness](https://www.typescriptlang.org/docs/handbook/2/narrowing.html#exhaustiveness-checking) and the [ts-pattern documentation](https://github.com/gvergnaud/ts-pattern#readme).
