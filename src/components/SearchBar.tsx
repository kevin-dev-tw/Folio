import { useState, type FormEvent } from 'react'

const SEARCH_URL = 'https://www.google.com/search?q='

export function SearchBar() {
  const [query, setQuery] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const q = query.trim()
    if (!q) return
    window.location.href = SEARCH_URL + encodeURIComponent(q)
  }

  return (
    <section className="search" aria-label="Search">
      <form className="search-form" onSubmit={submit} role="search">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16.5 16.5 21 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          className="search-input"
          type="search"
          placeholder="Search"
          aria-label="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoFocus
          enterKeyHint="search"
        />
      </form>
    </section>
  )
}
