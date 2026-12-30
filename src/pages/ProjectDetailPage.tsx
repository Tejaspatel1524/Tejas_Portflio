import { motion } from 'framer-motion'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Compass,
  ExternalLink,
  Info,
  Layers,
  Wrench,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { Badge, Card, Container, SectionHeading, getButtonClasses } from '@/components/ui'
import { projects } from '@/data/projects'
import { MOTION_DURATION, MOTION_EASE, subtleRevealVariants } from '@/lib/motion'
import { projectStatusMeta, scopeStageMeta } from '@/lib/projectStatus'
import { usePageMeta } from '@/lib/usePageMeta'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const projectIndex = projects.findIndex((item) => item.slug === slug)
  const project = projectIndex >= 0 ? projects[projectIndex] : undefined

  usePageMeta(
    project
      ? {
          title: `${project.title} — Tejas Patel`,
          description:
            project.summary ??
            `${project.title}${project.subtitle ? ` — ${project.subtitle}` : ''} case study by Tejas Patel.`,
        }
      : {
          title: 'Project Not Found — Tejas Patel',
          description: 'The requested project case study could not be found.',
          robots: 'noindex',
        },
  )

  if (!project) {
    return (
      <section aria-labelledby="project-not-found-heading" className="bg-surface py-20 lg:py-28">
        <Container size="narrow" className="flex flex-col items-start gap-6">
          <Badge variant="outline" size="md" mono>
            Project Not Found
          </Badge>
          <h1
            id="project-not-found-heading"
            className="font-display text-display-lg leading-[1.1] font-extrabold tracking-tight text-ink-primary"
          >
            We couldn&apos;t find that project<span className="text-brand-600">.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-ink-muted">
            No case study exists for{' '}
            <code className="rounded bg-surface-muted px-1.5 py-0.5 font-mono text-sm text-ink-primary">
              {slug ?? 'unknown'}
            </code>
            . Browse the full portfolio index to view available projects.
          </p>
          <Link to="/projects" className={getButtonClasses('primary', 'md')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
        </Container>
      </section>
    )
  }

  const status = projectStatusMeta[project.status]
  const caseStudy = project.caseStudy
  const liveUrl = project.liveUrl?.trim()
  const hasLiveUrl = Boolean(liveUrl && /^https?:\/\//i.test(liveUrl))
  const previousProject = projectIndex > 0 ? projects[projectIndex - 1] : undefined
  const nextProject =
    projectIndex < projects.length - 1 ? projects[projectIndex + 1] : undefined

  return (
    <div className="flex flex-col">
      {/* 1. Hero Section */}
      <section
        aria-labelledby="project-detail-heading"
        className="relative overflow-x-clip border-b border-border/70 bg-surface"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(var(--color-border-strong)_1px,transparent_1px)] [background-size:28px_28px] opacity-30 [mask-image:radial-gradient(ellipse_75%_65%_at_75%_35%,#000_20%,transparent_100%)]"
        />

        <Container className="relative py-12 lg:py-16">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: MOTION_DURATION.base, ease: MOTION_EASE }}
            className="flex flex-col gap-8"
          >
            {/* Back-to-projects link */}
            <Link
              to="/projects"
              className="inline-flex w-fit items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-ink-secondary uppercase transition-colors hover:text-brand-700"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Projects</span>
            </Link>

            <div className="flex flex-col gap-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
                  Case Study {project.index}
                </span>
                <Badge variant={status.variant} size="md" mono>
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                    aria-hidden="true"
                  />
                  {project.status}
                </Badge>
                {project.imageCaption && (
                  <Badge variant="outline" size="md" mono>
                    {project.imageCaption}
                  </Badge>
                )}
              </div>

              <h1
                id="project-detail-heading"
                className="font-display text-display-xl leading-[1.05] font-extrabold tracking-[-0.03em] break-words text-ink-primary"
              >
                {project.title}
                <span className="text-brand-600">.</span>
              </h1>

              {project.subtitle && (
                <p className="font-display text-xl font-semibold tracking-tight text-ink-secondary sm:text-2xl">
                  {project.subtitle}
                </p>
              )}

              {project.summary && (
                <p className="max-w-3xl text-base leading-relaxed text-ink-muted sm:text-lg">
                  {project.summary}
                </p>
              )}

              {hasLiveUrl && liveUrl && (
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={getButtonClasses('primary', 'md')}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* 8. Large Project Visual */}
            {project.image && (
              <div className="overflow-hidden rounded-(--radius-panel) border border-border bg-surface-dark shadow-elevated">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt ?? `${project.title} preview`}
                    fetchPriority="high"
                    className="h-full w-full object-cover object-top"
                  />
                  {project.imageCaption && (
                    <div className="pointer-events-none absolute right-3 bottom-3 sm:right-5 sm:bottom-5">
                      <Badge
                        variant="dark"
                        size="sm"
                        mono
                        className="border-brand-500/40 bg-surface-dark/90 text-brand-300 backdrop-blur-sm sm:px-3 sm:py-1 sm:text-sm"
                      >
                        {project.imageCaption}
                      </Badge>
                    </div>
                  )}
                </div>

                {project.imageNote && (
                  <div className="flex items-start gap-2.5 border-t border-border-dark bg-surface-dark-elevated px-4 py-3 text-xs leading-relaxed text-ink-inverse-muted sm:px-6 sm:py-3.5 sm:text-sm">
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-400"
                      aria-hidden="true"
                    />
                    <span>{project.imageNote}</span>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </Container>
      </section>

      {/* 2 & 3. Project Overview + Problem & Purpose + 4. Technical Stack */}
      <section
        aria-labelledby="project-overview-heading"
        className="border-b border-border/70 bg-surface-subtle py-16 lg:py-20"
      >
        <Container>
          <motion.div
            variants={subtleRevealVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid grid-cols-1 gap-8 lg:grid-cols-12"
          >
            <div className="flex flex-col gap-8 lg:col-span-8">
              {caseStudy?.overview && (
                <div className="flex flex-col gap-3">
                  <SectionHeading
                    id="project-overview-heading"
                    eyebrow="01 · Context"
                    title="Project Overview"
                  />
                  <p className="text-base leading-relaxed text-ink-secondary">
                    {caseStudy.overview}
                  </p>
                </div>
              )}

              {caseStudy?.problemAndPurpose && (
                <Card as="article" variant="default" padding="lg" className="border-l-4 border-l-brand-600">
                  <div className="flex flex-col gap-3">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
                      <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                      Problem & Purpose
                    </span>
                    <p className="text-base leading-relaxed text-ink-secondary">
                      {caseStudy.problemAndPurpose}
                    </p>
                  </div>
                </Card>
              )}
            </div>

            {/* Technical Stack Sidebar */}
            {project.technologies && project.technologies.length > 0 && (
              <aside aria-label="Technical stack and metadata" className="lg:col-span-4">
                <Card variant="elevated" padding="lg" className="flex flex-col gap-5">
                  <div className="flex flex-col gap-1">
                    <span className="font-mono text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
                      Stack & Metadata
                    </span>
                    <h2 className="font-display text-xl font-bold tracking-tight text-ink-primary">
                      Technical Stack
                    </h2>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="neutral" size="md" mono>
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-col gap-3 border-t border-border pt-4 text-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">Status</span>
                      <Badge variant={status.variant} size="sm" mono>
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                          aria-hidden="true"
                        />
                        {project.status}
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-ink-muted">Case Study</span>
                      <span className="font-mono text-xs font-semibold text-ink-primary">
                        #{project.index}
                      </span>
                    </div>
                  </div>
                </Card>
              </aside>
            )}
          </motion.div>
        </Container>
      </section>

      {/* 5. Architecture & Implementation */}
      {caseStudy?.architecture && caseStudy.architecture.length > 0 && (
        <section
          aria-labelledby="architecture-heading"
          className="border-b border-border/70 bg-surface py-16 lg:py-20"
        >
          <Container className="flex flex-col gap-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading
                id="architecture-heading"
                eyebrow="02 · System Scope"
                title="Architecture & Implementation"
                description="Scope items are labeled to clearly separate implemented work from experiments and proposed features."
              />
              <div className="flex flex-wrap items-center gap-2">
                {(['Implemented', 'Experimental', 'Proposed'] as const).map((stage) => {
                  const meta = scopeStageMeta[stage]
                  return (
                    <Badge key={stage} variant={meta.variant} size="sm" mono>
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${meta.dotClass}`}
                        aria-hidden="true"
                      />
                      {stage}
                    </Badge>
                  )
                })}
              </div>
            </div>

            <motion.div
              variants={subtleRevealVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-5"
            >
              {caseStudy.architecture.map((item) => {
                const stage = scopeStageMeta[item.stage]
                return (
                  <Card
                    key={item.label}
                    as="article"
                    variant="subtle"
                    padding="lg"
                    className="flex h-full flex-col gap-3 border-border"
                  >
                    <div className="flex flex-col items-start gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <Layers
                          className="mt-1 h-4 w-4 shrink-0 text-brand-700"
                          aria-hidden="true"
                        />
                        <h3 className="min-w-0 font-display text-lg font-bold tracking-tight break-words text-ink-primary">
                          {item.label}
                        </h3>
                      </div>
                      <Badge variant={stage.variant} size="sm" mono className="shrink-0">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${stage.dotClass}`}
                          aria-hidden="true"
                        />
                        {item.stage}
                      </Badge>
                    </div>
                    <p className="text-sm leading-relaxed text-ink-muted">{item.detail}</p>
                  </Card>
                )
              })}
            </motion.div>
          </Container>
        </section>
      )}

      {/* 6 & 7. Engineering Decisions + Challenges & Limitations */}
      {caseStudy &&
        (caseStudy.engineeringDecisions.length > 0 ||
          caseStudy.challengesAndLimitations.length > 0) && (
          <section
            aria-label="Engineering decisions and limitations"
            className="border-b border-border/70 bg-surface-subtle py-16 lg:py-20"
          >
            <Container>
              <motion.div
                variants={subtleRevealVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="grid grid-cols-1 gap-6 lg:grid-cols-2"
              >
                {caseStudy.engineeringDecisions.length > 0 && (
                  <Card as="article" variant="default" padding="lg" className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-brand-700 uppercase">
                        <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
                        03 · Design Choices
                      </span>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary">
                        Engineering Decisions
                      </h2>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {caseStudy.engineeringDecisions.map((decision) => (
                        <li
                          key={decision}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-secondary"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-600"
                            aria-hidden="true"
                          />
                          <span>{decision}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}

                {caseStudy.challengesAndLimitations.length > 0 && (
                  <Card
                    as="article"
                    variant="dark"
                    padding="lg"
                    className="flex flex-col gap-5"
                  >
                    <div className="flex flex-col gap-1.5">
                      <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] text-brand-400 uppercase">
                        <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                        04 · Current Scope
                      </span>
                      <h2 className="font-display text-2xl font-bold tracking-tight text-ink-inverse">
                        Challenges & Limitations
                      </h2>
                    </div>
                    <ul className="flex flex-col gap-3">
                      {caseStudy.challengesAndLimitations.map((limitation) => (
                        <li
                          key={limitation}
                          className="flex items-start gap-3 text-sm leading-relaxed text-ink-inverse-muted"
                        >
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                            aria-hidden="true"
                          />
                          <span>{limitation}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                )}
              </motion.div>
            </Container>
          </section>
        )}

      {/* 9 & 10. Back to Projects + Previous / Next Project Navigation */}
      <section aria-label="Project navigation" className="bg-surface py-12 lg:py-16">
        <Container className="flex flex-col gap-6">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {previousProject ? (
              <Link
                to={`/projects/${previousProject.slug}`}
                className="group flex items-center justify-between gap-4 rounded-(--radius-card) border border-border bg-surface-subtle p-6 transition-colors hover:border-brand-400 hover:bg-brand-50/40"
              >
                <div className="flex flex-col gap-1">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle uppercase tracking-[0.12em]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous Project
                  </span>
                  <span className="font-display text-lg font-bold text-ink-primary transition-colors group-hover:text-brand-700">
                    {previousProject.title}
                  </span>
                </div>
                <span className="font-mono text-xs font-semibold text-ink-subtle">
                  {previousProject.index}
                </span>
              </Link>
            ) : (
              <div className="hidden md:block" />
            )}

            {nextProject && (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group flex items-center justify-between gap-4 rounded-(--radius-card) border border-border bg-surface-subtle p-6 text-left transition-colors hover:border-brand-400 hover:bg-brand-50/40 md:justify-end md:text-right"
              >
                <span className="order-2 font-mono text-xs font-semibold text-ink-subtle md:order-1">
                  {nextProject.index}
                </span>
                <div className="order-1 flex flex-col items-start gap-1 md:order-2 md:items-end">
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-subtle uppercase tracking-[0.12em]">
                    Next Project
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-display text-lg font-bold text-ink-primary transition-colors group-hover:text-brand-700">
                    {nextProject.title}
                  </span>
                </div>
              </Link>
            )}
          </div>

          <div className="flex justify-center border-t border-border pt-6">
            <Link to="/projects" className={getButtonClasses('outline', 'md')}>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
          </div>
        </Container>
      </section>
    </div>
  )
}
