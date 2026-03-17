import { useRef, useEffect } from 'react'
import clsx from 'clsx'

interface PopoverProps {
  open: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
}

export function Popover({ open, onClose, children, className }: PopoverProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) onClose()
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [open, onClose])

  if (!open) return null

  return (
    <div
      ref={ref}
      className={clsx(
        'absolute top-full mt-2 rounded-xl bg-dark-800 border border-dark-600 shadow-2xl z-50 p-4',
        className
      )}
    >
      {children}
    </div>
  )
}
