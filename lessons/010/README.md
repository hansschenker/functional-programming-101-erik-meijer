# Haskell Chapter 4 – List Comprehensions Part 1

[Course index](../../README.md) · [Watch the recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4) · [Transcript guide](transcript.md) · [Step through the generators](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/010) · [20 questions](questions.md) · [Exercises](exercises.md)

**Why do two generators ranging over three numbers produce only six pairs here?**

```haskell
[(x,y) | x <- [1..3], y <- [x..3]]
```

Read the clauses to the right of the bar from left to right. Choose `x`. Use it to decide where `y` starts. For every choice of `y`, return `(x,y)`.

| First choice | Second generator | Pairs produced |
| --- | --- | --- |
| `x = 1` | `[1..3]` | `(1,1), (1,2), (1,3)` |
| `x = 2` | `[2..3]` | `(2,2), (2,3)` |
| `x = 3` | `[3..3]` | `(3,3)` |

The rows contain **3 + 2 + 1 = 6** pairs. This is Meijer’s dependent generator at [07:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=449). [Run it one choice at a time](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/010), then switch to the guard. Look for the first point where the two calculations differ.

## Three questions for reading a comprehension

Start with the list `[4,2,3,2]`. We want the square of each even value.

```haskell
[x*x | x <- [4,2,3,2], even x]    -- [16,4,4]
```

| Question | Haskell | Role |
| --- | --- | --- |
| Where does each value come from? | `x <- [4,2,3,2]` | The generator binds `x` in turn. |
| Which choices survive? | `even x` | The guard keeps `4`, `2` and the second `2`. |
| What does each surviving choice contribute? | `x*x` | The result expression produces a square. |

The result expression is written first. To understand which values it receives, read the generators and guards first. This example is equivalent to `map (\x -> x*x) (filter even [4,2,3,2])`. See [Higher-Order Functions](../014/README.md) for the two operations.

## One idea across languages

At [06:22](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=382) Meijer points out how often this pattern occurs. Take the same four observations. For the set version, use their distinct values. For SQL, keep the input position as a column so that we can request the same order.

| Notation | Source | Selection | Result expression | Output |
| --- | --- | --- | --- | --- |
| Mathematical set comprehension | `x ∈ {4,2,3}` | `x` is even | `x²` | `{4,16}` |
| Haskell list comprehension | `x <- xs` | `even x` | `x*x` | `[16,4,4]` |
| Python list comprehension | `for x in xs` | `if x % 2 == 0` | `x*x` | `[16,4,4]` |
| C# LINQ to Objects | `from x in xs` | `where x % 2 == 0` | `select x*x` | `16, 4, 4` |
| SQL query | `FROM inputs` | `WHERE x % 2 = 0` | `SELECT x*x` | `16, 4, 4` with `ORDER BY pos` |

A set records membership. Listing `4` twice adds no information, and the order of the written elements has no significance. A list records every occurrence in sequence. A SQL query normally retains duplicate rows, and the order is unspecified without an explicit sort. In C#, the table describes a query over an in-memory array. A database provider can apply different rules.

<details>
<summary>Try the same input in Python, C# and SQL</summary>

```python
xs = [4, 2, 3, 2]
[x*x for x in xs if x % 2 == 0]   # [16, 4, 4]
{x*x for x in xs if x % 2 == 0}   # {4, 16} in either display order
```

```csharp
using System;
using System.Linq;

var xs = new[] { 4, 2, 3, 2 };
var squares = from x in xs
              where x % 2 == 0
              select x * x;
Console.WriteLine(string.Join(",", squares));
```

```sql
WITH inputs(pos, x) AS (VALUES (1,4), (2,2), (3,3), (4,2))
SELECT x*x AS square
FROM inputs
WHERE x % 2 = 0
ORDER BY pos
```

To see the effect of removing duplicates, use the same `WITH` clause and replace the query body with `SELECT DISTINCT x*x AS square FROM inputs WHERE x % 2 = 0 ORDER BY square`. This returns two rows, `4` and `16`.

