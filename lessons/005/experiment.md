# 005 · Who is present?

[Lesson notes](README.md) · [Runnable example and tests](shapes.mts)

*Optional study exercise · TypeScript and RxJS 7.8.2*

## Does every name have a flag?

Suppose Ada and Cy are present and Bo is absent. Which of these Haskell types requires a flag for every name?

| Shape | Haskell type | Example |
| --- | --- | --- |
| List of pairs | `[(String, Bool)]` | `[("Ada",True),("Bo",False),("Cy",True)]` |
| Pair of lists | `([String], [Bool])` | `(["Ada","Bo","Cy"],[True,False,True])` |

Erase Bo’s flag. A row such as `("Bo",False)` needs both fields. Two separate lists, however, can have different lengths. Try this in GHCi.

```haskell
let rows = [("Ada",True),("Bo",False),("Cy",True)]
map fst (filter snd rows)                 -- ["Ada","Cy"]
unzip rows                                -- (["Ada","Bo","Cy"],[True,False,True])
zip ["Ada","Bo"] [True]                  -- [("Ada",True)]
```

The last call type-checks. `zip` stops when either list ends, so Bo disappears. Even if the two lengths match, the type cannot tell us whether a flag belongs to the right person. Keep each name and its flag together when the association matters.

The [TypeScript example](shapes.mts) uses a read-only tuple for a row. The two pure functions `isPresent` and `nameOf` read the second and first fields respectively.

```ts
type Row = readonly [name: string, present: boolean];
type Rows = readonly Row[];
type Columns = readonly [names: readonly string[], flags: readonly boolean[]];

const isPresent = ([, present]: Row) => present;
const nameOf = ([name]: Row) => name;
const presentNames = (rows: Rows) => rows.filter(isPresent).map(nameOf);
```

## Values over time

**At 1 ms, can we display Ada’s name?** The answer depends on what arrives and when we choose to publish. On a virtual clock, one source sends Ada’s row at 1 ms, Bo’s at 3 ms and Cy’s at 5 ms. Another sends the whole register at 5 ms. Both complete at 7 ms.

| What flows | Reader | What arrives at the display |
| --- | --- | --- |
| `Observable<Row>` | `filter(isPresent), map(nameOf)` | `"Ada"` at 1 ms and `"Cy"` at 5 ms |
| `Observable<Row>` | `toArray(), map(presentNames)` | `["Ada","Cy"]` at 7 ms |
| `Observable<Rows>` | `map(presentNames)` | `["Ada","Cy"]` at 5 ms |

The last two outputs have the same type. The second reader waits for successful completion to collect the rows. The third can use each list as soon as it arrives. `Observable<Rows>` alone leaves open how many lists will arrive.

### Change the run

All readers above subscribe at 0 ms. Each gets a private cold execution. Change one condition at a time.

| Change | What the reader observes |
| --- | --- |
| No rows before completion at 3 ms | The first reader gets no name. The collector emits `[]` at 3 ms. |
| One empty list at 1 ms, completion at 3 ms | The third reader gets `[]` at 1 ms. If the source sends no list, the reader gets no value. |
| Row source fails at 4 ms | Both readers receive the error. The first already received Ada. The collector publishes no partial list. |
| Unsubscribe at 4 ms | Both private runs close silently. Only Ada’s name has reached the first reader. |
| Apply `share()` after the first pipeline | One reader joins at 0 ms and leaves at 4 ms. A second joins at 2 ms, receives Cy at 5 ms and sees completion at 7 ms. The two readers share one source run. There is no replay of Ada. |

## Verification

With Node.js 24, run these commands in a folder containing [shapes.mts](shapes.mts). TypeScript checks the shapes. Node runs the examples and virtual clock.

```bash
npm install --no-save --package-lock=false rxjs@7.8.2 typescript@5.9.3 @types/node@24
node node_modules/typescript/bin/tsc --strict --noEmit --module nodenext --target es2022 shapes.mts
node shapes.mts
```

For a deliberate type error, change `['Bo', false]` to `['Bo']` and repeat the compiler command. TypeScript reports TS2322 because `Row` requires two elements. Restore the flag before running the checks.

All 1,093 lists of zero through six rows drawn from the three examples survived a round trip through columns, and the selected names agreed with a direct loop. The unequal columns lost Bo as predicted. The clock verified 13 readers and 12 source subscription intervals, including the shared run.
