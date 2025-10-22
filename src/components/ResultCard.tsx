"use client"
import type { Item } from '@/types'

export interface ResultCardProps {
  item: Item
  distanceMeters?: number
  isFavorite?: boolean
  isBlacklisted?: boolean
  onFavorite: (id: string) => void
  onBlacklist: (id: string) => void
  onOpenLink?: (url: string) => void
}

export default function ResultCard({
  item,
  distanceMeters,
  isFavorite,
  isBlacklisted,
  onFavorite,
  onBlacklist,
  onOpenLink,
}: ResultCardProps) {
  return (
    <div className="w-full rounded-2xl border p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-lg font-semibold">
            {item.name.zh} / {item.name.en}
          </div>
          <div className="text-sm opacity-75">
            {item.cuisine.zh} · {item.cuisine.en} · {item.price}
            {typeof distanceMeters === 'number' && (
              <>
                {' '}· {distanceMeters < 1000 ? `${Math.round(distanceMeters)} m` : `${(distanceMeters / 1000).toFixed(1)} km`}
              </>
            )}
          </div>
        </div>
        {item.link && (
          <a
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => {
              if (onOpenLink) {
                e.preventDefault()
                onOpenLink(item.link!)
              }
            }}
            className="text-sm underline"
          >
            Open
          </a>
        )}
      </div>
      <div className="mt-3 flex gap-2">
        <button
          type="button"
          onClick={() => onFavorite(item.id)}
          className={`rounded-full border px-3 py-1 text-sm ${isFavorite ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
          aria-pressed={isFavorite}
        >
          {isFavorite ? 'Favorited' : 'Favorite'}
        </button>
        <button
          type="button"
          onClick={() => onBlacklist(item.id)}
          className={`rounded-full border px-3 py-1 text-sm ${isBlacklisted ? 'bg-black text-white dark:bg-white dark:text-black' : ''}`}
          aria-pressed={isBlacklisted}
        >
          {isBlacklisted ? 'Blacklisted' : 'Blacklist'}
        </button>
      </div>
    </div>
  )
}
