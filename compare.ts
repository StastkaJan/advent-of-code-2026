// You vs AI: checks dayNN/index.ts against the AI's dayNN/reference.ts, then measures time and
// peak memory of each. Run: npm run compare <day> [part]
// A reference.ts may export extraCases() -> [[name, input], ...] for extra (e.g. random) tests.
import { readFile, writeFile, rm } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { trackTime } from '#util/trackTime'
import type { Day } from '#util/types'

const dayDir = (day: number | string) => new URL(`./src/days/day${String(day).padStart(2, '0')}/`, import.meta.url)
const load = async (day: number | string): Promise<{ yours: Day; ai: Day }> => ({
  yours: await import(new URL('index.ts', dayDir(day)).href),
  ai: await import(new URL('reference.ts', dayDir(day)).href)
})

// Child mode: run one solution in a fresh process so its memory isn't mixed with the other's.
if (process.argv[2] === '--measure') {
  const [, , , day, part, who, inputPath] = process.argv
  const input = await readFile(inputPath, 'utf8')
  const fn = who === 'baseline' ? null : (await load(day))[who as 'yours' | 'ai'][`part${part as '1' | '2'}`]
  const { time } = fn ? await trackTime(fn, input) : { time: 0 }
  console.log(JSON.stringify({ time, peakMB: process.resourceUsage().maxRSS / 1024 }))
  process.exit(0)
}

const [day, part] = process.argv.slice(2).map(Number)
if (!(day >= 1 && day <= 12)) throw new Error('Usage: npm run compare <1-12> [1|2]')
if (part !== undefined && part !== 1 && part !== 2) throw new Error('Part must be 1 or 2')

const { yours, ai } = await load(day)
const readInput = async (name: string) => (await readFile(new URL(name, dayDir(day)), 'utf8').catch(() => '')).trimEnd()
const files: [string, string][] = [
  ['input.txt', await readInput('input.txt')],
  ['example.txt', await readInput('example.txt')]
]
const cases = files.filter(([, input]) => input).concat((await ai.extraCases?.()) ?? [])
const biggest = cases.reduce((a, b) => (b[1].length > a[1].length ? b : a))

const bigPath = join(tmpdir(), `aoc-compare-${process.pid}.txt`)
await writeFile(bigPath, biggest[1])
const measure = (p: number, who: string): { time: number; peakMB: number } =>
  JSON.parse(
    execFileSync(
      process.execPath,
      [fileURLToPath(import.meta.url), '--measure', String(day), String(p), who, bigPath],
      {
        encoding: 'utf8'
      }
    )
  )

console.log(`Day ${day}: You vs AI (reference.ts)\n`)
const correctness: Record<string, { cases: number; passed: number; failed: number }> = {}
const performance: Record<string, Record<string, number>> = {}
try {
  for (const p of part ? [part] : [1, 2]) {
    let failed = 0
    for (const [name, input] of cases) {
      const expected = await ai[`part${p as 1 | 2}`](input)
      const got = await yours[`part${p as 1 | 2}`](input)
      if (got !== expected) {
        failed++
        if (failed <= 5) console.log(`FAIL part ${p}, ${name}: you got ${got}, AI got ${expected}`)
      }
    }
    correctness[`Part ${p}`] = { cases: cases.length, passed: cases.length - failed, failed }

    // baseline = Node itself + the input string, so "added MB" is what the solution itself used
    const baseline = measure(p, 'baseline')
    for (const [label, who] of [
      ['You', 'yours'],
      ['AI', 'ai']
    ]) {
      const { time, peakMB } = measure(p, who)
      performance[`Part ${p} ${label}`] = {
        'time ms': +time.toFixed(2),
        'peak MB': +peakMB.toFixed(1),
        'added MB': +(peakMB - baseline.peakMB).toFixed(1)
      }
    }
  }
  console.table(correctness)
  console.log(`\nMeasured on ${biggest[0]} (${biggest[1].length.toLocaleString()} chars), each run in its own process:`)
  console.table(performance)
} finally {
  await rm(bigPath, { force: true })
}
