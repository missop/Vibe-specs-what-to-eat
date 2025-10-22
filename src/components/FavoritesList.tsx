"use client"
import type { Item } from '@/types'

export interface FavoritesListProps {
  items: Item[]
  favoriteIds: Set<string>
  onUnfavorite: (id: string) => void
}

export default function FavoritesList({ items, favoriteIds, onUnfavorite }: FavoritesListProps) {
  const favorites = items.filter((it) => favoriteIds.has(it.id))
  if (favorites.length === 0) return null

  return (
    <div className="w-full space-y-2">
      <h2 className="text-lg font-semibold">Favorites</h2>
      <ul className="space-y-2">
        {favorites.map((it) => (
          <li key={it.id} className="flex items-center justify-between rounded-lg border px-3 py-2">
            <div className="text-sm">
              <div className="font-medium">{it.name.zh} / {it.name.en}</div>
              <div className="opacity-70">{it.cuisine.zh} · {it.cuisine.en} · {it.price}</div>
            </div>
            <button
              type="button"
              onClick={() => onUnfavorite(it.id)}
              className="rounded-full border px-3 py-1 text-sm"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
