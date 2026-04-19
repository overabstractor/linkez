import clsx from 'clsx'

interface NeonTextProps {
  color?: 'lime' | 'magenta' | 'cyan' | 'orange' | 'purple'
  as?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span'
  graffiti?: boolean
  children: React.ReactNode
  className?: string
}

const colorMap = {
  lime: 'text-neon-lime text-glow-lime',
  magenta: 'text-neon-magenta text-glow-magenta',
  cyan: 'text-neon-cyan text-glow-cyan',
  orange: 'text-neon-orange text-glow-orange',
  purple: 'text-neon-purple text-glow-purple',
}

export function NeonText({ color = 'purple', as: Tag = 'span', graffiti = false, children, className }: NeonTextProps) {
  return (
    <Tag
      className={clsx(
        colorMap[color],
        graffiti && 'font-graffiti',
        className
      )}
    >
      {children}
    </Tag>
  )
}
