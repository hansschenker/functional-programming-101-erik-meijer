# 005 · 30 questions on types and classes

[Lesson](README.md) · [Transcript guide](transcript.md) · [Try the predictions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/005) · [Exercises](exercises.md)

Questions 1–12 revisit Part 1. Questions 13–30 are our answers to themes from the learner’s YouTube Ask discussion with Gemini. We grouped repeated prompts and checked the examples. The later questions go beyond this recording.

## Lecture review

<details>
<summary>1. What does the food pyramid explain?</summary>

At [00:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=31) the groups have shared properties. Meijer uses that familiar classification to introduce a type as a name for related values. His example is `Bool`.

</details>

<details>
<summary>2. How do I read e :: t?</summary>

“Expression `e` has type `t`.” For instance `not False :: Bool` says what kind of result to expect. Evaluating `not False` gives the particular result `True`.

</details>

<details>
<summary>3. What does the compiler infer in not False?</summary>

`not` expects a Boolean. `False` is a Boolean, so the application fits. Its result has type `Bool`. See [06:09](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=369).

</details>

<details>
<summary>4. Why does 1 + False fail?</summary>

In the usual Prelude, both inputs to `(+)` must have the same numeric type. `False` fixes that type to `Bool`. There is no standard `Num Bool` instance, so GHCi rejects the expression.

</details>

<details>
<summary>5. Can a valid expression fail before evaluation?</summary>

An expression can be valid syntax and still be ill-typed. Try `:type if True then True else 'x'`. The Boolean and character branches must agree even though only the first would run.

</details>

<details>
<summary>6. How can I ask for a type without running the expression?</summary>

Compare `:type (div 1 0 :: Int)` with `div 1 0 :: Int`. The first reports `Int`. The second tries to divide by zero. The lecture demonstrates the distinction at [05:55](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=355) using `not False`.

</details>

<details>
<summary>7. What does type soundness guarantee?</summary>

In safe Haskell, when a well-typed expression produces a value, that value agrees with its type. An expression might fail or never finish. A well-typed program can still make a mistake such as counting absences instead of attendances.

</details>

<details>
<summary>8. How do Char and String differ?</summary>

`'F'` is one character. `"F"` is a list containing one character. `String` and `[Char]` name the same type. `["F"]` adds another list layer.

</details>

<details>
<summary>9. Why use Integer for 500 factorial?</summary>

`Int` has fixed bounds. `Integer` can grow as memory permits. In GHCi, `length (show (product [1..500] :: Integer))` gives `1135`. A fixed-width calculation risks overflow.

</details>

<details>
<summary>10. What does the type [Bool] say about length?</summary>

Nothing. `[]`, `[True]` and `[False,True]` can all have that type. A lazy definition such as `repeat True` can even supply an infinite list of Booleans.

</details>

<details>
<summary>11. How can inner lists have unequal lengths?</summary>

`[['a'],['b','c']]` has type `[[Char]]`. Both inner lists have type `[Char]`. Length never enters that element type. Compare slide 8 at [10:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=631).

</details>

<details>
<summary>12. Do the positions in a tuple have to differ in type?</summary>

No. `(True,False)` has type `(Bool,Bool)`. The positions can differ as in `(True,'F')`, and a position can itself contain a pair. Count only commas at the outer level.

</details>

## YouTube Ask follow-ups

### Sets, counting and type errors

<details>
<summary>13. Is a type a set or a collection?</summary>

“Collection” gives the lecture’s intuition. For counting distinct fully defined values, a set is a useful model. `Bool` then has exactly two members. A set of possible values and a list value containing repeated elements answer different questions.

</details>

<details>
<summary>14. How can a list repeat True if the type contains it only once?</summary>

The two positions in `[True,True]` independently choose a value from `Bool`. The result is one inhabitant of `[Bool]`. Repetition describes the list’s contents.

</details>

<details>
<summary>15. Is a category the same thing as a type?</summary>

In the food example, “category” is an everyday classification. A mathematical category also specifies arrows between objects, identities and composition. Types and functions can serve as the objects and arrows in a suitable model. That extra structure goes beyond the food analogy.

</details>

<details>
<summary>16. How does cardinality help us understand tuples?</summary>

