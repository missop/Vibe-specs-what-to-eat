export type PriceTier = 'low' | 'mid' | 'high'
export type MealTime = 'breakfast' | 'lunch' | 'dinner' | 'late'

export interface Coordinates { lat: number; lng: number }

export interface I18nLabel { zh: string; en: string }

export interface Item {
  id: string
  type: 'restaurant' | 'dish'
  name: I18nLabel
  cuisine: I18nLabel
  cuisineCode?: string // e.g., 'sichuan', 'cantonese', 'japanese', 'thai'
  price: PriceTier
  geo?: Coordinates
  meals: MealTime[]
  link?: string // map or delivery link
}

export interface FilterState {
  cuisines: string[] // cuisineCode list
  price?: PriceTier
  distanceMeters?: number // undefined when disabled
  meal?: MealTime
}
