type Json = string | number | boolean | null | Json[] | { [key: string]: Json }

const memoryStore = new Map<string, string>()

function hasLocalStorage(): boolean {
  if (typeof window === 'undefined') return false
  try {
    const k = '__test__'
    window.localStorage.setItem(k, '1')
    window.localStorage.removeItem(k)
    return true
  } catch {
    return false
  }
}

export function isLocalStorageAvailable(): boolean {
  return hasLocalStorage()
}

function readRaw(key: string): string | null {
  if (hasLocalStorage()) {
    try {
      return window.localStorage.getItem(key)
    } catch {
      // fall through to memory
    }
  }
  return memoryStore.get(key) ?? null
}

function writeRaw(key: string, value: string) {
  if (hasLocalStorage()) {
    try {
      window.localStorage.setItem(key, value)
      return
    } catch {
      // fall through to memory
    }
  }
  memoryStore.set(key, value)
}

export function get<T = unknown>(key: string, fallback: T): T {
  const raw = readRaw(key)
  if (raw == null) return fallback
  try {
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export function set<T = Json>(key: string, value: T): void {
  writeRaw(key, JSON.stringify(value))
}

export const StorageKeys = {
  favorites: 'favorites',
  blacklist: 'blacklist',
  lang: 'lang',
  filters: 'filters',
} as const
