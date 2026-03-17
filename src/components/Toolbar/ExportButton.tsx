import { useState } from 'react'
import { Download, ChevronDown } from 'lucide-react'
import { exportPng, exportSvg, exportJpeg } from '../../lib/export'
import { useSettingsStore } from '../../store/useSettingsStore'

interface ExportButtonProps {
  getElement: () => HTMLElement | null
}

export function ExportButton({ getElement }: ExportButtonProps) {
  const [open, setOpen] = useState(false)
  const [exporting, setExporting] = useState(false)
  const { settings } = useSettingsStore()

  async function handleExport(format: 'png' | 'svg' | 'jpeg') {
    const el = getElement()
    if (!el) return
    setExporting(true)
    setOpen(false)
    try {
      switch (format) {
        case 'png':
          await exportPng(el, settings.exportScale)
          break
        case 'svg':
          await exportSvg(el)
          break
        case 'jpeg':
          await exportJpeg(el, settings.exportScale)
          break
      }
    } finally {
      setExporting(false)
    }
  }

  return (
    <div className="relative flex">
      <button
        onClick={() => handleExport('png')}
        disabled={exporting}
        className="flex items-center gap-2 px-3 py-1.5 rounded-l-lg bg-blue-600 hover:bg-blue-500 text-white text-sm transition-colors disabled:opacity-50"
      >
        <Download className="w-4 h-4" />
        <span>{exporting ? 'Exporting...' : 'Export'}</span>
      </button>
      <button
        onClick={() => setOpen(!open)}
        className="px-2 py-1.5 rounded-r-lg bg-blue-700 hover:bg-blue-600 text-white border-l border-blue-500 transition-colors"
      >
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
      {open && (
        <div className="absolute top-full right-0 mt-1 rounded-lg bg-dark-700 border border-dark-600 shadow-xl z-50 overflow-hidden">
          {['png', 'svg', 'jpeg'].map((fmt) => (
            <button
              key={fmt}
              onClick={() => handleExport(fmt as 'png' | 'svg' | 'jpeg')}
              className="w-full text-left px-4 py-2 text-sm text-dark-200 hover:bg-dark-600 transition-colors uppercase"
            >
              {fmt}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