Cardinality counts distinct inhabitants. Count fully defined values here. A pair of independent Boolean positions has `2 × 2 = 4` possible values. A triple has eight. Unit `()` has just one. [Generate the combinations](exercises.md#count-the-possibilities).

</details>

<details>
<summary>17. How many Boolean lists and strings are there?</summary>

For length `n` there are `2^n` Boolean lists. Allow every finite length and the set of finite Boolean lists is countably infinite. So is the set of finite strings over the finite `Char` alphabet. Haskell can also describe infinite lists, so always state the finite-length assumption.

</details>

<details>
<summary>18. Which basic types have a finite range?</summary>

`Bool`, `Char`, `Int` and the machine representation of `Float` are finite. On the GHC build checked here, `fromEnum (maxBound :: Char) + 1` gives 1,114,112 code points and `Int` has 64 bits. `Integer` models the unbounded mathematical integers, subject to available resources. A count of floating-point bit patterns needs a convention for NaNs and signed zero.

</details>

<details>
<summary>19. Is bottom a third Boolean answer?</summary>

At [02:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=124) Meijer briefly introduces `⊥`. It represents failure to deliver a defined value, including divergence. It supplies no third constructor for pattern matching alongside `True` and `False`. Partial lists can also have undefined elements or tails. See the [Haskell report on expressions](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html).

</details>

<details>
<summary>20. Is a type error itself a type?</summary>

In `1 + False`, the error is a compiler diagnostic. No expression result of type `Error` appears. If a program needs a failure as ordinary data, we can choose a type such as `Either String Int` and deliberately return `Left "missing"` or `Right 3`.

</details>

### Typing, classes and kinds

<details>
<summary>21. Are static, dynamic, optional and structural typing alternatives?</summary>

They address different questions. Static and dynamic concern when checking happens. Structural and nominal concern how compatibility is decided. Optional checking concerns how much checking a programmer elects to use. Optional annotations are a separate matter. Haskell statically checks an inferred definition even when we omit its signature.

</details>

<details>
<summary>22. Is a Haskell type class like an interface?</summary>

Both can specify required operations. In `Eq a => a -> a -> Bool`, the constraint says we have equality for the chosen type `a`. An instance supplies that implementation. `Eq` alone cannot be used as the type of a value. [Part 3](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/007) takes up constraints.

</details>

<details>
<summary>23. What does polymorphic mean for lists?</summary>

In `[a]`, `a` can stand for different element types in different uses. Within one list the elements must agree. `:type []` gives `[a]`. In `True : []`, the surrounding use selects `Bool`.

</details>

<details>
<summary>24. Can one list carry both flags and characters?</summary>

Choose a single element type with alternatives. `[Left True, Right 'F']` has type `[Either Bool Char]`. If every record needs both, choose `[(Bool,Char)]`. This distinction separates a choice from a pair.

</details>

<details>
<summary>25. How is a type constructor different from a value constructor?</summary>

In `Just True :: Maybe Bool`, `Just` constructs a value and `Maybe` constructs a type. Use `:type Just` for the first and `:kind Maybe` for the second. The notation `[]` is also used at both levels. Context decides which meaning applies.

</details>

<details>
<summary>26. What changes with higher-kinded polymorphism?</summary>

Ordinary `a` in `[a]` stands for a type of values. In `f a` the variable `f` can stand for a type constructor such as `Maybe` or the list constructor `[]`. Both take one type to produce a type. GHCi 9.6.6 writes this kind as `* -> *`. The modern spelling uses `Type -> Type`.

</details>

<details>
<summary>27. Is Monad itself the type constructor in this example?</summary>

Try `:kind []`, `:kind Maybe` and `:kind Monad`. The first two have kind `* -> *`. `Monad` has kind `(* -> *) -> Constraint`. It takes a constructor of that first kind and forms a constraint. The list and `Maybe` instances determine how dependent steps combine.

</details>

### Connecting the ideas

<details>
<summary>28. How does chaining a list differ from chaining Maybe?</summary>

Run `[1,2] >>= (\x -> [x,-x])` to get `[1,-1,2,-2]`. List bind runs each choice and concatenates the resulting lists. `Just 2 >>= (\x -> Just (x + 1))` gives `Just 3`. Starting with `Nothing` skips the dependent step. Haskell’s `Maybe` plays the role often called Option.

</details>

<details>
<summary>29. Could another language provide an equivalent of GHCi’s :type?</summary>

A tool can ask a compiler for the inferred type at a position in a program. For example, in TypeScript an editor hover can display it. With `const flag = true`, `type Flag = typeof flag` queries the static type, while the JavaScript expression `typeof flag` gives the runtime string `"boolean"`. The [TypeScript type query](https://www.typescriptlang.org/docs/handbook/2/typeof-types.html) is restricted to identifiers and their properties.

</details>

<details>
<summary>30. Does an Observable of values work like a list or Maybe?</summary>

Each lets us describe a next step that depends on a value. With an Observable the values can arrive over time, and the policy for overlapping work matters. For instance, `concatMap` queues the next branch until the active one completes. The element type alone leaves timing, errors, cancellation and sharing open. See the [separate experiment](experiment.md#values-over-time).

</details>

[Haskell report · Types and classes](https://www.haskell.org/onlinereport/haskell2010/haskellch4.html) · [Next · Function types](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006)
