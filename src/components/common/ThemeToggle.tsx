import { Sun, Moon, Monitor } from 'lucide-react'
import { useTheme, type Theme } from '@/contexts/ThemeContext'

const OPTIONS: { value: Theme; Icon: typeof Sun; label: string }[] = [
  { value: 'system', Icon: Monitor, label: 'System' },
  { value: 'light',  Icon: Sun,     label: 'Light'  },
  { value: 'dark',   Icon: Moon,    label: 'Dark'   },
]

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()

  return (
    <div
      className={`flex items-center rounded-full p-0.5 gap-px ${className ?? ''}`}
      style={{
        background: 'var(--surface-card)',
        border: '1px solid var(--surface-card-border)',
      }}
    >
      {OPTIONS.map(({ value, Icon, label }) => {
        const active = theme === value
        return (
          <button
            key={value}
            onClick={() => setTheme(value)}
            title={label}
            className="w-7 h-7 rounded-full flex items-center justify-center transition-all duration-200"
            style={
              active
                ? {
                    background: value === 'light' ? '#E8FF47' : 'var(--color-surface-elevated)',
                    color: value === 'light' ? '#080808' : 'var(--color-text-primary)',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
                  }
                : {
                    color: 'var(--color-text-muted)',
                  }
            }
          >
            <Icon size={13} strokeWidth={2} />
          </button>
        )
      })}
    </div>
  )
}
