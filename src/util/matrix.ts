// Out-of-bounds neighbours are undefined.
export const getAdjacentPosition = <T>(matrix: T[][], row: number, column: number): (T | undefined)[] => [
  matrix[row - 1]?.[column - 1],
  matrix[row - 1]?.[column],
  matrix[row - 1]?.[column + 1],
  matrix[row]?.[column - 1],
  matrix[row]?.[column + 1],
  matrix[row + 1]?.[column - 1],
  matrix[row + 1]?.[column],
  matrix[row + 1]?.[column + 1]
]

export const transpose = <T>(matrix: T[][]): T[][] => (matrix[0] ?? []).map((_, c) => matrix.map(row => row[c]))
