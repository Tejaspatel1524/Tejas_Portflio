import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, Menu, X } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'
import { Container, NavigationLink, getButtonClasses } from '@/components/ui'
import { NAV_ITEMS } from '@/data/navigation'
import { profile } from '@/data/profile'
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()

  // Close mobile menu when route changes
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setMobileOpen(false)
  }

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [mobileOpen])

  const hasResume = Boolean(profile.resumeUrl)

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-surface/90 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3 sm:h-[72px] sm:gap-4">
        {/* Brand */}
        <Link
          to="/"
          className="group inline-flex min-w-0 items-center gap-2 rounded-(--radius-control) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-700 sm:gap-2.5"
        >
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-(--radius-control) bg-surface-dark font-display text-xs font-bold tracking-tight text-ink-inverse transition-colors duration-(--duration-fast) group-hover:bg-brand-700 sm:h-9 sm:w-9 sm:text-sm"
            aria-hidden="true"
          >
            {profile.initials}
          </span>
          <span className="truncate font-display text-sm font-bold tracking-tight text-ink-primary sm:text-[17px]">
            {profile.name}
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => (
            <NavigationLink key={item.path} to={item.path} label={item.label} />
          ))}
        </nav>

        {/* Desktop Resume Action + Mobile Toggle */}
        <div className="flex shrink-0 items-center gap-2.5">
          {hasResume ? (
            <a
              href={profile.resumeUrl}
              download
              className={getButtonClasses('outline', 'sm', false, 'hidden md:inline-flex')}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </a>
          ) : (
            <span
              role="link"
              aria-disabled="true"
              title="Resume PDF not yet added to public/resume/"
              className={getButtonClasses(
                'outline',
                'sm',
                false,
                'hidden cursor-not-allowed opacity-60 md:inline-flex',
              )}
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Resume</span>
            </span>
          )}

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-(--radius-control) border border-border text-ink-primary transition-colors duration-(--duration-fast) hover:bg-surface-muted md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASE }}
            className="border-t border-border bg-surface md:hidden"
          >
            <Container className="flex flex-col gap-1 py-4">
              {NAV_ITEMS.map((item) => (
                <NavigationLink
                  key={item.path}
                  to={item.path}
                  label={item.label}
                  variant="mobile"
                  onClick={() => setMobileOpen(false)}
                />
              ))}

              <div className="mt-3 border-t border-border pt-3">
                {hasResume ? (
                  <a
                    href={profile.resumeUrl}
                    download
                    onClick={() => setMobileOpen(false)}
                    className={getButtonClasses('outline', 'md', true)}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download Resume</span>
                  </a>
                ) : (
                  <span
                    role="link"
                    aria-disabled="true"
                    className={getButtonClasses('outline', 'md', true, 'cursor-not-allowed opacity-60')}
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Resume (Pending Upload)</span>
                  </span>
                )}
              </div>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
