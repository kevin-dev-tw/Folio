import { useCallback, useEffect, useRef, useState } from 'react'

export interface Shortcut {
  id: string
  title: string
  url: string
}

export interface TodoItem {
  id: string
  text: string
  done: boolean
}

export type Theme = 'light' | 'dark' | 'auto'
export type BgMode = 'paper' | 'image'

export interface Settings {
  theme: Theme
  showSeconds: boolean
  bg: BgMode
  bgUrl: string
}

export const defaultSettings: Settings = {
  theme: 'light',
  showSeconds: false,
  bg: 'paper',
  bgUrl: '',
}

export const defaultShortcuts: Shortcut[] = [
  { id: 'seed-yt', title: 'YouTube', url: 'https://www.youtube.com' },
  { id: 'seed-gmail', title: 'Gmail', url: 'https://mail.google.com' },
  { id: 'seed-maps', title: 'Google Maps', url: 'https://maps.google.com' },
  { id: 'seed-github', title: 'GitHub', url: 'https://github.com' },
]

export type StorageKey = 'shortcuts' | 'todos' | 'settings'

const hasChromeStorage =
  typeof chrome !== 'undefined' && !!chrome.storage?.sync

export async function getItem<T>(key: StorageKey, fallback: T): Promise<T> {
  if (hasChromeStorage) {
    try {
      const result = await chrome.storage.sync.get(key)
      return (result[key] as T) ?? fallback
    } catch {
      return fallback
    }
  }
  try {
    const raw = localStorage.getItem(`newtab.${key}`)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export async function setItem<T>(key: StorageKey, value: T): Promise<void> {
  if (hasChromeStorage) {
    try {
      await chrome.storage.sync.set({ [key]: value })
      return
    } catch {
      /* fall through to localStorage */
    }
  }
  try {
    localStorage.setItem(`newtab.${key}`, JSON.stringify(value))
  } catch {
    /* quota exceeded — ignore */
  }
}

export function useStoredState<T>(
  key: StorageKey,
  fallback: T,
): readonly [T, (v: T | ((prev: T) => T)) => void, boolean] {
  const [value, setValue] = useState<T>(fallback)
  const [loaded, setLoaded] = useState(false)
  const fallbackRef = useRef(fallback)

  useEffect(() => {
    let alive = true
    getItem<T>(key, fallbackRef.current).then((v) => {
      if (alive) {
        setValue(v)
        setLoaded(true)
      }
    })
    return () => {
      alive = false
    }
  }, [key])

  const set = useCallback(
    (v: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const next = typeof v === 'function' ? (v as (p: T) => T)(prev) : v
        void setItem(key, next)
        return next
      })
    },
    [key],
  )

  return [value, set, loaded] as const
}
