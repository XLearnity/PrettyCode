import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type BackgroundType = 'solid' | 'gradient' | 'image'

export interface GradientStop {
  color: string
  position: number
}

interface BackgroundState {
  type: BackgroundType
  solidColor: string
  gradient: {
    angle: number
    stops: GradientStop[]
  }
  image: {
    url: string | null
    photographer?: string
    photographerUrl?: string
  }
  setType: (type: BackgroundType) => void
  setSolidColor: (color: string) => void
  setGradientAngle: (angle: number) => void
  setGradientStops: (stops: GradientStop[]) => void
  setImage: (url: string | null, photographer?: string, photographerUrl?: string) => void
}

export const useBackgroundStore = create<BackgroundState>()(
  persist(
    (set) => ({
      type: 'gradient',
      solidColor: '#667eea',
      gradient: {
        angle: 135,
        stops: [
          { color: '#667eea', position: 0 },
          { color: '#764ba2', position: 100 },
        ],
      },
      image: { url: null },
      setType: (type) => set({ type }),
      setSolidColor: (color) => set({ solidColor: color }),
      setGradientAngle: (angle) =>
        set((state) => ({ gradient: { ...state.gradient, angle } })),
      setGradientStops: (stops) =>
        set((state) => ({ gradient: { ...state.gradient, stops } })),
      setImage: (url, photographer, photographerUrl) =>
        set({ image: { url, photographer, photographerUrl } }),
    }),
    { name: 'prettycode-bg' }
  )
)
