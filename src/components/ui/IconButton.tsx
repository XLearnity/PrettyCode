import clsx from 'clsx'

interface IconButtonProps {
  children: React.ReactNode
  onClick?: () => void
  title?: string
  className?: string
  variant?: 'default' | 'primary'
}

export function IconButton({ children, onClick, title, className, variant = 'default' }: IconButtonProps) {
  return (
    <button
      onClick={onClick}
      title={title}
      className={clsx(
        'flex items-center justify-center rounded-lg p-2 transition-colors',
        variant === 'default' && 'hover:bg-dark-700 text-dark-300 hover:text-dark-100',
        variant === 'primary' && 'bg-blue-600 hover:bg-blue-500 text-white',
        className
      )}
    >
      {children}
    </button>
  )
}
