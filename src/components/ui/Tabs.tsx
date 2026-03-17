import clsx from 'clsx'

interface TabsProps {
  tabs: { id: string; label: string }[]
  activeTab: string
  onChange: (id: string) => void
}

export function Tabs({ tabs, activeTab, onChange }: TabsProps) {
  return (
    <div className="flex gap-1 p-1 bg-dark-700 rounded-lg">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={clsx(
            'px-3 py-1.5 text-sm rounded-md transition-colors',
            activeTab === tab.id
              ? 'bg-dark-600 text-dark-100'
              : 'text-dark-400 hover:text-dark-200'
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  )
}
