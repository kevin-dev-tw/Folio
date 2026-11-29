import { domainOf } from './favicon'
import type { Shortcut } from './storage'

export async function getTopSites(limit = 8): Promise<Shortcut[]> {
  if (typeof chrome === 'undefined' || !chrome.topSites?.get) return []
  try {
    const sites = await chrome.topSites.get()
    return sites
      .filter((s) => /^https?:\/\//.test(s.url))
      .slice(0, limit)
      .map((s, i) => ({
        id: `ts-${i}-${Date.now().toString(36)}`,
        title: s.title || domainOf(s.url),
        url: s.url,
      }))
  } catch {
    return []
  }
}
