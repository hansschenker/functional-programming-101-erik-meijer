# 016 · Which function sees the input first?

[Lesson notes](README.md) · [Runnable example and tests](predicates.mts)

*Independent study exercise · TypeScript and RxJS 7.8.2*

## Two functions become one

Start with Meijer’s example, `odd = not . even`. Give it 4. The function that accepts a number must go first. `even 4` yields `True`. Now `not` has the Boolean it needs and returns `False`.

```haskell
(.) :: (b -> c) -> (a -> b) -> (a -> c)
(f . g) x = f (g x)
```

**Read the arguments in the order we supply the functions. Follow the value in the order those functions need it.**

| Role in `compose(f, g)` | General type | Example |
| --- | --- | --- |
| First argument, applied second | `B → C` | `not` takes a Boolean and returns a Boolean |
| Second argument, applied first | `A → B` | `even` takes an integer and returns a Boolean |
| Returned function | `A → C` | `odd` takes an integer and returns a Boolean |

The output of `g` must fit the input of `f`. For this example we use small integers represented by TypeScript’s `number`. Swapping the functions would send a Boolean into `even`, and the compiler would reject it.

```ts
import { pipe } from 'rxjs';

const compose = <A, B, C>(f: (b: B) => C, g: (a: A) => B) => (x: A) => f(g(x));
const even = (x: number) => x % 2 === 0;
const not = (b: boolean) => !b;
const odd = compose(not, even);
const oddInFlowOrder = pipe(even, not);
```

Here RxJS’s standalone `pipe` composes ordinary functions in the order the value encounters them. Both definitions return a function we can pass to another computation. Calling `odd(4)` or `oddInFlowOrder(4)` returns `false`.

### Compose a question about a list

“Does every value pass?” means “Is there no counterexample?” Compose `not` twice. The inner one negates a predicate on **one element**. The outer one negates an answer about **the whole list**.

```ts
type Predicate<A> = (x: A) => boolean;
const some = <A,>(p: Predicate<A>) => (xs: readonly A[]) => xs.some(p);
const all = <A,>(p: Predicate<A>) => compose(not, some(compose(not, p)));
```

Try `all(even)([2,4,1,6])`. The first counterexample is 1, so the outer `not` turns `true` into `false`. On `[]`, there is no counterexample and the result is `true`. If the nested expression slows you down, name `compose(not, p)` as `fails` and read the rest as `compose(not, some(fails))`.

The same `fails` finds a boundary. For `"abc def"`, the first nonletter is the space. `takeWhile isAlpha` gives `"abc"`, `dropWhile isAlpha` gives `" def"`, and `filter isAlpha` gives `"abcdef"`. Change the predicate to `isSpace` and `dropWhile isSpace "  abc"` gives `"abc"`. The TypeScript examples cover ASCII letters and ordinary spaces only.

## Values over time

The cold source supplies 2, 4, 1 and 6 at 1, 3, 5 and 7 ms. It completes at 9 ms. Each subscription starts a fresh run at 0 ms on the same virtual clock. Nothing is shared.

First compose two functions on a value, then lift the result with `map`. Compare that with composing two operators on a stream.

```ts
source$.pipe(map(odd))
source$.pipe(map(even), map(not))
```

Both deliver `false, false, true, false` at the four input times and complete at 9 ms. For these pure, value-only functions, composing before or after lifting gives the same outputs and subscription interval.

Now keep the same source and use `even` in five different questions. **At 5 ms, which readers close, which keep listening, and who receives the 1?**

| Haskell | RxJS pipeline inside `source$.pipe(…)` | Output | Completes |
| --- | --- | --- | --- |
| `all even` | `every(even)` | `false` at 5 ms | 5 ms |
| `any even` | `findIndex(even), map(i => i >= 0)` | `true` at 1 ms | 1 ms |
| `takeWhile even` | `takeWhile(even)` | 2, 4 at 1, 3 ms | 5 ms |
| `dropWhile even` | `skipWhile(even)` | 1, 6 at 5, 7 ms | 9 ms |
| `filter even` | `filter(even)` | 2, 4, 6 at 1, 3, 7 ms | 9 ms |

The arrival of 1 closes `takeWhile` and starts the output of `skipWhile`. The later 6 explains the difference. After the boundary, `skipWhile` lets every value through. `filter` keeps testing each arrival.

### Change the ending

| Source or reader | What changes? |
| --- | --- |
| Only 2 and 4, completion at 5 ms | `every(even)` yields `true`. Searching for an odd value gives index −1, mapped to `false`. Both wait for completion. |
| Empty, completion at 3 ms | `all` gives `true`, `any` gives `false`, and both prefix operations complete without emitting a value. |
| Failure at 6 ms | `skipWhile` has sent 1 and `filter` has sent 2 and 4. Both report the error. The other three readers have already closed. |
| Cancel at 4 ms | `takeWhile` has delivered 2 and 4. `skipWhile`, `every(even)` and the search for an odd value are still waiting. Cancellation closes these four connections without a completion or error notification. |

## Verification

With Node.js 24, run these commands in a folder containing [predicates.mts](predicates.mts).

```bash
npm install --no-save --package-lock=false rxjs@7.8.2
node predicates.mts
```

The checks cover all 1,093 lists of lengths zero through six over `{1,2,4}`. They compare the two ways to express the same composition, check the Boolean identities and verify that joining the prefix and suffix recovers the input. The virtual clock checks output and source subscription intervals for all 24 runs.
