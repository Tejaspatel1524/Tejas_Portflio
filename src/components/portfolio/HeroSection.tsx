import { motion } from 'framer-motion'
import { ArrowRight, Camera } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Container, SocialLink, getButtonClasses } from '@/components/ui'
import { profile } from '@/data/profile'
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion'

export function HeroSection() {
  return (
    <section
      aria-label="Introduction"
      className="relative overflow-x-clip border-b border-border/70 bg-surface"
    >
      {/* Subtle creative-engineering dot grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] [background-size:28px_28px] opacity-35 [mask-image:radial-gradient(ellipse_75%_65%_at_70%_40%,#000_25%,transparent_100%)]"
      />

      <Container className="relative py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Primary Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
            className="flex min-w-0 flex-col items-start gap-5 lg:col-span-7"
          >
            <Badge
              variant="brand"
              size="md"
              mono
              wrap
              className="max-w-full text-left leading-snug whitespace-normal break-words sm:whitespace-nowrap"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
              <span className="min-w-0 break-words">{profile.role}</span>
            </Badge>

            <div className="flex w-full min-w-0 flex-col gap-3">
              <h1 className="font-display text-display-xl leading-[1.04] font-extrabold tracking-[-0.03em] break-words text-ink-primary">
                {profile.name}
                <span className="text-brand-600">.</span>
              </h1>
              <p className="max-w-xl font-display text-xl leading-[1.25] font-semibold tracking-tight text-ink-secondary sm:text-2xl lg:text-[26px]">
                {profile.headline}
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
              {profile.intro}
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link to="/projects" className={getButtonClasses('primary', 'lg')}>
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className={getButtonClasses('outline', 'lg')}>
                <span>Contact Me</span>
              </Link>
            </div>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {profile.socials.map((social) => (
                <SocialLink
                  key={social.label}
                  link={social}
                  size="md"
                  variant="outline"
                  showLabel
                />
              ))}
            </div>
          </motion.div>

          {/* Right: Prominent Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: MOTION_DURATION.page,
              delay: 0.08,
              ease: MOTION_EASE,
            }}
            className="mx-auto w-full min-w-0 max-w-[360px] lg:col-span-5 lg:ml-auto lg:max-w-[390px]"
          >
            <div className="relative p-2 sm:p-0">
              {/* Architectural offset orange accent frame */}
              <div
                aria-hidden="true"
                className="absolute right-0 bottom-0 h-[calc(100%-0.5rem)] w-[calc(100%-0.5rem)] rounded-(--radius-panel) border border-brand-300 bg-brand-50/80 sm:-right-4 sm:-bottom-4 sm:h-full sm:w-full"
              />
              {/* Top-left subtle corner tick */}
              <span
                aria-hidden="true"
                className="absolute -top-2 -left-2 hidden h-5 w-5 rounded-tl-md border-t-2 border-l-2 border-brand-600 sm:block"
              />

              {/* Portrait container */}
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-(--radius-panel) border border-border bg-surface-dark shadow-elevated">
                {profile.photoUrl ? (
                  <img
                    src={profile.photoUrl}
                    alt={profile.photoAlt}
                    width={390}
                    height={488}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-[50%_40%]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-between bg-[linear-gradient(155deg,var(--color-surface-dark)_0%,var(--color-surface-dark-elevated)_60%,var(--color-brand-950)_100%)] p-6 text-ink-inverse sm:p-8">
                    <div className="flex w-full items-center justify-between font-mono text-[11px] tracking-[0.16em] text-ink-inverse-muted uppercase">
                      <span>Portrait</span>
                      <span className="h-2 w-2 rounded-full bg-brand-500" aria-hidden="true" />
                    </div>

                    <div className="flex flex-col items-center gap-4 text-center">
                      <span className="flex h-24 w-24 items-center justify-center rounded-full border border-brand-500/40 bg-brand-600/15 font-display text-3xl font-bold tracking-tight text-brand-300 sm:h-28 sm:w-28 sm:text-4xl">
                        {profile.initials}
                      </span>
                      <div className="flex items-center gap-1.5 font-mono text-xs text-ink-inverse-muted">
                        <Camera className="h-3.5 w-3.5 text-brand-400" aria-hidden="true" />
                        <span>Portrait pending upload</span>
                      </div>
                    </div>

                    <div className="flex w-full items-center justify-between border-t border-border-dark pt-4 font-mono text-[11px] tracking-[0.14em] text-ink-inverse-muted uppercase">
                      <span>{profile.name}</span>
                      <span className="text-brand-400">AI / SWE</span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}
