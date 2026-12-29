import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Container, SocialLink, getButtonClasses } from '@/components/ui'
import { profile } from '@/data/profile'
import { subtleRevealVariants } from '@/lib/motion'

export function ContactCtaSection() {
  return (
    <section aria-label="Contact call to action" className="bg-surface py-14 sm:py-16 lg:py-20">
      <Container>
        <motion.div
          variants={subtleRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.25 }}
          className="relative overflow-hidden rounded-(--radius-panel) border border-border-dark bg-surface-dark px-6 py-12 text-ink-inverse shadow-elevated sm:px-10 sm:py-16 lg:px-14"
        >
          {/* Accent top bar */}
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-brand-500),var(--color-brand-700),transparent)]"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-4">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-brand-400 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                Get in Touch
              </span>
              <h2 className="font-display text-(--text-display-lg) leading-[1.1] font-bold tracking-tight text-ink-inverse">
                Interested in collaborating or connecting?
              </h2>
              <p className="text-base leading-relaxed text-ink-inverse-muted sm:text-lg">
                Reach out to discuss software engineering, AI projects, or hackathon opportunities.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to="/contact"
                className={getButtonClasses(
                  'primary',
                  'lg',
                  false,
                  'bg-brand-600 hover:bg-brand-500 active:bg-brand-700',
                )}
              >
                <span>Contact Me</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <div className="flex items-center gap-2">
                {profile.socials.map((social) => (
                  <SocialLink
                    key={social.label}
                    link={social}
                    size="lg"
                    variant="dark"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}
