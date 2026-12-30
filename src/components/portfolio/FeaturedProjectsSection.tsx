import { motion } from 'framer-motion'
import { ArrowUpRight, Image as ImageIcon } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Badge, Card, Container, SectionHeading, getButtonClasses } from '@/components/ui'
import { featuredProjects } from '@/data/projects'
import { subtleRevealVariants } from '@/lib/motion'
import type { ProjectStatus } from '@/types/portfolio'

const statusStyles: Record<
  ProjectStatus,
  { variant: 'brand' | 'dark' | 'outline'; dotClass: string; surfaceAccent: string }
> = {
  Developing: {
    variant: 'brand',
    dotClass: 'bg-brand-600',
    surfaceAccent: 'from-brand-50 via-surface-muted to-surface-subtle',
  },
  Deployed: {
    variant: 'dark',
    dotClass: 'bg-emerald-400',
    surfaceAccent: 'from-surface-dark via-surface-dark-elevated to-brand-950/90',
  },
  Prototype: {
    variant: 'outline',
    dotClass: 'bg-ink-subtle',
    surfaceAccent: 'from-surface-muted via-surface-subtle to-brand-50/40',
  },
}

export function FeaturedProjectsSection() {
  return (
    <section
      aria-labelledby="featured-projects-heading"
      className="border-b border-border/70 bg-surface-subtle py-14 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            id="featured-projects-heading"
            eyebrow="Selected Work"
            title="Featured Projects"
            description="Current builds and prototypes across AI and software engineering."
          />
          <Link
            to="/projects"
            className={getButtonClasses('outline', 'sm', false, 'w-fit shrink-0')}
          >
            <span>All Projects</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <motion.div
          variants={subtleRevealVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6"
        >
          {featuredProjects.map((project) => {
            const status = statusStyles[project.status]
            const isDarkPreview = project.status === 'Deployed'

            return (
              <Card
                key={project.slug}
                as="article"
                variant="interactive"
                padding="none"
                className="group flex h-full flex-col overflow-hidden"
              >
                {/* Project Preview Area — restrained temporary placeholder until real screenshots are supplied */}
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-gradient-to-br ${status.surfaceAccent}`}
                >
                  {project.image ? (
                    <>
                      <img
                        src={project.image}
                        alt={project.imageAlt ?? `${project.title} preview`}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-(--duration-base) ease-(--ease-out-quint) group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-gradient-to-b from-surface-dark/65 to-transparent p-3.5">
                        <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-ink-inverse">
                          {project.index}
                        </span>
                        <Badge variant={status.variant} size="sm" mono>
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                            aria-hidden="true"
                          />
                          {project.status}
                        </Badge>
                      </div>
                      {project.imageCaption && (
                        <div className="pointer-events-none absolute right-3 bottom-3">
                          <Badge
                            variant="dark"
                            size="sm"
                            mono
                            className="bg-surface-dark/85 backdrop-blur-sm"
                          >
                            {project.imageCaption}
                          </Badge>
                        </div>
                      )}
                    </>
                  ) : (
                    <>
                      <div
                        aria-hidden="true"
                        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(currentColor_1px,transparent_1px)] [background-size:18px_18px] ${
                          isDarkPreview
                            ? 'text-ink-inverse-muted/15'
                            : 'text-border-strong/60'
                        }`}
                      />
                      <div className="relative flex h-full w-full flex-col justify-between p-4">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`font-mono text-[11px] font-semibold tracking-[0.14em] ${
                              isDarkPreview ? 'text-ink-inverse-muted' : 'text-ink-subtle'
                            }`}
                          >
                            {project.index}
                          </span>
                          <Badge variant={status.variant} size="sm" mono>
                            <span
                              className={`h-1.5 w-1.5 rounded-full ${status.dotClass}`}
                              aria-hidden="true"
                            />
                            {project.status}
                          </Badge>
                        </div>

                        <div className="flex flex-col items-center justify-center gap-1.5 text-center">
                          <ImageIcon
                            className={`h-5 w-5 ${
                              isDarkPreview ? 'text-brand-400/80' : 'text-brand-700/60'
                            }`}
                            aria-hidden="true"
                          />
                          <span
                            className={`font-mono text-[11px] tracking-[0.12em] uppercase ${
                              isDarkPreview ? 'text-ink-inverse-muted' : 'text-ink-subtle'
                            }`}
                          >
                            Screenshot pending
                          </span>
                        </div>

                        <div
                          className={`h-px w-full ${
                            isDarkPreview ? 'bg-border-dark' : 'bg-border/80'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                    </>
                  )}
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
                  <div className="flex flex-col gap-1.5">
                    <h3 className="font-display text-xl font-bold tracking-tight text-ink-primary transition-colors duration-(--duration-fast) group-hover:text-brand-700 sm:text-2xl">
                      {project.title}
                    </h3>
                    {project.subtitle && (
                      <p className="font-mono text-xs font-medium tracking-tight text-brand-700">
                        {project.subtitle}
                      </p>
                    )}
                    {project.summary && (
                      <p className="pt-1 text-sm leading-relaxed text-ink-muted">
                        {project.summary}
                      </p>
                    )}
                  </div>

                  {/* Technology Badges */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="neutral" size="sm" mono>
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  )}

                  {/* Footer Action */}
                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                    <span className="font-mono text-[11px] tracking-[0.12em] text-ink-subtle uppercase">
                      Case {project.index}
                    </span>
                    <Link
                      to={`/projects/${project.slug}`}
                      aria-label={`View ${project.title} details`}
                      className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 transition-colors duration-(--duration-fast) hover:text-brand-800"
                    >
                      <span>View details</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-(--duration-fast) group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </div>
              </Card>
            )
          })}
        </motion.div>
      </Container>
    </section>
  )
}
