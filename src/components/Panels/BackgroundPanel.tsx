import { useRef, useEffect } from 'react'
import { useBackgroundStore } from '../../store/useBackgroundStore'
import { Tabs } from '../ui/Tabs'
import { ColorPicker } from './ColorPicker'
import { GradientPicker } from './GradientPicker'
import { ImagePicker } from './ImagePicker'

interface BackgroundPanelProps {
  onClose: () => void
}

const TABS = [
  { id: 'solid', label: 'Solid' },
  { id: 'gradient', label: 'Gradient' },
  { id: 'image', label: 'Image' },
]

export function BackgroundPanel({ onClose }: BackgroundPanelProps) {
  const { type, solidColor, setType, setSolidColor } = useBackgroundStore()
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [onClose])

  return (
    <div
      ref={ref}
      className="w-80 rounded-xl bg-dark-800 border border-dark-600 shadow-2xl p-4 space-y-4"
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-dark-100">Background</h3>
      </div>

      <Tabs tabs={TABS} activeTab={type} onChange={(id) => setType(id as 'solid' | 'gradient' | 'image')} />

      {type === 'solid' && (
        <ColorPicker color={solidColor} onChange={setSolidColor} />
      )}
      {type === 'gradient' && <GradientPicker />}
      {type === 'image' && <ImagePicker />}
    </div>
  )
}
