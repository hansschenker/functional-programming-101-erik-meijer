# 005 · Types and Classes, Part 1

[Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4) · [Transcript guide](transcript.md) · [Slides 1–10](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter2.pdf) · [30 questions](questions.md) · [Predict the type](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/005) · [Book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book/005)

*Programming in Haskell Chapter 6 - Types and Classes Part 1* is the earlier recording title. The 2015 TU Delft archive calls it **Chapter 2, Part 1**. The two subtitle files have the same 204 cue timings. In Graham Hutton’s second edition the reading is **Chapter 3, §§3.1–3.4**.

## Can a name lose its flag?

Ada is present and Bo is absent. Here are two ways to record the very same facts.

```haskell
rows    = [("Ada", True), ("Bo", False)]
columns = (["Ada", "Bo"], [True, False])
```

Now erase Bo’s flag. Which version still passes the type checker?

| Shape | Type | What the type requires |
| --- | --- | --- |
| List of pairs | `[(String, Bool)]` | Every row has a name and a flag. |
| Pair of lists | `([String], [Bool])` | There are two lists. Each has its own element type. |

With the second shape, `(["Ada","Bo"],[True])` is perfectly legal. Try `zip ["Ada","Bo"] [True]` in GHCi. You get `[("Ada",True)]`. The shorter list has run out, so Bo disappears.

The first shape makes a missing field visible to the compiler. It still leaves us responsible for the facts. We could enter the wrong flag or leave out a whole row. **Choose the type by asking which mistake you want the compiler to catch.**

## What is a type?

At [00:31](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=31) Erik Meijer groups food by shared properties. At [01:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=87) he applies the idea to programming. A type names a collection of related values. It helps us decide what an expression can deliver and which operations can use the result.

| Ask GHCi | What we learn |
| --- | --- |
| `not False` | The value is `True`. |
| `:type not False` | The expression has type `Bool`. GHCi need not evaluate it to find out. |
| `:type 1 + False` | Type error. In the standard environment, `Bool` has no `Num` instance. |

Read `e :: t` as “expression `e` has type `t`.” The two colons belong to Haskell syntax. The single colon in `:type` introduces a GHCi command. **Inference** means working out a type from the expression and the types of its parts. For instance, `False` fits the input of `not`, whose result is a `Bool`.

### What a type can promise

A compiler first has to parse the expression. Then it has to find compatible types. Only evaluation tries to produce a result. You can separate these steps yourself.

```haskell
:type if True then True else 'x'
:type (1 `div` 0 :: Int)
1 `div` 0 :: Int
```

The first expression has valid syntax. It fails type checking because the two branches disagree, even though evaluation would select the first one. The second command succeeds. The third asks for a value and raises a divide-by-zero exception.

This is the qualification to **type soundness** at [06:45](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=405). In ordinary safe Haskell, **if** a well-typed expression produces a value, that value has the promised type. An expression can also fail or run forever. Meijer briefly mentions bottom (`⊥`) at [02:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=124). We count only fully defined values below.

## Six familiar types

| Type | Try this | What to notice |
| --- | --- | --- |
| `Bool` | `not False` | Two possible logical answers. |
| `Char` | `'F'` | Single quotes enclose one character. |
| `String` | `"FP" == ['F','P']` | The result is `True`. `String` is a synonym for `[Char]`. |
| `Int` | `maxBound :: Int` | A bounded, machine-sized integer type. |
| `Integer` | `length (show (product [1..500] :: Integer))` | The exact value of 500 factorial takes 1,135 decimal digits. |
| `Float` | `1 / 3 :: Float` | A floating-point approximation. |

## Read the outer brackets first

Cover the last two columns. For each expression, name the outer structure before inspecting its contents.

| Expression | Type | Read it aloud |
| --- | --- | --- |
| `[False,True,False]` | `[Bool]` | A list whose elements are Booleans |
| `(False,True,False)` | `(Bool,Bool,Bool)` | A triple with a Boolean in each position |
| `(False,'a',True)` | `(Bool,Char,Bool)` | A triple with a character in the middle |
| `[['a'],['b','c']]` | `[[Char]]` | A list of strings with different lengths |
| `('a',(False,'b'))` | `(Char,(Bool,Char))` | A pair whose second component is another pair |
| `(True,['a','b'])` | `(Bool,[Char])` | A flag and a string |

The list type names one element type. It leaves the length open. A tuple type records its number of positions and the type at each one. Positions may have the same type. Parentheses around one expression simply group it. `('a')` still has type `Char`.

## Counting inhabitants

You asked whether “set” would make the idea more precise. For counting distinct, fully defined values, the set model is useful. `Bool` has two inhabitants. `[True,True]` is one list value containing two occurrences of the same Boolean. Repeating a value in a list leaves the set of Boolean values unchanged.

| Type or restriction | Count | Reason |
| --- | ---: | --- |
| `()` | 1 | The unit value `()` |
| `Bool` | 2 | `False` or `True` |
| `(Bool,Bool)` | 4 | Two independent choices at each of two positions |
| `(Bool,Bool,Bool)` | 8 | Three independent choices |
| Boolean lists of exactly three elements | 8 | The same choices, with length fixed by our question |
| Finite values of `[Bool]` | Infinitely many | Every length, including zero, gives more possibilities |

A triple of Booleans and a length-three Boolean list have the same count. Only the triple carries the three-position requirement in its type. [Generate the possibilities](exercises.md#count-the-possibilities) and compare `[]` with `[[]]`.

## Read and practise

| Recording | Slides | Hutton, second edition · PDF pages |
| --- | --- | --- |
| [01:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=87) · Types, errors and inference | 2–5 | §3.1, pp. 42–43 |
| [07:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=423) · Basic types | 6 | §3.2, pp. 44–45 |
| [08:36](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=516) · Lists and nesting | 7–8 | §3.3, p. 46 |
| [10:54](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week1/FP101x-chapter2-part1-video.720.mp4#t=654) · Tuples and positions | 9–10 | §3.4, pp. 46–47 |

Start with [12 type predictions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/005). Then try the [slide and book exercises](exercises.md) in [Types.hs](Types.hs). The [Ask discussion](questions.md#youtube-ask-follow-ups) extends the lecture to cardinality, interfaces, polymorphism and kinds. The [optional experiment](experiment.md) follows the attendance rows over time.

## Essential Statements

> **A type tells us what kind of value an expression can produce. Type inference lets the compiler work this out before evaluation.**

> **A list repeats one element type. A tuple gives each position a type of its own.**

> **The way we group values determines which relationships the type checker can enforce.**

[Previous · First Steps, Part 2](../004/README.md) · [Next · Types and Classes, Part 2 · Function types](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/006)
