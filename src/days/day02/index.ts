const PATH_PART = ['r', 'o', 'y', 'g', 'b', 'v']

const getCountObject = (chars: string[]) => {
  const counts: Record<string, number> = {}
  for (const char of chars) {
    counts[char] ? counts[char]++ : (counts[char] = 1)
  }
  return counts
}

// Part 1
export const part1 = async (input: string) => {
  const chars = input.split('')

  let count = 0
  let previouIndex = 0
  for (const char of chars) {
    const index = PATH_PART.indexOf(char)
    if (previouIndex < index) {
      count += index - previouIndex
    } else {
      count += PATH_PART.length - previouIndex + index
    }
    previouIndex = index
  }

  return count
}

// Part 2
export const part2 = async (input: string) => {
  const chars = input.split('')
  const counts = getCountObject(chars)

  let char = 'r'
  let total = 0
  while (Object.keys(counts).length) {
    let distance = PATH_PART.length
    let index = PATH_PART.indexOf(char)
    while (counts[PATH_PART[index]] == null) {
      index = (index + PATH_PART.length - 1) % PATH_PART.length // step back => max distance
      distance--
    }
    char = PATH_PART[index]
    total += distance + (counts[char] - 1) * PATH_PART.length
    delete counts[char] // this color is used up
  }

  return total
}
