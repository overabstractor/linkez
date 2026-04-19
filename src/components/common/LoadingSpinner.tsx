import clsx from 'clsx'

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg'
  color?: string
  className?: string
}

const sizeStyles = {
  sm: 'w-5 h-5 border-2',
  md: 'w-8 h-8 border-2',
  lg: 'w-12 h-12 border-3',
}

export function LoadingSpinner({ size = 'md', color = 'border-neon-purple', className }: LoadingSpinnerProps) {
  return (
    <div
      className={clsx(
        'rounded-full border-t-transparent animate-spin',
        sizeStyles[size],
        color,
        className
      )}
    />
  )
}

export function PageLoading() {
  return (
    <div className="min-h-screen bg-base flex items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <LoadingSpinner size="lg" />
        <p className="text-text-muted text-sm animate-pulse">Loading...</p>
      </div>
    </div>
  )
}
