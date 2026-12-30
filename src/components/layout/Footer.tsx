import { Link } from 'react-router-dom'
import { Container, SocialLink } from '@/components/ui'
import { NAV_ITEMS } from '@/data/navigation'
import { profile } from '@/data/profile'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface-subtle">
      <Container className="flex flex-col gap-8 py-12 sm:py-14 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-col gap-2">
          <Link
            to="/"
            className="inline-flex w-fit items-center gap-2.5 font-display text-base font-bold tracking-tight text-ink-primary"
          >
            <span
              className="inline-flex h-8 w-8 items-center justify-center rounded-(--radius-control) bg-surface-dark text-xs font-bold text-ink-inverse"
              aria-hidden="true"
            >
              {profile.initials}
            </span>
            <span>{profile.name}</span>
          </Link>
          <p className="text-sm text-ink-muted">{profile.headline}</p>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-1">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className="inline-flex min-h-9 items-center py-1 text-sm font-medium text-ink-secondary transition-colors duration-(--duration-fast) hover:text-brand-700 lg:min-h-0"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile.socials.map((social) => (
            <SocialLink key={social.label} link={social} size="sm" variant="outline" />
          ))}
        </div>
      </Container>

      <div className="border-t border-border/70">
        <Container className="flex flex-col gap-2 py-5 text-xs text-ink-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} {profile.name}. All rights reserved.</p>
          <p className="font-mono tracking-tight">Built with React, TypeScript & Tailwind CSS</p>
        </Container>
      </div>
    </footer>
  )
}
