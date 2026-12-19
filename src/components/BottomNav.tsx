export type AppTab = 'learn' | 'review' | 'glossary'

const TABS: Array<{ id: AppTab; label: string; icon: string }> = [
  { id: 'learn', label: 'Learn', icon: '⌂' },
  { id: 'review', label: 'Review', icon: '↻' },
  { id: 'glossary', label: 'Glossary', icon: 'अ' },
]

export function BottomNav({
  tab,
  dueCount,
  onChange,
}: {
  tab: AppTab
  dueCount: number
  onChange: (tab: AppTab) => void
}) {
  return (
    <nav className="safe-nav fixed inset-x-0 bottom-0 z-20 border-t border-line bg-card/95 backdrop-blur">
      <div className="mx-auto grid max-w-xl grid-cols-3 px-2 pt-2">
        {TABS.map((item) => {
          const active = item.id === tab
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onChange(item.id)}
              className={`relative flex flex-col items-center gap-1 rounded-2xl px-2 py-2 text-xs font-extrabold ${
                active ? 'text-terracotta' : 'text-muted'
              }`}
            >
              <span className={`text-lg ${item.id === 'glossary' ? 'deva' : ''}`}>{item.icon}</span>
              {item.label}
              {item.id === 'review' && dueCount > 0 ? (
                <span className="absolute right-5 top-1 min-w-5 rounded-full bg-terracotta px-1.5 text-[10px] leading-5 text-white">
                  {dueCount}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </nav>
  )
}
