// Run with RxJS 7.8.2 and TypeScript 5.9.3. Only public declaration overloads count.
import { deepStrictEqual, equal } from 'node:assert/strict'
import { createRequire } from 'node:module'
import { dirname, join } from 'node:path'
import { readFileSync } from 'node:fs'
import ts from 'typescript'

const require = createRequire(import.meta.url)
const pkg = require.resolve('rxjs/package.json')
equal(JSON.parse(readFileSync(pkg, 'utf8')).version, '7.8.2')
const paths = ['operators/index.d.ts', 'index.d.ts'].map(p => join(dirname(pkg), 'dist/types', p))
const program = ts.createProgram(paths, { target: ts.ScriptTarget.ESNext, skipLibCheck: true })
const checker = program.getTypeChecker()
const groups = new Map()
const entries = new Map()
const deprecated = d => Boolean(ts.getJSDocDeprecatedTag(d))
const multiple = args => args.length >= 2 || args.some(p => p.dotDotDotToken)
const required = args => args.filter(p => !p.dotDotDotToken && !p.questionToken && !p.initializer).length

function groupOf(symbol, file) {
  const declarations = checker.getAliasedSymbol(symbol).declarations
  const oldAlias = declarations.some(d => ts.isVariableDeclaration(d) && deprecated(d))
  const signatures = checker.getTypeOfSymbolAtLocation(symbol, file).getCallSignatures()
  const all = signatures.map(s => s.getDeclaration())
  const active = all.filter(d => !oldAlias && !deprecated(d))
  const anyMulti = all.some(d => multiple(d.parameters))
  if (active.length && anyMulti && !active.some(d => multiple(d.parameters))) return 'D'
  const ds = active.length ? active : all
  if (!anyMulti) return ds.every(d => d.parameters.length === 0) ? 'G' : 'F'
  if (!active.length) return 'E'
  if (ds.every(d => required(d.parameters) >= 2)) return 'A'
  if (ds.some(d => d.parameters.some(p => p.dotDotDotToken))) return 'C'
  return 'B'
}

for (const [i, path] of paths.entries()) {
  const file = program.getSourceFile(path)
  const exports = checker.getExportsOfModule(checker.getSymbolAtLocation(file))
  for (const sym of exports) {
    if (!(sym.flags & ts.SymbolFlags.Alias)) continue
    // Ignore type-only exports and root-level creation functions with matching names.
    const decls = checker.getAliasedSymbol(sym).declarations ?? []
    if (!decls.some(d => /\/internal\/operators\//.test(d.getSourceFile().fileName.replaceAll('\\','/')))) continue
    if (!checker.getTypeOfSymbolAtLocation(sym, file).getCallSignatures().length) continue
    const key = groupOf(sym, file)
    if (entries.has(sym.name)) equal(entries.get(sym.name).key, key)
    else entries.set(sym.name, { key, paths: [] })
    entries.get(sym.name).paths.push(i === 0 ? 'rxjs/operators' : 'rxjs')
  }
}
for (const [name, { key }] of entries) {
  if (!groups.has(key)) groups.set(key, [])
  groups.get(key).push(name)
}
equal(entries.size, 114)
const guide = readFileSync(new URL('operators.md', import.meta.url), 'utf8')
for (const key of 'ABCDEFG') {
  const names = groups.get(key).sort()
  console.log(key, names.length, names.join(', '))
  const row = guide.split('\n').find(line => line.startsWith('| ' + key + ' |'))
  const cells = row.split('|')
  equal(Number(cells[3].trim()), names.length)
  deepStrictEqual(cells[4].replaceAll(String.fromCharCode(96), '').trim().split(', ').sort(), names)
}
for (const [name, entry] of entries) {
  if (entry.paths.length === 1) console.log(name, 'only in', entry.paths[0])
}
