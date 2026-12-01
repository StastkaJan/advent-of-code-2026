import { mkdir, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const day = parseInt(process.argv[2])
if (!(day >= 1 && day <= 12)) throw new Error('Usage: npm run new <1-12>')

const dir = new URL(`./src/days/day${String(day).padStart(2, '0')}/`, import.meta.url)
await mkdir(dir, { recursive: true })

// Empty string when no session or the fetch fails, so the day is still scaffolded.
async function fetchInput() {
  if (!process.env.AOC_SESSION) return (console.log('No AOC_SESSION, input.txt left empty'), '')
  const res = await fetch(`https://adventofcode.com/2026/day/${day}/input`, {
    headers: { cookie: `session=${process.env.AOC_SESSION}`, 'user-agent': 'aoc-2026 personal node script' }
  })
  if (!res.ok) return (console.log(`Input fetch failed: ${res.status} ${(await res.text()).trim()}`), '')
  return res.text()
}

const write = (f: string, s: string) =>
  writeFile(new URL(f, dir), s, { flag: 'wx' }).catch((e: NodeJS.ErrnoException) => {
    if (e.code !== 'EEXIST') throw e
  })

await write(
  'index.ts',
  `// Part 1
export const part1 = async (input: string) => {
  const lines = input.split('\\n')

  return 0
}

// Part 2
export const part2 = async (input: string) => {
  const lines = input.split('\\n')

  return 0
}
`
)
await write('example.txt', '')
if (!existsSync(new URL('input.txt', dir))) await write('input.txt', await fetchInput())
console.log('Created', fileURLToPath(dir))
