import { motion } from 'framer-motion'
import { MapPin, Trophy } from 'lucide-react'
import { ExperienceCard } from '@/components/portfolio/ExperienceCard'
import { Badge, Card, Container, SectionHeading } from '@/components/ui'
import { experiences, hackathons } from '@/data/experience'
import { MOTION_DURATION, MOTION_EASE, subtleRevealVariants } from '@/lib/motion'
import { usePageMeta } from '@/lib/usePageMeta'

export function ExperiencePage() {
  usePageMeta({
    title: 'Experience — Tejas Patel',
    description:
      'Ongoing internship experience with YugaYatra Retail, part-time photography, and hackathon concepts at VIT Chennai and JIET Jodhpur.',
  })

  return (
    <div className="flex flex-col">
      {/* 1. Experience Hero */}
      <section
        aria-labelledby="experience-hero-heading"
        className="relative overflow-x-clip border-b border-border/70 bg-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] [background-size:28px_28px] opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_75%_35%,#000_20%,transparent_100%)]"
        />

        <Container className="relative py-12 sm:py-16 lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
            className="flex flex-col gap-6"
          >
            <div className="flex min-w-0 flex-col items-start gap-4">
              <Badge
                variant="brand"
                size="md"
                mono
                wrap
                className="max-w-full text-left leading-snug whitespace-normal break-words sm:whitespace-nowrap"
              >
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600" aria-hidden="true" />
                <span className="min-w-0 break-words">Background & Applied Work</span>
              </Badge>
              <h1
                id="experience-hero-heading"
                className="w-full font-display text-[clamp(2.25rem,5vw,4.25rem)] leading-[1.06] font-extrabold tracking-[-0.03em] break-words text-ink-primary"
              >
                Experience<span className="text-brand-600">.</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed break-words text-ink-muted sm:text-lg">
                Ongoing experience across internship work and creative photography, alongside
                collaborative hackathon concept builds.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 border-t border-border/80 pt-6 font-mono text-xs text-ink-secondary">
              <Badge variant="neutral" size="sm" mono>
                {experiences.length} Ongoing Entries
              </Badge>
              <Badge variant="neutral" size="sm" mono>
                {hackathons.length} Hackathons
              </Badge>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 2. Experience Timeline */}
      <section
        aria-labelledby="experience-timeline-heading"
        className="border-b border-border/70 bg-surface-subtle py-14 sm:py-16 lg:py-20"
      >
        <Container className="flex flex-col gap-8">
          <SectionHeading
            id="experience-timeline-heading"
            eyebrow="Timeline"
            title="Current Experience"
            description="Verified ongoing roles and creative work."
          />

          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="relative flex min-w-0 flex-col gap-5 border-l-2 border-brand-200 pl-4 sm:gap-6 sm:pl-8"
          >
            {experiences.map((entry) => (
              <div key={entry.id} className="relative min-w-0">
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-6 -left-[24px] h-3.5 w-3.5 rounded-full border-2 border-brand-600 bg-surface sm:top-7 sm:-left-[40px]"
                />
                <ExperienceCard entry={entry} />
              </div>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* 3. Hackathons */}
      <section
        aria-labelledby="hackathons-heading"
        className="bg-surface py-14 sm:py-16 lg:py-20"
      >
        <Container className="flex flex-col gap-8">
          <SectionHeading
            id="hackathons-heading"
            eyebrow="Collaborative Builds"
            title="Hackathons"
            description="Concept exploration and rapid problem-solving under hackathon constraints."
          />

          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-5 md:grid-cols-2 md:gap-6"
          >
            {hackathons.map((hackathon) => (
              <Card
                key={hackathon.id}
                as="article"
                variant="subtle"
                padding="none"
                className="flex h-full min-w-0 flex-col gap-4 border-border p-4 transition-colors duration-(--duration-fast) hover:border-brand-300 sm:gap-5 sm:p-6 lg:p-8"
              >
                <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-(--radius-control) border border-brand-200 bg-brand-50 text-brand-700">
                      <Trophy className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div className="flex min-w-0 flex-col">
                      <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-brand-700 uppercase">
                        {hackathon.index} · Hackathon
                      </span>
                      <h3 className="font-display text-lg font-bold tracking-tight break-words text-ink-primary sm:text-xl">
                        {hackathon.event}
                      </h3>
                    </div>
                  </div>

                  <Badge variant="outline" size="sm" mono className="shrink-0">
                    <MapPin className="h-3 w-3 text-brand-700" aria-hidden="true" />
                    {hackathon.location}
                  </Badge>
                </div>

                <div className="flex min-w-0 flex-col gap-2 border-t border-border pt-4">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
                    Project Concept
                  </span>
                  <h4 className="font-display text-base leading-snug font-semibold break-words text-ink-primary sm:text-lg">
                    {hackathon.projectTitle}
                  </h4>
                  <p className="text-sm leading-relaxed break-words text-ink-muted">
                    {hackathon.description}
                  </p>
                </div>
              </Card>
            ))}
          </motion.div>
        </Container>
      </section>
    </div>
  )
}
