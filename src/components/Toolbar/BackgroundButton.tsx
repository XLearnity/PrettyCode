import { useState } from 'react'
import { Palette } from 'lucide-react'
import { useBackgroundStore } from '../../store/useBackgroundStore'
import { BackgroundPanel } from '../Panels/BackgroundPanel'

export function BackgroundButton() {
  const [open, setOpen] = useState(false)
  const { type, solidColor, gradient } = useBackgroundStore()

  const previewStyle: React.CSSProperties =
    type === 'gradient'
      ? {
          background: `linear-gradient(${gradient.angle}deg, ${gradient.stops.map((s) => `${s.color} ${s.position}%`).join(', ')})`,
        }
      : { backgroundColor: solidColor }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-dark-700 hover:bg-dark-600 text-dark-200 text-sm transition-colors"
      >
        <div className="w-4 h-4 rounded border border-dark-500" style={previewStyle} />
        <Palette className="w-3.5 h-3.5 opacity-60" />
      </button>
      {open && (
        <div className="absolute top-full left-0 mt-1 z-50">
          <BackgroundPanel onClose={() => setOpen(false)} />
        </div>
      )}
    </div>
  )
}
