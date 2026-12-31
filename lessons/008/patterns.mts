// FP101x Lesson 008 · Independent TypeScript comparison · Node.js 24
// npm install --no-save --package-lock=false ts-pattern@5.9.2 typescript@5.9.3 @types/node@24
// npx tsc --noEmit --strict --noUncheckedIndexedAccess --module NodeNext --target ES2022 --types node patterns.mts
// node patterns.mts
import { strictEqual } from 'node:assert/strict';
import { match, P } from 'ts-pattern';

type First = { readonly kind: 'empty' } | { readonly kind: 'value'; readonly value: number };
type Sign = 'empty' | 'negative' | 'zero' | 'positive' | 'unordered';

// Dense, finite arrays. Keep the empty case distinct from a first value of 0.
const first = (xs: readonly number[]): First => {
  const x = xs[0];
  return x === undefined ? { kind: 'empty' } : { kind: 'value', value: x };
};

// A type predicate tells the compiler which shape the true branch receives.
const hasValue = (item: First): item is Extract<First, { kind: 'value' }> =>
  item.kind === 'value';

// These guards choose a result. NaN satisfies none of the three comparisons.
const sign = (n: number): Sign => {
  if (n < 0) return 'negative';
  if (n === 0) return 'zero';
  if (n > 0) return 'positive';
  return 'unordered';
};

const withGuard = (item: First): Sign => hasValue(item) ? sign(item.value) : 'empty';

const unreachable = (item: never): never => {
  throw new Error('Unhandled case: ' + JSON.stringify(item));
};

const withSwitch = (item: First): Sign => {
  switch (item.kind) {
    case 'empty': return 'empty';
    case 'value': return sign(item.value);
    default: return unreachable(item);
  }
};

// Specific tests come first. The final value pattern catches any remaining number.
const withPatterns = (item: First): Sign =>
  match<First, Sign>(item)
    .with({ kind: 'empty' }, () => 'empty')
    .with({ kind: 'value', value: P.when(n => n < 0) }, () => 'negative')
    .with({ kind: 'value', value: P.when(n => n === 0) }, () => 'zero')
    .with({ kind: 'value', value: P.when(n => n > 0) }, () => 'positive')
    .with({ kind: 'value' }, () => 'unordered')
    .exhaustive();

// Compile-time exercises only. Delete either directive to inspect the diagnostic.
const missingSwitchCase = (item: First) => {
  switch (item.kind) {
    case 'empty': return 'empty';
    // @ts-expect-error The value variant still reaches this branch.
    default: return unreachable(item);
  }
};
const missingPattern = (item: First) =>
  match(item)
    .with({ kind: 'empty' }, () => 'empty')
    // @ts-expect-error The value pattern is missing.
    .exhaustive();

const cases: readonly (readonly [readonly number[], Sign])[] = [
  [[], 'empty'], [[-3, 2], 'negative'], [[0, 1], 'zero'], [[-0], 'zero'],
  [[2, -3], 'positive'], [[NaN], 'unordered'], [[Infinity], 'positive'],
  [[-Infinity], 'negative']
];
for (const [xs, expected] of cases) {
  const item = first(xs);
  for (const classify of [withGuard, withSwitch, withPatterns]) {
    strictEqual(classify(item), expected);
  }
}
console.log('Passed 24 classifications with guards, switch and ts-pattern.');
