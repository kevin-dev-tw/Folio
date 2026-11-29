import { useEffect, useState } from 'react'
import { Clock } from './components/Clock'
import { SearchBar } from './components/SearchBar'
import { SettingsDrawer } from './components/SettingsDrawer'
import { Shortcuts } from './components/Shortcuts'
import { TodoList } from './components/TodoList'
import {
  defaultSettings,
  useStoredState,
  type Settings,
} from './lib/storage'

function usePrefersDark(): boolean {
  const [dark, setDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    const onChange = (e: MediaQueryListEvent) => setDark(e.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return dark
}

export default function App() {
  const [storedSettings, setSettings] = useStoredState<Settings>(
    'settings',
    defaultSettings,
  )
  const settings = { ...defaultSettings, ...storedSettings }
  const [settingsOpen, setSettingsOpen] = useState(false)
  const prefersDark = usePrefersDark()
  const theme =
    settings.theme === 'auto' ? (prefersDark ? 'dark' : 'light') : settings.theme

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const bgUrl =
    settings.bg !== 'paper' ? settings.bgUrl.trim() || null : null

  useEffect(() => {
    const body = document.body.style
    if (bgUrl) {
      body.backgroundImage = `linear-gradient(var(--bg-veil), var(--bg-veil)), url("${bgUrl}")`
      body.backgroundSize = 'cover'
      body.backgroundPosition = 'center'
      body.backgroundAttachment = 'fixed'
    } else {
      body.backgroundImage = ''
      body.backgroundSize = ''
      body.backgroundPosition = ''
      body.backgroundAttachment = ''
    }
  }, [bgUrl])

  const patch = (p: Partial<Settings>) =>
    setSettings((prev) => ({ ...prev, ...p }))

  return (
    <div className="page">
      <header className="masthead" data-enter>
        <div className="brand">Folio</div>
        <div className="masthead-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label="Settings"
            onClick={() => setSettingsOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
              <path
                d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </header>

      <main>
        <section className="hero" data-enter="2" aria-label="Current time">
          <Clock showSeconds={settings.showSeconds} />
        </section>

        <div data-enter="3">
          <SearchBar />
        </div>

        <div className="lower-grid" data-enter="4">
          <Shortcuts />
          <TodoList />
        </div>
      </main>

      <SettingsDrawer
        open={settingsOpen}
        settings={settings}
        onChange={patch}
        onClose={() => setSettingsOpen(false)}
      />
    </div>
  )
}
