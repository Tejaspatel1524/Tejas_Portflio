import { motion } from 'framer-motion'
import { ArrowRight, Camera, GraduationCap, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  Badge,
  Card,
  Container,
  SectionHeading,
  SocialLink,
  getButtonClasses,
} from '@/components/ui'
import { aboutContent } from '@/data/about'
import { profile } from '@/data/profile'
import { MOTION_DURATION, MOTION_EASE, subtleRevealVariants } from '@/lib/motion'
import { usePageMeta } from '@/lib/usePageMeta'

export function AboutPage() {
  usePageMeta({
    title: 'About — Tejas Patel',
    description:
      'Learn about Tejas Jigarkumar Patel — third-year B.Tech Computer Engineering student at MBIT, CVM University, his engineering journey, interests, and photography.',
  })

  return (
    <div className="flex flex-col">
      {/* A. About Hero */}
      <section
        aria-labelledby="about-hero-heading"
        className="relative overflow-x-clip border-b border-border/70 bg-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] [background-size:28px_28px] opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_75%_35%,#000_20%,transparent_100%)]"
        />

        <Container className="relative py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
              className="flex flex-col items-start gap-5 lg:col-span-8"
            >
              <Badge variant="brand" size="md" mono>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
                {aboutContent.eyebrow}
              </Badge>

              <h1
                id="about-hero-heading"
                className="font-display text-(--text-display-xl) leading-[1.06] font-extrabold tracking-[-0.03em] text-ink-primary"
              >
                {aboutContent.heading}
                <span className="text-brand-600">.</span>
              </h1>

              <p className="max-w-2xl font-display text-lg leading-relaxed font-medium text-ink-secondary sm:text-xl">
                {aboutContent.lead}
              </p>

              <p className="max-w-2xl text-base leading-relaxed text-ink-muted">
                {aboutContent.body}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link to="/projects" className={getButtonClasses('primary', 'md')}>
                  <span>Explore Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link to="/contact" className={getButtonClasses('outline', 'md')}>
                  <span>Get in Touch</span>
                </Link>
                <div className="flex items-center gap-2 pl-1">
                  {profile.socials.map((social) => (
                    <SocialLink key={social.label} link={social} size="md" variant="outline" />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Editorial Portrait Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: MOTION_DURATION.page,
                delay: 0.08,
                ease: MOTION_EASE,
              }}
              className="mx-auto w-full max-w-[300px] lg:col-span-4 lg:ml-auto lg:max-w-[320px]"
            >
              <div className="relative">
                <div
                  aria-hidden="true"
                  className="absolute -right-3 -bottom-3 h-full w-full rounded-(--radius-panel) border border-brand-300 bg-brand-50/75"
                />
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-(--radius-panel) border border-border bg-surface-dark shadow-card">
                  {profile.photoUrl ? (
                    <img
                      src={profile.photoUrl}
                      alt={profile.photoAlt}
                      width={320}
                      height={400}
                      className="h-full w-full object-cover object-[50%_40%]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center font-display text-3xl font-bold text-brand-300">
                      {profile.initials}
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* B. Education */}
      <section
        aria-labelledby="education-heading"
        className="border-b border-border/70 bg-surface-subtle py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <SectionHeading
            id="education-heading"
            eyebrow="Academic Foundation"
            title="Education"
          />

          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="mt-8"
          >
            <Card
              as="article"
              variant="elevated"
              padding="lg"
              className="flex flex-col gap-6 border-l-4 border-l-brand-600 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="flex items-start gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-(--radius-control) border border-brand-200 bg-brand-50 text-brand-700">
                  <GraduationCap className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary sm:text-2xl">
                    {profile.education.degree}
                  </h3>
                  <p className="text-base font-medium text-ink-secondary">
                    Madhuben and Bhanubhai Patel Institute of Technology (MBIT)
                  </p>
                  <p className="text-sm text-ink-muted">CVM University</p>
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-1 sm:items-end">
                <Badge variant="brand" size="md" mono>
                  Expected {profile.education.expectedGraduation}
                </Badge>
                <span className="font-mono text-[11px] tracking-[0.12em] text-ink-subtle uppercase">
                  Third-Year Student
                </span>
              </div>
            </Card>
          </motion.div>
        </Container>
      </section>

      {/* C. Engineering Journey */}
      <section
        aria-labelledby="journey-heading"
        className="border-b border-border/70 bg-surface py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <SectionHeading
            id="journey-heading"
            eyebrow="Progression"
            title="Engineering Journey"
            description="Key areas of focus as I build my foundation in software and AI engineering."
          />

          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {aboutContent.journey.map((step) => (
              <Card
                key={step.index}
                as="article"
                variant="subtle"
                padding="lg"
                className="flex h-full flex-col gap-3 border-border transition-colors duration-(--duration-fast) hover:border-brand-300"
              >
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-700">
                  {step.index}
                </span>
                <h3 className="font-display text-lg font-bold tracking-tight text-ink-primary">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </Card>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* D. Areas of Interest */}
      <section
        aria-labelledby="interests-heading"
        className="border-b border-border/70 bg-surface-subtle py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <SectionHeading
            id="interests-heading"
            eyebrow="Focus"
            title="Areas of Interest"
            description="Technical problems and engineering domains I enjoy exploring."
          />

          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5"
          >
            {aboutContent.interests.map((interest) => (
              <Card
                key={interest.id}
                as="article"
                variant="default"
                padding="md"
                className="flex h-full flex-col gap-2.5 transition-colors duration-(--duration-fast) hover:border-brand-300"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-(--radius-control) bg-brand-50 text-brand-700">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink-subtle">
                    {interest.index}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold tracking-tight text-ink-primary">
                  {interest.title}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {interest.description}
                </p>
              </Card>
            ))}
          </motion.div>
        </Container>
      </section>

      {/* E. Beyond Engineering */}
      <section
        aria-labelledby="beyond-heading"
        className="bg-surface py-14 sm:py-16 lg:py-20"
      >
        <Container>
          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
            className="relative overflow-hidden rounded-(--radius-panel) border border-border-dark bg-surface-dark px-6 py-10 text-ink-inverse shadow-elevated sm:px-10 sm:py-12 lg:px-12"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-brand-500),var(--color-brand-700),transparent)]"
            />

            <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="flex flex-col gap-4 lg:col-span-8">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-brand-400 uppercase">
                  <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                  {aboutContent.beyond.eyebrow}
                </span>
                <h2
                  id="beyond-heading"
                  className="font-display text-(--text-heading-md) leading-[1.2] font-bold tracking-tight text-ink-inverse"
                >
                  {aboutContent.beyond.title}
                </h2>
                <div className="flex flex-col gap-3">
                  {aboutContent.beyond.paragraphs.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="max-w-2xl text-sm leading-relaxed text-ink-inverse-muted sm:text-base"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 lg:col-span-4 lg:justify-end">
                <Badge variant="dark" size="md" mono className="border-brand-500/40 text-brand-300">
                  Composition
                </Badge>
                <Badge variant="dark" size="md" mono className="border-brand-500/40 text-brand-300">
                  Creativity
                </Badge>
                <Badge variant="dark" size="md" mono className="border-brand-500/40 text-brand-300">
                  Attention to Detail
                </Badge>
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  )
}
