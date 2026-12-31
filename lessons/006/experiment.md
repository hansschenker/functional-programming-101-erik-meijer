# 006 · Who counts the first two values?

[Lesson notes](README.md) · [Runnable example and tests](curried.mts)

*Optional study exercise · TypeScript and RxJS 7.8.2*

A teacher wants the first two answers from each class. She can decide **how many** answers to keep before she knows **which class** will send them. Can she reuse that decision without carrying a count from one class into the next?

## What is left after one argument?

Try the lecture’s `take 5` with a smaller count so the whole example fits on a short timeline. In GHCi, inspect the type before supplying a list.

```haskell
:type uncurry take    -- (Int, [a]) -> [a]
:type take            -- Int -> [a] -> [a]
:type take 2          -- [a] -> [a]

let firstTwo = take 2
firstTwo [1,2,3]      -- [1,2]
firstTwo [10,20,30]   -- [10,20]
firstTwo "FP101"      -- "FP"
```

**Currying** changes how the inputs arrive. The pair form accepts the count and list together. The curried form takes a count and returns a function on lists. **Partial application** is what we did when we supplied just `2`. The resulting function still works on lists of different element types.

Here is the same idea for finite arrays and integer counts. The inner function learns the element type when we supply the array. Clamping the count at zero preserves Haskell’s behavior for negative counts.

```ts
const takePair = <T,>([n, xs]: readonly [number, readonly T[]]) =>
  xs.slice(0, Math.max(0, n));

const takeList = (n: number) => <T,>(xs: readonly T[]) => takePair([n, xs]);

const firstTwo = takeList(2);
```

## From a unary operator to a curried factory

In [RxJS 7.8.2](https://github.com/ReactiveX/rxjs/blob/7.8.2/src/internal/types.ts#L26-L40), `OperatorFunction<T, R>` extends `UnaryFunction<Observable<T>, Observable<R>>`. Its single input is an Observable. We can decide how to configure that function before we have a source.

Take the three numbers in `mult x y z`. Supply `x` and `y` now. Let the source supply each `z` later. A second operator attaches the unit. Both operators can be combined into one function.

```ts
import { map, pipe, type Observable, type OperatorFunction, type UnaryFunction } from 'rxjs'

// Each arrow takes one input. The final input is an Observable.
const scale = (x: number) => (y: number): OperatorFunction<number, number> =>
  map(z => x * y * z);

const labelWith = (unit: string): OperatorFunction<number, string> =>
  map(n => n + ' ' + unit);

const timesTwo = scale(2);
const timesSix = timesTwo(3);
const distance: OperatorFunction<number, string> = pipe(timesSix, labelWith('km'));
const asUnary: UnaryFunction<Observable<number>, Observable<string>> = distance;
```

| Expression | Type or effect |
| --- | --- |
| `scale(2)` | A function waiting for the second factor |
| `scale(2)(3)` | An `OperatorFunction<number, number>` waiting for a source |
| `distance` | One function from an Observable of numbers to an Observable of strings |
| `asUnary(data$)` or `data$.pipe(distance)` | An Observable description. No subscription yet. |
| Subscribe at 0 ms | Inputs 1, 2 and 3 at 1, 3 and 5 ms give `"6 km"`, `"12 km"` and `"18 km"` at those same instants. Completion follows at 7 ms. |

**Currying** lets us supply the factors separately. **Partial application** gives us `timesTwo` and then `timesSix`. **Composition** lets us connect `timesSix` to `labelWith('km')`. The clock checks that the two ways of applying `distance` give identical results on separate cold runs.

Being unary describes the final source argument. A factory can still take several settings at once. [See the complete list of operator factories and the curried version of scan](operators.md).

## Values over time

The first class sends 1, 2 and 3. The second sends 10, 20 and 30. Each cold source schedules answers 1, 3 and 5 ms after subscription, then completion at 7 ms. A reader wants to see each answer as soon as it arrives and stop at the second.

| Step | Expression | What we have |
| --- | --- | --- |
| Configure | `const firstTwoValues = take<number>(2)` | A reusable function expecting a source |
| Apply | `const first$ = firstTwoValues(source$)` | A description of the first class’s first two answers |
| Reuse | `const more$ = tens$.pipe(firstTwoValues)` | Another description using the same rule |
| Subscribe | The test clock subscribes to each at 0 ms | Each reader receives its own first answer at 1 ms and second at 3 ms, then completes at 3 ms |

RxJS exposes this two-stage shape through an operator factory. We explicitly choose `number` in TypeScript. The returned operator accepts an Observable and produces an Observable. Applying it leaves both sources idle. Each subscription to `take` starts a fresh counter.

### Let another reader join at 2 ms

Reader A starts at 0 ms. Reader B joins at 2 ms, after A has seen 1. Predict B’s answers when we move the sharing boundary. The two calls to `share()` below use their defaults, with no replay.

| Pipeline on the first class | A receives | B receives | Source runs |
| --- | --- | --- | --- |
| `source$.pipe(firstTwoValues)` | 1 at 1 ms, 2 at 3 ms | 1 at 3 ms, 2 at 5 ms | Two private runs, 0–3 and 2–5 ms |
| `source$.pipe(share(), firstTwoValues)` | 1 at 1 ms, 2 at 3 ms | 2 at 3 ms, 3 at 5 ms | One run, 0–5 ms |
| `source$.pipe(firstTwoValues, share())` | 1 at 1 ms, 2 at 3 ms | 2 at 3 ms, then complete | One run, 0–3 ms |

In the middle row, each reader counts two answers from the shared source. In the last row, the group counts two answers together. B misses the first and sees only the second. **Reusing a function and sharing a running computation are separate decisions.**

### What if only one answer arrives?

After one answer at 1 ms, a source that completes at 3 ms gives the reader that one answer and completion. A failure at 3 ms reaches the reader as an error. If the reader unsubscribes at 2 ms, its private run closes silently. None of these paths invents a second answer.

## Verification

Run in a folder containing [curried.mts](curried.mts) with Node.js 24.

```bash
npm install --no-save --package-lock=false rxjs@7.8.2 typescript@5.9.3 @types/node@24
node node_modules/typescript/bin/tsc --strict --noEmit --module nodenext --target es2022 curried.mts
node curried.mts
```

The pair and curried forms agreed with the rule “keep positions below the count” for all 127 lists of length zero through six over 1 and 2, with ten counts from −1 through 8. The virtual clock verified 18 readers and 16 source subscription intervals. The tests also check that constructing the two descriptions starts neither source.
