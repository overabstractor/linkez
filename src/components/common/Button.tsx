import { forwardRef } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import clsx from 'clsx'

type Variant = 'primary' | 'secondary' | 'ghost' | 'neon' | 'danger'
type Size = 'sm' | 'md' | 'lg'

interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'size' | 'children'> {
  variant?: Variant
  size?: Size
  neonColor?: 'lime' | 'magenta' | 'cyan' | 'orange' | 'purple'
  loading?: boolean
  icon?: React.ReactNode
  children?: React.ReactNode
}

const variantStyles: Record<Variant, string> = {
  primary: 'bg-neon-purple hover:bg-neon-purple/90 text-white shadow-neon-purple/20',
  secondary: 'bg-surface hover:bg-surface-hover border border-border text-text-primary',
  ghost: 'bg-transparent hover:bg-surface text-text-secondary hover:text-text-primary',
  neon: 'bg-transparent border-2 text-white',
  danger: 'bg-error/10 hover:bg-error/20 border border-error/30 text-error',
}

const neonStyles: Record<string, string> = {
  lime: 'border-neon-lime text-neon-lime hover:shadow-neon-lime hover:bg-neon-lime/10',
  magenta: 'border-neon-magenta text-neon-magenta hover:shadow-neon-magenta hover:bg-neon-magenta/10',
  cyan: 'border-neon-cyan text-neon-cyan hover:shadow-neon-cyan hover:bg-neon-cyan/10',
  orange: 'border-neon-orange text-neon-orange hover:shadow-neon-orange hover:bg-neon-orange/10',
  purple: 'border-neon-purple text-neon-purple hover:shadow-neon-purple hover:bg-neon-purple/10',
}

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm gap-1.5',
  md: 'px-5 py-2.5 text-sm gap-2',
  lg: 'px-6 py-3 text-base gap-2',
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', size = 'md', neonColor = 'purple', loading, icon, className, children, disabled, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        className={clsx(
          'inline-flex items-center justify-center font-semibold rounded-lg transition-all duration-200 cursor-pointer',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variantStyles[variant],
          variant === 'neon' && neonStyles[neonColor],
          sizeStyles[size],
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
        ) : icon ? (
          icon
        ) : null}
        {children}
      </motion.button>
    )
  }
)

Button.displayName = 'Button'
