# FP101x · Reading guide

[Study journal](../README.md) · [Recordings](README.md) · [Book map](BOOK.md) · [Eight layers](PROGRESS.md) · [Exercises](EXERCISES.md) · [Browser inventory](https://netxpert.ch/functional-programming-101-erik-meijer/) · [Source archive](course.json)

Graham Hutton, [*Programming in Haskell*](https://doi.org/10.1017/9781316784099), second edition (2016). [Search the interactive book map](https://netxpert.ch/functional-programming-101-erik-meijer/#book) · [Mapping data](book.json)

We matched each part in [TU Delft’s course repository](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/README.md) at [2636517d](https://github.com/fptudelft/FP101x-Content-2015/commit/2636517d418abe57cf13a7cdcadcf698d2d27a7c) to the second edition by topic and example. The 2015 course predates this edition. The matches and study questions are our own. Related sections offer practice or background.

Pages count from the cover of the 361-page PDF in `book/programming-in-haskell-2nd.pdf`. The first page listed is where the section begins. Use section numbers with other copies. Select a lesson ID to open that reading in the browser.

| TU Delft chapter | Lessons | Hutton chapter |
| --- | --- | --- |
| [0 · Introduction](#chapter-0) | 001–002 | 1 · Introduction |
| [1 · First Steps](#chapter-1) | 003–004 | 2 · First steps |
| [2 · Types and Classes](#chapter-2) | 005–007 | 3 · Types and classes |
| [3 · Defining Functions](#chapter-3) | 008–009 | 4 · Defining functions |
| [4 · List Comprehensions](#chapter-4) | 010–011 | 5 · List comprehensions |
| [5 · Recursive Functions](#chapter-5) | 012–013 | 6 · Recursive functions |
| [6 · Higher Order Functions](#chapter-6) | 014–016 | 7 · Higher-order functions |
| [7 · Functional Parsers and Monads](#chapter-7) | 017–019 | 13 · Monadic parsing |
| [8 · Interactive Programs](#chapter-8) | 020–021 | 10 · Interactive programming |
| [9 · Declaring Types and Classes](#chapter-9) | 022–024 | 8 · Declaring types and classes |
| [10 · The Countdown Problem](#chapter-10) | 025–027 | 9 · The countdown problem |
| [11 · Lazy Evaluation](#chapter-11) | 028–029 | 15 · Lazy evaluation |

## Chapter 0

[Introduction](README.md#chapter-0)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [001](https://netxpert.ch/functional-programming-101-erik-meijer/#book/001) · Part 1 | **§1.2** Functional programming · p. 22 | **§1.1** Functions · p. 21<br>**§1.3** Features of Haskell · p. 24 | In sum [1..10], which expression produces the list and which function consumes it? Compare Hutton’s general case with n in place of 10. |
| [002](https://netxpert.ch/functional-programming-101-erik-meijer/#book/002) · Part 2 | **§1.4** Historical background · p. 26<br>**§1.5** A taste of Haskell · p. 28 | **§1.7** Exercises · p. 32 · Exercise 5 | Trace quicksort on [2,2,1]. Where does the second 2 go if both partitions use strict comparisons? |

## Chapter 1

[First Steps](README.md#chapter-1)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [003](https://netxpert.ch/functional-programming-101-erik-meijer/#book/003) · Part 1 | **§2.1** Glasgow Haskell Compiler · p. 33<br>**§2.2** Installing and starting · p. 33<br>**§2.3** Standard prelude · p. 34<br>**§2.4** Function application · p. 36 | — | Try head (tail [1,2,3]) in GHCi. Which function runs on the original list? |
| [004](https://netxpert.ch/functional-programming-101-erik-meijer/#book/004) · Part 2 | **§2.5** Haskell scripts · p. 36 | **§2.7** Exercises · p. 40 · Exercises 1 and 3–5, pp. 40–41 | Put two definitions in a script. Change the indentation of one, reload in GHCi and check which definitions belong together. |

## Chapter 2

[Types and Classes](README.md#chapter-2)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [005](https://netxpert.ch/functional-programming-101-erik-meijer/#book/005) · Part 1 | **§3.1** Basic concepts · p. 42 · Type inference, type errors and :type, pp. 42–43<br>**§3.2** Basic types · p. 44 · Basic types and numeric precision, pp. 44–45<br>**§3.3** List types · p. 46 · Length, the empty list and nested lists, p. 46<br>**§3.4** Tuple types · p. 46 · Tuple positions, pairs of lists and lists of pairs, pp. 46–47 | **§3.11** Exercises · p. 58 · Exercise 1, the list examples in exercise 2 and the GHCi check in exercise 4, pp. 58–59 | Can a name lose its flag? Compare a list of pairs with a pair of lists. Which shape enforces one flag per name? |
| [006](https://netxpert.ch/functional-programming-101-erik-meijer/#book/006) · Part 2 | **§3.5** Function types · p. 47 · Function types, pairs and lists, pp. 47–48<br>**§3.6** Curried functions · p. 48 · Curried functions, partial application and grouping, pp. 48–50 | **§2.4** Function application · p. 36 · Function application, p. 36<br>**§3.11** Exercises · p. 58 · Exercises 2–4, selected functions and GHCi checks, pp. 58–59<br>**§4.5** Lambda expressions · p. 65 · Explicit lambda expressions, pp. 65–66<br>**§4.8** Exercises · p. 68 · Exercise 7, rewrite mult using lambdas, p. 69 | Stop at mult 2 3. What type remains? Give it a name and reuse it. Why do type arrows group right and applications group left? |
| [007](https://netxpert.ch/functional-programming-101-erik-meijer/#book/007) · Part 3 | **§3.7** Polymorphic types · p. 50<br>**§3.8** Overloaded types · p. 51<br>**§3.9** Basic classes · p. 52 | **§3.11** Exercises · p. 58 · Exercise 4 on p. 59 | Predict the types of length, (==) and (+). Which operations require a type class constraint? Check with :type in GHCi. |

## Chapter 3

[Defining Functions](README.md#chapter-3)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [008](https://netxpert.ch/functional-programming-101-erik-meijer/#book/008) · Part 1 | **§4.2** Conditional expressions · p. 61<br>**§4.3** Guarded equations · p. 61<br>**§4.4** Pattern matching · p. 62 | **§4.8** Exercises · p. 68 · Exercises 3–6 · Safe tail, disjunction and conjunction, pp. 68–69 | Write the same decision with an if expression and with guards. Which list cases can you recognize directly by pattern matching? |
| [009](https://netxpert.ch/functional-programming-101-erik-meijer/#book/009) · Part 2 | **§4.5** Lambda expressions · p. 65<br>**§4.6** Operator sections · p. 66 | — | Rewrite the operator section (+1) as a lambda. What argument does each version still need? |

## Chapter 4

[List Comprehensions](README.md#chapter-4)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [010](https://netxpert.ch/functional-programming-101-erik-meijer/#book/010) · Part 1 | **§5.1** Basic concepts · p. 70 · Generator order, dependent ranges and concat, pp. 70–71<br>**§5.2** Guards · p. 71 · Even values, factors and primes, pp. 71–72. See find on p. 73 before Part 2. | **§5.7** Exercises · p. 80 · Exercises 1 and 4 · Squares and copies, p. 81. Exercise 7 · Nested generators, p. 82. | How can a dependent generator and a guard produce the same six pairs while visiting different numbers of candidates? |
| [011](https://netxpert.ch/functional-programming-101-erik-meijer/#book/011) · Part 2 | **§5.3** The zip function · p. 73 · Neighbors, order and positions, pp. 73–74<br>**§5.4** String comprehensions · p. 74 · Strings and lowercase letters, pp. 74–75 | **§5.7** Exercises · p. 80 · Exercises 8–9 · Positions and scalar product, p. 82. Review 5–6 · Triples and perfect numbers, p. 81. | Why do we number the characters in "banana" before selecting the occurrences of the letter a? |

## Chapter 5

[Recursive Functions](README.md#chapter-5)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [012](https://netxpert.ch/functional-programming-101-erik-meijer/#book/012) · Part 1 | **§6.1** Basic concepts · p. 83 · Factorial and induction, pp. 83–84<br>**§6.2** Recursion on lists · p. 85 · Product, length, reverse and append, pp. 85–87<br>**§6.3** Multiple arguments · p. 88 · Zip and drop, pp. 88–89 | **§6.8** Exercises · p. 97 · Exercises 1–3, 5 (length and drop), 6a–b, pp. 97–98<br>**§7.3** The foldr function · p. 104 · Abstract the recursion over the tail, pp. 104–106<br>**§7.4** The foldl function · p. 107 · Iteration with an accumulator, p. 107 | When a guard skips a value, what advances? Compare a recursive call on the tail with a call that carries an updated product. |
| [013](https://netxpert.ch/functional-programming-101-erik-meijer/#book/013) · Part 2 | **§6.4** Multiple recursion · p. 89 · Multiple recursion and quicksort, p. 89<br>**§6.8** Exercises · p. 97 · Exercise 6c–e, p. 98. Optional merge and merge sort, exercises 7–8, pp. 98–99 | **§1.5** A taste of Haskell · p. 28 · Quicksort trace on [3,5,1,4,2], pp. 29–30<br>**§1.7** Exercises · p. 32 · Exercise 5 on equal values, p. 32<br>**§3.9** Basic classes · p. 52 · The equality class Eq, p. 52 | Which guard keeps the second copy of the pivot? Compare the information needed to select position 2 with the information needed to find the value 2. |

## Chapter 6

[Higher Order Functions](README.md#chapter-6)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [014](https://netxpert.ch/functional-programming-101-erik-meijer/#book/014) · Part 1 | **§7.1** Basic concepts · p. 100<br>**§7.2** Processing lists · p. 101 | **§7.9** Exercises · p. 118 · Exercise 1 | Trace twice (+1) 3. How does passing a function to map differ from passing a predicate to filter? |
| [015](https://netxpert.ch/functional-programming-101-erik-meijer/#book/015) · Part 2 | **§7.3** The foldr function · p. 104 | **§7.4** The foldl function · p. 107 · Compare the two groupings with subtraction<br>**§7.9** Exercises · p. 118 · Exercise 3 · Derive map and filter with foldr | Compare sum and length as right folds. Which value replaces the empty list, and what does each step do with the head? |
| [016](https://netxpert.ch/functional-programming-101-erik-meijer/#book/016) · Part 3 | **§7.5** The composition operator · p. 109 · Function composition, identity and associativity, pp. 109–110<br>**§7.2** Processing lists · p. 101 · Map, all, any and the prefix functions, pp. 101–104 | **§2.4** Function application · p. 36 · Compare f g x and f (g x), p. 36<br>**§3.6** Curried functions · p. 48 · Application and type arrows, p. 49<br>**§7.3** The foldr function · p. 104 · Revisit the foldr step, pp. 104–106<br>**§7.9** Exercises · p. 118 · Exercise 2a–d, p. 118 | Addition makes another number. Composition makes another function. What type connects not and even? Can you swap them? |

## Chapter 7

[Functional Parsers and Monads](README.md#chapter-7)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [017](https://netxpert.ch/functional-programming-101-erik-meijer/#book/017) · Part 1 | **§13.1** What is a parser? · p. 212<br>**§13.2** Parsers as functions · p. 213<br>**§13.3** Basic definitions · p. 214<br>**§13.5** Making choices · p. 217 | **§13.4** Sequencing parsers · p. 215 | What remains of the input after item succeeds? Follow the choice of a second parser on failure. Hutton wraps the parsing function in a newtype. |
| [018](https://netxpert.ch/functional-programming-101-erik-meijer/#book/018) · Part 2 | **§13.4** Sequencing parsers · p. 215<br>**§13.5** Making choices · p. 217<br>**§13.6** Derived primitives · p. 218 | **§12.3** Monads · p. 198 · Bind and do notation<br>**§13.7** Handling spacing · p. 222 | Follow the unconsumed input through a do block. Meijer’s many1 corresponds to Hutton’s some. How many matches does many require? |
| [019](https://netxpert.ch/functional-programming-101-erik-meijer/#book/019) · Part 3 | **§13.8** Arithmetic expressions · p. 223 | **§13.7** Handling spacing · p. 222 | Trace 2*3+4 through the expression, term and factor parsers. Which grammar rule gives multiplication priority? |

## Chapter 8

[Interactive Programs](README.md#chapter-8)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [020](https://netxpert.ch/functional-programming-101-erik-meijer/#book/020) · Part 1 | **§10.1** The problem · p. 153<br>**§10.2** The solution · p. 154<br>**§10.3** Basic actions · p. 155<br>**§10.4** Sequencing · p. 156<br>**§10.5** Derived primitives · p. 157 | **§12.3** Monads · p. 198 | Build getLine from character actions. In a do block, which line obtains a value and which action displays it? |
| [021](https://netxpert.ch/functional-programming-101-erik-meijer/#book/021) · Part 2 | **§10.6** Hangman · p. 158 | **§5.4** String comprehensions · p. 74 | Separate the actions that read guesses from the pure function that reveals matching letters. Meijer calls it diff and Hutton calls it match. |

## Chapter 9

[Declaring Types and Classes](README.md#chapter-9)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [022](https://netxpert.ch/functional-programming-101-erik-meijer/#book/022) · Part 1 | **§8.1** Type declarations · p. 121<br>**§8.2** Data declarations · p. 122 | **§8.3** Newtype declarations · p. 124 | Compare a type synonym for a position with the constructors of Shape. Which declaration introduces a distinct type? |
| [023](https://netxpert.ch/functional-programming-101-erik-meijer/#book/023) · Part 2 | **§8.4** Recursive types · p. 125 · Natural numbers, pp. 125–126 | **§8.9** Exercises · p. 139 · Exercise 1 | Write two using Zero and Succ. Which constructor determines the base case of addition? |
| [024](https://netxpert.ch/functional-programming-101-erik-meijer/#book/024) · Part 3 | **§8.4** Recursive types · p. 125 · Trees, pp. 127–128<br>**§8.7** Abstract machine · p. 136 · Opening example only | **§8.9** Exercises · p. 139 · Exercises 5–6 on p. 140 | Compare evaluating a Val or Add expression with looking up a value in a search tree. When can you skip a whole branch? |

## Chapter 10

[The Countdown Problem](README.md#chapter-10)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [025](https://netxpert.ch/functional-programming-101-erik-meijer/#book/025) · Part 1 | **§9.1** Introduction · p. 141<br>**§9.2** Arithmetic operators · p. 142<br>**§9.3** Numeric expressions · p. 143<br>**§9.4** Combinatorial functions · p. 144<br>**§9.5** Formalising the problem · p. 145<br>**§9.6** Brute force solution · p. 146<br>**§9.7** Performance testing · p. 147 | **§9.11** Exercises · p. 151 · Exercise 4 | Follow the target 765 from the rules to brute force. How many candidate expressions must the solver consider before filtering by value? |
| [026](https://netxpert.ch/functional-programming-101-erik-meijer/#book/026) · Part 2 | **§9.8** Combining generation and evaluation · p. 148 | — | Why carry an expression together with its value? Find a case where this lets the solver discard an invalid branch early. |
| [027](https://netxpert.ch/functional-programming-101-erik-meijer/#book/027) · Part 3 | **§9.9** Exploiting algebraic properties · p. 149 | — | Try ordering the operands of addition and skipping multiplication by one. Which expressions disappear, and why can you still reach the same targets? |

## Chapter 11

[Lazy Evaluation](README.md#chapter-11)

| Lesson | Main sections | Related reading | Study question |
| --- | --- | --- | --- |
| [028](https://netxpert.ch/functional-programming-101-erik-meijer/#book/028) · Part 1 | **§15.1** Introduction · p. 249<br>**§15.2** Evaluation strategies · p. 251<br>**§15.3** Termination · p. 254<br>**§15.4** Number of reductions · p. 255<br>**§15.5** Infinite structures · p. 257<br>**§15.6** Modular programming · p. 259 · Opening example | **§15.9** Exercises · p. 265 · Exercise 2 | Trace head ones and take 5 ones. How much of the infinite list must each expression inspect? |
| [029](https://netxpert.ch/functional-programming-101-erik-meijer/#book/029) · Part 2 | **§15.6** Modular programming · p. 259 · Prime sieve, pp. 260–262 | **§5.2** Guards · p. 71 · Bounded primes on p. 72 | Compare the finite list of primes from Lesson 010 with the infinite sieve. What makes take 10 primes finish? |

## Maintaining the map

Update [book.json](book.json) by lesson ID. Keep the section titles and page numbers in book order. Then run the [inventory checks](PROGRESS.md#update-the-tracker).
