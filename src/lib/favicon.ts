const inExtension =
  typeof chrome !== 'undefined' && !!chrome.runtime?.getURL

export function normalizeUrl(input: string): string {
  const trimmed = input.trim()
  if (!trimmed) return ''
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export function domainOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '')
  } catch {
    return url
  }
}

export function faviconUrl(url: string): string | null {
  if (!inExtension) return null
  try {
    const pageUrl = encodeURIComponent(new URL(url).href)
    return chrome.runtime.getURL(`_favicon/?pageUrl=${pageUrl}&size=64`)
  } catch {
    return null
  }
}

export function monoOf(url: string): string {
  const d = domainOf(url)
  return (d[0] ?? '・').toUpperCase()
}
