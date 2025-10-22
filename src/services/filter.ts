import type { Item, FilterState, Coordinates } from '@/types'
import { distance } from '@/services/geo'

export function filterItems(
  items: Item[],
  filters: FilterState,
  userGeo: Coordinates | undefined,
  blacklist: Set<string>
): Item[] {
  let pool = items

  // Exclude blacklist first
  pool = pool.filter((it) => !blacklist.has(it.id))

  // Cuisine
  if (filters.cuisines && filters.cuisines.length > 0) {
    const set = new Set(filters.cuisines)
    pool = pool.filter((it) => (it.cuisineCode ? set.has(it.cuisineCode) : false))
  }

  // Price
  if (filters.price) {
    pool = pool.filter((it) => it.price === filters.price)
  }

  // Meal-time
  if (filters.meal) {
    pool = pool.filter((it) => it.meals?.includes(filters.meal!))
  }

  // Distance
  if (filters.distanceMeters && userGeo) {
    pool = pool.filter((it) =>
      it.geo ? distance(userGeo, it.geo) <= (filters.distanceMeters as number) : false
    )
  }

  return pool
}
