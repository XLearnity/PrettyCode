import { forwardRef, useCallback } from 'react'
import { WindowFrame } from './WindowFrame'
import { CodeEditor } from './CodeEditor'
import { useThemeStore } from '../../store/useThemeStore'
import { useBackgroundStore } from '../../store/useBackgroundStore'
import { useSettingsStore } from '../../store/useSettingsStore'
import { useEditorStore } from '../../store/useEditorStore'
import { getThemeById } from '../../themes'
import { getLanguageByExtension } from '../../languages'
import { detectLanguage } from '../../lib/language-detect'

export const EditorContainer = forwardRef<HTMLDivElement>(function EditorContainer(_, ref) {
  const { activeThemeId, customThemes } = useThemeStore()
  const { type, solidColor, gradient, image } = useBackgroundStore()
  const { settings } = useSettingsStore()
  const { setCode, setLanguage } = useEditorStore()

  const theme = getThemeById(activeThemeId, customThemes)
  const editorBg = theme?.colors.background ?? '#282c34'

  const backgroundStyle = getBackgroundStyle(type, solidColor, gradient, image)

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      const file = e.dataTransfer.files[0]
      if (!file) return
      const reader = new FileReader()
      reader.onload = (ev) => {
        const content = ev.target?.result as string
        setCode(content)
        const ext = '.' + file.name.split('.').pop()
        const langDef = getLanguageByExtension(ext)
        if (langDef) {
          setLanguage(langDef.id)
        } else {
          setLanguage(detectLanguage(content))
        }
      }
      reader.readAsText(file)
    },
    [setCode, setLanguage]
  )

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault()
  }, [])

  return (
    <div
      ref={ref}
      className="inline-block"
      style={backgroundStyle}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
    >
      <div
        style={{
          padding: `${settings.paddingY}px ${settings.paddingX}px`,
        }}
      >
        <div
          className="overflow-hidden"
          style={{
            borderRadius: `${settings.borderRadius}px`,
            boxShadow: settings.dropShadow
              ? '0 20px 68px rgba(0,0,0,0.55)'
              : 'none',
          }}
        >
          <WindowFrame bgColor={editorBg} />
          <div style={{ backgroundColor: editorBg }}>
            <div className="px-4 pb-4">
              <CodeEditor />
            </div>
          </div>
        </div>
        {settings.watermark && (
          <div className="text-right mt-2 text-xs text-white/30 font-mono">
            PrettyCode
          </div>
        )}
      </div>
    </div>
  )
})

function getBackgroundStyle(
  type: string,
  solidColor: string,
  gradient: { angle: number; stops: { color: string; position: number }[] },
  image: { url: string | null }
): React.CSSProperties {
  switch (type) {
    case 'solid':
      return { backgroundColor: solidColor }
    case 'gradient': {
      const stops = gradient.stops.map((s) => `${s.color} ${s.position}%`).join(', ')
      return { background: `linear-gradient(${gradient.angle}deg, ${stops})` }
    }
    case 'image':
      return image.url
        ? {
            backgroundImage: `url(${image.url})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }
        : { backgroundColor: '#667eea' }
    default:
      return { backgroundColor: solidColor }
  }
}
