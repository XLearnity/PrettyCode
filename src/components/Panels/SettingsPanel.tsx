import { useRef, useEffect } from 'react'
import { useSettingsStore } from '../../store/useSettingsStore'

interface SettingsPanelProps {
  onClose: () => void
}

const FONT_OPTIONS = [
  'JetBrains Mono',
  'Fira Code',
  'Source Code Pro',
  'Consolas',
  'Menlo',
]

export function SettingsPanel({ onClose }: SettingsPanelProps) {
  const { settings, updateSetting } = useSettingsStore()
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
      className="w-72 rounded-xl bg-dark-800 border border-dark-600 shadow-2xl p-4 space-y-3"
    >
      <h3 className="text-sm font-medium text-dark-100">Settings</h3>

      <SliderSetting
        label={`Padding X: ${settings.paddingX}px`}
        min={16}
        max={128}
        value={settings.paddingX}
        onChange={(v) => updateSetting('paddingX', v)}
      />

      <SliderSetting
        label={`Padding Y: ${settings.paddingY}px`}
        min={16}
        max={128}
        value={settings.paddingY}
        onChange={(v) => updateSetting('paddingY', v)}
      />

      <SliderSetting
        label={`Font Size: ${settings.fontSize}px`}
        min={12}
        max={24}
        value={settings.fontSize}
        onChange={(v) => updateSetting('fontSize', v)}
      />

      <div>
        <label className="text-xs text-dark-300 block mb-1">Font Family</label>
        <select
          value={settings.fontFamily}
          onChange={(e) => updateSetting('fontFamily', e.target.value)}
          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-2 py-1.5 text-sm text-dark-200"
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <SliderSetting
        label={`Line Height: ${settings.lineHeight}`}
        min={1.2}
        max={2.0}
        step={0.1}
        value={settings.lineHeight}
        onChange={(v) => updateSetting('lineHeight', v)}
      />

      <SliderSetting
        label={`Border Radius: ${settings.borderRadius}px`}
        min={0}
        max={24}
        value={settings.borderRadius}
        onChange={(v) => updateSetting('borderRadius', v)}
      />

      <ToggleSetting label="Line Numbers" checked={settings.lineNumbers} onChange={(v) => updateSetting('lineNumbers', v)} />
      <ToggleSetting label="Window Controls" checked={settings.windowControls} onChange={(v) => updateSetting('windowControls', v)} />
      <ToggleSetting label="Drop Shadow" checked={settings.dropShadow} onChange={(v) => updateSetting('dropShadow', v)} />
      <ToggleSetting label="Watermark" checked={settings.watermark} onChange={(v) => updateSetting('watermark', v)} />

      <div>
        <label className="text-xs text-dark-300 block mb-1">Window Title</label>
        <input
          value={settings.windowTitle}
          onChange={(e) => updateSetting('windowTitle', e.target.value)}
          placeholder="untitled"
          className="w-full bg-dark-700 border border-dark-600 rounded-lg px-2 py-1.5 text-sm text-dark-200"
        />
      </div>

      <div>
        <label className="text-xs text-dark-300 block mb-1">Export Scale</label>
        <div className="flex gap-2">
          {[1, 2, 3].map((s) => (
            <button
              key={s}
              onClick={() => updateSetting('exportScale', s)}
              className={`flex-1 py-1 text-sm rounded-lg transition-colors ${
                settings.exportScale === s
                  ? 'bg-blue-600 text-white'
                  : 'bg-dark-700 text-dark-300 hover:bg-dark-600'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function SliderSetting({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
}: {
  label: string
  min: number
  max: number
  step?: number
  value: number
  onChange: (v: number) => void
}) {
  return (
    <div>
      <label className="text-xs text-dark-300 block mb-1">{label}</label>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-blue-500"
      />
    </div>
  )
}

function ToggleSetting({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex items-center justify-between cursor-pointer">
      <span className="text-xs text-dark-300">{label}</span>
      <div
        onClick={() => onChange(!checked)}
        className={`w-9 h-5 rounded-full relative transition-colors cursor-pointer ${
          checked ? 'bg-blue-600' : 'bg-dark-600'
        }`}
      >
        <div
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-transform ${
            checked ? 'translate-x-4' : 'translate-x-0.5'
          }`}
        />
      </div>
    </label>
  )
}
