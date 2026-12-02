const COLORS = 'roygbv'

// Distance from color index `from` to the next waypoint of color index `to` (same color = 6).
const dist = (from: number, to: number) => ((to - from + 5) % 6) + 1

// Part 1: walk the program as written
export const part1 = async (input: string) => {
  let pos = 0
  let total = 0
  for (const ch of input) {
    const to = COLORS.indexOf(ch)
    if (to < 0) continue // newline etc.
    total += dist(pos, to)
    pos = to
  }
  return total
}

// Part 2: greedy. Same color is always best (6) and keeps the position, so a color is used up in
// one go; otherwise step to the nearest color behind us that is left. At most 6 groups -> O(n).
export const part2 = async (input: string) => {
  const counts = [0, 0, 0, 0, 0, 0]
  for (const ch of input) {
    const i = COLORS.indexOf(ch)
    if (i >= 0) counts[i]++
  }
  let pos = 0
  let total = 0
  for (;;) {
    total += 6 * counts[pos]
    counts[pos] = 0
    let k = 1
    while (k < 6 && counts[(pos - k + 6) % 6] === 0) k++
    if (k === 6) return total
    pos = (pos - k + 6) % 6
    // first move onto the new color; its remaining instructions are added (6 each) next pass
    total += 6 - k
    counts[pos]--
  }
}

// Examples from the puzzle text, checked on import (cheap, catches regressions).
const check = async (fn: (s: string) => Promise<number>, s: string, want: number) => {
  const got = await fn(s)
  if (got !== want) throw new Error(`${fn.name}(${s}) = ${got}, want ${want}`)
}
await Promise.all([
  check(part1, 'obbvb', 16),
  check(part1, 'roygbv', 11),
  check(part1, 'vbgyor', 30),
  check(part1, 'vvvvvv', 35),
  check(part2, 'rybryb', 32),
  check(part2, 'vrvbvg', 33),
  check(part2, 'groovyyoyo', 55),
  check(part2, 'roygbvroygbvroygbv', 103)
])

// Extra test inputs for `npm run compare 2`: random programs, some missing colors.
const randomInput = (len: number, alphabet: string) =>
  Array.from({ length: len }, () => alphabet[Math.floor(Math.random() * alphabet.length)]).join('')

export const extraCases = (): [string, string][] => [
  ...Array.from({ length: 200 }, (_, i): [string, string] => [
    `random #${i}`,
    randomInput(1 + i * 3, COLORS.slice(0, 1 + (i % 6)) + (i % 2 ? '' : COLORS.slice(3)))
  ]),
  ['big random', randomInput(1_000_000, COLORS)]
]
