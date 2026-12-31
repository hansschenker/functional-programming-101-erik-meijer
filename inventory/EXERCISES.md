# Exercise inventory

[Study journal](../README.md) · [Recordings](README.md) · [Book map](BOOK.md) · [Eight layers](PROGRESS.md) · [Exercises](EXERCISES.md) · [Browser inventory](https://netxpert.ch/functional-programming-101-erik-meijer/) · [Source archive](course.json)

**84 Haskell files in 11 homework sets.** 29 checked · 0 in progress · 55 open.

Each filename opens the original code. The topics and chapter links are our reading guide. Some files contain possible answers or partial definitions. [TU Delft’s guidance](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/README.md) warns of typos and recommends checking the MOOC question.

| Set | Files | Related chapter | Checked |
| --- | --- | --- | --- |
| [HW01](#hw01) | 4 | [1 · First Steps](README.md#chapter-1) | 3 |
| [HW03](#hw03) | 6 | [3 · Defining Functions](README.md#chapter-3) | 3 |
| [HW04](#hw04) | 10 | [4 · List Comprehensions](README.md#chapter-4) | 8 |
| [HW05](#hw05) | 8 | [5 · Recursive Functions](README.md#chapter-5) | 8 |
| [HW06](#hw06) | 13 | [6 · Higher Order Functions](README.md#chapter-6) | 7 |
| [HW07](#hw07) | 4 | [7 · Functional Parsers and Monads](README.md#chapter-7) | 0 |
| [HW08](#hw08) | 11 | [8 · Interactive Programs](README.md#chapter-8) | 0 |
| [HW09](#hw09) | 12 | [9 · Declaring Types and Classes](README.md#chapter-9) | 0 |
| [HW10](#hw10) | 4 | [10 · The Countdown Problem](README.md#chapter-10) | 0 |
| [HW11](#hw11) | 4 | [11 · Lazy Evaluation](README.md#chapter-11) | 0 |
| [HW12](#hw12) | 8 | No matching chapter | 0 |

There is no HW00 or HW02 directory in this snapshot. HW01 also revisits [quicksort from Chapter 0](../lessons/002/README.md#the-missing-equals-sign). HW12 has no corresponding recording or deck. File numbers follow the originals, including gaps.

## HW01

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW1_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex1.hs) | Names, div syntax and where clause layout | [✓](../lessons/004/exercises.md#repair-the-script) |
| [HW1_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex2.hs) | Alternative definitions of last | [✓](../lessons/004/exercises.md#select-the-last-value) |
| [HW1_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex3.hs) | Alternative definitions of init | [✓](../lessons/004/exercises.md#remove-the-last-value) |
| [HW1_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW01/HW1_Ex7.hs) | Quicksort variants and descending order | To do |

## HW03

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW3_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex0.hs) | Split a list into two halves | To do |
| [HW3_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex1.hs) | Safe alternatives to tail on empty lists | [✓](../lessons/008/exercises.md#safe-tail) |
| [HW3_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex2.hs) | Pattern matching for Boolean disjunction | [✓](../lessons/008/exercises.md#disjunction) |
| [HW3_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex3.hs) | Pattern matching for Boolean conjunction | [✓](../lessons/008/exercises.md#conjunction) |
| [HW3_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex7.hs) | Remove a list element by index | To do |
| [HW3_Ex8.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW03/HW3_Ex8.hs) | Trace take and drop in funct | To do |

## HW04

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW4_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex0.hs) | Sum the squares from 1 to 100 | [✓](../lessons/010/exercises.md#sum-of-squares) |
| [HW4_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex1.hs) | Define replicate with a list comprehension | [✓](../lessons/010/exercises.md#copies) |
| [HW4_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex2.hs) | Generate Pythagorean triples within a bound | [✓](../lessons/011/exercises.md#pythagorean-triples) |
| [HW4_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex3.hs) | Find perfect numbers using factors | [✓](../lessons/011/exercises.md#perfect-numbers) |
| [HW4_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex4.hs) | Compare nested comprehensions for ordered pairs | [✓](../lessons/010/exercises.md#nested-pairs) |
| [HW4_Ex5.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex5.hs) | Find matching positions with find and zip | [✓](../lessons/011/exercises.md#positions) |
| [HW4_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex6.hs) | Scalar product of two lists | [✓](../lessons/011/exercises.md#scalar-product) |
| [HW4_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex7.hs) | Shift and encode lowercase characters | To do |
| [HW4_Ex12.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex12.hs) | Interleave two lists with riffle | To do |
| [HW4_Ex13.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW04/HW4_Ex13.hs) | Define divides and enumerate divisors | [✓](../lessons/010/exercises.md#divisors) |

## HW05

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW5_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex0.hs) | Recursive definitions of exponentiation | [✓](../lessons/012/exercises.md#exponentiation) |
| [HW5_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex4.hs) | Recursive conjunction of a Boolean list | [✓](../lessons/012/exercises.md#conjunction) |
| [HW5_Ex5.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex5.hs) | Recursive alternatives for concatenating lists | [✓](../lessons/012/exercises.md#concatenation) |
| [HW5_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex6.hs) | Recursive definitions of replicate | [✓](../lessons/013/exercises.md#replication) |
| [HW5_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex7.hs) | Index a list using recursion | [✓](../lessons/013/exercises.md#indexing) |
| [HW5_Ex8.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex8.hs) | Test list membership recursively with elem | [✓](../lessons/013/exercises.md#membership) |
| [HW5_Ex9.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex9.hs) | Merge two lists in sorted order | [✓](../lessons/013/exercises.md#merge) |
| [HW5_Ex10.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW05/HW5_Ex10.hs) | Define merge sort using halve and merge | [✓](../lessons/013/exercises.md#merge-sort) |

## HW06

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW6_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex0.hs) | Compare compositions of map and filter | [✓](../lessons/014/exercises.md#which-values-does-the-predicate-see) |
| [HW6_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex1.hs) | Alternative definitions of all | [✓](../lessons/016/exercises.md#all) |
| [HW6_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex2.hs) | Alternative definitions of any | [✓](../lessons/016/exercises.md#any) |
| [HW6_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex3.hs) | Take a prefix with takeWhile | [✓](../lessons/016/exercises.md#takewhile) |
| [HW6_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex4.hs) | Skip a prefix with dropWhile | [✓](../lessons/016/exercises.md#dropwhile) |
| [HW6_Ex5.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex5.hs) | Define map using a fold | [✓](../lessons/015/exercises.md#derive-map) |
| [HW6_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex6.hs) | Define filter using a fold | [✓](../lessons/015/exercises.md#derive-filter) |
| [HW6_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex7.hs) | Fold decimal digits into an integer | To do |
| [HW6_Ex9.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex9.hs) | Convert a paired function with curry | To do |
| [HW6_Ex10.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex10.hs) | Convert a curried function with uncurry | To do |
| [HW6_Ex11.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex11.hs) | Split bits into groups with unfold | To do |
| [HW6_Ex12.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex12.hs) | Define map in terms of unfold | To do |
| [HW6_Ex13.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW06/HW6_Ex13.hs) | Define iterate in terms of unfold | To do |

## HW07

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW7_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW07/HW7_Ex4.hs) | Bind parsers and track unconsumed input | To do |
| [HW7_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW07/HW7_Ex6.hs) | Parse integers with an optional minus sign | To do |
| [HW7_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW07/HW7_Ex7.hs) | Parse a single-line comment | To do |
| [HW7_Ex8.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW07/HW7_Ex8.hs) | Parse expressions containing repeated subtraction | To do |

## HW08

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW8_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex1.hs) | Write a string one character at a time | To do |
| [HW8_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex2.hs) | Print a string followed by a newline | To do |
| [HW8_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex3.hs) | Read a line one character at a time | To do |
| [HW8_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex4.hs) | Combine input, transformation and output with interact | To do |
| [HW8_Ex5.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex5.hs) | Sequence actions and discard results | To do |
| [HW8_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex6.hs) | Sequence actions and collect results | To do |
| [HW8_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex7.hs) | Map an effectful function with mapM | To do |
| [HW8_Ex8.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex8.hs) | Filter with an effectful predicate using filterM | To do |
| [HW8_Ex9.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex9.hs) | Trace output from a monadic left fold | To do |
| [HW8_Ex10.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex10.hs) | Trace output from a monadic right fold | To do |
| [HW8_Ex11.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW08/HW8_Ex11.hs) | Lift a function with liftM | To do |

## HW09

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW9_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex0.hs) | Convert natural numbers to integers | To do |
| [HW9_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex1.hs) | Convert integers to natural numbers | To do |
| [HW9_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex2.hs) | Recursive addition of natural numbers | To do |
| [HW9_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex3.hs) | Recursive multiplication of natural numbers | To do |
| [HW9_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex4.hs) | Search an ordered tree with occurs | To do |
| [HW9_Ex5.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex5.hs) | Test whether a tree is balanced | To do |
| [HW9_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex6.hs) | Build a balanced tree from a list | To do |
| [HW9_Ex9.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex9.hs) | Alternative Monad instances for Maybe | To do |
| [HW9_Ex10.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex10.hs) | Alternative Monad instances for lists | To do |
| [HW9_Ex11.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex11.hs) | Alternative Monoid instances for lists | To do |
| [HW9_Ex12.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex12.hs) | Alternative Functor instances for Maybe | To do |
| [HW9_Ex13.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW09/HW9_Ex13.hs) | Alternative Foldable instances for lists | To do |

## HW10

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW10_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW10/HW10_Ex0.hs) | Generate choices from subsequences and permutations | To do |
| [HW10_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW10/HW10_Ex1.hs) | Remove one occurrence of a value | To do |
| [HW10_Ex2.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW10/HW10_Ex2.hs) | Test a number selection with isChoice | To do |
| [HW10_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW10/HW10_Ex3.hs) | Split a list into two nonempty parts | To do |

## HW11

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW11_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW11/HW11_Ex6.hs) | Define an infinite Fibonacci sequence | To do |
| [HW11_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW11/HW11_Ex7.hs) | Select a Fibonacci number by index | To do |
| [HW11_Ex8.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW11/HW11_Ex8.hs) | Find the first Fibonacci number above 1000 | To do |
| [HW11_Ex9.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW11/HW11_Ex9.hs) | Repeat a value in an infinite tree | To do |

## HW12

Exercises 4 and 5 have identical source content. Each retains its own link and progress.

| Source file | Topic | Progress |
| --- | --- | --- |
| [HW12_Ex0.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex0.hs) | Compare recursive list functions and folds | To do |
| [HW12_Ex1.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex1.hs) | Equations for addition on natural numbers | To do |
| [HW12_Ex3.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex3.hs) | Recursive definitions of replicate and all | To do |
| [HW12_Ex4.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex4.hs) | List concatenation equations for exercise 4 | To do |
| [HW12_Ex5.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex5.hs) | List concatenation equations for exercise 5 | To do |
| [HW12_Ex6.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex6.hs) | Equations for map and function composition | To do |
| [HW12_Ex7.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex7.hs) | Equations for length and concatenation | To do |
| [HW12_Ex9.hs](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/exercises/HW12/HW12_Ex9.hs) | Equations for length, take and repeat | To do |
