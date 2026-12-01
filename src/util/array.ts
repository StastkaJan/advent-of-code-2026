export const mergeRanges = (ranges: [number, number][]): [number, number][] => {
  if (ranges.length === 0) return []
  const sorted = [...ranges].sort((a, b) => a[0] - b[0])
  const result: [number, number][] = [[...sorted[0]]]
  for (const [start, end] of sorted.slice(1)) {
    const last = result.at(-1)!
    if (start <= last[1]) last[1] = Math.max(last[1], end)
    else result.push([start, end])
  }
  return result
}
