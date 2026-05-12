import { motion } from 'framer-motion'
import { Sparkles, Monitor, Sun, Moon } from 'lucide-react'
import { useTheme } from '@/contexts/ThemeContext'

const THEME_OPTIONS = [
  { id: 'system', Icon: Monitor, label: 'Sistema' },
  { id: 'light',  Icon: Sun,     label: 'Claro'   },
  { id: 'dark',   Icon: Moon,    label: 'Oscuro'  },
] as const

export function Footer() {
  const { theme, setTheme } = useTheme()

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-12 pb-8 flex flex-col items-center gap-4"
    >
      {/* Theme toggle */}
      <div
        className="flex items-center gap-0.5 rounded-xl p-1"
        style={{
          background: 'var(--surface-card)',
          border: '1px solid var(--surface-card-border)',
        }}
      >
        {THEME_OPTIONS.map(({ id, Icon, label }) => {
          const active = theme === id
          return (
            <button
              key={id}
              onClick={() => setTheme(id)}
              title={label}
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200"
              style={{
                background: active ? 'var(--color-surface-elevated)' : 'transparent',
                color: active
                  ? 'var(--color-text-primary)'
                  : 'var(--color-text-muted)',
              }}
            >
              <Icon size={14} />
            </button>
          )
        })}
      </div>

      {/* Powered by */}
      <a
        href="/"
        className="inline-flex items-center gap-1.5 transition-colors text-xs"
        style={{ color: 'var(--color-text-muted)' }}
        onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-text-secondary)')}
        onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-text-muted)')}
      >
        <Sparkles size={12} />
        Powered by Linkez
      </a>
    </motion.footer>
  )
}
