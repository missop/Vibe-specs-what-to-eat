"use client"
import { useId } from 'react'
import type { FilterState, PriceTier, MealTime } from '@/types'
import LangToggle from '@/components/LangToggle'

export interface FilterBarProps {
  filters: FilterState
  cuisines: { code: string; label: string }[]
  distanceOptions: { value: number; label: string }[]
  geoEnabled: boolean
  onChange: (next: FilterState) => void
}

export default function FilterBar({ filters, cuisines, distanceOptions, geoEnabled, onChange }: FilterBarProps) {
  const cuisineId = useId()
  const priceId = useId()
  const mealId = useId()
  const distanceId = useId()

  const toggleCuisine = (code: string) => {
    const set = new Set(filters.cuisines)
    if (set.has(code)) set.delete(code)
    else set.add(code)
    onChange({ ...filters, cuisines: Array.from(set) })
  }

  return (
    <div className="w-full space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-lg font-semibold">Filters</div>
        <LangToggle />
      </div>

      {/* Cuisine multi-select */}
      <div>
        <label htmlFor={cuisineId} className="block text-sm font-medium opacity-80">
          Cuisine
        </label>
        <div id={cuisineId} className="mt-2 flex flex-wrap gap-2">
          {cuisines.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => toggleCuisine(c.code)}
              className={`rounded-full border px-3 py-1 text-sm ${
                filters.cuisines.includes(c.code)
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'bg-transparent'
              }`}
              aria-pressed={filters.cuisines.includes(c.code)}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Price tier */}
      <div>
        <label htmlFor={priceId} className="block text-sm font-medium opacity-80">
          Price
        </label>
        <select
          id={priceId}
          className="mt-2 w-full rounded border px-3 py-2 text-sm"
          value={filters.price ?? ''}
          onChange={(e) =>
            onChange({
              ...filters,
              price: (e.target.value ? (e.target.value as PriceTier) : undefined),
            })
          }
        >
          <option value="">Any</option>
          <option value="low">Low</option>
          <option value="mid">Mid</option>
          <option value="high">High</option>
        </select>
      </div>

      {/* Meal time */}
      <div>
        <label htmlFor={mealId} className="block text-sm font-medium opacity-80">
          Meal
        </label>
        <select
          id={mealId}
          className="mt-2 w-full rounded border px-3 py-2 text-sm"
          value={filters.meal ?? ''}
          onChange={(e) =>
            onChange({
              ...filters,
              meal: (e.target.value ? (e.target.value as MealTime) : undefined),
            })
          }
        >
          <option value="">Any</option>
          <option value="breakfast">Breakfast</option>
          <option value="lunch">Lunch</option>
          <option value="dinner">Dinner</option>
          <option value="late">Late night</option>
        </select>
      </div>

      {/* Distance */}
      <div>
        <label htmlFor={distanceId} className="block text-sm font-medium opacity-80">
          Distance
        </label>
        <select
          id={distanceId}
          className="mt-2 w-full rounded border px-3 py-2 text-sm disabled:opacity-60"
          value={filters.distanceMeters ?? ''}
          onChange={(e) =>
            onChange({
              ...filters,
              distanceMeters: e.target.value ? Number(e.target.value) : undefined,
            })
          }
          disabled={!geoEnabled}
          aria-disabled={!geoEnabled}
          aria-describedby={!geoEnabled ? `${distanceId}-help` : undefined}
        >
          <option value="">Off</option>
          {distanceOptions.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        {!geoEnabled && (
          <p id={`${distanceId}-help`} className="mt-1 text-xs opacity-70">
            Enable location to filter by distance
          </p>
        )}
      </div>
    </div>
  )
}