See the [Haskell Report §3.11](https://www.haskell.org/onlinereport/haskell2010/haskellch3.html), Microsoft’s [from](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/from-clause) and [select](https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/select-clause) clauses, and PostgreSQL’s explanations of [duplicates](https://www.postgresql.org/docs/current/sql-select.html) and [ordering](https://www.postgresql.org/docs/current/queries-order.html).

</details>

## Which generator changes fastest?

Keep `(x,y)` fixed and move only the two generators.

```haskell
[(x,y) | x <- [1,2,3], y <- [4,5]]
-- [(1,4),(1,5),(2,4),(2,5),(3,4),(3,5)]

[(x,y) | y <- [4,5], x <- [1,2,3]]
-- [(1,4),(2,4),(3,4),(1,5),(2,5),(3,5)]
```

The second pair gives away the order. In the first list, `x` stays at `1` while `y` advances. In the second list, `y` stays at `4` while `x` advances. For these independent finite inputs the same six pairs occur, in different sequences.

The order has a stronger consequence with an infinite inner list. `take 4 [(x,y) | x <- [1,2], y <- [1..]]` gives `[(1,1),(1,2),(1,3),(1,4)]`. No finite prefix reaches `x = 2` because the first row never ends.

## Dependent range or guard

```haskell
dependent n = [(x,y) | x <- [1..n], y <- [x..n]]
guarded n   = [(x,y) | x <- [1..n], y <- [1..n], y >= x]
```

For each fixed `x`, keeping just the values of `[1..n]` that satisfy `y >= x` leaves `[x..n]` in the same order. This proves equality row by row. For a nonnegative bound `n`, the first version has `n*(n+1)/2` candidate pairs. The second has `n*n` before the guard. These counts describe the choices in the source expressions. Compiler performance is a separate question.

At `n = 3`, the fourth candidate reveals the difference. The dependent version goes straight to `(2,2)`. The guarded version tests `(2,1)` and discards it. In the dependent version, moving `y <- [x..n]` ahead of the binding of `x` would put `x` out of scope.

<details>
<summary>Where does the same dependency appear in LINQ and SQL?</summary>

A second LINQ source can use the current value of `x`. The second argument to `Enumerable.Range` is a count. Starting at `x` and taking `4 - x` numbers ends at three.

```csharp
var pairs = from x in Enumerable.Range(1, 3)
            from y in Enumerable.Range(x, 4 - x)
            select new { x, y };
```

In SQL the guarded version is particularly direct. The two aliases provide the choices, the condition keeps the upper triangle and the final clause specifies the order. The database can choose its own execution plan.

```sql
WITH numbers(v) AS (VALUES (1), (2), (3))
SELECT a.v AS x, b.v AS y
FROM numbers AS a CROSS JOIN numbers AS b
WHERE b.v >= a.v
ORDER BY a.v, b.v
```

Both queries produce the six pairs in the opening table. Try reversing only the two sort keys in SQL. The first two pairs stay the same. The third changes from `(1,3)` to `(2,2)`.

</details>

## Flatten one level

```haskell
flatten :: [[a]] -> [a]
flatten xss = [x | xs <- xss, x <- xs]
```

The first generator chooses a list. The second chooses each element of that particular list. In `flatten [[1,2],[],[3,4]]`, the empty middle row contributes zero elements. The result is `[1,2,3,4]`. This is the behavior of `concat`.

The same structure explains the opening example. Each `x` contributes a whole row, and the surrounding expression joins those rows in order.

```haskell
concatMap (\x -> [(x,y) | y <- [x..3]]) [1..3]
```

## Build a predicate from a list

Meijer closes with three small definitions. Start with a positive integer and keep exactly the candidates that divide it evenly.

```haskell
factors n = [d | d <- [1..n], n `mod` d == 0]
prime n   = factors n == [1,n]
primes n  = [x | x <- [2..n], prime x]
```

| Input | Factors | What decides the answer? |
| --- | --- | --- |
| `1` | `[1]` | `[1]` is shorter than `[1,1]`. |
| `7` | `[1,7]` | The list matches `[1,7]` exactly. |
| `15` | `[1,3,5,15]` | The second element already differs from `15`. |

As Hutton points out, `prime 15` can return `False` as soon as it finds `3`. Printing the entire factor list asks for more work than comparing its prefix. This is a small example of [demand in Haskell](../008/README.md#what-the-truth-table-misses).

## Follow the recording

| Replay | [TU Delft slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter4.pdf) | Topic | [Hutton · second edition](https://netxpert.ch/functional-programming-101-erik-meijer/#book/010) |
| --- | --- | --- | --- |
| [02:59](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=179) | 2–3 | Sets, lists and squares | §5.1 · PDF p. 70 |
| [04:27](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=267) | 4–6 | Multiple generators and order | §5.1 · pp. 70–71 |
| [07:29](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=449) | 7–8 | Dependent generators and `concat` | §5.1 · p. 71 |
| [10:04](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=604) | 9 | Guards and even numbers | §5.2 · pp. 71–72 |
| [11:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week2/FP101x-chapter4-part1-video.720.mp4#t=663) | 10–12 | Factors and primes | §5.2 · p. 72 |
| [Practice](exercises.md) | HW04 | Squares, copies, nested pairs and divisors | §§5.2, 5.7 · pp. 72, 81–82 |

Run `ghci Comprehensions.hs` in this folder and enter `main` to repeat the [worksheet checks](Comprehensions.hs). The [optional companion](experiment.md) asks when the second row may begin if each row arrives over time.

## Essential statement

**A generator supplies choices, a guard keeps some of them, and the result expression says what each surviving choice contributes. In a list, the order of those choices is part of the answer.**

[Previous · Chapter 3, Part 2 · Defining Functions](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/009) · [Next · Chapter 4, Part 2 · List Comprehensions](../011/README.md)
