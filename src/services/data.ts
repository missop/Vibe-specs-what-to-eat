import type { Item } from '@/types'

let cache: Item[] | null = null

export async function loadItems(): Promise<Item[]> {
  if (cache) return cache
  const res = await fetch('/data/items.json', { cache: 'force-cache' })
  if (!res.ok) {
    throw new Error(`Failed to load items.json: ${res.status}`)
  }
  const data = (await res.json()) as Item[]
  cache = data
  return data
}
