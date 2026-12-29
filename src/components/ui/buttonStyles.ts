import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'dark' | 'secondary' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-700 text-ink-inverse shadow-brand hover:bg-brand-800 active:bg-brand-900',
  dark:
    'bg-surface-dark text-ink-inverse shadow-subtle hover:bg-surface-dark-elevated active:bg-brand-950',
  secondary:
    'bg-brand-50 text-brand-800 border border-brand-200 hover:bg-brand-100 hover:border-brand-300',
  outline:
    'bg-surface text-ink-primary border border-border-strong hover:border-brand-600 hover:text-brand-700',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-surface-muted hover:text-ink-primary',
}

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'h-9 px-3.5 text-sm gap-1.5',
  md: 'h-11 px-5 text-sm sm:text-base gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
}

/**
 * Shared style helper so React Router links and anchor elements can adopt exact button styling.
 */
export function getButtonClasses(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  fullWidth = false,
  className?: string,
): string {
  return cn(
    'inline-flex shrink-0 cursor-pointer items-center justify-center rounded-(--radius-control) font-medium whitespace-nowrap transition-colors duration-(--duration-fast) ease-(--ease-out-quint) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-700 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55',
    variantClasses[variant],
    sizeClasses[size],
    fullWidth && 'w-full',
    className,
  )
}
