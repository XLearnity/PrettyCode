import { ThemeSelector } from './ThemeSelector'
import { LanguageSelector } from './LanguageSelector'
import { BackgroundButton } from './BackgroundButton'
import { SettingsButton } from './SettingsButton'
import { CopyButton } from './CopyButton'
import { TweetButton } from './TweetButton'
import { ExportButton } from './ExportButton'

interface ToolbarProps {
  getElement: () => HTMLElement | null
}

export function Toolbar({ getElement }: ToolbarProps) {
  return (
    <div className="flex items-center justify-between px-4 py-3 bg-dark-800 border-b border-dark-700">
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-dark-100 mr-3 font-mono">PrettyCode</span>
        <ThemeSelector />
        <LanguageSelector />
        <BackgroundButton />
      </div>
      <div className="flex items-center gap-1">
        <CopyButton getElement={getElement} />
        <TweetButton />
        <SettingsButton />
        <ExportButton getElement={getElement} />
      </div>
    </div>
  )
}
