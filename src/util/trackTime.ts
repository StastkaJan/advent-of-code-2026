export const trackTime = async <A extends unknown[], R>(fn: (...args: A) => R | Promise<R>, ...args: A) => {
  const start = performance.now()
  const result = await fn(...args)
  return { result, time: performance.now() - start }
}
