import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { copyToClipboard } from '../../lib/export'
import { useSettingsStore } from '../../store/useSettingsStore'
import { IconButton } from '../ui/IconButton'

interface CopyButtonProps {
  getElement: () => HTMLElement | null
}

export function CopyButton({ getElement }: CopyButtonProps) {
  const [copied, setCopied] = useState(false)
  const { settings } = useSettingsStore()

  async function handleCopy() {
    const el = getElement()
    if (!el) return
    try {
      await copyToClipboard(el, settings.exportScale)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // clipboard API may not be available
    }
  }

  return (
    <IconButton onClick={handleCopy} title="Copy to clipboard">
      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
    </IconButton>
  )
}
