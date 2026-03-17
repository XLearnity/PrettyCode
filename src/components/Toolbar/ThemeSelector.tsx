import { useThemeStore } from '../../store/useThemeStore'
import { getAllThemes } from '../../themes'
import { Dropdown } from '../ui/Dropdown'

export function ThemeSelector() {
  const { activeThemeId, setTheme, customThemes } = useThemeStore()
  const allThemes = getAllThemes(customThemes)

  const options = allThemes.map((t) => ({
    value: t.id,
    label: t.name,
    badge: t.isPaid ? 'PRO' : undefined,
  }))

  function handleChange(id: string) {
    const theme = allThemes.find((t) => t.id === id)
    if (theme?.isPaid && theme.purchaseUrl) {
      window.open(theme.purchaseUrl, '_blank')
      return
    }
    setTheme(id)
  }

  return <Dropdown options={options} value={activeThemeId} onChange={handleChange} />
}
