import { useState, type FormEvent } from 'react'
import { useStoredState, type TodoItem } from '../lib/storage'

export function TodoList() {
  const [todos, setTodos] = useStoredState<TodoItem[]>('todos', [])
  const [draft, setDraft] = useState('')

  const add = (e: FormEvent) => {
    e.preventDefault()
    const text = draft.trim()
    if (!text) return
    setTodos((prev) => [
      ...prev,
      { id: `td-${Date.now().toString(36)}`, text, done: false },
    ])
    setDraft('')
  }

  const toggle = (id: string) =>
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    )

  const remove = (id: string) =>
    setTodos((prev) => prev.filter((t) => t.id !== id))

  return (
    <section aria-labelledby="todo-title">
      <header className="section-head">
        <h2 className="section-title" id="todo-title">
          To-dos
        </h2>
        <span className="section-note">
          {todos.filter((t) => !t.done).length} remaining
        </span>
      </header>
      <div className="todo-panel">
        {todos.length === 0 ? (
          <p className="todo-empty">Nothing to do today</p>
        ) : (
          <ul className="todo-list">
            {todos.map((t) => (
              <li key={t.id} className={`todo-item${t.done ? ' done' : ''}`}>
                <button
                  type="button"
                  className="todo-check"
                  role="checkbox"
                  aria-checked={t.done}
                  aria-label={t.done ? `Mark "${t.text}" as not done` : `Mark "${t.text}" done`}
                  onClick={() => toggle(t.id)}
                >
                  {t.done && (
                    <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true">
                      <path
                        d="M2 6.5 4.8 9 10 3.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
                <span className="todo-text">{t.text}</span>
                <button
                  type="button"
                  className="todo-del"
                  aria-label={`Delete "${t.text}"`}
                  onClick={() => remove(t.id)}
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}
        <form className="todo-form" onSubmit={add}>
          <input
            className="todo-input"
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Add a to-do…"
            aria-label="Add a to-do"
            maxLength={120}
          />
          <button type="submit" className="btn" disabled={!draft.trim()}>
            Add
          </button>
        </form>
      </div>
    </section>
  )
}
