const countIds = (input: string) => {
  const counts = new Map<number, number>()
  for (const line of input.split('\n')) {
    const n = Number(line)
    counts.set(n, (counts.get(n) ?? 0) + 1)
  }
  return counts
}

// Product of the 3 ids that rank first by `before(countA, countB)`, in one O(k) pass (no sort).
const productOfThree = (counts: Map<number, number>, before: (a: number, b: number) => boolean) => {
  const best: [number, number][] = [] // [id, count], best first, max 3
  for (const e of counts) {
    let i = best.length
    while (i > 0 && before(e[1], best[i - 1][1])) i--
    if (i < 3) {
      best.splice(i, 0, e)
      best.length = Math.min(best.length, 3)
    }
  }
  return best.reduce((product, [id]) => product * id, 1)
}

// Part 1: three most common ids
export const part1 = async (input: string) => productOfThree(countIds(input), (a, b) => a > b)

// Part 2: three least common ids
export const part2 = async (input: string) => productOfThree(countIds(input), (a, b) => a < b)

// Extra test inputs for `npm run compare 1`.
const randInt = (range: number) => 1 + Math.floor(Math.random() * range)

// Ties would make more than one product correct, so the top 3 and bottom 3 are planted with
// clearly separated counts: noise ids appear 4x each, the top 3 far more, the bottom 3
// (ids above the noise range) exactly 1, 2 and 3 times.
const randomInput = (len: number, range: number) => {
  const nums = Array.from({ length: len }, () => randInt(range)).flatMap(n => [n, n, n, n])
  const top = new Set<number>()
  while (top.size < 3) top.add(randInt(range))
  ;[...top].forEach((n, i) => {
    for (let k = 0; k < (3 - i) * (4 * len + 1); k++) nums.push(n)
  })
  for (let i = 1; i <= 3; i++) for (let k = 0; k < i; k++) nums.push(range + i)
  return nums.sort(() => Math.random() - 0.5).join('\n')
}

export const extraCases = (): [string, string][] => [
  ...Array.from({ length: 200 }, (_, i): [string, string] => [
    `random #${i}`,
    randomInput(1 + (i % 50) * 20, 3 + (i % 30))
  ]),
  ['big random', randomInput(100_000, 100_000)]
]
