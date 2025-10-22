export function pickOne<T>(list: T[]): T | null {
  if (!list || list.length === 0) return null
  const idx = Math.floor(Math.random() * list.length)
  return list[idx] ?? null
}

// Optional deterministic helper for tests
export function seededPickOne<T>(list: T[], seed: number): T | null {
  if (!list || list.length === 0) return null
  // Simple LCG for deterministic pseudo-random
  let x = (seed >>> 0) || 1
  x = (1664525 * x + 1013904223) >>> 0
  const r = x / 0xffffffff
  const idx = Math.floor(r * list.length)
  return list[idx] ?? null
}
