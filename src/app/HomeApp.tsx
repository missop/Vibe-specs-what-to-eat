"use client"
import { useEffect, useMemo, useState } from 'react'
import type { Coordinates, FilterState, Item } from '@/types'
import { loadItems } from '@/services/data'
import { filterItems } from '@/services/filter'
import { pickOne } from '@/services/random'
import { requestPermission, distance as haversine } from '@/services/geo'
import { get as storageGet, set as storageSet, StorageKeys, isLocalStorageAvailable } from '@/services/storage'
import FilterBar from '@/components/FilterBar'
import RandomButton from '@/components/RandomButton'
import ResultCard from '@/components/ResultCard'
import { t } from '@/i18n'
import FavoritesList from '@/components/FavoritesList'
import { useToast } from '@/components/Toast'

const DEFAULT_FILTERS: FilterState = { cuisines: [], price: undefined, distanceMeters: undefined, meal: undefined }

export default function HomeApp() {
  const { push } = useToast()
  const [items, setItems] = useState<Item[]>([])
  const [filters, setFilters] = useState<FilterState>(() => storageGet<FilterState>(StorageKeys.filters, DEFAULT_FILTERS))
  const [favorites, setFavorites] = useState<Set<string>>(
    () => new Set(storageGet<string[]>(StorageKeys.favorites, []))
  )
  const [blacklist, setBlacklist] = useState<Set<string>>(
    () => new Set(storageGet<string[]>(StorageKeys.blacklist, []))
  )
  const [userGeo, setUserGeo] = useState<Coordinates | undefined>(undefined)
  const [result, setResult] = useState<Item | null>(null)

  useEffect(() => {
    loadItems().then(setItems).catch(() => setItems([]))
    if (!isLocalStorageAvailable()) {
      push('Storage unavailable; data will not persist')
    }
  }, [push])

  // persist filters when changed
  useEffect(() => {
    storageSet(StorageKeys.filters, filters)
  }, [filters])

  // derive cuisine options from dataset
  const cuisineOptions = useMemo(() => {
    const map = new Map<string, string>()
    for (const it of items) {
      if (it.cuisineCode) {
        // prefer ZH label; could switch by i18n later if needed
        map.set(it.cuisineCode, `${it.cuisine.zh}/${it.cuisine.en}`)
      }
    }
    return Array.from(map.entries()).map(([code, label]) => ({ code, label }))
  }, [items])

  const distanceOptions = [
    { value: 500, label: '500 m' },
    { value: 1000, label: '1 km' },
    { value: 3000, label: '3 km' },
  ]

  const eligible = useMemo(
    () => filterItems(items, filters, userGeo, blacklist),
    [items, filters, userGeo, blacklist]
  )

  const onRandom = () => {
    const pick = pickOne(eligible)
    setResult(pick)
  }

  const ensureGeo = async () => {
    const pos = await requestPermission()
    if (pos) setUserGeo(pos)
    else push('Geolocation denied or unavailable')
  }

  const toggleFavorite = (id: string) => {
    const next = new Set(favorites)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setFavorites(next)
    storageSet(StorageKeys.favorites, Array.from(next))
  }

  const toggleBlacklist = (id: string) => {
    const next = new Set(blacklist)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setBlacklist(next)
    storageSet(StorageKeys.blacklist, Array.from(next))

    // if current result was blacklisted, clear it
    if (result && result.id === id) setResult(null)
  }

  const resultDistance = useMemo(() => {
    if (!userGeo || !result || !result.geo) return undefined
    return haversine(userGeo, result.geo)
  }, [userGeo, result])

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center gap-6 py-10 px-6 bg-white dark:bg-black sm:items-start">
        <h1 className="text-2xl font-semibold">{t('home.title')}</h1>

        <FilterBar
          filters={filters}
          cuisines={cuisineOptions}
          distanceOptions={distanceOptions}
          geoEnabled={!!userGeo}
          onChange={setFilters}
        />

        <div className="flex items-center gap-3">
          {!userGeo && (
            <button
              type="button"
              onClick={ensureGeo}
              className="rounded-full border px-3 py-2 text-sm"
            >
              Enable Location
            </button>
          )}
          <RandomButton onClick={onRandom} label={t('home.instructions')} />
        </div>

        {result ? (
          <ResultCard
            item={result}
            distanceMeters={resultDistance}
            isFavorite={favorites.has(result.id)}
            isBlacklisted={blacklist.has(result.id)}
            onFavorite={toggleFavorite}
            onBlacklist={toggleBlacklist}
          />)
          : (
            <div className="opacity-70 text-sm">
              {eligible.length === 0 ? (
                <div className="space-y-1">
                  <div>No results.</div>
                  <ul className="list-disc pl-5">
                    <li>Clear price filter</li>
                    <li>Turn off or widen distance</li>
                    <li>Select fewer cuisines</li>
                  </ul>
                </div>
              ) : (
                'Tap Random to get a suggestion.'
              )}
            </div>
          )}
      </main>
      <section className="w-full max-w-3xl px-6 pb-10">
        <FavoritesList
          items={items}
          favoriteIds={favorites}
          onUnfavorite={toggleFavorite}
        />
      </section>
    </div>
  )
}
