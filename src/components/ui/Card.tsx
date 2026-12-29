import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

export type CardVariant = 'default' | 'subtle' | 'elevated' | 'interactive' | 'dark'
export type CardPadding = 'none' | 'sm' | 'md' | 'lg'
export type CardElement = 'div' | 'article' | 'section'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement
  variant?: CardVariant
  padding?: CardPadding
  children: ReactNode
}

const variantClasses: Record<CardVariant, string> = {
  default: 'bg-surface border border-border shadow-subtle text-ink-primary',
  subtle: 'bg-surface-subtle border border-border text-ink-primary',
  elevated: 'bg-surface border border-border shadow-card text-ink-primary',
  interactive:
    'bg-surface border border-border shadow-subtle text-ink-primary transition-[transform,box-shadow,border-color] duration-(--duration-base) ease-(--ease-out-quint) hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-elevated',
  dark:
    'bg-surface-dark border border-border-dark text-ink-inverse shadow-card',
}

const paddingClasses: Record<CardPadding, string> = {
  none: 'p-0',
  sm: 'p-4 sm:p-5',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
}

export function Card({
  as: Component = 'div',
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...props
}: CardProps) {
  return (
    <Component
      className={cn(
        'rounded-(--radius-card)',
        variantClasses[variant],
        paddingClasses[padding],
        className,
      )}
      {...props}
    >
      {children}
    </Component>
  )
}
