import { useEffect, useRef, useState, type FormEvent } from 'react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import { domainOf, faviconUrl, monoOf, normalizeUrl } from '../lib/favicon'
import { defaultShortcuts, useStoredState, type Shortcut } from '../lib/storage'
import { getTopSites } from '../lib/topSites'
import { Modal } from './Modal'

function Tile({
  item,
  onEdit,
  onDelete,
}: {
  item: Shortcut
  onEdit: (s: Shortcut) => void
  onDelete: (id: string) => void
}) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } =
    useSortable({ id: item.id })
  const [imgBroken, setImgBroken] = useState(false)
  const icon = faviconUrl(item.url)

  return (
    <li
      ref={setNodeRef}
      style={{ transform: CSS.Transform.toString(transform), transition }}
      className={`shortcut-tile${isDragging ? ' dragging' : ''}`}
    >
      <a
        href={item.url}
        className="shortcut-link"
        draggable={false}
        {...attributes}
        {...listeners}
      >
        {icon && !imgBroken ? (
          <img
            className="shortcut-favicon"
            src={icon}
            alt=""
            onError={() => setImgBroken(true)}
          />
        ) : (
          <span className="shortcut-mono" aria-hidden="true">
            {monoOf(item.url)}
          </span>
        )}
        <span className="shortcut-name">{item.title || domainOf(item.url)}</span>
      </a>
      <span className="shortcut-tools">
        <button
          type="button"
          className="tool-btn"
          aria-label={`Edit ${item.title}`}
          onClick={() => onEdit(item)}
        >
          ✎
        </button>
        <button
          type="button"
          className="tool-btn danger"
          aria-label={`Delete ${item.title}`}
          onClick={() => onDelete(item.id)}
        >
          ×
        </button>
      </span>
    </li>
  )
}

export function Shortcuts() {
  const [items, setItems, loaded] = useStoredState<Shortcut[]>(
    'shortcuts',
    defaultShortcuts,
  )
  const [modalOpen, setModalOpen] = useState(false)
  const [editing, setEditing] = useState<Shortcut | null>(null)
  const seeded = useRef(false)

  // First run only: replace the untouched seed list with the browser's top sites
  useEffect(() => {
    if (!loaded || seeded.current) return
    seeded.current = true
    void getTopSites(8).then((sites) => {
      if (!sites.length) return
      setItems((prev) => (prev === defaultShortcuts ? sites : prev))
    })
  }, [loaded, setItems])

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  )

  const onDragEnd = (e: DragEndEvent) => {
    const { active, over } = e
    if (!over || active.id === over.id) return
    setItems((prev) => {
      const from = prev.findIndex((s) => s.id === active.id)
      const to = prev.findIndex((s) => s.id === over.id)
      if (from < 0 || to < 0) return prev
      return arrayMove(prev, from, to)
    })
  }

  const openAdd = () => {
    setEditing(null)
    setModalOpen(true)
  }

  const openEdit = (s: Shortcut) => {
    setEditing(s)
    setModalOpen(true)
  }

  const remove = (id: string) =>
    setItems((prev) => prev.filter((s) => s.id !== id))

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const title = String(data.get('title') ?? '').trim()
    const url = normalizeUrl(String(data.get('url') ?? ''))
    if (!url) return
    if (editing) {
      setItems((prev) =>
        prev.map((s) =>
          s.id === editing.id
            ? { ...s, title: title || domainOf(url), url }
            : s,
        ),
      )
    } else {
      setItems((prev) => [
        ...prev,
        {
          id: `sc-${Date.now().toString(36)}`,
          title: title || domainOf(url),
          url,
        },
      ])
    }
    setModalOpen(false)
  }

  return (
    <section aria-labelledby="shortcuts-title">
      <header className="section-head">
        <h2 className="section-title" id="shortcuts-title">
          Shortcuts
        </h2>
        <span className="section-note">Drag to reorder</span>
      </header>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={onDragEnd}
      >
        <SortableContext items={items} strategy={rectSortingStrategy}>
          <ul className="shortcut-grid">
            {items.map((s) => (
              <Tile key={s.id} item={s} onEdit={openEdit} onDelete={remove} />
            ))}
            <li>
              <button
                type="button"
                className="shortcut-tile shortcut-add"
                onClick={openAdd}
              >
                <span className="plus" aria-hidden="true">
                  ＋
                </span>
                <span>Add</span>
              </button>
            </li>
          </ul>
        </SortableContext>
      </DndContext>

      <Modal
        open={modalOpen}
        title={editing ? 'Edit shortcut' : 'Add shortcut'}
        onClose={() => setModalOpen(false)}
      >
        <form onSubmit={submit}>
          <div className="field">
            <label htmlFor="sc-title">Name</label>
            <input
              id="sc-title"
              name="title"
              type="text"
              defaultValue={editing?.title ?? ''}
              placeholder={editing ? domainOf(editing.url) : 'e.g. GitHub'}
            />
          </div>
          <div className="field">
            <label htmlFor="sc-url">URL</label>
            <input
              id="sc-url"
              name="url"
              type="text"
              required
              autoFocus
              defaultValue={editing?.url ?? ''}
              placeholder="example.com"
              inputMode="url"
            />
          </div>
          <div className="modal-actions">
            <button
              type="button"
              className="btn"
              onClick={() => setModalOpen(false)}
            >
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              Save
            </button>
          </div>
        </form>
      </Modal>
    </section>
  )
}
