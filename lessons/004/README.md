# 004 · First Steps, Part 2

[Course index](../../README.md) · [Part 1](../003/README.md) · [Recording](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4) · [Transcript guide](transcript.md) · [18 questions](questions.md) · [Browser practice](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/004)

**You saved `factorial` in `test.hs`. Why does GHCi still say the name is out of scope?**

Your editor shows the file you just saved. An ordinary GHCi session still knows the definitions from its last successful load until you ask it to read your changes. Try the [browser replay](https://netxpert.ch/functional-programming-101-erik-meijer/#lesson/004), then repeat the experiment in GHCi.

## Follow the lesson

| Replay | TU Delft slides | Practice | Hutton · second edition |
| --- | --- | --- | --- |
| [00:18](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=18) | 13 | Save your own definitions in a script | §2.5 · PDF pp. 36–37 |
| [02:33](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=153) | 14–15 | Load `double` and `quadruple` | §2.5 · p. 37 |
| [03:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=219) | 16–17 | Add two functions, save and reload | §2.5 · pp. 37–38 |
| [06:03](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=363) | 18 | Distinguish identifier rules from naming habits | §2.5 · pp. 38–39 |
| [08:17](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=497) | 19–20 | Use indentation to group definitions | §2.5 · p. 39 |
| [10:14](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=614) | 21 | Ask GHCi about an expression | §2.5 · Figure 2.1, p. 38 |
| [11:39](https://delftxdownloads.tudelft.nl/FP101x-FunctionalProgramming/Week0/FP101x-chapter1-part2-video.720.mp4#t=699) | 22–23 | Repair a script and derive `last` and `init` | §2.7 · Exercises 1, 3–5, pp. 40–41 |

[Original subtitles](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/transcripts/FP101x%20-%20Programming%20in%20Haskell%20Chapter%201%20-%20First%20Steps%20Part%202.srt) · [Slides](https://github.com/fptudelft/FP101x-Content-2015/blob/2636517d418abe57cf13a7cdcadcf698d2d27a7c/slides/Chapter1.pdf) · [Graham Hutton, *Programming in Haskell*](https://netxpert.ch/functional-programming-101-erik-meijer/#book/004)

## First load

Open an editor and a terminal in the same directory. In the editor, save **only these two definitions** as `test.hs`. You can also [inspect the finished script](test.hs) after the experiment.

```haskell
double x = x + x
quadruple x = double (double x)
```

In the terminal, run `ghci test.hs`. If GHCi is already open, enter `:load test.hs` at its prompt. You now have your definitions alongside the Prelude functions from [Part 1](../003/README.md).

| Try in GHCi | Predict by substitution | Result |
| --- | --- | --- |
| `quadruple 10` | `double (double 10)` becomes `double 20` | `40` |
| `take (double 2) [1,2,3,4,5,6]` | `take 4 [1,2,3,4,5,6]` | `[1,2,3,4]` |

The inner expression supplies an argument to the outer function. It works the same way whether you wrote that outer function or found it in the Prelude. The book uses five input elements and slide 15 uses six. Both give the same four-element prefix.

## Edit, save, reload

Keep GHCi open. Append the next two definitions in the editor and save `test.hs`.

```haskell
factorial n = product [1..n]
average ns = sum ns `div` length ns
```

Try the following sequence in the same GHCi session. We checked it with GHCi 9.6.6.

| When | Enter | What happens |
| --- | --- | --- |
| After saving, before reloading | `factorial 10` | GHCi reports that `factorial` is out of scope. |
| With the changed file on disk | `:reload` | GHCi reads the changed script. Check for a successful load. |
| After reloading | `factorial 10` | `3628800` |
| In the same session | `average [1,2,3,4,5]` | `3` |

If reloading fails, read the first error, fix the file, save and try `:reload` again. A new terminal session is unnecessary.

### What do the backticks do?

The following lines are alternative spellings of one definition. Keep just one in your script.

```haskell
average ns = sum ns `div` length ns
average ns = div (sum ns) (length ns)
```

Backticks let a two-argument function sit between its arguments. Part 1 explains the grouping. `sum ns` and `length ns` each supply one argument to `div`. The apostrophe in `x'` is a different character and belongs to the name.

### What can the type tell us?

Ask GHCi for the types before trying the values.

```text
:type quadruple
quadruple :: Num a => a -> a

:type take (double 2)
take (double 2) :: [a] -> [a]

:type average []
average [] :: Int
```

The first line of output says that `quadruple` accepts a number and returns the same numeric type. The second tells us that `take` with a count already supplied still expects a list. The last one is a useful surprise. **A well-typed expression can fail when evaluated.** The empty list has length zero, so evaluating `average []` raises a division-by-zero exception.

| Expression | Result | Assumption to remember |
| --- | --- | --- |
| `factorial 0` | `1` | The empty product is 1. |
| `factorial (-1)` | `1` | The range is empty again. The intended domain is nonnegative integers. |
| `average [1,2]` | `1` | This definition uses integer division. |
| `average [-1,0]` | `-1` | `div` rounds down, including for a negative quotient. |

The lecture uses a deliberately small example. For these averages, use nonempty finite lists of `Int` whose sums fit in `Int`. GHCi 9.6.6 infers `average :: Foldable t => t Int -> Int`. For lists, read this as `[Int] -> Int`. We will return to type variables and constraints in [Chapter 2](../../inventory/README.md#chapter-2).

## Names carry clues

| Example | Meaning | Rule or convention? |
| --- | --- | --- |
| `double`, `arg_2`, `x'`, `x''` | Ordinary function and parameter names | Start with a lowercase letter in these examples. A leading underscore also works in a name such as `_value`. |
| `Int`, `Bool`, `Just` | The first two name types. The third constructs a value. | Named type and data constructors begin with an uppercase letter. A type variable such as `a` is lowercase. |
| `x`, `xs`, `xss` | A value, a list of values, a list of lists | A reading convention. GHCi also accepts `let xs = 42`. |

The suffix offers a hint to the reader. The type tells you what the program actually accepts. An apostrophe distinguishes `x` from `x'`. It assigns no automatic relationship between their values.

## Which definitions belong together?

Slide 20 gives a small experiment in **scope**, the region of a program where a name can be used. Try this in a separate file, or open [Exercises.hs](Exercises.hs).

```haskell
a = b + c
  where
    b = 1
    c = 2

d = a * 2
```

The definitions of `b` and `c` start in the same column under `where`. They belong to `a`. The definition of `d` lines up with `a` and can use its result. Ask for `(a,d)` and you get `(3,6)`. Ask for `c` at the prompt and GHCi reports that the name is out of scope.

**Move `c = 2` all the way to the left** in a copy of the example. Save and reload. You still get `(3,6)`, and now `c` also works at the prompt. Moving the line changed its scope while preserving the two numerical results.

| Starting column relative to the current group | Effect in this example |
| --- | --- |
| Same | Begin another definition in that group. |
| Farther right | Continue the current item. A misplaced definition here can cause a parse error. |
| Farther left | End the inner group and return to an enclosing level. |

The local group can also be written as `where { b = 1; c = 2 }`. Hutton recommends spaces for alignment so that tab settings do not disguise the grouping.

## GHCi commands

| At the GHCi prompt | Use it to… |
| --- | --- |
| `:load test.hs` | Choose the file to work on. |
| `:reload` | Recheck the current set of loaded modules after saving. |
| `:edit test.hs` | Open the named file with the configured editor. |
| `:edit` | Edit the most recently loaded module. |
| `:type expr` | Ask for the inferred type. Replace `expr` with an expression. |
| `:?` | List GHCi commands and short explanations. |
| `:quit` | Leave GHCi. |

The first two commands can also be abbreviated to `:l` and `:r`. Hutton’s figure on p. 38 adds `:set editor` for choosing the editor. The terminal command `ghci test.hs` starts a session. Colon commands belong inside it.

## Exercises and verification

[Work through the five slide exercises](exercises.md) · [Run the Haskell checks](Exercises.hs) · [Independent experiment for journal layers 5–7](experiment.md)

We checked the lecture examples, the effects of changing layout and all 19 alternatives in the three corresponding TU Delft homework files. The Haskell worksheet compares five implementations of `last` and `init` with the Prelude on 3,279 nonempty lists.

## Essential statement

> A name can exist in your file without being available at the prompt. Check two things. Has GHCi loaded the change, and is the definition in scope?

---

These notes follow Erik Meijer’s TU Delft lecture. We compared the supplied YouTube Ask answers with the slides and Hutton’s second edition. The scope experiment and boundary cases are our study additions. See the [GHCi 9.6.6 guide](https://downloads.haskell.org/ghc/9.6.6/docs/users_guide/ghci.html) and the [Haskell Report, §§2.4 and 2.7](https://www.haskell.org/onlinereport/haskell2010/haskellch2.html) for the precise command, identifier and layout rules.
