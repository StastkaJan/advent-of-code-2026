export type Part = (input: string) => Promise<unknown>

// Shape of src/days/dayNN/index.ts and reference.ts
export type Day = {
  part1: Part
  part2: Part
  // reference.ts only: extra [name, input] cases for `npm run compare`
  extraCases?: () => [string, string][]
}
