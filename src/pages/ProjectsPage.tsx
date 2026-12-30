import { useState } from 'react'
import { motion } from 'framer-motion'
import { ProjectCaseStudyCard } from '@/components/portfolio/ProjectCaseStudyCard'
import { Badge, Container, SectionHeading } from '@/components/ui'
import { projects } from '@/data/projects'
import { cn } from '@/lib/cn'
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion'
import { usePageMeta } from '@/lib/usePageMeta'
import type { ProjectStatus } from '@/types/portfolio'

type StatusFilter = 'All' | ProjectStatus

const FILTER_OPTIONS: StatusFilter[] = ['All', 'Deployed', 'Developing', 'Prototype']

export function ProjectsPage() {
  usePageMeta({
    title: 'Projects — Tejas Patel',
    description:
      'Technical case studies by Tejas Patel covering GHOST, Farm-Copilot, and SentinelAI / CrimeGPT across active development, deployment, and prototyping.',
  })

  const [activeFilter, setActiveFilter] = useState<StatusFilter>('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter((project) => project.status === activeFilter)

  const counts = {
    All: projects.length,
    Deployed: projects.filter((project) => project.status === 'Deployed').length,
    Developing: projects.filter((project) => project.status === 'Developing').length,
    Prototype: projects.filter((project) => project.status === 'Prototype').length,
  }

  return (
    <div className="flex flex-col">
      {/* 1. Projects Hero */}
      <section
        aria-labelledby="projects-hero-heading"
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
            <div className="flex flex-col items-start gap-4">
              <Badge variant="brand" size="md" mono>
                <span className="h-1.5 w-1.5 rounded-full bg-brand-600" aria-hidden="true" />
                Engineering Case Studies
              </Badge>
              <h1
                id="projects-hero-heading"
                className="font-display text-(--text-display-xl) leading-[1.06] font-extrabold tracking-[-0.03em] text-ink-primary"
              >
                Projects<span className="text-brand-600">.</span>
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
                Technical breakdowns of active builds, deployed web work, and AI engineering
                prototypes — documented strictly around verified implementation scope.
              </p>
            </div>

            {/* 2. Project Overview & Status Filter */}
            <div className="flex flex-col gap-4 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div
                role="group"
                aria-label="Filter projects by status"
                className="flex flex-wrap items-center gap-2"
              >
                {FILTER_OPTIONS.map((option) => {
                  const isActive = activeFilter === option

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setActiveFilter(option)}
                      aria-pressed={isActive}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-2 rounded-(--radius-badge) border px-3.5 py-1.5 font-mono text-xs font-medium transition-colors duration-(--duration-fast) focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-brand-700',
                        isActive
                          ? 'border-surface-dark bg-surface-dark text-ink-inverse'
                          : 'border-border bg-surface text-ink-secondary hover:border-brand-300 hover:text-brand-700',
                      )}
                    >
                      <span>{option}</span>
                      <span
                        className={cn(
                          'rounded-full px-1.5 py-0.5 text-[10px] leading-none',
                          isActive
                            ? 'bg-brand-600 text-ink-inverse'
                            : 'bg-surface-muted text-ink-muted',
                        )}
                      >
                        {counts[option]}
                      </span>
                    </button>
                  )
                })}
              </div>

              <span className="font-mono text-xs text-ink-subtle">
                Showing {filteredProjects.length} of {projects.length} projects
              </span>
            </div>
          </motion.div>
        </Container>
      </section>

      {/* 3. Detailed Case Study List */}
      <section
        aria-labelledby="case-studies-heading"
        className="bg-surface-subtle py-14 sm:py-16 lg:py-20"
      >
        <Container className="flex flex-col gap-8">
          <SectionHeading
            id="case-studies-heading"
            eyebrow="Portfolio Index"
            title={
              activeFilter === 'All'
                ? 'All Case Studies'
                : `${activeFilter} Projects`
            }
          />

          <div className="flex flex-col gap-8">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: MOTION_DURATION.base,
                  delay: idx * 0.05,
                  ease: MOTION_EASE,
                }}
              >
                <ProjectCaseStudyCard project={project} reversed={idx % 2 === 1} />
              </motion.div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  )
}
