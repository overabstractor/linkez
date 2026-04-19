import clsx from 'clsx'

interface AvatarProps {
  src?: string
  alt: string
  size?: 'sm' | 'md' | 'lg' | 'xl'
  ring?: 'lime' | 'magenta' | 'cyan' | 'orange' | 'purple'
  className?: string
}

const sizeStyles = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-12 h-12 text-sm',
  lg: 'w-20 h-20 text-xl',
  xl: 'w-32 h-32 text-3xl',
}

const ringStyles = {
  lime: 'ring-2 ring-neon-lime ring-offset-2 ring-offset-base',
  magenta: 'ring-2 ring-neon-magenta ring-offset-2 ring-offset-base',
  cyan: 'ring-2 ring-neon-cyan ring-offset-2 ring-offset-base',
  orange: 'ring-2 ring-neon-orange ring-offset-2 ring-offset-base',
  purple: 'ring-2 ring-neon-purple ring-offset-2 ring-offset-base',
}

export function Avatar({ src, alt, size = 'md', ring, className }: AvatarProps) {
  const initials = alt
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div
      className={clsx(
        'rounded-full overflow-hidden flex items-center justify-center bg-surface-elevated text-text-secondary font-bold shrink-0',
        sizeStyles[size],
        ring && ringStyles[ring],
        className
      )}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span>{initials}</span>
      )}
    </div>
  )
}
