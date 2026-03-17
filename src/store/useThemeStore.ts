import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CustomTheme } from '../themes/types'

interface ThemeState {
  activeThemeId: string
  customThemes: CustomTheme[]
  setTheme: (id: string) => void
  addCustomTheme: (theme: CustomTheme) => void
  removeCustomTheme: (id: string) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      activeThemeId: 'one-dark',
      customThemes: [],
      setTheme: (id) => set({ activeThemeId: id }),
      addCustomTheme: (theme) =>
        set((state) => ({ customThemes: [...state.customThemes, theme] })),
      removeCustomTheme: (id) =>
        set((state) => ({
          customThemes: state.customThemes.filter((t) => t.id !== id),
          activeThemeId: state.activeThemeId === id ? 'one-dark' : state.activeThemeId,
        })),
    }),
    { name: 'prettycode-theme' }
  )
)
