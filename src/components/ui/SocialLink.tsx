import { Globe, Mail } from 'lucide-react'
import { cn } from '@/lib/cn'
import type { SocialLink as SocialLinkData } from '@/types/portfolio'

export type SocialLinkSize = 'sm' | 'md' | 'lg'
export type SocialLinkVariant = 'outline' | 'subtle' | 'dark'

export interface SocialLinkProps {
  link: SocialLinkData
  size?: SocialLinkSize
  variant?: SocialLinkVariant
  showLabel?: boolean
  className?: string
}

interface IconProps {
  className?: string
  'aria-hidden'?: boolean | 'true' | 'false'
}

/**
 * Minimal stroke brand icons used because lucide-react v1 removed brand icons.
 */
function GitHubIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedInIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  mail: Mail,
  globe: Globe,
} as const

const sizeClasses: Record<SocialLinkSize, string> = {
  sm: 'h-9 min-w-9 text-xs gap-1.5',
  md: 'h-10 min-w-10 text-sm gap-2',
  lg: 'h-11 min-w-11 text-sm gap-2',
}

const iconSizeClasses: Record<SocialLinkSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-[18px] w-[18px]',
  lg: 'h-5 w-5',
}

const variantClasses: Record<SocialLinkVariant, string> = {
  outline:
    'border border-border bg-surface text-ink-secondary hover:border-brand-600 hover:bg-brand-50 hover:text-brand-700',
  subtle:
    'border border-transparent bg-surface-muted text-ink-secondary hover:bg-brand-50 hover:text-brand-700',
  dark:
    'border border-border-dark bg-surface-dark-elevated text-ink-inverse-muted hover:border-brand-500 hover:text-ink-inverse',
}

export function SocialLink({
  link,
  size = 'md',
  variant = 'outline',
  showLabel = false,
  className,
}: SocialLinkProps) {
  const Icon = iconMap[link.icon]
  const hasHref = link.href.trim().length > 0
  const isExternal = link.href.startsWith('http://') || link.href.startsWith('https://')

  const sharedClasses = cn(
    'inline-flex items-center justify-center rounded-(--radius-control) font-medium transition-colors duration-(--duration-fast) ease-(--ease-out-quint) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-700',
    sizeClasses[size],
    showLabel ? 'px-3.5' : 'px-0',
    variantClasses[variant],
    !hasHref && 'cursor-not-allowed opacity-50 pointer-events-none',
    className,
  )

  if (!hasHref) {
    return (
      <span
        role="link"
        aria-disabled="true"
        aria-label={showLabel ? undefined : `${link.label} (link pending)`}
        title={`${link.label} URL not yet configured`}
        className={sharedClasses}
      >
        <Icon className={iconSizeClasses[size]} aria-hidden="true" />
        {showLabel && <span>{link.label}</span>}
      </span>
    )
  }

  return (
    <a
      href={link.href}
      aria-label={showLabel ? undefined : link.label}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={sharedClasses}
    >
      <Icon className={iconSizeClasses[size]} aria-hidden="true" />
      {showLabel && <span>{link.label}</span>}
    </a>
  )
}
