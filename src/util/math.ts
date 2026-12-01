export const euclideanDistance = (...points: number[][]) => {
  let total = 0
  for (let i = 0; i < points.length - 1; i++) {
    const [p1, p2] = [points[i], points[i + 1]]
    if (p1.length !== p2.length) throw new Error('All points must have the same dimension.')
    total += Math.hypot(...p1.map((c, j) => c - p2[j]))
  }
  return total
}
