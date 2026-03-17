import { useState, useRef, useEffect } from 'react'
import { HexColorPicker } from 'react-colorful'
import { useThemeStore } from '../../store/useThemeStore'
import { getThemeById } from '../../themes'
import type { ThemeColors, CustomTheme } from '../../themes/types'
import { presetThemes } from '../../themes/presets'

interface ThemeEditorProps {
  onClose: () => void
}

const COLOR_FIELDS: { key: keyof ThemeColors; label: string }[] = [
  { key: 'background', label: 'Background' },
  { key: 'text', label: 'Text' },
  { key: 'keyword', label: 'Keywords' },
  { key: 'string', label: 'Strings' },
  { key: 'comment', label: 'Comments' },
  { key: 'variable', label: 'Variables' },
  { key: 'definition', label: 'Definitions' },
  { key: 'property', label: 'Properties' },
  { key: 'number', label: 'Numbers' },
  { key: 'operator', label: 'Operators' },
  { key: 'attribute', label: 'Attributes' },
  { key: 'meta', label: 'Meta' },
]

export function ThemeEditor({ onClose }: ThemeEditorProps) {
  const { addCustomTheme, setTheme, customThemes } = useThemeStore()
  const [name, setName] = useState('My Theme')
  const [baseId, setBaseId] = useState('one-dark')
  const [colors, setColors] = useState<ThemeColors>(
    () => getThemeById('one-dark', customThemes)?.colors ?? presetThemes[0].colors
  )
  const [editingField, setEditingField] = useState<keyof ThemeColors | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [onClose])

  function handleBaseChange(id: string) {
    setBaseId(id)
    const theme = presetThemes.find((t) => t.id === id)
    if (theme) setColors(theme.colors)
  }

  function handleCreate() {
    const id = `custom-${Date.now()}`
    const theme: CustomTheme = {
      id,
      name: name.trim() || 'Custom Theme',
      colors,
      basePreset: baseId,
      isCustom: true,
    }
    addCustomTheme(theme)
    setTheme(id)
    onClose()
  }

  return (
    <div
      ref={ref}
      className="w-80 max-h-[80vh] overflow-y-auto rounded-xl bg-dark-800 border border-dark-600 shadow-2xl p-4 space-y-3"
    >
      <h3 className="text-sm font-medium text-dark-100">Create Custom Theme</h3>

      <div>
        <label className="text-xs text-dark-300 block mb-1">Theme Name</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-2 py-1.5 text-sm text-dark-200"
        />
      </div>

      <div>
        <label className="text-xs text-dark-300 block mb-1">Base Preset</label>
        <select
          value={baseId}
          onChange={(e) => handleBaseChange(e.target.value)}
          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-2 py-1.5 text-sm text-dark-200"
        >
          {presetThemes.filter((t) => !t.isPaid).map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </div>

      <div className="space-y-2">
        {COLOR_FIELDS.map(({ key, label }) => (
          <div key={key}>
            <button
              onClick={() => setEditingField(editingField === key ? null : key)}
              className="w-full flex items-center gap-2 text-xs text-dark-300 hover:text-dark-100 transition-colors"
            >
              <div
                className="w-4 h-4 rounded border border-dark-500"
                style={{ backgroundColor: colors[key] }}
              />
              <span className="flex-1 text-left">{label}</span>
              <span className="font-mono text-dark-400">{colors[key]}</span>
            </button>
            {editingField === key && (
              <div className="mt-2">
                <HexColorPicker
                  color={colors[key]}
                  onChange={(color) => setColors({ ...colors, [key]: color })}
                  style={{ width: '100%' }}
                />
              </div>
            )}
          </div>
        ))}
      </div>

      <button
        onClick={handleCreate}
        className="w-full py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-sm font-medium transition-colors"
      >
        Create Theme
      </button>
    </div>
  )
}
