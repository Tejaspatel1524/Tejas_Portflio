import { motion } from 'framer-motion'
import { NavLink } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { indicatorSpring } from '@/lib/motion'

export type NavigationLinkVariant = 'desktop' | 'mobile'

export interface NavigationLinkProps {
  to: string
  label: string
  variant?: NavigationLinkVariant
  onClick?: () => void
  className?: string
}

export function NavigationLink({
  to,
  label,
  variant = 'desktop',
  onClick,
  className,
}: NavigationLinkProps) {
  const isMobile = variant === 'mobile'

  return (
    <NavLink
      to={to}
      end={to === '/'}
      onClick={onClick}
      className={({ isActive }) =>
        cn(
          'relative inline-flex items-center font-medium transition-colors duration-(--duration-fast) ease-(--ease-out-quint) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-700',
          isMobile
            ? 'w-full rounded-(--radius-control) px-4 py-3 text-base'
            : 'rounded-(--radius-control) px-3.5 py-2 text-sm',
          isActive
            ? isMobile
              ? 'bg-brand-50 text-brand-800'
              : 'text-brand-700'
            : isMobile
              ? 'text-ink-secondary hover:bg-surface-muted hover:text-ink-primary'
              : 'text-ink-secondary hover:text-ink-primary',
          className,
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className="relative z-10">{label}</span>
          {!isMobile && isActive && (
            <motion.span
              layoutId="active-nav-indicator"
              transition={indicatorSpring}
              className="absolute right-3.5 bottom-0.5 left-3.5 h-0.5 rounded-full bg-brand-600"
              aria-hidden="true"
            />
          )}
        </>
      )}
    </NavLink>
  )
}
