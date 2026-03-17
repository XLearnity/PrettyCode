import { useState } from 'react'
import { Settings } from 'lucide-react'
import { IconButton } from '../ui/IconButton'
import { SettingsPanel } from '../Panels/SettingsPanel'

export function SettingsButton() {
  const [open, setOpen] = useState(false)

  return (
    <div className="relative">
      <IconButton onClick={() => setOpen(!open)} title="Settings">
        <Settings className="w-4 h-4" />
      </IconButton>
      {open && (
        <div className="absolute top-full right-0 mt-1 z-50">
          <SettingsPanel onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}
