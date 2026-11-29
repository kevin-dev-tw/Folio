import type { BgMode, Settings, Theme } from '../lib/storage'
import { CustomSelect } from './CustomSelect'
import { Modal } from './Modal'

interface SettingsDrawerProps {
  open: boolean
  settings: Settings
  onChange: (patch: Partial<Settings>) => void
  onClose: () => void
}

export function SettingsDrawer({
  open,
  settings,
  onChange,
  onClose,
}: SettingsDrawerProps) {
  return (
    <Modal open={open} title="Settings" onClose={onClose}>
      <CustomSelect
        id="set-theme"
        label="Theme"
        value={settings.theme}
        onChange={(v) => onChange({ theme: v as Theme })}
        options={[
          { value: 'light', label: 'Light (paper)' },
          { value: 'dark', label: 'Dark (ink)' },
          { value: 'auto', label: 'System' },
        ]}
      />
      <CustomSelect
        id="set-bg"
        label="Background"
        value={settings.bg === 'paper' ? 'paper' : 'image'}
        onChange={(v) => onChange({ bg: v as BgMode })}
        options={[
          { value: 'paper', label: 'Paper (default)' },
          { value: 'image', label: 'Image URL' },
        ]}
      />
      {settings.bg !== 'paper' && (
        <div className="field">
          <div className="field-row">
            <label htmlFor="set-bg-url">Image URL</label>
            {settings.bgUrl && (
              <button
                type="button"
                className="field-remove"
                onClick={() => onChange({ bgUrl: '', bg: 'paper' })}
              >
                Remove
              </button>
            )}
          </div>
          <input
            id="set-bg-url"
            type="text"
            value={settings.bgUrl}
            placeholder="https://example.com/photo.jpg"
            inputMode="url"
            onChange={(e) => onChange({ bgUrl: e.target.value })}
          />
        </div>
      )}
      <div className="field field-check">
        <input
          id="set-seconds"
          type="checkbox"
          checked={settings.showSeconds}
          onChange={(e) => onChange({ showSeconds: e.target.checked })}
        />
        <label htmlFor="set-seconds">Show seconds on the clock</label>
      </div>
      <div className="modal-actions">
        <button type="button" className="btn btn-primary" onClick={onClose}>
          Done
        </button>
      </div>
    </Modal>
  )
}
