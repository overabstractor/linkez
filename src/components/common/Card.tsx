import { type ReactNode } from 'react'
import { motion, type HTMLMotionProps } from 'framer-motion'
import clsx from 'clsx'

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'glass' | 'solid' | 'outline' | 'graffiti'
  hover?: boolean
  glow?: 'lime' | 'magenta' | 'cyan' | 'orange' | 'purple'
  children: ReactNode
}

const variantStyles = {
  glass: 'glass',
  solid: 'bg-surface border border-border',
  outline: 'bg-transparent border border-border-light',
  graffiti: 'glass border-l-4 border-l-neon-magenta',
}

const glowHoverStyles = {
  lime: 'hover:shadow-neon-lime hover:border-neon-lime/30',
  magenta: 'hover:shadow-neon-magenta hover:border-neon-magenta/30',
  cyan: 'hover:shadow-neon-cyan hover:border-neon-cyan/30',
  orange: 'hover:shadow-neon-orange hover:border-neon-orange/30',
  purple: 'hover:shadow-neon-purple hover:border-neon-purple/30',
}

export function Card({ variant = 'glass', hover = false, glow, className, children, ...props }: CardProps) {
  return (
    <motion.div
      className={clsx(
        'rounded-xl p-5',
        variantStyles[variant],
        hover && 'transition-all duration-300 cursor-pointer hover:bg-surface-hover',
        glow && glowHoverStyles[glow],
        className
      )}
      whileHover={hover ? { y: -2 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  )
}
