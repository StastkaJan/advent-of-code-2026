type CountObject = Record<string, number>
type CountObjtectEntry = [string, number]

const splitLines = (input: string) => input.split('\n')

const getCountObject = (lines: string[]) => {
  const counts: CountObject = {}
  for (const line of lines) {
    counts[line] ? counts[line]++ : (counts[line] = 1)
  }
  return counts
}

const sortObject = (
  counts: CountObject,
  sortFce: (a: CountObjtectEntry, b: CountObjtectEntry) => number
) => Object.entries(counts).toSorted(sortFce)

const multipleFirstXValues = (
  sortedArray: Array<CountObjtectEntry>,
  x: number
) =>
  sortedArray
    .slice(0, x)
    .reduce((previous, current) => previous * +current[0], 1)

// Part 1
export const part1 = async (input: string) => {
  const lines = splitLines(input)
  const countsObject = getCountObject(lines)
  const maxSortedDesc = sortObject(countsObject, (a, b) => b[1] - a[1])
  return multipleFirstXValues(maxSortedDesc, 3)
}

// Part 2
export const part2 = async (input: string) => {
  const lines = splitLines(input)
  const countsObject = getCountObject(lines)
  const maxSortedAsc = sortObject(countsObject, (a, b) => a[1] - b[1])
  return multipleFirstXValues(maxSortedAsc, 3)
}
