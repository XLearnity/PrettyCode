import { HexColorPicker, HexColorInput } from 'react-colorful'

interface ColorPickerProps {
  color: string
  onChange: (color: string) => void
  label?: string
}

export function ColorPicker({ color, onChange, label }: ColorPickerProps) {
  return (
    <div className="space-y-2">
      {label && <label className="text-xs text-dark-300">{label}</label>}
      <HexColorPicker color={color} onChange={onChange} style={{ width: '100%' }} />
      <div className="flex items-center gap-2">
        <div className="w-6 h-6 rounded border border-dark-500" style={{ backgroundColor: color }} />
        <HexColorInput
          color={color}
          onChange={onChange}
          prefixed
          className="flex-1 bg-dark-700 border border-dark-600 rounded px-2 py-1 text-xs text-dark-200 font-mono"
        />
      </div>
    </div>
  )
}
