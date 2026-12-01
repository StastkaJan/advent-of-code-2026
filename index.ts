import { readFile } from 'node:fs/promises'
import { trackTime } from '#util/trackTime'
import { logResultWithTime } from '#util/log'
import type { Day } from '#util/types'

const args = process.argv.slice(2)
const example = args.includes('--ex')
const [day, part] = args.filter(a => a !== '--ex').map(Number)
if (!(day >= 1 && day <= 12)) throw new Error('Usage: npm run day <1-12> [1|2] [--ex]')
if (part !== undefined && part !== 1 && part !== 2) throw new Error('Part must be 1 or 2')

const dir = new URL(`./src/days/day${String(day).padStart(2, '0')}/`, import.meta.url)
const input = (await readFile(new URL(example ? 'example.txt' : 'input.txt', dir), 'utf8')).trimEnd()
const { part1, part2 }: Day = await import(new URL('index.ts', dir).href)

if (part !== 2) logResultWithTime('Part 1:', await trackTime(part1, input))
if (part !== 1) logResultWithTime('Part 2:', await trackTime(part2, input))
// maxRSS is in KiB and is the peak for the whole process (incl. ~40 MB Node baseline)
console.log('Peak memory:', (process.resourceUsage().maxRSS / 1024).toFixed(1), 'MB')
