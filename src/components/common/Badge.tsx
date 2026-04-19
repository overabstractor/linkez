import clsx from 'clsx'

interface BadgeProps {
  variant?: 'default' | 'live' | 'success' | 'warning' | 'error'
  pulse?: boolean
  children: React.ReactNode
  className?: string
}

const variantStyles = {
  default: 'bg-surface-elevated text-text-secondary border-border',
  live: 'bg-error/20 text-error border-error/30',
  success: 'bg-success/20 text-success border-success/30',
  warning: 'bg-warning/20 text-warning border-warning/30',
  error: 'bg-error/20 text-error border-error/30',
}

export function Badge({ variant = 'default', pulse = false, children, className }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 text-xs font-semibold rounded-full border',
        variantStyles[variant],
        pulse && 'animate-pulse-glow',
        className
      )}
    >
      {variant === 'live' && (
        <span className="w-2 h-2 bg-error rounded-full animate-pulse" />
      )}
      {children}
    </span>
  )
}
