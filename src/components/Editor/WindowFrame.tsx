import { useSettingsStore } from '../../store/useSettingsStore'

interface WindowFrameProps {
  bgColor: string
}

export function WindowFrame({ bgColor }: WindowFrameProps) {
  const { settings } = useSettingsStore()

  return (
    <div
      className="flex items-center px-4 py-3"
      style={{ backgroundColor: adjustBrightness(bgColor, 10) }}
    >
      {settings.windowControls && (
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FF5F56' }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#FFBD2E' }} />
          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: '#27C93F' }} />
        </div>
      )}
      {settings.windowTitle && (
        <div className="flex-1 text-center text-xs text-white/50 font-mono">
          {settings.windowTitle}
        </div>
      )}
      {settings.windowControls && !settings.windowTitle && <div className="flex-1" />}
    </div>
  )
}

function adjustBrightness(hex: string, amount: number): string {
  const c = hex.replace('#', '')
  const r = Math.min(255, parseInt(c.substring(0, 2), 16) + amount)
  const g = Math.min(255, parseInt(c.substring(2, 4), 16) + amount)
  const b = Math.min(255, parseInt(c.substring(4, 6), 16) + amount)
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`
}
