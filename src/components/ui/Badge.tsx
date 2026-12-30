import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type BadgeVariant = 'brand' | 'neutral' | 'dark' | 'outline'
export type BadgeSize = 'sm' | 'md'

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
  size?: BadgeSize
  mono?: boolean
  wrap?: boolean
  children: ReactNode
}

const variantClasses: Record<BadgeVariant, string> = {
  brand: 'bg-brand-50 text-brand-800 border border-brand-200',
  neutral: 'bg-surface-muted text-ink-secondary border border-border',
  dark: 'bg-surface-dark text-ink-inverse border border-border-dark',
  outline: 'bg-transparent text-ink-secondary border border-border-strong',
}

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-xs',
  md: 'px-3 py-1 text-xs sm:text-sm',
}

export function Badge({
  variant = 'neutral',
  size = 'sm',
  mono = false,
  wrap = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-(--radius-badge) font-medium',
        wrap ? 'max-w-full whitespace-normal break-words' : 'whitespace-nowrap',
        mono && 'font-mono tracking-tight',
        variantClasses[variant],
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
