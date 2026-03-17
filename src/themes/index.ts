import { presetThemes } from './presets'
import type { Theme, CustomTheme } from './types'

export type { Theme, CustomTheme, ThemeColors } from './types'

export function getThemeById(id: string, customThemes: CustomTheme[] = []): Theme | undefined {
  return customThemes.find(t => t.id === id) ?? presetThemes.find(t => t.id === id)
}

export function getAllThemes(customThemes: CustomTheme[] = []): Theme[] {
  return [...presetThemes, ...customThemes]
}

export { presetThemes }
export { createEditorTheme } from './codemirror-theme'
