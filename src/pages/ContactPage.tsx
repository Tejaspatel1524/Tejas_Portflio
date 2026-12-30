import { motion } from 'framer-motion'
import { ArrowUpRight, Mail, Sparkles } from 'lucide-react'
import { ContactForm } from '@/components/portfolio/ContactForm'
import { Badge, Card, Container, SectionHeading, SocialLink } from '@/components/ui'
import { profile } from '@/data/profile'
import { MOTION_DURATION, MOTION_EASE, subtleRevealVariants } from '@/lib/motion'
import { usePageMeta } from '@/lib/usePageMeta'

const AVAILABILITY_INTERESTS = [
  {
    index: '01',
    title: 'AI Engineering Opportunities',
    description:
      'Applied LLM workflows, local model integration, and AI-assisted software tooling.',
  },
  {
    index: '02',
    title: 'Software Development Internships',
    description:
      'Hands-on engineering roles across frontend, backend, and full-stack web applications.',
  },
  {
    index: '03',
    title: 'Meaningful Technical Collaborations',
    description:
      'Hackathons, open-ended engineering concepts, and practical problem-solving builds.',
  },
] as const

export function ContactPage() {
  usePageMeta({
    title: 'Contact — Tejas Patel',
    description:
      'Connect with Tejas Jigarkumar Patel regarding AI engineering opportunities, software development internships, and technical collaborations.',
  })

  const emailConfigured = Boolean(profile.email)

  return (
    <div className="flex flex-col">
      {/* A. Contact Hero */}
      <section
        aria-labelledby="contact-hero-heading"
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
            className="flex flex-col items-start gap-5"
          >
            <Badge variant="brand" size="md" mono>
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
              Contact
            </Badge>

            <h1
              id="contact-hero-heading"
              className="max-w-3xl font-display text-display-xl leading-[1.06] font-extrabold tracking-[-0.03em] break-words text-ink-primary"
            >
              Let&apos;s build something meaningful<span className="text-brand-600">.</span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-ink-muted">
              Open to conversations about internship opportunities, software engineering
              collaboration, and AI project discussions.
            </p>
          </motion.div>
        </Container>
      </section>

      {/* B & C. Contact Methods + Form */}
      <section
        aria-labelledby="contact-details-heading"
        className="border-b border-border/70 bg-surface-subtle py-12 sm:py-16 lg:py-20"
      >
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Verified Contact Information */}
            <motion.div
              variants={subtleRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="flex min-w-0 flex-col gap-6 lg:col-span-5"
            >
              <SectionHeading
                id="contact-details-heading"
                eyebrow="Direct Channels"
                title="Contact Information"
                description="Verified profiles and direct contact details from my portfolio configuration."
              />

              <div className="flex flex-col gap-4">
                {/* Email Card — honest state when not configured */}
                <Card
                  as="article"
                  variant="default"
                  padding="md"
                  className="flex items-start gap-4 border-border"
                >
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-(--radius-control) border border-brand-200 bg-brand-50 text-brand-700">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="flex min-w-0 flex-1 flex-col gap-1">
                    <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
                      Email
                    </span>
                    {emailConfigured ? (
                      <a
                        href={`mailto:${profile.email}`}
                        className="font-display text-base font-semibold break-all text-ink-primary transition-colors hover:text-brand-700"
                      >
                        {profile.email}
                      </a>
                    ) : (
                      <p className="text-sm leading-relaxed text-ink-muted">
                        Email address not yet added. Please connect via LinkedIn or GitHub.
                      </p>
                    )}
                  </div>
                </Card>

                {/* Verified Social Profiles (GitHub & LinkedIn) */}
                {profile.socials.map((social) => (
                  <Card
                    key={social.label}
                    as="article"
                    variant="interactive"
                    padding="md"
                    className="flex w-full min-w-0 items-center justify-between gap-3 border-border sm:gap-4"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
                      <SocialLink link={social} size="lg" variant="subtle" className="shrink-0" />
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink-subtle uppercase">
                          {social.label}
                        </span>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-display text-sm font-semibold break-words [overflow-wrap:anywhere] text-ink-primary transition-colors hover:text-brand-700 sm:text-base"
                        >
                          {social.href.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')}
                        </a>
                      </div>
                    </div>

                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${social.label} profile`}
                      className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-(--radius-control) border border-border text-ink-secondary transition-colors hover:border-brand-600 hover:text-brand-700"
                    >
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                  </Card>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Contact Form */}
            <motion.div
              variants={subtleRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="min-w-0 lg:col-span-7"
            >
              <ContactForm />
            </motion.div>
          </div>
        </Container>
      </section>

      {/* D. Availability & Interests */}
      <section aria-labelledby="availability-heading" className="bg-surface py-12 sm:py-16 lg:py-20">
        <Container>
          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="relative overflow-hidden rounded-(--radius-panel) border border-border-dark bg-surface-dark p-6 text-ink-inverse shadow-elevated sm:p-10 lg:p-12"
          >
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-1 bg-[linear-gradient(90deg,var(--color-brand-500),var(--color-brand-700),transparent)]"
            />

            <div className="flex flex-col gap-8">
              <div className="flex flex-col gap-3">
                <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-brand-400 uppercase">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Availability & Interests
                </span>
                <h2
                  id="availability-heading"
                  className="font-display text-heading-md leading-[1.2] font-bold tracking-tight text-ink-inverse"
                >
                  Areas I am currently interested in exploring
                </h2>
              </div>

              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {AVAILABILITY_INTERESTS.map((item) => (
                  <div
                    key={item.index}
                    className="flex flex-col gap-2.5 rounded-(--radius-card) border border-border-dark bg-surface-dark-elevated p-5 sm:p-6"
                  >
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-400">
                      {item.index}
                    </span>
                    <h3 className="font-display text-lg font-bold tracking-tight text-ink-inverse">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-ink-inverse-muted">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </Container>
      </section>
    </div>
  )
}
