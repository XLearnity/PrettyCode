import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface EditorSettings {
  paddingX: number
  paddingY: number
  fontSize: number
  fontFamily: string
  lineNumbers: boolean
  lineHeight: number
  windowControls: boolean
  windowTitle: string
  dropShadow: boolean
  borderRadius: number
  watermark: boolean
  exportScale: number
}

interface SettingsState {
  settings: EditorSettings
  updateSetting: <K extends keyof EditorSettings>(key: K, value: EditorSettings[K]) => void
}

const defaultSettings: EditorSettings = {
  paddingX: 56,
  paddingY: 56,
  fontSize: 14,
  fontFamily: 'JetBrains Mono',
  lineNumbers: false,
  lineHeight: 1.6,
  windowControls: true,
  windowTitle: '',
  dropShadow: true,
  borderRadius: 12,
  watermark: false,
  exportScale: 2,
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      settings: defaultSettings,
      updateSetting: (key, value) =>
        set((state) => ({
          settings: { ...state.settings, [key]: value },
        })),
    }),
    { name: 'prettycode-settings' }
  )
)
